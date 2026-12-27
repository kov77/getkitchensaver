# SEO notes

## Checked on every build

`src/integrations/seo-audit.ts` fails the build on SEO mistakes in the built pages. The full list is in `docs/DECISIONS.md` → SEO check. Lighthouse and the Rich Results Test are run by hand before launch (`docs/LAUNCH_CHECKLIST.md`).

## Keyword check, Dec 27, 2026

Source: Google search suggestions for the US, English. A suggestion shows that people search the phrase, not how often. Search Console replaces this with real queries about 4 weeks after launch.

| Phrase from the brief                                 | Google suggests                                                                                                        | Use                                                                                           |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| family meal planner                                   | yes, also "family meal planner app", "best meal planner app for family", "meal planning app for families"              | Home title and copy (already)                                                                 |
| meal planner for couples with different calorie goals | the long phrase: no. "meal planning app for couples", "meal planner app for couples", "meal planning for couples": yes | `/meal-planning-for-couples`. "different calorie goals" stays in the copy, not the title      |
| meal plan app with allergies                          | as "meal planner app for allergies"                                                                                    | `/family-meal-planning-with-allergies`, use the suggested wording in a heading                |
| one meal different portions                           | no                                                                                                                     | Copy only. It describes the product but people do not search it                               |
| weekly meal plan and grocery list                     | yes, also "weekly meal plan and grocery list app", "weekly meal planner app with grocery list"                         | `/weekly-meal-plan-and-grocery-list`. The site says "shopping list", add "grocery list" there |
| meal planner for picky eaters / food dislikes         | "meal planning app for picky eaters", "meal planner for picky eaters": yes                                             | A section on the couples or family page about dislikes (soft tastes from the brief)           |
| shared family meal plan app                           | yes, also "meal planner app to share with family", "shared meal plan app"                                              | Family page and FAQ                                                                           |

Not used, because they promise things the product does not do: "… to lose weight", "allergy free meal plan" (implies safety), "free".

## Guide pages (Dec 27, 2026)

| Page                                   | Title                                                | Main phrases                                                                                 |
| -------------------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `/meal-planning-for-couples`           | Meal planning app for couples · KitchenSaver         | meal planning app for couples, different calorie goals, picky eaters                         |
| `/family-meal-planning-with-allergies` | Family meal planning with allergies · KitchenSaver   | family meal planning with allergies, meal planner app for allergies, shared family meal plan |
| `/weekly-meal-plan-and-grocery-list`   | Weekly meal plan and grocery list app · KitchenSaver | weekly meal plan and grocery list app, grocery list                                          |

Texts live in `src/content/guides.ts`, one template renders all three (`src/pages/[guide].astro`). They are linked from the home page block "For your household" and the footer column "Guides". Each has its own OG image, breadcrumbs and FAQ markup.

## After launch

- Every 4 weeks: Search Console → Performance → Queries. Compare with the table, add phrases that bring impressions, and send the list to the person writing the pages.
- Pages that should be found: `/`, `/progress`, `/about` and the three guide pages. Privacy and Terms are `noindex` while they are placeholders. Decide with the lawyer's text whether to open them.
