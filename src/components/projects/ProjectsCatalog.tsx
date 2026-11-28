"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Github, Globe, Star } from "lucide-react";
import type { ProjectDTO } from "@/lib/defaults";
import { InteractiveProjectStage } from "@/components/projects/InteractiveProjectStage";
import { ARCH_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

export function ProjectsCatalog({ projects }: { projects: ProjectDTO[] }) {
  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      if (p.category) set.add(p.category);
    }
    return ["All", ...Array.from(set)];
  }, [projects]);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="space-y-16">
      {/* Filter Pill Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border-dark">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors cursor-pointer",
                  active
                    ? "text-obsidian font-semibold"
                    : "text-ink-light-muted border border-border-dark bg-surface hover:border-copper/60 hover:text-ink-light"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-copper"
                  />
                ) : null}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-ink-light-muted">
          {filtered.length} {filtered.length === 1 ? "Project" : "Projects"}
        </span>
      </div>

      {/* Editorial Full-Width Alternating Case Showcases */}
      <div className="space-y-20">
        {filtered.map((project, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 1, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: ARCH_EASE }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-20 border-b border-border-dark last:border-b-0 last:pb-0"
            >
              <div className={isEven ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}>
                <Link href={`/projects/${project.slug}`} className="block rounded-xl">
                  <InteractiveProjectStage project={project} index={idx} />
                </Link>
              </div>

              <div
                className={
                  isEven
                    ? "lg:col-span-5 lg:order-1 space-y-5"
                    : "lg:col-span-5 space-y-5"
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
                    0{idx + 1} · {project.category}
                  </span>
                  {project.featured ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-copper/35 bg-copper/15 text-copper-light font-mono text-[10px] uppercase tracking-wider">
                      <Star className="w-3 h-3 fill-current" />
                      Featured
                    </span>
                  ) : null}
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink-light group-hover:text-copper-light transition-colors leading-[1.15]">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h2>

                <p className="text-sm sm:text-base text-ink-light-muted leading-[1.78]">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full border border-border-dark bg-surface font-mono text-[11px] text-ink-light/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-border-dark">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-copper-light hover:text-ink-light transition-colors"
                  >
                    <span>Case Breakdown</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink-light-muted hover:text-copper-light transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : null}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink-light-muted hover:text-copper-light transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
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
