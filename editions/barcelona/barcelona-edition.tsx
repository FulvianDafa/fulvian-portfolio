"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, Square } from "lucide-react";
import "@fontsource-variable/archivo/wdth.css";
import { useAnthemPlaying } from "@/components/portfolio/anthem-player";
import { ThemeSwitcher } from "@/components/portfolio/theme-switcher";
import { roles } from "@/lib/portfolio/experience";
import { profile, skillGroups } from "@/lib/portfolio/profile";
import { projects } from "@/lib/portfolio/projects";
import { portfolioAudio } from "@/lib/portfolio/theme-audio";
import { PenaltyGame } from "./penalty-game";
import "./barcelona.css";

function AnthemButton() {
  const playing = useAnthemPlaying();
  return (
    <button type="button" className="fcb-anthem" onClick={() => portfolioAudio.toggleBarcaAnthem()}>
      {playing ? <Square size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
      {playing ? "Stop Anthem" : "Play Anthem"}
    </button>
  );
}

const stripes = Array.from({ length: 9 }, (_, i) => i);

function Shirt() {
  const field = useRef<HTMLDivElement>(null);
  const playing = useAnthemPlaying();

  const stretch = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || !field.current) return;
    const at = (event.clientX / window.innerWidth) * stripes.length - 0.5;
    [...field.current.children].forEach((node, i) => {
      const pull = Math.max(0, 1 - Math.abs(i - at) / 2.4);
      (node as HTMLElement).style.flexGrow = (1 + pull * 1.7).toFixed(2);
    });
  };
  const relax = () => {
    for (const node of field.current?.children ?? []) (node as HTMLElement).style.flexGrow = "1";
  };
  return (
    <section className="fcb-hero" aria-labelledby="fcb-title" onPointerMove={stretch} onPointerLeave={relax}>
      <div ref={field} className="fcb-stripes" data-playing={playing} aria-hidden="true">
        {stripes.map((i) => <span key={i} style={{ "--i": i } as CSSProperties} />)}
      </div>
      <div className="fcb-hero-copy">
        <h1 id="fcb-title">Software engineer.</h1>
        <p>
          I’m Fulvian. I build web apps with Laravel, Vue.js, and React, and I test software with
          Playwright, Katalon Studio, and Selenium.
        </p>
        <div>
          <a className="fcb-button" href="#projects">See the projects</a>
          <a className="fcb-button fcb-ghost" href="#penalties">Take a penalty</a>
        </div>
      </div>
    </section>
  );
}

// Eleven skills take the pitch: three from each group and two from the last.
const squad = skillGroups.flatMap((group, g) =>
  group.skills.slice(0, g === 3 ? 2 : 3).map((skill) => ({ skill, group: g })),
);

function positions(front: number) {
  const attack = squad.filter((player) => player.group === front);
  const rest = squad.filter((player) => player.group !== front);
  const keeper = rest.slice(-1);
  const back = rest.slice(0, 4);
  const middle = rest.slice(4, -1);
  const place = new Map<string, { x: number; y: number }>();
  const line = (players: typeof squad, y: number) =>
    players.forEach((player, i) => {
      const x = ((i + 0.5) / players.length) * 100;
      const curve = Math.abs(x - 50) / 50;
      place.set(player.skill, { x, y: y + curve * 4 });
    });
  line(attack, 13);
  line(middle, 38);
  line(back, 64);
  line(keeper, 90);
  return place;
}

function Lineup() {
  const [front, setFront] = useState(0);
  const place = positions(front);
  return (
    <section id="skills" className="fcb-lineup" aria-labelledby="fcb-lineup">
      <div className="fcb-wrap">
        <div>
          <h2 id="fcb-lineup">Pick what plays up front</h2>
          <div className="fcb-tactics" role="group" aria-label="Choose a skill group">
            {skillGroups.map((group, i) => (
              <button key={group.title} type="button" aria-pressed={front === i} onClick={() => setFront(i)}>
                {group.title}
              </button>
            ))}
          </div>
          <p className="fcb-bench" aria-live="polite">{skillGroups[front].skills.join(", ")}</p>
        </div>
        <div className="fcb-pitch" aria-hidden="true">
          <i className="fcb-circle" /><i className="fcb-box" /><i className="fcb-box fcb-box-low" />
          {squad.map((player, i) => {
            const at = place.get(player.skill)!;
            return (
              <span
                key={player.skill}
                className="fcb-player"
                data-front={player.group === front}
                style={{ left: `${at.x}%`, top: `${at.y}%`, transitionDelay: `${i * 22}ms` }}
              >
                <b>{i + 1}</b>
                {player.skill}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Tickets() {
  const track = useRef<HTMLUListElement>(null);
  const move = (direction: number) => {
    const node = track.current;
    const card = node?.firstElementChild as HTMLElement | null;
    if (!node || !card) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: calm ? "auto" : "smooth" });
  };
  return (
    <section id="projects" className="fcb-tickets" aria-labelledby="fcb-projects">
      <div className="fcb-wrap fcb-tickets-head">
        <h2 id="fcb-projects">Four systems I built or tested</h2>
        <div>
          <button type="button" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft aria-hidden="true" /></button>
          <button type="button" aria-label="Next project" onClick={() => move(1)}><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
      <ul ref={track} className="fcb-track" tabIndex={0} aria-label="Projects">
        {projects.map((project) => (
          <li key={project.slug}>
            <article>
              <div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="fcb-stub">
                <strong>{project.role}</strong>
                <span>{project.tags.join(", ")}</span>
                <a href={`/projects/${project.slug}`} aria-label={`Open case study: ${project.title}`}>Open case study</a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

const results = [
  { id: "right", count: 85, label: "found the right element" },
  { id: "wrong", count: 11, label: "picked the wrong element" },
  { id: "lost", count: 8, label: "were not recovered" },
] as const;
const seats = results.flatMap((result) => Array.from({ length: result.count }, () => result.id));

function Stand() {
  const [focus, setFocus] = useState<string | null>(null);
  return (
    <section id="research" className="fcb-stand" aria-labelledby="fcb-research">
      <div className="fcb-wrap">
        <h2 id="fcb-research">104 broken tests, one seat each</h2>
        <p className="fcb-lead">
          My research repairs Selenium tests when a page changes. Of 104 attempts across 23
          systems, 96 recovered (92.31%), and 11 of those 96 picked the wrong element (11.46%).
        </p>
        <div className="fcb-seats" data-focus={focus ?? "all"} aria-hidden="true">
          {seats.map((kind, i) => <i key={i} data-kind={kind} />)}
        </div>
        <div className="fcb-legend" role="group" aria-label="Highlight a result">
          {results.map((result) => (
            <button
              key={result.id}
              type="button"
              data-kind={result.id}
              aria-pressed={focus === result.id}
              onClick={() => setFocus((now) => (now === result.id ? null : result.id))}
            >
              <strong>{result.count}</strong> {result.label}
            </button>
          ))}
        </div>
        <a className="fcb-button" href="/projects/self-healing-selenium">Read the research</a>
      </div>
    </section>
  );
}

export default function BarcelonaEdition() {
  return (
    <div className="fcb">
      <a href="#main" className="skip-link">Skip to main content</a>
      <header className="fcb-bar">
        <a href="#main" className="fcb-mark">Fulvian</a>
        <nav aria-label="Main navigation">
          <a href="#skills">Skills</a>
          <a href="#projects">Work</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
        </nav>
        <AnthemButton />
        <ThemeSwitcher />
      </header>
      <main id="main" tabIndex={-1}>
        <Shirt />
        <Lineup />
        <Tickets />
        <Stand />
        <section id="penalties" className="fcb-penalties" aria-labelledby="fcb-penalties">
          <div className="fcb-wrap">
            <h2 id="fcb-penalties">Five penalties. Beat the keeper.</h2>
            <PenaltyGame />
          </div>
        </section>
        <section id="experience" className="fcb-career" aria-labelledby="fcb-career">
          <div className="fcb-wrap">
            <h2 id="fcb-career">Two internships and IT support</h2>
            <div>
              {roles.map((item, i) => (
                <article key={item.role}>
                  <b aria-hidden="true">{i + 1}</b>
                  <h3>{item.role}</h3>
                  <strong>{item.organization}</strong>
                  <p>{item.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" className="fcb-contact">
        <div className="fcb-wrap">
          <h2>Need a web developer or QA engineer?</h2>
          <div>
            {profile.emails.map((email) => (
              <a key={email.address} href={`mailto:${email.address}`}>{email.address}</a>
            ))}
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub Profile <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <p>Fan-made theme. Not affiliated with FC Barcelona.</p>
        </div>
      </footer>
    </div>
  );
}
