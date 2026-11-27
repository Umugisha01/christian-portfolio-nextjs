import type { Metadata } from "next";
import { Github, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Contact", description: "Contact Christian about software engineering opportunities and collaborations." };

export default function ContactPage() {
  return <section className="page-shell container">
    <SectionHeading eyebrow="CONTACT / START A CONVERSATION" title="Have a problem worth solving?" description="For software engineering opportunities, collaborations or conversations about building useful technology, send me a message." />
    <div className="contact-layout">
      <div className="contact-details">
        <div className="contact-detail"><Mail /><div><span className="eyebrow">EMAIL</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div></div>
        <div className="contact-detail"><Phone /><div><span className="eyebrow">PHONE</span><a href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a></div></div>
        <div className="contact-detail"><MapPin /><div><span className="eyebrow">LOCATION</span><span>{profile.location}</span></div></div>
        <div className="contact-detail"><Github /><div><span className="eyebrow">GITHUB</span><a href={profile.github} target="_blank" rel="noreferrer">github.com/Umugisha01</a></div></div>
        <p className="muted small">I aim to respond to genuine enquiries as soon as I can.</p>
      </div>
      <ContactForm />
    </div>
  </section>;
}
