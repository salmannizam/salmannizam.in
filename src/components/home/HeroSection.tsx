import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import type { ProfileDTO } from "@/lib/defaults";
import { LiveIstClock, VelocityMarquee } from "@/components/layout/LightweightUi";

const MARQUEE_ITEMS = [
  "Software Architecture",
  "Full-Stack Engineering",
  "Co-Founder · CoderLala Technologies",
  "Cloud & DevOps Engineering",
  "Scalable Microservices",
  "B2B SaaS & Travel ERP",
  "Next.js · NestJS · MongoDB · AWS",
  "Gurugram, India",
];

/**
 * Pure Server-Rendered Hero Composition:
 * Zero JS gating, zero opacity:0 hydration block, zero non-composited clip-path.
 * Guarantees instant FCP & LCP paint on throttled mobile networks.
 */
export function HeroSection({ profile }: { profile: ProfileDTO }) {
  const nameParts = profile.fullName.trim().split(/\s+/);
  const firstName = nameParts[0] || "Salman";
  const lastName = nameParts.slice(1).join(" ") || "Nizam";

  const headlineParts = profile.heroHeadline.split(".");
  const firstSentence = headlineParts[0]?.trim() || "Building Digital Products";
  const secondSentence = headlineParts.slice(1).join(".").trim();

  return (
    <section className="relative bg-obsidian text-ink-light surface-grain border-b border-border-dark overflow-hidden">
      <div className="relative bg-arch-grid-dark">
        {/* Ambient architectural subtle atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 right-[-8%] w-[680px] h-[680px] rounded-full opacity-[var(--theme-ambient-copper-opacity)] blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--theme-copper) 0%, transparent 66%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-160px] left-[-10%] w-[520px] h-[520px] rounded-full opacity-[var(--theme-ambient-teal-opacity)] blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--theme-teal) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-9 lg:pb-12 min-h-[calc(100svh-130px)] flex flex-col justify-between gap-7">
          {/* Top Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-border-dark/85">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-ink-light">
                <MapPin className="w-3.5 h-3.5 text-copper" aria-hidden="true" />
                {profile.locationShort}
              </span>
              <span aria-hidden="true" className="text-ink-light-muted/50">/</span>
              <LiveIstClock className="text-teal-tech" />
              <span aria-hidden="true" className="hidden md:inline text-ink-light-muted/50">/</span>
              <span className="hidden md:inline text-ink-light-muted">
                {profile.additionalExpertise}
              </span>
            </div>

            {profile.isAvailable && profile.availabilityStatus ? (
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border-dark bg-surface/90 backdrop-blur-md text-[11px] sm:text-xs text-ink-light/90 leading-snug">
                <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-tech opacity-70" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-tech" />
                </span>
                <span>{profile.availabilityStatus}</span>
              </div>
            ) : null}
          </div>

          {/* Center Monumental Asymmetric Hero Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto">
            {/* Left Monumental Typography + Value Proposition */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6 sm:space-y-8">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-copper leading-relaxed max-w-2xl">
                {profile.professionalTitle}
              </p>

              <h1 className="font-display font-semibold tracking-[-0.045em] leading-[0.9] text-[clamp(3.35rem,9.4vw,8.3rem)] text-ink-light select-none">
                <span className="block">{firstName.toUpperCase()}</span>
                <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6">
                  <span className="font-editorial italic font-normal text-copper-light tracking-[-0.02em] text-[1.06em]">
                    {lastName}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-[1px] flex-1 min-w-[64px] max-w-[180px] bg-gradient-to-r from-copper/70 to-transparent self-center"
                  />
                </span>
              </h1>

              {/* Editorial Sub-Headline + Short Intro (Instant LCP paint) */}
              <div className="space-y-4 max-w-2xl">
                <p className="font-display text-xl sm:text-2xl xl:text-[1.75rem] font-medium tracking-[-0.02em] leading-[1.3] text-ink-light/95">
                  {firstSentence}.{" "}
                  {secondSentence ? (
                    <span className="font-editorial italic font-normal text-copper-light text-[1.15em]">
                      {secondSentence}
                    </span>
                  ) : null}
                </p>

                <p className="text-sm sm:text-base text-ink-light-muted leading-[1.78] max-w-xl">
                  {profile.shortBio}
                </p>
              </div>

              {/* Interactive CTAs + Verified Social Row */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/contact"
                  className="cta-sheen group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-copper text-obsidian font-semibold text-sm tracking-tight hover:bg-copper-light hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-copper/15"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>

                <Link
                  href="/projects"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full border border-border-dark bg-surface/90 backdrop-blur-md text-ink-light font-medium text-sm hover:border-copper/75 hover:bg-surface-elevated hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="w-4 h-4 text-copper transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>

                <div className="flex items-center justify-center sm:justify-start gap-2.5 sm:pl-3 pt-2 sm:pt-0">
                  {profile.socialLinks.linkedin ? (
                    <a
                      href={profile.socialLinks.linkedin}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label="Salman Nizam on LinkedIn"
                      title="LinkedIn"
                      className="w-11 h-11 rounded-full border border-border-dark bg-surface flex items-center justify-center text-ink-light-muted hover:text-obsidian hover:bg-copper hover:border-copper hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : null}

                  {profile.socialLinks.github ? (
                    <a
                      href={profile.socialLinks.github}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label="Salman Nizam on GitHub"
                      title="GitHub"
                      className="w-11 h-11 rounded-full border border-border-dark bg-surface flex items-center justify-center text-ink-light-muted hover:text-obsidian hover:bg-copper hover:border-copper hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : null}

                  {profile.socialLinks.medium ? (
                    <a
                      href={profile.socialLinks.medium}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label="Salman Nizam on Medium"
                      title="Medium"
                      className="w-11 h-11 rounded-full border border-border-dark bg-surface flex items-center justify-center text-ink-light-muted hover:text-obsidian hover:bg-copper hover:border-copper hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                        aria-hidden="true"
                      >
                        <circle cx="6.5" cy="12" r="5.5" />
                        <ellipse cx="15.8" cy="12" rx="2.75" ry="5.15" />
                        <ellipse cx="21.05" cy="12" rx="1.15" ry="4.55" />
                      </svg>
                    </a>
                  ) : null}

                  {profile.socialLinks.coderlala ? (
                    <a
                      href={profile.socialLinks.coderlala}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label="CoderLala Technologies Website"
                      title="CoderLala Technologies"
                      className="w-11 h-11 rounded-full border border-border-dark bg-surface flex items-center justify-center text-ink-light-muted hover:text-obsidian hover:bg-copper hover:border-copper hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Building2 className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Right Art-Directed Editorial Portrait Composition (Instant priority LCP media) */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="relative max-w-[400px] mx-auto lg:ml-auto">
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 60% 25%, color-mix(in srgb, var(--theme-copper) 45%, transparent), color-mix(in srgb, var(--theme-teal) 14%, transparent) 60%, transparent 80%)",
                  }}
                />

                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full rounded-[22px] border border-copper/30 pointer-events-none"
                />

                <div className="group relative rounded-[20px] overflow-hidden border border-border-dark bg-surface theme-shadow-lg">
                  <div className="relative aspect-[4/4.85] w-full overflow-hidden">
                    <Image
                      src={profile.portraitUrl || "/images/salman-nizam-portrait.webp"}
                      alt={profile.portraitAlt || `${profile.fullName} portrait`}
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 640px) 88vw, (max-width: 1024px) 400px, 400px"
                      className="object-cover object-top scale-[1.02] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />
                  </div>

                  {/* Floating Minimal Frosted Identity Dock Inside Portrait */}
                  <div className="absolute bottom-3.5 inset-x-3.5 rounded-xl border border-border-dark/90 bg-surface/92 dark:bg-obsidian/82 backdrop-blur-xl px-4 py-3 flex items-center justify-between gap-3 theme-shadow-sm">
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm text-ink-light truncate">
                        {profile.fullName}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-copper-light truncate mt-0.5">
                        Co-Founder · CoderLala
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] px-2.5 py-1 rounded-full bg-teal-tech/15 border border-teal-tech/35 text-teal-tech">
                      28.46° N
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Scroll Prompt */}
          <div className="hidden sm:flex items-center justify-between pt-2 text-[11px] font-mono uppercase tracking-[0.18em] text-ink-light-muted">
            <a
              href="#about-salman"
              className="group inline-flex items-center gap-2.5 hover:text-copper transition-colors"
            >
              <span className="w-7 h-7 rounded-full border border-border-dark flex items-center justify-center group-hover:border-copper transition-colors">
                <ArrowDown className="w-3.5 h-3.5 text-copper" aria-hidden="true" />
              </span>
              <span>Scroll to Explore</span>
            </a>
            <span>Official Monograph · salmannizam.in</span>
          </div>
        </div>
      </div>

      {/* Continuous Kinetic Discipline Ribbon */}
      <div className="border-t border-border-dark bg-surface/45 py-4">
        <VelocityMarquee items={MARQUEE_ITEMS} />
      </div>
    </section>
  );
}
