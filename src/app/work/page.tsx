import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Selected Work", description: "Software engineering projects by Christian." };

export default function WorkPage() {
  return <section className="page-shell container">
    <SectionHeading eyebrow="SELECTED WORK / 2026" title="Projects built around real problems." description="A collection of application development work across event technology, business operations and AI-assisted reporting." />
    <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
    <p className="muted small review-note">Project descriptions reflect documented CV and project information. Some repository links, implementation details and demonstrations still require verification.</p>
  </section>;
}
