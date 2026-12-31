import type {
  AnalyticsEventMap,
  AnalyticsEventName,
  AnalyticsProperties,
} from './events'
import { consoleProvider, noopProvider, umamiProvider } from './providers'

export type AnalyticsProvider = {
  send: (name: AnalyticsEventName, properties: AnalyticsProperties) => void
}

const resolveProvider = (): AnalyticsProvider => {
  if (import.meta.env.SITE_ENV === 'development') return consoleProvider
  if (window.umami) return umamiProvider
  return noopProvider
}

export const trackRaw = (
  name: AnalyticsEventName,
  properties: AnalyticsProperties,
): void => {
  try {
    resolveProvider().send(name, properties)
  } catch {
    return
  }
}

export const track = <Name extends AnalyticsEventName>(
  name: Name,
  properties: AnalyticsEventMap[Name],
): void => trackRaw(name, properties)
