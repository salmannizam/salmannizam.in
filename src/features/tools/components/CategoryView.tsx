"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, X } from "lucide-react";
import type { ToolCategoryDefinition, ToolDefinition } from "@/features/tools/types";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolIcon } from "@/features/tools/components/ToolIcon";
import { ToolCard } from "@/features/tools/components/ToolCard";
import { AdSlot } from "@/features/tools/components/AdSlot";

export function CategoryView({
  category,
  tools,
  relatedCategories,
}: {
  category: ToolCategoryDefinition;
  tools: ToolDefinition[];
  relatedCategories: { category: ToolCategoryDefinition; count: number }[];
}) {
  const [filter, setFilter] = useState("");

  const filteredTools = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return tools;
    return tools.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q)) ||
        t.synonyms.some((s) => s.toLowerCase().includes(q))
    );
  }, [tools, filter]);

  return (
    <main>
      {/* Category Header (#07080B Primary Obsidian) */}
      <section className="bg-obsidian text-ink-light border-b border-border-dark bg-arch-grid-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-12 sm:pb-20">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Tools", href: "/tools" },
              { name: category.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border-dark bg-surface font-mono text-xs uppercase tracking-[0.16em] text-copper">
                <ToolIcon name={category.icon} className="w-4 h-4" />
                <span>
                  {tools.length} Free {category.shortName} Utilities
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.04em] leading-[1.02] text-ink-light">
                {category.name}
              </h1>

              <p className="text-base sm:text-lg text-ink-light-muted leading-[1.78] max-w-3xl">
                {category.intro}
              </p>
            </div>

            <div className="lg:col-span-4 rounded-2xl border border-border-dark bg-surface p-5 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-tech">
                Common Workflows
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-ink-light/90">
                {category.useCases.map((uc) => (
                  <li key={uc} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-copper shrink-0 mt-0.5" />
                    <span>{uc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Tools Directory */}
      <section className="bg-charcoal text-ink-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-10">
          <h2 className="sr-only">All {category.name}</h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-dark">
            <div className="relative w-full sm:max-w-md">
              <Search className="w-4 h-4 text-copper absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder={`Filter ${category.name.toLowerCase()}...`}
                aria-label={`Filter ${category.name}`}
                className="w-full pl-11 pr-9 py-3 rounded-xl border border-border-dark bg-surface text-sm text-ink-light placeholder:text-ink-light-muted/65 focus:outline-none focus:border-copper"
              />
              {filter ? (
                <button
                  type="button"
                  onClick={() => setFilter("")}
                  aria-label="Clear filter"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-light-muted hover:text-ink-light cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
            </div>

            <span className="font-mono text-xs text-ink-light-muted">
              Showing {filteredTools.length} of {tools.length} tools
            </span>
          </div>

          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="p-10 rounded-2xl border border-border-dark bg-surface text-center space-y-2">
              <p className="font-display font-medium text-lg text-ink-light">
                No matching tools in {category.name}
              </p>
              <p className="text-sm text-ink-light-muted">
                Clear the filter or search across all 86 utilities on the{" "}
                <Link href="/tools" className="text-copper-light underline">
                  Tools Homepage
                </Link>
                .
              </p>
            </div>
          )}

          <AdSlot slotId={`category-${category.slug}`} format="horizontal" />
        </div>
      </section>

      {/* Related Categories (#07080B Primary Obsidian) */}
      <section className="bg-obsidian text-ink-light surface-grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-8 relative z-10">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-border-dark">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-light">
              Explore Related Categories
            </h2>
            <Link
              href="/tools"
              className="font-mono text-xs uppercase tracking-wider text-copper-light hover:text-ink-light transition-colors"
            >
              All 9 Categories →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedCategories.map(({ category: rel, count }) => (
              <Link
                key={rel.slug}
                href={`/tools/${rel.slug}`}
                className="group p-6 rounded-2xl border border-border-dark bg-surface hover:border-copper/60 transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl border border-border-dark bg-charcoal text-copper flex items-center justify-center">
                    <ToolIcon name={rel.icon} className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-xs text-ink-light-muted">{count} tools</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-ink-light group-hover:text-copper-light transition-colors">
                  {rel.name}
                </h3>
                <p className="text-sm text-ink-light-muted leading-relaxed">{rel.tagline}</p>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-copper-light pt-1">
                  <span>Browse</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
