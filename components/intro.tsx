import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

export function Intro() {
  return (
    <section className="hero container" id="home" aria-labelledby="hero-title">
      <div className="hero-topline">
        <p className="eyebrow">
          <span className="status-dot" /> Senior Software Engineer
        </p>
        <span className="hero-location">
          Based in Kosovo · Building globally
        </span>
      </div>
      <p className="hero-name">Ahmet Nishefci</p>
      <h1 id="hero-title">
        I build production
        <br className="desktop-break" /> software and{" "}
        <span>
          AI-powered
          <br className="desktop-break" /> systems
        </span>{" "}
        end-to-end<span className="accent">.</span>
      </h1>
      <div className="hero-bottom">
        <div>
          <p className="hero-description">
            Customer-facing products. Backend and data systems. Cloud
            infrastructure, async workflows, mobile apps and agentic AI. From
            architecture to production.
          </p>
          <div className="hero-actions">
            <a href="#work" className="button button-primary">
              View my work <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="text-link">
              Contact <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-aside">
          <span className="eyebrow">Available now — remote, CET, six hours of US ET overlap</span>
          <p>
            Engineering across{" "}
            <br />
            the entire product.
          </p>
          <div className="social-links">
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="hero-rule" aria-hidden="true">
        <span>PRODUCT THINKING</span>
        <div />
        <span>SYSTEMS ENGINEERING</span>
      </div>
    </section>
  );
}
