/**
 * Site-wide facts in one place, so metadata, JSON-LD and the UI never drift apart.
 */
export const site = {
  name: "Isabelle Pinheiro",
  role: "Senior Full Stack Engineer",
  tagline:
    "I build fast, reliable web products with React, Next.js, TypeScript and Node.js, and I care about what they do for the business.",
  description:
    "Portfolio of Isabelle Pinheiro, a senior full stack engineer focused on performance, technical SEO and reliable web products built with React, Next.js, TypeScript and Node.js.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  email: "isabellepinheiro00@gmail.com",
  location: "Brazil · remote, overlapping with US hours",
  links: {
    github: "https://github.com/IsabellePinheiro",
    linkedin: "https://www.linkedin.com/in/isabellepinheiro",
    medium: "https://medium.com/@isabellepinheiro00",
  },
  skills: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "GraphQL",
    "Headless CMS (Sanity)",
    "Stripe",
    "Technical SEO",
    "Core Web Vitals",
    "Playwright",
    "Vitest",
  ],
} as const;

export const principles = [
  {
    title: "Measure before changing",
    body: "Field data, logs and a clear baseline come first. Guessing at performance or SEO problems wastes the time we have.",
  },
  {
    title: "Pick the simplest tool that fits who maintains it",
    body: "The right platform depends on who edits the content, how often, and what it must integrate with. Not on what is fashionable.",
  },
  {
    title: "Never lose the data that matters",
    body: "Payments, orders and leads are handled as critical data: validated on the server, written idempotently and never dropped silently.",
  },
  {
    title: "Own it in production",
    body: "Shipping is the middle of the job. Monitoring, quick rollback and a written post-mortem are part of the feature.",
  },
] as const;
