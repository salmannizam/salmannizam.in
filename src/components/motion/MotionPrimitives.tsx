"use client";

import type { MouseEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export const ARCH_EASE = [0.16, 1, 0.3, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Smooth thin copper scroll progress indicator fixed at top of viewport */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0%" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-copper via-copper-light to-teal-tech z-[60] pointer-events-none"
    />
  );
}

/** SEO-safe scroll-triggered rise animation (never leaves content stuck at opacity 0) */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 1, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, delay, ease: ARCH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** True Awwwards editorial masked-line text reveal for Hero/headers + clip-safe scroll rise for multi-line section headings */
export function MaskedLine({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <div className={cn("overflow-hidden pb-2 -mb-2", className)}>
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.78, delay, ease: ARCH_EASE }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ y: 22 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.68, delay, ease: ARCH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Editorial image curtain unmasking + gentle scale settle */
export function ImageCurtainReveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(0% 0% 10% 0% round 8px)", scale: 1.05 }}
      {...(immediate
        ? { animate: { clipPath: "inset(0% 0% 0% 0% round 8px)", scale: 1 } }
        : {
            whileInView: { clipPath: "inset(0% 0% 0% 0% round 8px)", scale: 1 },
            viewport: { once: true, amount: "some" },
          })}
      transition={{ duration: 0.9, delay, ease: ARCH_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Magnetic spring wrapper for primary CTAs & icon buttons (desktop pointer-fine only) */
export function Magnetic({
  children,
  strength = 0.24,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduced ? undefined : { x: springX, y: springY }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  offset = 24,
  className = "",
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduced ? undefined : { y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Interactive spotlight surface following cursor smoothly using MotionValues (0 re-renders) */
export function CursorGlowContainer({
  children,
  className = "",
  glowColor = "rgba(217, 155, 88, 0.13)",
}: {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-600);
    mouseY.set(-600);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {!reduced ? (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothX,
            y: smoothY,
            background: `radial-gradient(460px circle, ${glowColor} 0%, transparent 70%)`,
          }}
          className="pointer-events-none absolute -top-[230px] -left-[230px] w-[460px] h-[460px] rounded-full z-0"
        />
      ) : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/** Smooth continuous editorial marquee ribbon */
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

/** Live Gurugram India Standard Time indicator */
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

/** Click-to-copy email interactive pill with crisp feedback */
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
            <Check className="w-3 h-3" />
            Copied
          </>
        ) : (
          <>
            <Copy className="w-3 h-3" />
            Copy
          </>
        )}
      </span>
    </button>
  );
}

export function StaggerContainer({
  children,
  className = "",
  stagger = 0.06,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 1, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: ARCH_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
