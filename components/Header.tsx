"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Container } from "@/components/Container";

const NAV = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/skills", label: "skills" },
] as const;

/**
 * The only reason this is a client component is `usePathname` for the
 * active-link underline. It ships a few hundred bytes of JS; nothing
 * else in the layout does.
 */
export function Header() {
  const pathname = usePathname();

  // "/projects/tks-revenge" should keep "projects" marked active,
  // but "/" must match exactly or it would light up on every page.
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
      <Container className="flex h-15 items-center justify-center">
        <nav className="flex gap-8">
          {NAV.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={
                  "relative py-2 font-mono text-[12.5px] tracking-wide transition-colors " +
                  (active
                    ? "text-fg after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-accent"
                    : "text-muted hover:text-fg")
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </Container>
    </header>
  );
}
