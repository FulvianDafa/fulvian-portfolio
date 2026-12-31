"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { portfolioAudio } from "@/lib/portfolio/theme-audio";
import {
  THEME_STORAGE_KEY,
  isPortfolioThemeId,
  portfolioThemes,
  type PortfolioTheme,
  type PortfolioThemeId,
} from "@/lib/portfolio/themes";
import { preloadEdition } from "@/editions/loaders";
import { AnthemPlayer } from "./anthem-player";
import { ThemeTransitionOverlay } from "./theme-transition";

const THEME_CHANGE_EVENT = "fulvian-theme-change";

type ThemeContextValue = {
  theme: PortfolioThemeId;
  activeTheme: PortfolioTheme;
  themes: readonly PortfolioTheme[];
  setTheme: (next: PortfolioThemeId) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyDocumentTheme(themeId: PortfolioThemeId) {
  const found =
    portfolioThemes.find((item) => item.id === themeId) ?? portfolioThemes[0];
  const root = document.documentElement;
  root.dataset.theme = found.id;
  root.style.colorScheme = found.colorScheme;
}

function readClientTheme(): PortfolioThemeId {
  if (typeof document === "undefined") return "default";
  const fromDom = document.documentElement.dataset.theme;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isPortfolioThemeId(saved)) return saved;
  } catch {
    // Ignore storage restrictions.
  }
  return isPortfolioThemeId(fromDom) ? fromDom : "default";
}

function getServerTheme(): PortfolioThemeId {
  return "default";
}

function subscribeTheme(onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === THEME_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readClientTheme,
    getServerTheme,
  );
  const [transitionTarget, setTransitionTarget] =
    useState<PortfolioThemeId | null>(null);
  const [transitionPhase, setTransitionPhase] = useState<
    "idle" | "entering" | "revealing"
  >("idle");
  const swapTimer = useRef<number>(0);
  const endTimer = useRef<number>(0);

  const clearTimers = useCallback(() => {
    if (swapTimer.current) {
      window.clearTimeout(swapTimer.current);
      swapTimer.current = 0;
    }
    if (endTimer.current) {
      window.clearTimeout(endTimer.current);
      endTimer.current = 0;
    }
  }, []);

  useEffect(() => {
    applyDocumentTheme(theme);
    if (theme !== "barcelona") {
      portfolioAudio.stopBarcaAnthem();
    }
  }, [theme]);

  useEffect(() => clearTimers, [clearTimers]);

  const commitTheme = useCallback((next: PortfolioThemeId) => {
    applyDocumentTheme(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage quota or privacy-mode restrictions.
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const skipTransition = useCallback(() => {
    if (!transitionTarget) return;
    clearTimers();
    commitTheme(transitionTarget);
    setTransitionPhase("idle");
    setTransitionTarget(null);
  }, [clearTimers, commitTheme, transitionTarget]);

  const setTheme = useCallback(
    (next: PortfolioThemeId) => {
      if (next === theme && transitionPhase === "idle") return;
      clearTimers();

      // The Barcelona anthem only starts from its own play button.
      portfolioAudio.stopBarcaAnthem();
      portfolioAudio.playTransitionSfx(next);
      preloadEdition(next);

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      setTransitionTarget(next);
      setTransitionPhase("entering");

      const swapDelay = reduced ? 160 : 680;
      const finishDelay = reduced ? 420 : 1520;

      swapTimer.current = window.setTimeout(() => {
        commitTheme(next);
        setTransitionPhase("revealing");
      }, swapDelay);

      endTimer.current = window.setTimeout(() => {
        setTransitionPhase("idle");
        setTransitionTarget(null);
      }, finishDelay);
    },
    [clearTimers, commitTheme, theme, transitionPhase],
  );

  const activeTheme = useMemo(
    () =>
      portfolioThemes.find((item) => item.id === theme) ?? portfolioThemes[0],
    [theme],
  );

  const value = useMemo(
    () => ({
      theme,
      activeTheme,
      themes: portfolioThemes,
      setTheme,
    }),
    [theme, activeTheme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <AnthemPlayer />
      <ThemeTransitionOverlay
        target={transitionTarget}
        phase={transitionPhase}
        onSkip={skipTransition}
      />
    </ThemeContext.Provider>
  );
}

export function usePortfolioTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("usePortfolioTheme must be used within a ThemeProvider.");
  }
  return context;
}
