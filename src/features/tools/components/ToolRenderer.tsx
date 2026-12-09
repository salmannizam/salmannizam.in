"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import type { ToolCategorySlug, ToolEngineGroup } from "@/features/tools/types";
import { trackToolEvent } from "@/features/tools/utils/analytics";

function EngineSkeleton() {
  return (
    <div className="space-y-4 animate-pulse py-4" aria-busy="true" aria-label="Loading interactive tool">
      <div className="h-9 w-56 rounded-xl bg-charcoal border border-border-dark" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="h-60 rounded-xl bg-obsidian border border-border-dark" />
        <div className="h-60 rounded-xl bg-obsidian border border-border-dark" />
      </div>
    </div>
  );
}

// Per-domain dynamic imports guarantee every tool page only loads its own lean engine bundle
const DeveloperDataTools = dynamic(
  () => import("@/features/tools/components/engines/DeveloperDataTools"),
  { loading: () => <EngineSkeleton /> }
);
const DeveloperEncodingTools = dynamic(
  () => import("@/features/tools/components/engines/DeveloperEncodingTools"),
  { loading: () => <EngineSkeleton /> }
);
const DeveloperCodeTools = dynamic(
  () => import("@/features/tools/components/engines/DeveloperCodeTools"),
  { loading: () => <EngineSkeleton /> }
);
const DeveloperApiTools = dynamic(
  () => import("@/features/tools/components/engines/DeveloperApiTools"),
  { loading: () => <EngineSkeleton /> }
);
const DatabaseTools = dynamic(
  () => import("@/features/tools/components/engines/DatabaseTools"),
  { loading: () => <EngineSkeleton /> }
);
const CalculatorTools = dynamic(
  () => import("@/features/tools/components/engines/CalculatorTools"),
  { loading: () => <EngineSkeleton /> }
);
const FinanceTools = dynamic(
  () => import("@/features/tools/components/engines/FinanceTools"),
  { loading: () => <EngineSkeleton /> }
);
const TextTools = dynamic(
  () => import("@/features/tools/components/engines/TextTools"),
  { loading: () => <EngineSkeleton /> }
);
const ImageTools = dynamic(
  () => import("@/features/tools/components/engines/ImageTools"),
  { loading: () => <EngineSkeleton /> }
);
const DateTimeTools = dynamic(
  () => import("@/features/tools/components/engines/DateTimeTools"),
  { loading: () => <EngineSkeleton /> }
);
const ConverterTools = dynamic(
  () => import("@/features/tools/components/engines/ConverterTools"),
  { loading: () => <EngineSkeleton /> }
);
const WebSeoTools = dynamic(
  () => import("@/features/tools/components/engines/WebSeoTools"),
  { loading: () => <EngineSkeleton /> }
);

export function ToolRenderer({
  slug,
  category,
  engineGroup,
}: {
  slug: string;
  category: ToolCategorySlug;
  engineGroup: ToolEngineGroup;
}) {
  useEffect(() => {
    trackToolEvent("tool_view", { tool_slug: slug, tool_category: category });
  }, [slug, category]);

  switch (engineGroup) {
    case "developer-data":
      return <DeveloperDataTools slug={slug} />;
    case "developer-encoding":
      return <DeveloperEncodingTools slug={slug} />;
    case "developer-code":
      return <DeveloperCodeTools slug={slug} />;
    case "developer-api":
      return <DeveloperApiTools slug={slug} />;
    case "database":
      return <DatabaseTools slug={slug} />;
    case "calculators":
      return <CalculatorTools slug={slug} />;
    case "finance":
      return <FinanceTools slug={slug} />;
    case "text":
      return <TextTools slug={slug} />;
    case "image":
      return <ImageTools slug={slug} />;
    case "datetime":
      return <DateTimeTools slug={slug} />;
    case "converters":
      return <ConverterTools slug={slug} />;
    case "web-seo":
      return <WebSeoTools slug={slug} />;
  }
}
