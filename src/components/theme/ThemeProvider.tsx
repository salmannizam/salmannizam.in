"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type SiteTheme = "light" | "dark";

const STORAGE_KEY = "sn-theme";

interface ThemeContextValue {
  theme: SiteTheme;
  mounted: boolean;
  setTheme: (next: SiteTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  mounted: false,
  setTheme: () => {},
  toggleTheme: () => {},
});

function applyDomTheme(next: SiteTheme, instant = false) {
  const root = document.documentElement;
  if (instant) {
    root.classList.add("theme-switching");
  }
  root.dataset.theme = next;
  root.classList.toggle("dark", next === "dark");

  // Keep browser mobile chrome theme-color aligned with active palette
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "dark" ? "#07080B" : "#FAFCFF");
  }

  if (instant) {
    // Force single synchronous repaint before restoring hover transitions
    void window.getComputedStyle(root).color;
    requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<SiteTheme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const initial: SiteTheme = saved === "dark" ? "dark" : "light";
      setThemeState(initial);
      applyDomTheme(initial);
    } catch {
      applyDomTheme("light");
    } finally {
      setMounted(true);
    }
  }, []);

  const setTheme = useCallback((next: SiteTheme) => {
    setThemeState(next);
    applyDomTheme(next, true);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Non-fatal in private browsing contexts
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: SiteTheme = prev === "light" ? "dark" : "light";
      applyDomTheme(next, true);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Non-fatal
      }
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, mounted, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
