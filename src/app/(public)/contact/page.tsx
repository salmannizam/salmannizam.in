import type { Metadata } from "next";
import {
  ArrowUpRight,
  Building2,
  Clock,
  Github,
  Linkedin,
  MapPin,
  Phone,
} from "lucide-react";
import { getSiteProfile, getSiteSettings } from "@/lib/data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLdScript } from "@/components/seo/JsonLdScript";
import { LiveIstClock } from "@/components/layout/LightweightUi";
import {
  CopyEmailButton,
  CursorGlowContainer,
  MaskedLine,
} from "@/components/motion/MotionPrimitives";
import { ContactForm } from "@/components/contact/ContactForm";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildPageMetadata({
    title: "Contact Salman Nizam — Architecture & Product Inquiries",
    description:
      "Connect with Salman Nizam in Gurugram, India for software architecture, full-stack SaaS product builds, and partnerships via CoderLala Technologies.",
    path: "/contact",
    settings,
  });
}

export default async function ContactPage() {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()]);

  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
    settings.canonicalUrl
  );

  return (
    <main>
      <JsonLdScript data={breadcrumbSchema} />

      <section className="bg-obsidian text-ink-light surface-grain border-b border-border-dark">
        <CursorGlowContainer className="bg-arch-grid-dark">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-20 md:pt-16 md:pb-24">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8 space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
                  Start a Conversation
                </p>
                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.04em] leading-[0.98]">
                  <MaskedLine immediate>
                    <span>Let&apos;s build something</span>
                  </MaskedLine>
                  <MaskedLine immediate delay={0.1}>
                    <span className="font-editorial italic font-normal text-copper-light">
                      meaningful.
                    </span>
                  </MaskedLine>
                </h1>
              </div>
              <div className="lg:col-span-4 space-y-3">
                <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed">
                  Reach out for software architecture consulting, custom SaaS or B2B product
                  development, technical partnerships, or speaking invitations.
                </p>
                <LiveIstClock className="inline-block font-mono text-xs text-teal-tech" />
              </div>
            </div>
          </div>
        </CursorGlowContainer>
      </section>

      <section className="bg-charcoal text-ink-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Direct Channels */}
            <aside className="lg:col-span-5 space-y-8">
              <div className="space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                  Direct Channels
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-light">
                  Reach Salman Directly
                </h2>
                <CopyEmailButton email={profile.email} />
              </div>

              <div className="divide-y divide-border-dark border-y border-border-dark text-sm">
                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-copper shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">
                      Location
                    </p>
                    <p className="font-medium text-ink-light mt-0.5">{profile.location}</p>
                  </div>
                </div>

                {profile.showPhonePublicly && profile.phone ? (
                  <div className="py-4 flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-copper shrink-0 mt-1" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">
                        Phone
                      </p>
                      <a
                        href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                        className="font-medium text-ink-light hover:text-copper-light transition-colors mt-0.5 block"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                ) : null}

                <div className="py-4 flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-copper shrink-0 mt-1" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">
                      Response Window
                    </p>
                    <p className="text-ink-light-muted mt-0.5">{settings.contactResponseTime}</p>
                  </div>
                </div>
              </div>

              {profile.isAvailable && profile.availabilityStatus ? (
                <div className="p-5 rounded-xl border border-teal-tech/30 bg-surface flex items-start gap-3">
                  <span className="mt-1.5 w-2.5 h-2.5 rounded-full bg-teal-tech shrink-0" />
                  <div className="text-xs leading-relaxed">
                    <p className="font-mono uppercase tracking-wider text-teal-tech font-semibold">
                      Availability
                    </p>
                    <p className="mt-1 text-ink-light-muted">{profile.availabilityStatus}</p>
                  </div>
                </div>
              ) : null}

              {/* Verified Online Profiles */}
              <div className="rounded-2xl border border-border-dark bg-surface text-ink-light p-6 sm:p-7 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
                  Verified Profiles
                </p>
                <div className="space-y-2.5 text-sm">
                  {profile.socialLinks.linkedin ? (
                    <a
                      href={profile.socialLinks.linkedin}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="group flex items-center justify-between p-3.5 rounded-xl border border-border-dark bg-charcoal hover:border-copper transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Linkedin className="w-4 h-4 text-copper" />
                        <span>LinkedIn</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-ink-light-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper" />
                    </a>
                  ) : null}

                  {profile.socialLinks.github ? (
                    <a
                      href={profile.socialLinks.github}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="group flex items-center justify-between p-3.5 rounded-xl border border-border-dark bg-charcoal hover:border-copper transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Github className="w-4 h-4 text-copper" />
                        <span>GitHub (@salmannizam)</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-ink-light-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper" />
                    </a>
                  ) : null}

                  {profile.socialLinks.medium ? (
                    <a
                      href={profile.socialLinks.medium}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="group flex items-center justify-between p-3.5 rounded-xl border border-border-dark bg-charcoal hover:border-copper transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-4 h-4 text-copper"
                          aria-hidden="true"
                        >
                          <circle cx="6.5" cy="12" r="5.5" />
                          <ellipse cx="15.8" cy="12" rx="2.75" ry="5.15" />
                          <ellipse cx="21.05" cy="12" rx="1.15" ry="4.55" />
                        </svg>
                        <span>Medium (@salmannizam)</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-ink-light-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper" />
                    </a>
                  ) : null}

                  {profile.socialLinks.coderlala ? (
                    <a
                      href={profile.socialLinks.coderlala}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="group flex items-center justify-between p-3.5 rounded-xl border border-border-dark bg-charcoal hover:border-copper transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Building2 className="w-4 h-4 text-copper" />
                        <span>CoderLala Technologies</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-ink-light-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper" />
                    </a>
                  ) : null}

                  {profile.showInstagramPublicly && profile.socialLinks.instagram ? (
                    <a
                      href={profile.socialLinks.instagram}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="group flex items-center justify-between p-3.5 rounded-xl border border-border-dark bg-charcoal hover:border-copper transition-colors"
                    >
                      <span>Instagram</span>
                      <ArrowUpRight className="w-4 h-4 text-ink-light-muted" />
                    </a>
                  ) : null}
                </div>
              </div>
            </aside>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
