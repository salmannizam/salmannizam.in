import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Lock,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { getSiteProfile, getSiteSettings } from "@/lib/data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import {
  CATEGORY_MAP,
  PUBLISHED_TOOLS,
  TOOL_CATEGORIES,
  TOOLS_PLATFORM_FAQS,
  USE_CASE_WORKFLOWS,
  buildLeanSearchIndex,
  getNewestTools,
  getToolBySlug,
  getToolsByCategory,
} from "@/features/tools/registry";
import { buildFaqPageSchema, buildToolsHubSchema } from "@/features/tools/seo/schemas";
import { ToolIcon } from "@/features/tools/components/ToolIcon";
import { ToolCard } from "@/features/tools/components/ToolCard";
import { ToolFaqAccordion } from "@/features/tools/components/ToolFaqAccordion";
import {
  InteractiveCatalogPreview,
  ToolsHubSearchBar,
} from "@/features/tools/components/ToolsHubClient";
import { AdSlot } from "@/features/tools/components/AdSlot";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildPageMetadata({
    title: "Free Online Developer, Finance & SEO Tools — 86 Utilities",
    description:
      "86 fast, browser-local online tools by Salman Nizam: JSON formatter, JWT decoder, MongoDB builder, EMI & GST calculators, image compressor, QR & SEO tools.",
    path: "/tools",
    settings,
    exactTitle: true,
    keywords: [
      "free online developer tools",
      "json formatter online",
      "jwt decoder online",
      "emi calculator india",
      "gst calculator india",
      "image compressor online free",
      "qr code generator free",
      "mongodb query builder",
      "free seo tools online",
    ],
  });
}

export default async function ToolsHomePage() {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()]);
  const searchIndex = buildLeanSearchIndex();
  const newestTools = getNewestTools(6);

  const quickPopular = [
    "json-formatter",
    "jwt-decoder",
    "emi-calculator",
    "image-compressor",
    "qr-code-generator",
    "mongodb-query-builder",
  ]
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .map((t) => ({ slug: t.slug, title: t.shortTitle || t.title }));

  const categoryCounts = TOOL_CATEGORIES.map((cat) => ({
    slug: cat.slug,
    shortName: cat.shortName,
    count: getToolsByCategory(cat.slug).length,
  }));

  const canonical = `${(settings.canonicalUrl || "https://salmannizam.in").replace(/\/+$/, "")}/tools`;
  const hubSchema = buildToolsHubSchema(PUBLISHED_TOOLS, profile, settings);
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Online Tools", path: "/tools" },
    ],
    settings.canonicalUrl
  );
  const faqSchema = buildFaqPageSchema(TOOLS_PLATFORM_FAQS, canonical);

  return (
    <main>
      <JsonLdScript data={hubSchema} />
      <JsonLdScript data={breadcrumbSchema} />
      {faqSchema ? <JsonLdScript data={faqSchema} /> : null}

      {/* 1. Architectural Hero + Natural-Language Search */}
      <section className="relative bg-obsidian text-ink-light border-b border-border-dark bg-arch-grid-dark overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-44 right-[-6%] w-[560px] h-[560px] rounded-full opacity-[var(--theme-ambient-copper-opacity)] blur-3xl"
          style={{ background: "radial-gradient(circle, var(--theme-copper) 0%, transparent 66%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-160px] left-[-8%] w-[460px] h-[460px] rounded-full opacity-[var(--theme-ambient-teal-opacity)] blur-3xl"
          style={{ background: "radial-gradient(circle, var(--theme-teal) 0%, transparent 70%)" }}
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 space-y-8">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Tools" }]} />

          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
              <span className="text-copper">Salman Nizam · Engineering Utilities</span>
              <span aria-hidden="true" className="text-ink-light-muted/50">/</span>
              <span className="text-teal-tech">
                {PUBLISHED_TOOLS.length} Free Tools · {TOOL_CATEGORIES.length} Categories
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-semibold tracking-[-0.04em] leading-[1.02] text-ink-light">
              Free Online Tools for{" "}
              <span className="font-editorial italic font-normal text-copper-light">
                Developers, Creators
              </span>{" "}
              &amp; Everyday Productivity.
            </h1>

            <p className="text-base sm:text-lg text-ink-light-muted leading-[1.76] max-w-2xl">
              Fast, distraction-free utilities engineered for daily software, database, image,
              finance, and SEO workflows — running directly inside your browser with zero sign-up.
            </p>
          </div>

          <ToolsHubSearchBar searchIndex={searchIndex} quickPopular={quickPopular} />
        </div>
      </section>

      {/* 2. Popular & Category-Tabbed Tools Explorer (#0E1117 Secondary Charcoal) */}
      <section className="bg-charcoal text-ink-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <span>01</span>
                <span className="w-10 h-[1px] bg-copper/45" />
                <span>Popular &amp; Quick Access</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink-light">
                Jump straight into a tool.
              </h2>
            </div>
            <p className="text-sm text-ink-light-muted max-w-md">
              Switch tabs to preview top utilities by domain, or open any category page for the
              complete directory.
            </p>
          </div>

          <InteractiveCatalogPreview searchIndex={searchIndex} categories={categoryCounts} />

          <AdSlot slotId="tools-hub-mid" format="horizontal" />
        </div>
      </section>

      {/* 3. Nine Structured Categories Directory (#07080B Primary Obsidian) */}
      <section className="bg-obsidian text-ink-light border-b border-border-dark surface-grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border-dark">
            <div className="space-y-3">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <span>02</span>
                <span className="w-10 h-[1px] bg-copper/45" />
                <span>Browse by Category</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink-light">
                Nine focused{" "}
                <span className="font-editorial italic font-normal text-copper-light">
                  engineering &amp; utility suites.
                </span>
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-light-muted">
              {PUBLISHED_TOOLS.length} published tools · 0 placeholders
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOOL_CATEGORIES.map((cat, idx) => {
              const catTools = getToolsByCategory(cat.slug);
              return (
                <div
                  key={cat.slug}
                  className="rounded-2xl border border-border-dark bg-surface p-6 flex flex-col justify-between gap-6 theme-shadow-sm hover:border-copper/55 hover:theme-shadow-lg transition-all duration-200"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`w-11 h-11 rounded-xl border border-border-dark bg-charcoal flex items-center justify-center ${
                          cat.accent === "teal" ? "text-teal-tech" : "text-copper"
                        }`}
                      >
                        <ToolIcon name={cat.icon} className="w-5 h-5" />
                      </span>
                      <div className="flex items-center gap-2 font-mono text-xs text-ink-light-muted">
                        <span className="text-copper/80">0{idx + 1}</span>
                        <span>·</span>
                        <span>{catTools.length} tools</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-semibold text-ink-light">
                        <Link
                          href={`/tools/${cat.slug}`}
                          className="hover:text-copper-light transition-colors"
                        >
                          {cat.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-ink-light-muted leading-relaxed">{cat.tagline}</p>
                    </div>

                    <ul className="space-y-1.5 pt-2 border-t border-border-dark/80 text-xs sm:text-[13px]">
                      {catTools.slice(0, 4).map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/tools/${t.slug}`}
                            className="group/item flex items-center justify-between py-1 text-ink-light/85 hover:text-copper-light transition-colors"
                          >
                            <span className="truncate">{t.shortTitle || t.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-45 group-hover/item:opacity-100 shrink-0" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/tools/${cat.slug}`}
                    aria-label={`Explore all ${catTools.length} ${cat.name}`}
                    className="inline-flex items-center justify-between pt-3 border-t border-border-dark font-mono text-xs uppercase tracking-wider text-copper-light hover:text-ink-light transition-colors"
                  >
                    <span>Explore all {catTools.length} {cat.shortName}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Explore by Real-World Use Case (#0E1117 Secondary Charcoal) */}
      <section className="bg-charcoal text-ink-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-copper">
              <span>03</span>
              <span className="w-10 h-[1px] bg-copper/45" />
              <span>Explore by Workflow</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink-light">
              Built around real developer &amp; business tasks.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {USE_CASE_WORKFLOWS.map((wf) => (
              <div
                key={wf.id}
                className="rounded-2xl border border-border-dark bg-surface p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold text-ink-light">{wf.title}</h3>
                  <p className="text-sm text-ink-light-muted leading-relaxed">{wf.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {wf.tools.map((slug) => {
                    const tool = getToolBySlug(slug);
                    if (!tool) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/tools/${slug}`}
                        className="px-3 py-1.5 rounded-full border border-border-dark bg-charcoal font-mono text-[11px] text-ink-light/90 hover:border-copper hover:text-copper-light transition-colors"
                      >
                        {tool.shortTitle || tool.title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Recently Added Tools + Why Use These Tools (#07080B Primary Obsidian) */}
      <section className="bg-obsidian text-ink-light border-b border-border-dark surface-grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-16 relative z-10">
          {/* Recently Added */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-tech">
              <Sparkles className="w-4 h-4" />
              <span>Recently Added Highlights</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {newestTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  categoryName={CATEGORY_MAP[tool.category].shortName}
                />
              ))}
            </div>
          </div>

          {/* Why Use These Tools */}
          <div className="pt-12 border-t border-border-dark space-y-8">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <span>04</span>
                <span className="w-10 h-[1px] bg-copper/45" />
                <span>Engineering Standards</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink-light">
                Why engineers &amp; creators use these tools.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: Lock,
                  title: "Browser-Local Privacy",
                  desc: "JSON, JWTs, passwords, spreadsheets, and personal photos process locally inside your browser — never stored on external servers.",
                },
                {
                  icon: Zap,
                  title: "Instant & Zero Sign-Up",
                  desc: "Open any URL and start working immediately. No forced login modals, paywalls, or watermarked exports.",
                },
                {
                  icon: Cpu,
                  title: "Architect-Grade Accuracy",
                  desc: "Built on standards: Web Crypto CSPRNG, IANA DST time zones, RFC 4180 CSV, BigInt radix math, and honest security notes.",
                },
                {
                  icon: Smartphone,
                  title: "Mobile & Keyboard Ready",
                  desc: "Crisp Light & Dark contrast, responsive touch targets, Ctrl+K quick search, and fast Core Web Vitals on every screen.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border-dark bg-surface p-6 space-y-3"
                  >
                    <Icon className="w-5 h-5 text-copper" />
                    <h3 className="font-display font-semibold text-base text-ink-light">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-light-muted leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Platform FAQ + Soft Portfolio CTA (#0E1117 Secondary Charcoal) */}
      <section className="bg-charcoal text-ink-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <span>05</span>
                <span className="w-10 h-[1px] bg-copper/45" />
                <span>Questions &amp; Answers</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink-light">
                Frequently Asked Questions
              </h2>
              <ToolFaqAccordion items={TOOLS_PLATFORM_FAQS} />
            </div>

            <aside className="lg:col-span-5 rounded-2xl border border-copper/30 bg-surface p-8 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                About the Creator
              </p>
              <h3 className="font-display text-2xl font-semibold text-ink-light leading-snug">
                Engineered by {profile.fullName}
              </h3>
              <p className="text-sm text-ink-light-muted leading-relaxed">
                {profile.professionalTitle}. Looking for a custom internal tool, scalable SaaS
                platform, or backend architecture audit with CoderLala Technologies?
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-copper text-obsidian text-xs font-mono uppercase tracking-wider font-semibold hover:bg-copper-light transition-colors"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/privacy"
                  className="px-4 py-3 rounded-full border border-border-dark bg-charcoal text-xs font-mono uppercase tracking-wider text-ink-light-muted hover:text-ink-light hover:border-copper/60 transition-colors"
                >
                  Privacy Policy
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
