"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Menu } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MobileThemePicker, ThemeSwitcher } from "./theme-switcher";
import { ThemeStageBar } from "./theme-stage-bar";

const nav = [
  { id: "projects", label: "Work" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
];

export function Header({ home = false }: { home?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const destination = useRef<string | null>(null);
  const href = (id: string) => `${home ? "" : "/"}#${id}`;

  useEffect(() => {
    if (!home) return;
    const nodes = [...nav, { id: "contact" }]
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);
    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const marker = Math.min(window.innerHeight * 0.35, 260);
      const current = nodes
        .filter((node) => node.getBoundingClientRect().top <= marker)
        .at(-1);
      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;
      setActive(atBottom ? "contact" : current?.id ?? "");
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    const main = document.getElementById("main");
    if (main) observer.observe(main);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [home]);

  const selectMobileSection = (
    event: MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (home) {
      event.preventDefault();
      destination.current = id;
    }
    setMenuOpen(false);
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a
            className="wordmark"
            href={home ? "#main" : "/"}
            aria-label="Fulvian home"
          >
            fulvian<span>.</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((item) => (
              <a
                key={item.id}
                href={href(item.id)}
                aria-current={active === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <ThemeSwitcher />
            <a
              className="header-contact"
              href={href("contact")}
              aria-current={active === "contact" ? "location" : undefined}
            >
              Contact
            </a>
            <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="mobile-menu"
                  aria-label="Open navigation menu"
                >
                  <Menu size={18} aria-hidden="true" />
                  <span>Menu</span>
                </button>
              </DialogTrigger>
              <DialogContent
                className="nav-dialog"
                onCloseAutoFocus={(event) => {
                  const id = destination.current;
                  if (!id) return;
                  event.preventDefault();
                  destination.current = null;
                  // Wait for Radix Dialog to release scroll lock before moving focus.
                  window.requestAnimationFrame(() => {
                    const target = document.getElementById(id);
                    if (!target) return;
                    if (window.location.hash !== `#${id}`) {
                      window.history.pushState(null, "", `#${id}`);
                    }
                    target.tabIndex = -1;
                    target.focus({ preventScroll: true });
                    target.scrollIntoView({ block: "start" });
                  });
                }}
              >
                <DialogTitle>Navigation</DialogTitle>
                <DialogDescription>
                  Case studies, research, experience, and theme editions.
                </DialogDescription>
                <nav aria-label="Mobile navigation">
                  {[...nav, { id: "contact", label: "Contact" }].map(
                    (item, index) => (
                      <a
                        key={item.id}
                        onClick={(event) => selectMobileSection(event, item.id)}
                        href={href(item.id)}
                        aria-current={
                          active === item.id ? "location" : undefined
                        }
                      >
                        <span>{item.label}</span>
                        <small className="eyebrow">0{index + 2}</small>
                      </a>
                    ),
                  )}
                </nav>
                <MobileThemePicker />
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <ThemeStageBar />
      </header>
    </>
  );
}
