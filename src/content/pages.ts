export const aboutPage = {
  breadcrumb: 'About',
  eyebrow: 'About',
  title: 'Why we are building KitchenSaver.',
  lead: 'Cooking for a household rarely means cooking for one goal. KitchenSaver exists so one meal can work for everyone at the table.',
  storyTitle: 'One table, many goals',
  story: [
    'In many homes one person plans and cooks for several people. One wants a bigger calorie goal, another a smaller one, someone cannot eat peanuts and someone will not touch mushrooms. Most planners answer with separate plans or a calculator.',
    'We think the kitchen should stay shared. KitchenSaver plans one menu, you cook each dish once, and every person gets a portion sized to their own goal. Allergies stay hard rules, and tastes gently guide the choice.',
    'Work started on Nov 10, 2026, and we build in the open. Every step is on the progress page with real dates, and the app is still in development.',
  ],
  principlesTitle: 'What we hold to',
  principles: [
    {
      icon: 'people',
      title: 'One kitchen.',
      body: 'One plan and one cooking session for the whole household, with a portion for each person.',
    },
    {
      icon: 'shield',
      title: 'Safety before speed.',
      body: 'Allergies and never-include foods are never relaxed to fill a plan. An ingredient with unknown makeup counts as a risk.',
    },
    {
      icon: 'sparkle',
      title: 'Calm software.',
      body: 'Few screens, no streaks and no daily logging. Nothing changes until you confirm it.',
    },
    {
      icon: 'scale',
      title: 'Real data, real math.',
      body: 'Nutrition from USDA FoodData Central, exact decimal numbers and a deterministic engine. AI only helps with input.',
    },
  ],
  founderTitle: 'A note from the founder',
  founderPlaceholder:
    'The founder will write this note in their own words. Until then this block stays empty.',
  nextTitle: 'Follow along',
  progressLink: 'See the progress page',
  waitlistLink: 'Join the waitlist',
} as const

export const legalNotice = {
  title: 'The full text is on its way.',
  body: 'This page is a placeholder. The final text will be written by a lawyer and published before KitchenSaver launches.',
  statusLabel: 'Status',
  status: 'Not yet published',
  contactTitle: 'Questions',
  contactBody: 'Write to us and we will answer:',
} as const

export const privacyPage = {
  breadcrumb: 'Privacy',
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  lead: 'How KitchenSaver handles the data of website visitors, waitlist members and app users.',
  servicesTitle: 'Services this website uses',
  servicesLead:
    'A plain list of what runs on getkitchensaver.com today. The legal text will describe each one in detail.',
  services: [
    {
      name: 'Cloudflare',
      purpose: 'Hosts the website and delivers it through its network.',
    },
    {
      name: 'Umami Cloud',
      purpose:
        'Counts visits, pages, sources and button clicks without cookies. It runs only on the live website, and no email or other personal details are sent to it.',
    },
    {
      name: 'Loops',
      purpose:
        'Stores your email, your phone type if you choose one and where your visit came from when you join the waitlist. It sends a confirmation email and, later, news about the beta.',
    },
  ],
} as const

export const termsPage = {
  breadcrumb: 'Terms',
  eyebrow: 'Legal',
  title: 'Terms of Use',
  lead: 'The rules for using the KitchenSaver website and, later, the app.',
} as const
