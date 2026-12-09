import type { ToolCategoryDefinition, ToolCategorySlug } from "@/features/tools/types";

export const TOOL_CATEGORIES: ToolCategoryDefinition[] = [
  {
    slug: "developer-tools",
    name: "Developer Tools",
    shortName: "Developer",
    tagline: "Format, decode, inspect, and transform code & payloads locally.",
    description:
      "Fast browser-side utilities for JSON, YAML, XML, Base64, JWT tokens, regex testing, cron scheduling, code formatting, cURL conversion, and cryptographic hashing.",
    intro:
      "Built for software engineers, API architects, and full-stack developers who need instant, ad-free payload inspection without pasting proprietary JSON, tokens, or scripts into opaque third-party servers. Every formatter, decoder, and converter here executes directly inside your browser.",
    seoTitle: "Free Online Developer Tools — JSON, JWT, Regex & Base64",
    seoDescription:
      "24 free browser-side developer tools: JSON formatter & validator, JWT decoder, Regex tester, Base64, Cron parser, cURL converter & TS generator.",
    icon: "Code2",
    accent: "copper",
    useCases: [
      "Format, validate, and convert API payloads (JSON, CSV, YAML, XML)",
      "Inspect JWT claims, decode Base64, and debug URL query strings",
      "Test regular expressions, build cron schedules, and generate TypeScript types",
    ],
    relatedCategories: ["database-tools", "web-tools", "text-tools"],
  },
  {
    slug: "database-tools",
    name: "Database & Data Tools",
    shortName: "Database",
    tagline: "MongoDB, SQL, CSV, JSON Schema, and realistic mock dataset utilities.",
    description:
      "Construct MongoDB filter queries, decode BSON ObjectId timestamps, format and build SQL queries, inspect CSV tables, validate JSON Schemas, and generate structured test data.",
    intro:
      "Purpose-built for backend engineers and data practitioners working daily with MongoDB, PostgreSQL, MySQL, and JSON/CSV pipelines. Build clean queries, inspect embedded ObjectId timestamps, and generate schema-valid fixtures locally without touching production databases.",
    seoTitle: "Free Database & Data Tools — MongoDB, SQL & CSV Online",
    seoDescription:
      "Free browser database tools: MongoDB Query Builder, ObjectId Inspector, SQL Formatter, SQL INSERT Builder, CSV Viewer & JSON Schema Validator.",
    icon: "Database",
    accent: "teal",
    useCases: [
      "Compose multi-condition MongoDB filters and decode ObjectId creation times",
      "Format SQL statements and generate dialect-safe INSERT / UPDATE scripts",
      "Filter CSV files, extract columns, and validate JSON payloads against JSON Schema",
    ],
    relatedCategories: ["developer-tools", "converters", "text-tools"],
  },
  {
    slug: "calculators",
    name: "Online Calculators",
    shortName: "Calculators",
    tagline: "Accurate everyday math, age, percentage, ratio, and number utilities.",
    description:
      "Calculate exact age in years, months, and days, percentages, BMI, statistical averages, fractions, aspect ratios, discounts, bill splits, Roman numerals, and Indian/International number words.",
    intro:
      "Clean, transparent calculators that show not just the answer, but the exact formula and intermediate breakdown behind every calculation — designed for students, analysts, and everyday decisions with zero popups or cluttered forms.",
    seoTitle: "Free Online Calculators — Age, Percentage, BMI & Ratio",
    seoDescription:
      "10 accurate free calculators with live formulas: Age Calculator, Percentage, BMI, Aspect Ratio, Average, Fractions, Discount & Number to Words.",
    icon: "Calculator",
    accent: "copper",
    useCases: [
      "Compute exact calendar age, leap-year day counts, and birthday countdowns",
      "Solve percentage changes, stacked discounts, ratios, and statistical metrics",
      "Convert numbers into Indian (Lakh/Crore) or International words and Roman numerals",
    ],
    relatedCategories: ["finance-tools", "date-time-tools", "converters"],
  },
  {
    slug: "finance-tools",
    name: "Finance & Business Tools",
    shortName: "Finance",
    tagline: "EMI amortization, GST, compound interest, salary, margin & invoicing.",
    description:
      "Plan loans with full amortization schedules, compute Indian GST (exclusive/inclusive + GSTIN check), compound interest, salary hikes, profit margins, invoices, freelance rates, and software project budgets.",
    intro:
      "Practical financial and business modeling calculators built for founders, freelancers, salaried professionals, and small teams. Every calculator runs locally so your salary, pricing, and invoice numbers stay private on your device.",
    seoTitle: "Free Finance Calculators India — EMI, GST, Salary & Tax",
    seoDescription:
      "Free private finance tools: Home/Car Loan EMI with amortization, India GST & GSTIN validator, Compound Interest, Salary Hike, Margin & Invoice.",
    icon: "Landmark",
    accent: "teal",
    useCases: [
      "Model monthly loan EMI, total interest payable, and export amortization schedules",
      "Calculate CGST/SGST/IGST inclusive or exclusive amounts and validate GSTIN format",
      "Estimate freelance hourly rates, profit margins, break-even volume, and software sprint budgets",
    ],
    relatedCategories: ["calculators", "date-time-tools", "web-tools"],
  },
  {
    slug: "text-tools",
    name: "Text & Writing Tools",
    shortName: "Text Tools",
    tagline: "Count, clean, deduplicate, convert case, extract & transform text.",
    description:
      "Analyze word count, reading time, and keyword density, convert text case, remove duplicate lines and extra spaces, build SEO slugs, run regex find-and-replace, extract emails/URLs, and encode binary/hex.",
    intro:
      "High-speed browser text processors engineered for writers, editors, marketers, and developers cleaning logs, lists, or copy. Handles large multi-thousand-line text blocks smoothly without sending your drafts to any server.",
    seoTitle: "Free Online Text Tools — Word Counter, Case & Slug",
    seoDescription:
      "10 fast browser text tools: Word & Reading Time Counter, Case Converter, Duplicate Line Remover, Space Cleaner, Regex Replace & URL Slug Maker.",
    icon: "Type",
    accent: "copper",
    useCases: [
      "Measure word, character, sentence, reading time, and keyword frequency in real time",
      "Clean messy copy, deduplicate lists, sort lines, and run regex find-and-replace",
      "Generate SEO-friendly URL slugs and extract emails or links from raw text",
    ],
    relatedCategories: ["web-tools", "developer-tools", "converters"],
  },
  {
    slug: "image-tools",
    name: "Image & Media Tools",
    shortName: "Image Tools",
    tagline: "100% browser-side compression, resizing, cropping, QR & EXIF tools.",
    description:
      "Compress, resize, crop, and convert JPG, PNG, and WebP images locally using HTML5 Canvas — plus Base64 conversion, multi-size Favicon .ico generation, QR Code generator/reader, color contrast checker, and EXIF stripper.",
    intro:
      "Unlike upload-based sites that transmit your personal or proprietary images to remote servers, every image utility here runs locally inside your browser using the HTML5 Canvas and File APIs — delivering instant previews with complete privacy.",
    seoTitle: "Free Image Tools Online — Compress, Resize, WebP & QR",
    seoDescription:
      "100% browser-side image tools with zero upload: Image Compressor, Resizer, Cropper, JPG/PNG/WebP Converter, Favicon .ICO, QR Code & EXIF Viewer.",
    icon: "Image",
    accent: "teal",
    useCases: [
      "Compress photos to WebP or JPEG and resize for web or social media without uploads",
      "Generate custom multi-size PNG + ICO favicons and styled SVG/PNG QR codes",
      "Inspect JPEG EXIF metadata, strip private metadata, and check WCAG color contrast",
    ],
    relatedCategories: ["web-tools", "developer-tools", "converters"],
  },
  {
    slug: "date-time-tools",
    name: "Date & Time Tools",
    shortName: "Date & Time",
    tagline: "DST-aware time zones, Unix epochs, business days, timers & calendars.",
    description:
      "Convert Unix timestamps, calculate working days and date intervals, plan global meetings across DST-aware IANA time zones, run countdowns, lap stopwatches, Pomodoro timers, and check ISO week numbers & leap years.",
    intro:
      "Reliable date and timezone utilities powered by the native IANA timezone database (`Intl.DateTimeFormat`) so daylight-saving transitions, leap years, and ISO-8601 week boundaries are handled accurately across global teams.",
    seoTitle: "Free Date & Time Tools — Unix Epoch, Time Zones & Timer",
    seoDescription:
      "Accurate DST-aware date & time tools: Unix Timestamp Converter, Business Days Calculator, World Clock & IST Meeting Planner, Countdown & Timer.",
    icon: "Clock",
    accent: "copper",
    useCases: [
      "Convert Unix epoch seconds/milliseconds to UTC, IST, and local ISO timestamps",
      "Count business days between dates or add/subtract calendar intervals cleanly",
      "Compare overlapping meeting hours across India, US, Europe, and APAC with automatic DST",
    ],
    relatedCategories: ["calculators", "developer-tools", "finance-tools"],
  },
  {
    slug: "converters",
    name: "Unit & System Converters",
    shortName: "Converters",
    tagline: "High-precision physical units, binary storage, and number bases.",
    description:
      "Convert length, weight, temperature, speed, area, volume, SI & IEC data storage (KB/KiB/MB/MiB/GB/TB), arbitrary number bases (Binary, Octal, Decimal, Hex up to Base 36), pressure, energy, and fuel efficiency.",
    intro:
      "Precision unit and base converters engineered for both everyday reference and software/engineering accuracy — including explicit SI (base-1000) vs IEC (base-1024) storage conversions and arbitrary-precision `BigInt` radix arithmetic.",
    seoTitle: "Free Unit & System Converters — Length, MB/GB & Binary",
    seoDescription:
      "High-precision online converters: Length, Weight, Temperature, Speed, Area, Volume, SI/IEC Data Storage (MB/GB/MiB) & BigInt Binary/Hex bases.",
    icon: "ArrowLeftRight",
    accent: "teal",
    useCases: [
      "Convert physical measurements across metric and imperial units simultaneously",
      "Distinguish decimal MB/GB from binary MiB/GiB for cloud storage & RAM sizing",
      "Convert huge 64-bit+ numbers seamlessly across binary, octal, decimal, and hex",
    ],
    relatedCategories: ["calculators", "developer-tools", "database-tools"],
  },
  {
    slug: "web-tools",
    name: "Web & SEO Tools",
    shortName: "Web & SEO",
    tagline: "SERP & Open Graph previews, schema, sitemaps, UTM & HTTP inspection.",
    description:
      "Preview Google SERP snippets and Open Graph/Twitter cards, generate robots.txt, XML sitemaps, JSON-LD schema markup, and UTM campaign URLs, inspect HTML headings & canonicals, and trace HTTP headers & redirect chains.",
    intro:
      "Practical technical SEO and web engineering utilities built from real production experience optimizing Next.js sites. Every text/HTML checker runs locally in your browser, and the live HTTP header & redirect inspector uses strict SSRF protection and timeout controls.",
    seoTitle: "Free Web & SEO Tools — SERP Preview, Schema & Redirects",
    seoDescription:
      "Technical SEO utilities: Google SERP Preview, Open Graph & Twitter Card Tester, Robots.txt, Sitemap XML, JSON-LD Schema, UTM & Redirect Checker.",
    icon: "Globe",
    accent: "copper",
    useCases: [
      "Preview desktop/mobile Google title & meta description pixel limits before publishing",
      "Generate valid JSON-LD structured data, robots.txt rules, XML sitemaps, and UTM links",
      "Inspect live HTTP status codes, 301/308 redirect hops, and security headers safely",
    ],
    relatedCategories: ["developer-tools", "text-tools", "image-tools"],
  },
];

export const CATEGORY_MAP: Record<ToolCategorySlug, ToolCategoryDefinition> =
  TOOL_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.slug] = cat;
      return acc;
    },
    {} as Record<ToolCategorySlug, ToolCategoryDefinition>
  );

export function isToolCategorySlug(slug: string): slug is ToolCategorySlug {
  return Object.prototype.hasOwnProperty.call(CATEGORY_MAP, slug);
}

export function getToolCategory(slug: ToolCategorySlug): ToolCategoryDefinition {
  return CATEGORY_MAP[slug];
}
