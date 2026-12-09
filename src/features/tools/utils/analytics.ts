"use client";

export type ToolAnalyticsEvent =
  | "tool_view"
  | "tool_use"
  | "tool_success"
  | "tool_error"
  | "copy_result"
  | "download_result"
  | "related_tool_click"
  | "tool_search";

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: Record<string, string | number | boolean | undefined>
    ) => void;
  }
}

const lastFiredMap = new Map<string, number>();

/**
 * Privacy-first GA4 event helper.
 * Strictly forwards tool identifiers and action labels — NEVER user inputs, tokens, or outputs.
 */
export function trackToolEvent(
  eventName: ToolAnalyticsEvent,
  params: {
    tool_slug?: string;
    tool_category?: string;
    action_label?: string;
    target_slug?: string;
    result_count?: number;
  } = {}
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;

  // Throttle repeated firing of identical events within 1.5s to keep analytics clean
  const dedupeKey = `${eventName}:${params.tool_slug ?? ""}:${params.action_label ?? ""}:${params.target_slug ?? ""}`;
  const now = Date.now();
  const prev = lastFiredMap.get(dedupeKey) ?? 0;
  if (now - prev < 1500) return;
  lastFiredMap.set(dedupeKey, now);

  try {
    window.gtag("event", eventName, {
      tool_slug: params.tool_slug,
      tool_category: params.tool_category,
      action_label: params.action_label,
      target_slug: params.target_slug,
      result_count: params.result_count,
    });
  } catch {
    // Non-fatal if blocked by browser privacy extensions
  }
}
