"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, Plus, RefreshCw, ShieldAlert, Trash2, Upload } from "lucide-react";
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
import { md5Hex } from "@/features/tools/utils/md5";
import { trackToolEvent } from "@/features/tools/utils/analytics";

export default function DeveloperEncodingTools({ slug }: { slug: string }) {
  switch (slug) {
    case "base64-encoder-decoder":
      return <Base64Tool />;
    case "url-encoder-decoder":
      return <UrlEncoderParserTool />;
    case "jwt-decoder":
      return <JwtDecoderTool />;
    case "uuid-ulid-generator":
      return <UuidUlidTool />;
    case "password-generator":
      return <PasswordGeneratorTool />;
    case "hash-generator":
      return <HashGeneratorTool />;
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------- */
/* 1. Base64 Encoder & Decoder (UTF-8 & URL-safe)                             */
/* -------------------------------------------------------------------------- */
function utf8ToBase64(text: string, urlSafe: boolean): string {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  const b64 = btoa(bin);
  return urlSafe ? b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : b64;
}

function base64ToUtf8(b64Input: string): string {
  const clean = b64Input.trim().replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  const padded = clean + "=".repeat((4 - (clean.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
}

function Base64Tool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [urlSafe, setUrlSafe] = useState(false);
  const [input, setInput] = useState("Salman Nizam — Software Architect · salmannizam.in 🚀");

  const res = useMemo(() => {
    if (!input) return { ok: true as const, output: "" };
    try {
      return {
        ok: true as const,
        output: mode === "encode" ? utf8ToBase64(input, urlSafe) : base64ToUtf8(input),
      };
    } catch {
      return {
        ok: false as const,
        error: "Input is not a valid Base64 / Base64URL string.",
        output: "",
      };
    }
  }, [input, mode, urlSafe]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <ToolTabs
            value={mode}
            onChange={setMode}
            tabs={[
              { id: "encode", label: "Encode to Base64" },
              { id: "decode", label: "Decode Base64" },
            ]}
          />
          {mode === "encode" ? (
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
              <input type="checkbox" checked={urlSafe} onChange={(e) => setUrlSafe(e.target.checked)} className="accent-[#D99B58]" />
              <span>URL-Safe (Base64URL)</span>
            </label>
          ) : null}
        </div>
        <div className="flex gap-2">
          <ToolButton
            variant="secondary"
            disabled={!res.ok || !res.output}
            onClick={() => {
              setInput(res.output);
              setMode(mode === "encode" ? "decode" : "encode");
            }}
          >
            <ArrowLeftRight className="w-3.5 h-3.5 text-copper" />
            <span>Swap</span>
          </ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      {!res.ok ? <ToolAlert type="error" message={res.error} /> : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="b64-in" className={LABEL_CLASS}>
            {mode === "encode" ? "Plain Text (UTF-8)" : "Base64 / Base64URL Input"}
          </label>
          <textarea id="b64-in" rows={9} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="b64-out" className={LABEL_CLASS}>
            {mode === "encode" ? "Base64 Output" : "Decoded UTF-8 Text"}
          </label>
          <textarea id="b64-out" rows={9} readOnly spellCheck={false} value={res.output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={res.output} toolSlug="base64-encoder-decoder" category="developer-tools" />
        <DownloadButton content={res.output} filename={mode === "encode" ? "encoded.b64.txt" : "decoded.txt"} toolSlug="base64-encoder-decoder" category="developer-tools" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. URL Encoder, Decoder & Query String Parser                              */
/* -------------------------------------------------------------------------- */
const SAMPLE_URL = "https://salmannizam.in/tools/json-formatter?utm_source=linkedin&utm_medium=social&ref=hero%20banner#examples";

function UrlEncoderParserTool() {
  const [tab, setTab] = useState<"encode" | "parser">("encode");
  const [encodeMode, setEncodeMode] = useState<"component" | "uri">("component");
  const [rawText, setRawText] = useState("Hello World! name=Salman Nizam & role=Software Architect");
  const [urlInput, setUrlInput] = useState(SAMPLE_URL);

  const encoded = useMemo(() => {
    try {
      return encodeMode === "component" ? encodeURIComponent(rawText) : encodeURI(rawText);
    } catch {
      return "";
    }
  }, [rawText, encodeMode]);

  const decoded = useMemo(() => {
    try {
      return { ok: true as const, value: decodeURIComponent(rawText) };
    } catch {
      return { ok: false as const, value: "", error: "Malformed percent-encoding sequence (e.g. incomplete %xx)." };
    }
  }, [rawText]);

  const parsedUrl = useMemo(() => {
    try {
      const u = new URL(urlInput.trim());
      return {
        ok: true as const,
        url: u,
        params: Array.from(u.searchParams.entries()),
      };
    } catch {
      return { ok: false as const, error: "Enter a full URL starting with https:// or http://" };
    }
  }, [urlInput]);

  const updateParam = (index: number, key: string, value: string) => {
    if (!parsedUrl.ok) return;
    const u = new URL(parsedUrl.url.toString());
    const entries = Array.from(u.searchParams.entries());
    entries[index] = [key, value];
    u.search = "";
    for (const [k, v] of entries) {
      if (k) u.searchParams.append(k, v);
    }
    setUrlInput(u.toString());
  };

  const addParam = () => {
    if (!parsedUrl.ok) return;
    const u = new URL(parsedUrl.url.toString());
    u.searchParams.append("key", "value");
    setUrlInput(u.toString());
  };

  const removeParam = (index: number) => {
    if (!parsedUrl.ok) return;
    const u = new URL(parsedUrl.url.toString());
    const entries = Array.from(u.searchParams.entries()).filter((_, i) => i !== index);
    u.search = "";
    for (const [k, v] of entries) u.searchParams.append(k, v);
    setUrlInput(u.toString());
  };

  return (
    <div className="space-y-5">
      <ToolTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "encode", label: "Encode & Decode" },
          { id: "parser", label: "URL & Query String Parser" },
        ]}
      />

      {tab === "encode" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <ToolButton variant={encodeMode === "component" ? "primary" : "secondary"} onClick={() => setEncodeMode("component")}>
              encodeURIComponent (Values)
            </ToolButton>
            <ToolButton variant={encodeMode === "uri" ? "primary" : "secondary"} onClick={() => setEncodeMode("uri")}>
              encodeURI (Full URL)
            </ToolButton>
            <ResetButton onClick={() => setRawText("")} />
          </div>

          <div>
            <label htmlFor="url-raw" className={LABEL_CLASS}>Input Text or Encoded URL</label>
            <textarea id="url-raw" rows={4} value={rawText} onChange={(e) => setRawText(e.target.value)} className={MONO_TEXTAREA_CLASS} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={LABEL_CLASS}>Encoded Result</span>
                <CopyButton text={encoded} toolSlug="url-encoder-decoder" category="developer-tools" />
              </div>
              <textarea rows={4} readOnly value={encoded} className={MONO_TEXTAREA_CLASS} />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={LABEL_CLASS}>Decoded Result</span>
                <CopyButton text={decoded.value} toolSlug="url-encoder-decoder" category="developer-tools" />
              </div>
              {!decoded.ok ? <ToolAlert type="error" message={decoded.error} /> : null}
              <textarea rows={4} readOnly value={decoded.value} className={MONO_TEXTAREA_CLASS} />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div>
            <label htmlFor="url-parse-in" className={LABEL_CLASS}>Full URL</label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="url-parse-in"
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className={`${INPUT_CLASS} font-mono`}
              />
              <CopyButton text={urlInput} label="Copy URL" toolSlug="url-encoder-decoder" category="developer-tools" />
            </div>
          </div>

          {!parsedUrl.ok ? (
            <ToolAlert type="error" message={parsedUrl.error} />
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                <ToolStat label="Protocol" value={parsedUrl.url.protocol} />
                <ToolStat label="Hostname" value={parsedUrl.url.hostname} accent="copper" />
                <ToolStat label="Port" value={parsedUrl.url.port || "(default)"} />
                <ToolStat label="Pathname" value={parsedUrl.url.pathname} />
                <ToolStat label="Hash" value={parsedUrl.url.hash || "(none)"} accent="teal" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className={LABEL_CLASS}>Query Parameters ({parsedUrl.params.length})</p>
                  <ToolButton variant="secondary" onClick={addParam}>
                    <Plus className="w-3.5 h-3.5 text-copper" />
                    <span>Add Param</span>
                  </ToolButton>
                </div>

                {parsedUrl.params.length > 0 ? (
                  <div className="space-y-2">
                    {parsedUrl.params.map(([k, v], idx) => (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                        <input
                          aria-label={`Parameter ${idx + 1} key`}
                          value={k}
                          onChange={(e) => updateParam(idx, e.target.value, v)}
                          className={`${INPUT_CLASS} sm:col-span-4 font-mono`}
                          placeholder="key"
                        />
                        <input
                          aria-label={`Parameter ${idx + 1} value`}
                          value={v}
                          onChange={(e) => updateParam(idx, k, e.target.value)}
                          className={`${INPUT_CLASS} sm:col-span-7 font-mono`}
                          placeholder="value"
                        />
                        <button
                          type="button"
                          onClick={() => removeParam(idx)}
                          aria-label="Remove parameter"
                          className="sm:col-span-1 h-10 rounded-xl border border-border-dark bg-charcoal text-ink-light-muted hover:text-red-400 hover:border-red-400/50 flex items-center justify-center cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-ink-light-muted">No query parameters found in this URL.</p>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. JWT Decoder & Claims Inspector                                          */
/* -------------------------------------------------------------------------- */
const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfOTg3NjU0IiwibmFtZSI6IlNhbG1hbiBOaXphbSIsInJvbGUiOiJhcmNoaXRlY3QiLCJpc3MiOiJzYWxtYW5uaXphbS5pbiIsImlhdCI6MTczNTY4OTYwMCwiZXhwIjoxODkzNDU2MDAwfQ.SAMPLE_SIGNATURE_NOT_VERIFIED_CLIENT_SIDE";

function JwtDecoderTool() {
  const [token, setToken] = useState(SAMPLE_JWT);

  const decoded = useMemo(() => {
    const clean = token.trim().replace(/^Bearer\s+/i, "");
    if (!clean) return null;
    const parts = clean.split(".");
    if (parts.length !== 3) {
      return { ok: false as const, error: "A valid JWS JWT must contain exactly 3 dot-separated segments (header.payload.signature)." };
    }
    try {
      const header = JSON.parse(base64ToUtf8(parts[0])) as Record<string, unknown>;
      const payload = JSON.parse(base64ToUtf8(parts[1])) as Record<string, unknown>;
      return { ok: true as const, header, payload, signature: parts[2] };
    } catch {
      return { ok: false as const, error: "Could not Base64URL-decode or parse Header/Payload JSON." };
    }
  }, [token]);

  const expInfo = useMemo(() => {
    if (!decoded || !decoded.ok) return null;
    const exp = typeof decoded.payload.exp === "number" ? decoded.payload.exp : null;
    const iat = typeof decoded.payload.iat === "number" ? decoded.payload.iat : null;
    const nbf = typeof decoded.payload.nbf === "number" ? decoded.payload.nbf : null;
    const nowSec = Math.floor(Date.now() / 1000);
    return {
      exp,
      iat,
      nbf,
      isExpired: exp !== null ? exp < nowSec : null,
      expDate: exp !== null ? new Date(exp * 1000).toUTCString() : null,
      iatDate: iat !== null ? new Date(iat * 1000).toUTCString() : null,
      nbfDate: nbf !== null ? new Date(nbf * 1000).toUTCString() : null,
    };
  }, [decoded]);

  return (
    <div className="space-y-5">
      <div className="p-3.5 rounded-xl border border-copper/40 bg-copper/[0.08] flex items-start gap-3 text-xs sm:text-sm text-ink-light">
        <ShieldAlert className="w-4 h-4 text-copper shrink-0 mt-0.5" />
        <span>
          <strong>Client-Side Decoder Only:</strong> Your token never leaves this browser tab.
          Decoding reveals public Base64URL claims only and does <strong>not</strong> verify the
          cryptographic signature or authenticity.
        </span>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="jwt-in" className={LABEL_CLASS}>Encoded JWT (with or without &ldquo;Bearer &rdquo;)</label>
          <div className="flex gap-2">
            <ToolButton variant="ghost" onClick={() => setToken(SAMPLE_JWT)}>Load Sample</ToolButton>
            <ResetButton onClick={() => setToken("")} />
          </div>
        </div>
        <textarea id="jwt-in" rows={4} spellCheck={false} value={token} onChange={(e) => setToken(e.target.value)} className={MONO_TEXTAREA_CLASS} />
      </div>

      {decoded && !decoded.ok ? <ToolAlert type="error" message={decoded.error} /> : null}

      {decoded && decoded.ok ? (
        <div className="space-y-5">
          {expInfo ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ToolStat
                label="Expiration Status (exp)"
                value={
                  expInfo.isExpired === null
                    ? "No exp claim"
                    : expInfo.isExpired
                      ? "Expired"
                      : "Active (Not Expired)"
                }
                sub={expInfo.expDate || undefined}
                accent={expInfo.isExpired ? "copper" : "teal"}
              />
              <ToolStat
                label="Issued At (iat)"
                value={expInfo.iat ? String(expInfo.iat) : "Not set"}
                sub={expInfo.iatDate || undefined}
              />
              <ToolStat
                label="Algorithm (alg)"
                value={String(decoded.header.alg || "Unknown")}
                sub={`Type: ${String(decoded.header.typ || "JWT")}`}
              />
            </div>
          ) : null}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={LABEL_CLASS}>Header (JOSE)</span>
                <CopyButton text={JSON.stringify(decoded.header, null, 2)} toolSlug="jwt-decoder" category="developer-tools" />
              </div>
              <pre className="p-4 rounded-xl border border-border-dark bg-obsidian font-mono text-xs text-copper-light overflow-x-auto">
                {JSON.stringify(decoded.header, null, 2)}
              </pre>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className={LABEL_CLASS}>Payload Claims</span>
                <CopyButton text={JSON.stringify(decoded.payload, null, 2)} toolSlug="jwt-decoder" category="developer-tools" />
              </div>
              <pre className="p-4 rounded-xl border border-border-dark bg-obsidian font-mono text-xs text-teal-tech overflow-x-auto">
                {JSON.stringify(decoded.payload, null, 2)}
              </pre>
            </div>
          </div>

          <div className="rounded-xl border border-border-dark bg-charcoal p-4">
            <p className={LABEL_CLASS}>Signature Segment (Unverified)</p>
            <p className="font-mono text-xs text-ink-light-muted break-all">{decoded.signature}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. UUID v4 / v7 & ULID Generator + Validator                               */
/* -------------------------------------------------------------------------- */
const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

function generateUuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const hex = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function generateUuidV7(): string {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  const ms = BigInt(Date.now());
  b[0] = Number((ms >> 40n) & 0xffn);
  b[1] = Number((ms >> 32n) & 0xffn);
  b[2] = Number((ms >> 24n) & 0xffn);
  b[3] = Number((ms >> 16n) & 0xffn);
  b[4] = Number((ms >> 8n) & 0xffn);
  b[5] = Number(ms & 0xffn);
  b[6] = (b[6] & 0x0f) | 0x70;
  b[8] = (b[8] & 0x3f) | 0x80;
  const hex = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function generateUlid(): string {
  let time = Date.now();
  let timeChars = "";
  for (let i = 0; i < 10; i++) {
    timeChars = CROCKFORD[time % 32] + timeChars;
    time = Math.floor(time / 32);
  }
  const randBytes = new Uint8Array(16);
  crypto.getRandomValues(randBytes);
  let randChars = "";
  for (let i = 0; i < 16; i++) {
    randChars += CROCKFORD[randBytes[i] & 31];
  }
  return timeChars + randChars;
}

function UuidUlidTool() {
  const [tab, setTab] = useState<"generate" | "validate">("generate");
  const [kind, setKind] = useState<"v4" | "v7" | "ulid">("v7");
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [ids, setIds] = useState<string[]>([]);
  const [checkInput, setCheckInput] = useState("");

  const regenerate = (nextKind = kind, nextCount = count) => {
    const safeCount = Math.min(100, Math.max(1, nextCount));
    const list: string[] = [];
    for (let i = 0; i < safeCount; i++) {
      let id = nextKind === "v4" ? generateUuidV4() : nextKind === "v7" ? generateUuidV7() : generateUlid();
      if (noHyphens) id = id.replace(/-/g, "");
      if (uppercase) id = id.toUpperCase();
      list.push(id);
    }
    setIds(list);
    if (!checkInput && list[0]) setCheckInput(list[0]);
    trackToolEvent("tool_use", { tool_slug: "uuid-ulid-generator", action_label: nextKind });
  };

  useEffect(() => {
    regenerate(kind, count);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, uppercase, noHyphens]);

  const inspection = useMemo(() => {
    const s = checkInput.trim();
    if (!s) return null;
    const uuidMatch = s.match(/^([0-9a-f]{8})-?([0-9a-f]{4})-?([1-8][0-9a-f]{3})-?([89ab][0-9a-f]{3})-?([0-9a-f]{12})$/i);
    if (uuidMatch) {
      const version = Number(uuidMatch[3][0]);
      let timestamp: string | null = null;
      if (version === 7) {
        const msHex = `${uuidMatch[1]}${uuidMatch[2]}`;
        timestamp = new Date(Number(BigInt(`0x${msHex}`))).toISOString();
      }
      return { valid: true, kind: `UUID v${version}`, variant: "RFC 4122 / 9562", timestamp };
    }
    if (/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/i.test(s)) {
      const upper = s.toUpperCase();
      let ms = 0;
      for (let i = 0; i < 10; i++) {
        ms = ms * 32 + CROCKFORD.indexOf(upper[i]);
      }
      return { valid: true, kind: "ULID", variant: "Crockford Base32 (128-bit)", timestamp: new Date(ms).toISOString() };
    }
    return { valid: false, kind: "Invalid ID", variant: "Not a valid UUID or ULID", timestamp: null };
  }, [checkInput]);

  return (
    <div className="space-y-5">
      <ToolTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "generate", label: "Generate IDs" },
          { id: "validate", label: "Validate & Decode Timestamp" },
        ]}
      />

      {tab === "generate" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor="id-kind" className={LABEL_CLASS}>Format</label>
              <select
                id="id-kind"
                value={kind}
                onChange={(e) => setKind(e.target.value as "v4" | "v7" | "ulid")}
                className={`${INPUT_CLASS} w-44 font-mono`}
              >
                <option value="v7">UUID v7 (Time-Sorted)</option>
                <option value="v4">UUID v4 (Random)</option>
                <option value="ulid">ULID (26-char)</option>
              </select>
            </div>
            <div>
              <label htmlFor="id-count" className={LABEL_CLASS}>Quantity (1–100)</label>
              <input
                id="id-count"
                type="number"
                min={1}
                max={100}
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className={`${INPUT_CLASS} w-28 font-mono`}
              />
            </div>
            <label className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
              <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="accent-[#D99B58]" />
              <span>Uppercase</span>
            </label>
            {kind !== "ulid" ? (
              <label className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
                <input type="checkbox" checked={noHyphens} onChange={(e) => setNoHyphens(e.target.checked)} className="accent-[#D99B58]" />
                <span>Strip Hyphens</span>
              </label>
            ) : null}
            <ToolButton onClick={() => regenerate(kind, count)}>
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Generate</span>
            </ToolButton>
          </div>

          <textarea rows={Math.min(12, Math.max(5, ids.length))} readOnly value={ids.join("\n")} className={MONO_TEXTAREA_CLASS} />

          <div className="flex flex-wrap gap-2">
            <CopyButton text={ids.join("\n")} label="Copy All" toolSlug="uuid-ulid-generator" category="developer-tools" />
            <DownloadButton content={ids.join("\n")} filename={`${kind}-ids.txt`} toolSlug="uuid-ulid-generator" category="developer-tools" />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label htmlFor="uuid-val-in" className={LABEL_CLASS}>Paste UUID or ULID to Validate</label>
            <input
              id="uuid-val-in"
              type="text"
              value={checkInput}
              onChange={(e) => setCheckInput(e.target.value)}
              placeholder="e.g. 0193f1a4-7b2c-7d12-8a3f-9b8c7d6e5f4a"
              className={`${INPUT_CLASS} font-mono`}
            />
          </div>

          {inspection ? (
            <>
              <ToolAlert
                type={inspection.valid ? "success" : "error"}
                message={inspection.valid ? `Valid ${inspection.kind} (${inspection.variant})` : inspection.variant}
              />
              {inspection.valid ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <ToolStat label="Detected Format" value={inspection.kind} accent="copper" />
                  <ToolStat label="Specification" value={inspection.variant} />
                  <ToolStat
                    label="Embedded Timestamp"
                    value={inspection.timestamp || "None (random ID)"}
                    accent={inspection.timestamp ? "teal" : "default"}
                  />
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Secure Password & Random String Generator                               */
/* -------------------------------------------------------------------------- */
function randomUnbiasedIndex(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  while (true) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % max;
  }
}

function PasswordGeneratorTool() {
  const [length, setLength] = useState(20);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [digits, setDigits] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [noAmbiguous, setNoAmbiguous] = useState(false);
  const [batchCount, setBatchCount] = useState(1);
  const [passwords, setPasswords] = useState<string[]>([]);

  const pool = useMemo(() => {
    let chars = "";
    if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (digits) chars += "0123456789";
    if (symbols) chars += "!@#$%^&*()-_=+[]{}:;,.?";
    if (noAmbiguous) chars = chars.replace(/[0OIl1]/g, "");
    return chars;
  }, [upper, lower, digits, symbols, noAmbiguous]);

  const entropyBits = useMemo(
    () => (pool.length > 1 ? Math.round(length * Math.log2(pool.length)) : 0),
    [length, pool.length]
  );

  const generate = () => {
    if (!pool.length) {
      setPasswords([]);
      return;
    }
    const list: string[] = [];
    for (let k = 0; k < Math.min(20, Math.max(1, batchCount)); k++) {
      let pwd = "";
      for (let i = 0; i < length; i++) {
        pwd += pool[randomUnbiasedIndex(pool.length)];
      }
      list.push(pwd);
    }
    setPasswords(list);
  };

  useEffect(() => {
    generate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, pool, batchCount]);

  const strengthLabel =
    entropyBits >= 100 ? "Very Strong" : entropyBits >= 72 ? "Strong" : entropyBits >= 50 ? "Moderate" : "Weak";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <ToolButton variant="secondary" onClick={() => { setLength(20); setUpper(true); setLower(true); setDigits(true); setSymbols(true); }}>
          Strong Password (20)
        </ToolButton>
        <ToolButton variant="secondary" onClick={() => { setLength(32); setUpper(true); setLower(true); setDigits(true); setSymbols(false); }}>
          API Token (32)
        </ToolButton>
        <ToolButton variant="secondary" onClick={() => { setLength(64); setUpper(false); setLower(true); setDigits(true); setSymbols(false); }}>
          Session Secret (64)
        </ToolButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-5">
          <div className="flex justify-between mb-1.5">
            <label htmlFor="pwd-len" className={LABEL_CLASS}>Length</label>
            <span className="font-mono text-xs text-copper-light">{length} characters</span>
          </div>
          <input
            id="pwd-len"
            type="range"
            min={6}
            max={128}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-[#D99B58]"
          />
        </div>

        <div className="md:col-span-3">
          <label htmlFor="pwd-batch" className={LABEL_CLASS}>Batch Count (1–20)</label>
          <input
            id="pwd-batch"
            type="number"
            min={1}
            max={20}
            value={batchCount}
            onChange={(e) => setBatchCount(Number(e.target.value))}
            className={`${INPUT_CLASS} font-mono`}
          />
        </div>

        <div className="md:col-span-4 flex justify-end">
          <ToolButton onClick={generate} className="w-full md:w-auto">
            <RefreshCw className="w-4 h-4" />
            <span>Regenerate</span>
          </ToolButton>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {[
          { label: "Uppercase (A–Z)", val: upper, set: setUpper },
          { label: "Lowercase (a–z)", val: lower, set: setLower },
          { label: "Numbers (0–9)", val: digits, set: setDigits },
          { label: "Symbols (!@#...)", val: symbols, set: setSymbols },
          { label: "Exclude Ambiguous (0, O, l, 1, I)", val: noAmbiguous, set: setNoAmbiguous },
        ].map((opt) => (
          <label key={opt.label} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={opt.val} onChange={(e) => opt.set(e.target.checked)} className="accent-[#D99B58]" />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>

      {!pool.length ? (
        <ToolAlert type="error" message="Enable at least one character set above." />
      ) : (
        <>
          <div className="rounded-xl border border-copper/40 bg-obsidian p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="font-mono text-sm sm:text-base text-ink-light break-all space-y-1.5">
              {passwords.map((p, idx) => (
                <div key={idx}>{p}</div>
              ))}
            </div>
            <CopyButton text={passwords.join("\n")} label={passwords.length > 1 ? "Copy All" : "Copy"} toolSlug="password-generator" category="developer-tools" className="shrink-0" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ToolStat label="Entropy" value={`${entropyBits} bits`} accent={entropyBits >= 72 ? "teal" : "copper"} />
            <ToolStat label="Strength Rating" value={strengthLabel} accent={entropyBits >= 72 ? "teal" : "copper"} />
            <ToolStat label="Character Pool" value={`${pool.length} unique chars`} />
          </div>
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Hash Generator (SHA-256, SHA-512, SHA-384, SHA-1, MD5)                  */
/* -------------------------------------------------------------------------- */
async function digestBufferHex(algo: "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512", data: ArrayBuffer): Promise<string> {
  const hash = await crypto.subtle.digest(algo, data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function HashGeneratorTool() {
  const [text, setText] = useState("salmannizam.in");
  const [uppercase, setUppercase] = useState(false);
  const [compareHash, setCompareHash] = useState("");
  const [fileName, setFileName] = useState("");
  const [hashes, setHashes] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    async function compute() {
      const encoded = new TextEncoder().encode(text);
      const buf = encoded.buffer.slice(encoded.byteOffset, encoded.byteOffset + encoded.byteLength);
      const [sha256, sha512, sha384, sha1] = await Promise.all([
        digestBufferHex("SHA-256", buf),
        digestBufferHex("SHA-512", buf),
        digestBufferHex("SHA-384", buf),
        digestBufferHex("SHA-1", buf),
      ]);
      const md5 = md5Hex(text);
      if (active) {
        setFileName("");
        setHashes({ "SHA-256": sha256, "SHA-512": sha512, "SHA-384": sha384, "SHA-1": sha1, MD5: md5 });
      }
    }
    void compute();
    return () => {
      active = false;
    };
  }, [text]);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 50 * 1024 * 1024) return;
    const buf = await file.arrayBuffer();
    const [sha256, sha512, sha384, sha1] = await Promise.all([
      digestBufferHex("SHA-256", buf),
      digestBufferHex("SHA-512", buf),
      digestBufferHex("SHA-384", buf),
      digestBufferHex("SHA-1", buf),
    ]);
    setFileName(`${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
    setHashes({ "SHA-256": sha256, "SHA-512": sha512, "SHA-384": sha384, "SHA-1": sha1 });
    trackToolEvent("tool_use", { tool_slug: "hash-generator", action_label: "hash_file" });
  };

  const formattedHashes = useMemo(() => {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(hashes)) {
      out[k] = uppercase ? v.toUpperCase() : v;
    }
    return out;
  }, [hashes, uppercase]);

  const matchedAlgo = useMemo(() => {
    const needle = compareHash.trim().toLowerCase();
    if (!needle) return null;
    for (const [algo, val] of Object.entries(hashes)) {
      if (val.toLowerCase() === needle) return algo;
    }
    return "NONE";
  }, [compareHash, hashes]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs font-medium text-ink-light hover:border-copper cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-copper" />
            <span>Hash Local File (SHA)</span>
            <input type="file" onChange={(e) => void handleFile(e)} className="hidden" />
          </label>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="accent-[#D99B58]" />
            <span>Uppercase Hex</span>
          </label>
        </div>
        <ResetButton onClick={() => { setText(""); setCompareHash(""); setFileName(""); }} />
      </div>

      {fileName ? (
        <ToolAlert type="info" message={`Showing binary SHA digests for file: ${fileName}. Edit text below to switch back to string hashing.`} />
      ) : null}

      <div>
        <label htmlFor="hash-in" className={LABEL_CLASS}>Input Text</label>
        <textarea id="hash-in" rows={4} value={text} onChange={(e) => setText(e.target.value)} className={MONO_TEXTAREA_CLASS} placeholder="Type or paste string to hash..." />
      </div>

      <div className="space-y-3">
        {Object.entries(formattedHashes).map(([algo, digest]) => (
          <div key={algo} className="rounded-xl border border-border-dark bg-charcoal p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-copper">{algo}</span>
                <span className="font-mono text-[10px] text-ink-light-muted">{digest.length * 4} bits</span>
              </div>
              <p className="font-mono text-xs text-ink-light break-all">{digest}</p>
            </div>
            <CopyButton text={digest} label="Copy" toolSlug="hash-generator" category="developer-tools" className="shrink-0" />
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-border-dark space-y-2.5">
        <label htmlFor="hash-verify" className={LABEL_CLASS}>Verify Against Expected Checksum (Optional)</label>
        <input
          id="hash-verify"
          type="text"
          value={compareHash}
          onChange={(e) => setCompareHash(e.target.value)}
          placeholder="Paste an expected SHA-256, SHA-512, SHA-1, or MD5 hash..."
          className={`${INPUT_CLASS} font-mono`}
        />
        {matchedAlgo && matchedAlgo !== "NONE" ? (
          <ToolAlert type="success" message={`Exact match with ${matchedAlgo} digest.`} />
        ) : matchedAlgo === "NONE" ? (
          <ToolAlert type="error" message="Checksum does NOT match any computed digest above." />
        ) : null}
      </div>
    </div>
  );
}
