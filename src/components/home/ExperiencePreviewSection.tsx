"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import type { ExperienceDTO } from "@/lib/defaults";
import { formatExperienceDuration } from "@/lib/utils";
import { ARCH_EASE, Magnetic, MaskedLine } from "@/components/motion/MotionPrimitives";

export function ExperiencePreviewSection({
  experiences,
}: {
  experiences: ExperienceDTO[];
}) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 80%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="bg-obsidian text-ink-light border-b border-border-dark surface-grain">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper">
              <span>04</span>
              <span className="w-8 h-[1px] bg-copper/50" />
              <span>Career Journey</span>
            </div>

            <MaskedLine>
              <h2 className="font-display text-3xl sm:text-4xl xl:text-[2.75rem] font-semibold tracking-[-0.035em] leading-[1.08] text-ink-light">
                From core R&amp;D to{" "}
                <span className="font-editorial italic font-normal text-copper-light">
                  Co-Founder.
                </span>
              </h2>
            </MaskedLine>

            <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
              A progression across telecom data systems, high-traffic insurance &amp; market
              platforms, full-stack web engineering, and leading product technology at CoderLala
              Technologies.
            </p>

            <div className="pt-2">
              <Magnetic strength={0.18}>
                <Link
                  href="/experience"
                  className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-border-dark bg-surface text-xs font-mono uppercase tracking-[0.14em] text-copper-light hover:border-copper hover:bg-copper hover:text-obsidian transition-all duration-300"
                >
                  <span>Full Career Timeline</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Right Continuous Scroll-Driven Open Timeline (No Heavy Stacked Boxes) */}
          <div ref={timelineRef} className="lg:col-span-8 relative pl-7 sm:pl-12 space-y-2">
            <div
              aria-hidden="true"
              className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[1.5px] bg-border-dark"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: spineScale, transformOrigin: "top" }}
              className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[1.5px] bg-gradient-to-b from-copper via-copper-light to-teal-tech"
            />

            <div className="divide-y divide-border-dark">
              {experiences.map((exp, idx) => {
                const duration = formatExperienceDuration(exp);
                return (
                  <motion.article
                    key={exp.id}
                    initial={{ y: 20 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.55, delay: idx * 0.05, ease: ARCH_EASE }}
                    className="group relative py-8 first:pt-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[27px] sm:-left-[43px] top-9 first:top-1.5 w-3 h-3 rounded-full border-2 transition-transform duration-300 group-hover:scale-125 ${
                        exp.isCurrent
                          ? "bg-copper border-obsidian ring-4 ring-copper/20"
                          : "bg-obsidian border-copper/75"
                      }`}
                    />

                    <div className="space-y-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink-light group-hover:text-copper-light transition-colors">
                              {exp.company}
                            </h3>
                            {exp.companyWebsite ? (
                              <a
                                href={exp.companyWebsite}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${exp.company}`}
                                className="text-ink-light-muted hover:text-copper transition-colors"
                              >
                                <ArrowUpRight className="w-4 h-4" />
                              </a>
                            ) : null}
                          </div>
                          <p className="text-sm sm:text-base font-medium text-copper-light/90">
                            {exp.position}
                          </p>
                        </div>

                        <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-ink-light-muted">
                          {duration ? <span className="text-ink-light">{duration}</span> : null}
                          {exp.location ? (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-teal-tech" />
                              {exp.location}
                            </span>
                          ) : null}
                        </div>
                      </div>

                      {exp.description ? (
                        <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
                          {exp.description}
                        </p>
                      ) : null}

                      {exp.achievements.length > 0 ? (
                        <ul className="space-y-1.5 text-sm text-ink-light/85">
                          {exp.achievements.slice(0, 2).map((ach) => (
                            <li key={ach} className="flex items-start gap-2.5">
                              <span className="text-copper mt-1 text-[10px]">◆</span>
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {exp.technologies.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {exp.technologies.slice(0, 8).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-full border border-border-dark bg-surface font-mono text-[11px] text-ink-light-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
