"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ScrollProgressRail } from "@/components/layout/LightweightUi";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Tools", href: "/tools" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function PublicNavbar({
  fullName,
  locationShort,
  email,
  linkedin,
  github,
  medium,
}: {
  fullName: string;
  locationShort: string;
  email: string;
  linkedin?: string;
  github?: string;
  medium?: string;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <ScrollProgressRail />

      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-[padding,box-shadow,border-color] duration-300",
          scrolled
            ? "bg-obsidian/92 backdrop-blur-xl border-b border-border-dark py-3 theme-shadow-sm"
            : "bg-obsidian/78 backdrop-blur-md border-b border-border-dark/70 py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
            aria-label={`${fullName} — Homepage`}
          >
            <span className="relative w-9 h-9 rounded-full border border-copper/50 bg-surface flex items-center justify-center font-editorial italic text-lg text-copper group-hover:bg-copper group-hover:text-obsidian group-hover:border-copper transition-colors duration-200">
              SN
            </span>
            <span className="flex flex-col">
              <span className="font-display font-semibold text-sm sm:text-[15px] tracking-tight text-ink-light leading-none">
                {fullName}
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-light-muted mt-1 hidden sm:block">
                {locationShort}
              </span>
            </span>
          </Link>

          {/* Center Pill Navigation (Zero Motion JS + Direct WCAG-Contrast Active Background) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 px-2 py-1.5 rounded-full border border-border-dark bg-surface/90 backdrop-blur-md theme-shadow-sm"
          >
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "px-3.5 py-1.5 text-[13px] font-medium transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-copper",
                    active
                      ? "bg-copper text-obsidian font-semibold"
                      : "text-ink-light-muted hover:text-ink-light"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle />

            <Link
              href="/contact"
              className="cta-sheen hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-copper/55 bg-copper/10 text-copper-light text-xs font-mono tracking-[0.14em] uppercase hover:bg-copper hover:text-obsidian hover:border-copper transition-colors duration-200"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-dark bg-surface text-ink-light hover:border-copper transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* GPU-composited mobile navigation overlay (zero clip-path, zero Motion JS) */}
      {mobileOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-40 lg:hidden bg-obsidian/98 backdrop-blur-2xl pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border-dark">
            {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((item, idx) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between py-4 font-display text-3xl font-medium tracking-tight transition-colors",
                    active ? "text-copper" : "text-ink-light hover:text-copper-light"
                  )}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-ink-light-muted">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-copper/70" aria-hidden="true" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 border-t border-border-dark space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-copper">
              Direct · {locationShort}
            </div>
            <a
              href={`mailto:${email}`}
              className="block font-display text-lg text-ink-light hover:text-copper transition-colors"
            >
              {email}
            </a>
            <div className="flex flex-wrap gap-5 pt-1 text-sm text-ink-light-muted">
              {linkedin ? (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-copper transition-colors"
                >
                  LinkedIn ↗
                </a>
              ) : null}
              {github ? (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-copper transition-colors"
                >
                  GitHub ↗
                </a>
              ) : null}
              {medium ? (
                <a
                  href={medium}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="hover:text-copper transition-colors"
                >
                  Medium ↗
                </a>
              ) : null}
              <a
                href="https://coderlala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-copper transition-colors"
              >
                CoderLala ↗
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
