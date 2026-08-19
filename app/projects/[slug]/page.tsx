import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Chip } from "@/components/Chip";
import { Container } from "@/components/Container";
import { LinkBar } from "@/components/LinkBar";
import { ProjectGallery } from "@/components/ProjectGallery";
import { allProjects, getProject } from "@/data/projects";

/**
 * Tells Next every slug that exists, so each detail page is prerendered
 * to a static file at build time instead of rendered on request.
 */
export function generateStaticParams() {
  return allProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url: project.cover.src }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  // Unknown slug renders app/not-found.tsx with a 404 status.
  if (!project) notFound();

  const number =
    String(allProjects().findIndex((p) => p.slug === slug) + 1).padStart(2, "0");

  // The cover is always the first gallery image, so data files never
  // have to repeat it.
  const images = [project.cover, ...project.gallery];

  return (
    <Container>
      <div className="pt-24 pb-16">
        <Link
          href="/projects"
          className="mb-12 inline-block font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          ← back to projects
        </Link>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <ProjectGallery images={images} title={project.title} />

          <div>
            <div className="flex justify-between gap-4 font-mono text-[10.5px] tracking-[0.12em] text-dim uppercase">
              <span className="text-muted">
                {number} / {project.category}
              </span>
              <span>{project.year}</span>
            </div>

            <h1 className="mt-4 mb-6 font-serif text-[clamp(40px,6vw,62px)] leading-none font-normal">
              {project.title}
            </h1>

            <p className="mb-8 text-base text-muted">{project.summary}</p>

            <div className="space-y-4">
              {project.description.map((paragraph, index) => (
                <p key={index} className="text-[15px] text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>

            <LinkBar links={project.links} />
          </div>
        </div>
      </div>
    </Container>
  );
}
