import type { Metadata } from "next";
import {
  getPublishedBlogPosts,
  getPublishedExperiences,
  getPublishedGalleryImages,
  getPublishedProjects,
  getSiteProfile,
  getSiteSettings,
} from "@/lib/data";
import { buildPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutIdentitySection } from "@/components/home/AboutIdentitySection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { ExperiencePreviewSection } from "@/components/home/ExperiencePreviewSection";
import { TechMatrixSection } from "@/components/home/TechMatrixSection";
import { ToolsShowcaseSection } from "@/components/home/ToolsShowcaseSection";
import {
  GalleryPreviewSection,
  LatestArticlesSection,
} from "@/components/home/GalleryAndBlogPreview";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildPageMetadata({
    title: settings.defaultSeoTitle,
    description: settings.defaultSeoDescription,
    path: "/",
    settings,
  });
}

export default async function HomePage() {
  const [profile, experiences, projects, galleryResult, blogPosts] = await Promise.all([
    getSiteProfile(),
    getPublishedExperiences(),
    getPublishedProjects(),
    getPublishedGalleryImages({ limit: 5 }),
    getPublishedBlogPosts({ limit: 3 }),
  ]);

  return (
    <main>
      <HeroSection profile={profile} />
      <AboutIdentitySection profile={profile} />
      <FeaturedProjectsSection projects={projects} />
      <CapabilitiesSection />
      <ExperiencePreviewSection experiences={experiences} />
      <TechMatrixSection skills={profile.skills} />
      <ToolsShowcaseSection />
      <GalleryPreviewSection images={galleryResult.items} totalCount={galleryResult.total} />
      <LatestArticlesSection posts={blogPosts} />
      <ContactCtaSection profile={profile} surface="charcoal" />
    </main>
  );
}
