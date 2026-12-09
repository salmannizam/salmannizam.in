"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Zero-dependency GPU-composited scroll progress rail (0 KB animation library cost) */
export function ScrollProgressRail() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const next = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setProgress(next);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{ transform: `scaleX(${progress})`, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-copper via-copper-light to-teal-tech z-[60] pointer-events-none will-change-transform"
    />
  );
}

/** Live Gurugram India Standard Time indicator (zero animation library dependency) */
export function LiveIstClock({ className = "" }: { className?: string }) {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTimeStr(`${formatted.toUpperCase()} IST`);
      } catch {
        setTimeStr("IST · UTC+5:30");
      }
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  return <span className={className}>{timeStr || "IST · UTC+5:30"}</span>;
}

/** Smooth continuous editorial marquee ribbon (pure GPU CSS animation) */
export function VelocityMarquee({
  items,
  reverse = false,
  className = "",
}: {
  items: string[];
  reverse?: boolean;
  dark?: boolean;
  className?: string;
}) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`marquee-container overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <div className={reverse ? "marquee-track-reverse" : "marquee-track"}>
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-6 pr-6 whitespace-nowrap text-ink-light/85"
          >
            <span className="font-display text-sm sm:text-base tracking-[-0.01em] font-medium">
              {label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-copper/80 shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Click-to-copy email interactive pill (zero animation library dependency) */
export function CopyEmailButton({
  email,
}: {
  email: string;
  theme?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      className="group inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full border border-border-dark bg-surface text-ink-light text-sm font-medium hover:border-copper/75 hover:bg-surface-elevated transition-all duration-200 cursor-pointer"
    >
      <span className="font-mono text-xs sm:text-sm">{email}</span>
      <span
        className={`inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full transition-colors ${
          copied
            ? "bg-teal-tech/20 text-teal-tech"
            : "bg-charcoal text-copper-light group-hover:bg-copper group-hover:text-obsidian"
        }`}
      >
        {copied ? (
          <>
            <Check className="w-3 h-3" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="w-3 h-3" aria-hidden="true" />
            Copy
          </>
        )}
      </span>
    </button>
  );
}
