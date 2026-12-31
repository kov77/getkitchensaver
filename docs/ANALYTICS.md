# Analytics guide

## What is connected

- **Umami Cloud**: visits, sources, countries, devices, pages, UTM, events. No cookies, so no consent banner. It runs only on `getkitchensaver.com` production builds, never in development or previews.
- **Google Search Console** and **Bing Webmaster Tools**: which searches show the site, clicks, positions, indexing errors.
- **Loops**: each waitlist signup is stored with the first source of that visit, so you can see which channel brings real signups, not only visits.

No email or other personal data is ever sent to analytics.

## Setup (once)

1. Create an account at umami.is (Cloud, Hobby plan) and add the website `getkitchensaver.com`.
2. Copy the Website ID. In Cloudflare: Workers → getkitchensaver → Settings → Build → Variables, add `PUBLIC_UMAMI_WEBSITE_ID` with that value.
3. In Umami create:
   - Goal: event `waitlist_submit`.
   - Funnel: page `/` → event `cta_click` → event `waitlist_submit`.
4. Exclude your own visits: open `https://getkitchensaver.com/?analytics=off` once in every browser you use. `?analytics=on` turns counting back on.
5. Search Console: add a Domain property `getkitchensaver.com`, verify with the DNS TXT record in Cloudflare, submit `https://getkitchensaver.com/sitemap-index.xml`.
6. Bing Webmaster Tools: "Import from Google Search Console".

## Events

| Event             | When                                | Properties                                                                                     |
| ----------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------- |
| `waitlist_submit` | Waitlist form accepted              | `platform` (iphone, android, not_specified), `source`                                          |
| `waitlist_error`  | Form failed                         | `reason` (network, rejected, rate_limited, unconfigured)                                       |
| `cta_click`       | Any "Join the waitlist" button      | `location` (header, mobile_menu, hero, how_it_works, final, progress, about, guide, not_found) |
| `scroll_depth`    | Home page scrolled to 50 % and 90 % | `depth`                                                                                        |
| `progress_view`   | `/progress` opened                  | none                                                                                           |
| `faq_open`        | A FAQ answer opened                 | `question`                                                                                     |
| `outbound_click`  | Link to another site                | `url` (without query)                                                                          |

## Links with UTM

Add UTM tags to every link you share, so Umami and the waitlist show where people came from:

```
https://getkitchensaver.com/?utm_source=instagram&utm_medium=social&utm_campaign=waitlist
https://getkitchensaver.com/?utm_source=reddit&utm_medium=community&utm_campaign=waitlist
https://getkitchensaver.com/?utm_source=newsletter&utm_medium=email&utm_campaign=beta_invite
https://getkitchensaver.com/?utm_source=friends&utm_medium=direct_message&utm_campaign=waitlist
```

Use lowercase, keep the same names every time, `utm_campaign` names the push (for example `waitlist`, `beta_invite`).

## 10 minutes a week

1. **Umami, last 7 days**: visitors, top sources, how many reached the waitlist goal.
2. **Funnel**: where people drop off between landing, clicking the button and signing up.
3. **Events**: which `cta_click` location works best, which FAQ questions people open (a hint about what is unclear on the page).
4. **Loops**: new signups and their `source`.
5. **Search Console**, once the site is indexed: queries with impressions but few clicks are candidates for better titles and texts.
