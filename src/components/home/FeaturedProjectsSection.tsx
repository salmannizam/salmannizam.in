import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Globe } from "lucide-react";
import type { ProjectDTO } from "@/lib/defaults";
import { InteractiveProjectStage } from "@/components/projects/InteractiveProjectStage";

// Re-export visual panel for compatibility with other pages
export { InteractiveProjectStage as ProjectVisualPanel };

export function FeaturedProjectsSection({ projects }: { projects: ProjectDTO[] }) {
  const featured = projects.filter((p) => p.featured);
  const displayed = (featured.length >= 2 ? featured : projects).slice(0, 4);

  return (
    <section className="relative bg-obsidian text-ink-light border-b border-border-dark surface-grain overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-16 border-b border-border-dark">
          <div className="space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper">
              <span>02</span>
              <span className="w-10 h-[1px] bg-copper/50" />
              <span>Selected Engineering Work</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-ink-light">
              Systems built for{" "}
              <span className="font-editorial italic font-normal text-copper-light">
                real-world scale.
              </span>
            </h2>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-border-dark bg-surface text-xs font-mono uppercase tracking-[0.14em] text-ink-light hover:border-copper hover:text-copper-light transition-colors"
          >
            <span>All Projects ({projects.length})</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        {/* Alternating Cinematic Editorial Showcases */}
        <div className="space-y-20 md:space-y-28">
          {displayed.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article key={project.id} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-20 md:pb-24 border-b border-border-dark/80 last:border-b-0 last:pb-0">
                  {/* Interactive Stage Column */}
                  <div className={isEven ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block rounded-xl focus-visible:outline-2 focus-visible:outline-copper"
                    >
                      <InteractiveProjectStage project={project} index={idx} />
                    </Link>
                  </div>

                  {/* Editorial Narrative Column */}
                  <div
                    className={
                      isEven
                        ? "lg:col-span-5 lg:order-1 space-y-5 relative"
                        : "lg:col-span-5 space-y-5 relative"
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                        0{idx + 1} · {project.category}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-editorial italic text-5xl text-ink-light/[0.08] leading-none select-none"
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl xl:text-[2.15rem] font-semibold tracking-[-0.025em] leading-[1.15] text-ink-light group-hover:text-copper-light transition-colors">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>

                    <p className="text-sm sm:text-base text-ink-light-muted leading-[1.78]">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.technologies.slice(0, 7).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full border border-border-dark bg-surface font-mono text-[11px] text-ink-light/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-border-dark/80">
                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`Inspect ${project.title} architecture`}
                        className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-copper-light hover:text-ink-light transition-colors"
                      >
                        <span>Inspect Architecture</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                      </Link>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live website`}
                          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink-light-muted hover:text-copper-light transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : null}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink-light-muted hover:text-copper-light transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
