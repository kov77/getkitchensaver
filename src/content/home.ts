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

export type Feature = {
  id: string
  eyebrow: string
  title: string
  body: string
  status: FeatureStatus
  screens: ReadonlyArray<ScreenKey>
  upcoming?: {
    title: string
    options: ReadonlyArray<string>
    note: string
  }
}

export const features = {
  eyebrow: 'Why KitchenSaver',
  title: 'Built for real households.',
  items: [
    {
      id: 'one-plan',
      eyebrow: 'Whole household',
      title: 'Cook once. Serve everyone their portion.',
      body: 'Many planners make a separate plan per person or leave you dividing grams by hand. KitchenSaver keeps one menu for the table and sizes each portion to that person’s own calorie goal.',
      status: 'built',
      screens: ['people', 'portions'],
    },
    {
      id: 'safety',
      eyebrow: 'Safety first',
      title: 'Keep allergies as hard rules.',
      body: 'Allergies and never-include foods are strict limits, never traded for variety. If an ingredient’s makeup is unknown, we count it as a risk. Where allergens depend on the brand, you confirm the label.',
      status: 'built',
      screens: ['person', 'labels'],
    },
    {
      id: 'tastes',
      eyebrow: 'Your tastes',
      title: 'Let preferences guide, not block.',
      body: 'Rate foods from 1 to 5, save Favorites and mark dishes Not for me. These soft rules decide what the engine picks first, without shrinking the menu the way allergies do.',
      status: 'built',
      screens: ['favorites', 'plan-marks'],
    },
    {
      id: 'shopping',
      eyebrow: 'Smart shopping',
      title: 'Shop only for what’s missing.',
      body: 'One list for the whole plan, sorted like the store. See which dishes need each item, mark what you already have, enter how much is at home and buy only the rest.',
      status: 'built',
      screens: ['shopping-item', 'have-amount'],
    },
    {
      id: 'calm',
      eyebrow: 'Calm by design',
      title: 'Plan ahead. Skip the daily logging.',
      body: 'A plan counts as planned, not eaten, so there is nothing to tick off after every meal. No streaks and no guilt, just the few screens people actually use.',
      status: 'built',
      screens: ['day-calories'],
    },
    {
      id: 'plans-changed',
      eyebrow: 'Life happens',
      title: 'Adapt the rest of the day.',
      body: 'Had a snack or dinner out? KitchenSaver will suggest how to adjust the rest of the day. Only the person it affects changes, and only after you confirm.',
      status: 'next',
      screens: [],
      upcoming: {
        title: 'When plans change, you choose:',
        options: [
          'Adjust the remaining portions',
          'Pick from three alternatives',
          'Keep the plan as it is',
        ],
        note: 'Not in the app yet, so there is no screenshot.',
      },
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  items: ReadonlyArray<Feature>
}

export const planControl = {
  eyebrow: 'Easy control',
  title: 'Change anything in two taps.',
  lead: 'Swap one dish, a whole day or the full plan. You see every change before it happens, and nothing changes until you confirm.',
  optionsLabel: 'Ways to change a plan',
  options: [
    {
      title: 'One dish',
      body: 'Other dishes shows suitable alternatives. Show other dishes brings the next ones, with no repeats.',
      screen: 'other-dishes',
    },
    {
      title: 'One day',
      body: 'Every swap is listed as one dish instead of another before you apply it.',
      screen: 'replace-day',
    },
    {
      title: 'The whole plan',
      body: 'Refresh every meal at once. Dishes marked Keep when replacing stay where they are.',
      screen: 'replace-week',
    },
  ],
  notes: [
    'Portions, calories for the day and the shopping list update right after you confirm.',
    'Plans for 1, 3 or 7 days, with up to 15, 30 or 45 minutes per dish.',
    'If no recipe fits a meal, the slot stays empty and we explain why. Allergies and never-include items are never relaxed.',
  ],
} as const satisfies {
  eyebrow: string
  title: string
  lead: string
  optionsLabel: string
  options: ReadonlyArray<{ title: string; body: string; screen: ScreenKey }>
  notes: ReadonlyArray<string>
}

export const cookMode = {
  eyebrow: 'Cook Mode',
  title: 'Cook step by step, with a picture for every step.',
  body: 'One shared recipe, with each person’s portion listed separately. Every step has its own illustration, and each match was checked by hand against the food, the cut and the action in the text.',
  statLabel: 'steps illustrated',
  screen: 'cook-step',
  recipe: 'Teriyaki Salmon Rice Bowls',
  stepsLabel: 'Step pictures from the recipe',
  steps: [
    {
      file: 'teriyaki-salmon-step-4.webp',
      alt: 'A whisk stirring a thick, glossy teriyaki glaze in a small pot on the stove.',
      title: 'Step 4',
      text: 'Simmer soy sauce, honey, ginger, garlic and cornstarch until the glaze thickens. Set half aside.',
    },
    {
      file: 'teriyaki-salmon-step-5.webp',
      alt: 'A pastry brush spreading teriyaki glaze over two raw salmon fillets on a sheet pan next to broccoli.',
      title: 'Step 5',
      text: 'Put the salmon and broccoli on a sheet pan and brush the salmon with the glaze from the pot.',
    },
    {
      file: 'teriyaki-salmon-step-6.webp',
      alt: 'A fork flaking a roasted, glazed salmon fillet on the sheet pan with roasted broccoli.',
      title: 'Step 6',
      text: 'Roast until the salmon flakes easily.',
    },
    {
      file: 'teriyaki-salmon-step-7.webp',
      alt: 'A food thermometer in the thickest part of a glazed salmon fillet, with roasted broccoli on the pan.',
      title: 'Step 7',
      text: 'Check that a food thermometer reads 158°F (70°C) in the thickest part of the fish.',
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  body: string
  statLabel: string
  screen: ScreenKey
  recipe: string
  stepsLabel: string
  steps: ReadonlyArray<{
    file: string
    alt: string
    title: string
    text: string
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
