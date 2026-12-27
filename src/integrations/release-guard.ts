import { readFile } from 'node:fs/promises'
import { founderTextMarker } from '../config/release'
import { unconfirmedFacts } from '../content/facts'
import { collectHtmlFiles } from './html-files'

const blockerPattern = /data-release-blocker="([^"]+)"/g

const requiredVariables = [
  { name: 'PUBLIC_LOOPS_FORM_ID', purpose: 'waitlist form' },
  { name: 'PUBLIC_UMAMI_WEBSITE_ID', purpose: 'analytics' },
] as const

export const findReleaseBlockers = async (
  outputDirectory: string,
  variables: Record<string, string | undefined>,
): Promise<Array<string>> => {
  const blockers = new Set<string>()
  for (const variable of requiredVariables) {
    if (!variables[variable.name]?.trim()) {
      blockers.add(`missing ${variable.name} (${variable.purpose})`)
    }
  }
  for (const key of unconfirmedFacts()) {
    blockers.add(`unconfirmed fact: ${key} (src/content/facts.ts)`)
  }
  const htmlFiles = await collectHtmlFiles(outputDirectory)
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8')
    const page = file.slice(outputDirectory.length)
    for (const match of html.matchAll(blockerPattern)) {
      blockers.add(`${match[1]} on ${page}`)
    }
    if (html.includes(founderTextMarker)) {
      blockers.add(`${founderTextMarker} on ${page}`)
    }
  }
  return [...blockers].sort()
}
