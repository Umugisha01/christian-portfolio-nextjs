import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectArt } from "@/components/project-art";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className={`project-card ${index === 0 ? "project-card-featured" : ""}`}>
      <Link href={`/work/${project.slug}`} className="project-card-link" aria-label={`View ${project.title} case study`}>
        <ProjectArt project={project} />
        <div className="project-card-content">
          <div className="project-meta"><span>{project.number} / {project.category}</span><ArrowUpRight size={17} /></div>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </Link>
    </article>
  );
}
