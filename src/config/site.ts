export const site = {
  name: 'KitchenSaver',
  url: 'https://getkitchensaver.com',
  domain: 'getkitchensaver.com',
  tagline: 'One kitchen. Everyone at the table.',
  description:
    'A family meal planner: one plan and one cooking session for the whole household, with a portion for each person, their own calorie goal and allergy rules.',
  contactEmail: 'maksymkoval6167@gmail.com',
  contactLinks: [
    { label: 'maxkoval.com', href: 'https://maxkoval.com', icon: 'globe' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/maxkoval67/',
      icon: 'profile',
    },
  ],
  locale: 'en_US',
  language: 'en',
  status: 'In development · Closed beta planned for early 2027',
  repository: 'https://github.com/kov77/getkitchensaver',
} as const

export const navigation = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Features', href: '/#features' },
  { label: 'Progress', href: '/progress' },
  { label: 'FAQ', href: '/#faq' },
] as const

export const unlistedPaths = ['/404', '/privacy', '/terms'] as const
