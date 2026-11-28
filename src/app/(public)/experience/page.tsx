import type { Metadata } from "next";
import { getPublishedExperiences, getSiteProfile, getSiteSettings } from "@/lib/data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  CursorGlowContainer,
  JsonLdScript,
  MaskedLine,
} from "@/components/motion/MotionPrimitives";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildPageMetadata({
    title: "Experience & Career Timeline",
    description:
      "Professional career timeline of Salman Nizam — from C-DOT and PolicyX.com to WebShlok Digital Services and Co-Founder & Director at CoderLala Technologies.",
    path: "/experience",
    settings,
  });
}

export default async function ExperiencePage() {
  const [profile, settings, experiences] = await Promise.all([
    getSiteProfile(),
    getSiteSettings(),
    getPublishedExperiences(),
  ]);

  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Experience", path: "/experience" },
    ],
    settings.canonicalUrl
  );

  return (
    <main>
      <JsonLdScript data={breadcrumbSchema} />

      <section className="bg-obsidian text-ink-light surface-grain border-b border-border-dark">
        <CursorGlowContainer className="bg-arch-grid-dark">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 md:pt-16 md:pb-24">
            <Breadcrumbs
              items={[{ name: "Home", href: "/" }, { name: "Experience" }]}
              theme="dark"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                  Career Monograph
                </p>
                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.04em] leading-[0.98]">
                  <MaskedLine immediate>
                    <span>Professional</span>
                  </MaskedLine>
                  <MaskedLine immediate delay={0.1}>
                    <span className="font-editorial italic font-normal text-copper-light">
                      Experience
                    </span>
                  </MaskedLine>
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
                  Verified engineering roles, technical architecture leadership, and production
                  ownership across telecom R&amp;D, insurtech, digital platforms, and venture
                  building.
                </p>
              </div>
            </div>
          </div>
        </CursorGlowContainer>
      </section>

      <section className="bg-charcoal text-ink-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
          <ExperienceTimeline experiences={experiences} />
        </div>
      </section>

      <ContactCtaSection profile={profile} surface="obsidian" />
    </main>
  );
}
