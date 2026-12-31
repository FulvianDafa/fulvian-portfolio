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

function IronManBlueprintHero() {
  return (
    <section
      className="hero-section hero-edition-ironman"
      aria-labelledby="hero-title"
    >
      <div className="container">
        <div className="edition-folio">
          <span className="eyebrow">
            SPECIFICATION 03 / QUALITY ENGINEERING &amp; SOFTWARE DEVELOPMENT
          </span>
          <span className="eyebrow hero-edition">{profile.university}</span>
        </div>

        <div className="stark-hero-grid">
          <div className="stark-hero-copy">
            <p className="hero-greeting">{profile.name}</p>
            <h1 id="hero-title">
              QA engineer
              <br />
              <span>who builds.</span>
            </h1>
            <TypedDescriptor />
            <p className="hero-description">
              I test software by hand and with Playwright, Katalon Studio, and
              Selenium, and I build web apps with Laravel and Vue.js. My
              research measured self-healing test locators across 23 systems.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button primary">
                Inspect 4 Case Studies{" "}
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className="text-link">
                Direct Contact
              </a>
              {profile.cv && (
                <a className="text-link" href={profile.cv} download>
                  Download CV
                </a>
              )}
            </div>
          </div>

          <div
            className="stark-blueprint-stage"
            aria-label="Stark precision schematic"
          >
            <svg
              className="stark-reactor-svg"
              viewBox="0 0 320 320"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="starkCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#7ce8ff" stopOpacity="0.32" />
                  <stop offset="55%" stopColor="#7ce8ff" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#7ce8ff" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* Subtle precision crosshairs */}
              <line
                x1="160"
                y1="12"
                x2="160"
                y2="308"
                stroke="#f0c25b26"
                strokeWidth="1"
              />
              <line
                x1="12"
                y1="160"
                x2="308"
                y2="160"
                stroke="#f0c25b26"
                strokeWidth="1"
              />
              <circle cx="160" cy="160" r="136" fill="url(#starkCore)" />
              <circle
                cx="160"
                cy="160"
                r="134"
                fill="none"
                stroke="#f0c25b40"
                strokeWidth="1"
              />
              <circle
                cx="160"
                cy="160"
                r="116"
                fill="none"
                stroke="#f0c25b73"
                strokeWidth="1"
                strokeDasharray="3 9"
                className="stark-ring-outer"
              />
              <circle
                cx="160"
                cy="160"
                r="92"
                fill="none"
                stroke="#f0c25b"
                strokeWidth="5"
                strokeDasharray="18 10.9"
                className="stark-ring-coils"
              />
              <circle
                cx="160"
                cy="160"
                r="70"
                fill="#140c0e"
                stroke="#f0c25b99"
                strokeWidth="1.25"
              />
              <polygon
                points="160,112 202,184 118,184"
                fill="#7ce8ff14"
                stroke="#7ce8ff"
                strokeWidth="1.75"
                className="stark-core-tri"
              />
              <polygon
                points="160,126 188,176 132,176"
                fill="none"
                stroke="#f0c25b"
                strokeWidth="1"
              />
              <circle cx="160" cy="159" r="7" fill="#d9f9ff" />
            </svg>
            <div className="stark-plate-caption">
              <span className="eyebrow">MK-85 / PRECISION ASSEMBLY</span>
              <span className="eyebrow accent">VERIFIED METRICS</span>
            </div>
          </div>
        </div>

        <dl className="stark-datum-strip" aria-label="Verified portfolio metrics">
          <div>
            <dt>Selected Case Studies</dt>
            <dd>04</dd>
          </div>
          <div>
            <dt>Self-Healing HSR (23 SUTs)</dt>
            <dd>92.31%</dd>
          </div>
          <div>
            <dt>False Positive Rate (23 SUTs)</dt>
            <dd>11.46%</dd>
          </div>
          <div>
            <dt>Practitioner QA Validation</dt>
            <dd>92.50%</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function BarcelonaMatchdayHero() {
  return (
    <section
      className="hero-section hero-edition-barcelona"
      aria-labelledby="hero-title"
    >
      <div className="container">
        <div className="edition-folio">
          <span className="eyebrow">
            BLAUGRANA MATCHDAY EDITION / EST. 1899
          </span>
          <span className="eyebrow hero-edition">
            1-2-1 TOTAL ENGINEERING
          </span>
        </div>

        <div className="barca-editorial-grid">
          <div className="barca-editorial-copy">
            <div className="barca-squad-line">
              <span className="barca-number-mark" aria-hidden="true">
                10
              </span>
              <div>
                <p className="hero-greeting">{profile.name}</p>
                <p className="eyebrow barca-uni">{profile.university}</p>
              </div>
            </div>
            <h1 id="hero-title">
              QA engineer
              <br />
              <span>
                <em>who builds.</em>
              </span>
            </h1>
            <TypedDescriptor />
            <p className="hero-description">
              I test software by hand and with Playwright, Katalon Studio, and
              Selenium, and I build web apps with Laravel and Vue.js. My
              research measured self-healing test locators across 23 systems.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button primary">
                Read 4 Match Reports{" "}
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

          <aside
            className="barca-tactical-stage"
            aria-label="1-2-1 Cruyff Diamond Engineering Formation"
          >
            <div className="barca-pitch-plane">
              <svg
                className="barca-pitch-svg"
                viewBox="0 0 360 400"
                aria-hidden="true"
              >
                <rect
                  x="18"
                  y="18"
                  width="324"
                  height="364"
                  fill="none"
                  stroke="#edc1324d"
                  strokeWidth="1.25"
                />
                <line
                  x1="18"
                  y1="200"
                  x2="342"
                  y2="200"
                  stroke="#edc13238"
                  strokeWidth="1.25"
                />
                <circle
                  cx="180"
                  cy="200"
                  r="46"
                  fill="none"
                  stroke="#edc1324d"
                  strokeWidth="1.25"
                />
                <circle cx="180" cy="200" r="2.5" fill="#edc132" />
                <rect
                  x="100"
                  y="18"
                  width="160"
                  height="52"
                  fill="none"
                  stroke="#edc13238"
                  strokeWidth="1.25"
                />
                <rect
                  x="100"
                  y="330"
                  width="160"
                  height="52"
                  fill="none"
                  stroke="#edc13238"
                  strokeWidth="1.25"
                />
                {/* 1-2-1 passing diamond */}
                <polygon
                  points="180,86 78,200 180,314 282,200"
                  fill="#edc1320a"
                  stroke="#edc13299"
                  strokeWidth="1.4"
                  strokeDasharray="5 5"
                />
                <line
                  x1="78"
                  y1="200"
                  x2="282"
                  y2="200"
                  stroke="#edc1324d"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              </svg>

              <a href="#focus" className="pitch-node node-striker">
                <span className="pitch-shirt grana">04</span>
                <strong>Project Coordination</strong>
              </a>
              <a href="#focus" className="pitch-node node-left">
                <span className="pitch-shirt blau">02</span>
                <strong>Software Development</strong>
              </a>
              <a href="#focus" className="pitch-node node-right">
                <span className="pitch-shirt grana">03</span>
                <strong>Systems Analysis</strong>
              </a>
              <a href="#focus" className="pitch-node node-pivot">
                <span className="pitch-shirt gold">01</span>
                <strong>Quality Engineering</strong>
              </a>
            </div>
            <div className="barca-pitch-caption">
              <span className="eyebrow">CRUYFF 1-2-1 POSITIONAL SYSTEM</span>
              <a href="#focus" className="eyebrow accent">
                HOW I WORK
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function Hero() {
  const { theme } = usePortfolioTheme();

  if (theme === "ironman") {
    return <IronManBlueprintHero />;
  }

  if (theme === "barcelona") {
    return <BarcelonaMatchdayHero />;
  }

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="container">
        <div className="edition-folio" data-reveal>
          <span className="eyebrow">
            QUALITY ENGINEERING &amp; SOFTWARE DEVELOPMENT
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
              QA engineer
              <br />
              <span>
                <em>who builds.</em>
              </span>
            </h1>
            <TypedDescriptor />
            <p className="hero-description" data-reveal data-reveal-delay="1">
              I test software by hand and with Playwright, Katalon Studio, and
              Selenium, and I build web apps with Laravel and Vue.js. My
              research measured self-healing test locators across 23 systems.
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
            <p className="eyebrow">A CONNECTED APPROACH</p>
            <p className="focus-intro">
              Good software starts with understanding and gets sharper with
              iteration.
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
