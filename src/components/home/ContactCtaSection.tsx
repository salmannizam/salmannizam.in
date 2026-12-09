import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProfileDTO } from "@/lib/defaults";
import { CopyEmailButton } from "@/components/layout/LightweightUi";

export function ContactCtaSection({
  profile,
  surface = "obsidian",
}: {
  profile: ProfileDTO;
  surface?: "obsidian" | "charcoal";
}) {
  return (
    <section
      className={
        surface === "charcoal"
          ? "bg-charcoal text-ink-light overflow-hidden"
          : "bg-obsidian text-ink-light overflow-hidden surface-grain"
      }
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28 relative z-10">
        <div className="relative rounded-2xl border border-border-dark bg-surface bg-arch-grid-dark p-8 sm:p-14 lg:p-20 overflow-hidden theme-shadow-lg">
          {/* Restrained theme-aware architectural rim light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-36 -right-24 w-[420px] h-[420px] rounded-full opacity-[var(--theme-ambient-copper-opacity)] blur-3xl"
            style={{ background: "radial-gradient(circle, var(--theme-copper) 0%, transparent 68%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 w-[360px] h-[360px] rounded-full opacity-[var(--theme-ambient-teal-opacity)] blur-3xl"
            style={{ background: "radial-gradient(circle, var(--theme-teal) 0%, transparent 70%)" }}
          />

          <div className="relative max-w-4xl space-y-8">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper">
              <span>09</span>
              <span className="w-10 h-[1px] bg-copper/50" />
              <span>Start a Conversation</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.03] text-ink-light">
              Let&apos;s engineer something{" "}
              <span className="font-editorial italic font-normal text-copper-light">
                built to endure.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-ink-light-muted leading-relaxed max-w-2xl">
              Launching a scalable SaaS product, modernizing backend infrastructure, or exploring
              a partnership with CoderLala Technologies? Reach out directly from Gurugram or
              anywhere worldwide.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="cta-sheen group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-copper text-obsidian font-semibold text-sm hover:bg-copper-light transition-colors duration-200 shadow-lg shadow-copper/15"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>

              <CopyEmailButton email={profile.email} />

              {profile.socialLinks.linkedin ? (
                <a
                  href={profile.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-ink-light-muted hover:text-copper-light transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : null}

              {profile.socialLinks.medium ? (
                <a
                  href={profile.socialLinks.medium}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-ink-light-muted hover:text-copper-light transition-colors"
                >
                  <span>Medium</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
