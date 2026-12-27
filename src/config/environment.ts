export const siteEnvironments = [
  'production',
  'preview',
  'development',
] as const

export type SiteEnvironment = (typeof siteEnvironments)[number]

const productionBranch = 'main'

const isSiteEnvironment = (value: string): value is SiteEnvironment =>
  siteEnvironments.some((environment) => environment === value)

export const resolveSiteEnvironment = (
  variables: Record<string, string | undefined>,
  command: 'dev' | 'build' | 'preview' | 'sync',
): SiteEnvironment => {
  const explicit = variables.SITE_ENV?.trim()
  if (explicit) {
    if (!isSiteEnvironment(explicit)) {
      throw new Error(
        `SITE_ENV must be one of ${siteEnvironments.join(', ')}, got "${explicit}"`,
      )
    }
    return explicit
  }
  if (command === 'dev') return 'development'
  if (variables.WORKERS_CI_BRANCH === productionBranch) return 'production'
  return 'preview'
}
