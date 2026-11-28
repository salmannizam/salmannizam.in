"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Plus } from "lucide-react";
import { CAPABILITY_PILLARS } from "@/lib/defaults";
import { ARCH_EASE, MaskedLine } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

/** Full-width interactive editorial accordion — Unified Layered Dark */
export function CapabilitiesSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="bg-charcoal text-ink-light border-b border-border-dark">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-6 border-b border-border-dark">
          <div className="space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper">
              <span>03</span>
              <span className="w-10 h-[1px] bg-copper/45" />
              <span>What I Build</span>
            </div>
            <MaskedLine>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-ink-light max-w-3xl">
                Engineering across{" "}
                <span className="font-editorial italic font-normal text-copper-light">
                  four architectural disciplines.
                </span>
              </h2>
            </MaskedLine>
          </div>

          <p className="text-sm text-ink-light-muted max-w-sm leading-relaxed">
            Expand any discipline below to explore the backend systems, product builds, and cloud
            practices I lead.
          </p>
        </div>

        {/* Full-Width Editorial Accordion Rows */}
        <div className="divide-y divide-border-dark border-b border-border-dark">
          {CAPABILITY_PILLARS.map((pillar, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={pillar.index} className="group">
                <button
                  type="button"
                  onClick={() => setOpenIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full py-7 sm:py-9 text-left grid grid-cols-12 gap-4 items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-copper"
                >
                  <span
                    className={cn(
                      "col-span-2 sm:col-span-1 font-editorial italic text-3xl sm:text-4xl transition-colors",
                      isOpen
                        ? "text-copper-light"
                        : "text-ink-light-muted/50 group-hover:text-copper-light"
                    )}
                  >
                    {pillar.index}
                  </span>

                  <div className="col-span-8 sm:col-span-9">
                    <h3
                      className={cn(
                        "font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] transition-colors",
                        isOpen
                          ? "text-ink-light"
                          : "text-ink-light/75 group-hover:text-ink-light"
                      )}
                    >
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="col-span-2 flex justify-end">
                    <span
                      className={cn(
                        "w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all duration-300",
                        isOpen
                          ? "bg-copper border-copper text-obsidian rotate-45"
                          : "border-border-dark bg-surface text-ink-light group-hover:border-copper/70"
                      )}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: ARCH_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                        <div className="lg:col-span-5 lg:col-start-2 space-y-5">
                          <p className="text-base sm:text-lg text-ink-light-muted leading-relaxed">
                            {pillar.summary}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {pillar.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 rounded-full border border-border-dark bg-surface font-mono text-[11px] text-ink-light/90"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="lg:col-span-6 space-y-3">
                          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
                            Core Engineering Scope
                          </p>
                          <ul className="space-y-2.5">
                            {pillar.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 text-sm sm:text-base text-ink-light/90 leading-relaxed"
                              >
                                <CheckCircle2 className="w-4 h-4 text-copper shrink-0 mt-1" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
