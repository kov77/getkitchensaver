import type { FaqEntry } from './faq'
import type { FeatureStatus } from './home'
import type { ScreenKey } from './screens'

export type GuideSlug =
  | 'meal-planning-for-couples'
  | 'family-meal-planning-with-allergies'
  | 'weekly-meal-plan-and-grocery-list'

export type GuideSection = {
  id: string
  eyebrow: string
  title: string
  body: string
  screens: ReadonlyArray<ScreenKey>
}

export type RoadmapEntry = {
  label: string
  status: FeatureStatus
}

export type Guide = {
  slug: GuideSlug
  card: { title: string; body: string; footerLabel: string }
  breadcrumb: string
  eyebrow: string
  title: string
  lead: string
  problem: { title: string; paragraphs: ReadonlyArray<string> }
  sectionsTitle: string
  sections: ReadonlyArray<GuideSection>
  roadmap: {
    title: string
    lead: string
    entries: ReadonlyArray<RoadmapEntry>
  }
  faq: { title: string; entries: ReadonlyArray<FaqEntry> }
}

export const guideCommon = {
  waitlistCta: 'Join the waitlist',
  problemEyebrow: 'The problem',
  sectionsEyebrow: 'How KitchenSaver helps',
  roadmapEyebrow: 'Honest status',
  faqEyebrow: 'Questions',
  relatedEyebrow: 'More guides',
  relatedTitle: 'Plans for other households.',
  homeEyebrow: 'For your household',
  homeTitle: 'Plans for the way you eat.',
  homeLead:
    'Three common kitchens, three short guides. Each one shows the real screens and what is built today.',
} as const

export const rulesBlock = {
  eyebrow: 'Two kinds of rules',
  title: 'Hard rules decide what can be on the menu.',
  lead: 'Soft rules shape the menu. Hard rules are never traded for variety, speed or a full plan.',
  hard: {
    title: 'Hard rules',
    items: [
      'Food allergies',
      'Never include foods',
      'Unknown ingredient makeup counts as a risk',
    ],
  },
  soft: {
    title: 'Soft rules',
    items: ['Food ratings from 1 to 5', 'Favorites', 'Not for me'],
  },
  testNote:
    'On every code change, automated tests try one rule on many random households: a person with an allergy to X never gets X in a plan.',
  limitsTitle: 'What we cannot promise',
  limits:
    'KitchenSaver is not a medical service and cannot guarantee that a meal is free of allergens. Recipes and labels change, so always check product labels. Guests are added as simple extra portions, without allergy checks, and the app says so.',
} as const

export const storeSections = {
  eyebrow: 'Sorted like the store',
  title: 'Walk the aisles once.',
  lead: 'The grocery list groups every item by store section, in this order.',
  sections: [
    'Fruit and vegetables',
    'Meat and fish',
    'Dairy and eggs',
    'Bakery',
    'Grains, pasta and legumes',
    'Pantry',
    'Other',
  ],
  marksTitle: 'Three marks for every item',
  marks: ['Bought', 'I already have it', 'Don’t buy'],
} as const

export const guides = {
  'meal-planning-for-couples': {
    slug: 'meal-planning-for-couples',
    card: {
      title: 'Meal planning for couples',
      body: 'One dish for both of you, each portion sized to your own calorie goal.',
      footerLabel: 'Couples',
    },
    breadcrumb: 'Meal planning for couples',
    eyebrow: 'For couples',
    title: 'Meal planning for couples, one dish and two portions.',
    lead: 'You eat together, but your calorie goals are not the same. KitchenSaver plans one menu for both of you, cooks each dish once and gives each of you a portion sized to your own goal.',
    problem: {
      title: 'Two goals, one stove.',
      paragraphs: [
        'Many couples share dinner but not a calorie goal. One of you may aim for 2,600 kcal a day and the other for 1,800. A typical meal planner answers with two separate plans, or with one plan and a calculator, and someone ends up weighing and recalculating every portion.',
        'Tastes add a second layer. One of you rates salmon a 5 and the other cannot stand olives. Plan around one person and the other eats a compromise all week.',
      ],
    },
    sectionsTitle: 'One plan for both of you.',
    sections: [
      {
        id: 'couples-people',
        eyebrow: 'Two people',
        title: 'Add each of you once.',
        body: 'Each person gets a profile with a name, a date of birth and a daily calorie goal. Set the goal yourself or start from a maintenance estimate based on the DRI 2023 formula. Protein, fat and carbs targets are optional.',
        screens: ['people'],
      },
      {
        id: 'couples-portions',
        eyebrow: 'One recipe',
        title: 'Cook once, split by goal.',
        body: 'When you create a plan, you choose who is eating. Each dish is cooked once, and KitchenSaver works out a portion for each of you, like a 1× portion and a 0.75× portion, with calories, protein, fat and carbs for each.',
        screens: ['create-who', 'portions'],
      },
      {
        id: 'couples-day',
        eyebrow: 'Every day',
        title: 'See where each of you stands.',
        body: 'For every day you see how much of each person’s calorie goal the plan covers. It is a plan, not a food log: there is nothing to tick off after each meal and no streak to keep.',
        screens: ['day-calories'],
      },
      {
        id: 'couples-tastes',
        eyebrow: 'Different tastes',
        title: 'Room for picky eaters.',
        body: 'Rate foods from 1 to 5 and mark dishes as Favorites or Not for me. The planner leans toward what you both enjoy. Tastes are soft rules: they shape the menu but never block a dish. Allergies are hard rules.',
        screens: ['plan-marks', 'person'],
      },
    ],
    roadmap: {
      title: 'Built today, coming next.',
      lead: 'Everything above works in the December 2026 development build. One thing for couples is still ahead.',
      entries: [
        { label: 'Profiles with your own calorie goal', status: 'built' },
        { label: 'One dish, a portion for each person', status: 'built' },
        { label: 'Calories for the day, per person', status: 'built' },
        {
          label: 'Food ratings, Favorites and Not for me',
          status: 'built',
        },
        {
          label:
            'Plans Changed: had a snack or ate out? Adjust the rest of the day for just that person, only after you confirm',
          status: 'next',
        },
      ],
    },
    faq: {
      title: 'Couples ask.',
      entries: [
        {
          id: 'couples-same-meal',
          question:
            'Can we have different calorie goals and still eat the same meal?',
          answer:
            'Yes, that is the main idea. You both eat the same dish, and each portion is sized to that person’s goal for the meal.',
        },
        {
          id: 'couples-allergy',
          question: 'What if one of us has a food allergy?',
          answer:
            'Allergies and never-include foods are hard rules, and the plan never relaxes them to fill a meal. No app can promise zero risk, so always check product labels.',
        },
        {
          id: 'couples-logging',
          question: 'Do we have to log what we eat?',
          answer:
            'No. The plan counts as planned, not eaten. You do not tick off meals every day.',
        },
        {
          id: 'couples-guests',
          question: 'Can we cook for guests too?',
          answer:
            'Yes, as simple extra portions. Guests have no personal calorie goal and their allergies are not checked, and the app says so.',
        },
      ],
    },
  },
  'family-meal-planning-with-allergies': {
    slug: 'family-meal-planning-with-allergies',
    card: {
      title: 'Family meal planning with allergies',
      body: 'Allergies and never-include foods as hard rules, with label checks.',
      footerLabel: 'Families with allergies',
    },
    breadcrumb: 'Family meal planning with allergies',
    eyebrow: 'For families with allergies',
    title: 'Family meal planning with allergies, without bending the rules.',
    lead: 'When one person at the table has a food allergy, every dish has to work around it. KitchenSaver keeps allergies and never-include foods as hard rules in one shared family meal plan, and asks you to check a label when it matters.',
    problem: {
      title: 'One allergy changes every meal.',
      paragraphs: [
        'A peanut allergy is not a preference. It has to hold for every breakfast, lunch and dinner, for every recipe and every swap. Many planners treat it as one more filter, and a filter is easy to loosen when the menu runs short.',
        'Labels add doubt. The same product can contain an allergen in one brand and not in another, and an ingredient with unknown makeup tells you nothing either way.',
      ],
    },
    sectionsTitle: 'Rules first, menu second.',
    sections: [
      {
        id: 'allergies-setup',
        eyebrow: 'From day one',
        title: 'Allergies come first.',
        body: 'Setup always asks about food allergies, from milk and peanuts to sesame and sulphites. Each person in the household has their own list, plus never-include foods they simply do not want to see, like mushrooms.',
        screens: ['allergies'],
      },
      {
        id: 'allergies-hard-rules',
        eyebrow: 'Hard rules',
        title: 'Never relaxed, never guessed.',
        body: 'A dish that breaks an allergy or a never-include rule is not planned. If an ingredient’s makeup is unknown, KitchenSaver treats it as a risk, not as allergen-free. When no recipe fits a meal, the slot stays empty and the app explains why.',
        screens: ['person'],
      },
      {
        id: 'allergies-labels',
        eyebrow: 'Labels',
        title: 'Check the label once.',
        body: 'When an allergen depends on the brand, the app asks you to check the label. Copy what the package says into Saved labels, and the plan counts that confirmation for exactly that product.',
        screens: ['labels', 'label-form'],
      },
      {
        id: 'allergies-warnings',
        eyebrow: 'Every dish',
        title: 'Warnings where you need them.',
        body: 'Each dish shows one short line with what it contains and how many notes it has. Tap it to see every detail before you shop or cook.',
        screens: ['choose-menu'],
      },
    ],
    roadmap: {
      title: 'Built today, coming next.',
      lead: 'The safety rules are built into how every plan is made, not added on top. Here is what works now and what is planned.',
      entries: [
        {
          label: 'Allergies and never-include foods as hard rules',
          status: 'built',
        },
        { label: 'Unknown makeup counts as a risk', status: 'built' },
        { label: 'Saved labels for brand-specific products', status: 'built' },
        { label: 'Warnings on every dish', status: 'built' },
        {
          label:
            'Ingredient swaps, like chicken for fish, chosen from checked recipes rather than edited by hand',
          status: 'next',
        },
      ],
    },
    faq: {
      title: 'Families ask.',
      entries: [
        {
          id: 'allergies-trust',
          question: 'Can I rely on the plan with a food allergy?',
          answer:
            'The plan never relaxes allergies or never-include foods, and unknown makeup counts as a risk. Still, no app can promise zero risk, so always check product labels.',
        },
        {
          id: 'allergies-list',
          question: 'Which allergies can I add?',
          answer:
            'Milk, eggs, fish, crustaceans, molluscs, tree nuts, peanuts, wheat, soy, sesame, mustard and sulphites, plus Other for anything else.',
        },
        {
          id: 'allergies-empty',
          question: 'What happens when no recipe fits?',
          answer:
            'The meal stays empty and the app tells you why. Allergies and never-include items are never relaxed to fill a plan.',
        },
        {
          id: 'allergies-guests',
          question: 'Are guests checked for allergies?',
          answer:
            'No. Guests are simple extra portions without allergy checks, and the app says so. Add anyone with an allergy as a person in your household.',
        },
      ],
    },
  },
  'weekly-meal-plan-and-grocery-list': {
    slug: 'weekly-meal-plan-and-grocery-list',
    card: {
      title: 'Weekly meal plan and grocery list',
      body: 'Plan up to seven days and shop only for what is missing.',
      footerLabel: 'Weekly plan and grocery list',
    },
    breadcrumb: 'Weekly meal plan and grocery list',
    eyebrow: 'Plan and shop',
    title: 'A weekly meal plan and a grocery list of only what’s missing.',
    lead: 'Plan one, three or seven days for the whole household. KitchenSaver turns the dishes into one grocery list grouped by store section, and you mark what you already have so you buy only the rest.',
    problem: {
      title: 'The list is where plans fall apart.',
      paragraphs: [
        'A week of dinners is easy to sketch. Turning it into a grocery list is the slow part: adding up the same avocado across several recipes, checking the pantry, and still buying a second jar of something you already had.',
        'Then one dish changes on Wednesday, and the list you wrote on Sunday is already out of date.',
      ],
    },
    sectionsTitle: 'From plan to cart.',
    sections: [
      {
        id: 'grocery-week',
        eyebrow: 'Your week',
        title: 'Plan the days you need.',
        body: 'Pick 1, 3 or 7 days, choose breakfast, lunch, dinner or a snack, and set a cooking time limit of 15, 30 or 45 minutes per dish, waiting time included.',
        screens: ['create-when'],
      },
      {
        id: 'grocery-menu',
        eyebrow: 'Your menu',
        title: 'Fewer products, if you want.',
        body: 'Choose one of three menus: Balanced, More variety, or Shared ingredients, which reuses ingredients across dishes so the grocery list has fewer different products.',
        screens: ['choose-menu'],
      },
      {
        id: 'grocery-list',
        eyebrow: 'Your list',
        title: 'One grocery list for every dish.',
        body: 'Quantities add up across dishes by product and by form, raw, cooked or canned. Every item shows which dishes and days it is for, with grams for each. Add your own items by hand.',
        screens: ['shopping', 'shopping-item'],
      },
      {
        id: 'grocery-missing',
        eyebrow: 'Your kitchen',
        title: 'Buy only what is missing.',
        body: 'Have some at home already? Enter how much you have, and only the rest stays on the list. Mark the other items as Bought, I already have it or Don’t buy as you go.',
        screens: ['have-amount'],
      },
      {
        id: 'grocery-changes',
        eyebrow: 'Your changes',
        title: 'Swap a dish, the list follows.',
        body: 'Replace one dish, a day or the whole plan and see every change before it applies. Once you confirm, portions, calories and the grocery list update at once.',
        screens: ['replace-day'],
      },
    ],
    roadmap: {
      title: 'Built today, coming next.',
      lead: 'Planning and shopping work end to end in the development build. One shortcut is planned.',
      entries: [
        { label: 'Plans for 1, 3 or 7 days', status: 'built' },
        { label: 'A grocery list grouped by store section', status: 'built' },
        {
          label:
            'Bought, I already have it, Don’t buy and How much do you have?',
          status: 'built',
        },
        { label: 'The list updates after every swap', status: 'built' },
        {
          label:
            'What I have: enter food at home and the list subtracts it, without tracking your fridge every day',
          status: 'next',
        },
      ],
    },
    faq: {
      title: 'Shoppers ask.',
      entries: [
        {
          id: 'grocery-length',
          question: 'How long can a meal plan be?',
          answer:
            'One, three or seven days, with the meals you choose: breakfast, lunch, dinner or a snack.',
        },
        {
          id: 'grocery-updates',
          question: 'Does the grocery list change when I change the plan?',
          answer:
            'Yes. After you confirm a swap, the list is recalculated together with portions and calories.',
        },
        {
          id: 'grocery-own-items',
          question: 'Can I add things that are not in a recipe?',
          answer: 'Yes. Add your own items to the list by hand.',
        },
        {
          id: 'grocery-pantry',
          question: 'Do I have to track my pantry?',
          answer:
            'No. Mark items while you shop, or enter how much you have of one item. A feature that subtracts everything you have at home is coming next.',
        },
      ],
    },
  },
} as const satisfies Record<GuideSlug, Guide>

export const guideSlugs = Object.keys(guides) as Array<GuideSlug>

export const guidePath = (slug: GuideSlug) => `/${slug}`
