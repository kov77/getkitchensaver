# Decisions

Dates are when the decision was made. Versions are exact and checked against the npm registry and nodejs.org on 2026-12-27.

## Platform

| Decision                                                        | Reason                                                                                                                                                                                                                                  |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cloudflare Workers with static assets, not Pages                | Cloudflare docs: "For new static sites and full-stack applications, start with Cloudflare Workers." Apex domain needs the zone on Cloudflare DNS either way.                                                                            |
| Node 24.21.0 (`.nvmrc`)                                         | Founder's installed version, Node 24 as in the brief.                                                                                                                                                                                   |
| pnpm 12.31.0 (`packageManager`)                                 | Brief. `allowBuilds` lists only `esbuild` and `workerd`, which need install scripts.                                                                                                                                                    |
| Static output, `build.format: 'file'`, `trailingSlash: 'never'` | Clean URLs such as `/progress`. Workers `auto-trailing-slash` serves `progress.html` at `/progress`.                                                                                                                                    |
| Site environment `production` / `preview` / `development`       | `SITE_ENV` wins. Otherwise a Workers Builds build of `main` (`WORKERS_CI_BRANCH`) is production, `astro dev` is development and anything else is preview. Only production is indexable, loads analytics and enforces the release check. |
| Release check in the build                                      | Production build fails on unconfirmed facts, `data-release-blocker` markers (placeholder images) and `FOUNDER_TEXT_REQUIRED`. Preview builds list them as a warning.                                                                    |
| `_headers` written at build                                     | Security headers. `X-Robots-Tag: noindex` on preview. HSTS only on production.                                                                                                                                                          |

## Dependencies

| Package                         | Version         | Reason                                                                                    |
| ------------------------------- | --------------- | ----------------------------------------------------------------------------------------- |
| astro                           | 7.5.3           | Static site generator, image pipeline, built-in Fonts API.                                |
| sharp                           | 0.35.6          | Image processing for `<Picture>`, OG images and apple-touch-icon.                         |
| @astrojs/sitemap                | 3.7.8           | Generated `sitemap-index.xml`.                                                            |
| @fontsource-variable/fraunces   | 6.0.1           | OFL heading font, SOFT axis close to the reference. Only the latin file is used.          |
| @fontsource-variable/inter      | 6.0.1           | OFL body font. Only the latin file is used.                                               |
| typescript                      | 6.0.3           | 7.x is outside the peer ranges of typescript-eslint (`<6.1.0`) and @astrojs/check (`^6`). |
| @astrojs/check                  | 0.9.12          | `pnpm typecheck`.                                                                         |
| @types/node                     | 24.19.5         | Types for the config, build integration and OG rendering, which run in Node.              |
| eslint, @eslint/js              | 10.17.0, 10.0.1 | Lint, flat config.                                                                        |
| typescript-eslint               | 8.77.0          | TypeScript rules (`strict`), `no-explicit-any` as error.                                  |
| eslint-plugin-astro             | 3.2.3           | Lint for `.astro` files.                                                                  |
| globals                         | 17.15.1         | Browser and Node globals for ESLint.                                                      |
| prettier, prettier-plugin-astro | 3.10.3, 1.1.2   | Formatting, including `.astro`.                                                           |
| wrangler                        | 4.177.0         | Deploy to Workers from Workers Builds with a pinned version.                              |

## Fonts

The Fonts API `local` provider loads one latin woff2 per family from the Fontsource packages. The `npm` provider pulled in every subset (12 files) and could not filter preloads by subset. Now 2 files (111 KB) are preloaded, with `font-display: swap` and metric-adjusted fallbacks.

## OG images

Rendered at build with sharp: brand background, olive sprig and a real screenshot in a phone frame. sharp cannot load woff2 for text, so the images have no headline yet. Typography is planned for stage 7.

## Services

| Service                                     | Use                                                                                                                             | Status                        |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Umami Cloud (Hobby, free)                   | Cookieless visits, sources, UTM, events with properties, goals, funnels. Plausible Starter has no custom properties or funnels. | Waiting for website ID        |
| Google Search Console, Bing Webmaster Tools | Search queries and indexing. Domain verified through DNS.                                                                       | After DNS moves to Cloudflare |
| Loops (form endpoint)                       | Waitlist storage, double opt-in, launch emails. No API key in the browser. Setup in `docs/WAITLIST.md`.                         | Waiting for form ID           |

## Release check additions

Production builds also fail without `PUBLIC_LOOPS_FORM_ID` and `PUBLIC_UMAMI_WEBSITE_ID`, so the live site never ships without a working waitlist or analytics. Privacy and Terms pages block production until the lawyer's text replaces the placeholder, because the waitlist consent links to the Privacy Policy.
