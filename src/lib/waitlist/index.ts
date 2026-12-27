import type { FirstTouch } from '../attribution'
import type { Platform, WaitlistErrorReason } from '../analytics/events'
import { createLoopsAdapter } from './loops'

export type WaitlistSignup = {
  email: string
  platform: Platform
  firstTouch: FirstTouch | null
}

export type WaitlistResult =
  { ok: true } | { ok: false; reason: WaitlistErrorReason }

export type WaitlistAdapter = {
  submit: (signup: WaitlistSignup) => Promise<WaitlistResult>
}

const unconfiguredAdapter: WaitlistAdapter = {
  submit: async () => ({ ok: false, reason: 'unconfigured' }),
}

export const resolveWaitlistAdapter = (): WaitlistAdapter => {
  const formId = import.meta.env.PUBLIC_LOOPS_FORM_ID?.trim()
  return formId ? createLoopsAdapter(formId) : unconfiguredAdapter
}
