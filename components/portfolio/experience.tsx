import { SectionHeading } from "./section-heading";

const roles = [
  {
    index: "01",
    organization: "PT Ragdalion Revolusi Industri",
    role: "SQA Intern",
    summary:
      "Performed manual testing and test automation using Katalon Studio, prepared UAT documentation and a user manual, collaborated with developers on debugging, and communicated with the client during UAT.",
  },
  {
    index: "02",
    organization: "Slog Polri",
    role: "IT Support",
    summary:
      "Provided digital and operational support, processed Excel data, prepared documents and presentation materials, troubleshot technical issues, and coordinated with internal teams and vendors.",
  },
  {
    index: "03",
    organization: "PT Ragdalion Revolusi Industri",
    role: "Web Developer Intern",
    summary:
      "Built frontend interfaces with React.js, including invoice-management UI screens.",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="section container experience-section"
      aria-labelledby="experience-title"
    >
      <SectionHeading
        number="04"
        label="EXPERIENCE"
        id="experience-title"
        description="Connecting technical implementation with the teams and stakeholders who rely on it."
      >
        Across testing,
        <br />
        <span>
          <em>systems, and teams.</em>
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
