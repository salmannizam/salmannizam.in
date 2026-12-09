"use client";

import { useMemo, useState } from "react";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import {
  CopyButton,
  DownloadButton,
  INPUT_CLASS,
  LABEL_CLASS,
  MONO_TEXTAREA_CLASS,
  ResetButton,
  ToolAlert,
  ToolButton,
  ToolStat,
  ToolTabs,
} from "@/features/tools/components/ToolWorkspaceUi";
import { computeLineDiff } from "@/features/tools/utils/diff";
import { formatBytes } from "@/features/tools/utils/clipboard";

export default function DeveloperCodeTools({ slug }: { slug: string }) {
  switch (slug) {
    case "cron-expression-generator":
      return <CronExpressionTool />;
    case "regex-tester":
      return <RegexTesterTool />;
    case "code-formatter":
      return <CodeFormatterTool />;
    case "html-entity-encoder-decoder":
      return <HtmlEntityTool />;
    case "markdown-editor":
      return <MarkdownEditorTool />;
    case "diff-checker":
      return <DiffCheckerTool />;
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------- */
/* 1. Cron Expression Generator & Next-10-Runs Parser                         */
/* -------------------------------------------------------------------------- */
function parseCronField(expr: string, min: number, max: number): Set<number> | null {
  const out = new Set<number>();
  const parts = expr.split(",");
  for (const raw of parts) {
    const part = raw.trim();
    if (!part) return null;
    const [rangePart, stepStr] = part.split("/");
    const step = stepStr !== undefined ? Number(stepStr) : 1;
    if (!Number.isInteger(step) || step <= 0) return null;

    if (rangePart === "*") {
      for (let v = min; v <= max; v += step) out.add(v);
    } else if (rangePart.includes("-")) {
      const [sStr, eStr] = rangePart.split("-");
      const s = Number(sStr);
      const e = Number(eStr);
      if (!Number.isInteger(s) || !Number.isInteger(e) || s < min || e > max || s > e) return null;
      for (let v = s; v <= e; v += step) out.add(v);
    } else {
      const val = Number(rangePart);
      if (!Number.isInteger(val) || val < min || val > max) return null;
      if (stepStr !== undefined) {
        for (let v = val; v <= max; v += step) out.add(v);
      } else {
        out.add(val);
      }
    }
  }
  return out.size > 0 ? out : null;
}

const DOW_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function describeCron(fields: string[]): string {
  const [min, hour, dom, mon, dow] = fields;
  const parts: string[] = [];
  if (min === "*" && hour === "*") parts.push("Every minute");
  else if (min.startsWith("*/") && hour === "*") parts.push(`Every ${min.slice(2)} minutes`);
  else if (hour === "*") parts.push(`At minute ${min} of every hour`);
  else if (hour.startsWith("*/")) parts.push(`At minute ${min}, every ${hour.slice(2)} hours`);
  else parts.push(`At ${hour.padStart(2, "0")}:${min.padStart(2, "0")}`);

  if (dom !== "*") parts.push(`on day ${dom} of the month`);
  if (mon !== "*") parts.push(`in month ${mon.replace(/\b(\d+)\b/g, (m) => MONTH_NAMES[Number(m)] || m)}`);
  if (dow !== "*") parts.push(`on ${dow.replace(/\b([0-6])\b/g, (d) => DOW_NAMES[Number(d)] || d)}`);
  return parts.join(", ");
}

function getNextCronRuns(expr: string, count = 10): { ok: true; summary: string; runs: Date[] } | { ok: false; error: string } {
  const fields = expr.trim().split(/\s+/);
  if (fields.length !== 5) {
    return { ok: false, error: "Enter exactly 5 space-separated fields: minute hour day-of-month month day-of-week." };
  }
  const mins = parseCronField(fields[0], 0, 59);
  const hours = parseCronField(fields[1], 0, 23);
  const doms = parseCronField(fields[2], 1, 31);
  const mons = parseCronField(fields[3], 1, 12);
  const dows = parseCronField(fields[4].replace(/7/g, "0"), 0, 6);

  if (!mins || !hours || !doms || !mons || !dows) {
    return { ok: false, error: "One or more cron fields contain out-of-range or invalid syntax." };
  }

  const runs: Date[] = [];
  const cursor = new Date();
  cursor.setSeconds(0, 0);
  cursor.setMinutes(cursor.getMinutes() + 1);

  const domWild = fields[2] === "*";
  const dowWild = fields[4] === "*";

  // Bounded search up to 2 years (~1M minutes skipped smartly by month/day/hour)
  const limitYear = cursor.getFullYear() + 3;
  let guard = 0;

  while (runs.length < count && cursor.getFullYear() <= limitYear && guard < 150000) {
    guard++;
    if (!mons.has(cursor.getMonth() + 1)) {
      cursor.setMonth(cursor.getMonth() + 1, 1);
      cursor.setHours(0, 0, 0, 0);
      continue;
    }
    const domMatch = doms.has(cursor.getDate());
    const dowMatch = dows.has(cursor.getDay());
    const dayOk = domWild && dowWild ? true : domWild ? dowMatch : dowWild ? domMatch : domMatch || dowMatch;
    if (!dayOk) {
      cursor.setDate(cursor.getDate() + 1);
      cursor.setHours(0, 0, 0, 0);
      continue;
    }
    if (!hours.has(cursor.getHours())) {
      cursor.setHours(cursor.getHours() + 1, 0, 0, 0);
      continue;
    }
    if (!mins.has(cursor.getMinutes())) {
      cursor.setMinutes(cursor.getMinutes() + 1, 0, 0);
      continue;
    }
    runs.push(new Date(cursor.getTime()));
    cursor.setMinutes(cursor.getMinutes() + 1, 0, 0);
  }

  return { ok: true, summary: describeCron(fields), runs };
}

const CRON_PRESETS = [
  { label: "Every 5 mins", expr: "*/5 * * * *" },
  { label: "Hourly", expr: "0 * * * *" },
  { label: "Daily 09:00", expr: "0 9 * * *" },
  { label: "Weekdays 09:30", expr: "30 9 * * 1-5" },
  { label: "Every Sunday Midnight", expr: "0 0 * * 0" },
  { label: "1st of Month", expr: "0 0 1 * *" },
];

function CronExpressionTool() {
  const [expr, setExpr] = useState("*/15 9-18 * * 1-5");
  const fields = useMemo(() => {
    const f = expr.trim().split(/\s+/);
    return [f[0] || "*", f[1] || "*", f[2] || "*", f[3] || "*", f[4] || "*"];
  }, [expr]);

  const setField = (index: number, val: string) => {
    const next = [...fields];
    next[index] = val || "*";
    setExpr(next.join(" "));
  };

  const parsed = useMemo(() => getNextCronRuns(expr, 10), [expr]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {CRON_PRESETS.map((p) => (
          <ToolButton key={p.expr} variant="secondary" onClick={() => setExpr(p.expr)}>
            <span>{p.label}</span>
            <span className="font-mono text-[11px] text-copper-light">{p.expr}</span>
          </ToolButton>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          aria-label="5-field cron expression"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          className={`${INPUT_CLASS} font-mono text-lg sm:text-xl tracking-wider text-center`}
        />
        <CopyButton text={expr.trim()} label="Copy Cron" toolSlug="cron-expression-generator" category="developer-tools" className="shrink-0" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: "Minute (0–59)", idx: 0 },
          { label: "Hour (0–23)", idx: 1 },
          { label: "Day Month (1–31)", idx: 2 },
          { label: "Month (1–12)", idx: 3 },
          { label: "Day Week (0–6)", idx: 4 },
        ].map((f) => (
          <div key={f.label}>
            <label className={LABEL_CLASS}>{f.label}</label>
            <input
              value={fields[f.idx]}
              onChange={(e) => setField(f.idx, e.target.value)}
              className={`${INPUT_CLASS} font-mono text-center`}
            />
          </div>
        ))}
      </div>

      {!parsed.ok ? (
        <ToolAlert type="error" message={parsed.error} />
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-copper/40 bg-charcoal p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper mb-1">
              Human-Readable Schedule
            </p>
            <p className="font-display text-xl sm:text-2xl font-semibold text-ink-light">
              {parsed.summary}
            </p>
          </div>

          <div className="space-y-2">
            <p className={LABEL_CLASS}>Next {parsed.runs.length} Scheduled Executions (Local Browser Time)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {parsed.runs.map((d, idx) => (
                <div
                  key={d.toISOString()}
                  className="px-4 py-2.5 rounded-xl border border-border-dark bg-obsidian flex items-center justify-between font-mono text-xs"
                >
                  <span className="text-copper">#{String(idx + 1).padStart(2, "0")}</span>
                  <span className="text-ink-light">{d.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Regex Tester, Match Highlighter & Cheat Sheet                           */
/* -------------------------------------------------------------------------- */
const REGEX_PRESETS = [
  { label: "Email", pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}", flags: "g" },
  { label: "URL", pattern: "https?:\\/\\/[\\w.-]+(?:\\/[\\w./?%&=-]*)?", flags: "g" },
  { label: "ISO Date", pattern: "(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})", flags: "g" },
  { label: "IPv4", pattern: "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b", flags: "g" },
];

const REGEX_CHEATSHEET = [
  { token: "\\d / \\D", desc: "Digit (0–9) / Non-digit" },
  { token: "\\w / \\W", desc: "Word char (A-Z, 0-9, _) / Non-word" },
  { token: "\\s / \\S", desc: "Whitespace / Non-whitespace" },
  { token: "^ / $", desc: "Start / End of string (or line with `m`)" },
  { token: "+ / * / ?", desc: "1 or more / 0 or more / Optional" },
  { token: "{n,m}", desc: "Between n and m repetitions" },
  { token: "(...) / (?:...)", desc: "Capture group / Non-capturing group" },
  { token: "(?<name>...)", desc: "Named capture group" },
];

function RegexTesterTool() {
  const [pattern, setPattern] = useState("(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})");
  const [flags, setFlags] = useState("gm");
  const [testText, setTestText] = useState(
    "Release 1: 2026-09-14 deployed by salman.nizam@coderlala.com\nRelease 2: 2026-12-09 live at https://salmannizam.in/tools"
  );
  const [replaceWith, setReplaceWith] = useState("$3/$2/$1");

  const analysis = useMemo(() => {
    if (!pattern) return { ok: true as const, matches: [] as RegExpExecArray[], segments: [{ text: testText, match: false }], replaced: testText };
    if (testText.length > 50000) {
      return { ok: false as const, error: "Test text exceeds 50,000-character safety cap." };
    }
    try {
      const safeFlags = flags.replace(/[^gimsuy]/g, "");
      const rx = new RegExp(pattern, safeFlags);
      const matches: RegExpExecArray[] = [];
      const started = performance.now();

      if (safeFlags.includes("g")) {
        let m: RegExpExecArray | null;
        let guard = 0;
        while ((m = rx.exec(testText)) !== null && guard < 500) {
          guard++;
          matches.push(m);
          if (m[0].length === 0) rx.lastIndex++;
          if (performance.now() - started > 300) {
            return { ok: false as const, error: "Regex execution exceeded 300ms ReDoS safety timeout. Simplify nested quantifiers." };
          }
        }
      } else {
        const single = rx.exec(testText);
        if (single) matches.push(single);
      }

      const segments: { text: string; match: boolean; idx?: number }[] = [];
      let cursor = 0;
      matches.forEach((m, idx) => {
        if (m.index > cursor) segments.push({ text: testText.slice(cursor, m.index), match: false });
        segments.push({ text: m[0], match: true, idx });
        cursor = m.index + m[0].length;
      });
      if (cursor < testText.length) segments.push({ text: testText.slice(cursor), match: false });

      const replaced = testText.replace(new RegExp(pattern, safeFlags), replaceWith);
      return { ok: true as const, matches, segments, replaced };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : "Invalid regex syntax" };
    }
  }, [pattern, flags, testText, replaceWith]);

  const toggleFlag = (f: string) => {
    setFlags((prev) => (prev.includes(f) ? prev.replace(f, "") : prev + f));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">Presets:</span>
        {REGEX_PRESETS.map((p) => (
          <ToolButton key={p.label} variant="secondary" onClick={() => { setPattern(p.pattern); setFlags(p.flags); }}>
            {p.label}
          </ToolButton>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        <div className="md:col-span-8">
          <label htmlFor="rx-pat" className={LABEL_CLASS}>Regular Expression Pattern</label>
          <div className="flex items-center rounded-xl border border-border-dark bg-charcoal px-3 focus-within:border-copper">
            <span className="font-mono text-copper">/</span>
            <input
              id="rx-pat"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              className="w-full px-2 py-2.5 bg-transparent font-mono text-sm text-ink-light focus:outline-none"
            />
            <span className="font-mono text-copper">/{flags}</span>
          </div>
        </div>
        <div className="md:col-span-4">
          <p className={LABEL_CLASS}>Flags</p>
          <div className="flex flex-wrap gap-1.5">
            {["g", "i", "m", "s", "u"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => toggleFlag(f)}
                className={`w-10 h-10 rounded-xl border font-mono text-xs transition-colors cursor-pointer ${
                  flags.includes(f)
                    ? "bg-copper border-copper text-obsidian font-semibold"
                    : "bg-charcoal border-border-dark text-ink-light-muted hover:text-ink-light"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!analysis.ok ? <ToolAlert type="error" message={analysis.error} /> : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rx-text" className={LABEL_CLASS}>Test String</label>
          <textarea id="rx-text" rows={6} value={testText} onChange={(e) => setTestText(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <p className={LABEL_CLASS}>
            Live Match Highlight ({analysis.ok ? `${analysis.matches.length} matches` : "Error"})
          </p>
          <div className="min-h-[152px] p-4 rounded-xl border border-border-dark bg-obsidian font-mono text-[13px] leading-relaxed whitespace-pre-wrap break-words text-ink-light">
            {analysis.ok
              ? analysis.segments.map((seg, i) =>
                  seg.match ? (
                    <mark key={i} className="rounded px-0.5 bg-copper/30 text-copper-light border border-copper/50">
                      {seg.text || "∅"}
                    </mark>
                  ) : (
                    <span key={i}>{seg.text}</span>
                  )
                )
              : null}
          </div>
        </div>
      </div>

      {analysis.ok && analysis.matches.length > 0 ? (
        <div className="space-y-2">
          <p className={LABEL_CLASS}>Captured Matches &amp; Groups</p>
          <div className="overflow-x-auto rounded-xl border border-border-dark bg-obsidian">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-charcoal text-copper-light border-b border-border-dark">
                <tr>
                  <th className="px-3 py-2">#</th>
                  <th className="px-3 py-2">Index</th>
                  <th className="px-3 py-2">Match</th>
                  <th className="px-3 py-2">Groups</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-dark/60 text-ink-light">
                {analysis.matches.slice(0, 40).map((m, idx) => (
                  <tr key={idx}>
                    <td className="px-3 py-2 text-ink-light-muted">{idx + 1}</td>
                    <td className="px-3 py-2 text-ink-light-muted">{m.index}</td>
                    <td className="px-3 py-2 text-copper-light">{m[0]}</td>
                    <td className="px-3 py-2 text-teal-tech">
                      {m.groups
                        ? JSON.stringify(m.groups)
                        : m.length > 1
                          ? JSON.stringify(m.slice(1))
                          : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-border-dark">
        <div className="space-y-2">
          <label htmlFor="rx-rep" className={LABEL_CLASS}>Replace Preview Template (supports $1, $2, $&lt;name&gt;)</label>
          <input id="rx-rep" value={replaceWith} onChange={(e) => setReplaceWith(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
          {analysis.ok ? (
            <pre className="p-3.5 rounded-xl border border-border-dark bg-obsidian font-mono text-xs text-ink-light whitespace-pre-wrap">
              {analysis.replaced}
            </pre>
          ) : null}
        </div>
        <div className="space-y-2">
          <p className={LABEL_CLASS}>Quick Cheat Sheet</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {REGEX_CHEATSHEET.map((item) => (
              <div key={item.token} className="px-3 py-2 rounded-lg border border-border-dark bg-charcoal text-xs">
                <span className="font-mono text-copper-light">{item.token}</span>
                <p className="text-ink-light-muted text-[11px] mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. HTML / CSS / JavaScript Formatter & Minifier                            */
/* -------------------------------------------------------------------------- */
function formatCss(code: string): string {
  const clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").trim();
  return clean
    .replace(/\s*\{\s*/g, " {\n  ")
    .replace(/\s*;\s*/g, ";\n  ")
    .replace(/\s*\}\s*/g, "\n}\n\n")
    .replace(/  \n\}/g, "}")
    .trim();
}

function minifyCss(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,>+~])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

function formatJsBasic(code: string): string {
  let indent = 0;
  const lines = code
    .replace(/\r\n/g, "\n")
    .replace(/;\s*/g, ";\n")
    .replace(/\{\s*/g, "{\n")
    .replace(/\s*\}/g, "\n}\n")
    .split("\n");
  const out: string[] = [];
  for (const raw of lines) {
    const l = raw.trim();
    if (!l) continue;
    if (l.startsWith("}") || l.startsWith("]") || l.startsWith(")")) indent = Math.max(0, indent - 1);
    out.push("  ".repeat(indent) + l);
    if (l.endsWith("{") || l.endsWith("[")) indent++;
  }
  return out.join("\n");
}

function minifyJsBasic(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:\\])\/\/.*$/gm, "$1")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function formatHtmlBasic(code: string): string {
  const voidTags = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
  const tokens = code.replace(/>\s+</g, "><").replace(/(>)(<)/g, "$1\n$2").split("\n");
  let level = 0;
  const out: string[] = [];
  for (const raw of tokens) {
    const line = raw.trim();
    if (!line) continue;
    if (/^<\//.test(line)) level = Math.max(0, level - 1);
    out.push("  ".repeat(level) + line);
    const openMatch = line.match(/^<([a-zA-Z0-9-]+)(?:\s[^>]*)?>$/);
    if (openMatch && !voidTags.test(openMatch[1]) && !/<\/[^>]+>$/.test(line)) {
      level++;
    }
  }
  return out.join("\n");
}

const CODE_SAMPLES = {
  html: `<section class="hero"><div class="container"><h1>Salman Nizam</h1><p>Software Architect &amp; Co-Founder</p><a href="/tools">Explore Tools</a></div></section>`,
  css: `.card{background:#151A24;border:1px solid #222938;border-radius:16px;padding:24px;color:#F4F5F7;}.card:hover{border-color:#D99B58;}`,
  js: `function greet(name){const msg="Hello, "+name;return {ok:true,message:msg};}`,
};

function CodeFormatterTool() {
  const [lang, setLang] = useState<"html" | "css" | "js">("css");
  const [action, setAction] = useState<"format" | "minify">("format");
  const [input, setInput] = useState(CODE_SAMPLES.css);

  const output = useMemo(() => {
    if (!input.trim()) return "";
    if (lang === "css") return action === "format" ? formatCss(input) : minifyCss(input);
    if (lang === "html") {
      return action === "format"
        ? formatHtmlBasic(input)
        : input.replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").trim();
    }
    return action === "format" ? formatJsBasic(input) : minifyJsBasic(input);
  }, [input, lang, action]);

  const inSize = new TextEncoder().encode(input).length;
  const outSize = new TextEncoder().encode(output).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <ToolTabs
            value={lang}
            onChange={(l) => {
              setLang(l);
              setInput(CODE_SAMPLES[l]);
            }}
            tabs={[
              { id: "html", label: "HTML" },
              { id: "css", label: "CSS" },
              { id: "js", label: "JavaScript" },
            ]}
          />
          <ToolTabs
            value={action}
            onChange={setAction}
            tabs={[
              { id: "format", label: "Format / Beautify" },
              { id: "minify", label: "Minify" },
            ]}
          />
        </div>
        <ResetButton onClick={() => setInput("")} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-in" className={LABEL_CLASS}>Input {lang.toUpperCase()} ({formatBytes(inSize)})</label>
          <textarea id="cf-in" rows={12} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="cf-out" className={LABEL_CLASS}>Output ({formatBytes(outSize)})</label>
          <textarea id="cf-out" rows={12} readOnly spellCheck={false} value={output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={output} toolSlug="code-formatter" category="developer-tools" />
        <DownloadButton content={output} filename={`output.${lang}`} toolSlug="code-formatter" category="developer-tools" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. HTML Entity Encoder & Decoder                                           */
/* -------------------------------------------------------------------------- */
function encodeHtmlEntities(str: string, encodeNonAscii: boolean): string {
  const basic = str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
  if (!encodeNonAscii) return basic;
  return Array.from(basic)
    .map((ch) => {
      const code = ch.codePointAt(0) ?? 0;
      return code > 127 ? `&#${code};` : ch;
    })
    .join("");
}

function decodeHtmlEntitiesSafe(str: string): string {
  if (typeof DOMParser === "undefined") return str;
  const doc = new DOMParser().parseFromString(str, "text/html");
  return doc.documentElement.textContent || "";
}

function HtmlEntityTool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [nonAscii, setNonAscii] = useState(false);
  const [input, setInput] = useState('<a href="https://salmannizam.in">Salman\'s Tools & Docs © 2026</a>');

  const output = useMemo(
    () => (mode === "encode" ? encodeHtmlEntities(input, nonAscii) : decodeHtmlEntitiesSafe(input)),
    [input, mode, nonAscii]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <ToolTabs
            value={mode}
            onChange={setMode}
            tabs={[
              { id: "encode", label: "Encode Entities" },
              { id: "decode", label: "Decode Entities" },
            ]}
          />
          {mode === "encode" ? (
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
              <input type="checkbox" checked={nonAscii} onChange={(e) => setNonAscii(e.target.checked)} className="accent-[#D99B58]" />
              <span>Encode Non-ASCII (©, —, ₹)</span>
            </label>
          ) : null}
        </div>
        <ResetButton onClick={() => setInput("")} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ent-in" className={LABEL_CLASS}>Input</label>
          <textarea id="ent-in" rows={8} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="ent-out" className={LABEL_CLASS}>Output</label>
          <textarea id="ent-out" rows={8} readOnly value={output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <CopyButton text={output} toolSlug="html-entity-encoder-decoder" category="developer-tools" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Markdown Editor, Live Preview & HTML ↔ Markdown Converter               */
/* -------------------------------------------------------------------------- */
const SAMPLE_MD = `## Architecture Notes

Welcome to the **Markdown Editor & Previewer** — rendered safely in your browser.

### Key Highlights
- Supports **GitHub-Flavored Markdown** tables & code blocks
- Strict HTML sanitization before preview
- Export clean HTML or convert HTML back to Markdown

\`\`\`ts
export const site = "https://salmannizam.in/tools";
\`\`\`

| Format | Direction | Speed |
| --- | --- | --- |
| Markdown | MD → HTML | Instant |
| HTML | HTML → MD | Instant |
`;

function htmlToMarkdownSimple(html: string): string {
  return html
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "# $1\n\n")
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "## $1\n\n")
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "### $1\n\n")
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, "**$1**")
    .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, "**$1**")
    .replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, "*$1*")
    .replace(/<i[^>]*>([\s\S]*?)<\/i>/gi, "*$1*")
    .replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, "`$1`")
    .replace(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)")
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "- $1\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function MarkdownEditorTool() {
  const [tab, setTab] = useState<"editor" | "html-to-md">("editor");
  const [md, setMd] = useState(SAMPLE_MD);
  const [rightView, setRightView] = useState<"preview" | "html">("preview");
  const [htmlIn, setHtmlIn] = useState("<h2>Hello World</h2><p>Built by <strong>Salman Nizam</strong> — visit <a href=\"https://salmannizam.in\">salmannizam.in</a>.</p><ul><li>Fast</li><li>Private</li></ul>");

  const sanitizedHtml = useMemo(() => {
    const raw = marked.parse(md, { async: false, gfm: true, breaks: false }) as string;
    return sanitizeHtml(raw, {
      allowedTags: sanitizeHtml.defaults.allowedTags.concat(["h1", "h2", "h3", "img", "del"]),
      allowedAttributes: {
        ...sanitizeHtml.defaults.allowedAttributes,
        a: ["href", "target", "rel"],
        code: ["class"],
      },
    });
  }, [md]);

  const mdFromHtml = useMemo(() => htmlToMarkdownSimple(htmlIn), [htmlIn]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToolTabs
          value={tab}
          onChange={setTab}
          tabs={[
            { id: "editor", label: "Markdown Editor & Preview" },
            { id: "html-to-md", label: "HTML → Markdown" },
          ]}
        />
        {tab === "editor" ? (
          <ToolTabs
            value={rightView}
            onChange={setRightView}
            tabs={[
              { id: "preview", label: "Live Preview" },
              { id: "html", label: "Generated HTML" },
            ]}
          />
        ) : null}
      </div>

      {tab === "editor" ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label htmlFor="md-in" className={LABEL_CLASS}>Markdown Source</label>
              <textarea id="md-in" rows={16} value={md} onChange={(e) => setMd(e.target.value)} className={MONO_TEXTAREA_CLASS} />
            </div>
            <div>
              <p className={LABEL_CLASS}>{rightView === "preview" ? "Sanitized Live Preview" : "Compiled HTML"}</p>
              {rightView === "preview" ? (
                <div
                  className="min-h-[380px] max-h-[440px] overflow-y-auto p-5 rounded-xl border border-border-dark bg-charcoal article-prose"
                  dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
                />
              ) : (
                <textarea rows={16} readOnly value={sanitizedHtml} className={MONO_TEXTAREA_CLASS} />
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={md} label="Copy Markdown" toolSlug="markdown-editor" category="developer-tools" />
            <CopyButton text={sanitizedHtml} label="Copy HTML" toolSlug="markdown-editor" category="developer-tools" />
            <DownloadButton content={md} filename="document.md" mimeType="text/markdown" label="Download .md" toolSlug="markdown-editor" category="developer-tools" />
            <DownloadButton content={sanitizedHtml} filename="document.html" mimeType="text/html" label="Download .html" toolSlug="markdown-editor" category="developer-tools" />
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label htmlFor="h2m-in" className={LABEL_CLASS}>HTML Input</label>
              <textarea id="h2m-in" rows={11} value={htmlIn} onChange={(e) => setHtmlIn(e.target.value)} className={MONO_TEXTAREA_CLASS} />
            </div>
            <div>
              <label htmlFor="h2m-out" className={LABEL_CLASS}>Markdown Output</label>
              <textarea id="h2m-out" rows={11} readOnly value={mdFromHtml} className={MONO_TEXTAREA_CLASS} />
            </div>
          </div>
          <CopyButton text={mdFromHtml} label="Copy Markdown" toolSlug="markdown-editor" category="developer-tools" />
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Diff Checker                                                            */
/* -------------------------------------------------------------------------- */
function DiffCheckerTool() {
  const [left, setLeft] = useState(
    `{\n  "domain": "www.salmannizam.in",\n  "port": 3000,\n  "theme": "split-light",\n  "analytics": false\n}`
  );
  const [right, setRight] = useState(
    `{\n  "domain": "salmannizam.in",\n  "port": 4007,\n  "theme": "layered-dark",\n  "analytics": true,\n  "tools": 86\n}`
  );
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [ignoreCase, setIgnoreCase] = useState(false);

  const diff = useMemo(
    () => computeLineDiff(left, right, { ignoreWhitespace, ignoreCase }),
    [left, right, ignoreWhitespace, ignoreCase]
  );

  const unifiedPatch = useMemo(
    () =>
      diff.lines
        .map((l) => `${l.type === "added" ? "+" : l.type === "removed" ? "-" : " "} ${l.text}`)
        .join("\n"),
    [diff.lines]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2.5">
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={ignoreWhitespace} onChange={(e) => setIgnoreWhitespace(e.target.checked)} className="accent-[#D99B58]" />
            <span>Ignore Whitespace</span>
          </label>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} className="accent-[#D99B58]" />
            <span>Ignore Case</span>
          </label>
        </div>
        <div className="flex gap-2">
          <CopyButton text={unifiedPatch} label="Copy Patch" toolSlug="diff-checker" category="developer-tools" />
          <ResetButton onClick={() => { setLeft(""); setRight(""); }} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="diff-l" className={LABEL_CLASS}>Original (Left)</label>
          <textarea id="diff-l" rows={8} spellCheck={false} value={left} onChange={(e) => setLeft(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="diff-r" className={LABEL_CLASS}>Modified (Right)</label>
          <textarea id="diff-r" rows={8} spellCheck={false} value={right} onChange={(e) => setRight(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      {diff.truncated ? (
        <ToolAlert type="info" message="Large file truncated at 800 lines per side for responsive browser performance." />
      ) : null}

      <div className="grid grid-cols-3 gap-3">
        <ToolStat label="Lines Added" value={`+${diff.added}`} accent="teal" />
        <ToolStat label="Lines Removed" value={`-${diff.removed}`} accent="copper" />
        <ToolStat label="Unchanged" value={diff.unchanged} />
      </div>

      <div className="rounded-xl border border-border-dark bg-obsidian overflow-x-auto font-mono text-xs">
        {diff.lines.map((line, idx) => (
          <div
            key={idx}
            className={`grid grid-cols-[44px_44px_24px_1fr] px-3 py-1 border-b border-border-dark/40 last:border-b-0 ${
              line.type === "added"
                ? "bg-[var(--theme-success-bg)] text-[var(--theme-success-text)]"
                : line.type === "removed"
                  ? "bg-[var(--theme-danger-bg)] text-[var(--theme-danger-text)]"
                  : "text-ink-light-muted"
            }`}
          >
            <span className="opacity-50 select-none">{line.leftLine ?? ""}</span>
            <span className="opacity-50 select-none">{line.rightLine ?? ""}</span>
            <span className="font-bold select-none">
              {line.type === "added" ? "+" : line.type === "removed" ? "−" : " "}
            </span>
            <span className="whitespace-pre">{line.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
