import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getPublishedBlogPosts, getSiteProfile, getSiteSettings } from "@/lib/data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import {
  CursorGlowContainer,
  MaskedLine,
} from "@/components/motion/MotionPrimitives";
import { BlogExplorer } from "@/components/blog/BlogExplorer";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildPageMetadata({
    title: "Blog — Engineering Articles & Founder Insights",
    description:
      "Technical essays, tutorials, and architecture notes by Salman Nizam on Next.js, NestJS, MongoDB, Cloud & DevOps, and technology entrepreneurship.",
    path: "/blog",
    settings,
  });
}

export default async function BlogPage() {
  const [profile, settings, posts] = await Promise.all([
    getSiteProfile(),
    getSiteSettings(),
    getPublishedBlogPosts(),
  ]);

  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
    ],
    settings.canonicalUrl
  );

  return (
    <main>
      <JsonLdScript data={breadcrumbSchema} />

      <section className="bg-obsidian text-ink-light surface-grain border-b border-border-dark">
        <CursorGlowContainer className="bg-arch-grid-dark">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 md:pt-16 md:pb-24">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} theme="dark" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                  Engineering Journal
                </p>
                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.04em] leading-[0.98]">
                  <MaskedLine immediate>
                    <span>Articles &amp;</span>
                  </MaskedLine>
                  <MaskedLine immediate delay={0.1}>
                    <span className="font-editorial italic font-normal text-copper-light">
                      Insights
                    </span>
                  </MaskedLine>
                </h1>
              </div>
              <div className="lg:col-span-4 space-y-4">
                <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
                  Architectural deep dives, backend reliability notes, cloud infrastructure lessons,
                  and product-building reflections from Gurugram, India.
                </p>
                {profile.socialLinks.medium ? (
                  <a
                    href={profile.socialLinks.medium}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-border-dark bg-surface text-xs font-mono uppercase tracking-[0.12em] text-ink-light hover:border-copper hover:text-copper-light transition-colors theme-shadow-sm"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-3.5 h-3.5 text-copper"
                      aria-hidden="true"
                    >
                      <circle cx="6.5" cy="12" r="5.5" />
                      <ellipse cx="15.8" cy="12" rx="2.75" ry="5.15" />
                      <ellipse cx="21.05" cy="12" rx="1.15" ry="4.55" />
                    </svg>
                    <span>Also on Medium</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-copper transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </CursorGlowContainer>
      </section>

      <section className="bg-charcoal text-ink-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
          <BlogExplorer posts={posts} />
        </div>
      </section>
    </main>
  );
}
