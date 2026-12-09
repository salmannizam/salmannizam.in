import type { MetadataRoute } from "next";
import {
  getPublishedBlogPosts,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/data";
import { PUBLISHED_TOOLS, TOOL_CATEGORIES } from "@/features/tools/registry";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, projects, posts] = await Promise.all([
    getSiteSettings(),
    getPublishedProjects(),
    getPublishedBlogPosts(),
  ]);

  const base = (settings.canonicalUrl || "https://salmannizam.in").replace(/\/+$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/experience`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/tools`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const toolCategoryRoutes: MetadataRoute.Sitemap = TOOL_CATEGORIES.map((category) => ({
    url: `${base}/tools/${category.slug}`,
    lastModified: new Date("2026-12-09"),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const toolRoutes: MetadataRoute.Sitemap = PUBLISHED_TOOLS.map((tool) => ({
    url: `${base}/tools/${tool.slug}`,
    lastModified: new Date(tool.lastUpdated),
    changeFrequency: "monthly",
    priority: tool.popular || tool.featured ? 0.85 : 0.75,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    lastModified: project.updatedAt ? new Date(project.updatedAt) : now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Strictly published blog posts only — drafts never appear in sitemap
  const blogRoutes: MetadataRoute.Sitemap = posts
    .filter((post) => post.status === "published")
    .map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.updatedAt
        ? new Date(post.updatedAt)
        : post.publishedAt
          ? new Date(post.publishedAt)
          : now,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...toolCategoryRoutes, ...toolRoutes, ...projectRoutes, ...blogRoutes];
}
