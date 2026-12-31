"use client";

import { useEffect } from "react";
import type { PortfolioThemeId } from "@/lib/portfolio/themes";

export function ThemeTransitionOverlay({
  target,
  phase,
  onSkip,
}: {
  target: PortfolioThemeId | null;
  phase: "idle" | "entering" | "revealing";
  onSkip: () => void;
}) {
  useEffect(() => {
    if (!target || phase === "idle") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onSkip();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [target, phase, onSkip]);

  if (!target || phase === "idle") return null;

  return (
    <div
      className={`theme-loader theme-loader-${target}`}
      data-phase={phase}
      role="status"
      aria-live="polite"
      onClick={onSkip}
    >
      {target === "ironman" && (
        <div className="loader-plate">
          <svg
            className="loader-schematic-svg"
            viewBox="0 0 140 140"
            aria-hidden="true"
          >
            <circle
              cx="70"
              cy="70"
              r="58"
              fill="none"
              stroke="#f0c25b55"
              strokeWidth="1"
            />
            <circle
              cx="70"
              cy="70"
              r="44"
              fill="none"
              stroke="#f0c25b"
              strokeWidth="1.5"
              strokeDasharray="18 8"
              className="loader-lock-ring"
            />
            <polygon
              points="70,46 92,84 48,84"
              fill="none"
              stroke="#7ce8ff"
              strokeWidth="1.75"
            />
            <circle cx="70" cy="70" r="6" fill="#7ce8ff" />
          </svg>
          <p className="loader-kicker">EDITION 03 / STARK MK-85</p>
          <p className="loader-title">Precision Blueprint</p>
          <div className="loader-bar" aria-hidden="true">
            <div className="loader-bar-fill" />
          </div>
        </div>
      )}

      {target === "barcelona" && (
        <div className="loader-plate loader-plate-barca">
          <svg
            className="loader-crest-svg"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <path
              d="M22 16 H78 V52 C78 76 50 90 50 90 C50 90 22 76 22 52 Z"
              fill="#0a1122"
              stroke="#edc132"
              strokeWidth="2"
            />
            <path d="M24 18 H50 V48 H24 Z" fill="#143b7d" />
            <path d="M50 18 H76 V48 H50 Z" fill="#8c113b" />
            <line
              x1="23"
              y1="48"
              x2="77"
              y2="48"
              stroke="#edc132"
              strokeWidth="2"
            />
            <circle
              cx="50"
              cy="67"
              r="8"
              fill="none"
              stroke="#edc132"
              strokeWidth="1.5"
            />
          </svg>
          <p className="loader-kicker">EDITION 04 / FC BARCELONA 1899</p>
          <p className="loader-title">
            <em>Més que un club.</em>
          </p>
          <div className="loader-bar" aria-hidden="true">
            <div className="loader-bar-fill" />
          </div>
        </div>
      )}

      {(target === "default" || target === "light") && (
        <div className="loader-plate">
          <p className="loader-kicker">
            {target === "light"
              ? "EDITION 02 / ARCHIVAL PAPER"
              : "EDITION 01 / EDITORIAL DARK"}
          </p>
          <p className="loader-title">
            {target === "light" ? (
              <>
                Archival <em>Light.</em>
              </>
            ) : (
              <>
                Editorial <em>Dark.</em>
              </>
            )}
          </p>
          <div className="loader-bar" aria-hidden="true">
            <div className="loader-bar-fill" />
          </div>
        </div>
      )}
    </div>
  );
}
