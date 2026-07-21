import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";
import Eyebrow from "./Eyebrow";
import { CONTACT } from "../data";

export default function Contact() {
  return (
    <section id="contact">
      <Eyebrow n="07" text="Contact" />
      <p className="lede">
        Immediate joiner, open to relocation. <em>Let's talk.</em>
      </p>
      <div className="contact-grid">
        <a className="contact-item" href={`mailto:${CONTACT.email}`}>
          <Mail size={16} color="var(--gold)" />
          <div>
            <small>Email</small>
            <span>{CONTACT.email}</span>
          </div>
        </a>
        <a className="contact-item" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
          <Phone size={16} color="var(--gold)" />
          <div>
            <small>Phone</small>
            <span>{CONTACT.phone}</span>
          </div>
        </a>
        <a
          className="contact-item"
          href={CONTACT.linkedinUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin size={16} color="var(--gold)" />
          <div>
            <small>LinkedIn</small>
            <span>{CONTACT.linkedin}</span>
          </div>
        </a>
        <a
          className="contact-item"
          href={CONTACT.githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={16} color="var(--gold)" />
          <div>
            <small>GitHub</small>
            <span>{CONTACT.github}</span>
          </div>
        </a>
        <div className="contact-item" style={{ cursor: "default" }}>
          <MapPin size={16} color="var(--gold)" />
          <div>
            <small>Location</small>
            <span>{CONTACT.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
