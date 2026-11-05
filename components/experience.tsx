import { experience } from "@/content/experience";
import { SectionHeading } from "./sectionHeading";
export function Experience() {
  return (
    <section
      id="experience"
      className="section container"
      aria-label="Professional experience"
    >
      <SectionHeading
        number="02"
        label="Experience"
        title="Ownership, across the stack."
      >
        From client products to production healthcare{" "}
        <br />
        and agentic AI systems.
      </SectionHeading>
      <div className="experience-list">
        {experience.map((role) => (
          <article
            className={`experience-row ${role.current ? "experience-current" : ""}`}
            key={role.company}
          >
            <div className="experience-meta">
              <p className="experience-period">{role.period}</p>
              <h3>
                {role.company}
                {role.current && (
                  <span className="status-dot" role="img" aria-label="Current role" />
                )}
              </h3>
              <p className="role-title">
                {role.role}
                {role.note && (
                  <>
                    <br />
                    {role.note}
                  </>
                )}
              </p>
            </div>
            <div className="experience-content">
              <p className="experience-summary">{role.summary}</p>
              {role.highlights.length > 0 && (
                <ul className="experience-highlights">
                  {role.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              <p className="experience-stack">
                <span className="sr-only">Technologies: </span>
                {role.stack.join(" · ")}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
