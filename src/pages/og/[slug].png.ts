import type { APIRoute, GetStaticPaths } from 'astro'
import { hero } from '~/content/home'
import { aboutPage } from '~/content/pages'
import { progressPage } from '~/content/progress'
import { renderOgImage, type OgHeadline } from '~/lib/seo/og-image'

type OgCard = {
  screenshot: string
  headline: OgHeadline
}

const ogCards = {
  home: { screenshot: '01-plan-week.png', headline: hero.titleLines },
  progress: { screenshot: '06-cook-step.png', headline: progressPage.title },
  about: { screenshot: 'extra/16-people.png', headline: aboutPage.title },
} satisfies Record<string, OgCard>

type OgSlug = keyof typeof ogCards

export const getStaticPaths = (() =>
  (Object.keys(ogCards) as Array<OgSlug>).map((slug) => ({
    params: { slug },
    props: ogCards[slug],
  }))) satisfies GetStaticPaths

export const GET: APIRoute<OgCard> = async ({ props }) =>
  new Response(
    new Uint8Array(await renderOgImage(props.screenshot, props.headline)),
    { headers: { 'Content-Type': 'image/png' } },
  )
