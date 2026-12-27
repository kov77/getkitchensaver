import type { AnalyticsProvider } from './index'

declare global {
  interface Window {
    umami?: {
      track: (name: string, data?: Record<string, string | number>) => void
    }
  }
}

export const umamiProvider: AnalyticsProvider = {
  send: (name, properties) => {
    window.umami?.track(name, properties)
  },
}

export const consoleProvider: AnalyticsProvider = {
  send: (name, properties) => {
    console.info('[analytics]', name, properties)
  },
}

export const noopProvider: AnalyticsProvider = {
  send: () => undefined,
}
