import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Globe,
  Layers,
} from "lucide-react";
import {
  getPublishedProjectBySlug,
  getPublishedProjects,
  getSiteProfile,
  getSiteSettings,
} from "@/lib/data";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildProjectSchema,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  CursorGlowContainer,
  ImageCurtainReveal,
  JsonLdScript,
  Magnetic,
  MaskedLine,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { InteractiveProjectStage } from "@/components/projects/InteractiveProjectStage";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [project, settings] = await Promise.all([
    getPublishedProjectBySlug(slug),
    getSiteSettings(),
  ]);
  if (!project) return { title: "Project Not Found" };

  return buildPageMetadata({
    title: project.seoTitle || project.title,
    description: project.seoDescription || project.description,
    path: `/projects/${project.slug}`,
    settings,
    ogImage: project.coverImage || settings.defaultOgImage,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects, profile, settings] = await Promise.all([
    getPublishedProjectBySlug(slug),
    getPublishedProjects(),
    getSiteProfile(),
    getSiteSettings(),
  ]);

  if (!project) notFound();

  const otherProjects = allProjects.filter((p) => p.slug !== project.slug).slice(0, 2);

  const projectSchema = buildProjectSchema(project, profile, settings);
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
      { name: project.title, path: `/projects/${project.slug}` },
    ],
    settings.canonicalUrl
  );

  return (
    <main>
      <JsonLdScript data={projectSchema} />
      <JsonLdScript data={breadcrumbSchema} />

      {/* Cinematic Case Study Hero (Primary #07080B) */}
      <section className="bg-obsidian text-ink-light surface-grain border-b border-border-dark">
        <CursorGlowContainer className="bg-arch-grid-dark">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 md:pt-16 md:pb-24">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Projects", href: "/projects" },
                { name: project.title },
              ]}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-copper">
                  Case Study · {project.category}
                </span>

                <MaskedLine immediate>
                  <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06]">
                    {project.title}
                  </h1>
                </MaskedLine>

                {project.tagline ? (
                  <p className="font-editorial italic text-2xl sm:text-[1.65rem] text-copper-light leading-[1.35]">
                    {project.tagline}
                  </p>
                ) : null}

                <p className="text-base text-ink-light-muted leading-[1.8]">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  {project.liveUrl ? (
                    <Magnetic strength={0.18}>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-sheen inline-flex items-center gap-2 px-6 py-3 rounded-full bg-copper text-obsidian font-semibold text-sm hover:bg-copper-light transition-colors"
                      >
                        <Globe className="w-4 h-4" />
                        <span>Visit Live Platform</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </Magnetic>
                  ) : null}

                  {project.githubUrl ? (
                    <Magnetic strength={0.18}>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border-dark bg-surface text-ink-light font-medium text-sm hover:border-copper transition-colors"
                      >
                        <Github className="w-4 h-4 text-copper" />
                        <span>View Source on GitHub</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </Magnetic>
                  ) : null}

                  {project.extraLinks.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-border-dark bg-surface/80 text-ink-light-muted text-xs font-mono uppercase tracking-wider hover:text-ink-light hover:border-copper/60 transition-colors"
                    >
                      <span>{lnk.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-copper" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <InteractiveProjectStage project={project} index={0} isDetailPage />
              </div>
            </div>
          </div>
        </CursorGlowContainer>
      </section>

      {/* Deep Architecture Narrative (Secondary #0E1117) */}
      <section className="bg-charcoal text-ink-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-8 space-y-14">
              {project.problemSolved ? (
                <Reveal className="space-y-4">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                    01 / Problem Statement
                  </span>
                  <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-ink-light">
                    The Challenge
                  </h2>
                  <p className="text-base sm:text-lg leading-[1.85] text-ink-light-muted whitespace-pre-line">
                    {project.problemSolved}
                  </p>
                </Reveal>
              ) : null}

              {project.solution ? (
                <Reveal className="space-y-4 pt-10 border-t border-border-dark">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                    02 / Architecture &amp; Engineering Solution
                  </span>
                  <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-ink-light">
                    How It Was Engineered
                  </h2>
                  <p className="text-base sm:text-lg leading-[1.85] text-ink-light-muted whitespace-pre-line">
                    {project.solution}
                  </p>
                </Reveal>
              ) : null}

              {project.roleAndContribution.length > 0 ? (
                <Reveal className="space-y-5 pt-10 border-t border-border-dark">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                    03 / Ownership
                  </span>
                  <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-ink-light">
                    Role &amp; Technical Contributions
                  </h2>
                  <ul className="divide-y divide-border-dark border-y border-border-dark">
                    {project.roleAndContribution.map((item) => (
                      <li
                        key={item}
                        className="py-4 flex items-start gap-3.5 text-base text-ink-light/90 leading-relaxed"
                      >
                        <CheckCircle2 className="w-5 h-5 text-copper shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}

              {project.outcome ? (
                <Reveal className="p-8 sm:p-10 rounded-2xl border border-copper/30 bg-surface text-ink-light space-y-3">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                    04 / Outcome
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-light">
                    Operational Impact
                  </h2>
                  <p className="text-base leading-[1.82] text-ink-light-muted whitespace-pre-line">
                    {project.outcome}
                  </p>
                </Reveal>
              ) : null}

              {project.screenshots.length > 0 ? (
                <Reveal className="space-y-6 pt-10 border-t border-border-dark">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-light">
                    System Screenshots
                  </h2>
                  <div className="grid grid-cols-1 gap-7">
                    {project.screenshots.map((shot, i) => (
                      <ImageCurtainReveal key={`${shot.url}-${i}`}>
                        <figure className="rounded-xl overflow-hidden border border-border-dark bg-surface">
                          <div className="relative aspect-[16/10] w-full bg-obsidian">
                            <Image
                              src={shot.url}
                              alt={shot.alt || `${project.title} screenshot ${i + 1}`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 800px"
                              className="object-cover"
                            />
                          </div>
                          {shot.caption ? (
                            <figcaption className="p-4 text-xs font-mono text-ink-light-muted border-t border-border-dark">
                              {shot.caption}
                            </figcaption>
                          ) : null}
                        </figure>
                      </ImageCurtainReveal>
                    ))}
                  </div>
                </Reveal>
              ) : null}
            </div>

            {/* Sticky Technical Rail */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 space-y-6">
                <div className="p-6 rounded-2xl border border-border-dark bg-surface space-y-5">
                  <div className="flex items-center gap-2 text-copper font-mono text-xs uppercase tracking-[0.18em]">
                    <Layers className="w-4 h-4" />
                    <span>Technology Stack</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3.5 py-1.5 rounded-full border border-border-dark bg-charcoal font-mono text-xs text-ink-light/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-7 rounded-2xl border border-copper/30 bg-surface text-ink-light space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                    Architecture Inquiry
                  </p>
                  <p className="text-sm text-ink-light-muted leading-relaxed">
                    Building a B2B platform, SaaS engine, or microservices architecture? Discuss
                    your roadmap directly with {profile.fullName}.
                  </p>
                  <Link
                    href="/contact"
                    className="cta-sheen inline-flex items-center gap-2 px-5 py-3 rounded-full bg-copper text-obsidian text-xs font-mono uppercase tracking-wider font-semibold hover:bg-copper-light transition-colors"
                  >
                    <span>Start a Conversation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink-light-muted hover:text-copper-light transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Projects</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Case Studies (Primary #07080B) */}
      {otherProjects.length > 0 ? (
        <section className="bg-obsidian text-ink-light surface-grain">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 space-y-10 relative z-10">
            <div className="flex items-center justify-between border-b border-border-dark pb-5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                Continue Exploring
              </h2>
              <Link
                href="/projects"
                className="text-xs font-mono uppercase tracking-wider text-copper hover:text-copper-light"
              >
                Full Index →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherProjects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.slug}`}
                  className="group p-7 rounded-2xl border border-border-dark bg-surface hover:border-copper/60 transition-all duration-300 space-y-3"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
                    {p.category}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-ink-light group-hover:text-copper-light transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-ink-light-muted line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-copper-light pt-2">
                    <span>Inspect Case</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
