import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import { getPublishedExperiences, getSiteProfile, getSiteSettings } from "@/lib/data";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildProfilePageSchema,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import {
  CursorGlowContainer,
  ImageCurtainReveal,
  Magnetic,
  MaskedLine,
  ParallaxFrame,
  Reveal,
} from "@/components/motion/MotionPrimitives";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()]);
  return buildPageMetadata({
    title: `About ${profile.fullName} — Software Architect & Co-Founder`,
    description: `Biography, career journey, and engineering philosophy of ${profile.fullName} — Co-Founder & Director at CoderLala Technologies in ${profile.locationShort}.`,
    path: "/about",
    settings,
    type: "profile",
  });
}

export default async function AboutPage() {
  const [profile, settings, experiences] = await Promise.all([
    getSiteProfile(),
    getSiteSettings(),
    getPublishedExperiences(),
  ]);

  const profileSchema = buildProfilePageSchema(profile, settings);
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ],
    settings.canonicalUrl
  );

  return (
    <main>
      <JsonLdScript data={profileSchema} />
      <JsonLdScript data={breadcrumbSchema} />

      {/* Magazine Editorial Cover Header (Primary #07080B) */}
      <section className="bg-obsidian text-ink-light surface-grain border-b border-border-dark">
        <CursorGlowContainer className="bg-arch-grid-dark">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 md:pt-16 md:pb-28">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About" }]} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                  Biography &amp; Editorial Profile
                </p>

                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.04em] leading-[0.98]">
                  <MaskedLine immediate>
                    <span>About</span>
                  </MaskedLine>
                  <MaskedLine immediate delay={0.1}>
                    <span className="font-editorial italic font-normal text-copper-light">
                      {profile.fullName}
                    </span>
                  </MaskedLine>
                </h1>

                <p className="font-mono text-xs sm:text-[13px] text-ink-light/90 leading-relaxed max-w-xl">
                  {profile.professionalTitle}
                </p>

                <p className="text-base sm:text-lg text-ink-light-muted leading-[1.82] max-w-2xl">
                  {profile.shortBio}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-border-dark bg-surface text-ink-light">
                    <MapPin className="w-3.5 h-3.5 text-copper" />
                    {profile.location}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-teal-tech/30 bg-teal-tech/10 text-teal-tech">
                    {profile.additionalExpertise}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative max-w-[390px] mx-auto lg:ml-auto">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -bottom-3.5 -left-3.5 w-full h-full rounded-[22px] border border-copper/30 pointer-events-none"
                  />
                  <ImageCurtainReveal immediate delay={0.12}>
                    <div className="relative aspect-[4/4.7] rounded-[20px] overflow-hidden border border-border-dark bg-surface theme-shadow-lg">
                      <ParallaxFrame offset={16} className="w-full h-full">
                        <Image
                          src={profile.portraitUrl || "/images/salman-nizam-portrait.webp"}
                          alt={profile.portraitAlt || `${profile.fullName} portrait`}
                          fill
                          priority
                          sizes="(max-width: 1024px) 90vw, 390px"
                          className="object-cover object-top scale-[1.04]"
                        />
                      </ParallaxFrame>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                    </div>
                  </ImageCurtainReveal>
                </div>
              </div>
            </div>
          </div>
        </CursorGlowContainer>
      </section>

      {/* Long-Form Editorial Biography & Sticky Dossier (Secondary #0E1117) */}
      <section className="bg-charcoal text-ink-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <span>01</span>
                <span className="w-8 h-[1px] bg-copper/45" />
                <span>Dossier</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-ink-light">
                From backend systems to{" "}
                <span className="font-editorial italic font-normal text-copper-light">
                  building ventures.
                </span>
              </h2>

              <dl className="divide-y divide-border-dark border-y border-border-dark text-sm">
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-light-muted">
                    Name
                  </dt>
                  <dd className="font-medium text-ink-light text-right">{profile.fullName}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-light-muted">
                    Venture
                  </dt>
                  <dd className="font-medium text-ink-light text-right">CoderLala Technologies</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-light-muted">
                    Base
                  </dt>
                  <dd className="font-medium text-ink-light text-right">{profile.locationShort}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-ink-light-muted">
                    Core Focus
                  </dt>
                  <dd className="font-medium text-ink-light text-right">
                    Architecture · SaaS · Cloud
                  </dd>
                </div>
              </dl>
            </aside>

            <div className="lg:col-span-8 space-y-12">
              <Reveal className="space-y-5 text-base sm:text-[1.1rem] leading-[1.86] text-ink-light-muted">
                {profile.fullBio.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "text-ink-light font-normal text-lg sm:text-xl leading-[1.72]"
                        : ""
                    }
                  >
                    {p}
                  </p>
                ))}
              </Reveal>

              {profile.engineeringPhilosophy ? (
                <Reveal className="py-8 px-7 sm:px-10 rounded-2xl border border-copper/30 bg-surface text-ink-light space-y-3 relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-[var(--theme-ambient-copper-opacity)] blur-2xl"
                    style={{ background: "radial-gradient(circle, var(--theme-copper) 0%, transparent 70%)" }}
                  />
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                    Engineering Philosophy
                  </span>
                  <p className="font-editorial italic text-2xl sm:text-3xl leading-[1.35] text-ink-light">
                    &ldquo;{profile.engineeringPhilosophy}&rdquo;
                  </p>
                </Reveal>
              ) : null}

              {profile.careerJourney ? (
                <Reveal className="pt-8 border-t border-border-dark space-y-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink-light">
                    Career Trajectory
                  </h3>
                  <p className="text-base leading-[1.84] text-ink-light-muted">
                    {profile.careerJourney}
                  </p>
                  <div className="pt-2">
                    <Magnetic strength={0.16}>
                      <Link
                        href="/experience"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-copper-light hover:text-ink-light transition-colors"
                      >
                        <span>Inspect Full Experience Timeline ({experiences.length} Roles)</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Magnetic>
                  </div>
                </Reveal>
              ) : null}

              {profile.entrepreneurialJourney ? (
                <Reveal className="pt-8 border-t border-border-dark space-y-4">
                  <div className="flex items-center gap-2.5 text-copper">
                    <Building2 className="w-5 h-5" />
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink-light">
                      Co-Founding CoderLala Technologies
                    </h3>
                  </div>
                  <p className="text-base leading-[1.84] text-ink-light-muted">
                    {profile.entrepreneurialJourney}
                  </p>
                  {profile.socialLinks.coderlala ? (
                    <div className="flex flex-wrap gap-5 pt-2 text-sm">
                      <a
                        href={profile.socialLinks.coderlala}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-copper-light hover:text-ink-light transition-colors"
                      >
                        <span>Visit coderlala.com</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      {profile.socialLinks.coderlalaTeam ? (
                        <a
                          href={profile.socialLinks.coderlalaTeam}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-ink-light-muted hover:text-copper-light transition-colors"
                        >
                          <span>Leadership Profile</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </Reveal>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Career Milestones & Credentials (Primary #07080B) */}
      <section className="bg-obsidian text-ink-light border-b border-border-dark surface-grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-28 space-y-20 relative z-10">
          {profile.milestones.length > 0 ? (
            <div className="space-y-10">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-copper">
                <span>02</span>
                <span className="w-10 h-[1px] bg-copper/50" />
                <span>Career Milestones</span>
              </div>

              <div className="divide-y divide-border-dark border-y border-border-dark">
                {profile.milestones.map((m, idx) => (
                  <Reveal
                    key={`${m.year}-${m.title}`}
                    delay={idx * 0.05}
                    className="group py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline hover:pl-2 transition-all duration-300"
                  >
                    <span className="md:col-span-2 font-editorial italic text-2xl sm:text-3xl text-copper-light">
                      {m.year}
                    </span>
                    <h3 className="md:col-span-4 font-display text-xl font-semibold text-ink-light group-hover:text-copper-light transition-colors">
                      {m.title}
                    </h3>
                    <p className="md:col-span-6 text-sm sm:text-base text-ink-light-muted leading-relaxed">
                      {m.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Interests as sleek editorial pills */}
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2.5 text-copper">
                <Sparkles className="w-4 h-4" />
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink-light">
                  Technical Focus &amp; Interests
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2.5 rounded-full border border-border-dark bg-surface text-sm text-ink-light/90 hover:border-copper/60 transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Education (shown when populated) & Certifications */}
            <Reveal delay={0.08} className="lg:col-span-6 space-y-10">
              {profile.education.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-copper">
                    <GraduationCap className="w-5 h-5" />
                    <h2 className="font-display text-2xl font-semibold text-ink-light">
                      Education
                    </h2>
                  </div>
                  <div className="divide-y divide-border-dark border-y border-border-dark">
                    {profile.education.map((edu, idx) => (
                      <div key={`${edu.institution}-${idx}`} className="py-5 space-y-1.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display font-semibold text-base text-ink-light">
                            {edu.degree}
                            {edu.field ? ` — ${edu.field}` : ""}
                          </h3>
                          {edu.startYear || edu.endYear ? (
                            <span className="font-mono text-xs text-copper">
                              {[edu.startYear, edu.endYear].filter(Boolean).join(" — ")}
                            </span>
                          ) : null}
                        </div>
                        <p className="text-sm text-ink-light-muted">
                          {edu.institution}
                          {edu.location ? ` · ${edu.location}` : ""}
                        </p>
                        {edu.description ? (
                          <p className="text-xs text-ink-light-muted/90 pt-1 leading-relaxed">
                            {edu.description}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {profile.certifications.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-copper">
                    <Award className="w-5 h-5" />
                    <h2 className="font-display text-2xl font-semibold text-ink-light">
                      Certifications &amp; Training
                    </h2>
                  </div>
                  <div className="divide-y divide-border-dark border-y border-border-dark">
                    {profile.certifications.map((cert, idx) => (
                      <div
                        key={`${cert.title}-${idx}`}
                        className="py-4 flex items-baseline justify-between gap-4"
                      >
                        <div>
                          <h3 className="font-display font-medium text-base text-ink-light">
                            {cert.title}
                          </h3>
                          <p className="text-sm text-ink-light-muted mt-0.5">{cert.issuer}</p>
                        </div>
                        {cert.year ? (
                          <span className="font-mono text-xs text-copper shrink-0">
                            {cert.year}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </Reveal>
          </div>
        </div>
      </section>

      <ContactCtaSection profile={profile} surface="charcoal" />
    </main>
  );
}
