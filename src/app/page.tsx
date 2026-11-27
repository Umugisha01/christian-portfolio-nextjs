import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Github, MoveUpRight, Terminal } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { experience } from "@/data/experience";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export default function HomePage() {
  return (
    <>
      <section className="hero container">
        <div className="hero-kicker"><span className="status-dot" /> SOFTWARE ENGINEER <span className="kicker-divider">/</span> KIGALI, RWANDA</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">ENGINEERING JOURNAL — 001</p>
            <h1>Engineering<br /><span>what matters.</span><br />Building what&apos;s next<span className="accent-period">.</span></h1>
            <p className="hero-description">{profile.summary}</p>
            <div className="hero-actions">
              <Link href="/work" className="button button-primary">Explore selected work <ArrowUpRight size={16} /></Link>
              <Link href="/about" className="text-link">More about me <ArrowDownRight size={16} /></Link>
            </div>
          </div>
          <div className="hero-aside">
            <div className="code-window">
              <div className="code-window-top"><span /><span /><span /><small>christian.ts</small></div>
              <pre><code><span className="code-purple">const</span> engineer = {"{"}{"\n"}  name: <span className="code-green">&quot;Christian&quot;</span>,{"\n"}  focus: [\n    <span className="code-green">&quot;Backend systems&quot;</span>,\n    <span className="code-green">&quot;Full-stack apps&quot;</span>,\n    <span className="code-green">&quot;AI integration&quot;</span>\n  ],{"\n"}  location: <span className="code-green">&quot;Kigali, RW&quot;</span>\n{"}"};</code></pre>
              <div className="code-window-bottom"><Terminal size={13} /> BUILDING WITH PURPOSE <span>●</span></div>
            </div>
            <div className="hero-note"><span>01 / APPROACH</span><p>Understand the problem. Design the system. Build with intention.</p></div>
          </div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="hero-line" /><span>SELECTED WORK ↓</span></div>
      </section>

      <section className="section container" id="work">
        <Reveal><SectionHeading eyebrow="01 — SELECTED WORK" title="A closer look at what I build." description="A selection of software projects exploring business workflows, event technology and AI-assisted organizational systems." /></Reveal>
        <div className="project-grid">{projects.map((project, index) => <Reveal key={project.slug} delay={index * 0.08}><ProjectCard project={project} index={index} /></Reveal>)}</div>
        <div className="section-end"><Link href="/work" className="text-link">Explore all projects <ArrowUpRight size={16} /></Link></div>
      </section>

      <section className="intro-band">
        <div className="container intro-grid">
          <Reveal><p className="eyebrow">02 — THE ENGINEER</p></Reveal>
          <Reveal delay={0.08}><div><h2>Good software starts with <span>understanding the problem.</span></h2><p>I&apos;m Christian, a Software Engineer from Rwanda. I enjoy turning complex requirements into useful, maintainable applications — from backend services and data-driven platforms to practical AI-powered features.</p><Link href="/about" className="text-link">Read my story <ArrowUpRight size={16} /></Link></div></Reveal>
        </div>
      </section>

      <section className="section container">
        <Reveal><SectionHeading eyebrow="03 — CAPABILITIES" title="The tools behind the thinking." description="A practical toolkit for designing, developing and supporting modern software applications." /></Reveal>
        <div className="skills-grid">{skillGroups.map((group, i) => <Reveal key={group.title} delay={i * 0.035}><div className="skill-group"><span className="skill-index">0{i + 1}</span><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></div></Reveal>)}</div>
      </section>

      <section className="experience-strip">
        <div className="container experience-strip-inner">
          <div><p className="eyebrow">04 — EXPERIENCE</p><h2>Learning by <span>building and contributing.</span></h2><p className="muted">Professional development, organizational IT and operational experience.</p></div>
          <div className="mini-timeline">{experience.slice(0, 2).map(item => <div className="mini-timeline-item" key={item.organization}><span>{item.period}</span><div><b>{item.role}</b><p>{item.organization}</p></div></div>)}
            <Link href="/experience" className="text-link">View full experience <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="contact-cta container">
        <Reveal><p className="eyebrow">05 — NEXT CHAPTER</p><h2>Have a problem<br />worth <span>solving?</span></h2><p className="section-description">I&apos;m open to software engineering opportunities, collaborations and conversations about building useful technology.</p><div className="hero-actions"><Link href="/contact" className="button button-primary">Start a conversation <MoveUpRight size={16} /></Link><a href={profile.github} target="_blank" rel="noreferrer" className="text-link"><Github size={16} /> GitHub profile</a></div></Reveal>
      </section>
    </>
  );
}
