"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import "@fontsource-variable/saira/wdth.css";
import { ThemeSwitcher } from "@/components/portfolio/theme-switcher";
import { roles } from "@/lib/portfolio/experience";
import { focusAreas, profile, skillGroups } from "@/lib/portfolio/profile";
import { projects } from "@/lib/portfolio/projects";
import { HealingLab } from "./healing-lab";
import { Reactor } from "./reactor";
import "./ironman.css";

function Assembly() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const node = section.current;
      if (!node) return;
      const travel = node.offsetHeight - window.innerHeight;
      const progress = travel > 0 ? Math.min(1, Math.max(0, -node.getBoundingClientRect().top / travel)) : 0;
      stage.current = progress * 5;
      setActive(Math.min(4, Math.floor(stage.current)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={section} className="im-assembly" aria-labelledby="im-title">
      <div className="im-stage">
        <Reactor stage={stage} />
        <div className="im-intro" data-active={active === 0}>
          <h1 id="im-title">Software engineer.</h1>
          <p>
            I’m Fulvian. I build web apps with Laravel, Vue.js, and React, and I test software with
            Playwright, Katalon Studio, and Selenium.
          </p>
          <a className="im-button" href="#projects">See the projects</a>
          <p className="im-hint">Scroll to take the reactor apart</p>
        </div>
        <ol className="im-layers" aria-label="What I do">
          {focusAreas.map((area, i) => (
            <li key={area.title} data-active={active === i + 1}>
              <h2>{area.title}</h2>
              <p>{area.description}</p>
              <p className="im-with">{area.short}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Hangar() {
  const [slug, setSlug] = useState(projects[0].slug);
  const project = projects.find((item) => item.slug === slug) ?? projects[0];
  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
  };
  const level = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <section id="projects" className="im-hangar" aria-labelledby="im-projects">
      <div className="im-wrap">
        <h2 id="im-projects">Four systems I built or tested</h2>
        <div className="im-bay">
          <div className="im-picker" role="group" aria-label="Choose a project">
            {projects.map((item) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={item.slug === slug}
                onClick={() => setSlug(item.slug)}
              >
                {item.title}
                <small>{item.role}</small>
              </button>
            ))}
          </div>
          <div className="im-plate-space" onPointerMove={tilt} onPointerLeave={level}>
            <article key={project.slug} className="im-plate" aria-live="polite">
              <h3>{project.title}</h3>
              <p className="im-lead">{project.summary}</p>
              <dl>
                <div>
                  <dt>What I did</dt>
                  <dd>{project.contribution[0]}</dd>
                </div>
                <div>
                  <dt>Result</dt>
                  <dd>{project.outcome}</dd>
                </div>
              </dl>
              <ul aria-label="Tools and scope">
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <a className="im-button" href={`/projects/${project.slug}`}>Open case study</a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function IronManEdition() {
  return (
    <div className="im">
      <a href="#main" className="skip-link">Skip to main content</a>
      <header className="im-bar">
        <a href="#main" className="im-mark">Fulvian</a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#research">Research</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeSwitcher />
      </header>
      <main id="main" tabIndex={-1}>
        <Assembly />
        <Hangar />
        <section id="research" className="im-research" aria-labelledby="im-research-title">
          <div className="im-wrap">
            <h2 id="im-research-title">Break the button. See if the test survives.</h2>
            <p className="im-lead">
              A test looks for “Add to cart”. Change the page and watch it search for the closest
              match, which is what my Selenium research does.
            </p>
            <HealingLab />
            <dl className="im-metrics" aria-label="Research results across 23 systems">
              <div><dt>Attempts recovered, 96 of 104</dt><dd>92.31%</dd></div>
              <div><dt>Recoveries that picked the wrong element, 11 of 96</dt><dd>11.46%</dd></div>
              <div><dt>Median healing time</dt><dd>5.80 s</dd></div>
            </dl>
          </div>
        </section>
        <section id="experience" className="im-record" aria-labelledby="im-experience">
          <div className="im-wrap im-columns">
            <div>
              <h2 id="im-experience">Two internships and IT support</h2>
              {roles.map((item) => (
                <article key={item.role}>
                  <h3>{item.role}</h3>
                  <p className="im-with">{item.organization}</p>
                  <p>{item.summary}</p>
                </article>
              ))}
            </div>
            <div>
              <h2>Tools and methods</h2>
              {skillGroups.map((group) => (
                <article key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.skills.join(", ")}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" className="im-contact">
        <div className="im-wrap">
          <h2>Need a web developer or QA engineer?</h2>
          <div>
            {profile.emails.map((email) => (
              <a key={email.address} href={`mailto:${email.address}`}>{email.address}</a>
            ))}
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub Profile <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <p>Fan-made theme. Not affiliated with Marvel.</p>
        </div>
      </footer>
    </div>
  );
}
