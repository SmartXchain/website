export type SectionSlug = 'ai' | 'politics' | 'markets' | 'deep-research';

export interface Section {
  slug: SectionSlug;
  name: string;
  short: string;
  blurb: string;
  accentHex: string;
}

// Accents come from Behr Color of the Year and trend palettes, deepened where
// needed so small labels meet WCAG AA on both page and card backgrounds:
// Mozart, Rumors (2025), Back to Nature (2020), Blueprint (2019).
export const sections: Section[] = [
  {
    slug: 'ai',
    name: 'AI',
    short: 'AI',
    blurb: 'What AI changes for jobs, safety, energy and daily life.',
    accentHex: '#485480',
  },
  {
    slug: 'politics',
    name: 'Politics & Tech',
    short: 'Politics',
    blurb: 'Where technology meets power: laws, elections and opinion.',
    accentHex: '#744245',
  },
  {
    slug: 'markets',
    name: 'Markets',
    short: 'Markets',
    blurb: 'The hot tech companies, their money and their bets.',
    accentHex: '#666233',
  },
  {
    slug: 'deep-research',
    name: 'Deep Research',
    short: 'Research',
    blurb: 'New models, quantum, fusion and robotics, explained plainly.',
    accentHex: '#3F6472',
  },
];

export const getSection = (slug: SectionSlug): Section =>
  sections.find((s) => s.slug === slug)!;
