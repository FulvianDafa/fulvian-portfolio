"use client";

import { Suspense, lazy, useEffect, useRef, type ReactNode } from "react";
import { usePortfolioTheme } from "@/components/portfolio/theme-provider";
import { editionLoaders } from "./loaders";

const IronManEdition = lazy(editionLoaders.ironman);
const BarcelonaEdition = lazy(editionLoaders.barcelona);

/** Renders the professional page, or swaps in a separate edition. */
export function EditionSwitch({ children }: { children: ReactNode }) {
  const { theme } = usePortfolioTheme();
  const page = theme === "ironman" || theme === "barcelona" ? theme : "professional";
  const shown = useRef<string | null>(null);

  // A different page starts at its top, not where the last one was scrolled to.
  useEffect(() => {
    const previous = shown.current;
    shown.current = page;
    if (previous && previous !== page) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [page]);

  if (theme === "ironman" || theme === "barcelona") {
    return (
      <Suspense fallback={<div className="edition-loading" />}>
        {theme === "ironman" ? <IronManEdition /> : <BarcelonaEdition />}
      </Suspense>
    );
  }
  return <div className="professional-edition">{children}</div>;
}
