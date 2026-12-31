export type Fact = {
  label: string
  value: string
  asOf: string
  source: string
  confirmed: boolean
}

const engineeringSource = 'KitchenSaver main repository'
const catalogSource = 'KitchenSaver catalog release'

export const facts = {
  recipes: {
    label: 'recipes in the catalog',
    value: '500',
    asOf: '2026-12-21',
    source: catalogSource,
    confirmed: false,
  },
  foods: {
    label: 'foods in the reference',
    value: '210',
    asOf: '2026-12-21',
    source: catalogSource,
    confirmed: false,
  },
  illustratedSteps: {
    label: 'recipe steps with a checked picture',
    value: '2,149 of 2,149',
    asOf: '2026-12-26',
    source: catalogSource,
    confirmed: false,
  },
  automatedTests: {
    label: 'automated tests',
    value: '~2,300',
    asOf: '2026-12-27',
    source: engineeringSource,
    confirmed: false,
  },
  mergedPullRequests: {
    label: 'merged pull requests',
    value: '118',
    asOf: '2026-12-26',
    source: engineeringSource,
    confirmed: false,
  },
  architectureDecisions: {
    label: 'recorded architecture decisions',
    value: '100+',
    asOf: '2026-12-26',
    source: engineeringSource,
    confirmed: false,
  },
  developmentStarted: {
    label: 'development started',
    value: 'Nov 10, 2026',
    asOf: '2026-11-10',
    source: engineeringSource,
    confirmed: false,
  },
} as const satisfies Record<string, Fact>

export const asOfPrefix = 'as of'

export type FactKey = keyof typeof facts

export const unconfirmedFacts = (): Array<FactKey> =>
  (Object.keys(facts) as Array<FactKey>).filter((key) => !facts[key].confirmed)
