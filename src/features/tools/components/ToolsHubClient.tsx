"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ToolCategorySlug } from "@/features/tools/types";
import {
  searchToolIndex,
  type ToolSearchIndexEntry,
} from "@/features/tools/registry";
import { ToolSearch } from "@/features/tools/components/ToolSearch";
import { ToolCard } from "@/features/tools/components/ToolCard";
import { cn } from "@/lib/utils";

export function ToolsHubSearchBar({
  searchIndex,
  quickPopular,
}: {
  searchIndex: ToolSearchIndexEntry[];
  quickPopular: { slug: string; title: string }[];
}) {
  return (
    <div className="space-y-5 max-w-3xl">
      <ToolSearch index={searchIndex} />

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-light-muted mr-1">
          Popular:
        </span>
        {quickPopular.map((item) => (
          <Link
            key={item.slug}
            href={`/tools/${item.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border-dark bg-surface text-xs font-medium text-ink-light hover:border-copper hover:text-copper-light transition-colors"
          >
            <span>{item.title}</span>
            <ArrowUpRight className="w-3 h-3 text-copper" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function InteractiveCatalogPreview({
  searchIndex,
  categories,
}: {
  searchIndex: ToolSearchIndexEntry[];
  categories: { slug: ToolCategorySlug; shortName: string; count: number }[];
}) {
  const [selectedCat, setSelectedCat] = useState<ToolCategorySlug | "all">("all");
  const visible =
    selectedCat === "all"
      ? searchIndex.filter((t) => t.popular).slice(0, 12)
      : searchToolIndex(searchIndex, "", selectedCat).slice(0, 12);

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter popular tools by category"
        className="flex flex-wrap gap-2 pb-4 border-b border-border-dark"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCat === "all"}
          onClick={() => setSelectedCat("all")}
          className={cn(
            "px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors cursor-pointer",
            selectedCat === "all"
              ? "bg-copper text-obsidian font-semibold"
              : "border border-border-dark bg-surface text-ink-light-muted hover:text-ink-light hover:border-copper/60"
          )}
        >
          Popular ({searchIndex.filter((t) => t.popular).length})
        </button>
        {categories.map((cat) => {
          const active = selectedCat === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCat(cat.slug)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors cursor-pointer",
                active
                  ? "bg-copper text-obsidian font-semibold"
                  : "border border-border-dark bg-surface text-ink-light-muted hover:text-ink-light hover:border-copper/60"
              )}
            >
              {cat.shortName} ({cat.count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((item) => (
          <ToolCard
            key={item.slug}
            tool={{
              slug: item.slug,
              title: item.title,
              shortTitle: item.shortTitle,
              shortDescription: item.shortDescription,
              category: item.category,
              icon: item.icon,
              processingMode: item.processingMode,
              popular: item.popular,
              isNew: item.isNew,
            }}
            categoryName={item.categoryName}
          />
        ))}
      </div>

      {selectedCat !== "all" ? (
        <div className="pt-2">
          <Link
            href={`/tools/${selectedCat}`}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-copper-light hover:text-ink-light transition-colors"
          >
            <span>Open Full {categories.find((c) => c.slug === selectedCat)?.shortName} Directory →</span>
          </Link>
        </div>
      ) : null}
    </div>
  );
}
