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
            Web development
            <br />
            <span>
              <em>and QA engineering.</em>
            </span>
          </h2>
          <p className="focus-lead">
            These are my two main areas. I have also handled requirements and
            project coordination.
          </p>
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
