"use client";

import type { MouseEvent, ReactNode } from "react";
import { useRef } from "react";
import {
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";
export {
  ScrollProgressRail,
  LiveIstClock,
  VelocityMarquee,
  CopyEmailButton,
} from "@/components/layout/LightweightUi";
export { JsonLdScript } from "@/components/seo/JsonLdScript";

export const ARCH_EASE = [0.16, 1, 0.3, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** SEO-safe scroll-triggered rise animation (never leaves content stuck at opacity 0) */
export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={{ opacity: 1, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, delay, ease: ARCH_EASE }}
        className={className}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}

/** LCP-safe heading wrapper: immediate hero headings paint at 0ms without JS gating */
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
  if (reduced || immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={{ y: 18 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.6, delay, ease: ARCH_EASE }}
        className={className}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}

/** GPU-composited image reveal (zero non-composited clip-path, zero LCP delay on immediate hero media) */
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
  if (reduced || immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        initial={{ scale: 1.03 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, delay, ease: ARCH_EASE }}
        className={className}
      >
        {children}
      </m.div>
    </LazyMotion>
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
    <LazyMotion features={domAnimation}>
      <m.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={reduced ? undefined : { x: springX, y: springY }}
        className={cn("inline-block", className)}
      >
        {children}
      </m.div>
    </LazyMotion>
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
    <LazyMotion features={domAnimation}>
      <div ref={ref} className={className}>
        <m.div style={reduced ? undefined : { y }} className="w-full h-full">
          {children}
        </m.div>
      </div>
    </LazyMotion>
  );
}

/** Interactive spotlight surface following cursor smoothly using MotionValues (0 re-renders) */
export function CursorGlowContainer({
  children,
  className = "",
  glowColor = "color-mix(in srgb, var(--theme-copper) 13%, transparent)",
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
    <LazyMotion features={domAnimation}>
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative overflow-hidden ${className}`}
      >
        {!reduced ? (
          <m.div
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
    </LazyMotion>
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
    <LazyMotion features={domAnimation}>
      <m.div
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
      </m.div>
    </LazyMotion>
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
    <m.div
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
    </m.div>
  );
}
