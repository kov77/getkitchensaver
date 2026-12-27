import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import type { AstroIntegration } from 'astro'
import {
  resolveSiteEnvironment,
  type SiteEnvironment,
} from '../config/environment'
import { buildHeadersFile } from './deploy-headers'
import { findReleaseBlockers } from './release-guard'

export const siteBuild = (): AstroIntegration => {
  let environment: SiteEnvironment = 'development'

  return {
    name: 'kitchensaver-site-build',
    hooks: {
      'astro:config:setup': ({ command, updateConfig, logger }) => {
        environment = resolveSiteEnvironment(process.env, command)
        logger.info(`site environment: ${environment}`)
        updateConfig({
          vite: {
            define: {
              'import.meta.env.SITE_ENV': JSON.stringify(environment),
            },
          },
        })
      },
      'astro:build:done': async ({ dir, logger }) => {
        const outputDirectory = fileURLToPath(dir)
        await writeFile(
          new URL('_headers', dir),
          buildHeadersFile(environment),
          'utf8',
        )
        const blockers = await findReleaseBlockers(outputDirectory, process.env)
        if (blockers.length === 0) {
          logger.info('release check: no blockers')
          return
        }
        const report = blockers.map((blocker) => `  - ${blocker}`).join('\n')
        if (environment === 'production') {
          throw new Error(
            `Production build blocked by ${blockers.length} item(s):\n${report}`,
          )
        }
        logger.warn(
          `release check: ${blockers.length} item(s) block production:\n${report}`,
        )
      },
    },
  }
}
