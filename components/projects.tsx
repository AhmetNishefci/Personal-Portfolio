import Image from "next/image";
import { ArrowUpRight, Smartphone } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { SectionHeading } from "./sectionHeading";

function WaveVisual() {
  return (
    <div
      className="wave-visual"
      role="img"
      aria-label="Wave Nearby product illustration using its authentic hand mark: two anonymous signals meeting through proximity. This is not an app screenshot."
    >
      <div className="wave-visual-top">
        <span className="wave-wordmark">
          wave<span> nearby</span>
        </span>
        <span className="wave-ios">
          <Image
            className="wave-app-icon"
            src="/projects/wave-app-icon.png"
            alt=""
            width={512}
            height={512}
            sizes="26px"
          />
          <Smartphone size={13} aria-hidden="true" /> Built for iOS
        </span>
      </div>
      <div className="wave-art" aria-hidden="true">
        <div className="wave-orbit orbit-one" />
        <div className="wave-orbit orbit-two" />
        <div className="wave-orbit orbit-three" />
        <div className="wave-signal signal-one" />
        <div className="wave-signal signal-two" />
        <span className="wave-center">
          <Image
            className="wave-hand"
            src="/projects/wave-hand.png"
            alt=""
            width={538}
            height={464}
            sizes="52px"
          />
        </span>
        <span className="wave-art-label">
          A little closer.
          <br />
          <strong>A new connection.</strong>
        </span>
      </div>
      <div className="wave-visual-bottom">
        <span>Discover. Wave. Connect.</span>
        <span>Proximity, with privacy.</span>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (!project.image) return <WaveVisual />;
  return (
    <div className={`project-visual visual-${project.id}`}>
      <div className="browser-bar" aria-hidden="true">
        <span>
          <i />
          <i />
          <i />
        </span>
        <span>{new URL(project.url).hostname}</span>
        <ArrowUpRight size={12} />
      </div>
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) calc((100vw - 96px) / 2), 552px"
        quality={85}
      />
    </div>
  );
}

export function Projects() {
  return (
    <section id="work" className="section container" aria-label="Selected work">
      <SectionHeading
        number="01"
        label="Selected work"
        title="Built for the real world."
      >
        Three shipped products. Different contexts.{" "}
        <br />
        The same end-to-end approach.
      </SectionHeading>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article key={project.id} className={`project project-${project.id}`}>
            <a
              href={project.url}
              className="project-image-link"
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.linkLabel} (opens in a new tab)`}
            >
              <ProjectVisual project={project} />
            </a>
            <div className="project-copy">
              <p className="eyebrow project-category">
                <span>0{index + 1}</span>
                {project.category}
              </p>
              <h3>
                <a href={project.url} target="_blank" rel="noreferrer">
                  {project.name}
                  <ArrowUpRight
                    size={24}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <div className="project-focus">
                <span className="eyebrow">Engineering focus</span>
                <p>{project.focus}</p>
              </div>
              <ul className="tags" aria-label={`${project.name} technologies`}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <a
                href={project.url}
                className="text-link project-link"
                target="_blank"
                rel="noreferrer"
              >
                {project.linkLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
