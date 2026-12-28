// Site-wide constants. Single source of truth for things referenced
// from multiple components and pages.

export const SITE = {
  name: 'SmartXChain',
  tagline: 'Signal from the frontier',
  description:
    'Independent coverage of AI, the politics around it, the companies behind it, and the research coming next.',
  url: 'https://smartxchain.com',
  // Newsletter — Buttondown.email integration.
  buttondownUsername: 'smartxchain',
  newsletter: {
    name: 'The Chain Letter',
    pitch:
      'One smart story, three quick takes, every weekday morning. Free. No spam, no SEO bait, just signal.',
  },
  social: {
    twitter: '', // e.g. "smartxchain" — used for OG card creator
    github: 'SmartXchain',
  },
} as const;
