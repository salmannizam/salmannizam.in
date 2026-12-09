import type { ToolDefinition } from "@/features/tools/types";

const UPDATED = "2026-12-09";

export const TEXT_TIME_AND_CONVERTER_TOOLS: ToolDefinition[] = [
  // =========================================================================
  // TEXT TOOLS (10)
  // =========================================================================
  {
    id: "word-counter",
    slug: "word-counter",
    title: "Word, Character, Reading Time & Keyword Density Counter",
    shortTitle: "Word Counter",
    shortDescription:
      "Count words, characters, sentences, paragraphs, reading/speaking time, and top keyword density live.",
    description:
      "Real-time text analyzer for writers, SEOs, and students — showing words, characters (with & without spaces), sentences, paragraphs, estimated reading & speaking times, and top 1-word & 2-word keyword frequencies.",
    category: "text-tools",
    engineGroup: "text",
    icon: "AlignLeft",
    keywords: [
      "word counter",
      "character counter",
      "sentence counter",
      "paragraph counter",
      "reading time calculator",
      "keyword density checker",
    ],
    synonyms: ["count words online", "how many characters", "check article reading time"],
    relatedTools: ["case-converter", "text-cleaner", "serp-meta-preview", "html-seo-analyzer"],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Word Counter, Character Counter, Reading Time & Keyword Density Tool",
    seoDescription:
      "Count words, characters, sentences, paragraphs, reading time, speaking time, and keyword density live inside your browser. Zero tracking of your drafts.",
    introduction:
      "Whether tightening a LinkedIn post, hitting a meta description limit, or balancing keyword usage in a long-form article, get instant structural metrics and keyword frequency insights without uploading your writing.",
    howToUse: [
      "Paste or type your text into the editor.",
      "Watch live Words, Characters, Sentences, Paragraphs, Reading Time (~225 WPM), and Speaking Time (~135 WPM).",
      "Inspect the Top Keywords table (with stop-words filtered) to spot overused phrases.",
    ],
    features: [
      "Live counts: Words, Characters (total & no-spaces), Sentences, Paragraphs, Lines",
      "Estimated Reading Time (225 WPM) and Speaking Time (135 WPM)",
      "Built-in Keyword Density table with optional stop-word filtering",
    ],
    formulaOrDetails: "Reading time divides word count by 225 words/minute; speaking time divides by 135 words/minute.",
    faq: [
      {
        question: "How is reading time calculated?",
        answer:
          "Average adult silent reading speed for technical and editorial English prose is ~225 words per minute, so a 900-word article reads in roughly 4 minutes.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "case-converter",
    slug: "case-converter",
    title: "Text Case Converter",
    shortTitle: "Case Converter",
    shortDescription:
      "Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case & kebab-case.",
    description:
      "Instantly transform headings, identifiers, or paragraphs into 10 popular writing and programming cases — including Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and CONSTANT_CASE.",
    category: "text-tools",
    engineGroup: "text",
    icon: "CaseSensitive",
    keywords: [
      "case converter",
      "uppercase converter",
      "lowercase converter",
      "title case converter",
      "sentence case converter",
      "camelCase converter",
    ],
    synonyms: ["change text to title case", "convert to snake_case", "fix caps lock text"],
    relatedTools: ["slug-generator", "word-counter", "text-cleaner", "find-and-replace"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Text Case Converter Online — Uppercase, Title Case, camelCase & snake_case",
    seoDescription:
      "Convert text instantaneously between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and CONSTANT_CASE.",
    introduction:
      "Fix accidental CAPS LOCK copy, standardize blog headlines in Title Case, or convert database column names between `snake_case`, `camelCase`, and `kebab-case` in one click.",
    howToUse: [
      "Paste or type your text in the input area.",
      "Click any of the 10 case buttons to transform instantly and copy the result.",
    ],
    features: [
      "Supports editorial cases (Sentence case, Title Case, UPPERCASE, lowercase)",
      "Supports developer identifier cases (`camelCase`, `PascalCase`, `snake_case`, `kebab-case`, `CONSTANT_CASE`)",
      "Preserves multi-line structure cleanly",
    ],
    faq: [
      {
        question: "How does Title Case handle small words like 'and', 'of', or 'the'?",
        answer:
          "Minor conjunctions, articles, and short prepositions remain lowercase unless they are the first or last word of a line.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "text-cleaner",
    slug: "text-cleaner",
    title: "Remove Extra Spaces, Empty Lines & Text Cleaner",
    shortTitle: "Text Cleaner",
    shortDescription:
      "Strip redundant spaces, blank lines, line breaks, and messy PDF copy-paste formatting in one click.",
    description:
      "Clean messy copy pasted from PDFs, emails, or spreadsheets using toggleable rules: collapse multiple spaces, trim every line, remove empty lines, strip line breaks, or strip HTML tags.",
    category: "text-tools",
    engineGroup: "text",
    icon: "Eraser",
    keywords: [
      "remove extra spaces",
      "remove empty lines",
      "text cleaner online",
      "strip line breaks",
    ],
    synonyms: ["clean pdf pasted text", "delete blank lines", "trim whitespace"],
    relatedTools: ["duplicate-line-remover", "find-and-replace", "word-counter", "case-converter"],
    published: true,
    processingMode: "browser",
    seoTitle: "Remove Extra Spaces & Empty Lines Online — Clean Pasted Text Instantly",
    seoDescription:
      "Clean messy text by collapsing multiple spaces, trimming lines, removing empty lines, stripping HTML tags, or removing line breaks locally in your browser.",
    introduction:
      "Copying paragraphs out of PDFs, Word docs, or terminal logs often leaves double spaces, trailing tabs, and jagged blank lines. Toggle the exact cleanup passes you need and watch characters saved live.",
    howToUse: [
      "Paste messy text into the input panel.",
      "Toggle cleanup rules (Trim Lines, Collapse Extra Spaces, Remove Empty Lines, Join Line Breaks, Strip HTML Tags).",
      "Copy or download the clean text.",
    ],
    features: [
      "Composable cleanup pipeline with live before/after character and line counts",
      "Fixes broken PDF line breaks cleanly",
      "Optional HTML tag stripper for extracting plain text from markup",
    ],
    faq: [
      {
        question: "Can I remove blank lines while keeping normal paragraph breaks?",
        answer:
          "Yes — use 'Collapse multiple blank lines to 1' instead of 'Remove all empty lines' to keep clean single blank lines between paragraphs.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "duplicate-line-remover",
    slug: "duplicate-line-remover",
    title: "Duplicate Line Remover & Line Sorter",
    shortTitle: "Deduplicate & Sort Lines",
    shortDescription:
      "Remove duplicate lines and sort lists alphabetically (A–Z, Z–A), naturally, or by length.",
    description:
      "Deduplicate massive lists of emails, domains, keywords, or log lines with case-sensitive or case-insensitive matching, order preservation, and multi-mode line sorting.",
    category: "text-tools",
    engineGroup: "text",
    icon: "ListFilter",
    keywords: [
      "duplicate line remover",
      "sort lines alphabetically",
      "remove duplicate lines online",
      "deduplicate list",
    ],
    synonyms: ["remove repeated lines", "unique lines tool", "alphabetize list"],
    relatedTools: ["text-cleaner", "email-url-extractor", "diff-checker", "csv-viewer"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Duplicate Line Remover & Alphabetical Line Sorter Online",
    seoDescription:
      "Remove duplicate lines from any list and sort lines A-Z, Z-A, naturally (numeric-aware), or by length directly in your browser. Shows exact duplicate counts removed.",
    introduction:
      "Clean SEO keyword lists, deduplicate email exports, or alphabetize environment variables in milliseconds. Tracks original count, unique count, and exact duplicates removed.",
    howToUse: [
      "Paste your multi-line list into the editor.",
      "Choose case sensitivity, trim whitespace before comparing, and pick a sort order (Keep Original, A→Z, Z→A, Natural Numeric, Shortest→Longest).",
      "Copy or download the deduplicated list.",
    ],
    features: [
      "Case-sensitive and case-insensitive deduplication",
      "Natural numeric sort (`item2` before `item10`), alphabetical, length, and reverse modes",
      "Exact summary stats showing original lines, unique lines, and duplicates removed",
    ],
    faq: [
      {
        question: "What is Natural Sort compared to standard A-Z sort?",
        answer:
          "Standard alphabetical sort places `item10` before `item2`. Natural sort recognizes embedded numbers so `item2` properly precedes `item10`.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "find-and-replace",
    slug: "find-and-replace",
    title: "Find & Replace Text (Plain & Regex)",
    shortTitle: "Find & Replace",
    shortDescription:
      "Search and replace text across large documents with case, whole-word, and regex capture support.",
    description:
      "Run instant plain-text or regular-expression find and replace operations with live match counts, case sensitivity, whole-word boundaries, and `$1` capture-group substitutions.",
    category: "text-tools",
    engineGroup: "text",
    icon: "Replace",
    keywords: ["find and replace online", "bulk text replace", "regex find and replace"],
    synonyms: ["replace word in text", "search and swap string"],
    relatedTools: ["regex-tester", "text-cleaner", "diff-checker", "case-converter"],
    published: true,
    processingMode: "browser",
    seoTitle: "Find and Replace Text Online — Plain Text & Regex Replacement",
    seoDescription:
      "Search and bulk replace text online with case-sensitive, whole-word, and regular expression capture group (`$1`) support locally in your browser.",
    introduction:
      "Perform quick bulk edits across CSV rows, Markdown drafts, or code blocks without opening a desktop IDE. Supports literal matching as well as JavaScript RegExp patterns with capture-group backreferences.",
    howToUse: [
      "Paste your source text and enter the Find query and Replacement text.",
      "Toggle Match Case, Whole Word, or Regex Mode as needed.",
      "Review live replacement count and copy the updated text.",
    ],
    features: [
      "Live replacement counter showing exact number of matches substituted",
      "Supports Plain Text, Whole Word, Match Case, and Regex (`$1`, `$2`) modes",
      "One-click 'Apply Output Back to Input' for multi-step chained replacements",
    ],
    faq: [
      {
        question: "Can I insert newlines in the replacement text?",
        answer: "Yes — enable Regex Mode and use `\\n` or `\\t` in your replacement field (or paste a literal newline).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "slug-generator",
    slug: "slug-generator",
    title: "URL Slug Generator & Slug to Text Converter",
    shortTitle: "URL Slug Generator",
    shortDescription:
      "Convert article titles into clean, SEO-friendly URL slugs — or convert slugs back into readable titles.",
    description:
      "Generate lowercase kebab-case or underscore URL slugs with automatic diacritic transliteration, punctuation stripping, optional English stop-word removal, and a reverse Slug → Title converter.",
    category: "text-tools",
    engineGroup: "text",
    icon: "Link2",
    keywords: [
      "text to slug converter",
      "url slug generator",
      "slug to text converter",
      "seo slug maker",
    ],
    synonyms: ["make url friendly string", "clean blog slug", "convert title to kebab-case"],
    relatedTools: ["case-converter", "serp-meta-preview", "url-encoder-decoder", "utm-link-builder"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "URL Slug Generator & Slug to Text Converter — SEO-Friendly Slugs",
    seoDescription:
      "Turn titles into clean SEO-friendly URL slugs with Unicode transliteration and optional stop-word removal, or convert URL slugs back to readable titles.",
    introduction:
      "Clean, readable slugs (`/tools/json-formatter` instead of `/tools/JSON%20Formatter!!`) improve both Google crawl clarity and click-through trust. Generate single or bulk slugs line-by-line, or reverse slugs back to Title Case.",
    howToUse: [
      "Enter a headline or multiple lines to slugify in bulk.",
      "Choose separator (`-` hyphen recommended for SEO, or `_`), toggle Remove Stop Words, and optionally cap length.",
      "Switch to Slug → Text to convert hyphenated URLs back into clean headings.",
    ],
    features: [
      "Unicode NFD diacritic stripping (`Café Résumé` → `cafe-resume`)",
      "Optional SEO stop-word removal (`a`, `the`, `and`, `for`, `of`)",
      "Batch line-by-line slug generation + reverse Slug → Title mode",
    ],
    faq: [
      {
        question: "Should SEO URL slugs use hyphens (`-`) or underscores (`_`)?",
        answer:
          "Google explicitly recommends hyphens (`-`) because Google treats hyphens as word separators, whereas underscores can join words together.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "text-reverser-repeater",
    slug: "text-reverser-repeater",
    title: "Reverse Text, Reverse Words & Text Repeater",
    shortTitle: "Reverse & Repeat Text",
    shortDescription:
      "Reverse characters, word order, or lines — or repeat text strings N times with custom separators.",
    description:
      "Flip text character-by-character (Unicode grapheme-safe), reverse word order, reverse line order, or repeat any string up to 1,000 times with custom delimiters.",
    category: "text-tools",
    engineGroup: "text",
    icon: "ArrowLeftRight",
    keywords: ["reverse text", "reverse words", "text repeater", "flip string online"],
    synonyms: ["backwards text generator", "repeat string n times"],
    relatedTools: ["case-converter", "text-binary-hex-ascii", "lorem-ipsum-generator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Reverse Text, Reverse Words & Text Repeater Online",
    seoDescription:
      "Reverse text characters, flip word order, invert line order, or repeat strings up to 1,000 times with custom separators directly in your browser.",
    introduction:
      "Handy for testing string algorithms, inverting log file order (newest-first to oldest-first), or generating repeated test payloads with custom separators.",
    howToUse: [
      "Enter text and choose Reverse Characters, Reverse Words, Reverse Lines, or Text Repeater.",
      "In Repeater mode, set repeat count (1–1,000) and separator (newline, space, comma, or none).",
    ],
    features: [
      "Unicode code-point aware reversal (`Array.from`) so emojis don't turn into broken surrogates",
      "Line-order inverter great for reversing chronological logs",
      "Configurable Text Repeater with live character length readout",
    ],
    faq: [
      {
        question: "Does reversing text break emojis?",
        answer: "Standard `split('')` breaks multi-byte emojis; this tool splits by Unicode code points so common emojis stay intact.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "text-binary-hex-ascii",
    slug: "text-binary-hex-ascii",
    title: "Text to Binary, Hex & ASCII Converter",
    shortTitle: "Text ↔ Binary / Hex / ASCII",
    shortDescription:
      "Convert text to Binary, Hexadecimal, and Decimal ASCII codes — and decode back to readable text.",
    description:
      "Encode UTF-8 text into 8-bit binary, hexadecimal bytes, or decimal ASCII/Unicode code points, and decode binary/hex/ASCII sequences back into readable strings with an interactive byte table.",
    category: "text-tools",
    engineGroup: "text",
    icon: "Binary",
    keywords: [
      "text to binary converter",
      "binary to text converter",
      "text to hex converter",
      "hex to text converter",
      "text to ascii converter",
      "ascii to text converter",
    ],
    synonyms: ["encode string in binary", "decode hex bytes to utf8", "ascii code lookup"],
    relatedTools: ["number-system-converter", "base64-encoder-decoder", "url-encoder-decoder"],
    published: true,
    processingMode: "browser",
    seoTitle: "Text to Binary, Hex & ASCII Converter Online (Bidirectional UTF-8)",
    seoDescription:
      "Convert between plain text, 8-bit Binary, Hexadecimal bytes, and Decimal ASCII/UTF-8 codes interactively with a byte-by-byte breakdown table.",
    introduction:
      "Inspect exact UTF-8 byte encodings for debugging network protocols, binary buffers, or computer science assignments. Convert seamlessly between plain text, 8-bit binary, hexadecimal, and decimal ASCII codes.",
    howToUse: [
      "Type plain text to see Binary, Hexadecimal, and Decimal byte representations simultaneously.",
      "Or paste space-separated Binary (`01001000 01101001`), Hex (`48 69`), or Decimal ASCII (`72 105`) to decode back to text.",
    ],
    features: [
      "Simultaneous Binary (8-bit), Hexadecimal, and Decimal ASCII views",
      "Full UTF-8 multi-byte support via `TextEncoder` / `TextDecoder`",
      "Character-by-character inspection table for quick debugging",
    ],
    faq: [
      {
        question: "How are non-ASCII characters like emojis encoded?",
        answer:
          "UTF-8 encodes standard English characters in 1 byte (0–127) and accented letters or emojis in 2 to 4 bytes, which appear as grouped byte sequences.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "email-url-extractor",
    slug: "email-url-extractor",
    title: "Email & URL Link Extractor",
    shortTitle: "Email & URL Extractor",
    shortDescription:
      "Extract and deduplicate all email addresses, URLs, or domains from raw text, logs, or HTML.",
    description:
      "Paste raw documents, HTML source, or server logs to extract every unique email address, HTTP/HTTPS URL, or unique domain name cleanly — with sorting, count stats, and CSV/newline export.",
    category: "text-tools",
    engineGroup: "text",
    icon: "Mail",
    keywords: [
      "email extractor",
      "url extractor",
      "link extractor",
      "extract emails from text",
      "extract links from html",
    ],
    synonyms: ["pull urls out of text", "get unique domains from list"],
    relatedTools: ["duplicate-line-remover", "regex-tester", "html-seo-analyzer", "url-encoder-decoder"],
    published: true,
    processingMode: "browser",
    seoTitle: "Email & URL Link Extractor Online — Pull Emails & Links from Raw Text",
    seoDescription:
      "Extract unique email addresses, HTTP/HTTPS URLs, and domain names from raw text, logs, or HTML source directly in your browser. Zero server uploads.",
    introduction:
      "Pulling contact emails from messy threads or extracting every link from an HTML page takes seconds when done locally. Choose Emails, URLs, or Unique Domains, deduplicate automatically, and export to clipboard or CSV.",
    howToUse: [
      "Paste any raw text, HTML markup, or log file into the input area.",
      "Select Emails, Full URLs, or Unique Domains and toggle Deduplicate / Sort A–Z.",
      "Copy the extracted list (newline or comma-separated) or download as `.csv`.",
    ],
    features: [
      "Extracts RFC-style emails, `http://`/`https://` URLs, and clean hostnames",
      "Automatic deduplication and alphabetical sorting",
      "100% browser-side processing — safe for internal logs and private documents",
    ],
    faq: [
      {
        question: "Does this extract links from HTML `href` attributes?",
        answer:
          "Yes — paste full HTML source and all absolute `http://` and `https://` URLs inside `href`, `src`, or plain text are extracted automatically.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "lorem-ipsum-generator",
    slug: "lorem-ipsum-generator",
    title: "Lorem Ipsum & Placeholder Text Generator",
    shortTitle: "Lorem Ipsum Generator",
    shortDescription:
      "Generate classic Lorem Ipsum paragraphs, sentences, words, or HTML `<p>` blocks for UI mockups.",
    description:
      "Create clean placeholder copy in exact paragraph, sentence, or word counts — optionally wrapped in semantic HTML `<p>` tags — for wireframes, typography tests, and layout prototypes.",
    category: "text-tools",
    engineGroup: "text",
    icon: "AlignLeft",
    keywords: [
      "lorem ipsum generator",
      "random text generator",
      "placeholder text generator",
      "dummy text",
    ],
    synonyms: ["generate filler paragraphs", "mock copy for design"],
    relatedTools: ["dummy-data-generator", "word-counter", "markdown-editor"],
    published: true,
    processingMode: "browser",
    seoTitle: "Lorem Ipsum Generator Online — Paragraphs, Sentences, Words & HTML",
    seoDescription:
      "Generate classic Lorem Ipsum placeholder text by paragraphs, sentences, or exact word counts with optional HTML `<p>` tag wrapping.",
    introduction:
      "Fill layout wireframes and typography specimens cleanly without distracting readers with real copy. Generate exact counts of paragraphs, sentences, or words and copy in one click.",
    howToUse: [
      "Select Paragraphs, Sentences, or Words and enter the desired count.",
      "Optionally toggle 'Start with Lorem ipsum dolor sit amet' or 'Wrap in HTML `<p>` tags'.",
      "Click Copy Text.",
    ],
    features: [
      "Exact Paragraph, Sentence, or Word generation modes",
      "Optional HTML `<p>` wrapper for direct pasting into templates",
      "Live word and character count readout",
    ],
    faq: [
      {
        question: "Where does Lorem Ipsum text come from?",
        answer:
          "Classic Lorem Ipsum derives from sections of Cicero's 45 BC Latin treatise *de Finibus Bonorum et Malorum*, long used in typesetting to approximate natural word-length rhythm.",
      },
    ],
    lastUpdated: UPDATED,
  },

  // =========================================================================
  // DATE & TIME TOOLS (6)
  // =========================================================================
  {
    id: "unix-timestamp-converter",
    slug: "unix-timestamp-converter",
    title: "Unix Timestamp Converter (Epoch ↔ Date)",
    shortTitle: "Unix Timestamp",
    shortDescription:
      "Convert Unix epoch seconds & milliseconds to UTC, IST, and local dates — with live ticking epoch clock.",
    description:
      "Bidirectional Unix epoch converter with automatic seconds vs. milliseconds detection, live current epoch counter, ISO-8601 / UTC / IST / Local outputs, and relative time calculation.",
    category: "date-time-tools",
    engineGroup: "datetime",
    icon: "Clock",
    keywords: [
      "unix timestamp converter",
      "timestamp to date converter",
      "date to timestamp converter",
      "epoch converter",
    ],
    synonyms: ["convert epoch milliseconds", "current unix time", "utc epoch to ist"],
    relatedTools: [
      "mongodb-objectid-inspector",
      "jwt-decoder",
      "world-clock-timezone-converter",
      "cron-expression-generator",
    ],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Unix Timestamp Converter Online — Epoch Seconds/ms ↔ UTC, IST & Local",
    seoDescription:
      "Convert Unix timestamps (seconds or milliseconds) to human-readable UTC, IST, ISO-8601, and local dates, or convert any date back to Unix epoch time.",
    introduction:
      "APIs, JWT claims (`exp`/`iat`), databases, and log files store timestamps as Unix epoch integers. Instantly decode seconds (10-digit) or milliseconds (13-digit) into UTC, Asia/Kolkata (IST), and your local timezone, or generate an epoch integer for any date.",
    howToUse: [
      "View or copy the live ticking current Unix timestamp at the top.",
      "Paste any epoch integer in Timestamp → Date (auto-detects seconds vs. milliseconds).",
      "Or pick a Date & Time in Date → Timestamp to obtain exact seconds, milliseconds, and ISO-8601 string.",
    ],
    features: [
      "Live current Unix epoch clock with one-click Pause and Copy",
      "Smart auto-detection of seconds (10 digits) vs. milliseconds (13 digits) vs. microseconds",
      "Displays UTC, Local Time, India Standard Time (IST), ISO-8601, and Relative Time simultaneously",
    ],
    formulaOrDetails:
      "Unix time counts elapsed non-leap seconds since `1970-01-01T00:00:00Z`. JavaScript `Date.now()` returns milliseconds (`seconds × 1000`).",
    faq: [
      {
        question: "How can I tell if a timestamp is in seconds or milliseconds?",
        answer:
          "Modern Unix timestamps in seconds are 10 digits (e.g. `1765200000`), whereas JavaScript/Java millisecond timestamps are 13 digits (e.g. `1765200000000`).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "date-difference-calculator",
    slug: "date-difference-calculator",
    title: "Date Difference, Business Days & Date Add/Subtract",
    shortTitle: "Date Diff & Business Days",
    shortDescription:
      "Count days, weeks, months & working business days between dates — or add/subtract intervals from any date.",
    description:
      "All-in-one calendar duration workspace: find exact years/months/days and total calendar or working business days (excluding weekends & custom holidays) between two dates, or add/subtract days, weeks, months, or years.",
    category: "date-time-tools",
    engineGroup: "datetime",
    icon: "CalendarDays",
    keywords: [
      "date difference calculator",
      "days between dates calculator",
      "business days calculator",
      "working days calculator",
      "date add subtract calculator",
    ],
    synonyms: ["count weekdays between dates", "add 90 days to date", "project deadline date"],
    relatedTools: ["age-calculator", "countdown-calculator", "week-number-leap-year", "project-cost-calculator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Date Difference, Working Business Days & Date Add/Subtract Calculator",
    seoDescription:
      "Calculate exact days, weeks, months, and working business days between two dates (excluding weekends and holidays), or add/subtract days, weeks, and months cleanly.",
    introduction:
      "Calculate sprint lengths, notice periods, SLA business-day deadlines, or invoice due dates (`Net 30` / `Net 45`) cleanly with weekend and custom holiday exclusion.",
    howToUse: [
      "In Date Difference & Business Days, select Start Date and End Date (plus optional holiday dates to exclude).",
      "Review Total Days, Weeks, Calendar Breakdown, Business Days (Mon–Fri), and Weekend Days.",
      "Switch to Add / Subtract Date to jump forward or backward by days, business days, weeks, months, or years.",
    ],
    features: [
      "Exact calendar breakdown plus total days, weeks, and hours",
      "Working/Business Days counter with optional custom holiday date exclusion",
      "Add or Subtract calendar days, business days, weeks, months, or years",
    ],
    faq: [
      {
        question: "Does the business days calculator include the end date?",
        answer:
          "You can toggle 'Include end date' on or off depending on whether your SLA counts inclusive workdays (e.g. Monday to Friday = 5 working days).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "world-clock-timezone-converter",
    slug: "world-clock-timezone-converter",
    title: "World Clock, Time Zone Converter & Meeting Planner",
    shortTitle: "World Clock & Time Zones",
    shortDescription:
      "DST-aware global time zone converter, UTC ↔ Local converter, and interactive meeting overlap planner.",
    description:
      "Compare live clocks across major global tech hubs (IST, UTC, US Eastern/Pacific, London, Berlin, Dubai, Singapore, Tokyo, Sydney), convert any specific date/time with automatic Daylight Saving Time (DST) handling, and plan overlap hours visually.",
    category: "date-time-tools",
    engineGroup: "datetime",
    icon: "Globe",
    keywords: [
      "world clock",
      "time zone converter",
      "utc to local time converter",
      "local time to utc converter",
      "meeting time planner",
    ],
    synonyms: ["ist to est converter", "ist to pst time", "global team meeting overlap"],
    relatedTools: ["unix-timestamp-converter", "date-difference-calculator", "countdown-calculator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "World Clock, DST-Aware Time Zone Converter & Global Meeting Planner",
    seoDescription:
      "Convert times across IANA time zones (IST, UTC, EST/EDT, PST/PDT, GMT/BST, CET, SGT) with automatic Daylight Saving Time handling and a visual meeting overlap planner.",
    introduction:
      "Distributed engineering teams across India, Europe, and North America constantly get tripped up by Daylight Saving Time shifts (`EST` vs `EDT`, `GMT` vs `BST`) while India stays fixed at `UTC+05:30`. Powered by the browser's native IANA timezone engine (`Intl.DateTimeFormat`), DST transitions are always exact for the chosen date.",
    howToUse: [
      "Inspect live ticking clocks for global tech hubs or convert any date & time from a source IANA timezone to target zones.",
      "Use the Meeting Hour Slider (00:00–23:00) to immediately spot green business-hour overlap windows across selected cities.",
    ],
    features: [
      "True IANA timezone database via `Intl.DateTimeFormat` — automatically handles DST transitions for any date",
      "Explicit UTC offset readout and DST-aware abbreviation (e.g. `EDT` vs `EST`)",
      "Interactive 24-hour global meeting overlap planner highlighting standard working hours (09:00–18:00)",
    ],
    limitations: "Timezone accuracy relies on your operating system/browser's installed IANA tzdata (automatically kept current by modern browsers).",
    faq: [
      {
        question: "Why does the time difference between India (IST) and New York change twice a year?",
        answer:
          "India does not observe Daylight Saving Time (`UTC+05:30` year-round), while New York shifts between `EST (UTC-5)` in winter (10.5 hrs behind IST) and `EDT (UTC-4)` in summer (9.5 hrs behind IST).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "countdown-calculator",
    slug: "countdown-calculator",
    title: "Event Countdown Timer & Date Target",
    shortTitle: "Countdown Calculator",
    shortDescription:
      "Create a live ticking countdown in days, hours, minutes, and seconds to any launch or milestone.",
    description:
      "Track exact remaining time until a product launch, exam, deadline, or New Year with live second-by-second ticking cards and quick milestone presets.",
    category: "date-time-tools",
    engineGroup: "datetime",
    icon: "Timer",
    keywords: ["countdown calculator", "days until countdown", "launch countdown timer"],
    synonyms: ["how many days until", "event countdown online"],
    relatedTools: ["stopwatch-timer", "date-difference-calculator", "age-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Online Countdown Calculator — Live Days, Hours, Minutes & Seconds",
    seoDescription:
      "Set a live ticking countdown to any future date and time (product launches, exams, deadlines, or holidays) in days, hours, minutes, and seconds.",
    introduction:
      "Keep launch dates and project milestones front and center with a crisp dark countdown board that updates every second.",
    howToUse: [
      "Enter an optional event label and pick a target Date & Time (or click a preset like Next Month / New Year).",
      "Watch the live ticking countdown in Days, Hours, Minutes, and Seconds.",
    ],
    features: [
      "Live second-by-second countdown with total hours and minutes remaining",
      "Quick presets (Tomorrow, Next Week, End of Month, Next Year)",
      "Automatically detects elapsed past dates and displays time since event",
    ],
    faq: [
      {
        question: "Does the countdown stay accurate if I switch browser tabs?",
        answer:
          "Yes — it computes elapsed time against `Date.now()` on every tick rather than blindly decrementing a counter, preventing background tab drift.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "stopwatch-timer",
    slug: "stopwatch-timer",
    title: "Online Stopwatch & Countdown Timer",
    shortTitle: "Stopwatch & Timer",
    shortDescription:
      "High-precision millisecond stopwatch with lap splits + customizable Pomodoro/countdown timer with alert chime.",
    description:
      "Drift-free stopwatch with lap split recording and CSV export, paired with a focus/Pomodoro countdown timer featuring optional Web Audio completion chime.",
    category: "date-time-tools",
    engineGroup: "datetime",
    icon: "Timer",
    keywords: ["online stopwatch", "countdown timer", "pomodoro timer online", "lap stopwatch"],
    synonyms: ["25 minute focus timer", "stopwatch with laps"],
    relatedTools: ["countdown-calculator", "world-clock-timezone-converter", "date-difference-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Online Stopwatch with Laps & Focus Countdown Timer",
    seoDescription:
      "Accurate drift-free browser stopwatch with lap split times and CSV export, plus a customizable Pomodoro & countdown timer with gentle Web Audio chime.",
    introduction:
      "Time benchmarks, workouts, or deep-work coding sprints right inside a clean, distraction-free browser tab with keyboard shortcuts (`Space` to start/pause).",
    howToUse: [
      "Use the Stopwatch tab to Start, Pause, record Lap splits, and export laps to CSV.",
      "Switch to Timer for custom hours/minutes/seconds or 1-click Pomodoro (25m), Short Break (5m), and Deep Work (50m) presets.",
    ],
    features: [
      "Drift-free `performance.now()` / `Date.now()` timing",
      "Unlimited lap split recording showing both split duration and cumulative time",
      "Gentle Web Audio API chime on timer completion (no external audio files needed)",
    ],
    faq: [
      {
        question: "Will the timer sound play if my tab is muted?",
        answer: "Browser mute settings override Web Audio playback; keep the tab unmuted if you want the completion chime.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "week-number-leap-year",
    slug: "week-number-leap-year",
    title: "ISO Week Number, Leap Year Checker & Calendar Generator",
    shortTitle: "Week, Leap Year & Calendar",
    shortDescription:
      "Look up ISO-8601 week numbers, check leap years with rule explanations, and view/print monthly calendars.",
    description:
      "Find the exact ISO-8601 week number and day-of-year for any date, check whether any year is a leap year using the 4/100/400 Gregorian rule, and generate clean monthly calendars.",
    category: "date-time-tools",
    engineGroup: "datetime",
    icon: "Calendar",
    keywords: [
      "week number calculator",
      "leap year checker",
      "calendar generator",
      "iso week number",
    ],
    synonyms: ["what week of the year is it", "is 2028 a leap year", "monthly calendar"],
    relatedTools: ["date-difference-calculator", "age-calculator", "world-clock-timezone-converter"],
    published: true,
    processingMode: "browser",
    seoTitle: "ISO Week Number Calculator, Leap Year Checker & Calendar Generator",
    seoDescription:
      "Check ISO-8601 week numbers, day-of-year counts, leap years (with 4/100/400 rule breakdown), and generate clean monthly calendars for any year.",
    introduction:
      "Planning quarterly roadmaps (`2026-W49`), testing calendar edge cases (`2100` is NOT a leap year!), or inspecting month weekday layouts is fast and exact with ISO-8601 week arithmetic.",
    howToUse: [
      "Pick any date to see its ISO-8601 Week Number (`W01`–`W53`), Day of Year, Quarter, and remaining days.",
      "Enter any year to verify Leap Year status with full divisibility breakdown (`÷4`, `÷100`, `÷400`).",
      "Browse any month and year in the clean Calendar view with Monday or Sunday week start.",
    ],
    features: [
      "Strict ISO-8601 week numbering (Week 1 contains the year's first Thursday)",
      "Gregorian leap-year rule explanation showing upcoming and previous leap years",
      "Interactive month/year calendar highlighting today and ISO week numbers",
    ],
    formulaOrDetails:
      "A Gregorian year is a leap year if `(year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)`.",
    faq: [
      {
        question: "Why isn't the year 2100 a leap year?",
        answer:
          "Century years divisible by 100 are skipped unless they are also divisible by 400 (so 2000 was a leap year, while 1900 and 2100 are not).",
      },
    ],
    lastUpdated: UPDATED,
  },

  // =========================================================================
  // CONVERTERS (4)
  // =========================================================================
  {
    id: "unit-converter",
    slug: "unit-converter",
    title: "Universal Unit Converter (Length, Weight, Temp, Speed, Area & Volume)",
    shortTitle: "Unit Converter",
    shortDescription:
      "Convert metric and imperial Length, Weight, Temperature, Speed, Area, and Volume with live all-units table.",
    description:
      "High-precision bidirectional physical unit converter across 6 core measurement domains, showing both your exact target conversion and a simultaneous comparison grid of every unit in the category.",
    category: "converters",
    engineGroup: "converters",
    icon: "Ruler",
    keywords: [
      "length converter",
      "weight converter",
      "temperature converter",
      "speed converter",
      "area converter",
      "volume converter",
      "unit converter online",
    ],
    synonyms: ["cm to inches", "kg to lbs", "celsius to fahrenheit", "km to miles", "sqft to sqm"],
    relatedTools: ["data-storage-converter", "pressure-energy-fuel-converter", "css-generator", "bmi-calculator"],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Unit Converter Online — Length, Weight, Temperature, Speed, Area & Volume",
    seoDescription:
      "Convert Length, Weight/Mass, Temperature (°C/°F/K), Speed, Area, and Volume accurately across Metric and Imperial units with a live all-units comparison table.",
    introduction:
      "Switch smoothly between metric and imperial measurements without hunting across six separate pages. Enter a number once to see the exact conversion plus every equivalent unit in that measurement family simultaneously.",
    howToUse: [
      "Choose a category tab: Length, Weight, Temperature, Speed, Area, or Volume.",
      "Enter a numeric value, choose From and To units (or click Swap), and copy the exact result or scan the full conversion table below.",
    ],
    features: [
      "Covers 45+ Metric, Imperial, and scientific units across 6 domains",
      "Exact NIST/SI conversion constants (e.g. `1 inch = 25.4 mm` exact, `1 lb = 0.45359237 kg`)",
      "Simultaneous all-units comparison grid for rapid cross-checking",
    ],
    formulaOrDetails:
      "Temperature uses exact affine formulas: `°F = °C × 9/5 + 32` and `K = °C + 273.15`. All other domains convert via high-precision SI base units (meter, kilogram, m/s, m², liter).",
    faq: [
      {
        question: "Are US Gallons and UK Imperial Gallons different?",
        answer:
          "Yes — 1 US liquid gallon equals 3.785411784 liters, while 1 UK Imperial gallon equals 4.54609 liters. Both are included explicitly.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "data-storage-converter",
    slug: "data-storage-converter",
    title: "Data Storage Converter (Bytes, KB, MB, GB, TB & KiB/MiB/GiB)",
    shortTitle: "Data Storage Converter",
    shortDescription:
      "Convert digital storage across Bits, Bytes, Decimal SI (KB/MB/GB/TB) and Binary IEC (KiB/MiB/GiB/TiB).",
    description:
      "Essential developer storage & bandwidth converter explicitly separating Decimal SI units (base-1000, used by SSD/disk manufacturers) from Binary IEC units (base-1024, used by RAM & operating systems).",
    category: "converters",
    engineGroup: "converters",
    icon: "HardDrive",
    keywords: [
      "data storage converter",
      "bytes to kb converter",
      "mb to gb converter",
      "mib to mb converter",
      "bits to bytes",
    ],
    synonyms: ["convert bytes to megabytes", "gb to gib", "cloud storage unit converter"],
    relatedTools: ["number-system-converter", "unit-converter", "image-compressor"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Data Storage Converter — Bytes, KB, MB, GB, TB & Binary KiB/MiB/GiB",
    seoDescription:
      "Convert Bits, Bytes, KB, MB, GB, TB (SI base-1000) and KiB, MiB, GiB, TiB (IEC base-1024) simultaneously. Built for cloud, RAM, and disk sizing.",
    introduction:
      "Ever wondered why a 1 TB drive displays as ~931 GiB in your operating system? Disk makers use decimal SI (`1000³`), while memory and OS kernels often report binary IEC (`1024³`). Compare both standards side by side cleanly.",
    howToUse: [
      "Enter a quantity and choose its unit (Bits, Bytes, KB/MB/GB/TB, or KiB/MiB/GiB/TiB).",
      "Inspect exact equivalents across both Decimal (Base-1000) and Binary (Base-1024) grids simultaneously.",
    ],
    features: [
      "Side-by-side Decimal SI (`1000`) and Binary IEC (`1024`) readouts",
      "Includes Bits, Kilobits, Megabits, and Gigabits for network throughput conversions",
      "One-click copy for any converted value",
    ],
    formulaOrDetails:
      "`1 Byte = 8 bits`. Decimal: `1 MB = 1,000,000 Bytes`. Binary: `1 MiB = 1,048,576 Bytes (1024²)`. ",
    faq: [
      {
        question: "Why is a 100 Mbps internet plan roughly 12.5 MB/s?",
        answer:
          "Internet speeds are measured in Megabits per second (`Mbps`), whereas file downloads display Megabytes per second (`MB/s`). Dividing by 8 bits per byte gives `100 / 8 = 12.5 MB/s`.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "number-system-converter",
    slug: "number-system-converter",
    title: "Number System Converter (Binary, Octal, Decimal, Hex & Base 2–36)",
    shortTitle: "Number System Converter",
    shortDescription:
      "Convert arbitrarily large integers simultaneously across Binary, Octal, Decimal, Hexadecimal & custom bases.",
    description:
      "Powered by JavaScript `BigInt` for exact arbitrary-precision conversion across Base-2 (Binary), Base-8 (Octal), Base-10 (Decimal), Base-16 (Hexadecimal), and any custom radix from Base-2 to Base-36.",
    category: "converters",
    engineGroup: "converters",
    icon: "Cpu",
    keywords: [
      "number system converter",
      "binary to decimal converter",
      "decimal to binary converter",
      "decimal to hex converter",
      "hex to decimal converter",
      "octal converter",
    ],
    synonyms: ["base 16 to base 10", "64-bit hex to binary", "radix converter"],
    relatedTools: ["text-binary-hex-ascii", "data-storage-converter", "roman-numeral-converter", "color-picker-converter"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Number System Converter — Binary, Octal, Decimal & Hex (BigInt Precision)",
    seoDescription:
      "Convert Binary, Octal, Decimal, Hexadecimal, and custom Base 2–36 integers simultaneously with exact BigInt precision for 64-bit and 128-bit values.",
    introduction:
      "Standard JavaScript `parseInt` loses precision above 53 bits (`2^53 − 1`). This converter uses native `BigInt` arithmetic so 64-bit hashes, memory addresses, IPv6 chunks, and bitwise flags convert without rounding error.",
    howToUse: [
      "Select your input base (Binary, Octal, Decimal, Hex, or custom Base 2–36) and enter an integer.",
      "View Binary (with 4-bit nibble grouping), Octal, Decimal, Hexadecimal, and bit-width simultaneously.",
    ],
    features: [
      "Arbitrary-precision `BigInt` engine — handles 64-bit, 128-bit, and 256-bit integers cleanly",
      "Accepts common prefixes (`0x`, `0b`, `0o`) and ignores spacing/underscores",
      "Displays grouped 4-bit binary nibbles and exact bit length",
    ],
    limitations: "Designed for integer conversions (negative sign supported); fractional floating-point radices are not converted.",
    faq: [
      {
        question: "Why use Hexadecimal instead of Binary in software engineering?",
        answer:
          "Each Hexadecimal digit maps cleanly to exactly 4 binary bits (`1 nibble`), letting engineers represent a 64-bit value in 16 compact characters instead of 64 ones and zeros.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "pressure-energy-fuel-converter",
    slug: "pressure-energy-fuel-converter",
    title: "Pressure, Energy & Fuel Efficiency Converter",
    shortTitle: "Pressure, Energy & Fuel",
    shortDescription:
      "Convert Pressure (PSI/bar/Pa/atm), Energy (J/kcal/kWh/BTU), and Fuel Economy (km/L, MPG US/UK, L/100km).",
    description:
      "Engineering and everyday converter for tire/hydraulic pressure, electrical/thermal energy, and automotive fuel efficiency (including inverse L/100km ↔ km/L & MPG formulas).",
    category: "converters",
    engineGroup: "converters",
    icon: "Gauge",
    keywords: [
      "pressure converter",
      "energy converter",
      "fuel efficiency converter",
      "psi to bar",
      "mpg to km/l",
      "kwh to joules",
    ],
    synonyms: ["convert tire pressure psi to bar", "l/100km to mpg", "calories to joules"],
    relatedTools: ["unit-converter", "data-storage-converter", "percentage-calculator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Pressure, Energy & Fuel Efficiency Converter Online (PSI, kWh, km/L, MPG)",
    seoDescription:
      "Convert Pressure (Pa, kPa, bar, PSI, atm, mmHg), Energy (J, kJ, cal, kcal, Wh, kWh, BTU), and Fuel Efficiency (km/L, L/100km, MPG US & UK) accurately.",
    introduction:
      "Quickly convert vehicle mileage between Indian `km/L`, European `L/100km`, and US/UK `MPG`, compare tire pressure in `PSI` vs `bar`, or translate electrical `kWh` into Joules and BTUs.",
    howToUse: [
      "Pick Pressure, Energy, or Fuel Efficiency.",
      "Enter your value and source unit to inspect all equivalent units immediately.",
    ],
    features: [
      "Handles inverse fuel economy conversions (`L/100km = 100 / km/L`) accurately",
      "Distinguishes US MPG (`3.785 L/gal`) from UK Imperial MPG (`4.546 L/gal`)",
      "Exact thermodynamic Joules ↔ kWh ↔ kcal ↔ BTU factors",
    ],
    faq: [
      {
        question: "How do I convert L/100km to km/L?",
        answer: "Divide 100 by the L/100km value — for example, `5 L/100km` equals `100 / 5 = 20 km/L`.",
      },
    ],
    lastUpdated: UPDATED,
  },
];
