"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Globe, Plus, Trash2 } from "lucide-react";
import {
  CopyButton,
  DownloadButton,
  INPUT_CLASS,
  LABEL_CLASS,
  MONO_TEXTAREA_CLASS,
  ToolAlert,
  ToolButton,
  ToolStat,
  ToolTabs,
} from "@/features/tools/components/ToolWorkspaceUi";
import { trackToolEvent } from "@/features/tools/utils/analytics";

function escapeHtmlAttr(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function measureCanvasTextPx(text: string, font: string): number {
  if (typeof document === "undefined") return text.length * 9;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return text.length * 9;
  ctx.font = font;
  return Math.round(ctx.measureText(text).width);
}

/* =========================================================================
 * 1. GOOGLE SERP, META TITLE & DESCRIPTION PREVIEW
 * ========================================================================= */
function SerpMetaPreviewTool() {
  const [title, setTitle] = useState("JSON Formatter & Validator Online — Free Beautifier | Salman Nizam");
  const [url, setUrl] = useState("https://salmannizam.in/tools/json-formatter");
  const [desc, setDesc] = useState(
    "Format, beautify, validate, and minify JSON online for free directly in your browser. Inspect syntax line errors, collapse or expand keys, and copy or download clean JSON."
  );
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [showDate, setShowDate] = useState(false);

  const [titlePx, setTitlePx] = useState(() => title.length * 9);
  const [descPx, setDescPx] = useState(() => desc.length * 6);

  useEffect(() => {
    setTitlePx(measureCanvasTextPx(title, "20px Arial, sans-serif"));
  }, [title]);

  useEffect(() => {
    setDescPx(measureCanvasTextPx(desc, "14px Arial, sans-serif"));
  }, [desc]);

  const titleLimitPx = device === "desktop" ? 580 : 620;
  const descLimitPx = device === "desktop" ? 920 : 680;

  const breadcrumbs = useMemo(() => {
    try {
      const u = new URL(url.startsWith("http") ? url : `https://${url}`);
      const segs = u.pathname.split("/").filter(Boolean);
      return `${u.origin}${segs.length ? " › " + segs.join(" › ") : ""}`;
    } catch {
      return url || "https://example.com";
    }
  }, [url]);

  const htmlMeta = `<title>${escapeHtmlAttr(title)}</title>
<meta name="description" content="${escapeHtmlAttr(desc)}" />
<link rel="canonical" href="${escapeHtmlAttr(url)}" />`;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToolTabs
          tabs={[
            { id: "desktop", label: "Desktop Google SERP" },
            { id: "mobile", label: "Mobile Google SERP" },
          ]}
          value={device}
          onChange={setDevice}
        />
        <label className="inline-flex items-center gap-2 text-xs text-ink-light-muted cursor-pointer">
          <input type="checkbox" checked={showDate} onChange={(e) => setShowDate(e.target.checked)} className="accent-copper w-4 h-4" />
          <span>Show Date Prefix</span>
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <label htmlFor="serp-t" className="text-ink-light-muted uppercase tracking-wider">Page Title</label>
              <span className={titlePx > titleLimitPx ? "text-[var(--theme-danger-text)]" : "text-teal-tech"}>
                {title.length} chars · ~{titlePx}/{titleLimitPx}px
              </span>
            </div>
            <input id="serp-t" value={title} onChange={(e) => setTitle(e.target.value)} className={INPUT_CLASS} />
            <div className="h-1.5 w-full rounded-full bg-charcoal overflow-hidden mt-1.5">
              <div
                className={`h-full transition-all ${titlePx > titleLimitPx ? "bg-red-400" : titlePx > 320 ? "bg-teal-tech" : "bg-copper"}`}
                style={{ width: `${Math.min(100, (titlePx / titleLimitPx) * 100)}%` }}
              />
            </div>
          </div>

          <div>
            <label className={LABEL_CLASS} htmlFor="serp-u">Canonical URL</label>
            <input id="serp-u" value={url} onChange={(e) => setUrl(e.target.value)} className={INPUT_CLASS} />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <label htmlFor="serp-d" className="text-ink-light-muted uppercase tracking-wider">Meta Description</label>
              <span className={descPx > descLimitPx ? "text-[var(--theme-danger-text)]" : "text-teal-tech"}>
                {desc.length} chars · ~{descPx}/{descLimitPx}px
              </span>
            </div>
            <textarea id="serp-d" rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} className={INPUT_CLASS} />
            <div className="h-1.5 w-full rounded-full bg-charcoal overflow-hidden mt-1.5">
              <div
                className={`h-full transition-all ${descPx > descLimitPx ? "bg-red-400" : descPx > 500 ? "bg-teal-tech" : "bg-copper"}`}
                style={{ width: `${Math.min(100, (descPx / descLimitPx) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <p className={LABEL_CLASS}>Simulated Google Search Result ({device})</p>
          <div className={`rounded-2xl border border-border-dark bg-white dark:bg-[#1f1f1f] p-5 space-y-1.5 theme-shadow-sm ${device === "mobile" ? "max-w-[380px]" : ""}`}>
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-slate-100 dark:bg-charcoal border border-slate-200 dark:border-border-dark flex items-center justify-center text-copper text-xs font-mono">
                <Globe className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-[#202124] dark:text-[#dadce0] truncate">{breadcrumbs.split(" › ")[0]}</p>
                <p className="text-[11px] text-[#4d5156] dark:text-[#bdc1c6] truncate">{breadcrumbs}</p>
              </div>
            </div>
            <p className="text-[#1a0dab] dark:text-[#8ab4f8] text-lg sm:text-[20px] leading-snug font-normal hover:underline cursor-pointer line-clamp-2 pt-0.5">
              {title || "Untitled Page"}
            </p>
            <p className="text-[13px] text-[#4d5156] dark:text-[#bdc1c6] leading-relaxed line-clamp-3">
              {showDate ? <span className="text-[#70757a] dark:text-[#9aa0a6]">Dec 9, 2026 — </span> : null}
              {desc || "Add a clear meta description summarizing the page value."}
            </p>
          </div>
          <p className="text-[11px] text-ink-light-muted">
            Note: Pixel width is estimated using browser Canvas metrics for Arial 20px/14px. Google may adapt snippets per query.
          </p>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className={LABEL_CLASS}>Generated HTML Meta Tags</label>
          <CopyButton text={htmlMeta} label="Copy HTML" toolSlug="serp-meta-preview" category="web-tools" />
        </div>
        <pre className="p-4 rounded-xl border border-border-dark bg-obsidian text-xs font-mono text-ink-light overflow-x-auto">{htmlMeta}</pre>
      </div>
    </div>
  );
}

/* =========================================================================
 * 2. OPEN GRAPH & TWITTER/X CARD PREVIEW + GENERATOR
 * ========================================================================= */
function OpenGraphTwitterTool() {
  const [title, setTitle] = useState("Salman Nizam — Free Online Developer & Utility Tools");
  const [desc, setDesc] = useState(
    "86 fast, browser-local online tools for developers, database engineers, finance, images, and technical SEO — free with zero sign-up."
  );
  const [url, setUrl] = useState("https://salmannizam.in/tools");
  const [siteName, setSiteName] = useState("Salman Nizam");
  const [ogType, setOgType] = useState<"website" | "article">("website");
  const [cardType, setCardType] = useState<"summary_large_image" | "summary">("summary_large_image");
  const [imageUrl, setImageUrl] = useState("https://salmannizam.in/images/salman-nizam-profile.webp");
  const [localPreview, setLocalPreview] = useState("");

  const previewImg = localPreview || imageUrl;
  const host = useMemo(() => {
    try {
      return new URL(url.startsWith("http") ? url : `https://${url}`).hostname;
    } catch {
      return "salmannizam.in";
    }
  }, [url]);

  const tags = `<meta property="og:type" content="${ogType}" />
<meta property="og:site_name" content="${escapeHtmlAttr(siteName)}" />
<meta property="og:title" content="${escapeHtmlAttr(title)}" />
<meta property="og:description" content="${escapeHtmlAttr(desc)}" />
<meta property="og:url" content="${escapeHtmlAttr(url)}" />
<meta property="og:image" content="${escapeHtmlAttr(imageUrl)}" />
<meta name="twitter:card" content="${cardType}" />
<meta name="twitter:title" content="${escapeHtmlAttr(title)}" />
<meta name="twitter:description" content="${escapeHtmlAttr(desc)}" />
<meta name="twitter:image" content="${escapeHtmlAttr(imageUrl)}" />`;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_CLASS} htmlFor="og-t">OG / Card Title</label>
          <input id="og-t" value={title} onChange={(e) => setTitle(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="og-u">Canonical URL</label>
          <input id="og-u" value={url} onChange={(e) => setUrl(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div className="md:col-span-2">
          <label className={LABEL_CLASS} htmlFor="og-d">Description</label>
          <textarea id="og-d" rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="og-img">OG Image URL (Recommended 1200×630)</label>
          <input id="og-img" value={imageUrl} onChange={(e) => { setImageUrl(e.target.value); setLocalPreview(""); }} className={INPUT_CLASS} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={LABEL_CLASS} htmlFor="og-sn">Site Name</label>
            <input id="og-sn" value={siteName} onChange={(e) => setSiteName(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label className={LABEL_CLASS} htmlFor="og-card">Twitter Card</label>
            <select id="og-card" value={cardType} onChange={(e) => setCardType(e.target.value as "summary_large_image" | "summary")} className={INPUT_CLASS}>
              <option value="summary_large_image">Large Image</option>
              <option value="summary">Compact Summary</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs">
        <label className="px-3 py-1.5 rounded-lg border border-border-dark bg-charcoal text-ink-light-muted hover:text-ink-light hover:border-copper cursor-pointer">
          Preview Local Image File
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setLocalPreview(URL.createObjectURL(f));
            }}
          />
        </label>
        <select aria-label="OG type" value={ogType} onChange={(e) => setOgType(e.target.value as "website" | "article")} className="px-3 py-1.5 rounded-lg border border-border-dark bg-charcoal text-xs text-ink-light">
          <option value="website">og:type = website</option>
          <option value="article">og:type = article</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* LinkedIn / Facebook OG Card */}
        <div className="space-y-2">
          <p className={LABEL_CLASS}>LinkedIn / Open Graph Preview</p>
          <div className="rounded-xl border border-border-dark bg-charcoal overflow-hidden">
            <div className="aspect-[1.91/1] bg-obsidian overflow-hidden flex items-center justify-center">
              {previewImg ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={previewImg} alt="OG preview" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs text-ink-light-muted">No image</span>
              )}
            </div>
            <div className="p-3.5 space-y-1 border-t border-border-dark">
              <p className="text-[11px] uppercase tracking-wider text-ink-light-muted">{host}</p>
              <p className="text-sm font-semibold text-ink-light line-clamp-2">{title}</p>
              <p className="text-xs text-ink-light-muted line-clamp-2">{desc}</p>
            </div>
          </div>
        </div>

        {/* X / Twitter Card */}
        <div className="space-y-2">
          <p className={LABEL_CLASS}>X / Twitter ({cardType})</p>
          {cardType === "summary_large_image" ? (
            <div className="rounded-2xl border border-border-dark bg-obsidian overflow-hidden">
              <div className="relative aspect-[1.91/1] bg-charcoal overflow-hidden">
                {previewImg ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={previewImg} alt="Twitter card preview" className="w-full h-full object-cover" />
                ) : null}
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-black/75 text-[11px] text-white font-medium line-clamp-1 max-w-[90%]">
                  {title}
                </span>
              </div>
              <div className="px-3.5 py-2 text-[11px] text-ink-light-muted">From {host}</div>
            </div>
          ) : (
            <div className="rounded-2xl border border-border-dark bg-obsidian overflow-hidden flex items-stretch">
              <div className="w-28 h-28 shrink-0 bg-charcoal overflow-hidden">
                {previewImg ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={previewImg} alt="Twitter summary preview" className="w-full h-full object-cover" />
                ) : null}
              </div>
              <div className="p-3 flex flex-col justify-center min-w-0">
                <p className="text-[11px] text-ink-light-muted truncate">{host}</p>
                <p className="text-sm font-semibold text-ink-light line-clamp-1">{title}</p>
                <p className="text-xs text-ink-light-muted line-clamp-2 mt-0.5">{desc}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className={LABEL_CLASS}>Generated Open Graph &amp; Twitter HTML</label>
          <CopyButton text={tags} label="Copy Meta Tags" toolSlug="open-graph-twitter-preview" category="web-tools" />
        </div>
        <pre className="p-4 rounded-xl border border-border-dark bg-obsidian text-xs font-mono text-ink-light overflow-x-auto">{tags}</pre>
      </div>
    </div>
  );
}

/* =========================================================================
 * 3. ROBOTS.TXT GENERATOR
 * ========================================================================= */
interface RobotRule {
  agent: string;
  allow: string;
  disallow: string;
  crawlDelay: string;
}

function RobotsTxtGeneratorTool() {
  const [sitemapUrl, setSitemapUrl] = useState("https://salmannizam.in/sitemap.xml");
  const [rules, setRules] = useState<RobotRule[]>([
    { agent: "*", allow: "/", disallow: "/admin/\n/api/", crawlDelay: "" },
  ]);

  const applyPreset = (kind: "standard" | "block-ai" | "staging") => {
    if (kind === "standard") {
      setRules([{ agent: "*", allow: "/", disallow: "/admin/\n/api/", crawlDelay: "" }]);
    } else if (kind === "block-ai") {
      setRules([
        { agent: "*", allow: "/", disallow: "/admin/\n/api/", crawlDelay: "" },
        { agent: "GPTBot", allow: "", disallow: "/", crawlDelay: "" },
        { agent: "CCBot", allow: "", disallow: "/", crawlDelay: "" },
      ]);
    } else {
      setRules([{ agent: "*", allow: "", disallow: "/", crawlDelay: "" }]);
    }
  };

  const output = useMemo(() => {
    const blocks = rules.map((r) => {
      const lines = [`User-agent: ${r.agent.trim() || "*"}`];
      r.allow
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean)
        .forEach((p) => lines.push(`Allow: ${p}`));
      r.disallow
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean)
        .forEach((p) => lines.push(`Disallow: ${p}`));
      if (r.crawlDelay.trim()) lines.push(`Crawl-delay: ${r.crawlDelay.trim()}`);
      return lines.join("\n");
    });
    if (sitemapUrl.trim()) {
      blocks.push(`Sitemap: ${sitemapUrl.trim()}`);
    }
    return blocks.join("\n\n") + "\n";
  }, [rules, sitemapUrl]);

  const blocksEverything = rules.some(
    (r) =>
      r.agent.trim() === "*" &&
      r.disallow
        .split("\n")
        .map((x) => x.trim())
        .includes("/")
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <ToolButton variant="secondary" onClick={() => applyPreset("standard")} className="text-xs px-3 py-1.5">
          Standard SaaS / Next.js
        </ToolButton>
        <ToolButton variant="secondary" onClick={() => applyPreset("block-ai")} className="text-xs px-3 py-1.5">
          Allow Search + Block AI Bots
        </ToolButton>
        <ToolButton variant="secondary" onClick={() => applyPreset("staging")} className="text-xs px-3 py-1.5">
          Block All (Staging)
        </ToolButton>
      </div>

      {blocksEverything ? (
        <ToolAlert
          type="error"
          message="Warning: 'User-agent: *' with 'Disallow: /' instructs Googlebot and all crawlers not to crawl your entire site. Only use this on staging domains."
        />
      ) : null}

      <div>
        <label className={LABEL_CLASS} htmlFor="rb-sm">Sitemap URL</label>
        <input id="rb-sm" value={sitemapUrl} onChange={(e) => setSitemapUrl(e.target.value)} placeholder="https://example.com/sitemap.xml" className={INPUT_CLASS} />
      </div>

      <div className="space-y-3">
        {rules.map((r, idx) => (
          <div key={idx} className="rounded-xl border border-border-dark bg-charcoal p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-copper-light">Rule Group #{idx + 1}</span>
              {rules.length > 1 ? (
                <button
                  type="button"
                  onClick={() => setRules((prev) => prev.filter((_, i) => i !== idx))}
                  className="text-xs text-red-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              ) : null}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={LABEL_CLASS}>User-agent</label>
                <input
                  value={r.agent}
                  onChange={(e) => setRules((prev) => prev.map((x, i) => (i === idx ? { ...x, agent: e.target.value } : x)))}
                  placeholder="* or Googlebot"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Crawl-delay (seconds, optional)</label>
                <input
                  value={r.crawlDelay}
                  onChange={(e) => setRules((prev) => prev.map((x, i) => (i === idx ? { ...x, crawlDelay: e.target.value } : x)))}
                  placeholder="Leave blank for Google"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Allow Paths (1 per line)</label>
                <textarea
                  rows={2}
                  value={r.allow}
                  onChange={(e) => setRules((prev) => prev.map((x, i) => (i === idx ? { ...x, allow: e.target.value } : x)))}
                  className={MONO_TEXTAREA_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Disallow Paths (1 per line)</label>
                <textarea
                  rows={2}
                  value={r.disallow}
                  onChange={(e) => setRules((prev) => prev.map((x, i) => (i === idx ? { ...x, disallow: e.target.value } : x)))}
                  className={MONO_TEXTAREA_CLASS}
                />
              </div>
            </div>
          </div>
        ))}
        <ToolButton variant="secondary" onClick={() => setRules((prev) => [...prev, { agent: "Googlebot", allow: "/", disallow: "", crawlDelay: "" }])}>
          <Plus className="w-4 h-4" /> Add Crawler Rule Group
        </ToolButton>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label className={LABEL_CLASS}>Generated robots.txt</label>
          <div className="flex gap-2">
            <CopyButton text={output} toolSlug="robots-txt-generator" category="web-tools" />
            <DownloadButton content={output} filename="robots.txt" toolSlug="robots-txt-generator" category="web-tools" />
          </div>
        </div>
        <pre className="p-4 rounded-xl border border-border-dark bg-obsidian text-xs font-mono text-ink-light overflow-x-auto">{output}</pre>
      </div>
    </div>
  );
}

/* =========================================================================
 * 4. SITEMAP XML GENERATOR
 * ========================================================================= */
function xmlEscape(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function SitemapXmlGeneratorTool() {
  const [urlsText, setUrlsText] = useState(
    `https://salmannizam.in/\nhttps://salmannizam.in/about\nhttps://salmannizam.in/projects\nhttps://salmannizam.in/tools\nhttps://salmannizam.in/tools/json-formatter`
  );
  const [includeLastmod, setIncludeLastmod] = useState(true);
  const [lastmod, setLastmod] = useState(() => new Date().toISOString().slice(0, 10));
  const [changefreq, setChangefreq] = useState("");
  const [priority, setPriority] = useState("");

  const result = useMemo(() => {
    const rawLines = urlsText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    const seen = new Set<string>();
    const valid: string[] = [];
    const invalid: string[] = [];
    let duplicates = 0;

    for (const line of rawLines) {
      try {
        const u = new URL(line);
        if (u.protocol !== "http:" && u.protocol !== "https:") {
          invalid.push(line);
          continue;
        }
        const norm = u.toString();
        if (seen.has(norm)) {
          duplicates += 1;
          continue;
        }
        seen.add(norm);
        valid.push(norm);
      } catch {
        invalid.push(line);
      }
    }

    const items = valid
      .map((u) => {
        const parts = [`    <loc>${xmlEscape(u)}</loc>`];
        if (includeLastmod && lastmod) parts.push(`    <lastmod>${xmlEscape(lastmod)}</lastmod>`);
        if (changefreq) parts.push(`    <changefreq>${changefreq}</changefreq>`);
        if (priority) parts.push(`    <priority>${priority}</priority>`);
        return `  <url>\n${parts.join("\n")}\n  </url>`;
      })
      .join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
    return { valid, invalid, duplicates, xml };
  }, [urlsText, includeLastmod, lastmod, changefreq, priority]);

  return (
    <div className="space-y-5">
      <div>
        <label className={LABEL_CLASS} htmlFor="sm-urls">Canonical URLs (1 full https:// URL per line)</label>
        <textarea id="sm-urls" rows={6} value={urlsText} onChange={(e) => setUrlsText(e.target.value)} className={MONO_TEXTAREA_CLASS} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_CLASS} htmlFor="sm-lm">
            <input type="checkbox" checked={includeLastmod} onChange={(e) => setIncludeLastmod(e.target.checked)} className="accent-copper mr-1.5" />
            Include &lt;lastmod&gt;
          </label>
          <input id="sm-lm" type="date" disabled={!includeLastmod} value={lastmod} onChange={(e) => setLastmod(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="sm-cf">&lt;changefreq&gt; (Optional)</label>
          <select id="sm-cf" value={changefreq} onChange={(e) => setChangefreq(e.target.value)} className={INPUT_CLASS}>
            <option value="">Omit (Recommended for Google)</option>
            <option value="daily">daily</option>
            <option value="weekly">weekly</option>
            <option value="monthly">monthly</option>
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="sm-pr">&lt;priority&gt; (Optional)</label>
          <select id="sm-pr" value={priority} onChange={(e) => setPriority(e.target.value)} className={INPUT_CLASS}>
            <option value="">Omit (Recommended for Google)</option>
            <option value="1.0">1.0</option>
            <option value="0.8">0.8</option>
            <option value="0.6">0.6</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <ToolStat label="Valid Unique URLs" value={result.valid.length} accent="teal" />
        <ToolStat label="Duplicates Removed" value={result.duplicates} />
        <ToolStat label="Invalid Skipped" value={result.invalid.length} accent={result.invalid.length > 0 ? "copper" : "default"} />
      </div>

      {result.invalid.length > 0 ? (
        <ToolAlert type="error" message={`Skipped invalid URLs (must start with http:// or https://): ${result.invalid.slice(0, 3).join(", ")}`} />
      ) : null}

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label className={LABEL_CLASS}>Generated sitemap.xml</label>
          <div className="flex gap-2">
            <CopyButton text={result.xml} toolSlug="sitemap-xml-generator" category="web-tools" />
            <DownloadButton content={result.xml} filename="sitemap.xml" mimeType="application/xml;charset=utf-8" toolSlug="sitemap-xml-generator" category="web-tools" />
          </div>
        </div>
        <pre className="p-4 rounded-xl border border-border-dark bg-obsidian text-xs font-mono text-ink-light overflow-x-auto max-h-80">{result.xml}</pre>
      </div>
    </div>
  );
}

/* =========================================================================
 * 5. JSON-LD SCHEMA MARKUP GENERATOR
 * ========================================================================= */
type SchemaKind = "Person" | "Organization" | "Article" | "FAQPage" | "BreadcrumbList" | "SoftwareApplication";

function SchemaMarkupGeneratorTool() {
  const [kind, setKind] = useState<SchemaKind>("Person");
  const [wrapScript, setWrapScript] = useState(true);

  const [name, setName] = useState("Salman Nizam");
  const [url, setUrl] = useState("https://salmannizam.in");
  const [jobTitle, setJobTitle] = useState("Co-Founder & Director | Full-Stack Developer & Software Architect");
  const [worksFor, setWorksFor] = useState("CoderLala Technologies");
  const [image, setImage] = useState("https://salmannizam.in/images/salman-nizam-profile.webp");
  const [sameAs, setSameAs] = useState("https://in.linkedin.com/in/salman-nizam-041537201\nhttps://github.com/Salmannizam\nhttps://coderlala.com");

  const [headline, setHeadline] = useState("Building Scalable Next.js & MongoDB Systems");
  const [authorName, setAuthorName] = useState("Salman Nizam");
  const [datePublished, setDatePublished] = useState("2026-12-09");
  const [appCategory, setAppCategory] = useState("DeveloperApplication");

  const [faqs, setFaqs] = useState([
    { q: "Are these tools free to use?", a: "Yes, every utility is free and processes data locally in your browser." },
  ]);
  const [crumbs, setCrumbs] = useState([
    { name: "Home", item: "https://salmannizam.in" },
    { name: "Tools", item: "https://salmannizam.in/tools" },
  ]);

  const jsonObj = useMemo(() => {
    const clean = (obj: Record<string, unknown>) =>
      Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== "" && v !== undefined && !(Array.isArray(v) && v.length === 0)));

    if (kind === "Person") {
      return clean({
        "@context": "https://schema.org",
        "@type": "Person",
        name,
        url,
        image,
        jobTitle,
        worksFor: worksFor ? { "@type": "Organization", name: worksFor } : undefined,
        sameAs: sameAs.split("\n").map((x) => x.trim()).filter(Boolean),
      });
    }
    if (kind === "Organization") {
      return clean({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: worksFor || name,
        url,
        logo: image,
        sameAs: sameAs.split("\n").map((x) => x.trim()).filter(Boolean),
      });
    }
    if (kind === "Article") {
      return clean({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline,
        url,
        image,
        datePublished,
        author: authorName ? { "@type": "Person", name: authorName } : undefined,
      });
    }
    if (kind === "FAQPage") {
      return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs
          .filter((f) => f.q.trim() && f.a.trim())
          .map((f) => ({
            "@type": "Question",
            name: f.q.trim(),
            acceptedAnswer: { "@type": "Answer", text: f.a.trim() },
          })),
      };
    }
    if (kind === "BreadcrumbList") {
      return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: crumbs
          .filter((c) => c.name.trim() && c.item.trim())
          .map((c, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: c.name.trim(),
            item: c.item.trim(),
          })),
      };
    }
    return clean({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: headline || name,
      url,
      applicationCategory: appCategory,
      operatingSystem: "Any (Web Browser)",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    });
  }, [kind, name, url, jobTitle, worksFor, image, sameAs, headline, authorName, datePublished, appCategory, faqs, crumbs]);

  const rawJson = JSON.stringify(jsonObj, null, 2).replace(/</g, "\\u003c");
  const finalOutput = wrapScript ? `<script type="application/ld+json">\n${rawJson}\n</script>` : rawJson;

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "Person", label: "Person" },
          { id: "Organization", label: "Organization" },
          { id: "Article", label: "Article" },
          { id: "FAQPage", label: "FAQPage" },
          { id: "BreadcrumbList", label: "Breadcrumb" },
          { id: "SoftwareApplication", label: "SoftwareApp" },
        ]}
        value={kind}
        onChange={setKind}
      />

      {kind === "Person" || kind === "Organization" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASS}>{kind === "Person" ? "Full Name" : "Organization Name"}</label>
            <input value={kind === "Person" ? name : worksFor} onChange={(e) => (kind === "Person" ? setName(e.target.value) : setWorksFor(e.target.value))} className={INPUT_CLASS} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Canonical Website URL</label>
            <input value={url} onChange={(e) => setUrl(e.target.value)} className={INPUT_CLASS} />
          </div>
          {kind === "Person" ? (
            <>
              <div>
                <label className={LABEL_CLASS}>Job Title</label>
                <input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className={INPUT_CLASS} />
              </div>
              <div>
                <label className={LABEL_CLASS}>Works For (Organization)</label>
                <input value={worksFor} onChange={(e) => setWorksFor(e.target.value)} className={INPUT_CLASS} />
              </div>
            </>
          ) : null}
          <div className="sm:col-span-2">
            <label className={LABEL_CLASS}>Image / Logo URL</label>
            <input value={image} onChange={(e) => setImage(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div className="sm:col-span-2">
            <label className={LABEL_CLASS}>Verified Profiles (`sameAs`, 1 URL per line)</label>
            <textarea rows={3} value={sameAs} onChange={(e) => setSameAs(e.target.value)} className={MONO_TEXTAREA_CLASS} />
          </div>
        </div>
      ) : kind === "Article" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={LABEL_CLASS}>Headline</label>
            <input value={headline} onChange={(e) => setHeadline(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Author Name</label>
            <input value={authorName} onChange={(e) => setAuthorName(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Published Date</label>
            <input type="date" value={datePublished} onChange={(e) => setDatePublished(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Article URL</label>
            <input value={url} onChange={(e) => setUrl(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Cover Image URL</label>
            <input value={image} onChange={(e) => setImage(e.target.value)} className={INPUT_CLASS} />
          </div>
        </div>
      ) : kind === "FAQPage" ? (
        <div className="space-y-3">
          {faqs.map((f, idx) => (
            <div key={idx} className="rounded-xl border border-border-dark bg-charcoal p-4 space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-copper-light">FAQ #{idx + 1}</span>
                {faqs.length > 1 ? (
                  <button type="button" onClick={() => setFaqs((prev) => prev.filter((_, i) => i !== idx))} className="text-xs text-red-400 cursor-pointer">
                    Remove
                  </button>
                ) : null}
              </div>
              <input value={f.q} onChange={(e) => setFaqs((p) => p.map((x, i) => (i === idx ? { ...x, q: e.target.value } : x)))} placeholder="Question" className={INPUT_CLASS} />
              <textarea rows={2} value={f.a} onChange={(e) => setFaqs((p) => p.map((x, i) => (i === idx ? { ...x, a: e.target.value } : x)))} placeholder="Answer" className={INPUT_CLASS} />
            </div>
          ))}
          <ToolButton variant="secondary" onClick={() => setFaqs((p) => [...p, { q: "", a: "" }])}>
            <Plus className="w-4 h-4" /> Add FAQ Question
          </ToolButton>
        </div>
      ) : kind === "BreadcrumbList" ? (
        <div className="space-y-3">
          {crumbs.map((c, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
              <input value={c.name} onChange={(e) => setCrumbs((p) => p.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x)))} placeholder="Label" className={`${INPUT_CLASS} sm:col-span-4`} />
              <input value={c.item} onChange={(e) => setCrumbs((p) => p.map((x, i) => (i === idx ? { ...x, item: e.target.value } : x)))} placeholder="https://..." className={`${INPUT_CLASS} sm:col-span-7`} />
              <button type="button" onClick={() => setCrumbs((p) => p.filter((_, i) => i !== idx))} className="text-xs text-red-400 sm:col-span-1 cursor-pointer">
                Del
              </button>
            </div>
          ))}
          <ToolButton variant="secondary" onClick={() => setCrumbs((p) => [...p, { name: "", item: "" }])}>
            <Plus className="w-4 h-4" /> Add Crumb
          </ToolButton>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASS}>Application Name</label>
            <input value={headline} onChange={(e) => setHeadline(e.target.value)} className={INPUT_CLASS} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Application Category</label>
            <select value={appCategory} onChange={(e) => setAppCategory(e.target.value)} className={INPUT_CLASS}>
              <option value="DeveloperApplication">DeveloperApplication</option>
              <option value="UtilitiesApplication">UtilitiesApplication</option>
              <option value="FinanceApplication">FinanceApplication</option>
              <option value="BusinessApplication">BusinessApplication</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={LABEL_CLASS}>Application URL</label>
            <input value={url} onChange={(e) => setUrl(e.target.value)} className={INPUT_CLASS} />
          </div>
        </div>
      )}

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label className="inline-flex items-center gap-2 text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={wrapScript} onChange={(e) => setWrapScript(e.target.checked)} className="accent-copper w-4 h-4" />
            <span>Wrap in &lt;script type=&quot;application/ld+json&quot;&gt;</span>
          </label>
          <div className="flex gap-2">
            <CopyButton text={finalOutput} toolSlug="schema-markup-generator" category="web-tools" />
            <DownloadButton content={rawJson} filename={`${kind.toLowerCase()}-schema.json`} mimeType="application/ld+json" label="Download .json" toolSlug="schema-markup-generator" category="web-tools" />
          </div>
        </div>
        <pre className="p-4 rounded-xl border border-border-dark bg-obsidian text-xs font-mono text-ink-light overflow-x-auto max-h-80">{finalOutput}</pre>
      </div>
    </div>
  );
}

/* =========================================================================
 * 6. UTM CAMPAIGN LINK BUILDER
 * ========================================================================= */
function UtmLinkBuilderTool() {
  const [baseUrl, setBaseUrl] = useState("https://salmannizam.in/tools");
  const [source, setSource] = useState("linkedin");
  const [medium, setMedium] = useState("social");
  const [campaign, setCampaign] = useState("tools-launch-2026");
  const [term, setTerm] = useState("");
  const [content, setContent] = useState("");
  const [normalize, setNormalize] = useState(true);

  const normVal = (s: string) =>
    normalize ? s.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9_-]/g, "") : s.trim();

  const built = useMemo(() => {
    try {
      const u = new URL(/^https?:\/\//i.test(baseUrl.trim()) ? baseUrl.trim() : `https://${baseUrl.trim()}`);
      const params: [string, string][] = [
        ["utm_source", normVal(source)],
        ["utm_medium", normVal(medium)],
        ["utm_campaign", normVal(campaign)],
        ["utm_term", normVal(term)],
        ["utm_content", normVal(content)],
      ];
      for (const [k, v] of params) {
        if (v) u.searchParams.set(k, v);
      }
      return { ok: true as const, url: u.toString(), activeParams: params.filter(([, v]) => Boolean(v)) };
    } catch {
      return { ok: false as const, error: "Enter a valid destination website URL." };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseUrl, source, medium, campaign, term, content, normalize]);

  const applyPreset = (s: string, m: string, c: string) => {
    setSource(s);
    setMedium(m);
    setCampaign(c);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <ToolButton variant="secondary" onClick={() => applyPreset("linkedin", "social", "profile-post")} className="text-xs px-3 py-1.5">LinkedIn Post</ToolButton>
        <ToolButton variant="secondary" onClick={() => applyPreset("newsletter", "email", "weekly-digest")} className="text-xs px-3 py-1.5">Email Newsletter</ToolButton>
        <ToolButton variant="secondary" onClick={() => applyPreset("youtube", "video", "description-link")} className="text-xs px-3 py-1.5">YouTube Bio</ToolButton>
        <ToolButton variant="secondary" onClick={() => applyPreset("google", "cpc", "brand-search")} className="text-xs px-3 py-1.5">Google Ads CPC</ToolButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={LABEL_CLASS} htmlFor="utm-url">Destination URL</label>
          <input id="utm-url" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="utm-s">utm_source (Required for GA4)</label>
          <input id="utm-s" value={source} onChange={(e) => setSource(e.target.value)} placeholder="linkedin, newsletter, google" className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="utm-m">utm_medium (Required for GA4)</label>
          <input id="utm-m" value={medium} onChange={(e) => setMedium(e.target.value)} placeholder="social, email, cpc, referral" className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="utm-c">utm_campaign</label>
          <input id="utm-c" value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="spring-launch" className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="utm-cnt">utm_content (Optional A/B variant)</label>
          <input id="utm-cnt" value={content} onChange={(e) => setContent(e.target.value)} placeholder="hero-cta" className={INPUT_CLASS} />
        </div>
        <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
          <div className="w-full sm:w-1/2">
            <label className={LABEL_CLASS} htmlFor="utm-t">utm_term (Optional paid keyword)</label>
            <input id="utm-t" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="json-formatter" className={INPUT_CLASS} />
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-ink-light cursor-pointer pt-4">
            <input type="checkbox" checked={normalize} onChange={(e) => setNormalize(e.target.checked)} className="accent-copper w-4 h-4" />
            <span>Force lowercase &amp; hyphens (recommended for clean GA4)</span>
          </label>
        </div>
      </div>

      {!built.ok ? (
        <ToolAlert type="error" message={built.error} />
      ) : (
        <div className="rounded-xl border border-copper/35 bg-obsidian p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-copper">Generated Campaign URL</span>
            <div className="flex gap-2">
              <CopyButton text={built.url} label="Copy Tracked URL" toolSlug="utm-link-builder" category="web-tools" />
              <Link href="/tools/qr-code-generator" className="px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light hover:border-copper transition-colors">
                Make QR Code →
              </Link>
            </div>
          </div>
          <p className="font-mono text-xs sm:text-sm text-ink-light break-all bg-charcoal p-3 rounded-lg border border-border-dark">
            {built.url}
          </p>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 7. HTML HEADING, META, CANONICAL & LINK INSPECTOR
 * ========================================================================= */
const SAMPLE_HTML = `<!doctype html>
<html lang="en">
<head>
  <title>Salman Nizam — Software Architect & Co-Founder of CoderLala</title>
  <meta name="description" content="Official personal website of Salman Nizam, Full-Stack Developer & Co-Founder of CoderLala Technologies in Gurugram, India." />
  <link rel="canonical" href="https://salmannizam.in/" />
  <meta name="robots" content="index, follow" />
  <meta property="og:title" content="Salman Nizam" />
</head>
<body>
  <header>
    <a href="/">Home</a>
    <a href="/tools">Free Tools</a>
    <a href="https://coderlala.com">CoderLala</a>
  </header>
  <main>
    <h1>Salman Nizam — Engineering Scalable Systems</h1>
    <p>Building B2B travel platforms, CRM architectures, and cloud-native web applications.</p>
    <h2>Selected Architecture Work</h2>
    <h3>Saarthii B2B Travel ERP</h3>
    <img src="/images/sample.webp" alt="Architecture preview" />
    <img src="/images/missing-alt.webp" />
  </main>
</body>
</html>`;

function HtmlSeoAnalyzerTool() {
  const [html, setHtml] = useState(SAMPLE_HTML);

  const audit = useMemo(() => {
    if (typeof window === "undefined" || !html.trim()) return null;
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    const title = doc.querySelector("title")?.textContent?.trim() || "";
    const metaDesc = doc.querySelector('meta[name="description"]')?.getAttribute("content")?.trim() || "";
    const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute("href")?.trim() || "";
    const robots = doc.querySelector('meta[name="robots"]')?.getAttribute("content")?.trim() || "";
    const jsonLdCount = doc.querySelectorAll('script[type="application/ld+json"]').length;

    const headings = Array.from(doc.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((el) => ({
      level: Number(el.tagName[1]),
      tag: el.tagName,
      text: (el.textContent || "").replace(/\s+/g, " ").trim(),
    }));

    const h1Count = headings.filter((h) => h.level === 1).length;
    const warnings: string[] = [];
    if (!title) warnings.push("Missing <title> tag.");
    if (!metaDesc) warnings.push("Missing <meta name=\"description\">.");
    if (!canonical) warnings.push("No <link rel=\"canonical\"> found.");
    if (h1Count === 0) warnings.push("Missing <h1> heading.");
    if (h1Count > 1) warnings.push(`Found ${h1Count} <h1> tags — prefer a single primary H1 per page.`);

    for (let i = 1; i < headings.length; i++) {
      if (headings[i].level > headings[i - 1].level + 1) {
        warnings.push(`Skipped heading level: ${headings[i - 1].tag} → ${headings[i].tag} ("${headings[i].text.slice(0, 40)}")`);
      }
    }

    const imgs = Array.from(doc.querySelectorAll("img"));
    const missingAlt = imgs.filter((img) => !(img.getAttribute("alt") || "").trim()).length;
    if (missingAlt > 0) warnings.push(`${missingAlt} of ${imgs.length} <img> element(s) are missing descriptive alt text.`);

    const links = Array.from(doc.querySelectorAll("a[href]")).map((a) => ({
      href: a.getAttribute("href") || "",
      text: (a.textContent || "").replace(/\s+/g, " ").trim() || "(no anchor text)",
    }));

    // Clone body without scripts/styles for accurate word count
    const bodyClone = doc.body?.cloneNode(true) as HTMLElement | null;
    bodyClone?.querySelectorAll("script,style,noscript").forEach((el) => el.remove());
    const words = (bodyClone?.textContent || "").trim().split(/\s+/).filter(Boolean).length;

    return { title, metaDesc, canonical, robots, jsonLdCount, headings, imgs: imgs.length, missingAlt, links, words, warnings };
  }, [html]);

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className={LABEL_CLASS} htmlFor="hseo-in">Paste HTML Source Markup</label>
          <ToolButton variant="ghost" onClick={() => setHtml(SAMPLE_HTML)} className="text-xs px-2.5 py-1">
            Load Sample HTML
          </ToolButton>
        </div>
        <textarea id="hseo-in" rows={7} value={html} onChange={(e) => setHtml(e.target.value)} className={MONO_TEXTAREA_CLASS} />
      </div>

      {audit ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <ToolStat label="Visible Words" value={audit.words} accent="copper" />
            <ToolStat label="Headings (H1–H6)" value={audit.headings.length} sub={`${audit.headings.filter((h) => h.level === 1).length} H1`} accent="teal" />
            <ToolStat label="Images / Missing Alt" value={`${audit.imgs} / ${audit.missingAlt}`} />
            <ToolStat label="Links / JSON-LD" value={`${audit.links.length} / ${audit.jsonLdCount}`} />
          </div>

          {audit.warnings.length > 0 ? (
            <div className="rounded-xl border border-copper/40 bg-copper/10 p-4 space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-wider text-copper-light flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Markup Notices ({audit.warnings.length})
              </p>
              <ul className="list-disc pl-5 text-xs text-ink-light space-y-1">
                {audit.warnings.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          ) : (
            <ToolAlert type="success" message="Core title, meta description, canonical, heading hierarchy, and image alt attributes all look clean." />
          )}

          <div className="rounded-xl border border-border-dark bg-charcoal divide-y divide-border-dark/60 text-xs">
            {[
              { k: "<title>", v: audit.title ? `${audit.title} (${audit.title.length} chars)` : "Not found" },
              { k: "meta description", v: audit.metaDesc ? `${audit.metaDesc} (${audit.metaDesc.length} chars)` : "Not found" },
              { k: "rel=canonical", v: audit.canonical || "Not found" },
              { k: "meta robots", v: audit.robots || "Not specified (defaults to index, follow)" },
            ].map((row) => (
              <div key={row.k} className="px-4 py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <span className="sm:col-span-3 font-mono text-ink-light-muted">{row.k}</span>
                <span className="sm:col-span-9 text-ink-light break-all">{row.v}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-border-dark bg-obsidian p-4 space-y-2">
              <p className={LABEL_CLASS}>Heading Outline (H1–H6)</p>
              {audit.headings.length === 0 ? (
                <p className="text-xs text-ink-light-muted">No headings found.</p>
              ) : (
                <ul className="space-y-1.5 text-xs font-mono">
                  {audit.headings.map((h, i) => (
                    <li key={i} style={{ paddingLeft: `${(h.level - 1) * 14}px` }} className="text-ink-light flex items-baseline gap-2">
                      <span className="text-copper-light font-semibold shrink-0">{h.tag}</span>
                      <span className="truncate">{h.text || "(empty)"}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-border-dark bg-obsidian p-4 space-y-2">
              <p className={LABEL_CLASS}>Extracted Links ({audit.links.length})</p>
              <div className="max-h-56 overflow-y-auto space-y-1.5 text-xs font-mono">
                {audit.links.map((l, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 border-b border-border-dark/40 pb-1">
                    <span className="text-ink-light truncate">{l.text}</span>
                    <span className="text-teal-tech truncate max-w-[55%]">{l.href}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* =========================================================================
 * 8. HTTP HEADER, STATUS & REDIRECT CHAIN CHECKER (Hardened Server Probe)
 * ========================================================================= */
interface InspectHop {
  url: string;
  status: number;
  statusText: string;
  latencyMs: number;
  location: string | null;
  headers: Record<string, string>;
}

interface InspectResponse {
  ok: boolean;
  error?: string;
  finalUrl?: string;
  totalHops?: number;
  redirectCount?: number;
  hops?: InspectHop[];
  headSummary?: { title: string | null; canonical: string | null };
}

const SECURITY_HEADERS_CHECKLIST = [
  { key: "strict-transport-security", label: "HSTS (Strict-Transport-Security)" },
  { key: "x-content-type-options", label: "X-Content-Type-Options" },
  { key: "x-frame-options", label: "X-Frame-Options" },
  { key: "content-security-policy", label: "Content-Security-Policy (CSP)" },
  { key: "referrer-policy", label: "Referrer-Policy" },
  { key: "cache-control", label: "Cache-Control" },
];

function HttpHeaderStatusCheckerTool() {
  const [url, setUrl] = useState("https://salmannizam.in");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<InspectResponse | null>(null);

  const runProbe = async (targetUrl?: string) => {
    const target = (targetUrl ?? url).trim();
    if (!target) return setError("Enter a public http:// or https:// URL.");
    setLoading(true);
    setError("");
    trackToolEvent("tool_use", { tool_slug: "http-header-status-checker", tool_category: "web-tools" });
    try {
      const res = await fetch("/api/tools/inspect-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: target }),
      });
      const json = (await res.json()) as InspectResponse;
      if (!res.ok || !json.ok) {
        setError(json.error || `Inspection failed (HTTP ${res.status}).`);
        setData(null);
      } else {
        setData(json);
      }
    } catch {
      setError("Network error while contacting the inspection endpoint.");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const finalHop = data?.hops?.[data.hops.length - 1];
  const totalLatency = data?.hops?.reduce((sum, h) => sum + h.latencyMs, 0) ?? 0;

  return (
    <div className="space-y-5">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runProbe();
        }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://salmannizam.in"
          aria-label="Public URL to inspect"
          className={`${INPUT_CLASS} font-mono flex-1`}
        />
        <ToolButton type="submit" disabled={loading} className="shrink-0">
          {loading ? "Inspecting…" : "Inspect URL"}
        </ToolButton>
      </form>

      <div className="flex flex-wrap gap-2 items-center text-xs">
        <span className="text-ink-light-muted font-mono">Try:</span>
        {["https://salmannizam.in", "https://www.salmannizam.in", "https://coderlala.com"].map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => {
              setUrl(sample);
              void runProbe(sample);
            }}
            className="px-2.5 py-1 rounded-lg border border-border-dark bg-charcoal font-mono text-ink-light-muted hover:text-copper-light hover:border-copper/60 cursor-pointer"
          >
            {sample}
          </button>
        ))}
      </div>

      {error ? <ToolAlert type="error" message={error} /> : null}

      {data && data.hops && finalHop ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <ToolStat
              label="Final Status"
              value={`${finalHop.status} ${finalHop.statusText}`.trim()}
              accent={finalHop.status >= 200 && finalHop.status < 300 ? "teal" : "copper"}
            />
            <ToolStat label="Redirects" value={data.redirectCount ?? 0} sub={`${data.totalHops} total hop(s)`} />
            <ToolStat label="Total Latency" value={`${totalLatency} ms`} accent="copper" />
            <ToolStat label="X-Robots-Tag" value={finalHop.headers["x-robots-tag"] || "None"} sub="Indexable by header" />
          </div>

          {data.headSummary?.title || data.headSummary?.canonical ? (
            <div className="rounded-xl border border-border-dark bg-charcoal p-4 space-y-1.5 text-xs">
              {data.headSummary.title ? (
                <p><span className="font-mono text-ink-light-muted">HTML Title:</span> <span className="text-ink-light">{data.headSummary.title}</span></p>
              ) : null}
              {data.headSummary.canonical ? (
                <p><span className="font-mono text-ink-light-muted">Canonical:</span> <span className="font-mono text-teal-tech break-all">{data.headSummary.canonical}</span></p>
              ) : null}
            </div>
          ) : null}

          {/* Redirect chain hops */}
          <div className="space-y-3">
            <p className={LABEL_CLASS}>Hop-by-Hop Trace ({data.hops.length})</p>
            {data.hops.map((hop, idx) => (
              <div key={idx} className="rounded-xl border border-border-dark bg-obsidian p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`px-2.5 py-0.5 rounded-md font-mono text-xs font-semibold ${
                        hop.status >= 200 && hop.status < 300
                          ? "bg-teal-tech/15 text-teal-tech border border-teal-tech/40"
                          : hop.status >= 300 && hop.status < 400
                            ? "bg-copper/15 text-copper-light border border-copper/40"
                            : "bg-[var(--theme-danger-bg)] text-[var(--theme-danger-text)] border border-[var(--theme-danger-border)]"
                      }`}
                    >
                      {hop.status}
                    </span>
                    <span className="font-mono text-xs text-ink-light break-all">{hop.url}</span>
                  </div>
                  <span className="font-mono text-xs text-ink-light-muted">{hop.latencyMs} ms</span>
                </div>
                {hop.location ? (
                  <p className="font-mono text-xs text-copper-light break-all">↳ Location: {hop.location}</p>
                ) : null}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 pt-2 border-t border-border-dark/60 text-[11px] font-mono">
                  {Object.entries(hop.headers).map(([k, v]) => (
                    <div key={k} className="truncate">
                      <span className="text-ink-light-muted">{k}: </span>
                      <span className="text-ink-light">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Security & Caching Headers Checklist */}
          <div className="rounded-xl border border-border-dark bg-charcoal p-4 space-y-3">
            <p className={LABEL_CLASS}>Final Destination Security &amp; Caching Checklist</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SECURITY_HEADERS_CHECKLIST.map((item) => {
                const present = Boolean(finalHop.headers[item.key]);
                return (
                  <div key={item.key} className="rounded-lg border border-border-dark bg-obsidian px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                    <span className="text-ink-light">{item.label}</span>
                    {present ? (
                      <span className="inline-flex items-center gap-1 font-mono text-teal-tech shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Present
                      </span>
                    ) : (
                      <span className="font-mono text-ink-light-muted shrink-0">Absent</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* =========================================================================
 * DISPATCHER
 * ========================================================================= */
export default function WebSeoTools({ slug }: { slug: string }) {
  switch (slug) {
    case "serp-meta-preview":
      return <SerpMetaPreviewTool />;
    case "open-graph-twitter-preview":
      return <OpenGraphTwitterTool />;
    case "robots-txt-generator":
      return <RobotsTxtGeneratorTool />;
    case "sitemap-xml-generator":
      return <SitemapXmlGeneratorTool />;
    case "schema-markup-generator":
      return <SchemaMarkupGeneratorTool />;
    case "utm-link-builder":
      return <UtmLinkBuilderTool />;
    case "html-seo-analyzer":
      return <HtmlSeoAnalyzerTool />;
    case "http-header-status-checker":
      return <HttpHeaderStatusCheckerTool />;
    default:
      return <ToolAlert type="error" message={`Unknown web/SEO tool: ${slug}`} />;
  }
}
