# Research stack — `/admin/research`

A private, local-only reading dashboard for editorial input. Aggregates:

- **AI papers** — arXiv (`cs.AI`, `cs.LG`, `cs.CL`)
- **AI company news (RSS)** — Google DeepMind, Hugging Face directly; Anthropic, Meta AI, OpenAI via Google News (none publish an RSS feed)
- **Markets** — Finnhub (preferred, real-time) with Alpha Vantage fallback

Nothing on this page is published. To publish commentary, write a normal post in `src/content/posts/`.

## Local development

1. Install the new deps (added in this scaffold):

   ```sh
   npm install
   ```

2. Create `.dev.vars` at the repo root (already gitignored by Wrangler convention; add it to `.gitignore` if not):

   ```ini
   FINNHUB_KEY=your_finnhub_key
   ALPHA_VANTAGE_KEY=your_alpha_vantage_key
   ```

3. Run the dev server:

   ```sh
   npm run dev
   ```

4. Visit http://localhost:4321/admin/research.

The page is `output: 'hybrid'` + `prerender = false`, so it server-renders on every request in dev (live data, no caching beyond what the upstream APIs send).

## Local-only by design

`/admin/research` renders only under `npm run dev`. In production it returns 404 before fetching any feed, so it needs no login, no Cloudflare Access and no Worker secrets.

To put it back online, add authentication for `/admin/*` first (for example Cloudflare Access), then remove the `import.meta.env.DEV` guard in `src/pages/admin/research.astro`.

## Tuning sources

- **Stocks watchlist**: edit `WATCHLIST` in `src/lib/research/sources.ts`.
- **AI feeds**: edit `RSS_SOURCES` in the same file. If Anthropic/Meta/OpenAI ever publish a real RSS feed, swap the Google News URL for it.
- **arXiv categories**: edit `CATEGORIES` in `src/lib/research/arxiv.ts`.

## Promotion flow (research → publication)

1. Read on `/admin/research`.
2. Decide what's worth commenting on.
3. Create `src/content/posts/<slug>.mdx` with `published: true` and your take.
4. Build & deploy — the post appears on the public site; the research page stays local.
