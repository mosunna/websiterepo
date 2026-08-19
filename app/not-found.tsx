import Link from "next/link";

import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container>
      <div className="flex min-h-[calc(100vh-60px)] flex-col items-center justify-center py-24 text-center">
        <p className="mb-3 font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
          404
        </p>

        <h1 className="mb-6 font-serif text-[clamp(34px,5vw,48px)] font-normal">
          Page not found
        </h1>

        <Link
          href="/"
          className="border-b border-dim pb-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          back home →
        </Link>
      </div>
    </Container>
  );
}
