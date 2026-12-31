import type { SiteEnvironment } from '../config/environment'

const sharedHeaders = [
  'X-Content-Type-Options: nosniff',
  'Referrer-Policy: strict-origin-when-cross-origin',
  'X-Frame-Options: DENY',
  'Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()',
]

const environmentHeaders: Record<SiteEnvironment, Array<string>> = {
  production: ['Strict-Transport-Security: max-age=31536000'],
  preview: ['X-Robots-Tag: noindex, nofollow'],
  development: ['X-Robots-Tag: noindex, nofollow'],
}

export const buildHeadersFile = (environment: SiteEnvironment): string => {
  const pageHeaders = [...sharedHeaders, ...environmentHeaders[environment]]
  return [
    '/*',
    ...pageHeaders.map((header) => `  ${header}`),
    '',
    '/_astro/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
  ].join('\n')
}
