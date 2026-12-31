"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { focusAreas, profile } from "@/lib/portfolio/profile";
import { usePortfolioTheme } from "./theme-provider";
import { TypedDescriptor } from "./typed-descriptor";

function Portrait() {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`portrait-stage${profile.portrait.src && !failed ? "" : " is-empty"}`}
      data-reveal
      data-reveal-delay="2"
    >
      <div className="portrait-plane" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {profile.portrait.src && !failed && (
        // Plain img preserves transparent cutouts without an image service.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="profile-portrait"
          src={profile.portrait.src}
          alt={profile.portrait.alt}
          width={720}
          height={960}
          fetchPriority="high"
          onError={() => setFailed(true)}
          style={{
            objectPosition: profile.portrait.objectPosition,
            transform: `scale(${profile.portrait.scale})`,
          }}
        />
      )}
      <div className="portrait-caption">
        <span className="eyebrow">ARCHITECTURAL PLATE / V.02</span>
        <span className="eyebrow">UPI</span>
      </div>
    </div>
  );
}

export function Hero() {
  const { theme } = usePortfolioTheme();

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="container">
        <div className="edition-folio" data-reveal>
          <span className="eyebrow">
            WEB DEVELOPMENT &amp; QA ENGINEERING
          </span>
          <span className="eyebrow hero-edition">
            {theme === "light"
              ? "EDITION 02 / ARCHIVAL LIGHT"
              : "EDITION 01 / EDITORIAL DARK"}
          </span>
        </div>

        <div className="hero">
          <div className="hero-main">
            <p className="hero-greeting" data-reveal>
              Hi, I’m Fulvian.
            </p>
            <h1 id="hero-title">
              Software
              <br />
              <span>
                <em>engineer.</em>
              </span>
            </h1>
            <TypedDescriptor />
            <p className="hero-description" data-reveal data-reveal-delay="1">
              I build web apps with Laravel, Vue.js, and React. I also test
              software by hand and with Playwright, Katalon Studio, and
              Selenium, including research evaluated across 23 systems.
            </p>
            <div className="hero-actions" data-reveal data-reveal-delay="2">
              <a href="#projects" className="button primary">
                View 4 Case Studies{" "}
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className="text-link">
                Start a Conversation
              </a>
              {profile.cv && (
                <a className="text-link" href={profile.cv} download>
                  Download CV
                </a>
              )}
            </div>
          </div>

          <Portrait />

          <aside
            className="hero-focus"
            aria-label="Professional focus"
            data-reveal
            data-reveal-delay="3"
          >
            <p className="eyebrow">WHAT I DO</p>
            <p className="focus-intro">
              I have worked as a web developer intern, an SQA intern, and a
              project manager on two projects.
            </p>
            <ol>
              {focusAreas.map((area, i) => (
                <li key={area.title}>
                  <span className="eyebrow">0{i + 1}</span>
                  <span>{area.title}</span>
                </li>
              ))}
            </ol>
            <a href="#focus" className="text-link">
              Read how I work
            </a>
          </aside>
        </div>

        <div className="hero-footnote" data-reveal>
          <p>
            {profile.name}
            <span>{profile.university}</span>
          </p>
          <span className="eyebrow hero-colophon">
            4 CASE STUDIES · SELF-HEALING SELENIUM RESEARCH
          </span>
        </div>
      </div>
    </section>
  );
}
