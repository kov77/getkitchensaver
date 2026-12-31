import { readdir, readFile, stat } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import sharp from 'sharp'
import { site, unlistedPaths } from '../config/site'
import { collectHtmlFiles } from './html-files'

const titleLimit = 60
const descriptionLimit = 155
const ogImageSize = { width: 1200, height: 630 }
const forbiddenApplicationFields = ['offers', 'aggregateRating', 'review']

type BuiltPage = {
  route: string
  html: string
}

const namedEntities: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
}

const decodeEntities = (text: string): string =>
  text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (entity, code: string) => {
    if (code.startsWith('#x')) {
      return String.fromCodePoint(Number.parseInt(code.slice(2), 16))
    }
    if (code.startsWith('#')) {
      return String.fromCodePoint(Number.parseInt(code.slice(1), 10))
    }
    return namedEntities[code.toLowerCase()] ?? entity
  })

const metaContent = (html: string, attribute: string, key: string) => {
  const pattern = new RegExp(
    `<meta ${attribute}="${key}" content="([^"]*)"`,
    'i',
  )
  const value = pattern.exec(html)?.[1]
  return value === undefined ? undefined : decodeEntities(value)
}

const routeFromFile = (outputDirectory: string, file: string): string => {
  const relativePath = relative(outputDirectory, file).split(sep).join('/')
  const route = `/${relativePath}`.replace(/\.html$/, '')
  return route.replace(/\/index$/, '/') || '/'
}

const fileExists = async (path: string): Promise<boolean> => {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

const resolveRouteFile = (outputDirectory: string, route: string): string =>
  route === '/'
    ? join(outputDirectory, 'index.html')
    : join(outputDirectory, `${route.replace(/\/$/, '')}.html`)

const checkHeadings = (html: string): Array<string> => {
  const problems: Array<string> = []
  const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((match) =>
    Number(match[1]),
  )
  const firstLevelCount = levels.filter((level) => level === 1).length
  if (firstLevelCount !== 1) problems.push(`${firstLevelCount} <h1> elements`)
  levels.forEach((level, index) => {
    const previous = levels[index - 1]
    if (previous !== undefined && level > previous + 1) {
      problems.push(`heading jumps from h${previous} to h${level}`)
    }
  })
  return [...new Set(problems)]
}

const checkMetadata = (html: string, route: string): Array<string> => {
  const problems: Array<string> = []
  if (!/<html[^>]*\slang="en"/i.test(html)) problems.push('missing lang="en"')
  const title = decodeEntities(/<title>([^<]*)<\/title>/i.exec(html)?.[1] ?? '')
  if (!title) problems.push('missing <title>')
  if (title.length > titleLimit) {
    problems.push(`title is ${title.length} characters (limit ${titleLimit})`)
  }
  const description = metaContent(html, 'name', 'description') ?? ''
  if (!description) problems.push('missing meta description')
  if (description.length > descriptionLimit) {
    problems.push(
      `description is ${description.length} characters (limit ${descriptionLimit})`,
    )
  }
  const canonical = /<link rel="canonical" href="([^"]*)"/i.exec(html)?.[1]
  const expectedCanonical = route === '/' ? `${site.url}/` : site.url + route
  if (canonical !== expectedCanonical) {
    problems.push(
      `canonical is ${canonical ?? 'missing'}, expected ${expectedCanonical}`,
    )
  }
  for (const [attribute, key] of [
    ['property', 'og:title'],
    ['property', 'og:description'],
    ['property', 'og:url'],
    ['property', 'og:image:alt'],
    ['name', 'twitter:card'],
  ] as const) {
    if (!metaContent(html, attribute, key)) problems.push(`missing ${key}`)
  }
  const imagesWithoutAlt = [...html.matchAll(/<img\b[^>]*>/gi)].filter(
    (match) => !/\salt="/i.test(match[0]),
  ).length
  if (imagesWithoutAlt > 0)
    problems.push(`${imagesWithoutAlt} <img> without alt`)
  return problems
}

const checkStructuredData = (html: string): Array<string> => {
  const problems: Array<string> = []
  const blocks = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,
    ),
  ]
  if (blocks.length === 0) problems.push('missing JSON-LD')
  for (const block of blocks) {
    try {
      const data = JSON.parse(block[1] ?? '') as {
        '@context'?: string
        '@graph'?: Array<Record<string, unknown>>
      }
      if (data['@context'] !== 'https://schema.org') {
        problems.push('JSON-LD without https://schema.org context')
      }
      for (const node of data['@graph'] ?? []) {
        if (node['@type'] !== 'SoftwareApplication') continue
        for (const field of forbiddenApplicationFields) {
          if (field in node) problems.push(`SoftwareApplication has ${field}`)
        }
      }
    } catch {
      problems.push('JSON-LD does not parse')
    }
  }
  return problems
}

const checkOgImage = async (
  outputDirectory: string,
  html: string,
): Promise<Array<string>> => {
  const imageUrl = metaContent(html, 'property', 'og:image')
  if (!imageUrl?.startsWith(`${site.url}/`)) {
    return [`og:image ${imageUrl ?? 'missing'} is not on ${site.url}`]
  }
  if (metaContent(html, 'name', 'twitter:image') !== imageUrl) {
    return ['twitter:image differs from og:image']
  }
  const imagePath = join(outputDirectory, imageUrl.slice(site.url.length))
  if (!(await fileExists(imagePath))) return [`og:image ${imageUrl} not built`]
  const { width, height } = await sharp(imagePath).metadata()
  if (width !== ogImageSize.width || height !== ogImageSize.height) {
    return [`og:image is ${width}×${height}, expected 1200×630`]
  }
  return []
}

const checkInternalLinks = async (
  outputDirectory: string,
  page: BuiltPage,
  pagesByRoute: Map<string, BuiltPage>,
): Promise<Array<string>> => {
  const problems = new Set<string>()
  const targets = [...page.html.matchAll(/<a\b[^>]*\shref="([^"]*)"/gi)]
    .map((match) => decodeEntities(match[1] ?? ''))
    .filter((href) => href.startsWith('#') || /^\/(?!\/)/.test(href))
  for (const href of new Set(targets)) {
    const [pathPart = '', fragment] = href.split('#')
    const route = pathPart.split('?')[0] || page.route
    const target = pagesByRoute.get(route)
    if (!target) {
      if (!(await fileExists(join(outputDirectory, route)))) {
        problems.add(`broken link ${href}`)
      }
      continue
    }
    if (fragment && !target.html.includes(`id="${fragment}"`)) {
      problems.add(`link ${href} points to a missing id`)
    }
  }
  return [...problems]
}

const findDuplicates = (
  pages: Array<BuiltPage>,
  label: string,
  read: (html: string) => string | undefined,
): Array<string> => {
  const routesByValue = new Map<string, Array<string>>()
  for (const page of pages) {
    const value = read(page.html)
    if (!value) continue
    routesByValue.set(value, [...(routesByValue.get(value) ?? []), page.route])
  }
  return [...routesByValue.values()]
    .filter((routes) => routes.length > 1)
    .map((routes) => `same ${label} on ${routes.join(', ')}`)
}

const checkSitemap = async (
  outputDirectory: string,
  pages: Array<BuiltPage>,
): Promise<Array<string>> => {
  const sitemapFiles = (await readdir(outputDirectory)).filter((name) =>
    /^sitemap-\d+\.xml$/.test(name),
  )
  if (sitemapFiles.length === 0) return ['sitemap not built']
  const listedRoutes = new Set<string>()
  for (const name of sitemapFiles) {
    const xml = await readFile(join(outputDirectory, name), 'utf8')
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const route = (match[1] ?? '').slice(site.url.length) || '/'
      listedRoutes.add(route.length > 1 ? route.replace(/\/$/, '') : route)
    }
  }
  const problems: Array<string> = []
  const isUnlisted = (route: string) =>
    (unlistedPaths as ReadonlyArray<string>).includes(route)
  for (const route of listedRoutes) {
    if (isUnlisted(route)) problems.push(`sitemap lists unlisted ${route}`)
    if (!(await fileExists(resolveRouteFile(outputDirectory, route)))) {
      problems.push(`sitemap lists missing page ${route}`)
    }
  }
  for (const page of pages) {
    if (!isUnlisted(page.route) && !listedRoutes.has(page.route)) {
      problems.push(`sitemap misses ${page.route}`)
    }
  }
  return problems
}

export const auditSeo = async (
  outputDirectory: string,
): Promise<Array<string>> => {
  const files = await collectHtmlFiles(outputDirectory)
  const pages = await Promise.all(
    files.map(async (file) => ({
      route: routeFromFile(outputDirectory, file),
      html: await readFile(file, 'utf8'),
    })),
  )
  const pagesByRoute = new Map(pages.map((page) => [page.route, page]))
  const problems: Array<string> = []
  for (const page of pages) {
    const pageProblems = [
      ...checkHeadings(page.html),
      ...checkMetadata(page.html, page.route),
      ...checkStructuredData(page.html),
      ...(await checkOgImage(outputDirectory, page.html)),
      ...(await checkInternalLinks(outputDirectory, page, pagesByRoute)),
    ]
    problems.push(...pageProblems.map((problem) => `${page.route}: ${problem}`))
  }
  problems.push(
    ...findDuplicates(
      pages,
      'title',
      (html) => /<title>([^<]*)<\/title>/i.exec(html)?.[1],
    ),
    ...findDuplicates(pages, 'description', (html) =>
      metaContent(html, 'name', 'description'),
    ),
    ...(await checkSitemap(outputDirectory, pages)),
  )
  return problems
}
