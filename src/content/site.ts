/**
 * Site-wide facts in one place, so metadata, JSON-LD and the UI never drift apart.
 */
/**
 * The public URL used for canonical links, the sitemap and Open Graph.
 * An explicit NEXT_PUBLIC_SITE_URL wins (custom domain); on Vercel the
 * production domain is picked up automatically, so a deploy never ships
 * localhost URLs.
 */
function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit ?? (vercel ? `https://${vercel}` : "http://localhost:3000");
  return url.replace(/\/$/, "");
}

export const site = {
  name: "Isabelle Pinheiro",
  role: "Senior Full Stack Engineer",
  tagline:
    "I build fast, reliable web products with React, Next.js, TypeScript and Node.js, and I care about what they do for the business.",
  description:
    "Portfolio of Isabelle Pinheiro, a senior full stack engineer building web products with React, Next.js, TypeScript and Node.js, from SaaS platforms to e-commerce.",
  url: siteUrl(),
  email: "isabellepinheiro00@gmail.com",
  location: "Brazil · remote, overlapping with US hours",
  links: {
    github: "https://github.com/IsabellePinheiro",
    linkedin: "https://www.linkedin.com/in/isabellepinheiro",
    medium: "https://medium.com/@isabellepinheiro00",
  },
  skills: {
    Stack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "GraphQL", "Tailwind & CSS libraries"],
    "Quality & performance": ["Playwright", "Vitest", "Core Web Vitals", "Technical SEO"],
  },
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
