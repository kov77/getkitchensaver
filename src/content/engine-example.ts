import rawExample from '~assets/engine-output/teriyaki-salmon-rice-bowls.json'

export type EnginePerson = {
  name: string
  dailyGoalKcal: number
  allergies: Array<string>
  neverInclude?: Array<string>
  portionFactor: number
  portionKcal: number
  mealTargetKcal: number
  proteinG: number
  fatG: number
  carbsG: number
}

export type EngineExample = {
  source: string
  capturedAt: string
  screenshot: string
  recipe: {
    title: string
    cuisine: string
    totalMinutes: number
    activeMinutes: number
    servingsToCook: number
    perServing: { kcal: number; proteinG: number; fatG: number; carbsG: number }
  }
  people: Array<EnginePerson>
  day: {
    date: string
    meals: Array<string>
    alex: { plannedKcal: number; shareOfGoal: number; portionsKcal: number }
    jamie: { plannedKcal: number; shareOfGoal: number; portionsKcal: number }
    note: string
  }
  ingredientsForAll: Array<{ food: string; grams: number }>
}

export const engineExample: EngineExample = rawExample

export const dayTotals = [
  { name: 'Alex', ...engineExample.day.alex },
  { name: 'Jamie', ...engineExample.day.jamie },
]
