export type ScreenEntry = {
  file: string
  alt: string
  caption: string
}

const build = 'December 2026 development build'

const caption = (screen: string) => `KitchenSaver ${screen}, ${build}`

export const screens = {
  'plan-week': {
    file: '01-plan-week.png',
    alt: 'KitchenSaver plan for Dec 27 to Jan 2: breakfast, lunch and dinner cards for Sunday, and calories for the day for Alex and Jamie.',
    caption: caption('plan screen'),
  },
  'plan-marks': {
    file: '01b-plan-marks.png',
    alt: 'Plan cards marked with a heart for Favorites and a thumbs down for Not for me.',
    caption: caption('plan screen with taste marks'),
  },
  portions: {
    file: '02-portions.png',
    alt: 'Black Bean Stuffed Avocado in Cook Mode: Alex gets a 1.75× portion, 816 of 780 kcal, Jamie a 1.25× portion, 583 of 540 kcal, with protein, fat and carbs.',
    caption: caption('Cook Mode portions'),
  },
  'portions-sheet': {
    file: '02b-portions-sheet.png',
    alt: 'Recipe sheet for Black Bean Stuffed Avocado with portions: Alex 1.75 × serving, 816 kcal, Jamie 1.25 × serving, 583 kcal, and the ingredient list.',
    caption: caption('recipe sheet'),
  },
  'choose-menu': {
    file: '03-choose-menu.png',
    alt: 'Choose a menu screen with Balanced, More variety and Shared ingredients options, 21 of 21 meals, and allergen notes on dish cards.',
    caption: caption('menu choice screen'),
  },
  'other-dishes': {
    file: '04-other-dishes.png',
    alt: 'Other dishes for Dinner: three alternatives with View recipe and Choose buttons, and Show other dishes below.',
    caption: caption('Other dishes sheet'),
  },
  'replace-day': {
    file: '05-replace-day.png',
    alt: 'New dishes for Sun, Dec 27: three swaps, each shown as a new dish instead of the old one, with Apply changes: 3.',
    caption: caption('day replacement preview'),
  },
  'replace-week': {
    file: '05b-replace-week.png',
    alt: 'New dishes for the whole plan: a list of swaps by day and meal, with Apply changes: 21.',
    caption: caption('whole plan replacement preview'),
  },
  'cook-step': {
    file: '06-cook-step.png',
    alt: 'Cook Mode step 1 of 4, Prepare: a picture of black beans draining in a colander, with the step text and timing.',
    caption: caption('Cook Mode step'),
  },
  shopping: {
    file: '07-shopping.png',
    alt: 'Shopping list grouped by store section, with Avocado showing 500 g at home and 1161.3 g more needed.',
    caption: caption('shopping list'),
  },
  'have-amount': {
    file: '08-have-amount.png',
    alt: 'How much do you have? sheet for Avocado with 500 g entered: the meals need 1661.3 g and anything missing stays on the list.',
    caption: caption('home amount sheet'),
  },
  person: {
    file: '09-person.png',
    alt: 'Profile for Jamie: Peanuts under food allergies, Mushrooms under never include, and food ratings Salmon 5, Avocado 4, Olives 1.',
    caption: caption('person profile'),
  },
  favorites: {
    file: '10-favorites.png',
    alt: 'Favorites screen with Liked and Not for me tabs and four liked dishes.',
    caption: caption('Favorites screen'),
  },
  labels: {
    file: '11-my-products.png',
    alt: 'Saved labels screen: a confirmed soy sauce label, Tamari gluten-free, checked on Dec 27, 2026, containing soy.',
    caption: caption('Saved labels screen'),
  },
  'create-who': {
    file: '12-create-who.png',
    alt: 'Who is eating? step with Alex, 2,600 kcal a day, and Jamie, 1,800 kcal a day, and an option to add extra portions for guests.',
    caption: caption('plan setup, who is eating'),
  },
  'create-when': {
    file: '13-create-when.png',
    alt: 'When? step: start date Dec 27, 2026, 7 days, breakfast, lunch and dinner, up to 45 minutes of cooking per meal.',
    caption: caption('plan setup, when'),
  },
  allergies: {
    file: '15-allergies.png',
    alt: 'Food allergies setup: Yes selected, and Peanuts picked from Milk, Eggs, Fish, Crustaceans, Molluscs, Tree nuts, Wheat, Soy, Sesame, Mustard, Sulphites and Other.',
    caption: caption('allergy setup'),
  },
  'label-form': {
    file: '11b-label-form.png',
    alt: 'Confirm Soy sauce form: package name Tamari, gluten-free, ingredients as printed on the label, Soy marked under Contains, and a May contain list.',
    caption: caption('label check form'),
  },
  people: {
    file: '16-people.png',
    alt: 'Your people screen with Alex, 36, custom goal 2,600 kcal a day, and Jamie, 33, custom goal 1,800 kcal a day.',
    caption: caption('people screen'),
  },
  'day-calories': {
    file: '17-day-calories.png',
    alt: 'Calories for this day: Alex planned 2,340 of 2,600 kcal and Jamie 1,620 of 1,800 kcal, marked planned, not eaten.',
    caption: caption('calories for the day'),
  },
  'shopping-item': {
    file: '20-shopping-item.png',
    alt: 'Shopping item Avocado, 1661.3 g, listing the dishes and days it is needed for, with Mark as bought, I already have it and Don’t buy.',
    caption: caption('shopping item details'),
  },
} as const satisfies Record<string, ScreenEntry>

export type ScreenKey = keyof typeof screens
