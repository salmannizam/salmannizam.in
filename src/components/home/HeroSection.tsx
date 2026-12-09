"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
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
import {
  ARCH_EASE,
  CursorGlowContainer,
  ImageCurtainReveal,
  LiveIstClock,
  Magnetic,
  MaskedLine,
  ParallaxFrame,
  VelocityMarquee,
} from "@/components/motion/MotionPrimitives";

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

export function HeroSection({ profile }: { profile: ProfileDTO }) {
  const nameParts = profile.fullName.trim().split(/\s+/);
  const firstName = nameParts[0] || "Salman";
  const lastName = nameParts.slice(1).join(" ") || "Nizam";

  const headlineParts = profile.heroHeadline.split(".");
  const firstSentence = headlineParts[0]?.trim() || "Building Digital Products";
  const secondSentence = headlineParts.slice(1).join(".").trim();

  return (
    <section className="relative bg-obsidian text-ink-light surface-grain border-b border-border-dark">
      <CursorGlowContainer
        glowColor="rgba(217, 155, 88, 0.14)"
        className="bg-arch-grid-dark"
      >
        {/* Ambient architectural top-right & bottom-left subtle atmosphere */}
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

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-9 lg:pb-12 min-h-[calc(100svh-130px)] flex flex-col justify-between gap-7">
          {/* Top Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: ARCH_EASE }}
            className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-border-dark/85"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-ink-light">
                <MapPin className="w-3.5 h-3.5 text-copper" />
                {profile.locationShort}
              </span>
              <span className="text-border-dark">/</span>
              <LiveIstClock className="text-teal-tech" />
              <span className="hidden md:inline text-border-dark">/</span>
              <span className="hidden md:inline text-ink-light-muted">
                {profile.additionalExpertise}
              </span>
            </div>

            {profile.isAvailable && profile.availabilityStatus ? (
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border-dark bg-surface/90 backdrop-blur-md text-[11px] sm:text-xs text-ink-light/90 leading-snug">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-tech opacity-70" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-tech" />
                </span>
                <span>{profile.availabilityStatus}</span>
              </div>
            ) : null}
          </motion.div>

          {/* Center Monumental Asymmetric Hero Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto">
            {/* Left Monumental Typography + Value Proposition */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-6 sm:space-y-8">
              {/* Role Label */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: ARCH_EASE }}
                className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-copper leading-relaxed max-w-2xl"
              >
                {profile.professionalTitle}
              </motion.p>

              {/* Monumental Two-Tier Display Name (100% semantic H1 for SEO) */}
              <h1 className="font-display font-semibold tracking-[-0.045em] leading-[0.9] text-[clamp(3.35rem,9.4vw,8.3rem)] text-ink-light select-none">
                <MaskedLine immediate delay={0.08}>
                  <span className="block">{firstName.toUpperCase()}</span>
                </MaskedLine>
                <MaskedLine immediate delay={0.18}>
                  <span className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6">
                    <span className="font-editorial italic font-normal text-copper-light tracking-[-0.02em] text-[1.06em]">
                      {lastName}
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-block h-[1px] flex-1 min-w-[64px] max-w-[180px] bg-gradient-to-r from-copper/70 to-transparent self-center"
                    />
                  </span>
                </MaskedLine>
              </h1>

              {/* Editorial Sub-Headline + Short Intro */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28, ease: ARCH_EASE }}
                className="space-y-4 max-w-2xl"
              >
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
              </motion.div>

              {/* Interactive Magnetic CTAs + Verified Social Row */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.36, ease: ARCH_EASE }}
                className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1"
              >
                <Magnetic strength={0.22} className="w-full sm:w-auto">
                  <Link
                    href="/contact"
                    className="cta-sheen group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-copper text-obsidian font-semibold text-sm tracking-tight hover:bg-copper-light transition-all duration-300 shadow-lg shadow-copper/15"
                  >
                    <span>Let&apos;s Work Together</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Magnetic>

                <Magnetic strength={0.18} className="w-full sm:w-auto">
                  <Link
                    href="/projects"
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full border border-border-dark bg-surface/90 backdrop-blur-md text-ink-light font-medium text-sm hover:border-copper/75 hover:bg-surface-elevated transition-all duration-300"
                  >
                    <span>Explore My Work</span>
                    <ArrowUpRight className="w-4 h-4 text-copper transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </Magnetic>

                {/* Verified Circular Magnetic Social Icons */}
                <div className="flex items-center justify-center sm:justify-start gap-2.5 sm:pl-3 pt-2 sm:pt-0">
                  {profile.socialLinks.linkedin ? (
                    <Magnetic strength={0.3}>
                      <a
                        href={profile.socialLinks.linkedin}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="Salman Nizam on LinkedIn"
                        title="LinkedIn"
                        className="w-11 h-11 rounded-full border border-border-dark bg-surface flex items-center justify-center text-ink-light-muted hover:text-obsidian hover:bg-copper hover:border-copper transition-all duration-300"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    </Magnetic>
                  ) : null}

                  {profile.socialLinks.github ? (
                    <Magnetic strength={0.3}>
                      <a
                        href={profile.socialLinks.github}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="Salman Nizam on GitHub"
                        title="GitHub"
                        className="w-11 h-11 rounded-full border border-border-dark bg-surface flex items-center justify-center text-ink-light-muted hover:text-obsidian hover:bg-copper hover:border-copper transition-all duration-300"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </Magnetic>
                  ) : null}

                  {profile.socialLinks.coderlala ? (
                    <Magnetic strength={0.3}>
                      <a
                        href={profile.socialLinks.coderlala}
                        target="_blank"
                        rel="me noopener noreferrer"
                        aria-label="CoderLala Technologies"
                        title="CoderLala Technologies"
                        className="w-11 h-11 rounded-full border border-border-dark bg-surface flex items-center justify-center text-ink-light-muted hover:text-obsidian hover:bg-copper hover:border-copper transition-all duration-300"
                      >
                        <Building2 className="w-4 h-4" />
                      </a>
                    </Magnetic>
                  ) : null}
                </div>
              </motion.div>
            </div>

            {/* Right Art-Directed Editorial Portrait Composition */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="relative max-w-[400px] mx-auto lg:ml-auto">
                {/* Ambient warm rim halo behind portrait */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-3xl opacity-35 blur-2xl pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 60% 25%, rgba(217,155,88,0.45), rgba(86,178,181,0.12) 60%, transparent 80%)",
                  }}
                />

                {/* Offset architectural drafting frame */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-3.5 -right-3.5 w-full h-full rounded-[22px] border border-copper/30 pointer-events-none"
                />

                <ImageCurtainReveal immediate delay={0.14}>
                  <div className="group relative rounded-[20px] overflow-hidden border border-border-dark bg-surface theme-shadow-lg">
                    <ParallaxFrame offset={18} className="relative aspect-[4/4.85] w-full overflow-hidden">
                      <Image
                        src={profile.portraitUrl || "/images/salman-nizam-portrait.webp"}
                        alt={profile.portraitAlt || `${profile.fullName} portrait`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 90vw, 400px"
                        className="object-cover object-top scale-[1.04] transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                      />
                      {/* Cinematic bottom editorial vignette (stays subtle dark scrim over photo) */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />
                    </ParallaxFrame>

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
                </ImageCurtainReveal>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Scroll Prompt */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="hidden sm:flex items-center justify-between pt-2 text-[11px] font-mono uppercase tracking-[0.18em] text-ink-light-muted"
          >
            <a
              href="#about-salman"
              className="group inline-flex items-center gap-2.5 hover:text-copper transition-colors"
            >
              <span className="w-7 h-7 rounded-full border border-border-dark flex items-center justify-center group-hover:border-copper transition-colors">
                <ArrowDown className="w-3.5 h-3.5 text-copper animate-bounce" />
              </span>
              <span>Scroll to Explore</span>
            </a>
            <span>Official Monograph · salmannizam.in</span>
          </motion.div>
        </div>
      </CursorGlowContainer>

      {/* Continuous Kinetic Discipline Ribbon */}
      <div className="border-t border-border-dark bg-surface/45 py-4">
        <VelocityMarquee items={MARQUEE_ITEMS} />
      </div>
    </section>
  );
}
