import type { ProjectLinks } from "@/types";

/**
 * Renders only the links a project actually has, in a fixed order so the
 * bar reads consistently across projects. A project with just a repo gets
 * one item, not four dead ones.
 */
const ORDER: { key: keyof ProjectLinks; label: string }[] = [
  { key: "code", label: "code" },
  { key: "demo", label: "demo" },
  { key: "play", label: "play" },
  { key: "devpost", label: "devpost" },
  { key: "writeup", label: "write-up" },
];

export function LinkBar({ links }: { links: ProjectLinks }) {
  const present = ORDER.filter(({ key }) => Boolean(links[key]));

  if (present.length === 0) return null;

  return (
    <div className="mt-8 flex flex-wrap gap-6 border-t border-line pt-6">
      {present.map(({ key, label }) => (
        <a
          key={key}
          href={links[key]}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs tracking-wider text-muted uppercase transition-colors hover:text-accent"
        >
          {label} →
        </a>
      ))}
    </div>
  );
}
