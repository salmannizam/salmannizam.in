"use client";

import { useEffect, useMemo, useState } from "react";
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

export default function DeveloperApiTools({ slug }: { slug: string }) {
  switch (slug) {
    case "http-status-code-lookup":
      return <HttpStatusMimeTool />;
    case "user-agent-parser":
      return <UserAgentParserTool />;
    case "json-to-typescript":
      return <JsonToTypeScriptTool />;
    case "curl-converter":
      return <CurlConverterTool />;
    case "css-generator":
      return <CssStudioTool />;
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------- */
/* 1. HTTP Status Code & MIME Type Reference                                  */
/* -------------------------------------------------------------------------- */
const HTTP_STATUSES = [
  { code: 100, name: "Continue", group: "1xx", note: "Server received request headers; client may send body." },
  { code: 101, name: "Switching Protocols", group: "1xx", note: "Upgrading HTTP connection (e.g. WebSockets)." },
  { code: 200, name: "OK", group: "2xx", note: "Standard successful HTTP request." },
  { code: 201, name: "Created", group: "2xx", note: "New resource created (ideal for POST endpoints)." },
  { code: 202, name: "Accepted", group: "2xx", note: "Queued for asynchronous background processing." },
  { code: 204, name: "No Content", group: "2xx", note: "Success with empty response body (common for DELETE)." },
  { code: 206, name: "Partial Content", group: "2xx", note: "Range request response (video streaming / resume)." },
  { code: 301, name: "Moved Permanently", group: "3xx", note: "Permanent SEO redirect; clients may change POST→GET." },
  { code: 302, name: "Found", group: "3xx", note: "Temporary redirect." },
  { code: 304, name: "Not Modified", group: "3xx", note: "Cached client representation is still fresh (ETag)." },
  { code: 307, name: "Temporary Redirect", group: "3xx", note: "Temporary redirect preserving exact HTTP method." },
  { code: 308, name: "Permanent Redirect", group: "3xx", note: "Permanent SEO redirect preserving HTTP method & body." },
  { code: 400, name: "Bad Request", group: "4xx", note: "Malformed syntax or invalid client payload." },
  { code: 401, name: "Unauthorized", group: "4xx", note: "Missing or invalid authentication credentials." },
  { code: 403, name: "Forbidden", group: "4xx", note: "Authenticated, but lacking permission for resource." },
  { code: 404, name: "Not Found", group: "4xx", note: "Requested resource does not exist." },
  { code: 405, name: "Method Not Allowed", group: "4xx", note: "HTTP verb unsupported on this route." },
  { code: 408, name: "Request Timeout", group: "4xx", note: "Client took too long to finish sending request." },
  { code: 409, name: "Conflict", group: "4xx", note: "State conflict (e.g. duplicate email or slug)." },
  { code: 410, name: "Gone", group: "4xx", note: "Resource permanently removed (stronger SEO signal than 404)." },
  { code: 413, name: "Content Too Large", group: "4xx", note: "Upload or request body exceeds server limit." },
  { code: 415, name: "Unsupported Media Type", group: "4xx", note: "Wrong `Content-Type` header sent by client." },
  { code: 422, name: "Unprocessable Content", group: "4xx", note: "Valid JSON syntax, but failed schema/business validation." },
  { code: 429, name: "Too Many Requests", group: "4xx", note: "Rate limit exceeded; pair with `Retry-After` header." },
  { code: 500, name: "Internal Server Error", group: "5xx", note: "Unhandled backend exception." },
  { code: 502, name: "Bad Gateway", group: "5xx", note: "Reverse proxy received invalid response from upstream." },
  { code: 503, name: "Service Unavailable", group: "5xx", note: "Temporary overload or maintenance downtime." },
  { code: 504, name: "Gateway Timeout", group: "5xx", note: "Upstream server failed to respond in time." },
];

const MIME_TYPES = [
  { ext: ".json", mime: "application/json", cat: "Data" },
  { ext: ".xml", mime: "application/xml", cat: "Data" },
  { ext: ".csv", mime: "text/csv", cat: "Data" },
  { ext: ".yaml / .yml", mime: "application/yaml", cat: "Data" },
  { ext: ".html", mime: "text/html; charset=utf-8", cat: "Web" },
  { ext: ".css", mime: "text/css", cat: "Web" },
  { ext: ".js / .mjs", mime: "text/javascript", cat: "Web" },
  { ext: ".wasm", mime: "application/wasm", cat: "Web" },
  { ext: ".webp", mime: "image/webp", cat: "Image" },
  { ext: ".avif", mime: "image/avif", cat: "Image" },
  { ext: ".png", mime: "image/png", cat: "Image" },
  { ext: ".jpg / .jpeg", mime: "image/jpeg", cat: "Image" },
  { ext: ".svg", mime: "image/svg+xml", cat: "Image" },
  { ext: ".ico", mime: "image/x-icon", cat: "Image" },
  { ext: ".woff2", mime: "font/woff2", cat: "Font" },
  { ext: ".ttf", mime: "font/ttf", cat: "Font" },
  { ext: ".pdf", mime: "application/pdf", cat: "Document" },
  { ext: ".zip", mime: "application/zip", cat: "Archive" },
  { ext: ".gz", mime: "application/gzip", cat: "Archive" },
  { ext: ".mp4", mime: "video/mp4", cat: "Media" },
  { ext: ".mp3", mime: "audio/mpeg", cat: "Media" },
  { ext: ".txt", mime: "text/plain; charset=utf-8", cat: "Text" },
  { ext: ".md", mime: "text/markdown", cat: "Text" },
  { ext: "form-data", mime: "multipart/form-data", cat: "HTTP" },
  { ext: "form-urlencoded", mime: "application/x-www-form-urlencoded", cat: "HTTP" },
  { ext: "binary", mime: "application/octet-stream", cat: "Binary" },
];

function HttpStatusMimeTool() {
  const [tab, setTab] = useState<"http" | "mime">("http");
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");

  const filteredHttp = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HTTP_STATUSES.filter((s) => {
      if (group !== "all" && s.group !== group) return false;
      if (!q) return true;
      return String(s.code).includes(q) || s.name.toLowerCase().includes(q) || s.note.toLowerCase().includes(q);
    });
  }, [query, group]);

  const filteredMime = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MIME_TYPES.filter(
      (m) => !q || m.ext.toLowerCase().includes(q) || m.mime.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToolTabs
          value={tab}
          onChange={setTab}
          tabs={[
            { id: "http", label: "HTTP Status Codes" },
            { id: "mime", label: "MIME Content-Types" },
          ]}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={tab === "http" ? "Filter e.g. 429, redirect, conflict..." : "Filter e.g. .webp, json, font..."}
          className={`${INPUT_CLASS} sm:w-72`}
        />
      </div>

      {tab === "http" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {["all", "1xx", "2xx", "3xx", "4xx", "5xx"].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`px-3 py-1.5 rounded-full font-mono text-xs cursor-pointer ${
                  group === g
                    ? "bg-copper text-obsidian font-semibold"
                    : "border border-border-dark bg-charcoal text-ink-light-muted hover:text-ink-light"
                }`}
              >
                {g.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="divide-y divide-border-dark border border-border-dark rounded-xl bg-obsidian overflow-hidden">
            {filteredHttp.map((s) => (
              <div key={s.code} className="p-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span
                    className={`font-mono text-sm font-bold px-2 py-0.5 rounded ${
                      s.group === "2xx"
                        ? "bg-teal-tech/15 text-teal-tech"
                        : s.group === "3xx"
                          ? "bg-copper/15 text-copper-light"
                          : s.group === "4xx" || s.group === "5xx"
                            ? "bg-[var(--theme-danger-bg)] text-[var(--theme-danger-text)]"
                            : "bg-surface text-ink-light"
                    }`}
                  >
                    {s.code}
                  </span>
                  <span className="font-display font-semibold text-sm text-ink-light">{s.name}</span>
                </div>
                <p className="text-xs text-ink-light-muted sm:text-right">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="divide-y divide-border-dark border border-border-dark rounded-xl bg-obsidian overflow-hidden">
          {filteredMime.map((m) => (
            <div key={m.ext} className="p-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-copper-light min-w-[90px]">{m.ext}</span>
                <span className="font-mono text-xs text-ink-light">{m.mime}</span>
              </div>
              <CopyButton text={m.mime} label="Copy MIME" toolSlug="http-status-code-lookup" category="developer-tools" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. User-Agent Parser                                                       */
/* -------------------------------------------------------------------------- */
function parseUserAgent(ua: string) {
  const s = ua.trim();
  const isBot = /(bot|crawl|spider|slurp|googlebot|bingbot|gptbot|curl|wget|python-requests|lighthouse)/i.test(s);
  let browser = "Unknown";
  const mEdg = s.match(/Edg\/([\d.]+)/);
  const mChrome = s.match(/Chrome\/([\d.]+)/);
  const mFirefox = s.match(/Firefox\/([\d.]+)/);
  const mSafari = s.match(/Version\/([\d.]+).*Safari/);
  if (mEdg) browser = `Microsoft Edge ${mEdg[1]}`;
  else if (mChrome && !/OPR\//.test(s)) browser = `Google Chrome ${mChrome[1]}`;
  else if (/OPR\/([\d.]+)/.test(s)) browser = `Opera ${s.match(/OPR\/([\d.]+)/)?.[1] || ""}`;
  else if (mFirefox) browser = `Mozilla Firefox ${mFirefox[1]}`;
  else if (mSafari) browser = `Apple Safari ${mSafari[1]}`;
  else if (isBot) browser = s.match(/(Googlebot|Bingbot|GPTBot|curl|python-requests)/i)?.[1] || "Automated Bot";

  let os = "Unknown";
  if (/Windows NT 10\.0/.test(s)) os = "Windows 10 / 11";
  else if (/Mac OS X ([\d_]+)/.test(s)) os = `macOS ${s.match(/Mac OS X ([\d_]+)/)?.[1].replace(/_/g, ".")}`;
  else if (/Android ([\d.]+)/.test(s)) os = `Android ${s.match(/Android ([\d.]+)/)?.[1]}`;
  else if (/iPhone OS ([\d_]+)/.test(s)) os = `iOS ${s.match(/iPhone OS ([\d_]+)/)?.[1].replace(/_/g, ".")}`;
  else if (/Linux/.test(s)) os = "Linux";

  const engine = /Gecko\//.test(s) && /Firefox/.test(s)
    ? "Gecko"
    : /AppleWebKit/.test(s)
      ? /Chrome|Edg/.test(s)
        ? "Blink (Chromium)"
        : "WebKit"
      : "Other / CLI";

  const device = isBot
    ? "Crawler / Automated Client"
    : /Mobile|iPhone|Android.*Mobile/i.test(s)
      ? "Mobile Phone"
      : /iPad|Tablet/i.test(s)
        ? "Tablet"
        : "Desktop";

  return { browser, os, engine, device, isBot };
}

function UserAgentParserTool() {
  const [ua, setUa] = useState("");

  useEffect(() => {
    if (typeof navigator !== "undefined") setUa(navigator.userAgent);
  }, []);

  const info = useMemo(() => parseUserAgent(ua), [ua]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <ToolButton variant="secondary" onClick={() => setUa(typeof navigator !== "undefined" ? navigator.userAgent : "")}>
          My Browser UA
        </ToolButton>
        <ToolButton
          variant="secondary"
          onClick={() =>
            setUa("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")
          }
        >
          Googlebot Sample
        </ToolButton>
        <ToolButton
          variant="secondary"
          onClick={() =>
            setUa(
              "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1"
            )
          }
        >
          iPhone Safari Sample
        </ToolButton>
      </div>

      <div>
        <label htmlFor="ua-in" className={LABEL_CLASS}>User-Agent String</label>
        <textarea id="ua-in" rows={3} value={ua} onChange={(e) => setUa(e.target.value)} className={MONO_TEXTAREA_CLASS} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <ToolStat label="Browser / Client" value={info.browser} accent="copper" />
        <ToolStat label="Operating System" value={info.os} />
        <ToolStat label="Rendering Engine" value={info.engine} />
        <ToolStat label="Device Class" value={info.device} accent={info.isBot ? "copper" : "teal"} />
      </div>

      <CopyButton text={ua} label="Copy User-Agent" toolSlug="user-agent-parser" category="developer-tools" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. JSON to TypeScript & Zod Schema Generator                               */
/* -------------------------------------------------------------------------- */
function toPascal(s: string): string {
  return s
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("") || "Root";
}

function generateTsInterfaces(data: unknown, rootName: string): string {
  const defs: string[] = [];
  const used = new Set<string>();

  function uniqueName(base: string): string {
    let n = toPascal(base);
    let idx = 2;
    while (used.has(n)) n = `${toPascal(base)}${idx++}`;
    used.add(n);
    return n;
  }

  function inferType(val: unknown, hint: string): string {
    if (val === null) return "null";
    if (Array.isArray(val)) {
      if (val.length === 0) return "unknown[]";
      const firstObj = val.every((x) => x && typeof x === "object" && !Array.isArray(x));
      if (firstObj) {
        const merged: Record<string, unknown> = {};
        for (const item of val as Record<string, unknown>[]) Object.assign(merged, item);
        return `${inferObject(merged, `${hint}Item`)}[]`;
      }
      const types = Array.from(new Set(val.map((item) => inferType(item, `${hint}Item`))));
      return types.length === 1 ? `${types[0]}[]` : `(${types.join(" | ")})[]`;
    }
    if (typeof val === "object") return inferObject(val as Record<string, unknown>, hint);
    return typeof val;
  }

  function inferObject(obj: Record<string, unknown>, nameHint: string): string {
    const ifaceName = uniqueName(nameHint);
    const lines = Object.entries(obj).map(([k, v]) => {
      const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
      return `  ${safeKey}: ${inferType(v, k)};`;
    });
    defs.push(`export interface ${ifaceName} {\n${lines.join("\n")}\n}`);
    return ifaceName;
  }

  if (data && typeof data === "object" && !Array.isArray(data)) {
    inferObject(data as Record<string, unknown>, rootName);
  } else {
    defs.push(`export type ${toPascal(rootName)} = ${inferType(data, rootName)};`);
  }

  return defs.reverse().join("\n\n");
}

function generateZodSchema(data: unknown, rootName: string): string {
  function inferZod(val: unknown, depth: number): string {
    const pad = "  ".repeat(depth);
    if (val === null) return "z.null()";
    if (typeof val === "string") {
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return "z.string().email()";
      if (/^https?:\/\//.test(val)) return "z.string().url()";
      return "z.string()";
    }
    if (typeof val === "number") return Number.isInteger(val) ? "z.number().int()" : "z.number()";
    if (typeof val === "boolean") return "z.boolean()";
    if (Array.isArray(val)) {
      if (val.length === 0) return "z.array(z.unknown())";
      return `z.array(${inferZod(val[0], depth)})`;
    }
    if (typeof val === "object") {
      const entries = Object.entries(val as Record<string, unknown>);
      if (!entries.length) return "z.record(z.string(), z.unknown())";
      const body = entries
        .map(([k, v]) => {
          const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
          return `${pad}  ${safeKey}: ${inferZod(v, depth + 1)},`;
        })
        .join("\n");
      return `z.object({\n${body}\n${pad}})`;
    }
    return "z.unknown()";
  }

  const schemaName = `${toPascal(rootName)}Schema`;
  return `import { z } from "zod";\n\nexport const ${schemaName} = ${inferZod(data, 0)};\n\nexport type ${toPascal(rootName)} = z.infer<typeof ${schemaName}>;`;
}

const SAMPLE_TS_JSON = `{
  "id": 1042,
  "author": "Salman Nizam",
  "email": "salman.nizam@coderlala.com",
  "website": "https://salmannizam.in",
  "active": true,
  "tags": ["Next.js", "NestJS", "MongoDB"],
  "profile": {
    "city": "Gurugram",
    "company": "CoderLala Technologies"
  }
}`;

function JsonToTypeScriptTool() {
  const [input, setInput] = useState(SAMPLE_TS_JSON);
  const [rootName, setRootName] = useState("UserProfile");
  const [mode, setMode] = useState<"ts" | "zod">("ts");

  const res = useMemo(() => {
    if (!input.trim()) return { ok: true as const, output: "" };
    try {
      const parsed = JSON.parse(input);
      const output =
        mode === "ts"
          ? generateTsInterfaces(parsed, rootName || "Root")
          : generateZodSchema(parsed, rootName || "Root");
      return { ok: true as const, output };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : "Invalid JSON", output: "" };
    }
  }, [input, rootName, mode]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <ToolTabs
            value={mode}
            onChange={setMode}
            tabs={[
              { id: "ts", label: "TypeScript Interfaces" },
              { id: "zod", label: "Zod Schema + z.infer" },
            ]}
          />
          <div>
            <label htmlFor="ts-root" className={LABEL_CLASS}>Root Name</label>
            <input id="ts-root" value={rootName} onChange={(e) => setRootName(e.target.value)} className={`${INPUT_CLASS} w-44 font-mono`} />
          </div>
        </div>
        <ResetButton onClick={() => setInput("")} />
      </div>

      {!res.ok ? <ToolAlert type="error" message={res.error} /> : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="j2ts-in" className={LABEL_CLASS}>Sample JSON Payload</label>
          <textarea id="j2ts-in" rows={14} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="j2ts-out" className={LABEL_CLASS}>{mode === "ts" ? "TypeScript Output" : "Zod Schema Output"}</label>
          <textarea id="j2ts-out" rows={14} readOnly spellCheck={false} value={res.output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={res.output} label="Copy Code" toolSlug="json-to-typescript" category="developer-tools" />
        <DownloadButton content={res.output} filename={`${toPascal(rootName)}.ts`} toolSlug="json-to-typescript" category="developer-tools" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. cURL to Fetch, Axios & Python Requests Converter                        */
/* -------------------------------------------------------------------------- */
function tokenizeShell(cmd: string): string[] {
  const clean = cmd.replace(/\\\r?\n/g, " ").trim();
  const tokens: string[] = [];
  let cur = "";
  let quote: "'" | '"' | null = null;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (quote) {
      if (ch === quote) quote = null;
      else if (ch === "\\" && quote === '"' && clean[i + 1]) cur += clean[++i];
      else cur += ch;
    } else if (ch === "'" || ch === '"') {
      quote = ch;
    } else if (/\s/.test(ch)) {
      if (cur) {
        tokens.push(cur);
        cur = "";
      }
    } else {
      cur += ch;
    }
  }
  if (cur) tokens.push(cur);
  return tokens;
}

function parseCurlCommand(raw: string) {
  const tokens = tokenizeShell(raw);
  if (!tokens.length || tokens[0].toLowerCase() !== "curl") {
    return { ok: false as const, error: "Command should start with `curl`." };
  }
  let url = "";
  let method = "";
  const headers: Record<string, string> = {};
  let data = "";

  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i];
    if ((t === "-X" || t === "--request") && tokens[i + 1]) {
      method = tokens[++i].toUpperCase();
    } else if ((t === "-H" || t === "--header") && tokens[i + 1]) {
      const h = tokens[++i];
      const colon = h.indexOf(":");
      if (colon > 0) headers[h.slice(0, colon).trim()] = h.slice(colon + 1).trim();
    } else if ((t === "-d" || t === "--data" || t === "--data-raw" || t === "--data-binary") && tokens[i + 1]) {
      data = tokens[++i];
      if (!method) method = "POST";
    } else if ((t === "-u" || t === "--user") && tokens[i + 1]) {
      headers["Authorization"] = `Basic ${btoa(tokens[++i])}`;
    } else if (!t.startsWith("-") && /^https?:\/\//i.test(t)) {
      url = t;
    } else if (!t.startsWith("-") && !url && t.includes(".")) {
      url = `https://${t}`;
    }
  }

  if (!url) return { ok: false as const, error: "Could not detect a target URL in the cURL command." };
  if (!method) method = "GET";

  let parsedJson: unknown = null;
  if (data) {
    try {
      parsedJson = JSON.parse(data);
    } catch {
      parsedJson = null;
    }
  }
  return { ok: true as const, url, method, headers, data, parsedJson };
}

const SAMPLE_CURL = `curl -X POST "https://api.example.com/v1/leads" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_TOKEN" \\
  -d '{"name":"Salman Nizam","source":"salmannizam.in"}'`;

function CurlConverterTool() {
  const [input, setInput] = useState(SAMPLE_CURL);
  const [target, setTarget] = useState<"fetch" | "axios" | "python">("fetch");

  const res = useMemo(() => {
    const parsed = parseCurlCommand(input);
    if (!parsed.ok) return { ok: false as const, error: parsed.error, code: "" };
    const { url, method, headers, data, parsedJson } = parsed;
    const hasHeaders = Object.keys(headers).length > 0;

    if (target === "fetch") {
      const opts: string[] = [`  method: ${JSON.stringify(method)},`];
      if (hasHeaders) opts.push(`  headers: ${JSON.stringify(headers, null, 2).replace(/\n/g, "\n  ")},`);
      if (data) {
        opts.push(
          parsedJson !== null
            ? `  body: JSON.stringify(${JSON.stringify(parsedJson, null, 2).replace(/\n/g, "\n  ")}),`
            : `  body: ${JSON.stringify(data)},`
        );
      }
      return {
        ok: true as const,
        code: `const response = await fetch(${JSON.stringify(url)}, {\n${opts.join("\n")}\n});\nconst data = await response.json();\nconsole.log(data);`,
      };
    }

    if (target === "axios") {
      const cfg: string[] = [`  method: ${JSON.stringify(method.toLowerCase())},`, `  url: ${JSON.stringify(url)},`];
      if (hasHeaders) cfg.push(`  headers: ${JSON.stringify(headers, null, 2).replace(/\n/g, "\n  ")},`);
      if (data) {
        cfg.push(
          parsedJson !== null
            ? `  data: ${JSON.stringify(parsedJson, null, 2).replace(/\n/g, "\n  ")},`
            : `  data: ${JSON.stringify(data)},`
        );
      }
      return {
        ok: true as const,
        code: `import axios from "axios";\n\nconst { data } = await axios({\n${cfg.join("\n")}\n});\nconsole.log(data);`,
      };
    }

    // Python requests
    const pyLines = [`import requests\n`, `url = ${JSON.stringify(url)}`];
    if (hasHeaders) pyLines.push(`headers = ${JSON.stringify(headers, null, 2)}`);
    if (parsedJson !== null) pyLines.push(`payload = ${JSON.stringify(parsedJson, null, 2)}`);
    else if (data) pyLines.push(`payload = ${JSON.stringify(data)}`);
    const args = [`${JSON.stringify(method)}`, "url"];
    if (hasHeaders) args.push("headers=headers");
    if (parsedJson !== null) args.push("json=payload");
    else if (data) args.push("data=payload");
    pyLines.push(`\nresponse = requests.request(${args.join(", ")}, timeout=15)`);
    pyLines.push(`print(response.status_code, response.text)`);
    return { ok: true as const, code: pyLines.join("\n") };
  }, [input, target]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToolTabs
          value={target}
          onChange={setTarget}
          tabs={[
            { id: "fetch", label: "JavaScript Fetch" },
            { id: "axios", label: "Axios" },
            { id: "python", label: "Python Requests" },
          ]}
        />
        <div className="flex gap-2">
          <ToolButton variant="ghost" onClick={() => setInput(SAMPLE_CURL)}>Sample</ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      {!res.ok ? <ToolAlert type="error" message={res.error} /> : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="curl-in" className={LABEL_CLASS}>cURL Command</label>
          <textarea id="curl-in" rows={11} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="curl-out" className={LABEL_CLASS}>Generated {target.toUpperCase()} Code</label>
          <textarea id="curl-out" rows={11} readOnly spellCheck={false} value={res.code} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <CopyButton text={res.code} label="Copy Code" toolSlug="curl-converter" category="developer-tools" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. CSS Gradient, Box Shadow & PX/REM Studio                                */
/* -------------------------------------------------------------------------- */
function CssStudioTool() {
  const [tab, setTab] = useState<"gradient" | "shadow" | "pxrem">("gradient");

  // Gradient state
  const [gType, setGType] = useState<"linear" | "radial">("linear");
  const [angle, setAngle] = useState(135);
  const [c1, setC1] = useState("#0E1117");
  const [c2, setC2] = useState("#D99B58");
  const [c3, setC3] = useState("#56B2B5");
  const [useThird, setUseThird] = useState(false);

  // Shadow state
  const [sx, setSx] = useState(0);
  const [sy, setSy] = useState(20);
  const [blur, setBlur] = useState(40);
  const [spread, setSpread] = useState(-10);
  const [alpha, setAlpha] = useState(0.45);
  const [radius, setRadius] = useState(16);

  // PX/REM state
  const [rootPx, setRootPx] = useState(16);
  const [pxVal, setPxVal] = useState("24");

  const gradientCss =
    gType === "linear"
      ? `linear-gradient(${angle}deg, ${c1} 0%, ${c2}${useThird ? ` 55%, ${c3}` : ""} 100%)`
      : `radial-gradient(circle at center, ${c2} 0%, ${c1}${useThird ? ` 60%, ${c3}` : ""} 100%)`;

  const shadowCss = `box-shadow: ${sx}px ${sy}px ${blur}px ${spread}px rgba(0, 0, 0, ${alpha});\nborder-radius: ${radius}px;`;

  const remNum = rootPx > 0 ? Number(pxVal || 0) / rootPx : 0;

  return (
    <div className="space-y-5">
      <ToolTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "gradient", label: "CSS Gradient" },
          { id: "shadow", label: "Box Shadow & Radius" },
          { id: "pxrem", label: "PX ↔ REM / EM" },
        ]}
      />

      {tab === "gradient" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex gap-2">
              <ToolButton variant={gType === "linear" ? "primary" : "secondary"} onClick={() => setGType("linear")}>Linear</ToolButton>
              <ToolButton variant={gType === "radial" ? "primary" : "secondary"} onClick={() => setGType("radial")}>Radial</ToolButton>
            </div>
            {gType === "linear" ? (
              <div>
                <div className="flex justify-between"><span className={LABEL_CLASS}>Angle</span><span className="font-mono text-xs text-copper-light">{angle}°</span></div>
                <input type="range" min={0} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-[#D99B58]" />
              </div>
            ) : null}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={LABEL_CLASS}>Color 1</label>
                <div className="flex gap-2 items-center">
                  <input type="color" value={c1} onChange={(e) => setC1(e.target.value)} className="h-10 w-12 rounded bg-transparent cursor-pointer" />
                  <input value={c1} onChange={(e) => setC1(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
                </div>
              </div>
              <div>
                <label className={LABEL_CLASS}>Color 2</label>
                <div className="flex gap-2 items-center">
                  <input type="color" value={c2} onChange={(e) => setC2(e.target.value)} className="h-10 w-12 rounded bg-transparent cursor-pointer" />
                  <input value={c2} onChange={(e) => setC2(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
                </div>
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-ink-light cursor-pointer">
              <input type="checkbox" checked={useThird} onChange={(e) => setUseThird(e.target.checked)} className="accent-[#D99B58]" />
              <span>Add 3rd Color Stop</span>
            </label>
            {useThird ? (
              <div className="flex gap-2 items-center">
                <input type="color" value={c3} onChange={(e) => setC3(e.target.value)} className="h-10 w-12 rounded bg-transparent cursor-pointer" />
                <input value={c3} onChange={(e) => setC3(e.target.value)} className={`${INPUT_CLASS} font-mono w-40`} />
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="h-56 rounded-2xl border border-border-dark" style={{ background: gradientCss }} />
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border-dark bg-obsidian">
              <code className="font-mono text-xs text-copper-light break-all">background: {gradientCss};</code>
              <CopyButton text={`background: ${gradientCss};`} toolSlug="css-generator" category="developer-tools" className="shrink-0" />
            </div>
          </div>
        </div>
      ) : tab === "shadow" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3">
            {[
              { label: "Offset X", val: sx, set: setSx, min: -40, max: 40, unit: "px" },
              { label: "Offset Y", val: sy, set: setSy, min: -40, max: 60, unit: "px" },
              { label: "Blur Radius", val: blur, set: setBlur, min: 0, max: 100, unit: "px" },
              { label: "Spread", val: spread, set: setSpread, min: -30, max: 30, unit: "px" },
              { label: "Border Radius", val: radius, set: setRadius, min: 0, max: 48, unit: "px" },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex justify-between"><span className={LABEL_CLASS}>{s.label}</span><span className="font-mono text-xs text-copper-light">{s.val}{s.unit}</span></div>
                <input type="range" min={s.min} max={s.max} value={s.val} onChange={(e) => s.set(Number(e.target.value))} className="w-full accent-[#D99B58]" />
              </div>
            ))}
            <div>
              <div className="flex justify-between"><span className={LABEL_CLASS}>Opacity</span><span className="font-mono text-xs text-copper-light">{alpha}</span></div>
              <input type="range" min={0.05} max={1} step={0.05} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full accent-[#D99B58]" />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <div className="h-64 rounded-2xl border border-border-dark bg-charcoal flex items-center justify-center p-8">
              <div
                className="w-48 h-32 bg-surface-elevated border border-border-dark flex items-center justify-center font-mono text-xs text-ink-light-muted"
                style={{ boxShadow: `${sx}px ${sy}px ${blur}px ${spread}px rgba(0, 0, 0, ${alpha})`, borderRadius: `${radius}px` }}
              >
                Preview Card
              </div>
            </div>
            <div className="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-border-dark bg-obsidian">
              <pre className="font-mono text-xs text-copper-light whitespace-pre-wrap">{shadowCss}</pre>
              <CopyButton text={shadowCss} toolSlug="css-generator" category="developer-tools" className="shrink-0" />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="root-px" className={LABEL_CLASS}>Root Font Size (px)</label>
              <input id="root-px" type="number" min={8} max={32} value={rootPx} onChange={(e) => setRootPx(Number(e.target.value) || 16)} className={`${INPUT_CLASS} font-mono`} />
            </div>
            <div>
              <label htmlFor="in-px" className={LABEL_CLASS}>Pixels (px)</label>
              <input id="in-px" type="number" value={pxVal} onChange={(e) => setPxVal(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
            </div>
            <ToolStat label="Equivalent REM / EM" value={`${Number(remNum.toFixed(4))}rem`} sub={`${Number((Number(pxVal || 0) * 0.75).toFixed(2))}pt`} accent="copper" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
            {[12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64, 72].map((px) => (
              <button
                key={px}
                type="button"
                onClick={() => setPxVal(String(px))}
                className="p-3 rounded-xl border border-border-dark bg-charcoal hover:border-copper text-left font-mono text-xs cursor-pointer"
              >
                <span className="text-ink-light block">{px}px</span>
                <span className="text-copper-light">{Number((px / rootPx).toFixed(3))}rem</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
