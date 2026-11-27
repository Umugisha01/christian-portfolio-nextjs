import Link from "next/link";
import { ArrowUpRight, Github, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link href="/" className="brand">christian<span>.</span></Link>
          <p className="muted small">Software Engineer · Kigali, Rwanda</p>
        </div>
        <div className="footer-links">
          <a href={`mailto:${profile.email}`} aria-label="Email Christian"><Mail size={17} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><ArrowUpRight size={17} /></a>}
        </div>
        <p className="muted small">© {new Date().getFullYear()} Christian. Built with intention.</p>
      </div>
    </footer>
  );
}
