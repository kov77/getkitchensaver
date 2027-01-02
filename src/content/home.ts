import type { ScreenKey } from './screens'

export type FeatureStatus = 'built' | 'in_progress' | 'next'

export const hero = {
  title: 'One kitchen. Everyone at the table.',
  titleLines: ['One kitchen.', 'Everyone at the table.'],
  subtitle:
    'One meal plan for the whole family, with the right portion for each person.',
  primaryCta: 'Join the waitlist',
  secondaryCta: 'See how it works',
  highlights: [
    { icon: 'people', label: 'One plan, a portion for each person' },
    { icon: 'shield', label: 'Allergy rules always applied' },
    { icon: 'check', label: 'A picture for every step' },
  ],
  phoneScreen: 'plan-week',
  photo: {
    file: 'mediterranean-chicken-feast.webp',
    alt: 'A sunny family table: a platter of roasted herb chicken with lemons, tomatoes and olives, a Greek salad, a grain salad and bread.',
  },
} as const

export const howItWorks = {
  title: 'Different tastes. One plan.',
  lead: 'Three steps from a busy week to a menu everyone at the table can eat.',
  stepsLabel: 'Three steps to a plan',
  steps: [
    {
      icon: 'people',
      title: 'Add your people',
      body: 'Give each person a calorie goal and their allergies. Choose who is eating this time, and add simple extra portions for guests.',
      screen: 'create-who',
    },
    {
      icon: 'calendar',
      title: 'Pick a menu',
      body: 'Choose 1, 3 or 7 days, the meals you need and how long you can cook. Then compare Balanced, More variety and Shared ingredients.',
      screen: 'choose-menu',
    },
    {
      icon: 'basket',
      title: 'Shop and cook',
      body: 'Get one list sorted like the store, with only what is missing. Cook once, step by step, and serve each person their portion.',
      screen: 'shopping',
    },
  ],
} as const satisfies {
  title: string
  lead: string
  stepsLabel: string
  steps: ReadonlyArray<{
    icon: string
    title: string
    body: string
    screen: ScreenKey
  }>
}

export const portionExample = {
  eyebrow: 'A real example',
  title: 'Cook once. Serve everyone differently.',
  lead: 'One recipe for the whole table. KitchenSaver sizes each portion to that person’s goal for the meal, so nobody weighs or recalculates anything, and each person’s allergy rules still apply.',
  photo: {
    file: 'teriyaki-salmon-two-portions.webp',
    alt: 'Teriyaki Salmon Rice Bowls in two portion sizes: a larger bowl and a smaller bowl of glazed salmon with sesame seeds, white rice and roasted broccoli.',
  },
  cookedOnceLabel: 'cooked once,',
  servingsLabel: 'servings',
  minutesLabel: 'min',
  portionLabel: 'portion',
  ofLabel: 'of',
  kcalTargetLabel: 'kcal meal target',
  allergiesLabel: 'Allergy',
  neverIncludeLabel: 'Never include',
  noAllergiesLabel: 'No allergies',
  caption:
    'Numbers are the app’s real result for Teriyaki Salmon Rice Bowls, Dec 30, 2026. The photo shows the same dish in two portion sizes.',
  screen: 'portions',
} as const

export type ScenarioCard = {
  id: string
  title: string
  body: string
  status: FeatureStatus
  screen?: ScreenKey
  crop?: 'top' | 'bottom'
  upcoming?: { status: FeatureStatus; text: string }
  options?: { title: string; items: ReadonlyArray<string>; note: string }
}

export const scenarios = {
  eyebrow: 'Real life',
  title: 'Made for the way families really eat.',
  lead: 'Plans change, tastes differ and there is always something left in the fridge. Here is how KitchenSaver handles the everyday moments, and what is still on the way.',
  swap: {
    id: 'changed-your-mind',
    title: 'Changed your mind?',
    body: 'Swap one dish, a whole day or the entire plan. Each new dish is shown next to the one it replaces, and nothing changes until you confirm.',
    status: 'built',
    switchLabel: 'What to change',
    options: [
      {
        key: 'dish',
        label: 'One dish',
        text: 'Open Other dishes to see alternatives that fit. Show other dishes brings more, with no repeats.',
        screen: 'other-dishes',
      },
      {
        key: 'day',
        label: 'One day',
        text: 'Each new dish is listed next to the one it replaces, so you can check the day before you apply it.',
        screen: 'replace-day',
      },
      {
        key: 'plan',
        label: 'Whole plan',
        text: 'Refresh every meal at once. Dishes marked Keep when replacing stay where they are.',
        screen: 'replace-week',
      },
    ],
    note: 'Portions, calories for the day and the shopping list update right after you confirm.',
  },
  cards: [
    {
      id: 'household',
      title: 'One household. Different needs.',
      body: 'Each person keeps their own calorie goal, allergies, never-include foods and food ratings. Allergies are strict rules in every plan. Ratings and Favorites only decide what comes first.',
      status: 'built',
      screen: 'person',
    },
    {
      id: 'shopping',
      title: 'Shopping made simpler.',
      body: 'One list for the whole plan, sorted by store section. Tap an item to see which meals need it, then mark it bought or leave it out.',
      status: 'built',
      screen: 'shopping-item',
    },
    {
      id: 'use-what-you-have',
      title: 'Use what you already have.',
      body: 'Tap I have enough, or enter how much is already at home. Only what is missing stays on the list.',
      status: 'built',
      screen: 'have-amount',
      crop: 'bottom',
      upcoming: {
        status: 'next',
        text: 'Plans built around what is already in your kitchen.',
      },
    },
    {
      id: 'plans-changed',
      title: 'Life doesn’t always follow a plan.',
      body: 'Had lunch out or an extra snack? KitchenSaver will suggest how to adjust the rest of the day, just for that person and only after you confirm.',
      status: 'next',
      options: {
        title: 'When plans change, you choose:',
        items: [
          'Adjust the remaining portions',
          'Pick from three alternatives',
          'Keep the plan as it is',
        ],
        note: 'Not in the app yet, so there is no screenshot.',
      },
    },
  ],
  cook: {
    title: 'Cook with confidence.',
    text: 'Every step comes with its own picture.',
    linkLabel: 'See Cook Mode',
    href: '#cook-mode',
  },
} as const satisfies {
  eyebrow: string
  title: string
  lead: string
  swap: {
    id: string
    title: string
    body: string
    status: FeatureStatus
    switchLabel: string
    options: ReadonlyArray<{
      key: string
      label: string
      text: string
      screen: ScreenKey
    }>
    note: string
  }
  cards: ReadonlyArray<ScenarioCard>
  cook: { title: string; text: string; linkLabel: string; href: string }
}

export const cookMode = {
  eyebrow: 'Cook Mode',
  title: 'Know what to do next, and what done looks like.',
  body: 'Cook Mode walks you through one shared recipe, one step at a time. Every step has its own picture, so even a first-time cook can see what to do and when it is ready.',
  helpersLabel: 'On every step',
  helpers: [
    'How long it takes, and whether to stay with it or leave it',
    'A safe inside temperature wherever the recipe needs one',
    'Each person’s portion, listed in the same recipe',
  ],
  statLabel: 'steps illustrated',
  screen: 'cook-step',
  screenNote: 'Step 5 in the app, with the safe temperature for salmon.',
  recipe: 'Teriyaki Salmon Rice Bowls',
  stagesLabel: 'Three of its eight steps',
  stages: [
    {
      phase: 'Prepare',
      step: 'Step 5 of 8',
      time: '3 min · Stay with it',
      file: 'teriyaki-salmon-step-5.webp',
      alt: 'A pastry brush spreading teriyaki glaze over two raw salmon fillets on a sheet pan next to broccoli.',
      text: 'Put the salmon and the broccoli on a sheet pan and brush the salmon with the glaze that is left in the pot. Wash your hands and the brush afterwards.',
    },
    {
      phase: 'Cook',
      step: 'Step 6 of 8',
      time: '12 min · Leave it',
      file: 'teriyaki-salmon-step-6.webp',
      alt: 'A fork flaking a roasted, glazed salmon fillet on the sheet pan with roasted broccoli.',
      text: 'Roast until the salmon flakes easily.',
      hint: 'Next, a food thermometer checks for 158°F (70°C) in the thickest part.',
    },
    {
      phase: 'Serve',
      step: 'Step 8 of 8',
      time: '3 min · Stay with it',
      file: 'teriyaki-salmon-step-8.webp',
      alt: 'A spoon drizzling teriyaki glaze over a bowl of rice topped with flaked salmon and broccoli, with sesame seeds on the side.',
      text: 'Divide the rice among bowls, top with the salmon and the broccoli and drizzle with the glaze you set aside and the sesame seeds.',
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  body: string
  helpersLabel: string
  helpers: ReadonlyArray<string>
  statLabel: string
  screen: ScreenKey
  screenNote: string
  recipe: string
  stagesLabel: string
  stages: ReadonlyArray<{
    phase: string
    step: string
    time: string
    file: string
    alt: string
    text: string
    hint?: string
  }>
}

export const engine = {
  eyebrow: 'Under the hood',
  title: 'A real engine, not an AI wrapper.',
  lead: 'Calories, portions and allergy checks come from plain, tested code. AI will only help you enter things faster, and you confirm everything it suggests.',
  aiDoesTitle: 'What AI will do',
  aiDoes: [
    'Recognize foods in a photo of your fridge or table. You check the names and grams.',
    'Turn “I ate 150 g of fried potatoes” into foods and portions you confirm.',
    'Turn a plain request like “something quick, no dairy” into menu filters.',
    'Write short explanations, always marked as an AI note.',
  ],
  aiNeverTitle: 'What AI never does',
  aiNever: [
    'Count calories, protein, fat or carbs.',
    'Decide whether a dish is safe for someone with an allergy.',
    'Invent recipes on the fly. Every recipe comes from the reviewed catalog.',
    'Decide access, limits or payments.',
  ],
  withoutAi:
    'Profiles, plans, swaps, shopping and Cook Mode run on the deterministic engine, with or without AI.',
  flowTitle: 'How a plan is made',
  flow: [
    {
      title: 'People & rules',
      body: 'Goals, allergies, never-include foods and ratings.',
    },
    {
      title: 'Safe recipe pool',
      body: 'Only published recipes that pass every hard rule.',
    },
    {
      title: 'Portions per person',
      body: 'One dish sized to each person’s goal.',
    },
    { title: 'Menu', body: 'Days and meals, in the menu style you chose.' },
    { title: 'Shopping list', body: 'Amounts summed by food and form.' },
    {
      title: 'Final safety check',
      body: 'The finished plan is checked against every person’s rules.',
    },
  ],
  principles: [
    'Exact decimal numbers in the database, rounded only for display.',
    'Food nutrition from USDA FoodData Central, with the source shown.',
    'Property-based tests check that a person allergic to X never gets X.',
    'Every recipe is reviewed and published before it can reach a plan.',
  ],
  statsTitle: 'By the numbers',
} as const

export const comparison = {
  eyebrow: 'Side by side',
  title: 'A typical meal planner and KitchenSaver.',
  caption: 'How KitchenSaver compares with a typical meal planner',
  typicalLabel: 'Typical meal planner',
  ourLabel: 'KitchenSaver',
  rows: [
    {
      topic: 'Household',
      typical: 'Often a plan per person, or grams divided by hand',
      ours: 'One plan, with a portion for each person',
      status: 'built',
    },
    {
      topic: 'Allergies',
      typical: 'Often a filter on recipe tags',
      ours: 'Hard rules, and unknown makeup counts as a risk',
      status: 'built',
    },
    {
      topic: 'Changes',
      typical: 'Often regenerate the whole plan',
      ours: 'One dish, a day or the whole plan, previewed first',
      status: 'built',
    },
    {
      topic: 'Shopping',
      typical: 'Often everything the recipes use',
      ours: 'Only what is missing, minus what you have at home',
      status: 'built',
    },
    {
      topic: 'Cooking',
      typical: 'Often text-only steps',
      ours: 'A checked picture for every step',
      status: 'built',
    },
    {
      topic: 'Daily effort',
      typical: 'Often daily logging and streaks',
      ours: 'Planned, not eaten. No streaks',
      status: 'built',
    },
    {
      topic: 'Plans change',
      typical: 'Often start the plan over',
      ours: 'Adapt the rest of the day for one person',
      status: 'next',
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  caption: string
  typicalLabel: string
  ourLabel: string
  rows: ReadonlyArray<{
    topic: string
    typical: string
    ours: string
    status: FeatureStatus
  }>
}

export const progressTeaser = {
  eyebrow: 'Progress',
  title: 'Built in the open.',
  lead: 'Work started on Nov 10, 2026. These are the latest changes, with real dates.',
  nextTitle: 'Next up',
  cta: 'See all progress',
} as const

export const privacy = {
  eyebrow: 'Privacy',
  title: 'Your household’s data stays yours.',
  lead: 'Profiles hold sensitive details like allergies and goals. Here is what protects them today.',
  points: [
    {
      title: 'Separated by account',
      body: 'The server checks who owns the data on every request.',
      status: 'built',
    },
    {
      title: 'Tested on every route',
      body: 'Each API route has its own data isolation test. A route without one fails the build.',
      status: 'built',
    },
    {
      title: 'AI keys stay on the server',
      body: 'When AI features arrive, provider keys stay on the server and every AI operation has limits and timeouts.',
      status: 'next',
    },
    {
      title: 'Delete your account',
      body: 'Account deletion is being built as part of the work before the beta.',
      status: 'in_progress',
    },
  ],
  link: 'Read the privacy page',
} as const satisfies {
  eyebrow: string
  title: string
  lead: string
  points: ReadonlyArray<{ title: string; body: string; status: FeatureStatus }>
  link: string
}

export const finalCta = {
  title: 'Your family’s week, planned in minutes.',
  body: 'Join the waitlist and we will let you know when the closed beta opens.',
} as const

export const notFound = {
  eyebrow: '404',
  title: 'This page is not on the menu.',
  body: 'The link may be old or mistyped. Everything we are building is on the home page.',
  cta: 'Back to the home page',
} as const
