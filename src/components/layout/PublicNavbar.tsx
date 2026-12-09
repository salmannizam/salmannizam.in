"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  ARCH_EASE,
  Magnetic,
  ScrollProgressRail,
} from "@/components/motion/MotionPrimitives";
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
}: {
  fullName: string;
  locationShort: string;
  email: string;
  linkedin?: string;
  github?: string;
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
            <span className="relative w-9 h-9 rounded-full border border-copper/50 bg-surface flex items-center justify-center font-editorial italic text-lg text-copper group-hover:bg-copper group-hover:text-obsidian group-hover:border-copper transition-all duration-300">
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

          {/* Center Pill Navigation */}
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
                  className={cn(
                    "relative px-3.5 py-1.5 text-[13px] font-medium transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-copper",
                    active ? "text-obsidian font-semibold" : "text-ink-light-muted hover:text-ink-light"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-copper"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle />

            <Magnetic strength={0.2} className="hidden sm:inline-block">
              <Link
                href="/contact"
                className="cta-sheen inline-flex items-center gap-2 px-4 py-2 rounded-full border border-copper/55 bg-copper/10 text-copper-light text-xs font-mono tracking-[0.14em] uppercase hover:bg-copper hover:text-obsidian hover:border-copper transition-all duration-300"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-dark bg-surface text-ink-light hover:border-copper transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.42, ease: ARCH_EASE }}
            className="fixed inset-0 z-40 lg:hidden bg-obsidian/98 backdrop-blur-2xl pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border-dark">
              {[{ label: "Home", href: "/" }, ...NAV_LINKS].map((item, idx) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.04, duration: 0.38, ease: ARCH_EASE }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-4 font-display text-3xl font-medium tracking-tight transition-colors",
                        active ? "text-copper" : "text-ink-light hover:text-copper-light"
                      )}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-ink-light-muted">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-copper/70" />
                    </Link>
                  </motion.div>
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
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
