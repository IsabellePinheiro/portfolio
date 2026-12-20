import Link from "next/link";
import { site } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { NavLink } from "@/components/nav-link";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <div className="container-page flex items-center gap-4 py-5 sm:gap-6">
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-accent font-serif text-base font-semibold tracking-wide text-accent transition-colors hover:bg-accent hover:text-paper"
        >
          <span aria-hidden="true">IP</span>
        </Link>
        <nav aria-label="Main" className="ml-auto">
          <ul className="flex gap-4 text-sm sm:gap-7">
            <li><Link href="/#work" className="hover:text-accent-strong">Work</Link></li>
            <li className="hidden sm:block"><Link href="/#approach" className="hover:text-accent-strong">Approach</Link></li>
            <li><NavLink href="/blog">Blog</NavLink></li>
            <li><Link href="/#contact" className="hover:text-accent-strong">Contact</Link></li>
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {site.name}. Built with Next.js.</p>
        <ul className="flex gap-6">
          <li><a className="hover:text-ink" href={site.links.github}>GitHub</a></li>
          <li><a className="hover:text-ink" href={site.links.linkedin}>LinkedIn</a></li>
          <li><a className="hover:text-ink" href={site.links.medium}>Medium</a></li>
          <li><a className="hover:text-ink" href={`mailto:${site.email}`}>Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
