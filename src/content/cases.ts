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
        why: "Each order's ID is derived from the Stripe session, and the order plus the stock decrement are written in one all-or-nothing transaction. When Stripe retries an event, the order is recognized and skipped. Two copies of the same event arriving at the very same moment could still slip through; a create-only write would close that gap.",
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
    figure: "chart-layers",
    title: "A charting and reporting module at the core of a B2B SaaS",
    summary:
      "Architected from scratch at CRED, a US sales-intelligence startup: 10+ chart types on real-time data, shipped to every paying customer.",
    role: "Architecture and frontend lead for the module",
    year: "2024 – 2026",
    stack: ["React", "Next.js", "TypeScript", "GraphQL / Apollo", "ECharts"],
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
      "Keep reports fast with real-time data and large datasets.",
      "Stay flexible about the charting library, which was likely to change.",
    ],
    decisions: [
      {
        choice: "Three layers instead of one component per report",
        why: "A generic chart component takes the saved chart type and settings, handles data, filters and drill-down, and picks the right chart. Below it, one component per chart type. At the base, an internal wrapper around the charting engine. New reports reuse the same building blocks.",
      },
      {
        choice: "Load only what a report uses",
        why: "Each chart type is loaded on demand, and the engine wrapper registers only the chart modules in use, so pages don't pay for charts they don't show.",
      },
      {
        choice: "Screens never talk to the chart library directly",
        why: "When leadership switched to ECharts, moving away from the previous library for canvas rendering, better handling of large datasets and more chart types, the wrappers kept the same API. Switching libraries touched very little screen code.",
      },
    ],
    results: [
      "Shipped to all ~30 paying client accounts and used as a core selling point in every demo.",
      "A library migration that stayed inside the module instead of spreading across every screen.",
    ],
    note: "This work is under a confidentiality agreement, so there are no screenshots, code or internal names here. The diagram shows the structure only. I'm happy to walk through the decisions in conversation.",
  },
  {
    slug: "scoring-platform",
    figure: "justification-flow",
    title: "A self-serve scoring platform, from API to UI",
    summary:
      "A full-stack feature at CRED: account managers build weighted scores for companies and people on their own, with AI-generated justifications for each factor.",
    role: "API, data model and UI",
    year: "2024 – 2026",
    stack: ["Node.js", "TypeScript", "GraphQL", "PostgreSQL", "React", "Background jobs"],
    highlights: [
      "GraphQL API and PostgreSQL data model",
      "Retry-safe creation: one click, one score",
      "AI justifications that never spin forever",
    ],
    context: [
      "Account managers at CRED needed scores tailored to each customer, such as which companies or people best matched an ideal profile. Every new score depended on the data-science team.",
    ],
    problem: [
      "Let non-technical users define a score: its factors and weights, who it applies to, and when it runs.",
      "Run calculations asynchronously through the data pipeline and show their progress.",
      "Explain each factor with AI without leaving people staring at a spinner.",
    ],
    decisions: [
      {
        choice: "One GraphQL API for the whole lifecycle",
        why: "Create and edit scores, factors and where they apply; browse a catalog of available factors; preview before saving; run with live status updates and history; request AI justifications; map the result to a CRM field. A separate endpoint exports runs as CSV.",
      },
      {
        choice: "Scores saved as regular custom fields",
        why: "The result is stored like any other field, so the product's existing filters and sorting worked with it from day one.",
      },
      {
        choice: "Every run keeps a copy of its rules",
        why: "Each run stores the filters and factors it used, so you can always tell how a score was calculated, even after someone edits it.",
      },
      {
        choice: "Creation that's atomic and retry-safe",
        why: "The score, its factors and where it applies are created in one transaction, with an idempotency key per click and a partial unique index. A network retry never creates a duplicate.",
      },
      {
        choice: "AI justifications: faster, and failures that stick",
        why: "Requests are saved and queued. Each one used to start a new container, so people waited minutes, mostly on startup. Together with the data team, we moved to an already-running service: I migrated the backend to the new call, with timeouts and retries for a busy service, and company justifications dropped to about 20 seconds in testing. Failures are saved too, so the UI shows the error instead of an endless spinner, even after a reload.",
      },
      {
        choice: "Runs that don't get stuck",
        why: "If another worker holds the lock on a run, the job goes back to the queue instead of dropping the notice that the calculation finished. And a run with nothing to score now completes instead of waiting forever.",
      },
    ],
    results: [
      "Account managers create and run scores on their own, without data-science support.",
      "Company justifications in about 20 seconds instead of minutes in testing, and failures that are visible instead of silent.",
    ],
    note: "Covered by a confidentiality agreement: internal names, code and data are left out, and the diagram is a simplified view.",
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
        choice: "Check the blast radius first",
        why: "Before changing a shared piece of a GraphQL schema, I traced every place the fragment was used. It had been written only for this table, so narrowing it couldn't break another screen.",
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
        why: "I'm the only editor and the content changes rarely, so a CMS would add cost and complexity without benefit. It's the opposite call from the nursery store, where a non-technical owner edits. Same question, different answer.",
      },
      {
        choice: "Server-rendered by default",
        why: "Every page is pre-rendered at build time. Only the theme switch and the typing animation are client components of mine; the one other script is the small Speed Insights beacon. The browser runs almost none of my own code beyond the framework.",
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
        choice: "Measured with real visitors, not only Lighthouse",
        why: "Lighthouse is a lab test on one simulated phone. Vercel Speed Insights reports Core Web Vitals from real visits, which matters because a small site never gets enough traffic for Google's field data.",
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
