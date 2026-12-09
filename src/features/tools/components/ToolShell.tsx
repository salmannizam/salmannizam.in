import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FolderOpen,
  Info,
  Lock,
  Server,
  ShieldCheck,
} from "lucide-react";
import type { ToolCategoryDefinition, ToolDefinition } from "@/features/tools/types";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolIcon } from "@/features/tools/components/ToolIcon";
import { ToolRenderer } from "@/features/tools/components/ToolRenderer";
import { ToolCard } from "@/features/tools/components/ToolCard";
import { ToolFaqAccordion } from "@/features/tools/components/ToolFaqAccordion";
import { RichInlineText } from "@/features/tools/components/RichInlineText";
import { AdSlot } from "@/features/tools/components/AdSlot";
import { CATEGORY_MAP } from "@/features/tools/registry";

export function ToolShell({
  tool,
  category,
  relatedTools,
}: {
  tool: ToolDefinition;
  category: ToolCategoryDefinition;
  relatedTools: ToolDefinition[];
}) {
  return (
    <main>
      {/* Top Interactive Workspace Band (#07080B Primary Obsidian) — Tool appears immediately above the fold */}
      <section className="bg-obsidian text-ink-light border-b border-border-dark bg-arch-grid-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-14 sm:pt-10 sm:pb-16">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Tools", href: "/tools" },
              { name: category.name, href: `/tools/${category.slug}` },
              { name: tool.shortTitle || tool.title },
            ]}
          />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                <Link
                  href={`/tools/${category.slug}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border-dark bg-surface text-copper-light hover:border-copper transition-colors"
                >
                  <ToolIcon name={tool.icon} className="w-3.5 h-3.5" />
                  <span>{category.name}</span>
                </Link>
                {tool.processingMode === "browser" ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-teal-tech/35 bg-teal-tech/10 text-teal-tech">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>100% Browser-Side · Private</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-copper/35 bg-copper/10 text-copper-light">
                    <Server className="w-3.5 h-3.5" />
                    <span>Hardened Public Probe</span>
                  </span>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.035em] leading-[1.08] text-ink-light">
                {tool.title}
              </h1>

              <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
                <RichInlineText text={tool.description} />
              </p>
            </div>

            <Link
              href="/tools"
              className="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-dark bg-surface font-mono text-xs uppercase tracking-wider text-ink-light-muted hover:text-copper-light hover:border-copper/60 transition-colors shrink-0"
            >
              <span>All Tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Primary Interactive Tool Container (#151A24 Elevated Surface) */}
          <div className="rounded-2xl border border-border-dark bg-surface p-5 sm:p-7 shadow-2xl shadow-black/40">
            <ToolRenderer
              slug={tool.slug}
              category={tool.category}
              engineGroup={tool.engineGroup}
            />
          </div>

          <AdSlot slotId={`tool-top-${tool.slug}`} format="horizontal" className="mt-8" />
        </div>
      </section>

      {/* Server-Rendered Documentation, Examples, Formulas, FAQ & Internal Links (#0E1117 Secondary Charcoal) */}
      <section className="bg-charcoal text-ink-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 8-col Editorial Documentation */}
            <div className="lg:col-span-8 space-y-12 min-w-0">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                  Overview &amp; Technical Context
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink-light">
                  About {tool.shortTitle || tool.title}
                </h2>
                <p className="text-base text-ink-light-muted leading-[1.82]">
                  <RichInlineText text={tool.introduction} />
                </p>
              </div>

              {/* How to Use */}
              <div className="space-y-5 pt-8 border-t border-border-dark">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-light">
                  How to Use This Tool
                </h2>
                <ol className="space-y-3.5">
                  {tool.howToUse.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 p-4 rounded-xl border border-border-dark bg-surface/80"
                    >
                      <span className="w-6 h-6 rounded-full bg-copper/15 border border-copper/40 font-mono text-xs text-copper-light flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-sm sm:text-[15px] text-ink-light/90 leading-relaxed">
                        <RichInlineText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Key Capabilities */}
              <div className="space-y-4 pt-8 border-t border-border-dark">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-light">
                  Key Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tool.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 p-4 rounded-xl border border-border-dark bg-surface/60 text-sm text-ink-light/90 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-tech shrink-0 mt-0.5" />
                      <span><RichInlineText text={feat} /></span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Working Examples */}
              {tool.examples && tool.examples.length > 0 ? (
                <div className="space-y-4 pt-8 border-t border-border-dark">
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-light">
                    Example Input &amp; Output
                  </h2>
                  {tool.examples.map((ex) => (
                    <div
                      key={ex.label}
                      className="rounded-xl border border-border-dark bg-surface p-5 space-y-4"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-copper">
                        {ex.label}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="font-mono text-[11px] text-ink-light-muted mb-1.5">Input</p>
                          <pre className="p-3.5 rounded-lg bg-obsidian border border-border-dark font-mono text-xs text-ink-light overflow-x-auto whitespace-pre-wrap">
                            {ex.input}
                          </pre>
                        </div>
                        <div>
                          <p className="font-mono text-[11px] text-ink-light-muted mb-1.5">
                            Output
                          </p>
                          <pre className="p-3.5 rounded-lg bg-obsidian border border-border-dark font-mono text-xs text-copper-light overflow-x-auto whitespace-pre-wrap">
                            {ex.output}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* Formula / Technical Specification */}
              {tool.formulaOrDetails ? (
                <div className="p-6 rounded-2xl border border-border-dark bg-surface space-y-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-teal-tech">
                    <Info className="w-4 h-4" />
                    <span>Technical Notes &amp; Formula</span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-ink-light/90 leading-relaxed">
                    <RichInlineText text={tool.formulaOrDetails} />
                  </p>
                </div>
              ) : null}

              {/* Honest Limitations */}
              {tool.limitations ? (
                <div className="p-6 rounded-2xl border border-copper/35 bg-copper/[0.06] space-y-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-copper-light">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Important Notes &amp; Limitations</span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-ink-light/90 leading-relaxed">
                    <RichInlineText text={tool.limitations} />
                  </p>
                </div>
              ) : null}

              <AdSlot slotId={`tool-mid-${tool.slug}`} format="in-article" />

              {/* FAQ Section */}
              {tool.faq.length > 0 ? (
                <div className="space-y-4 pt-8 border-t border-border-dark">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-copper">
                    <BookOpen className="w-4 h-4" />
                    <span>Frequently Asked Questions</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-light">
                    Common Questions
                  </h2>
                  <ToolFaqAccordion items={tool.faq} />
                </div>
              ) : null}
            </div>

            {/* Right 4-col Sticky Discovery & Portfolio Trust Rail */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Privacy & Processing Statement */}
              <div className="p-6 rounded-2xl border border-border-dark bg-surface space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-teal-tech">
                  <Lock className="w-4 h-4" />
                  <span>Privacy Architecture</span>
                </div>
                <p className="text-xs sm:text-sm text-ink-light-muted leading-relaxed">
                  {tool.processingMode === "browser"
                    ? "Your inputs stay strictly in your browser's local memory. Nothing you paste, type, or drop here is uploaded, stored, or logged."
                    : "This probe runs from our server with strict SSRF protection, private-network blocking, rate limiting, and zero URL logging."}
                </p>
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-copper-light hover:text-ink-light transition-colors"
                >
                  <span>Read Privacy Policy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Category Hub Link */}
              <div className="p-6 rounded-2xl border border-border-dark bg-surface space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-copper">
                  <FolderOpen className="w-4 h-4" />
                  <span>Explore Category</span>
                </div>
                <p className="font-display font-semibold text-lg text-ink-light">
                  {category.name}
                </p>
                <p className="text-xs sm:text-sm text-ink-light-muted leading-relaxed">
                  {category.tagline}
                </p>
                <Link
                  href={`/tools/${category.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-copper-light hover:text-ink-light transition-colors pt-1"
                >
                  <span>View All {category.shortName} Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Personal Brand Consulting CTA */}
              <div className="p-6 rounded-2xl border border-copper/30 bg-surface space-y-3.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
                  Built by Salman Nizam
                </p>
                <p className="font-display font-semibold text-lg text-ink-light leading-snug">
                  Need a custom SaaS platform, API backend, or internal tool?
                </p>
                <p className="text-xs sm:text-sm text-ink-light-muted leading-relaxed">
                  Co-Founder &amp; Director at CoderLala Technologies — architecting Next.js,
                  NestJS, MongoDB, and AWS systems from Gurugram, India.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-copper text-obsidian text-xs font-mono uppercase tracking-wider font-semibold hover:bg-copper-light transition-colors"
                  >
                    <span>Discuss a Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/projects"
                    className="text-xs font-mono uppercase tracking-wider text-ink-light-muted hover:text-copper-light transition-colors"
                  >
                    Portfolio →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Tools Internal Linking Grid (#07080B Primary Obsidian) */}
      {relatedTools.length > 0 ? (
        <section className="bg-obsidian text-ink-light surface-grain">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-8 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-border-dark">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                  Continue Your Workflow
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-light">
                  Related Online Tools
                </h2>
              </div>
              <Link
                href={`/tools/${category.slug}`}
                className="font-mono text-xs uppercase tracking-wider text-copper-light hover:text-ink-light transition-colors"
              >
                More in {category.shortName} →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedTools.map((rel) => (
                <ToolCard
                  key={rel.slug}
                  tool={rel}
                  categoryName={CATEGORY_MAP[rel.category].shortName}
                  trackRelatedFrom={tool.slug}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
