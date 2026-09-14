import Image from "next/image";
import { ArrowDownToLine } from "lucide-react";
import { site } from "@/content/site";
export function About() {
  return (
    <section
      id="about"
      className="section container about-section"
      aria-labelledby="about-title"
    >
      <div className="about-label">
        <p className="eyebrow">
          <span>04</span> About
        </p>
        <div className="portrait-wrap">
          <Image
            src="/projects/ahmet.webp"
            alt="Ahmet Nishefci"
            width={160}
            height={200}
            sizes="(max-width: 767px) 96px, 160px"
          />
          <span className="portrait-caption">
            Ahmet Nishefci
            <br />
            <span>Kosovo</span>
          </span>
        </div>
      </div>
      <div className="about-copy">
        <h2 id="about-title">
          I like to see the
          <br />
          whole picture.
        </h2>
        <p>
          I’m a Full-Stack & AI Engineer focused on building production software
          end-to-end. I enjoy taking complex products from architecture and
          implementation through deployment, operation and continuous
          improvement.
        </p>
        <p>
          My recent work spans healthcare platforms, AI-powered automation,
          asynchronous systems, multi-tenant products, billing infrastructure,
          mobile products and customer-facing applications.
        </p>
        <a className="text-link" href={site.resume} download>
          Download résumé <ArrowDownToLine size={16} aria-hidden="true" />
        </a>
        <span className="resume-note">
          PDF · Previous edition; update forthcoming
        </span>
      </div>
    </section>
  );
}
