"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** A nav link that marks the current page for sighted and screen reader users. */
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const current = usePathname().startsWith(href);
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={current ? "text-accent-strong underline underline-offset-8" : "hover:text-accent-strong"}
    >
      {children}
    </Link>
  );
}
