# SmartXChain — Claude Code instructions

## Project context
Solo project (owner: Hector Garza). No team review needed. No PR review step.

## Git workflow
This is a one-person project. When merging a feature branch to main:
- Use `gh pr merge --merge` directly from the CLI. Do NOT ask the owner to review in the GitHub UI first.
- Always merge with `--merge` (not squash or rebase) to preserve commit history.
- After merging, run `git switch main && git pull` to sync local main.
- Commit message format is enforced by a hook — subject ≤ 72 chars, body must have What/Why/Who/Where sections, Co-Authored-By line required.

## GitHub auth
Two accounts in `gh`: active must be `SmartXchain` (org owner) to have push access.
If a push is denied, run: `gh auth switch -h github.com -u SmartXchain`

## Content schema — critical rules

### Excerpt length
The `excerpt` field in post frontmatter has a hard 280-character Zod limit.
`astro check` does NOT catch this — it only fails at `npm run build` time (Cloudflare build).
**Always verify with Python before committing any new post:**
```bash
python3 -c "
import re, glob
for path in glob.glob('src/content/posts/*.mdx'):
    with open(path) as f:
        for line in f:
            if line.startswith('excerpt:'):
                m = re.match(r'excerpt: \"(.*)\"', line)
                if m:
                    n = len(m.group(1))
                    status = '✅' if n <= 280 else f'❌ {n} chars (over by {n-280})'
                    print(f'{status}  {path.split(\"/\")[-1]}')
"
```

### Publishing workflow
- New posts are created with `draft: true` for review, then flipped to `draft: false` to publish.
- Draft posts are invisible on the live site but accessible in dev at `/posts/<slug>` (the slug route includes drafts in dev mode via `import.meta.env.DEV`).
- The `sourceUrl` field (optional) adds a "Source →" button in the post byline — always include it for news commentary posts.

### Story pictures (ask every time)
- **Before publishing any story, ask Hector: "Would you like an image for this story?"** Ask before flipping `draft` to `false` or merging. Do not skip it, even for short posts.
- If yes, make it with the Blender engine in [`/home/hgarza/blender-engine`](/home/hgarza/blender-engine) and follow its `CLAUDE.md`: offer three ideas, render the one Hector picks, and wait for approval. Do not use an AI image generator.
- Use the `story-design` skill for every picture and story layout (kept in `blender-engine/skills/story-design`).
- If no, publish without one.
- Put the approved `.webp` in `src/content/posts/images/<story-slug>.webp`, then set `hero: ./images/<story-slug>.webp` and `heroAlt` (copy `alt` from the recipe).
- A story with a `hero` gets the newspaper layout (`src/components/FeatureHeader.astro`, `.newsprint` in `global.css`). Add one `<Pull image={…} alt="…">…</Pull>` to the post: a line that already appears in the text, in curly quote marks, with a small second picture drawn from that line (saved as `images/<story-slug>-pull.webp`, 1200 x 900).
- Only finished pictures go in this repo. Recipes, scripts and Blender files stay in `blender-engine`.

## Deployment
- Cloudflare auto-deploys on every merge to `main` via `npx wrangler deploy`.
- Build requires `wrangler.jsonc` (Worker name: `website`, main: `dist/_worker.js/index.js`) and `public/.assetsignore` containing `_worker.js`.
- Hybrid SSR: `/admin/*` routes through the Worker; all other routes are static assets.
- Research stack keys (`FINNHUB_KEY`, `ALPHA_VANTAGE_KEY`) live in local `.dev.vars` only; no Worker secrets needed.

## Research stack (`/admin/research`)
- Local-only dashboard (`npm run dev`); returns 404 in production. Never auto-publishes to the public site.
- Aggregates arXiv (cs.AI/cs.LG/cs.CL), AI company RSS feeds, Finnhub + Alpha Vantage stocks.
- Do not remove the `import.meta.env.DEV` guard without adding auth on `/admin/*` first (see `docs/RESEARCH_STACK.md`).
- Page is `noindex`, excluded from sitemap, disallowed in robots.txt.

## Theme
- Light Editorial palette built from Behr Color of the Year picks, anchored on 2027 Grounded (`#565344`).
- `frontier-bg` = `#F1EDE1` (Blank Canvas), `frontier-signal` = `#565344` (Grounded), `frontier-accent` = `#744245` (Rumors, links/hover), `frontier-nav` = `#2B2A22` (dark nav/footer; use `nav-dim` for text on it).
- Keep small text at 4.5:1 contrast or better on both `bg` and `surface`.
- `public/og.png` is the share image, rendered from `public/og.svg`; re-render it if the SVG changes.
- Section accent colors in `src/lib/sections.ts` are light-mode mid-tones (not neons).

## Key files
- `tailwind.config.mjs` — all design tokens
- `src/lib/sections.ts` — 4 section definitions (`ai`, `politics`, `markets`, `deep-research`) + accentHex
- `src/lib/site.ts` — site name, tagline, description
- `src/content/config.ts` — post schema (includes `sourceUrl`, `draft`, `excerpt` max 280)
- `src/components/RotatingHero.astro` — homepage rotating hero (one slide per category)
- `src/styles/global.css` — global styles including `.hero-slide` rotation CSS
- `wrangler.jsonc` — Cloudflare Worker deploy config
- `public/.assetsignore` — excludes `_worker.js` from asset upload
- `docs/RESEARCH_STACK.md` — research stack setup (local-only)
