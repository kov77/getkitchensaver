export const ctaLocations = [
  'header',
  'mobile_menu',
  'hero',
  'how_it_works',
  'final',
  'progress',
  'about',
  'guide',
  'not_found',
] as const

export type CtaLocation = (typeof ctaLocations)[number]

export type Platform = 'iphone' | 'android' | 'not_specified'

export type WaitlistErrorReason =
  'network' | 'rejected' | 'rate_limited' | 'unconfigured'

export type AnalyticsEventMap = {
  waitlist_submit: { platform: Platform; source: string }
  waitlist_error: { reason: WaitlistErrorReason }
  cta_click: { location: CtaLocation }
  scroll_depth: { depth: 50 | 90 }
  progress_view: Record<string, never>
  faq_open: { question: string }
  outbound_click: { url: string }
}

export type AnalyticsEventName = keyof AnalyticsEventMap

export type AnalyticsProperties = Record<string, string | number>

export const analyticsEventNames = [
  'waitlist_submit',
  'waitlist_error',
  'cta_click',
  'scroll_depth',
  'progress_view',
  'faq_open',
  'outbound_click',
] as const satisfies ReadonlyArray<AnalyticsEventName>

export const isAnalyticsEventName = (
  value: string,
): value is AnalyticsEventName =>
  analyticsEventNames.some((eventName) => eventName === value)
