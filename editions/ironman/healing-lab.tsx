"use client";

import { useMemo, useState } from "react";
import { THRESHOLD, buildPage, heal, type Mutation } from "./healing";

const mutations: { id: Mutation; label: string }[] = [
  { id: "id", label: "Rename its id" },
  { id: "text", label: "Reword the button" },
  { id: "move", label: "Move it" },
  { id: "lookalike", label: "Add a lookalike" },
];

const messages = {
  found: "The original id still matches, so nothing needs healing.",
  healed: "The id is gone, but the closest match is the right button. Test healed.",
  wrong: "A lookalike scored highest, so the test picked the wrong button. This is a false positive.",
  failed: "Nothing scores 0.50 or more, so the test fails instead of guessing.",
};

export function HealingLab() {
  const [active, setActive] = useState<ReadonlySet<Mutation>>(new Set<Mutation>(["id"]));
  const page = useMemo(() => buildPage(active), [active]);
  const result = useMemo(() => heal(page), [page]);

  const toggle = (id: Mutation) =>
    setActive((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <div className="im-lab" data-outcome={result.outcome}>
      <div className="im-lab-controls" role="group" aria-label="Change the page under test">
        {mutations.map((mutation) => (
          <button
            key={mutation.id}
            type="button"
            aria-pressed={active.has(mutation.id)}
            onClick={() => toggle(mutation.id)}
          >
            {mutation.label}
          </button>
        ))}
      </div>
      <div className="im-lab-page" aria-hidden="true">
        <span className="im-lab-photo" />
        {page.map((item) => (
          <span
            key={item.key}
            className="im-lab-node"
            data-picked={result.picked === item.key}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.text}
            <small>#{item.id}</small>
          </span>
        ))}
      </div>
      <div className="im-lab-result">
        <p role="status">{messages[result.outcome]}</p>
        <ul aria-label="Similarity scores">
          {result.ranked.map(({ candidate, score }) => (
            <li key={candidate.key} data-picked={result.picked === candidate.key}>
              <span>#{candidate.id}</span>
              <span className="im-lab-bar" aria-hidden="true">
                <i style={{ transform: `scaleX(${score})` }} />
                <b style={{ left: `${THRESHOLD * 100}%` }} />
              </span>
              <strong>{score.toFixed(2)}</strong>
            </li>
          ))}
        </ul>
        <p className="im-lab-note">
          Simplified browser version of the idea: text 50%, locator 30%, position 20%. The
          research itself is a Java wrapper for Selenium WebDriver.
        </p>
      </div>
    </div>
  );
}
