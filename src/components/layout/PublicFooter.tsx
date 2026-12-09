import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import type { ProfileDTO, SettingsDTO } from "@/lib/defaults";
import { LiveIstClock } from "@/components/layout/LightweightUi";

export function PublicFooter({
  profile,
  settings,
}: {
  profile: ProfileDTO;
  settings: SettingsDTO;
}) {
  const year = new Date().getFullYear();

  const verifiedProfiles = [
    profile.socialLinks.linkedin
      ? { label: "LinkedIn", href: profile.socialLinks.linkedin }
      : null,
    profile.socialLinks.github
      ? { label: "GitHub", href: profile.socialLinks.github }
      : null,
    profile.socialLinks.medium
      ? { label: "Medium", href: profile.socialLinks.medium }
      : null,
    profile.socialLinks.coderlala
      ? { label: "CoderLala Technologies", href: profile.socialLinks.coderlala }
      : null,
    profile.socialLinks.coderlalaTeam
      ? { label: "CoderLala Leadership Profile", href: profile.socialLinks.coderlalaTeam }
      : null,
    profile.showInstagramPublicly && profile.socialLinks.instagram
      ? { label: "Instagram", href: profile.socialLinks.instagram }
      : null,
    profile.showTwitterPublicly && profile.socialLinks.twitter
      ? { label: "X / Twitter", href: profile.socialLinks.twitter }
      : null,
  ].filter((x): x is { label: string; href: string } => Boolean(x));

  return (
    <footer className="relative bg-obsidian text-ink-light border-t border-border-dark overflow-hidden surface-grain">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-border-dark">
          {/* Brand Identity */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-full border border-copper/55 bg-surface flex items-center justify-center font-editorial italic text-xl text-copper">
                SN
              </span>
              <div>
                <p className="font-display font-semibold text-lg tracking-tight text-ink-light">
                  {profile.fullName}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-copper">
                  Co-Founder &amp; Director · CoderLala Technologies
                </p>
              </div>
            </div>

            <p className="text-sm text-ink-light-muted leading-relaxed max-w-md">
              {settings.footerTagline}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-ink-light-muted pt-1">
              <span className="inline-flex items-center gap-1.5 text-ink-light/90">
                <MapPin className="w-3.5 h-3.5 text-copper" />
                {profile.location}
              </span>
              <span aria-hidden="true" className="text-ink-light-muted/50">·</span>
              <LiveIstClock className="text-teal-tech" />
            </div>
          </div>

          {/* Sitemap */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-light-muted">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Experience", href: "/experience" },
                { label: "Projects", href: "/projects" },
                { label: "Free Tools", href: "/tools" },
                { label: "Gallery", href: "/gallery" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-light/80 hover:text-copper transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools Hub & Top Categories */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-light-muted">
              Tools Platform
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "All Free Tools", href: "/tools" },
                { label: "Developer Tools", href: "/tools/developer-tools" },
                { label: "Database Tools", href: "/tools/database-tools" },
                { label: "Finance & EMI", href: "/tools/finance-tools" },
                { label: "Image & QR Tools", href: "/tools/image-tools" },
                { label: "Web & SEO Tools", href: "/tools/web-tools" },
                { label: "JSON Formatter", href: "/tools/json-formatter" },
                { label: "Privacy Policy", href: "/privacy" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ink-light/80 hover:text-copper transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Profiles */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-light-muted">
              Verified Profiles
            </h2>
            <ul className="space-y-2.5 text-sm">
              {verifiedProfiles.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-ink-light/80 hover:text-copper transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Inquiries */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-light-muted">
              Direct
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-ink-light hover:text-copper transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-copper shrink-0" />
                <span>{profile.email}</span>
              </a>
              {profile.showPhonePublicly && profile.phone ? (
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="block text-ink-light/80 hover:text-copper transition-colors"
                >
                  {profile.phone}
                </a>
              ) : null}
              <p className="text-xs text-ink-light-muted leading-relaxed">
                {settings.contactResponseTime}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-copper hover:text-copper-light transition-colors pt-1"
              >
                Start Inquiry
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Monumental Editorial Signature Watermark */}
        <div
          aria-hidden="true"
          className="pt-10 pb-6 select-none overflow-hidden"
        >
          <p className="font-display font-semibold tracking-[-0.05em] leading-[0.86] text-[clamp(2.8rem,10.5vw,9.5rem)] text-[var(--theme-watermark)] text-center whitespace-nowrap">
            SALMAN NIZAM
          </p>
        </div>

        <div className="pt-4 border-t border-border-dark/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-light-muted">
          <p>
            © {year} {profile.fullName}. Official personal brand website —{" "}
            <span className="text-ink-light/85">salmannizam.in</span>
          </p>
          <div className="flex items-center gap-5 font-mono">
            <Link href="/tools" className="hover:text-copper transition-colors">
              Tools
            </Link>
            <Link href="/privacy" className="hover:text-copper transition-colors">
              Privacy
            </Link>
            <Link href="/sitemap.xml" className="hover:text-copper transition-colors">
              Sitemap
            </Link>
            <Link href="/admin" className="hover:text-copper transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
