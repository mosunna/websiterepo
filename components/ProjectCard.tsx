import Image from "next/image";
import Link from "next/link";

import { Chip } from "@/components/Chip";
import type { Project } from "@/types";

/**
 * The whole card is one link. `index` drives the "01 /" counter, which is
 * positional rather than stored on the project — reorder the array and the
 * numbers stay correct.
 */
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-card transition-[border-color,transform] duration-200 hover:-translate-y-[3px] hover:border-[#33333c]"
    >
      <div className="relative aspect-[16/10] border-b border-line">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          className="h-full w-full object-cover"
          // The grid is at most three across on a 1080px container.
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex justify-between gap-4 font-mono text-[10.5px] tracking-[0.12em] text-dim uppercase">
          <span className="text-muted">
            {number} / {project.category}
          </span>
          <span>{project.year}</span>
        </div>

        <h2 className="font-serif text-[27px] leading-tight font-normal">
          {project.title}
        </h2>

        <p className="flex-1 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
        </div>

        <span className="pt-2 font-mono text-[11.5px] tracking-wider text-dim transition-colors group-hover:text-accent">
          view project →
        </span>
      </div>
    </Link>
  );
}
