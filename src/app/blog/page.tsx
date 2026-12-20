import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { posts } from "@/content/posts";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog",
  description: `Articles by ${site.name} on React, Next.js, performance and engineering practices.`,
  alternates: { canonical: "/blog" },
  openGraph: { title: `Blog · ${site.name}`, url: "/blog" },
};

const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function BlogPage() {
  return (
    <section className="container-page pt-14 sm:pt-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${site.name} · Blog`,
          url: `${site.url}/blog`,
          author: { "@type": "Person", name: site.name, url: site.url },
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            description: post.summary,
            datePublished: post.date,
            url: post.url,
            author: { "@type": "Person", name: site.name },
          })),
        }}
      />
      <p className="eyebrow">Blog</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Writing</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Notes on JavaScript, React and performance. Originally published on{" "}
        <a className="link" href={site.links.medium}>Medium</a>.
      </p>

      {posts.length > 0 ? (
        <ol className="mt-12 grid max-w-3xl gap-6">
          {posts.map((post) => (
            <li key={post.url}>
              <article className="group relative rounded-xl border border-line bg-surface p-7 transition-shadow hover:shadow-[0_8px_30px_-12px_rgba(84,26,26,0.25)]">
                <p className="text-sm text-muted">
                  <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                  {" · "}{post.publisher}
                  {post.readingMinutes ? ` · ${post.readingMinutes} min read` : null}
                </p>
                <h2 className="mt-2 text-2xl font-semibold leading-snug">
                  <a href={post.url} target="_blank" rel="noopener" className="after:absolute after:inset-0 group-hover:text-accent">
                    {post.title}
                  </a>
                </h2>
                <p className="mt-3 leading-relaxed text-muted">{post.summary}</p>
                <p className="mt-5 text-sm font-medium text-accent">
                  Read on {post.publisher} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </p>
              </article>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-12 text-muted">New articles are on the way.</p>
      )}
    </section>
  );
}
