export type Decision = {
  /** The choice that was made. */
  choice: string;
  /** Why it was made, and what it cost. */
  why: string;
};

import type { CaseFigure } from "@/components/case-figures";

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  stack: string[];
  /** Short, scannable outcomes shown on cards and at the top of the page. */
  highlights: string[];
  context: string[];
  problem: string[];
  decisions: Decision[];
  results: string[];
  /** Optional honest note: confidentiality, known limits, what I'd do next. */
  note?: string;
  link?: { label: string; href: string };
  /** A visual summary shown before the decisions. */
  figure?: CaseFigure;
};

export const cases: CaseStudy[] = [
  {
    slug: "fpinheiro-outonal",
    figure: "order-flow",
    title: "A headless online store for a family plant nursery",
    summary:
      "Designed and built end-to-end: a Next.js storefront, a CMS the owner edits himself, and a payment flow that never sells the same order twice.",
    role: "Design, frontend, backend, deployment",
    year: "2026",
    stack: ["Next.js (App Router)", "TypeScript", "Sanity", "Stripe", "Resend", "Zustand", "Vitest", "Netlify"],
    highlights: [
      "Owner's edits go live in about a minute, no deploy",
      "Card and Pix payments via Stripe Checkout",
      "Idempotent, all-or-nothing order processing",
    ],
    context: [
      "Fpinheiro Outonal is a family-owned specialty plant nursery in Santa Catarina, Brazil, that needed an online store it could run on its own.",
      "The person updating products, prices and stock is the owner, who is not technical. That single fact shaped most of the architecture.",
    ],
    problem: [
      "Give a non-technical owner full control of the catalog without a developer in the loop.",
      "Accept online payments, including Pix, with tax data for invoices.",
      "Keep stock accurate after every sale, even when payment confirmations arrive late or more than once.",
    ],
    decisions: [
      {
        choice: "Headless: Next.js for the storefront, Sanity as the CMS",
        why: "The owner edits products in Sanity Studio, a friendly editor, while the storefront stays fast and fully under my control. The trade-off is running two systems instead of one all-in-one platform.",
      },
      {
        choice: "Incremental regeneration every 60 seconds, plus on-demand revalidation",
        why: "Pages are served as static files, so they load fast, and the owner's edits still appear within a minute without a redeploy. After a purchase, the product cache is invalidated right away so stock is never stale.",
      },
      {
        choice: "Stripe Checkout (hosted) instead of a custom payment form",
        why: "Card data never touches the site, Pix comes built in, and the checkout collects the CPF or CNPJ needed for the invoice. I gave up some control over the checkout's look in exchange for security and speed of delivery.",
      },
      {
        choice: "The server re-checks every price and stock level",
        why: "The cart sends only product IDs and quantities. Prices, stock and shipping are recalculated from the CMS on the server, so a manipulated request cannot change what the customer pays.",
      },
      {
        choice: "An idempotent webhook with a single transaction",
        why: "Each order's ID is derived from the Stripe session, and the order plus the stock decrement are written in one all-or-nothing transaction. If Stripe delivers the same event twice, nothing is processed twice.",
      },
      {
        choice: "No personal data in the CMS",
        why: "The CMS dataset is public, so names, emails, tax IDs and addresses live only in Stripe and in the confirmation emails. The order in the CMS keeps just what the owner needs to fulfil it.",
      },
    ],
    results: [
      "Launched to production in June 2026, with the owner managing the catalog on his own.",
      "Business logic (checkout, shipping, fulfilment, cart) covered by unit tests with Vitest.",
      "Every push to main deploys automatically on Netlify.",
    ],
    note: "Known, accepted trade-off: stock is not reserved between checkout and payment confirmation. For the nursery's volume this is acceptable, and a negative stock count tells the owner an item was oversold. At higher volume, I would add a short reservation window.",
    link: { label: "Visit the store", href: "https://fpinheirooutonal.com.br" },
  },
  {
    slug: "charting-module",
    title: "A charting and reporting module at the core of a B2B SaaS",
    summary:
      "Architected from scratch at CRED, a US sales-intelligence startup: 10+ chart types on real-time data, shipped to every paying customer.",
    role: "Architecture and frontend lead for the module",
    year: "2024 – 2026",
    stack: ["React", "Next.js", "TypeScript", "GraphQL / Apollo", "ECharts", "Storybook", "Playwright"],
    highlights: [
      "10+ chart types across 8+ business domains",
      "Shipped to all ~30 paying client accounts",
      "Featured in every customer demo",
    ],
    context: [
      "CRED is a US-based B2B sales-intelligence platform. Customers needed to explore their data visually instead of exporting it to spreadsheets.",
      "I owned the module's architecture and was the team's go-to engineer for it, from technical decisions to code review and production support.",
    ],
    problem: [
      "Support many chart types across very different data domains without building a new component for every report.",
      "Stay fast with real-time data and large datasets.",
      "Make it easy for the rest of the team to add new reports safely.",
    ],
    decisions: [
      {
        choice: "A shared, configuration-driven chart layer",
        why: "New reports reuse one set of building blocks instead of one-off components, which kept behaviour and design consistent and made new chart types cheaper to add.",
      },
      {
        choice: "ECharts as the rendering engine",
        why: "It covers a wide range of chart types and handles large datasets well, so the team could focus on the product instead of drawing code.",
      },
      {
        choice: "Components documented in Storybook and critical flows covered by Playwright",
        why: "Other engineers could build on the module with confidence, and regressions in key reports were caught before release.",
      },
    ],
    results: [
      "Shipped to all ~30 paying client accounts and used as a core selling point in every demo.",
      "Became a shared foundation the wider team built on.",
    ],
    note: "This work is under a confidentiality agreement, so there are no screenshots, code or internal data here. I'm happy to walk through the decisions in conversation.",
  },
  {
    slug: "table-performance",
    figure: "speedup",
    title: "Cutting a critical table's load time from 17s to 1.7s",
    summary:
      "A 10x speed-up found by measuring instead of guessing: the cause was an inefficient GraphQL query, not the UI.",
    role: "Investigation and fix",
    year: "2024 – 2026",
    stack: ["React", "TypeScript", "GraphQL / Apollo", "Core Web Vitals"],
    highlights: ["17s → 1.7s load time", "Root cause found in the data layer", "Kept fast with virtualization and pagination"],
    context: [
      "At CRED, a critical table in the product took about 17 seconds to load.",
    ],
    problem: [
      "The obvious suspects were rendering and the size of the table, but optimizing them without evidence could have taken weeks and fixed the wrong thing.",
    ],
    decisions: [
      {
        choice: "Measure first",
        why: "Profiling the page and inspecting network requests showed most of the time was spent waiting for data, not rendering it.",
      },
      {
        choice: "Fix the query, not the component",
        why: "An inefficient GraphQL fragment was requesting far more than the table needed. Narrowing it removed most of the wait.",
      },
      {
        choice: "Then protect rendering for large datasets",
        why: "With thousands of rows, virtualization, pagination and memoization keep scrolling and interaction smooth as the data grows.",
      },
    ],
    results: [
      "Load time dropped from about 17 seconds to about 1.7 seconds.",
      "Core Web Vitals were monitored in production to catch regressions.",
    ],
    note: "Covered by a confidentiality agreement: no code or internal data is shown.",
  },
  {
    slug: "this-site",
    title: "This site: a small marketing site, built like a real one",
    summary:
      "A portfolio treated as a production site: fast on any connection, accessible, easy for search engines to understand, with a light and a dark theme.",
    role: "Everything",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
    highlights: ["Pre-rendered pages, two small client components", "Structured data, sitemap and Open Graph", "Light and dark themes with no flash"],
    context: [
      "A portfolio is a small marketing site with one goal: turn a visit into a conversation. So I held it to the same standards I would apply to a company website.",
    ],
    problem: [
      "Load fast on any connection, work for everyone, be easy for search engines to understand and look right when shared.",
    ],
    decisions: [
      {
        choice: "Content in code, no CMS",
        why: "I'm the only editor and the content changes rarely, so a CMS would add cost and complexity without benefit. It's the opposite call from the nursery store, where a non-technical owner edits daily. Same question, different answer.",
      },
      {
        choice: "Server-rendered by default",
        why: "Every page is pre-rendered at build time. Only the theme switch and the typing animation are client components, so the browser runs almost none of my own code beyond the framework.",
      },
      {
        choice: "System fonts instead of web fonts",
        why: "No font files to download means nothing blocks the first paint and nothing shifts when fonts load.",
      },
      {
        choice: "Technical SEO built in",
        why: "Per-page titles and descriptions, canonical URLs, Open Graph images generated for every page, a sitemap, robots.txt, and JSON-LD structured data for the person, each case study and the blog.",
      },
      {
        choice: "Dark mode without the flash",
        why: "A tiny inline script applies the saved or system theme before the first paint, so dark-mode visitors never see a white flash. Both themes pass WCAG AA contrast.",
      },
      {
        choice: "Motion that respects people",
        why: "The typing animation reserves its final size up front, so it never shifts the layout. Screen readers get the full snippet, and visitors who prefer reduced motion see it complete.",
      },
    ],
    results: [
      "Every page is pre-rendered at build time.",
      "Lighthouse (mobile): 100 for accessibility, best practices and SEO; 95+ for performance.",
    ],
    link: { label: "View the source on GitHub", href: "https://github.com/IsabellePinheiro/portfolio" },
  },
];

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((item) => item.slug === slug);
}
