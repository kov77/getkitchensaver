export type StageStatus = 'done' | 'in_progress' | 'next'

export type Stage = { name: string; status: StageStatus }

export type TimelineTag =
  'Foundation' | 'Engine' | 'App' | 'Catalog' | 'Hardening' | 'Cook Mode'

export type TimelineEntry = {
  date: string
  isoDate: string
  tags: Array<TimelineTag>
  title: string
  points: Array<string>
}

export const stages: Array<Stage> = [
  { name: 'Foundation', status: 'done' },
  { name: 'Engine', status: 'done' },
  { name: 'App core', status: 'done' },
  { name: 'Catalog', status: 'done' },
  { name: 'Reliability', status: 'in_progress' },
  { name: 'Adaptive planning', status: 'in_progress' },
  { name: 'AI input', status: 'next' },
  { name: 'Beta', status: 'next' },
  { name: 'Store launch', status: 'next' },
]

export const timeline: Array<TimelineEntry> = [
  {
    date: 'Dec 29, 2026',
    isoDate: '2026-12-29',
    tags: ['App', 'Hardening'],
    title: 'Account deletion and a sturdier app',
    points: [
      'Delete your account, with its sign-in, from the account screen.',
      'The shopping list stays open offline, and a lost connection is named.',
      'Large text fits the screens, and dates and numbers follow the phone’s locale.',
      'Automated checks of the main path and of a lost network on iPhone.',
    ],
  },
  {
    date: 'Dec 24–26, 2026',
    isoDate: '2026-12-26',
    tags: ['Cook Mode'],
    title: 'A checked picture for every step',
    points: [
      'All 2,149 recipe steps now have an illustration.',
      'Each match was checked by hand: the food, the cut and the action in the step text.',
      'Times and temperatures in the steps stand out in bold.',
    ],
  },
  {
    date: 'Dec 20–24, 2026',
    isoDate: '2026-12-24',
    tags: ['App', 'Catalog'],
    title: '500 recipes, swaps and a smarter shopping list',
    points: [
      'Catalog of 500 recipes and 210 foods, each recipe with a dish photo.',
      'Replace one dish, a whole day or the whole plan.',
      'Shopping marks and food thumbnails in the list.',
      'Plans open and save faster.',
    ],
  },
  {
    date: 'Dec 14–17, 2026',
    isoDate: '2026-12-17',
    tags: ['Catalog'],
    title: 'Reviewed recipes and label checks',
    points: [
      'First wave of reviewed recipes.',
      'Confirm the label of a specific product when allergens depend on the brand.',
      'Saved labels screen.',
    ],
  },
  {
    date: 'Dec 13, 2026',
    isoDate: '2026-12-13',
    tags: ['Engine', 'App'],
    title: 'Multi-day menus and the shopping list',
    points: [
      'Menus for several days at once.',
      'A shopping list built from the chosen dishes.',
      'Protection against creating the same plan twice.',
      'An end-to-end test of the whole path from plan to shopping.',
    ],
  },
  {
    date: 'Dec 8–9, 2026',
    isoDate: '2026-12-09',
    tags: ['Hardening'],
    title: 'Stricter checks on every change',
    points: [
      'Pinned versions in CI.',
      'Strict lint with type checks.',
      'A data isolation test for every route.',
      'Minimum test coverage.',
    ],
  },
  {
    date: 'Dec 3–8, 2026',
    isoDate: '2026-12-08',
    tags: ['App'],
    title: 'Plans, Cook Mode and favorites',
    points: [
      'Meal plans and dish selection.',
      'Cook Mode.',
      'Favorites and Not for me.',
    ],
  },
  {
    date: 'Nov 28 – Dec 2, 2026',
    isoDate: '2026-12-02',
    tags: ['Engine'],
    title: 'The nutrition engine',
    points: [
      'Nutrition calculated from grams, with raw, cooked and canned forms.',
      'Allergen checks.',
      'Recipe catalog with review and publishing.',
      'Personal portions from one dish.',
    ],
  },
  {
    date: 'Nov 17–25, 2026',
    isoDate: '2026-11-25',
    tags: ['App'],
    title: 'The mobile app',
    points: [
      'Sign-in and consents.',
      'Onboarding with a required allergy question.',
      'People and goals screens.',
      'Spanish and French translations.',
    ],
  },
  {
    date: 'Nov 11–17, 2026',
    isoDate: '2026-11-17',
    tags: ['Foundation'],
    title: 'Server, profiles and rules',
    points: [
      'Server, database and sign-in.',
      'People profiles with calorie goals, including a DRI 2023 estimate.',
      'Allergies, never-include foods and food ratings.',
      'Security headers and rate limits.',
    ],
  },
  {
    date: 'Nov 10, 2026',
    isoDate: '2026-11-10',
    tags: ['Foundation'],
    title: 'Project start',
    points: ['Monorepo and CI from the first day.'],
  },
]

export type Horizon = 'now' | 'next' | 'later'

export type RoadmapItem = {
  title: string
  status: StageStatus
  horizon: Horizon
  body: string
}

export const nextUp: Array<RoadmapItem> = [
  {
    title: 'Dish replacement, finished',
    status: 'in_progress',
    horizon: 'now',
    body: 'Undo the last dish change and put a favorite into a plan meal. Editing a saved plan comes after.',
  },
  {
    title: 'Reliability before the beta',
    status: 'in_progress',
    horizon: 'now',
    body: 'Account deletion is done. Error monitoring, uptime checks, backups with a restore drill and checks on Android are still ahead.',
  },
  {
    title: 'What I have at home',
    status: 'next',
    horizon: 'next',
    body: 'Enter the foods you have, and the plan and the shopping list use them. No constant fridge tracking.',
  },
  {
    title: 'AI photo and text input',
    status: 'next',
    horizon: 'next',
    body: 'A fridge photo or a short note becomes a food list you confirm. You can always enter foods by hand.',
  },
  {
    title: 'Ingredient swap',
    status: 'next',
    horizon: 'next',
    body: 'Chicken instead of fish, found among reviewed recipes rather than edited into one.',
  },
  {
    title: 'Plans Changed',
    status: 'next',
    horizon: 'next',
    body: 'Ate outside the plan? Adjust portions, pick from 3 alternatives or keep it as is. Only that person changes, after you confirm.',
  },
  {
    title: 'Plain-text requests',
    status: 'next',
    horizon: 'later',
    body: 'Ask for something quick without dairy, then preview and confirm the change. The same filters work without AI.',
  },
  {
    title: 'Subscriptions',
    status: 'next',
    horizon: 'later',
    body: 'Pricing is not decided yet.',
  },
  {
    title: 'Closed beta',
    status: 'next',
    horizon: 'later',
    body: 'A small group of testers. Planned for early 2027, a goal rather than a promise.',
  },
  {
    title: 'App Store and Google Play',
    status: 'next',
    horizon: 'later',
    body: 'Public release on iOS and Android after the beta.',
  },
]

export const progressPage = {
  breadcrumb: 'Progress',
  eyebrow: 'Progress',
  title: 'Built in the open.',
  lead: 'What is done, what we are working on now and what comes next. Dates come from the project history, newest first.',
  stagesTitle: 'Stages',
  stagesSummary: (done: number, inProgress: number, total: number) =>
    `${done} of ${total} stages done, ${inProgress} in progress`,
  stageStatusLabels: {
    done: 'Done',
    in_progress: 'In progress',
    next: 'Not started',
  },
  horizons: {
    now: { title: 'Now', lead: 'Being built right now.' },
    next: { title: 'Next', lead: 'Planned, no dates promised.' },
    later: { title: 'Later', lead: 'After the next steps land.' },
  },
  timelineTitle: 'Changelog',
  startedNote: 'Work started on Nov 10, 2026.',
  ctaTitle: 'Want to try it first?',
  ctaBody:
    'Join the waitlist and we will let you know when the closed beta opens.',
  cta: 'Join the waitlist',
} as const
