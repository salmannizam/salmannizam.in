import { lookup } from "node:dns/promises";
import net from "node:net";
import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const inspectSchema = z.object({
  url: z.string().trim().min(4).max(1000),
});

function isPrivateIpv4(ip: string): boolean {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return true;
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true; // 0.0.0.0/8, 10.0.0.0/8, 127.0.0.0/8
  if (a === 100 && b >= 64 && b <= 127) return true; // Carrier-grade NAT 100.64.0.0/10
  if (a === 169 && b === 254) return true; // Link-local & AWS/GCP IMDS 169.254.0.0/16
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 192 && b === 0 && (parts[2] === 0 || parts[2] === 2)) return true;
  if (a === 198 && (b === 18 || b === 19)) return true; // Benchmark
  if (a >= 224) return true; // Multicast & Reserved
  return false;
}

function isPrivateIp(ip: string): boolean {
  const clean = ip.toLowerCase();
  const ver = net.isIP(clean);
  if (ver === 4) return isPrivateIpv4(clean);
  if (ver === 6) {
    if (clean === "::" || clean === "::1") return true;
    if (clean.startsWith("fc") || clean.startsWith("fd")) return true; // ULA fc00::/7
    if (clean.startsWith("fe8") || clean.startsWith("fe9") || clean.startsWith("fea") || clean.startsWith("feb")) {
      return true; // Link-local fe80::/10
    }
    if (clean.startsWith("ff")) return true; // Multicast
    if (clean.startsWith("::ffff:")) {
      const mapped = clean.slice(7);
      if (net.isIP(mapped) === 4) return isPrivateIpv4(mapped);
    }
    return false;
  }
  return true;
}

async function assertPublicHttpUrl(raw: string): Promise<URL> {
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(raw) && !/^https?:\/\//i.test(raw)) {
    throw new Error("Only http:// and https:// URLs are permitted.");
  }
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    throw new Error("Please enter a valid http:// or https:// URL.");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only http:// and https:// URLs are permitted.");
  }
  if (parsed.username || parsed.password) {
    throw new Error("URLs containing embedded credentials are not permitted.");
  }

  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    throw new Error("Localhost and internal hostnames cannot be inspected.");
  }

  if (net.isIP(host)) {
    if (isPrivateIp(host)) {
      throw new Error("Private, loopback, and reserved IP ranges are blocked for security.");
    }
    return parsed;
  }

  let addresses: { address: string }[];
  try {
    addresses = await lookup(host, { all: true });
  } catch {
    throw new Error(`Could not resolve DNS for "${host}".`);
  }

  if (!addresses.length || addresses.some((a) => isPrivateIp(a.address))) {
    throw new Error("Resolved destination points to a private or reserved IP address and was blocked.");
  }

  return parsed;
}

const SAFE_EXPOSED_HEADERS = [
  "content-type",
  "cache-control",
  "content-encoding",
  "server",
  "location",
  "strict-transport-security",
  "content-security-policy",
  "x-frame-options",
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy",
  "x-robots-tag",
  "x-powered-by",
  "vary",
  "etag",
  "last-modified",
  "cf-ray",
];

export async function POST(request: Request) {
  try {
    const ip = await getClientIp();
    const rate = checkRateLimit(`tools:inspect-url:${ip}`, 20, 5 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: `Rate limit reached. Please try again in ${rate.retryAfterSeconds} seconds.` },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsedBody = inspectSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json({ error: "Please enter a valid URL to inspect." }, { status: 400 });
    }

    let currentUrl = await assertPublicHttpUrl(parsedBody.data.url);
    const hops: {
      url: string;
      status: number;
      statusText: string;
      latencyMs: number;
      location: string | null;
      headers: Record<string, string>;
    }[] = [];

    const MAX_HOPS = 6;
    let finalHtmlSnippet = "";

    for (let step = 0; step < MAX_HOPS; step++) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      const started = Date.now();

      try {
        const res = await fetch(currentUrl.toString(), {
          method: "GET",
          redirect: "manual",
          signal: controller.signal,
          headers: {
            "User-Agent": "SalmanNizamToolsInspector/1.0 (+https://salmannizam.in/tools)",
            Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          },
        });

        const latencyMs = Date.now() - started;
        const headersObj: Record<string, string> = {};
        for (const h of SAFE_EXPOSED_HEADERS) {
          const val = res.headers.get(h);
          if (val) headersObj[h] = val;
        }

        const location = res.headers.get("location");
        hops.push({
          url: currentUrl.toString(),
          status: res.status,
          statusText: res.statusText || "",
          latencyMs,
          location,
          headers: headersObj,
        });

        const isRedirect = res.status >= 300 && res.status < 400 && Boolean(location);
        if (isRedirect && location) {
          await res.body?.cancel().catch(() => {});
          const nextResolved = new URL(location, currentUrl);
          currentUrl = await assertPublicHttpUrl(nextResolved.toString());
          continue;
        }

        // Read at most 48KB of final HTML head to extract title & canonical safely
        const ct = res.headers.get("content-type") || "";
        if (ct.includes("text/html") && res.body) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let bytesRead = 0;
          while (bytesRead < 49152) {
            const { value, done } = await reader.read();
            if (done || !value) break;
            bytesRead += value.byteLength;
            finalHtmlSnippet += decoder.decode(value, { stream: true });
            if (finalHtmlSnippet.toLowerCase().includes("</head>")) break;
          }
          await reader.cancel().catch(() => {});
        } else {
          await res.body?.cancel().catch(() => {});
        }

        break;
      } catch (err) {
        if ((err as Error).name === "AbortError") {
          return NextResponse.json(
            { error: `Request timed out after 6s while contacting ${currentUrl.hostname}.` },
            { status: 504 }
          );
        }
        throw err;
      } finally {
        clearTimeout(timeout);
      }
    }

    const titleMatch = finalHtmlSnippet.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const canonicalMatch =
      finalHtmlSnippet.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) ||
      finalHtmlSnippet.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);

    const finalHop = hops[hops.length - 1];

    return NextResponse.json({
      ok: true,
      finalUrl: finalHop?.url || currentUrl.toString(),
      totalHops: hops.length,
      redirectCount: Math.max(0, hops.length - 1),
      hops,
      headSummary: {
        title: titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim().slice(0, 200) : null,
        canonical: canonicalMatch ? canonicalMatch[1].trim().slice(0, 400) : null,
      },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unable to inspect URL right now.";
    const isValidation = /valid|permitted|blocked|resolve|Localhost|Private/i.test(msg);
    return NextResponse.json({ error: msg }, { status: isValidation ? 400 : 502 });
  }
}
