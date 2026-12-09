"use client";

import { useState, type ReactNode } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Download, RotateCcw } from "lucide-react";
import { copyToClipboard, downloadTextFile } from "@/features/tools/utils/clipboard";
import { cn } from "@/lib/utils";

export const INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-xl border border-border-dark bg-charcoal text-sm text-ink-light placeholder:text-ink-light-muted/60 focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20 transition-colors";

export const MONO_TEXTAREA_CLASS =
  "w-full px-4 py-3.5 rounded-xl border border-border-dark bg-charcoal dark:bg-obsidian text-[13px] font-mono text-ink-light placeholder:text-ink-light-muted/55 leading-relaxed focus:outline-none focus:border-copper focus:ring-2 focus:ring-copper/20 transition-colors resize-y";

export const LABEL_CLASS =
  "block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-light-muted mb-1.5";

export function ToolButton({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
  type = "button",
  title,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit";
  title?: string;
}) {
  return (
    <button
      type={type}
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-copper",
        variant === "primary" &&
          "bg-copper text-obsidian font-semibold hover:bg-copper-light shadow-md shadow-copper/10",
        variant === "secondary" &&
          "border border-border-dark bg-charcoal text-ink-light hover:border-copper/70 hover:bg-surface-elevated",
        variant === "ghost" &&
          "text-ink-light-muted hover:text-ink-light hover:bg-charcoal",
        className
      )}
    >
      {children}
    </button>
  );
}

export function CopyButton({
  text,
  label = "Copy",
  toolSlug,
  category,
  className = "",
}: {
  text: string;
  label?: string;
  toolSlug?: string;
  category?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(text, { toolSlug, category, label });
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <ToolButton
      variant="secondary"
      disabled={!text}
      onClick={() => void handleCopy()}
      className={className}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-teal-tech" />
          <span className="text-teal-tech">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-copper" />
          <span>{label}</span>
        </>
      )}
    </ToolButton>
  );
}

export function DownloadButton({
  content,
  filename,
  mimeType = "text/plain;charset=utf-8",
  label = "Download",
  toolSlug,
  category,
  className = "",
}: {
  content: string;
  filename: string;
  mimeType?: string;
  label?: string;
  toolSlug?: string;
  category?: string;
  className?: string;
}) {
  return (
    <ToolButton
      variant="secondary"
      disabled={!content}
      onClick={() => downloadTextFile(content, filename, mimeType, { toolSlug, category })}
      className={className}
    >
      <Download className="w-3.5 h-3.5 text-copper" />
      <span>{label}</span>
    </ToolButton>
  );
}

export function ResetButton({ onClick, label = "Reset" }: { onClick: () => void; label?: string }) {
  return (
    <ToolButton variant="ghost" onClick={onClick}>
      <RotateCcw className="w-3.5 h-3.5" />
      <span>{label}</span>
    </ToolButton>
  );
}

export function ToolStat({
  label,
  value,
  sub,
  accent = "default",
}: {
  label: string;
  value: string | number;
  sub?: string;
  accent?: "default" | "copper" | "teal";
}) {
  return (
    <div className="rounded-xl border border-border-dark bg-charcoal p-4 space-y-1">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-light-muted">
        {label}
      </p>
      <p
        className={cn(
          "font-display text-xl sm:text-2xl font-semibold tracking-tight break-words",
          accent === "copper"
            ? "text-copper-light"
            : accent === "teal"
              ? "text-teal-tech"
              : "text-ink-light"
        )}
      >
        {value}
      </p>
      {sub ? <p className="text-xs text-ink-light-muted">{sub}</p> : null}
    </div>
  );
}

export function ToolAlert({
  type,
  message,
}: {
  type: "error" | "success" | "info";
  message: string;
}) {
  if (!message) return null;
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={cn(
        "p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed",
        type === "error" && "border-[var(--theme-danger-border)] bg-[var(--theme-danger-bg)] text-[var(--theme-danger-text)]",
        type === "success" && "border-teal-tech/35 bg-teal-tech/10 text-ink-light",
        type === "info" && "border-copper/35 bg-copper/10 text-ink-light"
      )}
    >
      {type === "error" ? (
        <AlertCircle className="w-4 h-4 text-[var(--theme-danger-text)] shrink-0 mt-0.5" />
      ) : (
        <CheckCircle2
          className={cn(
            "w-4 h-4 shrink-0 mt-0.5",
            type === "success" ? "text-teal-tech" : "text-copper"
          )}
        />
      )}
      <span className="break-words min-w-0">{message}</span>
    </div>
  );
}

export function ToolTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { id: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl border border-border-dark bg-charcoal"
    >
      {tabs.map((tab) => {
        const active = value === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              "px-3.5 py-2 rounded-lg text-xs font-mono tracking-wide transition-all cursor-pointer",
              active
                ? "bg-copper text-obsidian font-semibold"
                : "text-ink-light-muted hover:text-ink-light"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
