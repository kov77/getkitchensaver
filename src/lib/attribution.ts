export type FirstTouch = {
  source: string
  medium: string
  campaign: string
  content: string
  term: string
  referrer: string
  landingPath: string
}

const storageKey = 'kitchensaver:first-touch'

const parameterNames = {
  source: 'utm_source',
  medium: 'utm_medium',
  campaign: 'utm_campaign',
  content: 'utm_content',
  term: 'utm_term',
} as const

const referrerHost = (): string => {
  if (!document.referrer) return ''
  try {
    const host = new URL(document.referrer).hostname
    return host === window.location.hostname ? '' : host
  } catch {
    return ''
  }
}

const readStored = (): FirstTouch | null => {
  try {
    const stored = window.sessionStorage.getItem(storageKey)
    return stored ? (JSON.parse(stored) as FirstTouch) : null
  } catch {
    return null
  }
}

export const captureFirstTouch = (): void => {
  if (readStored()) return
  const parameters = new URLSearchParams(window.location.search)
  const firstTouch: FirstTouch = {
    source: parameters.get(parameterNames.source) ?? '',
    medium: parameters.get(parameterNames.medium) ?? '',
    campaign: parameters.get(parameterNames.campaign) ?? '',
    content: parameters.get(parameterNames.content) ?? '',
    term: parameters.get(parameterNames.term) ?? '',
    referrer: referrerHost(),
    landingPath: window.location.pathname,
  }
  try {
    window.sessionStorage.setItem(storageKey, JSON.stringify(firstTouch))
  } catch {
    return
  }
}

export const getFirstTouch = (): FirstTouch | null => readStored()

export const describeSource = (firstTouch: FirstTouch | null): string => {
  if (!firstTouch) return 'direct'
  return firstTouch.source || firstTouch.referrer || 'direct'
}
