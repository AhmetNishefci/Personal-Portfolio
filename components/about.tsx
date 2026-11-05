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
          I&apos;m a senior software engineer who builds backend and full-stack systems
          for products that have to work at volume. Most recently I was a core
          engineer at Fella Health (YC-backed, operating as AIOS) through 40× growth
          to 200,000+ patients, building the patient marketplace, multi-tenant
          infrastructure and billing automation.
        </p>
        <p>
          AIOS did a company-wide layoff and I was one of the cuts. My
          VP of Engineering and my product manager both wrote me public
          recommendations, and my VP offered to take reference calls directly. I
          work CET with six hours of US ET overlap and invoice through my own
          company. I&apos;m looking for senior backend or full-stack work on a product
          with real scale.
        </p>
        <a className="text-link" href={site.resume} download>
          Download résumé <ArrowDownToLine size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
