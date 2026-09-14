import { Layers3, Database, Workflow, ScanLine } from "lucide-react";
import { capabilities } from "@/content/experience";
import { SectionHeading } from "./sectionHeading";
const icons = [Layers3, Database, Workflow, ScanLine];
export function Skills() {
  return (
    <section
      id="capabilities"
      className="section container"
      aria-label="Engineering capabilities"
    >
      <SectionHeading
        number="03"
        label="Engineering capabilities"
        title="The product. And everything behind it."
      />
      <div className="capabilities-grid">
        {capabilities.map((capability, index) => {
          const Icon = icons[index];
          return (
            <article className="capability" key={capability.title}>
              <Icon size={25} strokeWidth={1.4} aria-hidden="true" />
              <span className="capability-number" aria-hidden="true">
                0{index + 1}
              </span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <ul>
                {capability.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
