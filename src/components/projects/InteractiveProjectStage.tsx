"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUp,
  Cpu,
  Database,
  GripVertical,
  Layers,
  Plane,
  Bus,
  TrainFront,
  Wallet,
  Webhook,
  Activity,
} from "lucide-react";
import type { ProjectDTO } from "@/lib/defaults";
import { ARCH_EASE } from "@/components/motion/MotionPrimitives";

/**
 * Interactive bespoke visual showcase stage for every project.
 * Uses the unified 3-tier dark elevation system (#151A24 surface frame → #0E1117 modules → #07080B controls)
 * so every showcase reads with crisp depth on both #07080B and #0E1117 page sections.
 */
export function InteractiveProjectStage({
  project,
  index,
  isDetailPage = false,
}: {
  project: ProjectDTO;
  index: number;
  isDetailPage?: boolean;
}) {
  if (project.coverImage) {
    return (
      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-border-dark bg-surface group/img theme-shadow-lg">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 640px"
          className="object-cover transition-transform duration-700 ease-out group-hover/img:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/15 pointer-events-none" />
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface/92 backdrop-blur-md border border-border-dark font-mono text-[10px] uppercase tracking-[0.18em] text-copper">
          0{index + 1} · {project.category}
        </div>
      </div>
    );
  }

  if (project.slug === "saarthii-b2b-platform") {
    return <SaarthiiTopologyStage isDetailPage={isDetailPage} />;
  }
  if (project.slug === "coderlala-crm") {
    return <CoderLalaCrmPipelineStage isDetailPage={isDetailPage} />;
  }
  if (project.slug === "gripflow") {
    return <GripflowInteractiveStage isDetailPage={isDetailPage} />;
  }
  if (project.slug === "travel-iq") {
    return <TravelIqAggregatorStage isDetailPage={isDetailPage} />;
  }

  return <GenericArchitectureStage project={project} index={index} isDetailPage={isDetailPage} />;
}

function SaarthiiTopologyStage({ isDetailPage }: { isDetailPage: boolean }) {
  const [activeNode, setActiveNode] = useState<"air" | "bus" | "rail" | "pay">("air");

  const nodes = [
    {
      id: "air" as const,
      label: "Air Engine",
      sub: "air.saarthii.co.in",
      metric: "Real-Time Fare & PNR",
      icon: Plane,
    },
    {
      id: "bus" as const,
      label: "Bus Network",
      sub: "bus.saarthii.co.in",
      metric: "Multi-Operator Seat Map",
      icon: Bus,
    },
    {
      id: "rail" as const,
      label: "Rail Core",
      sub: "Unified Booking API",
      metric: "High-Throughput Inventory",
      icon: TrainFront,
    },
    {
      id: "pay" as const,
      label: "Multi-Gateway",
      sub: "wallet.saarthii.co.in",
      metric: "Atomic Ledger Reconciliation",
      icon: Wallet,
    },
  ];

  const active = nodes.find((n) => n.id === activeNode) || nodes[0];

  return (
    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-border-dark bg-surface bg-arch-grid-dark p-5 sm:p-7 flex flex-col justify-between text-ink-light select-none theme-shadow-lg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-16 blur-3xl"
        style={{ background: "radial-gradient(circle, #D99B58 0%, transparent 70%)" }}
      />

      <div className="relative flex items-center justify-between gap-3 border-b border-border-dark pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-teal-tech animate-pulse" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-copper">
            SYS-01 · SAARTHII B2B TRANSACTION HUB
          </span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-charcoal border border-border-dark text-teal-tech">
          AWS · DOCKER · REDIS
        </span>
      </div>

      {/* Central Hub + Interactive Verticals */}
      <div className="relative my-auto py-3 grid grid-cols-12 gap-3 sm:gap-4 items-center">
        {/* Core Ledger Node */}
        <div className="col-span-5 rounded-lg border border-copper/45 bg-charcoal p-3.5 sm:p-4 space-y-2 theme-shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-copper">
              Core Hub
            </span>
            <Database className="w-3.5 h-3.5 text-copper" />
          </div>
          <p className="font-display font-semibold text-sm sm:text-base text-ink-light leading-tight">
            Central B2B Wallet
          </p>
          <p className="font-mono text-[10px] text-ink-light-muted">
            NestJS · MongoDB · Redis
          </p>
          <div className="pt-1.5 border-t border-border-dark text-[10px] font-mono text-teal-tech truncate">
            ↳ {active.metric}
          </div>
        </div>

        {/* Animated Signal Connectors */}
        <div className="col-span-2 flex items-center justify-center" aria-hidden="true">
          <svg viewBox="0 0 80 120" className="w-full h-24 overflow-visible">
            <path
              d="M0 60 C 30 60, 40 16, 80 16"
              fill="none"
              stroke={activeNode === "air" ? "var(--theme-copper)" : "var(--theme-svg-muted)"}
              strokeWidth={activeNode === "air" ? 2 : 1.2}
              className={activeNode === "air" ? "svg-flow-line" : ""}
            />
            <path
              d="M0 60 C 30 60, 40 46, 80 46"
              fill="none"
              stroke={activeNode === "bus" ? "var(--theme-copper)" : "var(--theme-svg-muted)"}
              strokeWidth={activeNode === "bus" ? 2 : 1.2}
              className={activeNode === "bus" ? "svg-flow-line" : ""}
            />
            <path
              d="M0 60 C 30 60, 40 76, 80 76"
              fill="none"
              stroke={activeNode === "rail" ? "var(--theme-copper)" : "var(--theme-svg-muted)"}
              strokeWidth={activeNode === "rail" ? 2 : 1.2}
              className={activeNode === "rail" ? "svg-flow-line" : ""}
            />
            <path
              d="M0 60 C 30 60, 40 106, 80 106"
              fill="none"
              stroke={activeNode === "pay" ? "var(--theme-copper)" : "var(--theme-svg-muted)"}
              strokeWidth={activeNode === "pay" ? 2 : 1.2}
              className={activeNode === "pay" ? "svg-flow-line" : ""}
            />
          </svg>
        </div>

        {/* Selectable Transport & Payment Verticals */}
        <div className="col-span-5 space-y-1.5">
          {nodes.map((node) => {
            const Icon = node.icon;
            const selected = node.id === activeNode;
            return (
              <button
                key={node.id}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setActiveNode(node.id);
                }}
                onMouseEnter={() => setActiveNode(node.id)}
                className={`w-full text-left px-2.5 py-1.5 rounded-md border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                  selected
                    ? "border-copper bg-copper/15 text-ink-light"
                    : "border-border-dark bg-charcoal text-ink-light-muted hover:border-copper/45 hover:text-ink-light"
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${selected ? "text-copper" : "opacity-70"}`} />
                  <span className="font-mono text-[10px] sm:text-[11px] truncate">{node.label}</span>
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    selected ? "bg-copper" : "bg-border-dark"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-ink-light-muted border-t border-border-dark pt-3">
        <span>Hover or click modules to trace transaction flow</span>
        <span className="text-copper-light">
          {isDetailPage ? "Verified System Topology" : "Explore Case Study →"}
        </span>
      </div>
    </div>
  );
}

function CoderLalaCrmPipelineStage({ isDetailPage }: { isDetailPage: boolean }) {
  const stages = [
    { label: "Next.js Portal", sub: "Real-Time UI", badge: "EDGE" },
    { label: "NestJS Services", sub: "Domain APIs", badge: "CORE" },
    { label: "RabbitMQ Broker", sub: "Async Workers", badge: "QUEUE" },
    { label: "Redis + MongoDB", sub: "Hot Cache & Store", badge: "DATA" },
  ];

  return (
    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-border-dark bg-surface bg-arch-grid-dark p-5 sm:p-7 flex flex-col justify-between text-ink-light theme-shadow-lg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full opacity-14 blur-3xl"
        style={{ background: "radial-gradient(circle, #56B2B5 0%, transparent 70%)" }}
      />

      <div className="relative flex items-center justify-between gap-3 border-b border-border-dark pb-3.5">
        <div className="flex items-center gap-2.5">
          <Activity className="w-3.5 h-3.5 text-teal-tech" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-copper">
            SYS-02 · EVENT-DRIVEN CRM PIPELINE
          </span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-charcoal border border-border-dark text-ink-light-muted">
          crm.coderlala.com
        </span>
      </div>

      <div className="relative my-auto py-4 space-y-4">
        <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {stages.map((st, idx) => (
            <motion.div
              key={st.label}
              initial={{ y: 8 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ delay: idx * 0.08, duration: 0.45, ease: ARCH_EASE }}
              className="rounded-lg border border-border-dark bg-charcoal p-3 flex flex-col justify-between gap-2 hover:border-copper/60 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-teal-tech tracking-wider">
                  0{idx + 1} · {st.badge}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-copper/80" />
              </div>
              <div>
                <p className="font-display font-semibold text-xs sm:text-[13px] text-ink-light leading-snug">
                  {st.label}
                </p>
                <p className="font-mono text-[10px] text-ink-light-muted mt-0.5">{st.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="rounded-lg border border-border-dark bg-charcoal/90 px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono text-[10px] text-ink-light-muted min-w-0">
            <Layers className="w-3.5 h-3.5 text-copper shrink-0" />
            <span className="truncate">
              PUB/SUB: lead.created → worker.notify → cache.invalidate
            </span>
          </div>
          <span className="font-mono text-[10px] text-teal-tech shrink-0">DOCKERIZED</span>
        </div>
      </div>

      <div className="relative flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-ink-light-muted border-t border-border-dark pt-3">
        <span>Decoupled microservices · Horizontal scaling</span>
        <span className="text-copper-light">
          {isDetailPage ? "Verified Microservices Spec" : "Explore Case Study →"}
        </span>
      </div>
    </div>
  );
}

/** Live interactive reorderable demo right inside Gripflow's project preview */
function GripflowInteractiveStage({ isDetailPage }: { isDetailPage: boolean }) {
  const [tasks, setTasks] = useState([
    { id: "k1", title: "Sortable Kanban Columns", tag: "Keyboard + Touch" },
    { id: "k2", title: "Nested Tree Structures", tag: "ARIA Accessible" },
    { id: "k3", title: "Optimistic Grid Reorder", tag: "Headless TS" },
  ]);

  const move = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= tasks.length) return;
    const next = [...tasks];
    [next[idx], next[target]] = [next[target], next[idx]];
    setTasks(next);
  };

  return (
    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-border-dark bg-surface bg-arch-grid-dark p-5 sm:p-7 flex flex-col justify-between text-ink-light theme-shadow-lg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/3 w-72 h-72 rounded-full opacity-14 blur-3xl"
        style={{ background: "radial-gradient(circle, #D99B58 0%, transparent 70%)" }}
      />

      <div className="relative flex items-center justify-between gap-3 border-b border-border-dark pb-3.5">
        <div className="flex items-center gap-2">
          <GripVertical className="w-4 h-4 text-copper" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-copper">
            OSS-03 · GRIPFLOW INTERACTIVE PREVIEW
          </span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-charcoal border border-border-dark text-teal-tech">
          MIT · TYPESCRIPT
        </span>
      </div>

      <div className="relative my-auto py-2 space-y-2">
        {tasks.map((item, idx) => (
          <motion.div
            key={item.id}
            layout
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-border-dark bg-charcoal hover:border-copper/60 transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <GripVertical className="w-4 h-4 text-copper/80 shrink-0" />
              <div className="min-w-0">
                <p className="font-display text-xs sm:text-sm font-medium text-ink-light truncate">
                  {item.title}
                </p>
                <p className="font-mono text-[10px] text-ink-light-muted">{item.tag}</p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label={`Move ${item.title} up`}
                disabled={idx === 0}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  move(idx, -1);
                }}
                className="p-1.5 rounded border border-border-dark bg-obsidian text-ink-light hover:border-copper disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="w-3 h-3" />
              </button>
              <button
                type="button"
                aria-label={`Move ${item.title} down`}
                disabled={idx === tasks.length - 1}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  move(idx, 1);
                }}
                className="p-1.5 rounded border border-border-dark bg-obsidian text-ink-light hover:border-copper disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-ink-light-muted border-t border-border-dark pt-3">
        <span>Try reordering items live · Zero style lock-in</span>
        <span className="text-copper-light">
          {isDetailPage ? "Open-Source Library" : "Inspect Repository →"}
        </span>
      </div>
    </div>
  );
}

function TravelIqAggregatorStage({ isDetailPage }: { isDetailPage: boolean }) {
  const providers = [
    { name: "IRCTC Rail API", role: "Live Seat Availability & Booking" },
    { name: "RedBus Supplier API", role: "Intercity Bus Inventory Sync" },
    { name: "TBO Travel API", role: "Flight & Travel Fare Feeds" },
  ];

  return (
    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-border-dark bg-surface bg-arch-grid-dark p-5 sm:p-7 flex flex-col justify-between text-ink-light theme-shadow-lg">
      <div className="relative flex items-center justify-between gap-3 border-b border-border-dark pb-3.5">
        <div className="flex items-center gap-2">
          <Webhook className="w-3.5 h-3.5 text-copper" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-copper">
            SYS-04 · MULTI-SUPPLIER BOOKING ENGINE
          </span>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-charcoal border border-border-dark text-teal-tech">
          REAL-TIME API
        </span>
      </div>

      <div className="relative my-auto py-3 space-y-2.5">
        {providers.map((p, idx) => (
          <div
            key={p.name}
            className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg border border-border-dark bg-charcoal"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] text-copper">0{idx + 1}</span>
              <div>
                <p className="font-display font-medium text-xs sm:text-sm text-ink-light">
                  {p.name}
                </p>
                <p className="font-mono text-[10px] text-ink-light-muted">{p.role}</p>
              </div>
            </div>
            <span className="font-mono text-[10px] text-teal-tech">NORMALIZED</span>
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-ink-light-muted border-t border-border-dark pt-3">
        <span>Unified backend adapters &amp; booking automation</span>
        <span className="text-copper-light">
          {isDetailPage ? "Verified Integration Architecture" : "Explore Case Study →"}
        </span>
      </div>
    </div>
  );
}

function GenericArchitectureStage({
  project,
  index,
  isDetailPage,
}: {
  project: ProjectDTO;
  index: number;
  isDetailPage: boolean;
}) {
  return (
    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-border-dark bg-surface bg-arch-grid-dark p-6 sm:p-7 flex flex-col justify-between text-ink-light theme-shadow-lg">
      <div className="flex items-center justify-between gap-4 border-b border-border-dark pb-3.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
          SYS-0{index + 1} · {project.category}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-teal-tech">
          <Cpu className="w-3.5 h-3.5" />
          Production Spec
        </span>
      </div>
      <div className="my-auto py-4 space-y-3">
        <div className="font-display text-xl font-semibold text-ink-light tracking-tight">
          {project.title}
        </div>
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-md border border-border-dark bg-charcoal font-mono text-[11px] text-ink-light/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px] font-mono text-ink-light-muted border-t border-border-dark pt-3">
        <span>Architecture &amp; Case Overview</span>
        <span className="text-copper-light">
          {isDetailPage ? "Verified Technical Spec" : "Explore Case Study →"}
        </span>
      </div>
    </div>
  );
}
