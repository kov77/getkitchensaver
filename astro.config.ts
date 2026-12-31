import { defineConfig, fontProviders } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import { contentSecurityPolicy } from './src/config/content-security'
import { site, unlistedPaths } from './src/config/site'
import { siteBuild } from './src/integrations/site-build'

export default defineConfig({
  site: site.url,
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  markdown: {
    syntaxHighlight: false,
  },
  security: {
    csp: contentSecurityPolicy(process.env),
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Fraunces',
      cssVariable: '--font-display',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/fraunces/files/fraunces-latin-soft-normal.woff2',
            ],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-body',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
            ],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
  integrations: [
    sitemap({
      filter: (page) =>
        !unlistedPaths.some((path) => page.replace(/\/$/, '').endsWith(path)),
    }),
    siteBuild(),
  ],
})
