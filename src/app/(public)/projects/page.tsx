import type { Metadata } from "next";
import { getPublishedProjects, getSiteProfile, getSiteSettings } from "@/lib/data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  CursorGlowContainer,
  JsonLdScript,
  MaskedLine,
} from "@/components/motion/MotionPrimitives";
import { ProjectsCatalog } from "@/components/projects/ProjectsCatalog";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildPageMetadata({
    title: "Projects & Architecture Portfolio",
    description:
      "Selected production systems, B2B travel ERP platforms, enterprise microservices CRMs, and open-source tools engineered by Salman Nizam.",
    path: "/projects",
    settings,
  });
}

export default async function ProjectsPage() {
  const [profile, settings, projects] = await Promise.all([
    getSiteProfile(),
    getSiteSettings(),
    getPublishedProjects(),
  ]);

  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ],
    settings.canonicalUrl
  );

  return (
    <main>
      <JsonLdScript data={breadcrumbSchema} />

      <section className="bg-obsidian text-ink-light surface-grain border-b border-border-dark">
        <CursorGlowContainer className="bg-arch-grid-dark">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 md:pt-16 md:pb-24">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Projects" }]} theme="dark" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                  Engineering Portfolio
                </p>
                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.04em] leading-[0.98]">
                  <MaskedLine immediate>
                    <span>Selected</span>
                  </MaskedLine>
                  <MaskedLine immediate delay={0.1}>
                    <span className="font-editorial italic font-normal text-copper-light">
                      Projects
                    </span>
                  </MaskedLine>
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
                  Verified production platforms, event-driven backends, and open-source developer
                  tools engineered with TypeScript, Next.js, NestJS, MongoDB, Redis, AWS, and
                  Docker.
                </p>
              </div>
            </div>
          </div>
        </CursorGlowContainer>
      </section>

      <section className="bg-charcoal text-ink-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
          <ProjectsCatalog projects={projects} />
        </div>
      </section>

      <ContactCtaSection profile={profile} surface="obsidian" />
    </main>
  );
}
