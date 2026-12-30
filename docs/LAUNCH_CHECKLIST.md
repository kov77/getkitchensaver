# Launch checklist

In order. Each step says who does it. Nothing here creates cloud resources by itself: the founder clicks, the developer changes the repository.

## 1. What still blocks production

A production build fails until all of these are done. `pnpm build` prints the current list.

- Dish, step and hero photos, each recorded in `assets/SOURCES.md` (founder).
- Numbers in `src/content/facts.ts` confirmed (founder).
- Founder note on `/about` (founder).
- Privacy Policy and Terms texts (lawyer).
- `PUBLIC_LOOPS_FORM_ID` (step 6) and `PUBLIC_UMAMI_WEBSITE_ID` (step 7).

## 2. Current DNS records (founder, before any change)

Hostinger → Domains → getkitchensaver.com → DNS / Nameservers. Send a screenshot or export of every record. Most important: anything for email (MX, TXT with `v=spf1`, DKIM records, `_dmarc`) and verification TXT records. If DNSSEC is on at Hostinger, say so: it has to be turned off before the nameservers change.

## 3. Move DNS to Cloudflare (founder, about 30 minutes plus waiting)

1. Create a Cloudflare account. Add a domain → `getkitchensaver.com` → Free plan.
2. Cloudflare scans the existing records. Compare them with the list from step 2 and add anything missing. Email records stay "DNS only" (grey cloud).
3. Delete the Hostinger parking records for `@` and `www` (A or CNAME). The Worker creates its own record in step 5, and Cloudflare refuses a custom domain on a hostname that still has a CNAME.
4. Hostinger → nameservers → "Change nameservers" → enter the two nameservers Cloudflare shows.
5. Wait until Cloudflare shows the domain as Active (from minutes to 24 hours). If email runs on this domain, send one message to it and one from it.

## 4. Connect the repository (founder, 10 minutes)

1. Cloudflare → Workers & Pages → Create → Import a repository → GitHub → `kov77/getkitchensaver`.
2. Name: `getkitchensaver` (the same as in `wrangler.jsonc`). Production branch: `main`.
3. Build command: `pnpm build`. Keep the default deploy command (`npx wrangler deploy`) and the default preview command.
4. Settings → Build → Variables and secrets: `PUBLIC_UMAMI_WEBSITE_ID` = `d63bc52e-6516-483e-b999-541cbe617fc2`, `PUBLIC_LOOPS_FORM_ID` = `cmy616m982g550kx0j709780s`. Both are public: they appear in the page source anyway. Do not set `SITE_ENV`: builds of `main` are production, all other branches are previews with `noindex`.
5. Node comes from `.nvmrc` and pnpm from `packageManager`, nothing to set.

Builds of `main` fail while step 1 is open. That is intended: nothing unfinished goes live. Branch previews still build.

## 5. Domain, www and HTTPS (developer, then founder)

1. Developer: in `wrangler.jsonc` add `"routes": [{ "pattern": "getkitchensaver.com", "custom_domain": true }]` and set `"workers_dev": false`, so the temporary `*.workers.dev` address goes away. This only works once the zone is Active.
2. Founder, Cloudflare DNS: add `AAAA` record `www` → `100::`, Proxied (orange cloud). It only exists so the redirect has something to catch.
3. Rules → Redirect Rules → create a rule: wildcard request URL `https://www.*`, target `https://${1}`, status 301, keep the query string.
4. SSL/TLS → Edge Certificates → Always Use HTTPS: on.
5. Check, each answer must be a single 301 to the final address:
   - `curl -I https://www.getkitchensaver.com/progress` → `https://getkitchensaver.com/progress`
   - `curl -I http://getkitchensaver.com/` → `https://getkitchensaver.com/`

## 6. Waitlist (founder)

`docs/WAITLIST.md`. The sending domain is `mail.getkitchensaver.com`. Its 7 records (MX, SPF and verification on `envelope.mail` / `_loops-verification.mail`, DMARC on `_dmarc.mail`, three DKIM CNAMEs on `*._domainkey.mail`) are in Cloudflare DNS since Dec 27, 2026. The DKIM CNAMEs must stay "DNS only". Done on Dec 27, 2026: domain verified, the six custom properties created, double opt-in on with a published confirmation email from `hello@mail.getkitchensaver.com`. Left: the test from `docs/WAITLIST.md` once the site is live.

## 7. Analytics and search (founder)

`docs/ANALYTICS.md`: Umami website ID, Search Console domain property (TXT record in Cloudflare DNS), sitemap, Bing import.

Optional: Cloudflare Email Routing for `hello@getkitchensaver.com` forwarding to the current inbox. It adds its own MX records, so only if email on this domain is not used elsewhere. The site address then changes in `src/config/site.ts`.

## 8. Launch day checks (developer and founder, 30 minutes)

- [ ] `https://getkitchensaver.com/robots.txt` allows everything and names the sitemap.
- [ ] `https://getkitchensaver.com/sitemap-index.xml` opens and lists `/`, `/progress`, `/about`.
- [ ] Page source of `/`: `robots` is `index, follow`, canonical is `https://getkitchensaver.com/`.
- [ ] A branch preview answers with `X-Robots-Tag: noindex` (`curl -I <preview url>`).
- [ ] Rich Results Test for `/` (FAQ) and `/progress` (breadcrumbs): no errors. SoftwareApplication shows as not eligible for a rich result, because it has no price or rating on purpose.
- [ ] validator.schema.org for `/`: no errors.
- [ ] PageSpeed Insights, mobile, for `/`: Performance ≥ 90, Accessibility, Best Practices and SEO ≥ 95.
- [ ] Umami → Realtime: open the site on a phone, click "Join the waitlist", sign up with your own email. The visit, `cta_click` and `waitlist_submit` appear.
- [ ] Loops: the contact appears with `platform` and source fields, the confirmation email arrives, the link confirms.
- [ ] Browser console on `/`: no Content Security Policy errors.
- [ ] Paste the links to `/`, `/progress`, `/about` into a messenger: each shows its own card with its own headline.
- [ ] Open `https://getkitchensaver.com/?analytics=off` in your own browsers so your visits are not counted.

## 9. First weeks

- Search Console: check indexing of the three pages after a few days, then queries every 4 weeks (`docs/SEO.md`).
- Umami: 10 minutes a week (`docs/ANALYTICS.md`).
