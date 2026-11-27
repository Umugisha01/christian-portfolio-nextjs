import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { education, certifications, community } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "About Christian", description: "About Christian, Software Engineer based in Kigali, Rwanda." };

export default function AboutPage() {
  return <section className="page-shell container">
    <SectionHeading eyebrow="ABOUT / THE ENGINEER" title="A little about the person behind the code." description="My journey through software engineering, professional development and technology-driven community work." />
    <div className="about-layout">
      <div className="about-main"><p className="about-lead">I&apos;m Christian, a Software Engineer from Kigali, Rwanda. My interest in technology goes beyond writing code.</p>
        <p>I enjoy understanding problems, designing systems and developing solutions that make everyday processes more effective. My engineering interests center on backend development, application architecture, database engineering and building complete software solutions.</p>
        <p>Throughout my academic and professional journey, I have worked on applications addressing practical challenges in event management, business inventory management, financial workflows and organizational reporting.</p>
        <p>I am particularly interested in integrating artificial intelligence into software applications to make information more accessible, automate repetitive processes and support better decision-making.</p>
        <p>Beyond software development, I have contributed to IT support, digital platforms and community initiatives through my involvement with Scripture Union Rwanda.</p>
        <div className="about-actions"><a className="button button-primary" href="/resume.pdf" download>Download CV <Download size={15} /></a><Link href="/contact" className="text-link">Get in touch <ArrowUpRight size={15} /></Link></div>
      </div>
      <aside className="about-aside"><div className="info-card"><span className="eyebrow">LOCATION</span><b>{profile.location}</b><span className="eyebrow">EDUCATION</span><b>{education.degree}</b><p>{education.institution} · {education.year}</p><span className="eyebrow">LANGUAGES</span>{profile.languages.map(item => <p key={item}>{item}</p>)}</div></aside>
    </div>
    <div className="subsection"><h2>Education</h2><div className="timeline-card"><span className="eyebrow">{education.year}</span><h3>{education.degree}</h3><p>{education.institution}</p><div className="tag-list">{education.coursework.map(item => <span key={item}>{item}</span>)}</div></div></div>
    <div className="subsection"><h2>Certifications</h2><div className="simple-list">{certifications.map(item => <div key={item}>{item}<span>↗</span></div>)}</div><p className="muted small">Credential dates, certificate images and verification links can be added when available.</p></div>
    <div className="subsection"><h2>Beyond engineering</h2><div className="simple-list">{community.map(item => <div key={item}>{item}<span>↗</span></div>)}</div><p className="muted">I value collaboration, accountability, learning and using technology to support meaningful community work.</p></div>
    <div className="subsection"><h2>Technical toolkit</h2><div className="skills-grid">{skillGroups.map((group, i) => <div className="skill-group" key={group.title}><span className="skill-index">0{i + 1}</span><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></div>
  </section>;
}
