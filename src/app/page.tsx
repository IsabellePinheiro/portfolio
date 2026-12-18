import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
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
          sameAs: [site.links.github, site.links.linkedin],
          knowsAbout: site.skills,
        }}
      />

      <section className="container-page pb-20 pt-16 sm:pt-24">
        <p className="eyebrow">{site.role}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">
          Web products that load fast, rank well and never lose a lead.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          I&apos;m Isabelle, a full stack engineer with 7 years of experience. {site.tagline}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link href="#work" className="button">See my work</Link>
          <Link href="#contact" className="link font-medium">Get in touch</Link>
        </div>
        <p className="mt-10 text-sm text-muted">{site.location}</p>
      </section>

      <section id="work" aria-labelledby="work-title" className="container-page scroll-mt-8">
        <h2 id="work-title" className="text-3xl font-semibold">Selected work</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Each case study explains the decisions behind the work, the trade-offs, and what came of it.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {cases.map((item) => (
            <li key={item.slug}>
              <article className="group relative flex h-full flex-col rounded-xl border border-line bg-surface p-7 transition-shadow hover:shadow-[0_8px_30px_-12px_rgba(29,26,23,0.25)]">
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
        <div className="mt-12">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-muted">Tools I use most</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {site.skills.map((skill) => (
              <li key={skill} className="chip">{skill}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="container-page mt-24 scroll-mt-8">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 id="contact-title" className="text-3xl font-semibold">Let&apos;s talk</h2>
            <p className="mt-3 max-w-md leading-relaxed text-muted">
              Have a role or a project in mind? Send a message, or reach me at{" "}
              <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
          <ContactForm email={site.email} />
        </div>
      </section>
    </>
  );
}
