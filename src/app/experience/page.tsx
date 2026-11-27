import type { Metadata } from "next";
import { experience, education, certifications } from "@/data/experience";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Experience", description: "Professional experience and education." };

export default function ExperiencePage() {
  return <section className="page-shell container">
    <SectionHeading eyebrow="EXPERIENCE / JOURNEY" title="Experience shaped by building and contributing." description="Professional software development, organizational IT support and operational experience." />
    <div className="experience-list">{experience.map((item, i) => <article className="experience-item" key={item.organization}><div className="experience-number">0{i + 1}</div><div><span className="eyebrow">{item.period}</span><h2>{item.role}</h2><h3>{item.organization}</h3><ul className="feature-list">{item.bullets.map(b => <li key={b}>{b}</li>)}</ul>{item.note && <p className="verification-note">{item.note}</p>}</div></article>)}</div>
    <div className="subsection"><h2>Education</h2><div className="timeline-card"><span className="eyebrow">{education.year}</span><h3>{education.degree}</h3><p>{education.institution}</p><div className="tag-list">{education.coursework.map(item => <span key={item}>{item}</span>)}</div></div></div>
    <div className="subsection"><h2>Certifications</h2><div className="simple-list">{certifications.map(item => <div key={item}>{item}</div>)}</div></div>
  </section>;
}
