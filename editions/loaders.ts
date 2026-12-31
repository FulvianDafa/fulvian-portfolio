import type { PortfolioThemeId } from "@/lib/portfolio/themes";

/** Each playful edition is its own app, downloaded only when it is chosen. */
export const editionLoaders = {
  ironman: () => import("./ironman/ironman-edition"),
  barcelona: () => import("./barcelona/barcelona-edition"),
};

export function preloadEdition(theme: PortfolioThemeId) {
  if (theme === "ironman" || theme === "barcelona") {
    void editionLoaders[theme]().catch(() => {
      // React.lazy retries and reports the failure when the edition renders.
    });
  }
}
