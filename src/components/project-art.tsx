import { Activity, CalendarDays, Boxes, BrainCircuit } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectArt({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className={`project-art art-${project.visual} ${compact ? "compact" : ""}`} aria-label={`${project.title} illustrative interface`} role="img">
      <div className="art-topbar"><span className="art-dot" /><span className="art-dot" /><span className="art-dot" /><span className="art-label">{project.title.toUpperCase()} / OVERVIEW</span></div>
      <div className="art-body">
        <div className="art-sidebar"><span /><span /><span /><span /></div>
        <div className="art-main">
          <div className="art-heading"><div><small>WORKSPACE / 01</small><b>{project.visual === "event" ? "Event overview" : project.visual === "inventory" ? "Inventory overview" : "Reporting overview"}</b></div><i /></div>
          <div className="art-metrics"><span /><span /><span /></div>
          <div className="art-chart">
            {project.visual === "event" ? <><CalendarDays /><div className="art-bars">{[38, 70, 48, 88, 60, 76, 52].map((v, i) => <i key={i} style={{ height: `${v}%` }} />)}</div></> :
             project.visual === "inventory" ? <><Boxes /><div className="art-stock"><i /><i /><i /><i /></div></> :
             <><BrainCircuit /><div className="art-report-lines"><i /><i /><i /><i /></div></>}
          </div>
        </div>
      </div>
      <div className="art-caption"><Activity size={12} /> SYSTEM PREVIEW <span>CONCEPTUAL VISUAL</span></div>
    </div>
  );
}
