"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { ToolFaqItem } from "@/features/tools/types";
import { RichInlineText } from "@/features/tools/components/RichInlineText";
import { cn } from "@/lib/utils";

export function ToolFaqAccordion({ items }: { items: ToolFaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <div className="divide-y divide-border-dark border-y border-border-dark">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer group focus-visible:outline-2 focus-visible:outline-copper"
            >
              <span className="font-display font-medium text-base sm:text-lg text-ink-light group-hover:text-copper-light transition-colors">
                <RichInlineText text={item.question} />
              </span>
              <span
                className={cn(
                  "w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200",
                  isOpen
                    ? "bg-copper border-copper text-obsidian rotate-45"
                    : "border-border-dark bg-surface text-ink-light group-hover:border-copper/60"
                )}
              >
                <Plus className="w-4 h-4" />
              </span>
            </button>
            {isOpen ? (
              <div className="pb-5 pr-8 text-sm sm:text-[15px] text-ink-light-muted leading-[1.78]">
                <RichInlineText text={item.answer} />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
