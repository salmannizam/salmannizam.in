import type { ToolCategorySlug, ToolDefinition } from "@/features/tools/types";
import { CATEGORY_MAP, TOOL_CATEGORIES, getToolCategory, isToolCategorySlug } from "./categories";
import { DEVELOPER_AND_DATABASE_TOOLS } from "./tools-dev-db";
import { CALCULATOR_AND_FINANCE_TOOLS } from "./tools-calc-fin";
import { TEXT_TIME_AND_CONVERTER_TOOLS } from "./tools-text-time-conv";
import { IMAGE_AND_WEB_TOOLS } from "./tools-image-web";

export { CATEGORY_MAP, TOOL_CATEGORIES, getToolCategory, isToolCategorySlug };

export const ALL_TOOLS: ToolDefinition[] = [
  ...DEVELOPER_AND_DATABASE_TOOLS,
  ...CALCULATOR_AND_FINANCE_TOOLS,
  ...TEXT_TIME_AND_CONVERTER_TOOLS,
  ...IMAGE_AND_WEB_TOOLS,
];

export const PUBLISHED_TOOLS: ToolDefinition[] = ALL_TOOLS.filter((t) => t.published);

const TOOL_BY_SLUG = new Map<string, ToolDefinition>(
  PUBLISHED_TOOLS.map((tool) => [tool.slug, tool])
);

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOL_BY_SLUG.get(slug);
}

export function getToolsByCategory(category: ToolCategorySlug): ToolDefinition[] {
  return PUBLISHED_TOOLS.filter((tool) => tool.category === category);
}

export function getPopularTools(limit = 12): ToolDefinition[] {
  return PUBLISHED_TOOLS.filter((t) => t.popular).slice(0, limit);
}

export function getFeaturedTools(limit = 8): ToolDefinition[] {
  return PUBLISHED_TOOLS.filter((t) => t.featured).slice(0, limit);
}

export function getNewestTools(limit = 6): ToolDefinition[] {
  const marked = PUBLISHED_TOOLS.filter((t) => t.isNew);
  if (marked.length >= limit) return marked.slice(0, limit);
  return [...marked, ...PUBLISHED_TOOLS.filter((t) => !t.isNew)].slice(0, limit);
}

export function getRelatedTools(tool: ToolDefinition, limit = 6): ToolDefinition[] {
  const seen = new Set<string>([tool.slug]);
  const resolved: ToolDefinition[] = [];

  for (const slug of tool.relatedTools) {
    const found = TOOL_BY_SLUG.get(slug);
    if (found && !seen.has(found.slug)) {
      seen.add(found.slug);
      resolved.push(found);
    }
  }

  if (resolved.length < limit) {
    for (const candidate of getToolsByCategory(tool.category)) {
      if (!seen.has(candidate.slug)) {
        seen.add(candidate.slug);
        resolved.push(candidate);
      }
      if (resolved.length >= limit) break;
    }
  }

  return resolved.slice(0, limit);
}

export interface ToolSearchIndexEntry {
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  category: ToolCategorySlug;
  categoryName: string;
  icon: ToolDefinition["icon"];
  processingMode: ToolDefinition["processingMode"];
  popular: boolean;
  isNew: boolean;
  searchBlob: string;
  titleLower: string;
  keywordsLower: string[];
  synonymsLower: string[];
}

/** Lean serializable index passed to client search components (zero heavy docs/FAQs shipped in search bundle) */
export function buildLeanSearchIndex(): ToolSearchIndexEntry[] {
  return PUBLISHED_TOOLS.map((t) => {
    const cat = CATEGORY_MAP[t.category];
    const keywordsLower = t.keywords.map((k) => k.toLowerCase());
    const synonymsLower = t.synonyms.map((s) => s.toLowerCase());
    return {
      slug: t.slug,
      title: t.title,
      shortTitle: t.shortTitle || t.title,
      shortDescription: t.shortDescription,
      category: t.category,
      categoryName: cat.shortName,
      icon: t.icon,
      processingMode: t.processingMode,
      popular: Boolean(t.popular),
      isNew: Boolean(t.isNew),
      titleLower: t.title.toLowerCase(),
      keywordsLower,
      synonymsLower,
      searchBlob: [
        t.title,
        t.shortTitle || "",
        t.shortDescription,
        cat.name,
        ...t.keywords,
        ...t.synonyms,
      ]
        .join(" ")
        .toLowerCase(),
    };
  });
}

const STOP_WORDS = new Set(["a", "an", "the", "to", "for", "of", "in", "on", "my", "how", "is", "online", "free", "tool"]);

/** Natural-language weighted search scorer supporting synonyms & multi-word queries */
export function searchToolIndex(
  index: ToolSearchIndexEntry[],
  rawQuery: string,
  categoryFilter?: ToolCategorySlug | "all"
): ToolSearchIndexEntry[] {
  const scoped =
    categoryFilter && categoryFilter !== "all"
      ? index.filter((item) => item.category === categoryFilter)
      : index;

  const q = rawQuery.trim().toLowerCase();
  if (!q) return scoped;

  const rawTokens = q.split(/\s+/).filter(Boolean);
  const tokens = rawTokens.filter((t) => !STOP_WORDS.has(t));
  const activeTokens = tokens.length > 0 ? tokens : rawTokens;

  const scored: { entry: ToolSearchIndexEntry; score: number }[] = [];

  for (const entry of scoped) {
    let score = 0;

    if (entry.titleLower === q) score += 120;
    else if (entry.titleLower.startsWith(q)) score += 80;
    else if (entry.titleLower.includes(q)) score += 55;

    if (entry.synonymsLower.some((s) => s.includes(q) || q.includes(s))) score += 65;
    if (entry.keywordsLower.some((k) => k.includes(q))) score += 50;

    let matchedTokens = 0;
    for (const token of activeTokens) {
      if (entry.titleLower.includes(token)) {
        score += 24;
        matchedTokens++;
      } else if (entry.keywordsLower.some((k) => k.includes(token))) {
        score += 18;
        matchedTokens++;
      } else if (entry.synonymsLower.some((s) => s.includes(token))) {
        score += 16;
        matchedTokens++;
      } else if (entry.searchBlob.includes(token)) {
        score += 8;
        matchedTokens++;
      }
    }

    // Require strong token coverage for multi-word queries so irrelevant tools don't clutter results
    const minNeeded = activeTokens.length <= 2 ? activeTokens.length : Math.ceil(activeTokens.length * 0.6);
    if (score > 0 && matchedTokens >= minNeeded) {
      if (entry.popular) score += 4;
      scored.push({ entry, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
  return scored.map((s) => s.entry);
}

export const USE_CASE_WORKFLOWS = [
  {
    id: "format-validate",
    title: "Format & Validate API Data",
    description: "Beautify JSON, check YAML indentation, convert XML, and validate JSON Schemas locally.",
    tools: ["json-formatter", "yaml-to-json", "xml-formatter", "json-schema-generator"],
  },
  {
    id: "convert-files",
    title: "Convert Data & Media Formats",
    description: "Turn JSON into CSV/YAML/TypeScript, or convert JPG, PNG, and WebP right in the browser.",
    tools: ["json-to-csv", "csv-to-json", "json-to-typescript", "image-format-converter"],
  },
  {
    id: "inspect-apis-auth",
    title: "Inspect Tokens, APIs & Requests",
    description: "Decode JWT claims, translate cURL to Fetch/Axios, parse URLs, and trace HTTP redirects.",
    tools: ["jwt-decoder", "curl-converter", "url-encoder-decoder", "http-header-status-checker"],
  },
  {
    id: "database-engineering",
    title: "MongoDB & SQL Productivity",
    description: "Build MongoDB filters, decode ObjectId timestamps, format SQL, and generate seed data.",
    tools: ["mongodb-query-builder", "mongodb-objectid-inspector", "sql-formatter", "dummy-data-generator"],
  },
  {
    id: "optimize-images",
    title: "Optimize Images, Icons & QR Codes",
    description: "Compress photos privately, resize for social media, build .ICO favicons, and create SVG QR codes.",
    tools: ["image-compressor", "image-resizer", "favicon-generator", "qr-code-generator"],
  },
  {
    id: "finance-everyday",
    title: "Calculate EMI, GST, Age & Dates",
    description: "Plan loan amortization, calculate Indian GST, compute exact age, and coordinate time zones.",
    tools: ["emi-calculator", "gst-calculator", "age-calculator", "world-clock-timezone-converter"],
  },
];

export const TOOLS_PLATFORM_FAQS = [
  {
    question: "Are all tools on salmannizam.in/tools completely free to use?",
    answer:
      "Yes. Every utility in the catalog is 100% free with no account registration, no artificial daily quotas, and no watermarks on exported images or QR codes.",
  },
  {
    question: "Is my data uploaded to a server when I use these tools?",
    answer:
      "For nearly every tool — including JSON/XML/YAML formatters, JWT decoding, password generation, calculators, text utilities, and image compression/cropping — all processing executes 100% inside your own browser with zero server transmission. Only the live HTTP Header & Redirect Checker performs a hardened server-side probe to public URLs (because browser CORS prevents client-side cross-origin header reading).",
  },
  {
    question: "Why build an online tools platform on salmannizam.in?",
    answer:
      "As a full-stack software architect and Co-Founder of CoderLala Technologies, I built these utilities to solve the exact daily formatting, database, SEO, finance, and media tasks developers and founders face — with a fast, distraction-free dark interface and honest privacy guarantees.",
  },
  {
    question: "Do these tools work well on mobile phones and tablets?",
    answer:
      "Yes. Every tool layout adapts responsively for touch screens with readable typography, properly sized inputs, and zero horizontal overflow.",
  },
  {
    question: "Can I suggest a new tool or report an edge case?",
    answer:
      "Absolutely. Use the Contact page at salmannizam.in/contact to suggest a developer utility, converter, or calculator you'd like added next.",
  },
];
