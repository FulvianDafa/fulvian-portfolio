import { roles } from "@/lib/portfolio/experience";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return (
    <section
      id="experience"
      className="section container experience-section"
      aria-labelledby="experience-title"
    >
      <SectionHeading
        number="03"
        label="EXPERIENCE"
        id="experience-title"
        description="Testing and frontend work at PT Ragdalion Revolusi Industri, IT support at Slog Polri."
      >
        Two internships
        <br />
        <span>
          <em>and IT support.</em>
        </span>
      </SectionHeading>

      <div className="experience-ledger">
        {roles.map((item, i) => (
          <article
            key={`${item.organization}-${item.role}`}
            className="experience-row"
            data-reveal
            data-reveal-delay={i}
          >
            <span className="experience-index">{item.index}</span>
            <p className="experience-org">{item.organization}</p>
            <div className="experience-detail">
              <h3>{item.role}</h3>
              <p>{item.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
