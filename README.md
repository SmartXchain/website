# SmartXChain — Frontier

Independent coverage of AI, the politics around it, the companies behind it, and the research coming next. **Signal from the frontier.**

Built with [Astro](https://astro.build) + MDX + Tailwind. Hosted on Cloudflare Pages.

## Quick start

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static output → ./dist
npm run preview      # serve the build locally
npm run check        # type + content schema check
npm run format       # prettier
```

Requires Node 18.17.1+ (we currently pin Astro to 4.x for that compatibility).
Cloudflare Pages provisions Node automatically — see `.nvmrc`.

## Layout

```
.
├── src/
│   ├── pages/            # routes (file-based)
│   ├── layouts/          # shared page shells
│   ├── components/       # reusable .astro components
│   ├── content/          # MDX articles + author profiles
│   └── styles/           # global CSS
├── public/               # static assets (favicon, OG fallbacks, robots.txt)
├── docs/
│   ├── specs/            # design specs (markdown)
│   ├── plans/            # implementation plans (markdown)
│   └── EDITORIAL.md      # house style for writers (added in Phase 2)
├── concepts.html         # original brand concept comparison
└── spec.html             # canonical visual spec (Frontier-aesthetic)
```

## Publishing a post

1. Create `src/content/posts/YYYY-MM-DD-slug.mdx`
2. Fill in frontmatter — full reference in [`docs/EDITORIAL.md`](docs/EDITORIAL.md)
3. `git push` — Cloudflare Pages builds and deploys automatically (~2 min)

Quick frontmatter cheatsheet:

```yaml
---
title: "Your headline"
date: 2026-05-23T06:14:00Z
author: hector-garza
category: ai             # or politics, markets, deep-research
tags: ["tag-one", "tag-two"]
excerpt: "One-sentence hook (max 280 chars)."
featured: false
---
```

## Changing pictures or page design

Pictures are made in a separate private project, `blender-engine`. Pages are designed here.

| I want to... | Go to | File |
|---|---|---|
| Improve the page layout (columns, headline, spacing) | this project | `src/styles/global.css`, under "Newspaper layout" |
| Change the top of a story page | this project | `src/components/FeatureHeader.astro` |
| Change the callout with its small picture | this project | `src/components/mdx/Pull.astro` |
| Refine the picture style, or change a picture | `blender-engine` | see its README |
| Have a lesson or design rule remembered | `blender-engine` | `skills/story-design/SKILL.md` |

In short: pages here, pictures in `blender-engine`, lessons in `SKILL.md`.

## Deploys

| Branch | URL |
|---|---|
| `main` | https://smartxchain.com (after Phase 11) |
| `main` | https://smartxchain.pages.dev (always) |
| any PR | unique preview URL from Cloudflare Pages |

## Stack

- **Astro 4** — static site generator
- **MDX** — markdown with embedded components
- **Tailwind CSS** — utility-first styling
- **Pagefind** — static, in-browser full-text search (added in Phase 6)
- **Cloudflare Pages** — hosting + edge CDN
- **Cloudflare Web Analytics** — privacy-friendly analytics

No database. No server. See `docs/specs/2026-05-23-frontier-design.md` for the full rationale.
