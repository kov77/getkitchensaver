import type { WaitlistAdapter, WaitlistResult, WaitlistSignup } from './index'

const endpointBase = 'https://app.loops.so/api/newsletter-form/'
const timeoutMs = 10_000

export const loopsFields = {
  source: 'source',
  userGroup: 'userGroup',
  platform: 'platform',
  utmSource: 'utmSource',
  utmMedium: 'utmMedium',
  utmCampaign: 'utmCampaign',
  referrer: 'referrer',
  landingPath: 'landingPath',
} as const

const signupSource = 'Website waitlist'
const signupGroup = 'waitlist'

const buildBody = ({ email, platform, firstTouch }: WaitlistSignup) => {
  const body = new URLSearchParams({
    email,
    [loopsFields.source]: signupSource,
    [loopsFields.userGroup]: signupGroup,
    [loopsFields.platform]: platform,
  })
  if (firstTouch) {
    const optional: Array<[string, string]> = [
      [loopsFields.utmSource, firstTouch.source],
      [loopsFields.utmMedium, firstTouch.medium],
      [loopsFields.utmCampaign, firstTouch.campaign],
      [loopsFields.referrer, firstTouch.referrer],
      [loopsFields.landingPath, firstTouch.landingPath],
    ]
    for (const [name, value] of optional) {
      if (value) body.set(name, value.slice(0, 200))
    }
  }
  return body
}

const readSuccess = async (response: Response): Promise<boolean> => {
  try {
    const payload: unknown = await response.json()
    return (
      typeof payload === 'object' &&
      payload !== null &&
      'success' in payload &&
      payload.success === true
    )
  } catch {
    return false
  }
}

export const createLoopsAdapter = (formId: string): WaitlistAdapter => ({
  submit: async (signup): Promise<WaitlistResult> => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), timeoutMs)
    try {
      const response = await fetch(
        `${endpointBase}${encodeURIComponent(formId)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: buildBody(signup).toString(),
          signal: controller.signal,
        },
      )
      if (response.status === 429) return { ok: false, reason: 'rate_limited' }
      if (response.ok && (await readSuccess(response))) return { ok: true }
      return { ok: false, reason: 'rejected' }
    } catch {
      return { ok: false, reason: 'network' }
    } finally {
      window.clearTimeout(timer)
    }
  },
})
