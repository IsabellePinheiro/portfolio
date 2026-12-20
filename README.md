# Isabelle Pinheiro · Portfolio

My portfolio, built and maintained like a small production marketing site: fast, accessible, easy for search engines to understand, with light and dark themes.

## Highlights

- **Server-rendered by default.** Every page is pre-rendered at build time; only the theme switch and the typing animation are client components.
- **Technical SEO built in.** Per-page titles and descriptions, canonical URLs, generated Open Graph images (one per case study), `sitemap.xml`, `robots.txt`, and JSON-LD structured data (`Person`, `CreativeWork`, `BreadcrumbList`).
- **Core Web Vitals first.** System fonts (no font downloads, no layout shift), no client-side data fetching, no third-party scripts.
- **Accessible.** Semantic landmarks, skip link, visible focus states, labelled form fields with linked error messages.
- **Light and dark themes.** Follows the system setting or the visitor's choice, applied before the first paint so there's no flash. Both themes pass WCAG AA contrast.
- **Tested.** Content rules (unique slugs, valid dates, posts in order) are covered by unit tests with Vitest.

Lighthouse (mobile, simulated): Performance 95+ · Accessibility 100 · Best Practices 100 · SEO 100.

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · Vitest

## Content

Case studies, blog posts (linking to where each article was published) and site-wide facts live in `src/content/`. I'm the only editor and the content changes rarely, so a CMS would add cost without benefit.

## Agent skills

`.claude/skills/vercel-react-best-practices` holds Vercel's React and Next.js performance rules, so AI coding agents working in this repository follow them.

## Running locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm test` | Run unit tests |
| `npm run lint` | Lint |

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical URLs, the sitemap and Open Graph |

## Deploying

Import the repository on [Vercel](https://vercel.com/new), set `NEXT_PUBLIC_SITE_URL`, and deploy. Every push to `main` deploys automatically.
