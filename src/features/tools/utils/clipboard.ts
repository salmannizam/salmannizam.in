"use client";

import { trackToolEvent } from "@/features/tools/utils/analytics";

export async function copyToClipboard(
  text: string,
  meta?: { toolSlug?: string; category?: string; label?: string }
): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    trackToolEvent("copy_result", {
      tool_slug: meta?.toolSlug,
      tool_category: meta?.category,
      action_label: meta?.label,
    });
    return true;
  } catch {
    return false;
  }
}

export function downloadTextFile(
  content: string,
  filename: string,
  mimeType = "text/plain;charset=utf-8",
  meta?: { toolSlug?: string; category?: string }
): void {
  const blob = new Blob([content], { type: mimeType });
  downloadBlob(blob, filename, meta);
}

export function downloadBlob(
  blob: Blob,
  filename: string,
  meta?: { toolSlug?: string; category?: string }
): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  trackToolEvent("download_result", {
    tool_slug: meta?.toolSlug,
    tool_category: meta?.category,
    action_label: filename.split(".").pop(),
  });
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const val = bytes / Math.pow(1024, idx);
  return `${val >= 100 ? val.toFixed(0) : val >= 10 ? val.toFixed(1) : val.toFixed(2)} ${units[idx]}`;
}
