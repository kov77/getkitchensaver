import { captureFirstTouch } from '../attribution'
import { isAnalyticsEventName, type AnalyticsProperties } from './events'
import { track, trackRaw } from './index'

const datasetPrefix = 'analytics'

const propertiesFromDataset = (element: HTMLElement): AnalyticsProperties => {
  const properties: AnalyticsProperties = {}
  for (const [key, value] of Object.entries(element.dataset)) {
    if (key === 'analyticsEvent' || !key.startsWith(datasetPrefix)) continue
    if (value === undefined) continue
    const name = key.slice(datasetPrefix.length)
    properties[name.charAt(0).toLowerCase() + name.slice(1)] = value
  }
  return properties
}

const outboundUrl = (anchor: HTMLAnchorElement): string | null => {
  try {
    const url = new URL(anchor.href, window.location.href)
    const isWeb = url.protocol === 'http:' || url.protocol === 'https:'
    if (!isWeb || url.hostname === window.location.hostname) return null
    return `${url.origin}${url.pathname}`
  } catch {
    return null
  }
}

const handleClick = (event: MouseEvent): void => {
  if (!(event.target instanceof Element)) return
  const tracked = event.target.closest<HTMLElement>('[data-analytics-event]')
  const eventName = tracked?.dataset.analyticsEvent
  if (tracked && eventName && isAnalyticsEventName(eventName)) {
    trackRaw(eventName, propertiesFromDataset(tracked))
  }
  const anchor = event.target.closest<HTMLAnchorElement>('a[href]')
  const url = anchor ? outboundUrl(anchor) : null
  if (url) track('outbound_click', { url })
}

const watchScrollDepth = (): void => {
  const thresholds = [50, 90] as const
  const reached = new Set<number>()
  let scheduled = false

  const measure = (): void => {
    scheduled = false
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight
    if (scrollable <= 0) return
    const percent = (window.scrollY / scrollable) * 100
    for (const depth of thresholds) {
      if (percent >= depth && !reached.has(depth)) {
        reached.add(depth)
        track('scroll_depth', { depth })
      }
    }
    if (reached.size === thresholds.length) {
      window.removeEventListener('scroll', schedule)
    }
  }

  const schedule = (): void => {
    if (scheduled) return
    scheduled = true
    window.requestAnimationFrame(measure)
  }

  window.addEventListener('scroll', schedule, { passive: true })
}

export const startAnalytics = (): void => {
  captureFirstTouch()
  document.addEventListener('click', handleClick)
  if (document.body.dataset.trackScrollDepth === 'true') watchScrollDepth()
}
