import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { ContactForm } from "./contact-form";
export function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container contact-inner">
        <div className="contact-copy">
          <p className="eyebrow">
            <span>05</span> Get in touch
          </p>
          <h2 id="contact-title">
            Have something
            <br />
            in mind?
          </h2>
          <p>
            Available for senior backend and full-stack work. Remote, contract or
            employment.
          </p>
          <a className="contact-email" href={`mailto:${site.email}`}>
            {site.email}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <div className="social-links">
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
