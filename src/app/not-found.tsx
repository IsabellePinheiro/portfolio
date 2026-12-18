import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-semibold">This page doesn&apos;t exist</h1>
      <p className="mt-4 text-lg text-muted">It may have moved, or the link may be mistyped.</p>
      <Link href="/" className="button mt-8">Back to the home page</Link>
    </section>
  );
}
