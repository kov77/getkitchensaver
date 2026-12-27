import type { APIRoute } from 'astro'
import { site } from '~/config/site'

export const GET: APIRoute = () => {
  const lines =
    import.meta.env.SITE_ENV === 'production'
      ? [
          'User-agent: *',
          'Allow: /',
          '',
          `Sitemap: ${site.url}/sitemap-index.xml`,
        ]
      : ['User-agent: *', 'Allow: /']
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
