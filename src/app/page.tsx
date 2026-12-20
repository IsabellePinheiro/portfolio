import Link from "next/link";
import { Hero } from "@/components/hero";
import portrait from "@/assets/isabelle.jpg";
import { JsonLd } from "@/components/json-ld";
import { cases } from "@/content/cases";
import { principles, site } from "@/content/site";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          jobTitle: site.role,
          url: site.url,
          email: `mailto:${site.email}`,
          sameAs: [site.links.github, site.links.linkedin, site.links.medium],
          knowsAbout: Object.values(site.skills).flat(),
        }}
      />

      <Hero photo={portrait} />

      <section id="work" aria-labelledby="work-title" className="container-page scroll-mt-8">
        <h2 id="work-title" className="text-3xl font-semibold">Selected work</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Each case study explains the decisions behind the work, the trade-offs, and what came of it.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {cases.map((item) => (
            <li key={item.slug} className="md:last:odd:col-span-2">
              <article className="group relative flex h-full flex-col rounded-xl border border-line bg-surface p-7 transition-shadow hover:shadow-[0_8px_30px_-12px_rgba(84,26,26,0.25)]">
                <p className="text-sm text-muted">{item.year}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-snug">
                  <Link href={`/work/${item.slug}`} className="after:absolute after:inset-0 group-hover:text-accent-strong">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{item.summary}</p>
                <ul className="mt-5 grid gap-1.5 text-sm">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">●</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-6 text-sm font-medium text-accent-strong">
                  Read the case study <span aria-hidden="true">→</span>
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section id="approach" aria-labelledby="approach-title" className="container-page mt-24 scroll-mt-8">
        <h2 id="approach-title" className="text-3xl font-semibold">How I work</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {principles.map((principle, index) => (
            <li key={principle.title} className="border-t border-line pt-5">
              <p className="font-serif text-sm text-accent-strong">0{index + 1}</p>
              <h3 className="mt-1 text-xl font-semibold">{principle.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{principle.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {Object.entries(site.skills).map(([group, tools]) => (
            <div key={group}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-muted">{group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <li key={tool} className="chip">{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="container-page mt-24 scroll-mt-8">
        <div className="rounded-2xl border border-line bg-surface px-8 py-14 text-center sm:px-16">
          <h2 id="contact-title" className="text-4xl font-semibold">Let&apos;s talk</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">
            Have a role or a project in mind? The best way to reach me is on LinkedIn.
          </p>
          <a href={site.links.linkedin} className="button mt-8">
            Connect on LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <p className="mt-5 text-sm text-muted">
            or email <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
