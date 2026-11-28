"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, CheckCircle2, MapPin, Sparkles } from "lucide-react";
import type { ExperienceDTO } from "@/lib/defaults";
import { formatExperienceDuration } from "@/lib/utils";
import { ARCH_EASE } from "@/components/motion/MotionPrimitives";

export function ExperienceTimeline({ experiences }: { experiences: ExperienceDTO[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 85%"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative pl-6 sm:pl-14">
      <div
        aria-hidden="true"
        className="absolute left-[7px] sm:left-[15px] top-4 bottom-4 w-[1.5px] bg-border-dark"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: spineScaleY, transformOrigin: "top" }}
        className="absolute left-[7px] sm:left-[15px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-copper via-copper-light to-teal-tech"
      />

      <div className="divide-y divide-border-dark">
        {experiences.map((exp, idx) => {
          const duration = formatExperienceDuration(exp);
          return (
            <motion.article
              key={exp.id}
              initial={{ opacity: 1, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: idx * 0.05, ease: ARCH_EASE }}
              className="group relative py-12 first:pt-2 last:pb-2"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[24px] sm:-left-[48px] top-14 first:top-4 w-4 h-4 rounded-full border-2 transition-transform duration-300 group-hover:scale-125 ${
                  exp.isCurrent
                    ? "bg-copper border-charcoal ring-4 ring-copper/25"
                    : "bg-charcoal border-copper/75"
                }`}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Identity & Timeline Column */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="font-editorial italic text-3xl text-copper/80">
                      0{idx + 1}
                    </span>
                    {duration ? (
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-light font-medium">
                        {duration}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-3.5">
                    {exp.companyLogo ? (
                      <div className="relative w-11 h-11 rounded-lg border border-border-dark overflow-hidden bg-surface shrink-0">
                        <Image
                          src={exp.companyLogo}
                          alt={`${exp.company} logo`}
                          fill
                          sizes="44px"
                          className="object-contain p-1.5"
                        />
                      </div>
                    ) : null}
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink-light">
                      {exp.company}
                    </h2>
                  </div>

                  <p className="text-base font-medium text-copper-light">{exp.position}</p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-ink-light-muted pt-1">
                    {exp.location ? (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-teal-tech" />
                        {exp.location}
                      </span>
                    ) : null}
                    {exp.companyWebsite ? (
                      <a
                        href={exp.companyWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-copper-light hover:text-ink-light transition-colors"
                      >
                        <span>{exp.companyWebsite.replace(/^https?:\/\//, "")}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Right Editorial Details Column */}
                <div className="lg:col-span-8 space-y-6">
                  {exp.description ? (
                    <p className="text-base sm:text-lg text-ink-light/90 leading-[1.78]">
                      {exp.description}
                    </p>
                  ) : null}

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
                    {exp.responsibilities.length > 0 ? (
                      <div className="md:col-span-7 space-y-3">
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-light-muted">
                          Key Responsibilities
                        </h3>
                        <ul className="space-y-2.5">
                          {exp.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-ink-light/88 leading-relaxed"
                            >
                              <CheckCircle2 className="w-4 h-4 text-copper shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {exp.achievements.length > 0 ? (
                      <div className="md:col-span-5 space-y-3">
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-light-muted">
                          Verified Impact
                        </h3>
                        <div className="space-y-3">
                          {exp.achievements.map((ach) => (
                            <div
                              key={ach}
                              className="p-4 rounded-xl border border-border-dark bg-surface flex items-start gap-2.5 text-sm text-ink-light/95 leading-relaxed"
                            >
                              <Sparkles className="w-4 h-4 text-copper shrink-0 mt-0.5" />
                              <span>{ach}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {exp.technologies.length > 0 ? (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full border border-border-dark bg-surface font-mono text-xs text-ink-light/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
