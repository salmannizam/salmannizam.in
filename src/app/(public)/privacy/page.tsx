import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, Server, ShieldCheck } from "lucide-react";
import { getSiteProfile, getSiteSettings } from "@/lib/data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildPageMetadata({
    title: "Privacy Policy — Online Tools & Website Data Practices",
    description:
      "How salmannizam.in handles privacy across the personal portfolio, contact form, analytics, and client-side online tools.",
    path: "/privacy",
    settings,
  });
}

export default async function PrivacyPage() {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()]);
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy" },
    ],
    settings.canonicalUrl
  );

  return (
    <main>
      <JsonLdScript data={breadcrumbSchema} />

      <section className="bg-obsidian text-ink-light border-b border-border-dark bg-arch-grid-dark">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-12 pb-16 space-y-5">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]} />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-tech">
            Transparency &amp; Data Protection
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-ink-light">
            Privacy Policy
          </h1>
          <p className="text-base text-ink-light-muted leading-relaxed">
            Last updated: December 2026 · Applies to{" "}
            <span className="text-ink-light">salmannizam.in</span> and{" "}
            <span className="text-ink-light">salmannizam.in/tools</span>.
          </p>
        </div>
      </section>

      <section className="bg-charcoal text-ink-light">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl border border-border-dark bg-surface space-y-2">
              <ShieldCheck className="w-5 h-5 text-teal-tech" />
              <h2 className="font-display font-semibold text-base">Browser-First Tools</h2>
              <p className="text-xs text-ink-light-muted leading-relaxed">
                JSON, JWTs, passwords, images, CSVs, and calculations process strictly inside your
                local browser memory.
              </p>
            </div>
            <div className="p-5 rounded-2xl border border-border-dark bg-surface space-y-2">
              <Server className="w-5 h-5 text-copper" />
              <h2 className="font-display font-semibold text-base">Zero Tool Storage</h2>
              <p className="text-xs text-ink-light-muted leading-relaxed">
                We do not store, persist, or log text, tokens, files, or queries entered into
                online utilities.
              </p>
            </div>
            <div className="p-5 rounded-2xl border border-border-dark bg-surface space-y-2">
              <Lock className="w-5 h-5 text-teal-tech" />
              <h2 className="font-display font-semibold text-base">Hardened URL Probe</h2>
              <p className="text-xs text-ink-light-muted leading-relaxed">
                Only the live HTTP Header &amp; Redirect Checker connects server-side to public
                URLs you explicitly submit, with SSRF blocking and zero logging.
              </p>
            </div>
          </div>

          <div className="space-y-8 text-sm sm:text-base text-ink-light-muted leading-[1.82]">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink-light">
                1. Online Tools Processing
              </h2>
              <p>
                Every tool marked <strong className="text-ink-light">Browser-Local</strong> executes
                exclusively in client-side JavaScript (HTML5 Canvas, Web Crypto API, and standard
                DOM APIs). Your pasted JSON, JWT payloads, generated passwords, images, financial
                figures, and text never leave your device.
              </p>
              <p>
                The single server-assisted utility —{" "}
                <Link href="/tools/http-header-status-checker" className="text-copper-light underline">
                  HTTP Header, Status &amp; Redirect Chain Checker
                </Link>{" "}
                — probes public HTTP/HTTPS URLs you enter because browser CORS restrictions prevent
                reading third-party HTTP headers client-side. Requested URLs are validated against
                SSRF private-network rules, rate-limited, and never saved to our database.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink-light">
                2. Analytics &amp; Product Insights
              </h2>
              <p>
                When Google Analytics 4 is enabled in site settings, we collect aggregated usage
                metrics (page views, tool names opened, and anonymized feature events such as
                &ldquo;copy&rdquo; or &ldquo;download&rdquo;) to understand which utilities are most
                helpful. We never send tool inputs, passwords, JWT contents, or outputs to
                analytics.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink-light">
                3. Contact Form Submissions
              </h2>
              <p>
                When you voluntarily submit the inquiry form on{" "}
                <Link href="/contact" className="text-copper-light underline">
                  /contact
                </Link>
                , your name, email address, optional company/phone, subject, and message are stored
                securely in our database solely so {profile.fullName} can respond to your inquiry.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink-light">
                4. Future Advertising Disclosure
              </h2>
              <p>
                In the future, non-intrusive advertising (such as Google AdSense) may be enabled on
                select tool pages to keep the platform free. If enabled, third-party ad partners may
                use cookies subject to your browser and regional consent preferences.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-ink-light">5. Contact</h2>
              <p>
                Questions or deletion requests regarding contact inquiries can be emailed directly
                to{" "}
                <a href={`mailto:${profile.email}`} className="text-copper-light underline">
                  {profile.email}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-border-dark flex flex-wrap gap-4">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-copper text-obsidian text-xs font-mono uppercase tracking-wider font-semibold hover:bg-copper-light transition-colors"
            >
              <span>Explore Online Tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border-dark bg-surface text-xs font-mono uppercase tracking-wider text-ink-light hover:border-copper transition-colors"
            >
              <span>Contact Salman</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
