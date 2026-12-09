import { Fragment } from "react";

/**
 * Safely renders inline backticked snippets (`code`) as monospace pills
 * without raw HTML injection.
 */
export function RichInlineText({ text }: { text: string }) {
  if (!text.includes("`")) return <>{text}</>;
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 rounded-md bg-charcoal border border-border-dark font-mono text-[0.86em] text-copper-light"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
