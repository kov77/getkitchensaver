# Waitlist setup (Loops)

The waitlist form on the home page sends signups to Loops through its public form endpoint. No API key is used in the browser. Until `PUBLIC_LOOPS_FORM_ID` is set, the form tells visitors the waitlist is not open yet and saves nothing, and a production build fails.

## What is sent

| Loops field   | Value                                     | Type to create |
| ------------- | ----------------------------------------- | -------------- |
| `email`       | the address typed in the form             | default        |
| `source`      | `Website waitlist`                        | default        |
| `userGroup`   | `waitlist`                                | default        |
| `platform`    | `iphone`, `android` or `not_specified`    | String         |
| `utmSource`   | first `utm_source` of the visit, if any   | String         |
| `utmMedium`   | first `utm_medium` of the visit, if any   | String         |
| `utmCampaign` | first `utm_campaign` of the visit, if any | String         |
| `referrer`    | the website the visitor came from, if any | String         |
| `landingPath` | the first page of the visit               | String         |

Empty values are not sent. The first source of the visit is kept in `sessionStorage` only for the current tab.

## Setup (once)

1. Create an account at loops.so (free plan).
2. Follow the Loops onboarding to set up the sending domain for `getkitchensaver.com`. It asks for DNS records. Add them in Cloudflare DNS once the domain has moved there.
3. Create the custom properties from the table above (all of type String):
   Audience → the `+` at the end of the column headers → Add property. Use the exact names, they are case sensitive.
4. Turn on double opt-in: Settings → Sending → Double opt-in. Then open Transactional, edit the confirmation email draft (keep the `optInUrl` link) and click Publish.
5. Copy the form ID: Forms → Settings → Form Endpoint. The ID is the last part of `https://app.loops.so/api/newsletter-form/<ID>`.
6. In Cloudflare: Workers → getkitchensaver → Settings → Build → Variables, add `PUBLIC_LOOPS_FORM_ID` with that ID, and redeploy.

## Test before launch

1. Open the preview site with `?utm_source=test&utm_campaign=setup` and join with your own email and a phone type.
2. You should see “You are on the list. Check your inbox and confirm your email to finish.”
3. Confirm the email from your inbox.
4. In Loops → Audience the contact shows `Website waitlist`, `waitlist`, your phone type and `utmSource = test`.
5. Delete the test contact.

## Behaviour

| Situation                                        | Visitor sees                     | Analytics event                                |
| ------------------------------------------------ | -------------------------------- | ---------------------------------------------- |
| Accepted by Loops                                | success message, form cleared    | `waitlist_submit` with `platform` and `source` |
| Too many attempts (HTTP 429)                     | “Too many attempts…”             | `waitlist_error`, `rate_limited`               |
| Loops refuses (HTTP 400/500 or unexpected reply) | “That did not work…”             | `waitlist_error`, `rejected`                   |
| No connection or no reply within 10 seconds      | “We could not reach the server…” | `waitlist_error`, `network`                    |
| Form ID not set                                  | “The waitlist is not open yet…”  | `waitlist_error`, `unconfigured`               |
| Hidden anti-bot field filled                     | nothing happens                  | none                                           |

Loops does not document the reply for an email that is already on the list. Check it during the test above and tell us what you see, so the message can be adjusted.
