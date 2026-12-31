import { skillGroups } from "@/lib/portfolio/profile";
import { SectionHeading } from "./section-heading";

export function Skills() {
  return (
    <section
      id="skills"
      className="section skills-section container"
      aria-labelledby="skills-title"
    >
      <SectionHeading
        number="05"
        label="SKILLS & TOOLS"
        id="skills-title"
        description="Grounded in project delivery, research, and hands-on QA work. Each case study details my personal scope."
      >
        A practical toolkit.
        <br />
        <span>
          <em>An iterative mindset.</em>
        </span>
      </SectionHeading>

      <div className="skills-table">
        {skillGroups.map((group, i) => (
          <div
            className="skill-row"
            key={group.title}
            data-reveal
            data-reveal-delay={i % 2}
          >
            <div className="skill-row-head">
              <span className="eyebrow accent">0{i + 1}</span>
              <h3>{group.title}</h3>
            </div>
            <ul className="skill-items">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
