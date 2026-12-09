import type { ProfileDTO, SettingsDTO } from "@/lib/defaults";
import { absoluteUrl } from "@/lib/seo";
import type { ToolCategoryDefinition, ToolDefinition } from "@/features/tools/types";

export function buildToolsHubSchema(
  tools: ToolDefinition[],
  profile: ProfileDTO,
  settings: SettingsDTO
) {
  const base = settings.canonicalUrl || "https://salmannizam.in";
  const url = absoluteUrl("/tools", base);

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: "Free Online Tools for Developers, Creators & Everyday Productivity",
    description:
      "Browser-based developer, database, calculator, finance, text, image, date/time, unit converter, and SEO utilities built by Salman Nizam.",
    url,
    inLanguage: "en-IN",
    author: {
      "@type": "Person",
      "@id": `${base}/#person`,
      name: profile.fullName,
      url: base,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.title,
        url: absoluteUrl(`/tools/${tool.slug}`, base),
      })),
    },
  };
}

export function buildToolCategorySchema(
  category: ToolCategoryDefinition,
  tools: ToolDefinition[],
  profile: ProfileDTO,
  settings: SettingsDTO
) {
  const base = settings.canonicalUrl || "https://salmannizam.in";
  const url = absoluteUrl(`/tools/${category.slug}`, base);

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: category.name,
    description: category.seoDescription,
    url,
    inLanguage: "en-IN",
    author: {
      "@type": "Person",
      "@id": `${base}/#person`,
      name: profile.fullName,
      url: base,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.title,
        description: tool.shortDescription,
        url: absoluteUrl(`/tools/${tool.slug}`, base),
      })),
    },
  };
}

export function buildToolWebAppSchema(
  tool: ToolDefinition,
  category: ToolCategoryDefinition,
  profile: ProfileDTO,
  settings: SettingsDTO
) {
  const base = settings.canonicalUrl || "https://salmannizam.in";
  const url = absoluteUrl(`/tools/${tool.slug}`, base);

  const schemaCategoryMap: Record<string, string> = {
    "developer-tools": "DeveloperApplication",
    "database-tools": "DeveloperApplication",
    "web-tools": "DeveloperApplication",
    calculators: "UtilitiesApplication",
    "finance-tools": "FinanceApplication",
    "text-tools": "UtilitiesApplication",
    "image-tools": "MultimediaApplication",
    "date-time-tools": "UtilitiesApplication",
    converters: "UtilitiesApplication",
  };

  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#webapp`,
    name: tool.title,
    url,
    description: tool.seoDescription,
    applicationCategory: schemaCategoryMap[category.slug] || "UtilitiesApplication",
    operatingSystem: "Any (Web Browser)",
    browserRequirements: "Requires JavaScript enabled in a modern web browser.",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    dateModified: tool.lastUpdated,
    inLanguage: "en-IN",
    keywords: tool.keywords.join(", "),
    ...(tool.features.length > 0 ? { featureList: tool.features } : {}),
    ...(tool.synonyms.length > 0 ? { alternateName: tool.synonyms.slice(0, 3) } : {}),
    creator: {
      "@type": "Person",
      "@id": `${base}/#person`,
      name: profile.fullName,
      url: base,
    },
  };
}

export function buildFaqPageSchema(
  faqs: { question: string; answer: string }[],
  canonicalUrl: string
) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
