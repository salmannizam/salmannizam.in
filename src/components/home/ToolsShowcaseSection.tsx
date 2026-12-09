import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import {
  CATEGORY_MAP,
  PUBLISHED_TOOLS,
  TOOL_CATEGORIES,
  getToolBySlug,
  getToolsByCategory,
} from "@/features/tools/registry";
import { ToolIcon } from "@/features/tools/components/ToolIcon";

const FLAGSHIP_SLUGS = [
  "json-formatter",
  "mongodb-query-builder",
  "emi-calculator",
  "gst-calculator",
  "image-compressor",
  "qr-code-generator",
] as const;

/**
 * Pure 0-JS Server Component:
 * Bridges homepage root-domain authority directly to /tools, all 9 category hubs,
 * and 6 high-intent flagship utilities without adding client JavaScript or TBT.
 */
export function ToolsShowcaseSection() {
  const flagshipTools = FLAGSHIP_SLUGS.map((slug) => getToolBySlug(slug)).filter(
    (t): t is NonNullable<typeof t> => Boolean(t)
  );

  return (
    <section
      id="online-tools"
      className="bg-obsidian text-ink-light border-b border-border-dark surface-grain"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-14 border-b border-border-dark">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper">
              <span>06</span>
              <span className="w-10 h-[1px] bg-copper/45" />
              <span>Free Online Tools · {PUBLISHED_TOOLS.length} Utilities</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-ink-light">
              Browser-local utilities{" "}
              <span className="font-editorial italic font-normal text-copper-light">
                built for daily work.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
              Fast, zero-signup developer, database, finance, image, and SEO tools engineered by
              Salman Nizam — running privately right inside your browser.
            </p>
          </div>

          <Link
            href="/tools"
            className="cta-sheen group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-copper text-obsidian text-xs font-mono uppercase tracking-[0.14em] font-semibold hover:bg-copper-light transition-colors duration-200 shadow-md shadow-copper/15 self-start md:self-auto shrink-0"
          >
            <span>Explore All {PUBLISHED_TOOLS.length} Tools</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 6 High-Intent Flagship Utilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {flagshipTools.map((tool) => {
            const category = CATEGORY_MAP[tool.category];
            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group flex flex-col justify-between gap-5 rounded-2xl border border-border-dark bg-surface p-6 theme-shadow-sm hover:border-copper/60 hover:-translate-y-0.5 hover:theme-shadow-lg transition-all duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-border-dark bg-charcoal text-copper group-hover:border-copper/50 group-hover:bg-copper/10 transition-colors shrink-0">
                      <ToolIcon name={tool.icon} className="w-5 h-5" />
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-charcoal border border-border-dark font-mono text-[10px] uppercase tracking-wider text-ink-light-muted">
                      {category.shortName}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-ink-light group-hover:text-copper-light transition-colors">
                      {tool.shortTitle || tool.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-light-muted leading-relaxed line-clamp-2">
                      {tool.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-border-dark/80 flex items-center justify-between font-mono text-[11px] text-ink-light-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-tech" aria-hidden="true" />
                    <span>Free · Browser-Local</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-copper-light group-hover:translate-x-0.5 transition-transform">
                    <span>Launch</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* All 9 Category Authority Pills (1-Click Crawl Depth from Homepage) */}
        <div className="mt-10 pt-8 border-t border-border-dark/90 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-light-muted shrink-0">
            Browse by Suite
          </span>
          <div className="flex flex-wrap gap-2">
            {TOOL_CATEGORIES.map((cat) => {
              const count = getToolsByCategory(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/tools/${cat.slug}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-border-dark bg-surface text-xs font-medium text-ink-light hover:border-copper hover:text-copper-light transition-colors theme-shadow-sm"
                >
                  <span>{cat.name}</span>
                  <span className="font-mono text-[10px] text-ink-light-muted">{count}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
