export type ToolCategorySlug =
  | "developer-tools"
  | "database-tools"
  | "calculators"
  | "finance-tools"
  | "text-tools"
  | "image-tools"
  | "date-time-tools"
  | "converters"
  | "web-tools";

export type ToolEngineGroup =
  | "developer-data"
  | "developer-encoding"
  | "developer-code"
  | "developer-api"
  | "database"
  | "calculators"
  | "finance"
  | "text"
  | "image"
  | "datetime"
  | "converters"
  | "web-seo";

export type ToolIconName =
  | "Braces"
  | "FileSpreadsheet"
  | "FileCode2"
  | "FileJson2"
  | "Binary"
  | "Link2"
  | "KeyRound"
  | "Fingerprint"
  | "ShieldCheck"
  | "Hash"
  | "Clock"
  | "Regex"
  | "Code2"
  | "FileText"
  | "GitCompare"
  | "Globe"
  | "MonitorSmartphone"
  | "Terminal"
  | "Palette"
  | "Database"
  | "Table2"
  | "Sparkles"
  | "Calculator"
  | "Percent"
  | "HeartPulse"
  | "Scale"
  | "BarChart3"
  | "Divide"
  | "SpellCheck"
  | "Receipt"
  | "Tag"
  | "Landmark"
  | "IndianRupee"
  | "TrendingUp"
  | "Wallet"
  | "Briefcase"
  | "FileCheck2"
  | "Type"
  | "CaseSensitive"
  | "Eraser"
  | "ListFilter"
  | "Replace"
  | "ArrowLeftRight"
  | "Mail"
  | "AlignLeft"
  | "ImageDown"
  | "Maximize2"
  | "Crop"
  | "Image"
  | "QrCode"
  | "Pipette"
  | "ScanEye"
  | "Calendar"
  | "Timer"
  | "CalendarDays"
  | "Ruler"
  | "HardDrive"
  | "Cpu"
  | "Gauge"
  | "Search"
  | "Share2"
  | "Bot"
  | "Map"
  | "Code"
  | "Activity"
  | "Wrench";

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolExample {
  label: string;
  input: string;
  output: string;
}

export interface ToolDefinition {
  id: string;
  slug: string;
  title: string;
  shortTitle?: string;
  shortDescription: string;
  description: string;
  category: ToolCategorySlug;
  engineGroup: ToolEngineGroup;
  icon: ToolIconName;
  keywords: string[];
  synonyms: string[];
  relatedTools: string[];
  popular?: boolean;
  featured?: boolean;
  isNew?: boolean;
  published: boolean;
  processingMode: "browser" | "server-hardened";
  seoTitle: string;
  seoDescription: string;
  introduction: string;
  howToUse: string[];
  features: string[];
  examples?: ToolExample[];
  formulaOrDetails?: string;
  limitations?: string;
  faq: ToolFaqItem[];
  lastUpdated: string;
}

export interface ToolCategoryDefinition {
  slug: ToolCategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  icon: ToolIconName;
  accent: "copper" | "teal";
  useCases: string[];
  relatedCategories: ToolCategorySlug[];
}
