"use client";

import { Suspense, lazy, type ReactNode } from "react";
import { usePortfolioTheme } from "@/components/portfolio/theme-provider";
import { editionLoaders } from "./loaders";

const IronManEdition = lazy(editionLoaders.ironman);
const BarcelonaEdition = lazy(editionLoaders.barcelona);

/** Renders the professional page, or swaps in a separate edition. */
export function EditionSwitch({ children }: { children: ReactNode }) {
  const { theme } = usePortfolioTheme();
  if (theme === "ironman" || theme === "barcelona") {
    return (
      <Suspense fallback={<div className="edition-loading" />}>
        {theme === "ironman" ? <IronManEdition /> : <BarcelonaEdition />}
      </Suspense>
    );
  }
  return <div className="professional-edition">{children}</div>;
}
