export const waitlist = {
  emailLabel: 'Email',
  emailPlaceholder: 'you@example.com',
  platformLegend: 'Your phone (optional)',
  platforms: [
    { value: 'iphone', label: 'iPhone' },
    { value: 'android', label: 'Android' },
  ],
  consentBefore: 'I agree to get emails about KitchenSaver and accept the',
  consentLink: 'Privacy Policy',
  submit: 'Join the waitlist',
  submitting: 'Sending…',
  honeypotLabel: 'Leave this field empty',
  messages: {
    success:
      'You are on the list. Check your inbox and confirm your email to finish.',
    unconfigured:
      'The waitlist is not open yet, so your email was not saved. Please check back soon.',
    network:
      'We could not reach the server. Check your connection and try again.',
    rejected: 'That did not work. Check your email address and try again.',
    rate_limited: 'Too many attempts. Please wait a minute and try again.',
    invalid: 'Enter a valid email and accept the Privacy Policy to continue.',
  },
  noscript: 'Turn on JavaScript to join the waitlist.',
} as const
