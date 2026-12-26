import { ProjectExplorer } from "@/components/projects/project-explorer";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";

export function Projects() {
  return (
    <Section id="projects" heading="Projects" eyebrow="04 — Things I built">
      <Reveal>
        <ProjectExplorer />
      </Reveal>
    </Section>
  );
}
