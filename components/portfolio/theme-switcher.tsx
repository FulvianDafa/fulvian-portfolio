"use client";

import { useState } from "react";
import { Check, Palette } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { PortfolioTheme } from "@/lib/portfolio/themes";
import { usePortfolioTheme } from "./theme-provider";

function ThemeSwatch({ swatches }: { swatches: PortfolioTheme["swatches"] }) {
  const [first, second, third] = swatches;
  const background = third
    ? `conic-gradient(from 210deg, ${first} 0deg 130deg, ${second} 130deg 255deg, ${third} 255deg 360deg)`
    : `linear-gradient(135deg, ${first} 0% 50%, ${second} 50% 100%)`;

  return (
    <span
      className="theme-swatch"
      style={{ background }}
      aria-hidden="true"
    />
  );
}

export function ThemeSwitcher() {
  const { theme, activeTheme, themes, setTheme } = usePortfolioTheme();
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="theme-trigger"
        >
          <span className="sr-only">Change theme</span>
          <ThemeSwatch swatches={activeTheme.swatches} />
          <span className="theme-trigger-label">{activeTheme.shortLabel}</span>
          <Palette size={14} className="theme-trigger-icon" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={10} className="theme-popover">
        <div className="theme-popover-head">
          <span className="eyebrow">APPEARANCE / THEME</span>
          <span className="eyebrow theme-popover-badge">{activeTheme.badge}</span>
        </div>
        <div
          className="theme-option-list"
          role="radiogroup"
          aria-label="Portfolio color theme"
        >
          {themes.map((option) => {
            const selected = option.id === theme;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`theme-option${selected ? " selected" : ""}`}
                onClick={() => {
                  setTheme(option.id);
                  setOpen(false);
                }}
              >
                <ThemeSwatch swatches={option.swatches} />
                <span className="theme-option-copy">
                  <span className="theme-option-title">
                    <strong>{option.name}</strong>
                    <small>{option.badge}</small>
                  </span>
                  <span className="theme-option-desc">{option.description}</span>
                </span>
                <span className="theme-option-check" aria-hidden="true">
                  {selected && <Check size={15} />}
                </span>
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** Every theme side by side: in the footer and in the mobile menu. */
export function ThemePicker() {
  const { theme, themes, setTheme } = usePortfolioTheme();

  return (
    <div className="theme-picker">
      <p>Theme</p>
      <div
        className="theme-picker-options"
        role="radiogroup"
        aria-label="Portfolio color theme"
      >
        {themes.map((option) => {
          const selected = option.id === theme;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`theme-chip${selected ? " selected" : ""}`}
              onClick={() => setTheme(option.id)}
            >
              <ThemeSwatch swatches={option.swatches} />
              <span>{option.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
