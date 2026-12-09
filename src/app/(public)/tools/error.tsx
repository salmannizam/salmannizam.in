"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";

export default function ToolsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-[70vh] bg-obsidian text-ink-light bg-arch-grid-dark flex items-center justify-center px-5 py-20">
      <div className="max-w-lg w-full rounded-2xl border border-border-dark bg-surface p-8 sm:p-10 space-y-5">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-copper">
          <AlertTriangle className="w-4 h-4" />
          <span>Tool Runtime Notice</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink-light">
          Something unexpected occurred.
        </h1>
        <p className="text-sm text-ink-light-muted leading-relaxed">
          Your browser encountered an error while rendering this utility. Reset the tool state or
          return to the tools directory.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-copper text-obsidian text-sm font-semibold hover:bg-copper-light transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-dark bg-charcoal text-sm text-ink-light hover:border-copper transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Tools</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
