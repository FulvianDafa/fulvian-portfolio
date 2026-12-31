import { focusAreas } from "@/lib/portfolio/profile";

export function Focus() {
  return (
    <section
      id="focus"
      className="section focus-section container"
      aria-labelledby="focus-title"
    >
      <div className="focus-layout">
        <div className="focus-aside" data-reveal>
          <p className="eyebrow">01 / PROFESSIONAL FOCUS</p>
          <h2 id="focus-title">
            The whole process.
            <br />
            <span>
              <em>Thoughtfully connected.</em>
            </span>
          </h2>
          <p className="focus-lead">
            A technical foundation that connects the problem, the people, and
            the implementation.
          </p>
          <ul className="principles" aria-label="Working principles">
            <li>Clarity before complexity.</li>
            <li>Evidence over claims.</li>
            <li>Progress through iteration.</li>
          </ul>
        </div>

        <ol className="focus-ledger">
          {focusAreas.map((area, i) => (
            <li key={area.title} data-reveal data-reveal-delay={i % 3}>
              <span className="focus-num eyebrow">0{i + 1}</span>
              <div className="focus-row-body">
                <div className="focus-row-head">
                  <h3>{area.title}</h3>
                  <span className="focus-thesis">{area.short}</span>
                </div>
                <p>{area.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
