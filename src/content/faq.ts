export type FaqEntry = { id: string; question: string; answer: string }

export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions, answered plainly.',
  entries: [
    {
      id: 'price',
      question: 'Is it free?',
      answer:
        'Pricing is not decided yet. We will share it before KitchenSaver reaches the app stores.',
    },
    {
      id: 'when',
      question: 'When can I use it?',
      answer:
        'KitchenSaver is in development. A closed beta with a small group of testers is planned for early 2027. Join the waitlist to hear when it opens.',
    },
    {
      id: 'platforms',
      question: 'Is it for iPhone or Android?',
      answer:
        'Both. KitchenSaver is a native app for iOS and Android. It is not in the App Store or Google Play yet.',
    },
    {
      id: 'allergies',
      question: 'Is it safe for allergies?',
      answer:
        'Allergies and never-include foods are hard rules that the plan never relaxes, and an ingredient with unknown makeup counts as a risk. Still, no app can promise zero risk. Always check product labels.',
    },
    {
      id: 'logging',
      question: 'Do I have to log every meal?',
      answer:
        'No. A plan counts as planned, not eaten. There is no daily logging and there are no streaks.',
    },
    {
      id: 'ai',
      question: 'What does AI do?',
      answer:
        'Nothing yet. Later, AI will help with input, like reading a photo of your fridge or a request in plain words, and you confirm every result. AI never counts calories, decides allergy safety or invents recipes.',
    },
    {
      id: 'who',
      question: 'Who can I plan for?',
      answer:
        'The adults you cook for, each with their own profile, calorie goal and allergies. Guests can be added as simple extra portions, without personal calories or allergy checks.',
    },
    {
      id: 'languages',
      question: 'Which languages does it support?',
      answer: 'English, with Spanish and French translations in the app.',
    },
    {
      id: 'data',
      question: 'How is my data protected?',
      answer:
        'Data is separated by account, and the server checks who owns it on every request. You can delete your account, with its sign-in, from the account screen. The privacy page will have the full details.',
    },
  ],
} as const satisfies {
  eyebrow: string
  title: string
  entries: ReadonlyArray<FaqEntry>
}
