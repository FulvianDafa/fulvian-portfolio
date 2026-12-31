import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/lib/portfolio/profile";
import { ThemePicker } from "./theme-switcher";

export function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <p className="eyebrow" data-reveal>
          05 / DIRECT CONTACT
        </p>
        <div className="contact-layout">
          <div data-reveal>
            <h2 id="contact-title">
              Need a web developer
              <br />
              <span>
                <em>or QA engineer?</em>
              </span>
            </h2>
            <p>
              Reach out about requirements, web development, quality assurance,
              or the self-healing testing research behind this portfolio.
            </p>
            <div className="social-links">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              {profile.linkedIn && (
                <a
                  href={profile.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {profile.cv && (
                <a href={profile.cv} download>
                  Download CV <Download size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="contact-links" data-reveal data-reveal-delay="1">
            {profile.emails.map((email) => (
              <a href={`mailto:${email.address}`} key={email.address}>
                <span>{email.label}</span>
                <strong>{email.address}</strong>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="container site-footer">
      <ThemePicker />
      <a className="wordmark" href="/" aria-label="Fulvian home">
        fulvian<span>.</span>
      </a>
      <p>{profile.name}</p>
      <a href="#main">Back to top</a>
    </footer>
  );
}
