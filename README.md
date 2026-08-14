# Lord Imran — Editorial Site

A premium editorial/media website built with Next.js 14 (App Router), TypeScript and Tailwind CSS.

Sections: Home, The Journal, The Rift, Decoded, Imran Studio, The Vault, About, Contact.

## 1. Install dependencies

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
cd lord-imran
npm install
```

## 2. Run it locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

For a production build:

```bash
npm run build
npm run start
```

## 3. Project structure

```
lord-imran/
├── app/                     # Routes (App Router)
│   ├── layout.tsx           # Fonts, global metadata, Header/Footer shell
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Design tokens, base styles, animation utilities
│   ├── journal/
│   │   ├── page.tsx         # Journal listing + category filters
│   │   └── [slug]/page.tsx  # Individual article page
│   ├── the-rift/page.tsx    # Documentary storytelling section
│   ├── decoded/page.tsx     # Analysis section
│   ├── studio/
│   │   ├── page.tsx         # Services + case study list
│   │   └── [slug]/page.tsx  # Individual case study
│   ├── vault/page.tsx       # Archive/gallery
│   ├── about/page.tsx       # Biography + timeline
│   ├── contact/page.tsx     # Contact form
│   ├── sitemap.ts, robots.ts
│   └── not-found.tsx
├── components/              # Reusable UI (Header, Hero, ArticleCard, etc.)
├── data/                    # Local content — see section 5 below
└── tailwind.config.ts       # Color palette, type scale, tokens
```

## 4. Where to replace images

All imagery now ships locally from `public/images/`, organised by
section, so the site has no external dependency and never shows a
broken-image icon:

```
public/images/
├── hero/      rift-valley-at-dusk.jpg
├── journal/   one file per article slug (see data/articles.ts)
├── rift/      escarpment-panorama.jpg + one file per county slug
├── studio/    one file per case study slug
├── vault/     one file per archive item
└── about/     portrait.jpg (used on About and in "The Observer")
```

Every image is currently a generated placeholder — an abstract,
on-brand gradient graphic (not a stock photo) so nothing looks broken
or generic while real photography is gathered. **To replace one:**
drop a real photo into the matching folder using the same filename
(or update the path in `data/`) — no other code changes are needed.
Keep the same rough aspect ratio noted below for the best crop:

- `hero/`, `rift/escarpment-panorama.jpg`, `journal/*`, `studio/*` — landscape, ~4:3 or wider
- `rift/<county>.jpg` — landscape, ~4:3
- `vault/*`, `about/portrait.jpg` — portrait, ~4:5

`next/image` is used throughout. If real photography later moves to a
remote host (a CMS or CDN), add that domain to `next.config.js` under
`images.remotePatterns`.

## 5. Where to edit articles, projects and locations

Everything is in `data/`:

- `data/articles.ts` — The Journal's articles (title, dek, body, category, pull quote). One `articles.ts` entry also powers the homepage's Featured Story when `featured: true`.
- `data/locations.ts` — The Rift's seven county entries.
- `data/decoded.ts` — Decoded's eight topics.
- `data/studio.ts` — Imran Studio's services list and case studies.
- `data/vault.ts` — The Vault's archive items.

Every placeholder credential, client name and outcome in `data/studio.ts`
is clearly marked and should be replaced with verified information before
publishing — nothing there should be presented as fact until confirmed.

This structure is intentionally close to a CMS content model (flat
arrays of typed objects), so migrating to Sanity, Contentful or the
WordPress REST API later mainly means swapping the `import` in each page
for a `fetch`/client call that returns the same shape.

## 6. Where to edit personal information

- `app/about/page.tsx` — biography copy and `timeline` array.
- `app/contact/page.tsx` — email addresses and location.
- `app/layout.tsx` — site title, meta description, Open Graph copy, and `SITE_URL`.
- `components/Footer.tsx` — social links (currently placeholder `href="#"`).

## 7. Deployment

The project is a standard Next.js app and deploys cleanly to:

- **Vercel** (recommended): push to a Git repo, import it at vercel.com, no config needed.
- **Any Node host**: run `npm run build` then `npm run start`.

Before going live, update `SITE_URL` in `app/layout.tsx` and `app/sitemap.ts`
to the real domain, and replace the placeholder Unsplash imagery and
contact emails.

## Design system

- **Palette**: ivory `#F5F1E8`, charcoal `#1C1B19`, ink `#0A0A09`, muted gold `#A9822C`, warm grey/stone `#8C8579` — see `tailwind.config.ts`.
- **Type**: a native system-font pairing — `ui-serif` (an editorial serif such as New York/Georgia, depending on OS) for display/headlines, `ui-sans-serif` for navigation, body and metadata. See "Typography & fonts" below for why this replaced Google Fonts.
- **Motion**: restrained scroll reveals (`components/Reveal.tsx`), underline-reveal links, and a contained image hover-zoom — no bounce, no gimmicks. Respects `prefers-reduced-motion`.

## Typography & fonts

The site previously loaded Cormorant Garamond and Inter via
`next/font/google`, which fetches font files from Google's servers at
build time. In network-restricted environments this failed with
*"Failed to download Inter from Google Fonts. Using fallback font
instead."* — and even when it succeeded, the whole build depended on
that request going through.

`app/layout.tsx` no longer imports `next/font/google` at all. Instead,
`app/globals.css` defines `--font-display` and `--font-body` as native
system-font stacks (`ui-serif` / `ui-sans-serif` with solid
fallbacks), so the editorial serif/sans pairing renders immediately,
offline, on every OS — no network request, no fallback flash, no
console error.

**If you want the exact original Cormorant Garamond / Inter look
back:** download the font files, place them under `public/fonts/`, and
either add `@font-face` rules in `globals.css` or reintroduce
`next/font/local` (which reads from disk and never touches the
network) pointing at those files.
