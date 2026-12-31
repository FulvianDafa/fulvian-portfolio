export type PortfolioThemeId = "default" | "light" | "ironman" | "barcelona";

export type PortfolioTheme = {
  id: PortfolioThemeId;
  name: string;
  shortLabel: string;
  badge: string;
  description: string;
  colorScheme: "dark" | "light";
  swatches: readonly [string, string, string?];
};

export const THEME_STORAGE_KEY = "fulvian-portfolio-theme";

export const portfolioThemes: readonly PortfolioTheme[] = [
  {
    id: "default",
    name: "Editorial Dark",
    shortLabel: "Dark",
    badge: "ED.01",
    description: "Charcoal ink & botanical lime",
    colorScheme: "dark",
    swatches: ["#101210", "#c7f36b"],
  },
  {
    id: "light",
    name: "Archival Light",
    shortLabel: "Light",
    badge: "ED.02",
    description: "Warm paper & deep moss ink",
    colorScheme: "light",
    swatches: ["#f6f4ed", "#275816"],
  },
  {
    id: "ironman",
    name: "Iron Man",
    shortLabel: "Iron Man",
    badge: "MK-85",
    description: "Obsidian alloy, crimson & titanium gold",
    colorScheme: "dark",
    swatches: ["#6e151b", "#f0c25b", "#7ce8ff"],
  },
  {
    id: "barcelona",
    name: "FC Barcelona",
    shortLabel: "Barça",
    badge: "1899",
    description: "Midnight Blaugrana & crest gold",
    colorScheme: "dark",
    swatches: ["#143b7d", "#8c113b", "#edc132"],
  },
] as const;

export function isPortfolioThemeId(value: unknown): value is PortfolioThemeId {
  return (
    value === "default" ||
    value === "light" ||
    value === "ironman" ||
    value === "barcelona"
  );
}
