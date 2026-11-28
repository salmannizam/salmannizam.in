import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-obsidian text-ink-light bg-arch-grid-dark flex items-center justify-center px-6 py-24">
      <div className="max-w-xl w-full border border-border-dark bg-surface rounded-2xl p-10 md:p-14 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper mb-6">
          <Compass className="w-4 h-4" />
          <span>Error 404 · Route Not Found</span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-ink-light leading-[1.08] mb-5">
          This page doesn&apos;t exist{" "}
          <span className="font-editorial italic font-normal text-copper">here.</span>
        </h1>
        <p className="text-ink-light-muted leading-relaxed mb-8">
          The URL you followed may have moved or been archived. Return to Salman Nizam&apos;s
          official homepage or explore projects, career experience, and writing directly.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-copper text-obsidian font-medium text-sm hover:bg-copper-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Homepage
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border-dark text-ink-light font-medium text-sm hover:border-copper/60 transition-colors"
          >
            Explore Projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border-dark text-ink-light-muted font-medium text-sm hover:text-ink-light transition-colors"
          >
            Contact Salman
          </Link>
        </div>
      </div>
    </main>
  );
}
