"use client";

import { useMemo, useState } from "react";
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

export default function TextTools({ slug }: { slug: string }) {
  switch (slug) {
    case "word-counter":
      return <WordCounterTool />;
    case "case-converter":
      return <CaseConverterTool />;
    case "text-cleaner":
      return <TextCleanerTool />;
    case "duplicate-line-remover":
      return <DuplicateLineRemoverTool />;
    case "find-and-replace":
      return <FindReplaceTool />;
    case "slug-generator":
      return <SlugGeneratorTool />;
    case "text-reverser-repeater":
      return <TextReverserRepeaterTool />;
    case "text-binary-hex-ascii":
      return <TextBinaryHexAsciiTool />;
    case "email-url-extractor":
      return <EmailUrlExtractorTool />;
    case "lorem-ipsum-generator":
      return <LoremIpsumTool />;
    default:
      return null;
  }
}

const ENGLISH_STOP_WORDS = new Set([
  "the", "and", "for", "that", "with", "this", "from", "your", "have", "are", "was", "were",
  "will", "can", "into", "about", "their", "they", "them", "been", "has", "not", "but", "you", "our", "all", "one", "out", "use",
]);

/* -------------------------------------------------------------------------- */
/* 1. Word, Character, Reading Time & Keyword Density Counter                 */
/* -------------------------------------------------------------------------- */
function WordCounterTool() {
  const [text, setText] = useState(
    "Building scalable software systems requires architectural clarity, clean database schemas, and disciplined testing. Fast developer utilities help engineering teams inspect payloads, optimize images, and ship reliable products faster."
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/) : [];
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length : 0;
    const readingMins = Math.max(words.length > 0 ? 1 : 0, Math.ceil(words.length / 225));
    const speakingMins = Math.max(words.length > 0 ? 1 : 0, Math.ceil(words.length / 135));

    const freq = new Map<string, number>();
    for (const rawWord of words) {
      const w = rawWord.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (w.length >= 3 && !ENGLISH_STOP_WORDS.has(w)) {
        freq.set(w, (freq.get(w) || 0) + 1);
      }
    }
    const topKeywords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word, count]) => ({
        word,
        count,
        density: words.length > 0 ? ((count / words.length) * 100).toFixed(1) : "0",
      }));

    return { words: words.length, chars, charsNoSpaces, sentences, paragraphs, readingMins, speakingMins, topKeywords };
  }, [text]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <ToolStat label="Words" value={stats.words.toLocaleString()} accent="copper" />
        <ToolStat label="Characters" value={stats.chars.toLocaleString()} />
        <ToolStat label="No Spaces" value={stats.charsNoSpaces.toLocaleString()} />
        <ToolStat label="Sentences" value={stats.sentences} />
        <ToolStat label="Paragraphs" value={stats.paragraphs} />
        <ToolStat label="Read Time" value={`${stats.readingMins} min`} sub={`Speak: ${stats.speakingMins}m`} accent="teal" />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="wc-in" className={LABEL_CLASS}>Your Text</label>
          <div className="flex gap-2">
            <CopyButton text={text} label="Copy Text" toolSlug="word-counter" category="text-tools" />
            <ResetButton onClick={() => setText("")} />
          </div>
        </div>
        <textarea id="wc-in" rows={9} value={text} onChange={(e) => setText(e.target.value)} placeholder="Start typing or paste an article..." className={MONO_TEXTAREA_CLASS} />
      </div>

      {stats.topKeywords.length > 0 ? (
        <div className="space-y-2">
          <p className={LABEL_CLASS}>Top Keyword Density (Stop Words Filtered)</p>
          <div className="flex flex-wrap gap-2">
            {stats.topKeywords.map((k) => (
              <span key={k.word} className="px-3 py-1.5 rounded-full border border-border-dark bg-charcoal font-mono text-xs text-ink-light">
                {k.word} <span className="text-copper-light ml-1">{k.count}× ({k.density}%)</span>
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Case Converter                                                          */
/* -------------------------------------------------------------------------- */
const MINOR_WORDS = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "if", "in", "nor", "of", "on", "or", "per", "the", "to", "vs"]);

function splitWords(line: string): string[] {
  return line
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function transformCase(text: string, kind: string): string {
  switch (kind) {
    case "upper": return text.toUpperCase();
    case "lower": return text.toLowerCase();
    case "sentence":
      return text.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (c) => c.toUpperCase());
    case "title":
      return text.split("\n").map((line) => {
        const words = line.toLowerCase().split(/\s+/);
        return words
          .map((w, i) => (i > 0 && i < words.length - 1 && MINOR_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
          .join(" ");
      }).join("\n");
    case "camel":
      return text.split("\n").map((line) => {
        const w = splitWords(line);
        return w.map((word, i) => (i === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())).join("");
      }).join("\n");
    case "pascal":
      return text.split("\n").map((line) => splitWords(line).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("")).join("\n");
    case "snake":
      return text.split("\n").map((line) => splitWords(line).map((w) => w.toLowerCase()).join("_")).join("\n");
    case "kebab":
      return text.split("\n").map((line) => splitWords(line).map((w) => w.toLowerCase()).join("-")).join("\n");
    case "constant":
      return text.split("\n").map((line) => splitWords(line).map((w) => w.toUpperCase()).join("_")).join("\n");
    default:
      return text;
  }
}

function CaseConverterTool() {
  const [text, setText] = useState("salman nizam software architect and full stack developer");
  const [active, setActive] = useState("title");

  const output = useMemo(() => transformCase(text, active), [text, active]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "title", label: "Title Case" },
          { id: "sentence", label: "Sentence case" },
          { id: "upper", label: "UPPERCASE" },
          { id: "lower", label: "lowercase" },
          { id: "camel", label: "camelCase" },
          { id: "pascal", label: "PascalCase" },
          { id: "snake", label: "snake_case" },
          { id: "kebab", label: "kebab-case" },
          { id: "constant", label: "CONSTANT_CASE" },
        ].map((c) => (
          <ToolButton key={c.id} variant={active === c.id ? "primary" : "secondary"} onClick={() => setActive(c.id)}>
            {c.label}
          </ToolButton>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_CLASS}>Input Text</label>
          <textarea rows={7} value={text} onChange={(e) => setText(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Converted Result</label>
          <textarea rows={7} readOnly value={output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={output} toolSlug="case-converter" category="text-tools" />
        <ResetButton onClick={() => setText("")} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Text Cleaner                                                            */
/* -------------------------------------------------------------------------- */
function TextCleanerTool() {
  const [input, setInput] = useState("   Hello    world!   \n\n\n\n   Extra   spaces   and    blank lines.\n   <p>Optional HTML tag</p>   ");
  const [trimLines, setTrimLines] = useState(true);
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [joinBreaks, setJoinBreaks] = useState(false);
  const [stripHtml, setStripHtml] = useState(false);

  const output = useMemo(() => {
    let out = input;
    if (stripHtml) out = out.replace(/<[^>]*>/g, "");
    let lines = out.split(/\r?\n/);
    if (trimLines) lines = lines.map((l) => l.trim());
    if (collapseSpaces) lines = lines.map((l) => l.replace(/[ \t]{2,}/g, " "));
    if (removeEmpty) lines = lines.filter((l) => l.trim().length > 0);
    out = joinBreaks ? lines.join(" ").replace(/\s{2,}/g, " ").trim() : lines.join("\n");
    return out;
  }, [input, trimLines, collapseSpaces, removeEmpty, joinBreaks, stripHtml]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2.5">
        {[
          { label: "Trim Line Edges", v: trimLines, s: setTrimLines },
          { label: "Collapse Extra Spaces", v: collapseSpaces, s: setCollapseSpaces },
          { label: "Remove Empty Lines", v: removeEmpty, s: setRemoveEmpty },
          { label: "Remove All Line Breaks", v: joinBreaks, s: setJoinBreaks },
          { label: "Strip HTML Tags", v: stripHtml, s: setStripHtml },
        ].map((o) => (
          <label key={o.label} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={o.v} onChange={(e) => o.s(e.target.checked)} className="accent-[#D99B58]" />
            <span>{o.label}</span>
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div><label className={LABEL_CLASS}>Messy Input ({input.length} chars)</label><textarea rows={9} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} /></div>
        <div><label className={LABEL_CLASS}>Cleaned Output ({output.length} chars)</label><textarea rows={9} readOnly value={output} className={MONO_TEXTAREA_CLASS} /></div>
      </div>

      <div className="flex gap-2">
        <CopyButton text={output} label="Copy Cleaned Text" toolSlug="text-cleaner" category="text-tools" />
        <ResetButton onClick={() => setInput("")} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Duplicate Line Remover & Line Sorter                                    */
/* -------------------------------------------------------------------------- */
function DuplicateLineRemoverTool() {
  const [input, setInput] = useState("Next.js\nNestJS\nMongoDB\nnext.js\nRedis\nAWS\nDocker\nMongoDB\nTypeScript");
  const [ignoreCase, setIgnoreCase] = useState(true);
  const [trimEach, setTrimEach] = useState(true);
  const [sortMode, setSortMode] = useState<"keep" | "az" | "za" | "natural" | "len">("az");

  const res = useMemo(() => {
    const rawLines = input.split(/\r?\n/).filter((l) => l.trim().length > 0);
    const seen = new Set<string>();
    const unique: string[] = [];
    for (const line of rawLines) {
      const clean = trimEach ? line.trim() : line;
      const key = ignoreCase ? clean.toLowerCase() : clean;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(clean);
      }
    }
    const sorted = [...unique];
    if (sortMode === "az") sorted.sort((a, b) => a.localeCompare(b));
    else if (sortMode === "za") sorted.sort((a, b) => b.localeCompare(a));
    else if (sortMode === "natural") sorted.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
    else if (sortMode === "len") sorted.sort((a, b) => a.length - b.length || a.localeCompare(b));

    return {
      originalCount: rawLines.length,
      uniqueCount: sorted.length,
      removed: rawLines.length - sorted.length,
      output: sorted.join("\n"),
    };
  }, [input, ignoreCase, trimEach, sortMode]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <select value={sortMode} onChange={(e) => setSortMode(e.target.value as "keep" | "az" | "za" | "natural" | "len")} className={`${INPUT_CLASS} w-48 font-mono`}>
            <option value="keep">Keep Original Order</option>
            <option value="az">Sort A → Z</option>
            <option value="za">Sort Z → A</option>
            <option value="natural">Natural Numeric Sort</option>
            <option value="len">Shortest → Longest</option>
          </select>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} className="accent-[#D99B58]" />
            <span>Case-Insensitive</span>
          </label>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={trimEach} onChange={(e) => setTrimEach(e.target.checked)} className="accent-[#D99B58]" />
            <span>Trim Lines</span>
          </label>
        </div>
        <ResetButton onClick={() => setInput("")} />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <ToolStat label="Original Lines" value={res.originalCount} />
        <ToolStat label="Unique Lines" value={res.uniqueCount} accent="teal" />
        <ToolStat label="Duplicates Removed" value={res.removed} accent="copper" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div><label className={LABEL_CLASS}>Input List</label><textarea rows={10} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} /></div>
        <div><label className={LABEL_CLASS}>Deduplicated &amp; Sorted Output</label><textarea rows={10} readOnly value={res.output} className={MONO_TEXTAREA_CLASS} /></div>
      </div>

      <CopyButton text={res.output} toolSlug="duplicate-line-remover" category="text-tools" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Find & Replace                                                          */
/* -------------------------------------------------------------------------- */
function FindReplaceTool() {
  const [text, setText] = useState("http://salmannizam.in/about\nhttp://salmannizam.in/projects\nhttp://salmannizam.in/tools");
  const [find, setFind] = useState("http://");
  const [replace, setReplace] = useState("https://");
  const [useRegex, setUseRegex] = useState(false);
  const [matchCase, setMatchCase] = useState(false);

  const res = useMemo(() => {
    if (!find) return { ok: true as const, count: 0, output: text };
    try {
      const escaped = useRegex ? find : find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(escaped, matchCase ? "g" : "gi");
      const matches = text.match(rx);
      const repStr = useRegex ? replace.replace(/\\n/g, "\n").replace(/\\t/g, "\t") : replace;
      return { ok: true as const, count: matches ? matches.length : 0, output: text.replace(rx, repStr) };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : "Invalid regex", count: 0, output: text };
    }
  }, [text, find, replace, useRegex, matchCase]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className={LABEL_CLASS}>Find</label><input value={find} onChange={(e) => setFind(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
        <div><label className={LABEL_CLASS}>Replace With</label><input value={replace} onChange={(e) => setReplace(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2.5">
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={matchCase} onChange={(e) => setMatchCase(e.target.checked)} className="accent-[#D99B58]" />
            <span>Match Case</span>
          </label>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={useRegex} onChange={(e) => setUseRegex(e.target.checked)} className="accent-[#D99B58]" />
            <span>Regex Mode</span>
          </label>
          <span className="px-3 py-2 rounded-xl bg-charcoal border border-border-dark font-mono text-xs text-teal-tech">
            {res.count} matches replaced
          </span>
        </div>
        <ToolButton variant="secondary" onClick={() => setText(res.output)}>Apply to Input</ToolButton>
      </div>

      {!res.ok ? <ToolAlert type="error" message={res.error} /> : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div><label className={LABEL_CLASS}>Source Text</label><textarea rows={9} value={text} onChange={(e) => setText(e.target.value)} className={MONO_TEXTAREA_CLASS} /></div>
        <div><label className={LABEL_CLASS}>Replaced Output</label><textarea rows={9} readOnly value={res.output} className={MONO_TEXTAREA_CLASS} /></div>
      </div>

      <CopyButton text={res.output} toolSlug="find-and-replace" category="text-tools" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Slug Generator & Slug to Text                                           */
/* -------------------------------------------------------------------------- */
function slugifyLine(str: string, sep: "-" | "_", removeStop: boolean): string {
  const words = str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const filtered = removeStop ? words.filter((w) => !ENGLISH_STOP_WORDS.has(w)) : words;
  return (filtered.length ? filtered : words).join(sep);
}

function SlugGeneratorTool() {
  const [mode, setMode] = useState<"to-slug" | "to-text">("to-slug");
  const [input, setInput] = useState("How to Build a Scalable Next.js & MongoDB Platform in 2026!");
  const [sep, setSep] = useState<"-" | "_">("-");
  const [removeStop, setRemoveStop] = useState(false);

  const output = useMemo(() => {
    return input
      .split(/\r?\n/)
      .map((line) => {
        if (!line.trim()) return "";
        if (mode === "to-slug") return slugifyLine(line, sep, removeStop);
        return line
          .trim()
          .replace(/^.*\//, "")
          .replace(/[-_]+/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());
      })
      .join("\n");
  }, [input, mode, sep, removeStop]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <ToolTabs
          value={mode}
          onChange={setMode}
          tabs={[
            { id: "to-slug", label: "Text → URL Slug" },
            { id: "to-text", label: "Slug → Readable Title" },
          ]}
        />
        {mode === "to-slug" ? (
          <>
            <select value={sep} onChange={(e) => setSep(e.target.value as "-" | "_")} className={`${INPUT_CLASS} w-36 font-mono`}>
              <option value="-">Hyphen (-)</option>
              <option value="_">Underscore (_)</option>
            </select>
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
              <input type="checkbox" checked={removeStop} onChange={(e) => setRemoveStop(e.target.checked)} className="accent-[#D99B58]" />
              <span>Remove Stop Words</span>
            </label>
          </>
        ) : null}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div><label className={LABEL_CLASS}>Input (Supports multiple lines)</label><textarea rows={5} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} /></div>
        <div><label className={LABEL_CLASS}>Output</label><textarea rows={5} readOnly value={output} className={MONO_TEXTAREA_CLASS} /></div>
      </div>

      <CopyButton text={output} toolSlug="slug-generator" category="text-tools" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Reverse Text & Text Repeater                                            */
/* -------------------------------------------------------------------------- */
function TextReverserRepeaterTool() {
  const [mode, setMode] = useState<"chars" | "words" | "lines" | "repeat">("chars");
  const [input, setInput] = useState("Building Digital Products");
  const [times, setTimes] = useState(5);
  const [sep, setSep] = useState("\n");

  const output = useMemo(() => {
    if (mode === "chars") return Array.from(input).reverse().join("");
    if (mode === "words") return input.split(/\s+/).reverse().join(" ");
    if (mode === "lines") return input.split(/\r?\n/).reverse().join("\n");
    const safeTimes = Math.min(1000, Math.max(1, times));
    return Array.from({ length: safeTimes }, () => input).join(sep);
  }, [input, mode, times, sep]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <ToolTabs
          value={mode}
          onChange={setMode}
          tabs={[
            { id: "chars", label: "Reverse Chars" },
            { id: "words", label: "Reverse Words" },
            { id: "lines", label: "Reverse Lines" },
            { id: "repeat", label: "Repeat Text" },
          ]}
        />
        {mode === "repeat" ? (
          <div className="flex items-center gap-2">
            <input type="number" min={1} max={1000} value={times} onChange={(e) => setTimes(Number(e.target.value) || 1)} className={`${INPUT_CLASS} w-24 font-mono`} />
            <select value={sep} onChange={(e) => setSep(e.target.value)} className={`${INPUT_CLASS} w-36 font-mono`}>
              <option value={"\n"}>Newline</option>
              <option value=" ">Space</option>
              <option value=", ">Comma</option>
              <option value="">None</option>
            </select>
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div><label className={LABEL_CLASS}>Input</label><textarea rows={7} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} /></div>
        <div><label className={LABEL_CLASS}>Output</label><textarea rows={7} readOnly value={output} className={MONO_TEXTAREA_CLASS} /></div>
      </div>

      <CopyButton text={output} toolSlug="text-reverser-repeater" category="text-tools" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Text ↔ Binary, Hex & ASCII Converter                                    */
/* -------------------------------------------------------------------------- */
function TextBinaryHexAsciiTool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [decodeFrom, setDecodeFrom] = useState<"binary" | "hex" | "ascii">("binary");
  const [input, setInput] = useState("Salman");

  const encoded = useMemo(() => {
    const bytes = Array.from(new TextEncoder().encode(input));
    return {
      binary: bytes.map((b) => b.toString(2).padStart(8, "0")).join(" "),
      hex: bytes.map((b) => b.toString(16).padStart(2, "0")).join(" "),
      ascii: bytes.map((b) => String(b)).join(" "),
    };
  }, [input]);

  const decoded = useMemo(() => {
    if (mode !== "decode") return { ok: true as const, text: "" };
    const tokens = input.trim().split(/[\s,]+/).filter(Boolean);
    if (!tokens.length) return { ok: true as const, text: "" };
    try {
      const radix = decodeFrom === "binary" ? 2 : decodeFrom === "hex" ? 16 : 10;
      const bytes = new Uint8Array(
        tokens.map((t) => {
          const n = parseInt(t, radix);
          if (Number.isNaN(n) || n < 0 || n > 255) throw new Error(`Invalid byte token: ${t}`);
          return n;
        })
      );
      return { ok: true as const, text: new TextDecoder().decode(bytes) };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : "Decode error", text: "" };
    }
  }, [input, mode, decodeFrom]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <ToolTabs
          value={mode}
          onChange={setMode}
          tabs={[
            { id: "encode", label: "Text → Binary / Hex / ASCII" },
            { id: "decode", label: "Binary / Hex / ASCII → Text" },
          ]}
        />
        {mode === "decode" ? (
          <select value={decodeFrom} onChange={(e) => setDecodeFrom(e.target.value as "binary" | "hex" | "ascii")} className={`${INPUT_CLASS} w-44 font-mono`}>
            <option value="binary">From Binary (Base 2)</option>
            <option value="hex">From Hex (Base 16)</option>
            <option value="ascii">From Decimal ASCII</option>
          </select>
        ) : null}
      </div>

      <div>
        <label className={LABEL_CLASS}>Input</label>
        <textarea rows={3} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
      </div>

      {mode === "encode" ? (
        <div className="space-y-3">
          {[
            { label: "Binary (8-bit UTF-8)", value: encoded.binary },
            { label: "Hexadecimal", value: encoded.hex },
            { label: "Decimal ASCII / UTF-8 Bytes", value: encoded.ascii },
          ].map((row) => (
            <div key={row.label} className="p-4 rounded-xl border border-border-dark bg-charcoal space-y-2">
              <div className="flex items-center justify-between">
                <span className={LABEL_CLASS}>{row.label}</span>
                <CopyButton text={row.value} toolSlug="text-binary-hex-ascii" category="text-tools" />
              </div>
              <p className="font-mono text-xs text-ink-light break-all">{row.value || "—"}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {!decoded.ok ? <ToolAlert type="error" message={decoded.error} /> : null}
          <textarea rows={4} readOnly value={decoded.text} className={MONO_TEXTAREA_CLASS} />
          <CopyButton text={decoded.text} toolSlug="text-binary-hex-ascii" category="text-tools" />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Email & URL Link Extractor                                              */
/* -------------------------------------------------------------------------- */
function EmailUrlExtractorTool() {
  const [input, setInput] = useState(
    "Reach Salman at salman.nizam@coderlala.com or explore https://salmannizam.in/tools and https://coderlala.com/about — backup contact hello@example.com or https://github.com/salmannizam."
  );
  const [kind, setKind] = useState<"emails" | "urls" | "domains">("emails");

  const extracted = useMemo(() => {
    const list =
      kind === "emails"
        ? input.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || []
        : input.match(/https?:\/\/[^\s"'<>()]+/gi) || [];

    const cleaned = list.map((item) => {
      const trimmed = item.replace(/[.,;:!?)]+$/, "");
      if (kind === "domains") {
        try {
          return new URL(trimmed).hostname.toLowerCase();
        } catch {
          return trimmed;
        }
      }
      return kind === "emails" ? trimmed.toLowerCase() : trimmed;
    });

    return Array.from(new Set(cleaned)).sort();
  }, [input, kind]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToolTabs
          value={kind}
          onChange={setKind}
          tabs={[
            { id: "emails", label: "Extract Emails" },
            { id: "urls", label: "Extract URLs" },
            { id: "domains", label: "Unique Domains" },
          ]}
        />
        <span className="font-mono text-xs text-teal-tech">{extracted.length} unique matches</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div><label className={LABEL_CLASS}>Raw Text / HTML / Logs</label><textarea rows={9} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} /></div>
        <div><label className={LABEL_CLASS}>Extracted Results</label><textarea rows={9} readOnly value={extracted.join("\n")} className={MONO_TEXTAREA_CLASS} /></div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={extracted.join("\n")} label="Copy List" toolSlug="email-url-extractor" category="text-tools" />
        <DownloadButton content={extracted.join("\n")} filename={`extracted-${kind}.csv`} mimeType="text/csv" label="Export .csv" toolSlug="email-url-extractor" category="text-tools" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Lorem Ipsum Generator                                                  */
/* -------------------------------------------------------------------------- */
const LOREM_SENTENCES = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Integer posuere erat a ante venenatis dapibus posuere velit aliquet.",
  "Curabitur blandit tempus porttitor maecenas faucibus mollis interdum.",
  "Aenean lacinia bibendum nulla sed consectetur vivamus sagittis lacus vel augue laoreet rutrum.",
];

function LoremIpsumTool() {
  const [unit, setUnit] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [count, setCount] = useState(3);
  const [asHtml, setAsHtml] = useState(false);

  const output = useMemo(() => {
    const n = Math.min(100, Math.max(1, count));
    if (unit === "words") {
      const pool = LOREM_SENTENCES.join(" ").split(" ");
      const words = Array.from({ length: n }, (_, i) => pool[i % pool.length]);
      return words.join(" ");
    }
    if (unit === "sentences") {
      return Array.from({ length: n }, (_, i) => LOREM_SENTENCES[i % LOREM_SENTENCES.length]).join(" ");
    }
    const paras = Array.from({ length: n }, (_, p) =>
      Array.from({ length: 4 }, (_, s) => LOREM_SENTENCES[(p * 3 + s) % LOREM_SENTENCES.length]).join(" ")
    );
    return asHtml ? paras.map((p) => `<p>${p}</p>`).join("\n\n") : paras.join("\n\n");
  }, [unit, count, asHtml]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-4">
        <ToolTabs
          value={unit}
          onChange={setUnit}
          tabs={[
            { id: "paragraphs", label: "Paragraphs" },
            { id: "sentences", label: "Sentences" },
            { id: "words", label: "Words" },
          ]}
        />
        <div>
          <label className={LABEL_CLASS}>Count (1–100)</label>
          <input type="number" min={1} max={100} value={count} onChange={(e) => setCount(Number(e.target.value) || 1)} className={`${INPUT_CLASS} w-28 font-mono`} />
        </div>
        {unit === "paragraphs" ? (
          <label className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={asHtml} onChange={(e) => setAsHtml(e.target.checked)} className="accent-[#D99B58]" />
            <span>Wrap in &lt;p&gt; Tags</span>
          </label>
        ) : null}
      </div>

      <textarea rows={10} readOnly value={output} className={MONO_TEXTAREA_CLASS} />

      <CopyButton text={output} label="Copy Placeholder Text" toolSlug="lorem-ipsum-generator" category="text-tools" />
    </div>
  );
}
