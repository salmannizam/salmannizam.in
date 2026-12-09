/**
 * Monetization-ready, zero-CLS optional ad placement container.
 * Remains completely unrendered until NEXT_PUBLIC_ENABLE_ADS="true" is explicitly enabled.
 * Never overlays tool inputs/outputs and reserves stable min-height when active.
 */
export function AdSlot({
  slotId,
  format = "horizontal",
  className = "",
}: {
  slotId: string;
  format?: "horizontal" | "in-article";
  className?: string;
}) {
  const enabled = process.env.NEXT_PUBLIC_ENABLE_ADS === "true";
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "";

  if (!enabled || !publisherId) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      className={`w-full rounded-xl border border-border-dark bg-charcoal/70 flex flex-col items-center justify-center overflow-hidden ${
        format === "horizontal" ? "min-h-[100px] sm:min-h-[112px]" : "min-h-[250px]"
      } ${className}`}
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-light-muted/60 mb-1">
        Sponsored
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client={publisherId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
