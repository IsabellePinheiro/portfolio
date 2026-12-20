import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseFigures } from "@/components/case-figures";
import { JsonLd } from "@/components/json-ld";
import { cases, getCase } from "@/content/cases";
import { site } from "@/content/site";

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return {};
  const path = `/work/${item.slug}`;
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: path },
    openGraph: { type: "article", title: item.title, description: item.summary, url: path },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();

  const Figure = item.figure ? caseFigures[item.figure] : null;
  const index = cases.findIndex((entry) => entry.slug === item.slug);
  const next = cases[(index + 1) % cases.length];

  return (
    <article className="container-page pt-12 sm:pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: item.title,
          description: item.summary,
          url: `${site.url}/work/${item.slug}`,
          dateCreated: item.year.slice(0, 4),
          author: { "@type": "Person", name: site.name, url: site.url },
          keywords: item.stack.join(", "),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: item.title, item: `${site.url}/work/${item.slug}` },
          ],
        }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/#work" className="hover:text-ink">← All work</Link>
      </nav>

      <header className="mt-6 max-w-3xl">
        <p className="eyebrow">Case study · {item.year}</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{item.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{item.summary}</p>
      </header>

      <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-widest text-muted">Role</dt>
          <dd className="mt-1">{item.role}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-widest text-muted">Stack</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {item.stack.map((tool) => <span key={tool} className="chip">{tool}</span>)}
          </dd>
        </div>
      </dl>

      <div className="mt-12 grid max-w-3xl gap-14">
        <Section title="Context">
          {item.context.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </Section>

        <Section title="The problem">
          {item.problem.length > 1 ? (
            <ul className="grid gap-2 pl-5 [list-style:disc]">
              {item.problem.map((point) => <li key={point}>{point}</li>)}
            </ul>
          ) : (
            <p>{item.problem[0]}</p>
          )}
        </Section>

        {Figure ? <Figure /> : null}

        <Section title="Key decisions">
          <ol className="grid gap-6">
            {item.decisions.map((decision, i) => (
              <li key={decision.choice} className="grid gap-1 rounded-xl border border-line bg-surface p-6 sm:grid-cols-[2.5rem_1fr]">
                <span aria-hidden="true" className="font-serif text-accent-strong">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{decision.choice}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{decision.why}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Results">
          <ul className="grid gap-2 pl-5 [list-style:disc]">
            {item.results.map((result) => <li key={result}>{result}</li>)}
          </ul>
        </Section>

        {item.note ? (
          <aside className="rounded-xl border-l-4 border-accent bg-surface p-6">
            <p className="leading-relaxed">{item.note}</p>
          </aside>
        ) : null}

        {item.link ? (
          <p>
            <a href={item.link.href} className="button">{item.link.label} <span aria-hidden="true">↗</span></a>
          </p>
        ) : null}
      </div>

      <aside className="mt-20 max-w-3xl rounded-xl border border-line bg-surface p-8">
        <p className="font-serif text-2xl font-semibold">Want to talk about this project?</p>
        <p className="mt-2 text-muted">I&apos;m happy to walk through the decisions in more detail.</p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a href={site.links.linkedin} className="button">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
          <a href={`mailto:${site.email}`} className="link text-sm">{site.email}</a>
        </div>
      </aside>

      <nav aria-label="Next case study" className="mt-14 border-t border-line pt-8">
        <p className="text-sm text-muted">Next case study</p>
        <Link href={`/work/${next.slug}`} className="mt-1 inline-block font-serif text-2xl font-semibold hover:text-accent-strong">
          {next.title} <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="mt-4 grid gap-4 text-lg leading-relaxed">{children}</div>
    </section>
  );
}
