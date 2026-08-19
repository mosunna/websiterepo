import { Container } from "@/components/Container";
import { site } from "@/data/site";

export function Footer() {
  const links = [
    { href: site.links.github, label: "github" },
    { href: site.links.linkedin, label: "linkedin" },
    { href: site.links.resume, label: "resume.pdf" },
    { href: `mailto:${site.links.email}`, label: "email" },
  ];

  return (
    <footer className="mt-24 border-t border-line py-8">
      <Container className="flex flex-wrap items-center justify-between gap-6 font-mono text-[11px] text-dim">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>

        <div className="flex gap-6 text-muted">
          {links.map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="transition-colors hover:text-accent"
              // Internal PDF and mailto: links should not get noopener treatment,
              // but external profiles open in a new tab.
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              {label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
