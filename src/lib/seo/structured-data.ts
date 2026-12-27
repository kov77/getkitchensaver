import { site } from '~/config/site'

export type Breadcrumb = { name: string; path: string }

type JsonLdNode = Record<string, unknown>

const organizationId = `${site.url}/#organization`
const websiteId = `${site.url}/#website`

export const absoluteUrl = (path: string): string => {
  const url = new URL(path, site.url)
  if (url.pathname === '/') return url.toString()
  url.pathname = url.pathname.replace(/\/$/, '')
  return url.toString()
}

export const organizationNode = (): JsonLdNode => ({
  '@type': 'Organization',
  '@id': organizationId,
  name: site.name,
  url: site.url,
  logo: absoluteUrl('/apple-touch-icon.png'),
  email: site.contactEmail,
})

export const websiteNode = (): JsonLdNode => ({
  '@type': 'WebSite',
  '@id': websiteId,
  name: site.name,
  url: site.url,
  inLanguage: 'en-US',
  publisher: { '@id': organizationId },
})

export const softwareApplicationNode = (): JsonLdNode => ({
  '@type': 'SoftwareApplication',
  name: site.name,
  description: site.description,
  applicationCategory: 'LifestyleApplication',
  operatingSystem: 'iOS, Android',
  url: site.url,
  publisher: { '@id': organizationId },
})

export const breadcrumbNode = (trail: Array<Breadcrumb>): JsonLdNode => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map(
    (crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    }),
  ),
})

export const faqPageNode = (
  entries: Array<{ question: string; answer: string }>,
): JsonLdNode => ({
  '@type': 'FAQPage',
  mainEntity: entries.map((entry) => ({
    '@type': 'Question',
    name: entry.question,
    acceptedAnswer: { '@type': 'Answer', text: entry.answer },
  })),
})

export const buildGraph = (nodes: Array<JsonLdNode>): string =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [organizationNode(), websiteNode(), ...nodes],
  }).replace(/</g, '\\u003c')
