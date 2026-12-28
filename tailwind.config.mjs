/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx,vue,svelte}'],
  theme: {
    extend: {
      colors: {
        // Behr Color of the Year palette. Names marked "deepened" or "derived"
        // are adjusted from the paint color so small text meets WCAG AA.
        frontier: {
          bg: '#F1EDE1', // Blank Canvas (2023): page background
          surface: '#E8E2D2', // derived: cards, sidebar
          'surface-deep': '#DED7C4', // derived: code blocks
          border: '#CFC7B2', // derived: all borders
          'border-strong': '#A39B84', // derived: hover borders
          nav: '#2B2A22', // Grounded, deepened: nav + footer bg
          'nav-dim': '#BDB98F', // Back to Nature (2020): links on nav
          text: '#25241D', // Grounded, deepened: primary text
          'text-muted': '#4F5152', // Cracked Pepper (2024): body copy, excerpts
          'text-dim': '#625F50', // Grounded, lightened: meta, timestamps
          signal: '#565344', // Grounded (2027): primary color
          'signal-deep': '#3B392E', // Grounded, deepened
          accent: '#744245', // Rumors (2025): links and hover states
          danger: '#9A3B36', // error states, falling prices
          warn: '#7A5A12', // warning states
        },
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        kicker: '0.2em',
        ui: '0.12em',
      },
      maxWidth: {
        prose: '70ch',
        wide: '1400px',
      },
    },
  },
  plugins: [],
};
