import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectArt } from "@/components/project-art";

export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return { title: project?.title || "Project", description: project?.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return <section className="page-shell container case-study">
    <Link href="/work" className="back-link"><ArrowLeft size={15} /> Back to selected work</Link>
    <div className="case-heading"><p className="eyebrow">{project.number} / {project.category}</p><h1>{project.title}<span className="accent-period">.</span></h1><p className="case-summary">{project.summary}</p><div className="tag-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div></div>
    <ProjectArt project={project} />
    <div className="case-grid">
      <aside className="case-sidebar"><div><span className="eyebrow">MY ROLE</span><b>{project.role}</b></div><div><span className="eyebrow">PROJECT TYPE</span><b>{project.category}</b></div><div><span className="eyebrow">TECHNOLOGY</span><b>{project.stack.join(" · ")}</b></div>{project.repository && <a className="text-link" href={project.repository} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={15} /></a>}</aside>
      <div className="case-content">
        <div><p className="eyebrow">OVERVIEW</p><h2>What the project is about</h2><p>{project.summary}</p></div>
        <div><p className="eyebrow">KEY CAPABILITIES</p><h2>What it does</h2><ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
        <div><p className="eyebrow">CONTRIBUTION</p><h2>My engineering contribution</h2><ul className="feature-list">{project.contribution.map(item => <li key={item}>{item}</li>)}</ul></div>
        {project.note && <div className="verification-note"><b>Content verification before publication</b><p>{project.note}</p></div>}
      </div>
    </div>
  </section>;
}
