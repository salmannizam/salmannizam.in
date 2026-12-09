"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={cn(
        "group relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-border-dark bg-surface text-ink-light hover:border-copper hover:text-copper transition-all duration-300 cursor-pointer theme-shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper",
        className
      )}
    >
      <span className="sr-only">{isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
      {isDark ? (
        <Sun className="w-4 h-4 text-copper-light transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon className="w-4 h-4 text-ink-light group-hover:text-copper transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </button>
  );
}
