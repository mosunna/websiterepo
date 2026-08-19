import type { Metadata } from "next";

import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillGroup } from "@/components/SkillGroup";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description: "Languages I write and the tools I reach for.",
};

export default function SkillsPage() {
  return (
    <Container>
      <div className="pt-24 pb-16">
        <SectionHeading
          eyebrow="toolbox"
          title="Skills"
          intro="Languages I write and the tools I reach for."
        />

        {/* auto-fit means a third group drops in without a layout change */}
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          {skillGroups.map((group) => (
            <SkillGroup key={group.title} group={group} />
          ))}
        </div>
      </div>
    </Container>
  );
}
