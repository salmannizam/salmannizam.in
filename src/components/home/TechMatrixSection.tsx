"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { ProfileDTO } from "@/lib/defaults";
import {
  ARCH_EASE,
  MaskedLine,
  VelocityMarquee,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

/**
 * Replaces the 26-card repetitive grid with:
 * 1. Dual opposing kinetic technology ribbons
 * 2. Clean interactive architectural discipline tabs revealing an editorial hairline ledger
 */
export function TechMatrixSection({ skills }: { skills: ProfileDTO["skills"] }) {
  const categories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const s of skills) {
      if (s.category && !seen.has(s.category)) {
        seen.add(s.category);
        list.push(s.category);
      }
    }
    return list;
  }, [skills]);

  const [selected, setSelected] = useState(categories[0] || "Backend & Architecture");

  const activeSkills = useMemo(
    () => skills.filter((s) => s.category === selected),
    [skills, selected]
  );

  const trackOne = useMemo(() => skills.slice(0, 13).map((s) => s.name), [skills]);
  const trackTwo = useMemo(() => skills.slice(13).map((s) => s.name), [skills]);

  return (
    <section className="bg-charcoal text-ink-light border-b border-border-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 md:pt-32 pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper">
              <span>05</span>
              <span className="w-10 h-[1px] bg-copper/50" />
              <span>Technical Architecture &amp; Stack</span>
            </div>
            <MaskedLine>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-ink-light">
                Production stack built for{" "}
                <span className="font-editorial italic font-normal text-copper-light">
                  speed &amp; longevity.
                </span>
              </h2>
            </MaskedLine>
          </div>

          <p className="text-sm text-ink-light-muted max-w-md leading-relaxed">
            Every layer chosen for strong TypeScript ergonomics, operational predictability, and
            clean deployment at scale.
          </p>
        </div>
      </div>

      {/* Dual-Track Kinetic Typography Marquee */}
      <div className="border-y border-border-dark bg-obsidian/70 py-5 space-y-3">
        <VelocityMarquee items={trackOne.length ? trackOne : ["Next.js", "NestJS", "TypeScript"]} />
        {trackTwo.length > 0 ? <VelocityMarquee items={trackTwo} reverse /> : null}
      </div>

      {/* Interactive Discipline Ledger (Clean Hairline Rows, Zero Box Spam) */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20 space-y-10">
        <div
          className="flex flex-wrap gap-2 border-b border-border-dark pb-6"
          role="tablist"
          aria-label="Inspect technology categories"
        >
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={cn(
                  "relative px-4 py-2.5 rounded-full text-xs font-mono tracking-wide transition-colors cursor-pointer",
                  active
                    ? "text-obsidian font-semibold"
                    : "text-ink-light-muted border border-border-dark bg-surface hover:text-ink-light hover:border-copper/50"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="stack-discipline-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-copper"
                  />
                ) : null}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: ARCH_EASE }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 divide-y divide-border-dark/80 border-b border-border-dark/80"
          >
            {activeSkills.map((skill, idx) => (
              <div
                key={`${skill.category}-${skill.name}`}
                className="group py-5 flex items-baseline justify-between gap-6 border-t border-border-dark/80 first:border-t-0 md:[&:nth-child(2)]:border-t-0"
              >
                <div className="flex items-baseline gap-3.5 min-w-0">
                  <span className="font-mono text-[11px] text-copper/80">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-medium text-ink-light group-hover:text-copper-light transition-colors truncate">
                    {skill.name}
                  </h3>
                </div>
                {skill.summary ? (
                  <p className="text-xs sm:text-sm text-ink-light-muted text-right leading-snug max-w-[260px]">
                    {skill.summary}
                  </p>
                ) : null}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
