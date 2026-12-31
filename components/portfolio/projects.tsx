"use client";

import { useState } from "react";
import { filters, projects } from "@/lib/portfolio/projects";
import { ProjectVisual } from "./project-visual";
import { SectionHeading } from "./section-heading";

export function Projects() {
  const [filter, setFilter] = useState<string>("All");
  const visible = projects.filter(
    (project) => filter === "All" || project.disciplines.includes(filter),
  );

  return (
    <section
      id="projects"
      className="section projects-section container"
      aria-labelledby="projects-title"
    >
      <SectionHeading
        number="02"
        label="SELECTED WORK"
        id="projects-title"
        description="Each case study covers the problem, what I did, and the result."
      >
        Four systems
        <br />
        <span>
          <em>I built or tested.</em>
        </span>
      </SectionHeading>

      <div className="filter-bar" data-reveal>
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="filters"
        >
          {filters.map((discipline) => (
            <button
              key={discipline}
              type="button"
              className={filter === discipline ? "selected" : ""}
              aria-pressed={filter === discipline}
              onClick={() => setFilter(discipline)}
            >
              {discipline}
              <span>
                {discipline === "All"
                  ? projects.length
                  : projects.filter((project) =>
                      project.disciplines.includes(discipline),
                    ).length}
              </span>
            </button>
          ))}
        </div>
        <p className="result-count" role="status" aria-live="polite">
          Showing {visible.length} of {projects.length}{" "}
          {visible.length === 1 ? "study" : "studies"}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="projects-empty" role="status">
          <p>No case studies match the selected discipline filter.</p>
          <button
            type="button"
            className="button primary"
            onClick={() => setFilter("All")}
          >
            Show all {projects.length} case studies
          </button>
        </div>
      ) : (
        <div
          className={`project-grid${visible.length >= 3 ? " has-flagship" : ""}`}
        >
          {visible.map((project, index) => {
            const isFlagship = index === 0 && visible.length >= 2;
            return (
              <article
                key={project.id}
                className={`project-card${isFlagship ? " is-flagship" : ""}`}
                data-reveal
                data-reveal-delay={index % 2}
              >
                <ProjectVisual project={project} />
                <div className="project-content">
                  <p className="category-label">
                    <span>{project.category}</span>
                    <span className="project-index">{project.id}</span>
                  </p>
                  <h3>
                    <a
                      href={`/projects/${project.slug}`}
                      data-cursor="view"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p className="project-role">{project.role}</p>
                  <p className="project-summary">{project.summary}</p>
                  <ul className="tags" aria-label="Project scope and tools">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <a
                    className="case-link"
                    data-cursor="view"
                    href={`/projects/${project.slug}`}
                  >
                    <span>
                      Read Case Study
                      <span className="sr-only">: {project.title}</span>
                    </span>
                    <span className="case-code eyebrow" aria-hidden="true">
                      /{project.slug}
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
