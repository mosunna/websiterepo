import Link from "next/link";

import { Container } from "@/components/Container";
import { TypedHeading } from "@/components/TypedHeading";
import { site } from "@/data/site";

/**
 * One screen, centered, no avatar. Everything comes from src/data/site.ts.
 * The header is 60px (h-15), hence the min-height calculation.
 */
export function Hero() {
  return (
    <Container>
      <div className="mx-auto flex min-h-[calc(100vh-60px)] max-w-[760px] flex-col items-center justify-center py-24 text-center">
        <TypedHeading text={site.heroText} />

        {site.intro ? (
          <p className="mt-6 max-w-[48ch] text-[17px] text-muted">
            {site.intro}
          </p>
        ) : null}

        <div className="mt-16 flex flex-wrap justify-center gap-12">
          <Link
            href="/projects"
            className="border-b border-dim pb-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            see what i&apos;ve built →
          </Link>

          <a
            href={site.links.resume}
            className="border-b border-dim pb-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            view my resume →
          </a>
        </div>
      </div>
    </Container>
  );
}
