"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import type { ToolCategorySlug } from "@/features/tools/types";
import {
  searchToolIndex,
  type ToolSearchIndexEntry,
} from "@/features/tools/registry";
import { ToolIcon } from "@/features/tools/components/ToolIcon";
import { trackToolEvent } from "@/features/tools/utils/analytics";

const QUICK_PROMPTS = [
  "make json pretty",
  "decode jwt",
  "calculate emi",
  "compress image",
  "mongodb query",
  "qr code",
];

export function ToolSearch({
  index,
  categoryFilter = "all",
  placeholder = "Search 86 tools by name or task — e.g. 'make json readable', 'emi', 'compress image'...",
  showQuickPrompts = true,
  onQueryChange,
}: {
  index: ToolSearchIndexEntry[];
  categoryFilter?: ToolCategorySlug | "all";
  placeholder?: string;
  showQuickPrompts?: boolean;
  onQueryChange?: (q: string) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => searchToolIndex(index, query, categoryFilter).slice(0, 9),
    [index, query, categoryFilter]
  );

  // Cmd/Ctrl+K or `/` shortcut to focus search cleanly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        document.activeElement?.tagName !== "SELECT"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Debounced privacy-safe search analytics (only result count, never raw sensitive strings)
  useEffect(() => {
    if (query.trim().length < 2) return;
    const t = setTimeout(() => {
      trackToolEvent("tool_search", {
        tool_category: categoryFilter,
        result_count: results.length,
      });
    }, 900);
    return () => clearTimeout(t);
  }, [query, categoryFilter, results.length]);

  const updateQuery = (next: string) => {
    setQuery(next);
    setActiveIdx(0);
    setOpen(true);
    onQueryChange?.(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && results[activeIdx]) {
      e.preventDefault();
      setOpen(false);
      router.push(`/tools/${results[activeIdx].slug}`);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Search
          className="w-5 h-5 text-copper absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={open && query.trim().length > 0}
          aria-controls="tools-search-results"
          aria-autocomplete="list"
          aria-label="Search online tools"
          value={query}
          onChange={(e) => updateQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full pl-12 pr-24 py-4 rounded-2xl border border-border-dark bg-surface text-sm sm:text-base text-ink-light placeholder:text-ink-light-muted/65 focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20 transition-all shadow-xl shadow-black/25"
        />
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {query ? (
            <button
              type="button"
              onClick={() => updateQuery("")}
              aria-label="Clear search"
              className="p-1.5 rounded-lg text-ink-light-muted hover:text-ink-light hover:bg-charcoal transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-border-dark bg-charcoal font-mono text-[11px] text-ink-light-muted">
              Ctrl K
            </kbd>
          )}
        </div>
      </div>

      {/* Live Dropdown Suggestions */}
      {open && query.trim().length > 0 ? (
        <div
          id="tools-search-results"
          role="listbox"
          className="absolute left-0 right-0 mt-2.5 z-40 rounded-2xl border border-border-dark bg-surface shadow-2xl shadow-black/60 overflow-hidden"
        >
          {results.length > 0 ? (
            <ul className="divide-y divide-border-dark/70 max-h-[420px] overflow-y-auto">
              {results.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <li key={item.slug} role="option" aria-selected={active}>
                    <Link
                      href={`/tools/${item.slug}`}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={`flex items-center justify-between gap-4 px-4 py-3.5 transition-colors ${
                        active ? "bg-surface-elevated" : "hover:bg-charcoal/80"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-9 h-9 rounded-xl border border-border-dark bg-charcoal text-copper flex items-center justify-center shrink-0">
                          <ToolIcon name={item.icon} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display font-medium text-sm text-ink-light truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-ink-light-muted truncate">
                            {item.shortDescription}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-charcoal border border-border-dark font-mono text-[10px] uppercase tracking-wider text-ink-light-muted">
                          {item.categoryName}
                        </span>
                        <ArrowRight className="w-4 h-4 text-copper" />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="p-6 text-center space-y-2">
              <p className="font-display text-sm font-medium text-ink-light">
                No tools matched &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-ink-light-muted">
                Try broader terms like <span className="text-copper-light">json</span>,{" "}
                <span className="text-copper-light">image</span>,{" "}
                <span className="text-copper-light">emi</span>,{" "}
                <span className="text-copper-light">regex</span>, or{" "}
                <span className="text-copper-light">mongodb</span>.
              </p>
            </div>
          )}
        </div>
      ) : null}

      {/* Natural-Language Quick Search Prompts */}
      {showQuickPrompts ? (
        <div className="flex flex-wrap items-center gap-2 mt-3.5 text-xs">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">
            Try:
          </span>
          {QUICK_PROMPTS.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => updateQuery(sample)}
              className="px-3 py-1 rounded-full border border-border-dark bg-charcoal/90 font-mono text-[11px] text-ink-light-muted hover:text-copper-light hover:border-copper/60 transition-colors cursor-pointer"
            >
              {sample}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
