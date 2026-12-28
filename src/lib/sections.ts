export type SectionSlug =
  | 'chain-watch'
  | 'ai-lab'
  | 'deep-tech'
  | 'markets'
  | 'research'
  | 'opinion';

export interface Section {
  slug: SectionSlug;
  name: string;
  short: string;
  blurb: string;
  accentHex: string;
}

// Accents come from Behr Color of the Year and trend palettes, deepened where
// needed so small labels meet WCAG AA on both page and card backgrounds:
// Hidden Gem (2026), Mozart, Rumors (2025), Back to Nature (2020),
// Blueprint (2019), Smokey Claret.
export const sections: Section[] = [
  {
    slug: 'chain-watch',
    name: 'Chain Watch',
    short: 'Chain',
    blurb: 'L1/L2 protocols, onchain flows, regulation.',
    accentHex: '#4D615D',
  },
  {
    slug: 'ai-lab',
    name: 'AI Lab',
    short: 'AI',
    blurb: 'Frontier models, agents, benchmarks, alignment.',
    accentHex: '#485480',
  },
  {
    slug: 'deep-tech',
    name: 'Deep Tech',
    short: 'Deep',
    blurb: 'Fusion, quantum, biotech, robotics, hard tech.',
    accentHex: '#744245',
  },
  {
    slug: 'markets',
    name: 'Markets',
    short: 'Markets',
    blurb: 'Funding, M&A, public-market signal.',
    accentHex: '#666233',
  },
  {
    slug: 'research',
    name: 'Research',
    short: 'Research',
    blurb: 'Long-form deep dives, original analysis.',
    accentHex: '#3F6472',
  },
  {
    slug: 'opinion',
    name: 'Opinion',
    short: 'Opinion',
    blurb: "Editor's note, guest essays, hot takes.",
    accentHex: '#745C58',
  },
];

export const getSection = (slug: SectionSlug): Section =>
  sections.find((s) => s.slug === slug)!;
