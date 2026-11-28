"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Linkedin, Share2 } from "lucide-react";
import type { TocHeading } from "@/lib/markdown";
import { cn } from "@/lib/utils";

export function ArticleToc({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || "");

  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-100px 0px -65% 0px" }
    );

    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="p-6 rounded-2xl border border-border-dark bg-surface space-y-4"
    >
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
        On This Page
      </p>
      <ul className="space-y-2.5 text-sm">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? "pl-4" : ""}>
            <a
              href={`#${h.id}`}
              className={cn(
                "block leading-snug transition-colors",
                activeId === h.id
                  ? "text-copper-light font-medium"
                  : "text-ink-light-muted hover:text-ink-light"
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-light-muted mr-1">
        <Share2 className="w-3.5 h-3.5 text-copper" />
        Share
      </span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border-dark bg-surface text-xs font-medium text-ink-light hover:border-copper transition-colors"
      >
        <Linkedin className="w-3.5 h-3.5 text-copper" />
        LinkedIn
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border-dark bg-surface text-xs font-medium text-ink-light hover:border-copper transition-colors"
      >
        X / Twitter
      </a>
      <button
        type="button"
        onClick={() => void handleCopy()}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border-dark bg-surface text-xs font-medium text-ink-light hover:border-copper transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-teal-tech" />
            Copied
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5 text-copper" />
            Copy Link
          </>
        )}
      </button>
    </div>
  );
}
