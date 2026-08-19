import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { ProjectGrid } from "@/components/ProjectGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { allProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built — write-ups, screenshots, and source.",
};

export default function ProjectsPage() {
  return (
    <Container>
      <div className="pt-24 pb-16">
        <SectionHeading
          eyebrow="selected work"
          title="Projects"
          intro="Things I've built. Click any of them for the write-up, screenshots, and links."
        />

        <ProjectGrid projects={allProjects()} />
      </div>
    </Container>
  );
}
