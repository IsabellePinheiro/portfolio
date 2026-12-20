import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

/**
 * The code card is static, so it's hoisted out of the component and built once
 * (rendering-hoist-jsx). Tokens use the palette's syntax colours.
 */
const codeCard = (
  <figure
    aria-label="A short code snippet describing Isabelle"
    className="absolute left-0 top-0 z-10 rounded-xl bg-ink p-4 text-[0.75rem] leading-relaxed text-paper shadow-[0_24px_48px_-20px_rgba(84,26,26,0.6)] sm:text-[0.8rem] md:-left-12"
  >
    <div aria-hidden="true" className="mb-3 flex gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-accent" />
      <span className="h-2.5 w-2.5 rounded-full bg-sand" />
      <span className="h-2.5 w-2.5 rounded-full bg-paper/40" />
    </div>
    <pre className="font-mono">
      <code>
        <span className="text-code-string">const</span> engineer = {"{"}
        {"\n  "}<span className="text-code-key">name</span>: <span className="text-code-string">&quot;Isabelle&quot;</span>,
        {"\n  "}<span className="text-code-key">stack</span>: [<span className="text-code-string">&quot;React&quot;</span>, <span className="text-code-string">&quot;Next.js&quot;</span>],
        {"\n  "}<span className="text-code-key">cares</span>: [<span className="text-code-string">&quot;read 📚&quot;</span>, <span className="text-code-string">&quot;travel ✈️&quot;</span>],
        {"\n"}{"}"};
      </code>
    </pre>
  </figure>
);

export function Hero({ photo }: { photo: StaticImageData | null }) {
  return (
    <section className="container-page grid items-center gap-16 pb-20 pt-14 md:grid-cols-[1.15fr_1fr] md:pt-20">
      <div>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          Open to new roles
        </p>
        <p className="mt-8 text-lg text-muted">Hi, I&apos;m</p>
        <h1 className="mt-1 text-5xl font-semibold leading-[1.05] sm:text-7xl">{site.name}</h1>
        <p className="mt-4 font-serif text-2xl text-accent sm:text-3xl">{site.role}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          7 years building web products with React, Next.js, TypeScript and Node.js, from data-heavy
          SaaS platforms to e-commerce. I care about clean architecture, thoughtful UX and software
          that feels fast.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link href="/#work" className="button">See my work <span aria-hidden="true">→</span></Link>
          <Link href="/#contact" className="link font-medium">Let&apos;s talk</Link>
        </div>
        <p className="mt-10 text-sm text-muted">{site.location}</p>
      </div>

      <div className="relative mx-auto w-full max-w-sm md:mr-0">
        {codeCard}
        <div className="relative ml-auto mt-24 aspect-[4/5] w-[80%] overflow-hidden rounded-t-full rounded-b-3xl border-[6px] border-sand bg-[#111]">
          {photo ? (
            <Image
              src={photo}
              alt={`Portrait of ${site.name}`}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 768px) 320px, 80vw"
              className="object-cover"
            />
          ) : (
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-surface font-serif text-7xl text-accent">
              IP
            </span>
          )}
        </div>
        <dl className="absolute -bottom-6 left-0 z-10 grid grid-cols-2 gap-3 md:-left-8">
          <div className="rounded-xl border border-line bg-surface px-4 py-3 shadow-sm">
            <dt className="text-xs text-muted">Experience</dt>
            <dd className="font-serif text-2xl text-accent">7 yrs</dd>
          </div>
          <div className="rounded-xl border border-line bg-surface px-4 py-3 shadow-sm">
            <dt className="text-xs text-muted">Fastest fix</dt>
            <dd className="font-serif text-2xl text-accent">10×</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
