import type { Metadata } from "next";
import {
  getPublishedGalleryAlbums,
  getPublishedGalleryImages,
  getSiteProfile,
  getSiteSettings,
} from "@/lib/data";
import {
  buildBreadcrumbSchema,
  buildGallerySchema,
  buildPageMetadata,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import {
  CursorGlowContainer,
  MaskedLine,
} from "@/components/motion/MotionPrimitives";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildPageMetadata({
    title: "Personal Gallery — Salman Nizam | Work, Events & Travel",
    description:
      "Curated personal photography archive of Salman Nizam — moments from building CoderLala Technologies, tech meetups, speaking events, and travels.",
    path: "/gallery",
    settings,
  });
}

export default async function GalleryPage() {
  const [profile, settings, albums, galleryResult] = await Promise.all([
    getSiteProfile(),
    getSiteSettings(),
    getPublishedGalleryAlbums(),
    getPublishedGalleryImages({ page: 1, limit: 12 }),
  ]);

  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Gallery", path: "/gallery" },
    ],
    settings.canonicalUrl
  );

  const gallerySchema =
    galleryResult.items.length > 0
      ? buildGallerySchema(galleryResult.items, profile, settings)
      : null;

  return (
    <main>
      <JsonLdScript data={breadcrumbSchema} />
      {gallerySchema ? <JsonLdScript data={gallerySchema} /> : null}

      <section className="bg-obsidian text-ink-light surface-grain border-b border-border-dark">
        <CursorGlowContainer className="bg-arch-grid-dark">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 md:pt-16 md:pb-24">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Gallery" }]} theme="dark" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                  Visual Archive
                </p>
                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.04em] leading-[0.98]">
                  <MaskedLine immediate>
                    <span>Personal</span>
                  </MaskedLine>
                  <MaskedLine immediate delay={0.1}>
                    <span className="font-editorial italic font-normal text-copper-light">
                      Gallery
                    </span>
                  </MaskedLine>
                </h1>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
                  A growing visual journal spanning engineering work, CoderLala Technologies
                  milestones, speaking events, and moments beyond the screen.
                </p>
              </div>
            </div>
          </div>
        </CursorGlowContainer>
      </section>

      <section className="bg-charcoal text-ink-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
          <GalleryExplorer
            initialImages={galleryResult.items}
            initialTotal={galleryResult.total}
            initialHasMore={galleryResult.hasMore}
            albums={albums}
          />
        </div>
      </section>
    </main>
  );
}
