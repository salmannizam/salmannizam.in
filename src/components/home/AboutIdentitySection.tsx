import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProfileDTO } from "@/lib/defaults";
import { Magnetic, MaskedLine, Reveal } from "@/components/motion/MotionPrimitives";

export function AboutIdentitySection({ profile }: { profile: ProfileDTO }) {
  const editorialPillars = [
    {
      num: "01",
      title: "Backend & Distributed Architecture",
      detail:
        "Modular NestJS and Node.js services, MongoDB & Redis optimization, and event-driven RabbitMQ/Kafka systems engineered for real operational concurrency.",
    },
    {
      num: "02",
      title: "Founder & Product Ownership",
      detail:
        "As Co-Founder & Director at CoderLala Technologies, taking commercial platforms from architecture blueprint and MVP through sustained production reliability.",
    },
    {
      num: "03",
      title: "Cloud & DevOps Engineering",
      detail:
        "AWS infrastructure, Docker containerization, Kubernetes orchestration, Terraform IaC, and Prometheus/Grafana observability built into every release.",
    },
  ];

  return (
    <section
      id="about-salman"
      className="bg-charcoal text-ink-light border-b border-border-dark scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32 space-y-16">
        {/* Section Index Rail */}
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-border-dark">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper">
            <span>01</span>
            <span className="w-10 h-[1px] bg-copper/45" />
            <span>Identity &amp; Philosophy</span>
          </div>
          <span className="font-mono text-xs text-ink-light-muted hidden sm:inline">
            {profile.location}
          </span>
        </div>

        {/* Monumental Editorial Statement */}
        <div className="max-w-5xl">
          <MaskedLine>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.6rem] font-semibold tracking-[-0.035em] leading-[1.06] text-ink-light">
              Software engineering anchored in{" "}
              <span className="font-editorial italic font-normal text-copper-light">
                architectural clarity
              </span>{" "}
              and founder accountability.
            </h2>
          </MaskedLine>
        </div>

        {/* Asymmetric Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-copper leading-relaxed">
              {profile.professionalTitle}
            </p>
            <div className="space-y-5 text-base sm:text-[1.0625rem] leading-[1.82] text-ink-light-muted">
              {profile.fullBio.slice(0, 2).map((para, i) => (
                <p key={i} className={i === 0 ? "text-ink-light/95" : ""}>
                  {para}
                </p>
              ))}
            </div>
            <div className="pt-3 flex flex-wrap items-center gap-5">
              <Magnetic strength={0.18}>
                <Link
                  href="/about"
                  className="cta-sheen group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-copper/50 bg-surface text-ink-light text-sm font-medium hover:bg-copper hover:text-obsidian hover:border-copper transition-all duration-300"
                >
                  <span>Read Full Biography</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              {profile.socialLinks.coderlala ? (
                <a
                  href={profile.socialLinks.coderlala}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-light-muted hover:text-copper-light transition-colors"
                >
                  <span>CoderLala Technologies</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : null}
            </div>
          </Reveal>

          {/* Editorial Numbered Hairline Ledger */}
          <div className="lg:col-span-7 divide-y divide-border-dark border-y border-border-dark">
            {editorialPillars.map((pillar, idx) => (
              <Reveal
                key={pillar.num}
                delay={idx * 0.06}
                className="group py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline hover:pl-2 transition-all duration-300"
              >
                <span className="sm:col-span-2 font-editorial italic text-3xl sm:text-4xl text-copper/80 group-hover:text-copper-light transition-colors">
                  {pillar.num}
                </span>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink-light group-hover:text-copper-light transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
