# Umbral

Brand site for **Umbral**, a fictional three-night festival of light and sound inside a former sugar mill in Tucumán, Argentina. The brand, artists and dates are invented. The project is a design and development showcase, and nothing on it is for sale.

**Live:** https://umbral-lujan-moyano.vercel.app · **Agents:** [/llms.txt](https://umbral-lujan-moyano.vercel.app/llms.txt)

## What it shows

- **Pages built from a CMS.** Editors put each page together in Sanity from 8 block types: hero, statement, marquee, lineup, programme, venue, FAQ and CTA. A new page needs no new code.
- **Content that is cached, and refreshed on publish.** Every query runs inside `"use cache"` with `cacheLife("max")` and a tag per document type and slug. A signed Sanity webhook calls `revalidateTag`, so a published change shows up within seconds and the pages stay static.
- **Instant navigation.** Route params are read inside `<Suspense>`, so Partial Prefetching can share one prefetched shell for every artist and every page.
- **Draft preview.** `/api/draft` turns on Next.js draft mode after it checks the secret and the path. Draft mode skips the cache and reads Sanity's `drafts` perspective. A banner lets the editor leave preview.
- **A version for agents.** Every page also exists as Markdown. You can add `.md` to its path or send `Accept: text/markdown`, and `src/proxy.ts` rewrites the request. `/llms.txt` lists every page and artist, and each HTML page links to its Markdown version with `<link rel="alternate">`.
- **Motion with a purpose:**
  - The hero title is split into lines with SplitText.
  - Scrolling pins the hero, and the arch grows until you go through it.
  - The light follows the cursor through Motion springs.
  - The statement text lights up word by word as you scroll.
  - The marquee speeds up and skews with scroll speed.
  - An artist's artwork morphs from the lineup into the artist's page with React `<ViewTransition>`.
  - With `prefers-reduced-motion`, every animation turns off and the content stays.
- **Artwork from code.** Each artist's cover is an SVG made from their slug: arches plus a motif for their discipline. The same artist always gets the same cover, and the site uses no image files.

## Stack

Next.js 16 (App Router, Cache Components, Partial Prefetching) · React 19 · TypeScript · Tailwind CSS 4 · Sanity 7 + next-sanity · GSAP 3 (ScrollTrigger, SplitText) · Motion · Vitest

## Structure

```
src/
  app/
    (site)/              Pages: home, [slug] built from the CMS, artists/[slug]
    api/revalidate/      Sanity webhook → revalidateTag
    api/draft/           Turns draft mode on and off
    md/[[...path]]/      Markdown version of each page
    llms.txt/            Index for agents
    studio/[[...tool]]/  Sanity Studio, embedded
  components/sections/   One component per CMS block
  content/               Types, seed content and cached fetchers
  sanity/                Schemas, GROQ queries, env
  lib/                   Markdown, time helpers, seeded random, hooks
  proxy.ts               Rewrites .md and Accept: text/markdown requests
scripts/seed.ts          Imports the seed content into Sanity
```

## Run it locally

```bash
npm install
npm run dev
```

The site works without Sanity: until a project is connected, it uses the content in `src/content/seed.ts`.

```bash
npm test        # unit tests (Vitest)
npm run build   # production build
```

## Connect Sanity

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage). Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SANITY_PROJECT_ID`.
2. Log in and import the example content:
   ```bash
   npx sanity login
   npm run seed
   ```
3. Under **API → CORS origins**, add your site's URL. The Studio is then at `/studio`.
4. Under **API → Webhooks**, create a webhook:
   - URL: `https://<your-site>/api/revalidate`
   - Trigger on: create, update and delete
   - Filter: `_type in ["page", "artist", "settings"]`
   - Projection: `{_type, "slug": slug.current}`
   - Secret: the value of `SANITY_REVALIDATE_SECRET`
5. For draft preview:
   - Create a Viewer token and set it as `SANITY_API_READ_TOKEN`.
   - Set `SANITY_PREVIEW_SECRET`.
   - Open `/api/draft?secret=<secret>&slug=/lineup`.

All environment variables are described in [`.env.example`](.env.example).

---

Design and development by [Lujan Moyano](https://portfolio-lujan-moyano.vercel.app/en).
