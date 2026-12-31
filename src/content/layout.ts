import { guidePath, guides, guideSlugs } from './guides'

export const header = {
  cta: 'Join the waitlist',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  navigationLabel: 'Main',
} as const

export const footer = {
  tagline: 'One kitchen. Different goals. Smart meals.',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'How it works', href: '/#how-it-works' },
        { label: 'Features', href: '/#features' },
        { label: 'Progress', href: '/progress' },
        { label: 'FAQ', href: '/#faq' },
      ],
    },
    {
      title: 'Guides',
      links: guideSlugs.map((slug) => ({
        label: guides[slug].card.footerLabel,
        href: guidePath(slug),
      })),
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
      ],
    },
  ],
  contactTitle: 'Contact',
  disclaimer:
    'KitchenSaver is not a medical service and does not guarantee that a meal is free of allergens. Always check product labels.',
  statusNote: 'In development. Not yet available in app stores.',
} as const

export const waitlistHref = '/#waitlist'
