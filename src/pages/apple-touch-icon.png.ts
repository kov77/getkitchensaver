import type { APIRoute } from 'astro'
import faviconSvg from '../../public/favicon.svg?raw'
import { renderAppleTouchIcon } from '~/lib/seo/og-image'

export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await renderAppleTouchIcon(faviconSvg)), {
    headers: { 'Content-Type': 'image/png' },
  })
