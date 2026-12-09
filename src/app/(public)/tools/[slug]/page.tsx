import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteProfile, getSiteSettings } from "@/lib/data";
import { absoluteUrl, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import {
  PUBLISHED_TOOLS,
  TOOL_CATEGORIES,
  getRelatedTools,
  getToolBySlug,
  getToolCategory,
  getToolsByCategory,
  isToolCategorySlug,
} from "@/features/tools/registry";
import {
  buildFaqPageSchema,
  buildToolCategorySchema,
  buildToolWebAppSchema,
} from "@/features/tools/seo/schemas";
import { CategoryView } from "@/features/tools/components/CategoryView";
import { ToolShell } from "@/features/tools/components/ToolShell";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const categoryParams = TOOL_CATEGORIES.map((c) => ({ slug: c.slug }));
  const toolParams = PUBLISHED_TOOLS.map((t) => ({ slug: t.slug }));
  return [...categoryParams, ...toolParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (!isToolCategorySlug(slug) && !getToolBySlug(slug)) {
    notFound();
  }

  const settings = await getSiteSettings();

  if (isToolCategorySlug(slug)) {
    const category = getToolCategory(slug);
    return buildPageMetadata({
      title: category.seoTitle,
      description: category.seoDescription,
      path: `/tools/${category.slug}`,
      settings,
      exactTitle: true,
    });
  }

  const tool = getToolBySlug(slug);
  if (!tool) {
    notFound();
  }

  return buildPageMetadata({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: `/tools/${tool.slug}`,
    settings,
    modifiedTime: tool.lastUpdated,
    exactTitle: true,
    keywords: tool.keywords,
  });
}

export default async function ToolOrCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isCategory = isToolCategorySlug(slug);
  const resolvedTool = isCategory ? undefined : getToolBySlug(slug);
  if (!isCategory && !resolvedTool) {
    notFound();
  }

  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()]);
  const base = settings.canonicalUrl || "https://salmannizam.in";

  // 1. Category Landing Route (/tools/developer-tools, /tools/calculators, etc.)
  if (isCategory) {
    const category = getToolCategory(slug);
    const tools = getToolsByCategory(slug);
    if (tools.length === 0) notFound();

    const relatedCategories = category.relatedCategories.map((relSlug) => ({
      category: getToolCategory(relSlug),
      count: getToolsByCategory(relSlug).length,
    }));

    const collectionSchema = buildToolCategorySchema(category, tools, profile, settings);
    const breadcrumbSchema = buildBreadcrumbSchema(
      [
        { name: "Home", path: "/" },
        { name: "Tools", path: "/tools" },
        { name: category.name, path: `/tools/${category.slug}` },
      ],
      base
    );

    return (
      <>
        <JsonLdScript data={collectionSchema} />
        <JsonLdScript data={breadcrumbSchema} />
        <CategoryView
          category={category}
          tools={tools}
          relatedCategories={relatedCategories}
        />
      </>
    );
  }

  // 2. Individual Tool Route (/tools/json-formatter, /tools/emi-calculator, etc.)
  const tool = resolvedTool;
  if (!tool) notFound();

  const category = getToolCategory(tool.category);
  const relatedTools = getRelatedTools(tool, 6);
  const canonicalUrl = absoluteUrl(`/tools/${tool.slug}`, base);

  const webAppSchema = buildToolWebAppSchema(tool, category, profile, settings);
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Tools", path: "/tools" },
      { name: category.name, path: `/tools/${category.slug}` },
      { name: tool.shortTitle || tool.title, path: `/tools/${tool.slug}` },
    ],
    base
  );
  const faqSchema = buildFaqPageSchema(tool.faq, canonicalUrl);

  return (
    <>
      <JsonLdScript data={webAppSchema} />
      <JsonLdScript data={breadcrumbSchema} />
      {faqSchema ? <JsonLdScript data={faqSchema} /> : null}
      <ToolShell tool={tool} category={category} relatedTools={relatedTools} />
    </>
  );
}
