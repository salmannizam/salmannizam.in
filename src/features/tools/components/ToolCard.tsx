"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Server } from "lucide-react";
import type { ToolDefinition } from "@/features/tools/types";
import { ToolIcon } from "@/features/tools/components/ToolIcon";
import { RichInlineText } from "@/features/tools/components/RichInlineText";
import { trackToolEvent } from "@/features/tools/utils/analytics";

export function ToolCard({
  tool,
  categoryName,
  trackRelatedFrom,
}: {
  tool: Pick<
    ToolDefinition,
    "slug" | "title" | "shortTitle" | "shortDescription" | "category" | "icon" | "processingMode" | "popular" | "isNew"
  >;
  categoryName?: string;
  trackRelatedFrom?: string;
}) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      onClick={() => {
        if (trackRelatedFrom) {
          trackToolEvent("related_tool_click", {
            tool_slug: trackRelatedFrom,
            target_slug: tool.slug,
            tool_category: tool.category,
          });
        }
      }}
      className="group relative flex flex-col justify-between gap-4 rounded-2xl border border-border-dark bg-surface p-5 sm:p-6 theme-shadow-sm hover:border-copper/60 hover:-translate-y-0.5 hover:theme-shadow-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-copper"
    >
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-border-dark bg-charcoal text-copper group-hover:border-copper/50 group-hover:bg-copper/12 transition-colors shrink-0">
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </span>

          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {tool.isNew ? (
              <span className="px-2 py-0.5 rounded-full bg-teal-tech/15 border border-teal-tech/35 font-mono text-[10px] uppercase tracking-wider text-teal-tech">
                New
              </span>
            ) : null}
            {categoryName ? (
              <span className="px-2.5 py-0.5 rounded-full bg-charcoal border border-border-dark font-mono text-[10px] uppercase tracking-wider text-ink-light-muted">
                {categoryName}
              </span>
            ) : null}
          </div>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display text-base sm:text-[17px] font-semibold tracking-tight text-ink-light group-hover:text-copper-light transition-colors leading-snug">
            {tool.shortTitle || tool.title}
          </h3>
          <p className="text-xs sm:text-[13.5px] text-ink-light-muted leading-relaxed line-clamp-2">
            <RichInlineText text={tool.shortDescription} />
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-border-dark/80 flex items-center justify-between text-[11px] font-mono text-ink-light-muted">
        <span className="inline-flex items-center gap-1.5">
          {tool.processingMode === "browser" ? (
            <>
              <ShieldCheck className="w-3.5 h-3.5 text-teal-tech" />
              <span>Browser-Local</span>
            </>
          ) : (
            <>
              <Server className="w-3.5 h-3.5 text-copper" />
              <span>Hardened Probe</span>
            </>
          )}
        </span>
        <span className="inline-flex items-center gap-1 text-copper-light group-hover:translate-x-0.5 transition-transform">
          <span>Open</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
