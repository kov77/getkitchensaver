import type { AstroUserConfig } from 'astro'
import { inlineScriptHashes } from './inline-scripts'

type CspSettings = Exclude<
  NonNullable<NonNullable<AstroUserConfig['security']>['csp']>,
  boolean
>

const loopsOrigin = 'https://app.loops.so'
const umamiCloudOrigins = ['https://cloud.umami.is', 'https://gateway.umami.is']

const originOf = (url: string | undefined): string | undefined => {
  if (!url) return undefined
  try {
    return new URL(url).origin
  } catch {
    return undefined
  }
}

export const contentSecurityPolicy = (
  variables: Record<string, string | undefined>,
): CspSettings => {
  const customAnalyticsOrigin = originOf(variables.PUBLIC_UMAMI_SCRIPT_URL)
  const analyticsOrigins = [
    ...new Set(
      customAnalyticsOrigin
        ? [...umamiCloudOrigins, customAnalyticsOrigin]
        : umamiCloudOrigins,
    ),
  ]
  return {
    directives: [
      "default-src 'self'",
      "img-src 'self' data:",
      "font-src 'self'",
      `connect-src 'self' ${loopsOrigin} ${analyticsOrigins.join(' ')}`,
      "form-action 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-src 'none'",
      'upgrade-insecure-requests',
    ],
    scriptDirective: {
      resources: ["'self'", ...analyticsOrigins],
      hashes: inlineScriptHashes(),
    },
    styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
  }
}
