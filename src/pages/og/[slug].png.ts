import type { APIRoute, GetStaticPaths } from 'astro'
import { renderOgImage } from '~/lib/seo/og-image'

const ogScreens = {
  home: '01-plan-week.png',
  progress: '06-cook-step.png',
  about: 'extra/16-people.png',
} as const

type OgSlug = keyof typeof ogScreens

export const getStaticPaths = (() =>
  (Object.keys(ogScreens) as Array<OgSlug>).map((slug) => ({
    params: { slug },
    props: { screenshot: ogScreens[slug] },
  }))) satisfies GetStaticPaths

export const GET: APIRoute<{ screenshot: string }> = async ({ props }) =>
  new Response(new Uint8Array(await renderOgImage(props.screenshot)), {
    headers: { 'Content-Type': 'image/png' },
  })
