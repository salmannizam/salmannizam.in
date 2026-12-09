"use client";

import { useMemo, useState } from "react";
import * as yaml from "js-yaml";
import { Upload } from "lucide-react";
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
import { formatBytes } from "@/features/tools/utils/clipboard";
import { trackToolEvent } from "@/features/tools/utils/analytics";

export default function DeveloperDataTools({ slug }: { slug: string }) {
  switch (slug) {
    case "json-formatter":
      return <JsonFormatterTool />;
    case "json-to-csv":
      return <JsonToCsvTool />;
    case "csv-to-json":
      return <CsvToJsonTool />;
    case "json-to-yaml":
      return <JsonToYamlTool />;
    case "yaml-to-json":
      return <YamlToJsonTool />;
    case "json-to-xml":
      return <JsonToXmlTool />;
    case "xml-formatter":
      return <XmlFormatterTool />;
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */
function sortObjectDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortObjectDeep);
  if (value && typeof value === "object") {
    const sorted: Record<string, unknown> = {};
    for (const k of Object.keys(value as Record<string, unknown>).sort()) {
      sorted[k] = sortObjectDeep((value as Record<string, unknown>)[k]);
    }
    return sorted;
  }
  return value;
}

function getJsonStats(value: unknown): { keys: number; depth: number; type: string } {
  let keys = 0;
  function walk(v: unknown, d: number): number {
    if (Array.isArray(v)) {
      let maxD = d;
      for (const item of v) maxD = Math.max(maxD, walk(item, d + 1));
      return maxD;
    }
    if (v && typeof v === "object") {
      const entries = Object.entries(v as Record<string, unknown>);
      keys += entries.length;
      let maxD = d;
      for (const [, val] of entries) maxD = Math.max(maxD, walk(val, d + 1));
      return maxD;
    }
    return d;
  }
  const type = Array.isArray(value) ? `Array (${value.length})` : value === null ? "null" : typeof value;
  return { keys, depth: walk(value, 1), type };
}

function parseJsonWithLocation(raw: string): { ok: true; data: unknown } | { ok: false; error: string } {
  try {
    return { ok: true, data: JSON.parse(raw) };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Invalid JSON syntax";
    const posMatch = msg.match(/position\s+(\d+)/i);
    if (posMatch) {
      const pos = Number(posMatch[1]);
      const upTo = raw.slice(0, pos);
      const lines = upTo.split("\n");
      const line = lines.length;
      const col = (lines[lines.length - 1]?.length ?? 0) + 1;
      return { ok: false, error: `${msg} (Line ${line}, Column ${col})` };
    }
    return { ok: false, error: msg };
  }
}

export function parseCsvRfc4180(text: string, delimiter: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"' && field.length === 0) {
        inQuotes = true;
      } else if (ch === delimiter) {
        row.push(field);
        field = "";
      } else if (ch === "\r" && next === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => !(r.length === 1 && r[0].trim() === ""));
}

function flattenObject(obj: Record<string, unknown>, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v === null || v === undefined) {
      out[key] = "";
    } else if (typeof v === "object" && !Array.isArray(v)) {
      Object.assign(out, flattenObject(v as Record<string, unknown>, key));
    } else if (Array.isArray(v)) {
      out[key] = JSON.stringify(v);
    } else {
      out[key] = String(v);
    }
  }
  return out;
}

function escapeCsvCell(value: string, delimiter: string): string {
  if (value.includes('"') || value.includes(delimiter) || value.includes("\n") || value.includes("\r")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function sanitizeXmlTag(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9_.-]/g, "_");
  return /^[a-zA-Z_]/.test(cleaned) ? cleaned : `n_${cleaned || "item"}`;
}

function jsonValueToXml(value: unknown, tagName: string, indent: string, depth: number): string {
  const pad = indent.repeat(depth);
  const tag = sanitizeXmlTag(tagName);

  if (value === null || value === undefined) {
    return `${pad}<${tag} />`;
  }
  if (Array.isArray(value)) {
    return value.map((item) => jsonValueToXml(item, tag, indent, depth)).join("\n");
  }
  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return `${pad}<${tag} />`;
    const children = entries
      .map(([k, v]) => jsonValueToXml(v, k, indent, depth + 1))
      .join("\n");
    return `${pad}<${tag}>\n${children}\n${pad}</${tag}>`;
  }
  return `${pad}<${tag}>${escapeXml(String(value))}</${tag}>`;
}

function formatXmlString(xml: string, indentStr = "  "): string {
  const normalized = xml.replace(/>\s+</g, "><").trim();
  const tokens = normalized.replace(/(>)(<)(\/*)/g, "$1\n$2$3").split("\n");
  let level = 0;
  const out: string[] = [];

  for (const rawLine of tokens) {
    const line = rawLine.trim();
    if (!line) continue;
    if (/^<\/.+>/.test(line)) {
      level = Math.max(0, level - 1);
    }
    out.push(`${indentStr.repeat(level)}${line}`);
    if (/^<[^!?/][^>]*[^/]>$/.test(line) && !/<\/[^>]+>$/.test(line)) {
      level++;
    }
  }
  return out.join("\n");
}

function xmlNodeToJson(node: Element): unknown {
  const obj: Record<string, unknown> = {};
  if (node.attributes && node.attributes.length > 0) {
    const attrs: Record<string, string> = {};
    for (const attr of Array.from(node.attributes)) {
      attrs[attr.name] = attr.value;
    }
    obj["@attributes"] = attrs;
  }

  const elementChildren = Array.from(node.children);
  const textContent = Array.from(node.childNodes)
    .filter((n) => n.nodeType === 3 || n.nodeType === 4)
    .map((n) => n.textContent || "")
    .join("")
    .trim();

  if (elementChildren.length === 0) {
    if (Object.keys(obj).length === 0) return textContent;
    if (textContent) obj["#text"] = textContent;
    return obj;
  }

  for (const child of elementChildren) {
    const childVal = xmlNodeToJson(child);
    if (obj[child.tagName] !== undefined) {
      if (!Array.isArray(obj[child.tagName])) {
        obj[child.tagName] = [obj[child.tagName]];
      }
      (obj[child.tagName] as unknown[]).push(childVal);
    } else {
      obj[child.tagName] = childVal;
    }
  }
  if (textContent) obj["#text"] = textContent;
  return obj;
}

/* -------------------------------------------------------------------------- */
/* 1. JSON Formatter, Validator & Minifier                                    */
/* -------------------------------------------------------------------------- */
const SAMPLE_JSON = `{
  "service": "salmannizam-api",
  "version": "2.4.0",
  "healthy": true,
  "region": "ap-south-1",
  "metrics": { "p95Ms": 42, "uptime": 99.98 },
  "endpoints": [
    { "path": "/v1/bookings", "methods": ["GET", "POST"], "cacheTtlSec": 60 },
    { "path": "/v1/wallet/ledger", "methods": ["POST"], "idempotent": true }
  ]
}`;

function JsonFormatterTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState<"2" | "4" | "tab">("2");
  const [sortKeys, setSortKeys] = useState(false);
  const [mode, setMode] = useState<"beautify" | "minify">("beautify");

  const result = useMemo(() => {
    if (!input.trim()) return { ok: true as const, output: "", stats: null };
    const parsed = parseJsonWithLocation(input);
    if (!parsed.ok) return { ok: false as const, error: parsed.error, output: "", stats: null };

    const data = sortKeys ? sortObjectDeep(parsed.data) : parsed.data;
    const spacer = mode === "minify" ? undefined : indent === "tab" ? "\t" : Number(indent);
    const output = JSON.stringify(data, null, spacer);
    return { ok: true as const, output, stats: getJsonStats(parsed.data) };
  }, [input, indent, sortKeys, mode]);

  const inputBytes = useMemo(() => new TextEncoder().encode(input).length, [input]);
  const outputBytes = useMemo(() => new TextEncoder().encode(result.output).length, [result.output]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ToolButton
            variant={mode === "beautify" ? "primary" : "secondary"}
            onClick={() => {
              setMode("beautify");
              trackToolEvent("tool_use", { tool_slug: "json-formatter", action_label: "beautify" });
            }}
          >
            Beautify / Format
          </ToolButton>
          <ToolButton
            variant={mode === "minify" ? "primary" : "secondary"}
            onClick={() => {
              setMode("minify");
              trackToolEvent("tool_use", { tool_slug: "json-formatter", action_label: "minify" });
            }}
          >
            Minify
          </ToolButton>
          <select
            aria-label="Indentation"
            value={indent}
            onChange={(e) => setIndent(e.target.value as "2" | "4" | "tab")}
            className="px-3 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs font-mono text-ink-light focus:outline-none focus:border-copper"
          >
            <option value="2">2 Spaces</option>
            <option value="4">4 Spaces</option>
            <option value="tab">Tabs</option>
          </select>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
              className="accent-[#D99B58]"
            />
            <span>Sort Keys</span>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToolButton variant="ghost" onClick={() => setInput(SAMPLE_JSON)}>
            Load Sample
          </ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      {!result.ok ? (
        <ToolAlert type="error" message={`Syntax Error: ${result.error}`} />
      ) : input.trim() ? (
        <ToolAlert type="success" message="Valid RFC 8259 JSON" />
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="json-fmt-in" className={LABEL_CLASS}>
              Input JSON
            </label>
            <span className="font-mono text-[11px] text-ink-light-muted">
              {formatBytes(inputBytes)}
            </span>
          </div>
          <textarea
            id="json-fmt-in"
            rows={14}
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"paste": "your JSON here"}'
            className={MONO_TEXTAREA_CLASS}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="json-fmt-out" className={LABEL_CLASS}>
              Formatted Output
            </label>
            <span className="font-mono text-[11px] text-copper-light">
              {formatBytes(outputBytes)}
            </span>
          </div>
          <textarea
            id="json-fmt-out"
            rows={14}
            readOnly
            spellCheck={false}
            value={result.output}
            placeholder="Formatted JSON appears here..."
            className={MONO_TEXTAREA_CLASS}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap gap-2">
          <CopyButton
            text={result.output}
            label="Copy Output"
            toolSlug="json-formatter"
            category="developer-tools"
          />
          <DownloadButton
            content={result.output}
            filename={mode === "minify" ? "minified.json" : "formatted.json"}
            mimeType="application/json"
            label="Download .json"
            toolSlug="json-formatter"
            category="developer-tools"
          />
        </div>
        {result.stats ? (
          <div className="flex flex-wrap gap-4 font-mono text-xs text-ink-light-muted">
            <span>Root: <strong className="text-ink-light">{result.stats.type}</strong></span>
            <span>Keys: <strong className="text-ink-light">{result.stats.keys}</strong></span>
            <span>Max Depth: <strong className="text-ink-light">{result.stats.depth}</strong></span>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. JSON to CSV Converter                                                   */
/* -------------------------------------------------------------------------- */
const SAMPLE_JSON_CSV = `[
  { "id": 101, "name": "Saarthii ERP", "category": "Travel Tech", "stack": { "backend": "NestJS", "db": "MongoDB" }, "active": true },
  { "id": 102, "name": "CoderLala CRM", "category": "Enterprise SaaS", "stack": { "backend": "NestJS", "db": "Redis" }, "active": true },
  { "id": 103, "name": "Gripflow", "category": "Open Source", "stack": { "backend": "TypeScript", "db": "None" }, "active": true }
]`;

function JsonToCsvTool() {
  const [input, setInput] = useState(SAMPLE_JSON_CSV);
  const [delimiter, setDelimiter] = useState<"," | ";" | "\t">(",");
  const [flatten, setFlatten] = useState(true);

  const parsed = useMemo(() => {
    if (!input.trim()) return { ok: true as const, headers: [] as string[], rows: [] as string[][], csv: "" };
    const check = parseJsonWithLocation(input);
    if (!check.ok) return { ok: false as const, error: check.error, headers: [], rows: [], csv: "" };

    const list = Array.isArray(check.data) ? check.data : [check.data];
    if (list.length === 0) return { ok: false as const, error: "JSON array is empty.", headers: [], rows: [], csv: "" };

    const flatRecords = list.map((item) => {
      if (item && typeof item === "object" && !Array.isArray(item)) {
        if (flatten) return flattenObject(item as Record<string, unknown>);
        const shallow: Record<string, string> = {};
        for (const [k, v] of Object.entries(item as Record<string, unknown>)) {
          shallow[k] = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
        }
        return shallow;
      }
      return { value: item === null || item === undefined ? "" : String(item) };
    });

    const headerSet = new Set<string>();
    for (const rec of flatRecords) {
      for (const k of Object.keys(rec)) headerSet.add(k);
    }
    const headers = Array.from(headerSet);
    const rows = flatRecords.map((rec) => headers.map((h) => rec[h] ?? ""));
    const csvLines = [
      headers.map((h) => escapeCsvCell(h, delimiter)).join(delimiter),
      ...rows.map((r) => r.map((cell) => escapeCsvCell(cell, delimiter)).join(delimiter)),
    ];
    return { ok: true as const, headers, rows, csv: csvLines.join("\n") };
  }, [input, delimiter, flatten]);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 5 * 1024 * 1024) return;
    setInput(await file.text());
    trackToolEvent("tool_use", { tool_slug: "json-to-csv", action_label: "upload_json" });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs font-medium text-ink-light hover:border-copper cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-copper" />
            <span>Load .json</span>
            <input type="file" accept=".json,application/json" onChange={(e) => void handleFile(e)} className="hidden" />
          </label>
          <select
            aria-label="CSV Delimiter"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value as "," | ";" | "\t")}
            className="px-3 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs font-mono text-ink-light"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value={"\t"}>Tab (TSV)</option>
          </select>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={flatten} onChange={(e) => setFlatten(e.target.checked)} className="accent-[#D99B58]" />
            <span>Flatten Nested Objects</span>
          </label>
        </div>
        <div className="flex gap-2">
          <ToolButton variant="ghost" onClick={() => setInput(SAMPLE_JSON_CSV)}>Sample</ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      {!parsed.ok ? <ToolAlert type="error" message={parsed.error} /> : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="j2c-in" className={LABEL_CLASS}>Input JSON Array / Object</label>
          <textarea
            id="j2c-in"
            rows={11}
            spellCheck={false}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={MONO_TEXTAREA_CLASS}
          />
        </div>
        <div>
          <label htmlFor="j2c-out" className={LABEL_CLASS}>
            Generated CSV ({parsed.rows.length} rows × {parsed.headers.length} columns)
          </label>
          <textarea id="j2c-out" rows={11} readOnly spellCheck={false} value={parsed.csv} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={parsed.csv} label="Copy CSV" toolSlug="json-to-csv" category="developer-tools" />
        <DownloadButton
          content={parsed.csv}
          filename={delimiter === "\t" ? "export.tsv" : "export.csv"}
          mimeType="text/csv;charset=utf-8"
          label="Download .csv"
          toolSlug="json-to-csv"
          category="developer-tools"
        />
      </div>

      {parsed.ok && parsed.headers.length > 0 ? (
        <div className="space-y-2 pt-2">
          <p className={LABEL_CLASS}>Live Table Preview (First 20 Rows)</p>
          <div className="overflow-x-auto rounded-xl border border-border-dark bg-obsidian">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-charcoal text-copper-light border-b border-border-dark">
                <tr>
                  {parsed.headers.map((h) => (
                    <th key={h} className="px-3.5 py-2.5 whitespace-nowrap font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-dark/60 text-ink-light/90">
                {parsed.rows.slice(0, 20).map((row, idx) => (
                  <tr key={idx} className="hover:bg-charcoal/50">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-3.5 py-2 whitespace-nowrap max-w-[260px] truncate">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. CSV to JSON Converter                                                   */
/* -------------------------------------------------------------------------- */
const SAMPLE_CSV = `id,name,role,city,active
1,"Salman Nizam","Co-Founder & Director","Gurugram, India",true
2,"Aarav Mehta","Backend Engineer","Bengaluru, India",true
3,"Priya Sharma","Product Designer","Mumbai, India",false`;

function castPrimitive(val: string): unknown {
  const t = val.trim();
  if (t === "") return "";
  if (t === "true") return true;
  if (t === "false") return false;
  if (t === "null") return null;
  if (/^-?\d+(\.\d+)?$/.test(t) && !(t.length > 1 && t.startsWith("0") && !t.startsWith("0."))) {
    const n = Number(t);
    if (Number.isSafeInteger(n) || t.includes(".")) return n;
  }
  return val;
}

function CsvToJsonTool() {
  const [input, setInput] = useState(SAMPLE_CSV);
  const [delimiter, setDelimiter] = useState<"," | ";" | "\t">(",");
  const [hasHeader, setHasHeader] = useState(true);
  const [autoType, setAutoType] = useState(true);

  const output = useMemo(() => {
    if (!input.trim()) return "";
    const matrix = parseCsvRfc4180(input, delimiter);
    if (matrix.length === 0) return "[]";
    if (!hasHeader) {
      const data = matrix.map((r) => (autoType ? r.map(castPrimitive) : r));
      return JSON.stringify(data, null, 2);
    }
    const headers = matrix[0].map((h, i) => h.trim() || `column_${i + 1}`);
    const records = matrix.slice(1).map((row) => {
      const obj: Record<string, unknown> = {};
      headers.forEach((h, i) => {
        const raw = row[i] ?? "";
        obj[h] = autoType ? castPrimitive(raw) : raw;
      });
      return obj;
    });
    return JSON.stringify(records, null, 2);
  }, [input, delimiter, hasHeader, autoType]);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 5 * 1024 * 1024) return;
    setInput(await file.text());
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs font-medium text-ink-light hover:border-copper cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-copper" />
            <span>Load .csv</span>
            <input type="file" accept=".csv,.tsv,text/csv" onChange={(e) => void handleFile(e)} className="hidden" />
          </label>
          <select
            aria-label="Delimiter"
            value={delimiter}
            onChange={(e) => setDelimiter(e.target.value as "," | ";" | "\t")}
            className="px-3 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs font-mono text-ink-light"
          >
            <option value=",">Comma (,)</option>
            <option value=";">Semicolon (;)</option>
            <option value={"\t"}>Tab (TSV)</option>
          </select>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={hasHeader} onChange={(e) => setHasHeader(e.target.checked)} className="accent-[#D99B58]" />
            <span>First Row is Header</span>
          </label>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={autoType} onChange={(e) => setAutoType(e.target.checked)} className="accent-[#D99B58]" />
            <span>Auto-Type Numbers &amp; Booleans</span>
          </label>
        </div>
        <div className="flex gap-2">
          <ToolButton variant="ghost" onClick={() => setInput(SAMPLE_CSV)}>Sample</ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c2j-in" className={LABEL_CLASS}>Input CSV</label>
          <textarea id="c2j-in" rows={12} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="c2j-out" className={LABEL_CLASS}>Parsed JSON Output</label>
          <textarea id="c2j-out" rows={12} readOnly spellCheck={false} value={output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={output} label="Copy JSON" toolSlug="csv-to-json" category="developer-tools" />
        <DownloadButton content={output} filename="converted.json" mimeType="application/json" label="Download .json" toolSlug="csv-to-json" category="developer-tools" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. JSON to YAML                                                            */
/* -------------------------------------------------------------------------- */
function JsonToYamlTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState(2);
  const [sortKeys, setSortKeys] = useState(false);

  const res = useMemo(() => {
    if (!input.trim()) return { ok: true as const, output: "" };
    const parsed = parseJsonWithLocation(input);
    if (!parsed.ok) return { ok: false as const, error: parsed.error, output: "" };
    try {
      const output = yaml.dump(parsed.data, { indent, sortKeys, noRefs: true, lineWidth: 100 });
      return { ok: true as const, output };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : "YAML conversion error", output: "" };
    }
  }, [input, indent, sortKeys]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="YAML Indent"
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="px-3 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs font-mono text-ink-light"
          >
            <option value={2}>2 Spaces</option>
            <option value={4}>4 Spaces</option>
          </select>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={sortKeys} onChange={(e) => setSortKeys(e.target.checked)} className="accent-[#D99B58]" />
            <span>Sort Keys</span>
          </label>
        </div>
        <div className="flex gap-2">
          <ToolButton variant="ghost" onClick={() => setInput(SAMPLE_JSON)}>Sample</ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      {!res.ok ? <ToolAlert type="error" message={res.error} /> : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="j2y-in" className={LABEL_CLASS}>Input JSON</label>
          <textarea id="j2y-in" rows={13} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="j2y-out" className={LABEL_CLASS}>YAML 1.2 Output</label>
          <textarea id="j2y-out" rows={13} readOnly spellCheck={false} value={res.output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={res.output} label="Copy YAML" toolSlug="json-to-yaml" category="developer-tools" />
        <DownloadButton content={res.output} filename="config.yaml" mimeType="text/yaml" label="Download .yaml" toolSlug="json-to-yaml" category="developer-tools" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. YAML to JSON & YAML Formatter                                           */
/* -------------------------------------------------------------------------- */
const SAMPLE_YAML = `services:
  web:
    image: node:22-alpine
    ports:
      - "4007:4007"
    environment:
      NODE_ENV: production
      STORAGE_PROVIDER: local
    restart: unless-stopped`;

function YamlToJsonTool() {
  const [input, setInput] = useState(SAMPLE_YAML);
  const [mode, setMode] = useState<"json" | "json-min" | "yaml">("json");

  const res = useMemo(() => {
    if (!input.trim()) return { ok: true as const, output: "" };
    try {
      const parsed = yaml.load(input);
      if (mode === "yaml") {
        return { ok: true as const, output: yaml.dump(parsed, { indent: 2, noRefs: true }) };
      }
      return {
        ok: true as const,
        output: JSON.stringify(parsed, null, mode === "json-min" ? undefined : 2),
      };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : "Invalid YAML", output: "" };
    }
  }, [input, mode]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToolTabs
          value={mode}
          onChange={setMode}
          tabs={[
            { id: "json", label: "YAML → JSON" },
            { id: "json-min", label: "Minified JSON" },
            { id: "yaml", label: "Format YAML" },
          ]}
        />
        <div className="flex gap-2">
          <ToolButton variant="ghost" onClick={() => setInput(SAMPLE_YAML)}>Sample</ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      {!res.ok ? (
        <ToolAlert type="error" message={res.error} />
      ) : input.trim() ? (
        <ToolAlert type="success" message="Valid YAML 1.2 document" />
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="y2j-in" className={LABEL_CLASS}>Input YAML</label>
          <textarea id="y2j-in" rows={13} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="y2j-out" className={LABEL_CLASS}>
            {mode === "yaml" ? "Formatted YAML" : "JSON Output"}
          </label>
          <textarea id="y2j-out" rows={13} readOnly spellCheck={false} value={res.output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={res.output} toolSlug="yaml-to-json" category="developer-tools" />
        <DownloadButton
          content={res.output}
          filename={mode === "yaml" ? "formatted.yaml" : "converted.json"}
          mimeType={mode === "yaml" ? "text/yaml" : "application/json"}
          toolSlug="yaml-to-json"
          category="developer-tools"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. JSON to XML                                                             */
/* -------------------------------------------------------------------------- */
function JsonToXmlTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [rootTag, setRootTag] = useState("response");
  const [includeDecl, setIncludeDecl] = useState(true);

  const res = useMemo(() => {
    if (!input.trim()) return { ok: true as const, output: "" };
    const parsed = parseJsonWithLocation(input);
    if (!parsed.ok) return { ok: false as const, error: parsed.error, output: "" };
    const body = jsonValueToXml(parsed.data, rootTag || "root", "  ", 0);
    const decl = includeDecl ? '<?xml version="1.0" encoding="UTF-8"?>\n' : "";
    return { ok: true as const, output: `${decl}${body}` };
  }, [input, rootTag, includeDecl]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="xml-root" className={LABEL_CLASS}>Root Element Tag</label>
            <input
              id="xml-root"
              type="text"
              value={rootTag}
              onChange={(e) => setRootTag(e.target.value)}
              className={`${INPUT_CLASS} w-44 font-mono`}
            />
          </div>
          <label className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={includeDecl} onChange={(e) => setIncludeDecl(e.target.checked)} className="accent-[#D99B58]" />
            <span>Include XML Declaration</span>
          </label>
        </div>
        <div className="flex gap-2">
          <ToolButton variant="ghost" onClick={() => setInput(SAMPLE_JSON)}>Sample</ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      {!res.ok ? <ToolAlert type="error" message={res.error} /> : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="j2x-in" className={LABEL_CLASS}>Input JSON</label>
          <textarea id="j2x-in" rows={13} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="j2x-out" className={LABEL_CLASS}>XML Output</label>
          <textarea id="j2x-out" rows={13} readOnly spellCheck={false} value={res.output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={res.output} label="Copy XML" toolSlug="json-to-xml" category="developer-tools" />
        <DownloadButton content={res.output} filename="converted.xml" mimeType="application/xml" label="Download .xml" toolSlug="json-to-xml" category="developer-tools" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. XML Formatter, Validator & XML to JSON                                  */
/* -------------------------------------------------------------------------- */
const SAMPLE_XML = `<?xml version="1.0" encoding="UTF-8"?><catalog version="1.0"><project id="1"><title>Saarthii B2B ERP</title><stack>Next.js &amp; NestJS</stack></project><project id="2"><title>Gripflow</title><stack>TypeScript</stack></project></catalog>`;

function XmlFormatterTool() {
  const [input, setInput] = useState(SAMPLE_XML);
  const [mode, setMode] = useState<"format" | "minify" | "json">("format");

  const res = useMemo(() => {
    if (!input.trim()) return { ok: true as const, output: "" };
    if (typeof DOMParser === "undefined") return { ok: true as const, output: input };
    const parser = new DOMParser();
    const doc = parser.parseFromString(input, "application/xml");
    const parseErr = doc.querySelector("parsererror");
    if (parseErr) {
      return { ok: false as const, error: parseErr.textContent?.trim() || "Malformed XML document", output: "" };
    }
    if (mode === "minify") {
      return { ok: true as const, output: input.replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").trim() };
    }
    if (mode === "json") {
      const root = doc.documentElement;
      return { ok: true as const, output: JSON.stringify({ [root.tagName]: xmlNodeToJson(root) }, null, 2) };
    }
    return { ok: true as const, output: formatXmlString(input, "  ") };
  }, [input, mode]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToolTabs
          value={mode}
          onChange={setMode}
          tabs={[
            { id: "format", label: "Format XML" },
            { id: "minify", label: "Minify XML" },
            { id: "json", label: "XML → JSON" },
          ]}
        />
        <div className="flex gap-2">
          <ToolButton variant="ghost" onClick={() => setInput(SAMPLE_XML)}>Sample</ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      {!res.ok ? (
        <ToolAlert type="error" message={res.error} />
      ) : input.trim() ? (
        <ToolAlert type="success" message="Well-formed XML document" />
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="xml-in" className={LABEL_CLASS}>Input XML</label>
          <textarea id="xml-in" rows={13} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="xml-out" className={LABEL_CLASS}>
            {mode === "json" ? "JSON Output" : "XML Output"}
          </label>
          <textarea id="xml-out" rows={13} readOnly spellCheck={false} value={res.output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <CopyButton text={res.output} toolSlug="xml-formatter" category="developer-tools" />
          <DownloadButton
            content={res.output}
            filename={mode === "json" ? "converted.json" : "formatted.xml"}
            mimeType={mode === "json" ? "application/json" : "application/xml"}
            toolSlug="xml-formatter"
            category="developer-tools"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <ToolStat label="Input" value={formatBytes(new TextEncoder().encode(input).length)} />
          <ToolStat label="Output" value={formatBytes(new TextEncoder().encode(res.output).length)} accent="copper" />
        </div>
      </div>
    </div>
  );
}
