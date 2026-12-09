import type { ToolDefinition } from "@/features/tools/types";

const UPDATED = "2026-12-09";

export const DEVELOPER_AND_DATABASE_TOOLS: ToolDefinition[] = [
  // =========================================================================
  // DEVELOPER TOOLS (24)
  // =========================================================================
  {
    id: "json-formatter",
    slug: "json-formatter",
    title: "JSON Formatter, Validator & Minifier",
    shortTitle: "JSON Formatter",
    shortDescription:
      "Beautify, validate, sort keys, and minify JSON online with exact syntax diagnostics.",
    description:
      "Format unreadable JSON payloads into cleanly indented code, pinpoint syntax errors with line and column positions, sort object keys alphabetically, or minify for network transmission — 100% inside your browser.",
    category: "developer-tools",
    engineGroup: "developer-data",
    icon: "Braces",
    keywords: [
      "json formatter",
      "json validator",
      "json beautifier",
      "json minifier",
      "pretty print json",
      "format json online",
    ],
    synonyms: [
      "make json readable",
      "make json pretty",
      "fix broken json",
      "lint json",
      "compress json",
      "prettify api response",
    ],
    relatedTools: [
      "json-to-csv",
      "json-to-yaml",
      "json-to-typescript",
      "json-schema-generator",
      "diff-checker",
      "mongodb-query-builder",
    ],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "JSON Formatter & Validator Online — Beautify, Minify & Lint JSON Free",
    seoDescription:
      "Format, beautify, validate, sort keys, and minify JSON online for free. Inspect syntax errors with line and column feedback locally in your browser without uploading data.",
    introduction:
      "Raw API responses, database exports, and webhook logs frequently arrive as single-line minified JSON. This JSON Formatter & Validator parses your payload using the browser's native ECMAScript JSON parser, verifies RFC 8259 syntax compliance, and formats or compresses the document instantly without ever sending sensitive payloads across the network.",
    howToUse: [
      "Paste raw JSON into the input editor or click Load Sample to inspect an example payload.",
      "Choose your preferred indentation (2 spaces, 4 spaces, or Tabs) and toggle alphabetical key sorting if desired.",
      "Click Format / Beautify to pretty-print or Minify to strip whitespace for production transport.",
      "Review live node statistics (keys, depth, byte size) and copy or download the formatted `.json` file.",
    ],
    features: [
      "Strict RFC 8259 validation with line & column error pinpointing",
      "Configurable 2-space, 4-space, and tab indentation plus key sorting",
      "One-click minifier showing exact byte savings",
      "100% browser-side execution — safe for internal API payloads",
    ],
    examples: [
      {
        label: "Minified API payload to formatted JSON",
        input: '{"user":{"id":42,"name":"Salman"},"roles":["architect","founder"]}',
        output: '{\n  "user": {\n    "id": 42,\n    "name": "Salman"\n  },\n  "roles": [\n    "architect",\n    "founder"\n  ]\n}',
      },
    ],
    formulaOrDetails:
      "Valid JSON requires double-quoted property names, disallows trailing commas and comments, and encodes numbers without NaN or Infinity. Byte size is measured in UTF-8 using `TextEncoder`.",
    limitations:
      "Strict JSON does not allow JavaScript single quotes, trailing commas, or `//` comments. Very large files (>20 MB) may slow browser rendering depending on available RAM.",
    faq: [
      {
        question: "Is my JSON uploaded to a server when I format or validate it?",
        answer:
          "No. Parsing, validation, formatting, and downloading happen entirely inside your browser's JavaScript runtime. Your JSON never leaves your device.",
      },
      {
        question: "Why does valid JavaScript object syntax sometimes fail JSON validation?",
        answer:
          "JSON (RFC 8259) is stricter than JavaScript object literals: keys and strings must use double quotes, trailing commas are forbidden, and comments or `undefined` values are not allowed.",
      },
      {
        question: "When should I minify JSON instead of beautifying it?",
        answer:
          "Minify JSON when storing compact payloads in environment variables, HTTP headers, or bandwidth-sensitive caches where indentation whitespace adds unnecessary bytes.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "json-to-csv",
    slug: "json-to-csv",
    title: "JSON to CSV Converter",
    shortTitle: "JSON to CSV",
    shortDescription:
      "Convert JSON arrays and nested objects into clean CSV spreadsheets with live table preview.",
    description:
      "Transform arrays of JSON objects into RFC 4180 compliant CSV files. Automatically flattens nested objects using dot-notation headers, previews the spreadsheet table, and exports `.csv` with custom delimiters.",
    category: "developer-tools",
    engineGroup: "developer-data",
    icon: "FileSpreadsheet",
    keywords: [
      "json to csv",
      "convert json to csv",
      "json array to excel csv",
      "flatten json to csv",
    ],
    synonyms: ["export json as spreadsheet", "json table export", "api json to csv"],
    relatedTools: ["csv-to-json", "json-formatter", "csv-viewer", "json-to-yaml", "dummy-data-generator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "JSON to CSV Converter Online — Flatten Nested JSON & Export Spreadsheet",
    seoDescription:
      "Convert JSON arrays and nested objects into RFC 4180 CSV files directly in your browser. Choose delimiters, preview tabular data, and download clean CSV spreadsheets.",
    introduction:
      "Converting API responses or MongoDB exports into spreadsheets for reporting, finance, or client review is a daily engineering task. This converter flattens nested JSON objects into dot-separated column headers (e.g. `address.city`), properly escapes commas and quotes, and renders a live preview table before you download.",
    howToUse: [
      "Paste a JSON array of objects (or a single object) or upload a local `.json` file.",
      "Choose your column delimiter (comma, semicolon, or tab) and whether to flatten nested objects.",
      "Inspect the rendered preview table and generated CSV text.",
      "Copy the CSV directly or download it as a `.csv` file compatible with Excel and Google Sheets.",
    ],
    features: [
      "Recursive dot-notation flattening for nested objects",
      "RFC 4180 quote-safe escaping for cells containing commas, quotes, or newlines",
      "Supports comma (`,`), semicolon (`;`), and tab (`TSV`) delimiters",
      "Live tabular preview and local `.json` file upload",
    ],
    examples: [
      {
        label: "Nested object array to flat CSV",
        input: '[{"id":1,"name":"Saarthii","meta":{"region":"IN"}}]',
        output: "id,name,meta.region\n1,Saarthii,IN",
      },
    ],
    formulaOrDetails:
      "Nested plain objects are flattened using `parent.child` key paths. Arrays inside a cell are serialized as compact JSON strings so row alignment stays lossless.",
    limitations:
      "Heterogeneous deeply nested arrays of objects are serialized inside cells rather than exploded into multiple rows.",
    faq: [
      {
        question: "How are nested JSON objects handled in CSV?",
        answer:
          "Nested objects are flattened into dot-separated columns (for example, `user.email` and `user.role`). If you disable flattening, nested values are serialized as JSON strings.",
      },
      {
        question: "Will commas inside my JSON strings break the CSV columns?",
        answer:
          "No. Any cell containing the chosen delimiter, double quotes, or line breaks is wrapped in double quotes with internal quotes doubled per RFC 4180.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "csv-to-json",
    slug: "csv-to-json",
    title: "CSV to JSON Converter",
    shortTitle: "CSV to JSON",
    shortDescription:
      "Parse RFC 4180 CSV spreadsheets into clean, typed JSON arrays locally in your browser.",
    description:
      "Convert CSV or TSV data into structured JSON arrays of objects or 2D arrays. Handles quoted multiline fields, custom delimiters, and optional automatic number/boolean type detection.",
    category: "developer-tools",
    engineGroup: "developer-data",
    icon: "FileJson2",
    keywords: ["csv to json", "convert csv to json", "parse csv online", "tsv to json"],
    synonyms: ["spreadsheet to json", "excel csv to json array"],
    relatedTools: ["json-to-csv", "csv-viewer", "json-formatter", "sql-query-builder"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "CSV to JSON Converter Online — Quote-Safe RFC 4180 Parser",
    seoDescription:
      "Convert CSV and TSV files into cleanly formatted JSON arrays online. Supports quoted multiline cells, automatic type casting, header toggles, and local file upload.",
    introduction:
      "Naive string splitting on commas breaks the moment a CSV cell contains a comma, address, or quoted newline. This RFC 4180 state-machine CSV parser accurately extracts fields, supports automatic number and boolean typing, and outputs clean JSON directly in your browser.",
    howToUse: [
      "Paste CSV text or load a local `.csv` file from your computer.",
      "Select the delimiter (comma, semicolon, or tab) and toggle Header Row or Auto-Type Values.",
      "Review the formatted JSON output and copy or download the `.json` file.",
    ],
    features: [
      "RFC 4180 compliant state-machine parser supporting quoted commas and multiline cells",
      "Optional automatic type conversion for numbers, booleans, and `null`",
      "Header-row mode (array of objects) or headerless 2D array output",
      "Local `.csv` file import with zero server transmission",
    ],
    limitations:
      "Leading zeros in postal codes or phone numbers can be stripped if Auto-Type Numbers is enabled; disable auto-typing when preserving numeric strings.",
    faq: [
      {
        question: "How do I keep zip codes or IDs with leading zeros as strings?",
        answer:
          "Uncheck the 'Auto-type numbers & booleans' option so every parsed CSV field stays a string in the resulting JSON.",
      },
      {
        question: "Does this support tab-separated (TSV) or European semicolon CSV files?",
        answer: "Yes — switch the delimiter selector to Semicolon (`;`) or Tab (`\\t`).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "json-to-yaml",
    slug: "json-to-yaml",
    title: "JSON to YAML Converter",
    shortTitle: "JSON to YAML",
    shortDescription:
      "Convert JSON objects into clean YAML for Kubernetes, Docker Compose, and CI/CD configs.",
    description:
      "Transform JSON configuration files and API schemas into human-readable YAML 1.2 output with customizable indentation and key sorting.",
    category: "developer-tools",
    engineGroup: "developer-data",
    icon: "FileCode2",
    keywords: ["json to yaml", "convert json to yaml", "json to yml", "kubernetes yaml converter"],
    synonyms: ["json to docker compose yaml", "json to k8s manifest"],
    relatedTools: ["yaml-to-json", "json-formatter", "json-to-xml", "json-schema-generator"],
    published: true,
    processingMode: "browser",
    seoTitle: "JSON to YAML Converter Online — Clean YAML 1.2 for Docker & Kubernetes",
    seoDescription:
      "Convert JSON to valid YAML 1.2 online for Docker Compose, Kubernetes manifests, GitHub Actions, and OpenAPI specs. Runs locally in your browser.",
    introduction:
      "Modern infrastructure tools — Kubernetes, Docker Compose, GitHub Actions, and OpenAPI — rely heavily on YAML for readability. Convert any JSON object or array into clean, properly quoted YAML 1.2 instantly.",
    howToUse: [
      "Paste valid JSON in the left editor or load the Kubernetes/Docker sample.",
      "Choose 2-space or 4-space YAML indentation and optional key sorting.",
      "Copy or download the resulting `.yaml` file.",
    ],
    features: [
      "Spec-compliant YAML 1.2 serialization via `js-yaml`",
      "Safe automatic quoting of strings that look like booleans (`yes`, `no`) or versions",
      "Configurable indentation width and alphabetical key sorting",
    ],
    limitations: "JSON does not carry comments, so generated YAML output contains data nodes only.",
    faq: [
      {
        question: "Why are strings like 'yes' or '1.0' quoted in YAML output?",
        answer:
          "In older YAML 1.1 parsers, unquoted values like `yes`, `no`, or `on` can be interpreted as booleans. Quoting them preserves exact string fidelity.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "yaml-to-json",
    slug: "yaml-to-json",
    title: "YAML to JSON Converter & YAML Formatter",
    shortTitle: "YAML to JSON",
    shortDescription:
      "Validate YAML syntax, format YAML cleanly, or convert YAML manifests into strict JSON.",
    description:
      "Parse and validate YAML 1.2 documents, detect indentation errors with exact line numbers, re-format messy YAML, or convert directly into formatted/minified JSON.",
    category: "developer-tools",
    engineGroup: "developer-data",
    icon: "FileCode2",
    keywords: [
      "yaml to json",
      "yaml formatter",
      "yaml validator",
      "yml to json converter",
      "validate yaml online",
    ],
    synonyms: ["check yaml indentation", "lint docker compose yaml", "format yml"],
    relatedTools: ["json-to-yaml", "json-formatter", "json-schema-generator", "xml-formatter"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "YAML to JSON Converter & YAML Formatter — Validate YAML Indentation Free",
    seoDescription:
      "Validate YAML syntax, catch indentation errors with line numbers, format YAML cleanly, and convert YAML to formatted or minified JSON locally in your browser.",
    introduction:
      "A single stray tab or misaligned space can break an entire CI/CD workflow or Kubernetes deployment. Paste your YAML here to validate indentation immediately, re-format it consistently, or convert it to strict JSON for programmatic consumption.",
    howToUse: [
      "Paste YAML into the input panel or click Load Sample.",
      "Switch between Convert to JSON (pretty/minified) or Format YAML mode.",
      "Inspect any syntax error pinpointed with line/column coordinates, then copy or download.",
    ],
    features: [
      "Detailed line and column diagnostics for YAML indentation mistakes",
      "Dual mode: YAML → JSON conversion AND clean YAML re-formatting",
      "Supports multi-level nested mappings, arrays, and multiline block scalars",
    ],
    limitations: "YAML comments are not preserved during JSON conversion or YAML re-serialization.",
    faq: [
      {
        question: "Why does YAML reject tab characters for indentation?",
        answer:
          "The YAML specification forbids tab characters for structural indentation because different editors render tab widths differently. Always use spaces (typically 2 spaces).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "json-to-xml",
    slug: "json-to-xml",
    title: "JSON to XML Converter",
    shortTitle: "JSON to XML",
    shortDescription:
      "Convert JSON payloads into well-formed, properly escaped XML documents with custom root tags.",
    description:
      "Transform JSON objects and arrays into indented XML with customizable root element names, XML declaration header toggle, and safe entity escaping.",
    category: "developer-tools",
    engineGroup: "developer-data",
    icon: "Code2",
    keywords: ["json to xml", "convert json to xml", "json to xml online"],
    synonyms: ["export json as xml", "api json to soap xml"],
    relatedTools: ["xml-formatter", "json-formatter", "json-to-yaml", "json-to-csv"],
    published: true,
    processingMode: "browser",
    seoTitle: "JSON to XML Converter Online — Clean Indented XML Generator",
    seoDescription:
      "Convert JSON data into well-formed, entity-escaped XML documents online with custom root tags and readable indentation. Runs 100% locally in your browser.",
    introduction:
      "Legacy enterprise APIs, SOAP integrations, invoicing feeds, and sitemaps often require well-formed XML while modern services produce JSON. This converter recursively maps JSON objects and arrays into valid XML tags with proper entity escaping.",
    howToUse: [
      "Paste valid JSON into the input editor.",
      "Set a custom root element tag (default: `root`) and toggle the `<?xml ...?>` declaration.",
      "Copy or download the generated `.xml` output.",
    ],
    features: [
      "Safe XML entity escaping (`&`, `<`, `>`, `\"`, `'`) and tag-name sanitization",
      "Configurable root element and pretty indentation",
      "Handles arrays, nested objects, numbers, booleans, and null nodes cleanly",
    ],
    limitations:
      "JSON keys starting with numbers or containing spaces are sanitized into valid XML element names.",
    faq: [
      {
        question: "How are JSON arrays represented in XML?",
        answer:
          "Each array element is emitted as a repeated child element (using the parent property name or `<item>` for root arrays) so the resulting XML remains valid and easy to parse.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "xml-formatter",
    slug: "xml-formatter",
    title: "XML Formatter, Validator & XML to JSON",
    shortTitle: "XML Formatter",
    shortDescription:
      "Validate XML syntax, beautify or minify XML documents, and convert XML to JSON.",
    description:
      "Check XML well-formedness using the browser's native XML DOMParser, format unreadable XML with clean indentation, minify tags, or convert XML trees directly into JSON.",
    category: "developer-tools",
    engineGroup: "developer-data",
    icon: "FileCode2",
    keywords: [
      "xml formatter",
      "xml validator",
      "xml beautifier",
      "xml to json",
      "format xml online",
    ],
    synonyms: ["pretty print xml", "check broken xml", "parse xml to json"],
    relatedTools: ["json-to-xml", "json-formatter", "code-formatter", "sitemap-xml-generator"],
    published: true,
    processingMode: "browser",
    seoTitle: "XML Formatter, Validator & XML to JSON Converter Online",
    seoDescription:
      "Validate, beautify, minify, and convert XML to JSON directly in your browser. Spot mismatched tags immediately with native XML DOM validation.",
    introduction:
      "Inspecting SOAP envelopes, RSS feeds, Android layouts, or XML sitemaps is painful when tags are collapsed onto one line. Validate tag closure with the browser's XML parser, pretty-print or minify the document, or convert the XML tree into JSON.",
    howToUse: [
      "Paste raw XML into the editor or click Load Sample.",
      "Select Format XML, Minify XML, or Convert to JSON.",
      "Review any parser diagnostics if tags are mismatched, then copy or download.",
    ],
    features: [
      "Native browser `DOMParser` XML validation catching unclosed or mismatched tags",
      "Clean hierarchical indentation preserving attributes and CDATA/text nodes",
      "One-click XML → JSON conversion with attribute preservation (`@attributes`)",
    ],
    limitations: "Does not fetch external DTDs or remote XSD schemas (for security and speed).",
    faq: [
      {
        question: "How are XML attributes represented when converting XML to JSON?",
        answer:
          "Attributes on an XML element are preserved under an `@attributes` object alongside child nodes and `#text` content so no metadata is lost.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "base64-encoder-decoder",
    slug: "base64-encoder-decoder",
    title: "Base64 Encoder & Decoder",
    shortTitle: "Base64 Encoder",
    shortDescription:
      "Encode text or files to Base64 and decode UTF-8 or URL-safe Base64 strings instantly.",
    description:
      "Convert UTF-8 strings (including Unicode & emojis) or local files into standard or URL-safe Base64, and decode Base64 strings cleanly without corrupting multi-byte characters.",
    category: "developer-tools",
    engineGroup: "developer-encoding",
    icon: "Binary",
    keywords: [
      "base64 encoder",
      "base64 decoder",
      "base64 encode decode online",
      "base64url decoder",
    ],
    synonyms: ["encode string to base64", "decode base64 text", "utf8 base64"],
    relatedTools: [
      "url-encoder-decoder",
      "jwt-decoder",
      "image-base64-converter",
      "hash-generator",
    ],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Base64 Encoder & Decoder Online — UTF-8 & URL-Safe Base64",
    seoDescription:
      "Encode and decode Base64 and Base64URL strings safely with full UTF-8 Unicode support directly in your browser. Zero server uploads.",
    introduction:
      "Standard `btoa()` and `atob()` throw errors on non-Latin characters like Hindi, emojis, or accented symbols. This encoder/decoder converts text through UTF-8 `TextEncoder` byte streams and supports both RFC 4648 standard Base64 and URL-safe Base64URL (`-` and `_`).",
    howToUse: [
      "Switch between Encode and Decode modes (or click Swap Input/Output).",
      "Toggle URL-Safe Base64URL if generating values for JWTs or query parameters.",
      "Type or paste text — output updates live with byte counts and copy/download controls.",
    ],
    features: [
      "Full UTF-8 multi-byte support (emojis, Devanagari, CJK, accented characters)",
      "RFC 4648 Standard Base64 and URL-safe Base64URL modes",
      "Automatic padding restoration when decoding unpadded Base64URL strings",
    ],
    formulaOrDetails:
      "Base64 encodes every 3 bytes (24 bits) into 4 printable ASCII characters (6 bits each), expanding payload size by roughly 33%.",
    limitations:
      "Base64 is an encoding scheme for transport, NOT encryption. Never rely on Base64 to hide secrets.",
    faq: [
      {
        question: "Is Base64 a form of encryption?",
        answer:
          "No. Base64 is completely reversible encoding without a key — anyone can decode a Base64 string instantly. Never use it to secure passwords or sensitive secrets.",
      },
      {
        question: "What is the difference between Base64 and Base64URL?",
        answer:
          "Base64URL replaces `+` with `-`, `/` with `_`, and typically omits trailing `=` padding so the encoded string can appear safely inside URLs and JWT segments.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "url-encoder-decoder",
    slug: "url-encoder-decoder",
    title: "URL Encoder, Decoder & Query String Parser",
    shortTitle: "URL Encoder & Parser",
    shortDescription:
      "Percent-encode or decode URLs and inspect/edit query string parameters visually.",
    description:
      "Encode or decode URL components (`encodeURIComponent` / `encodeURI`) and break down any URL into protocol, hostname, port, pathname, hash, and interactive query parameter key-value pairs.",
    category: "developer-tools",
    engineGroup: "developer-encoding",
    icon: "Link2",
    keywords: [
      "url encoder",
      "url decoder",
      "url parser",
      "query string parser",
      "percent encoding",
    ],
    synonyms: ["decode %20 url", "extract query parameters", "inspect url params"],
    relatedTools: ["utm-link-builder", "base64-encoder-decoder", "slug-generator", "http-header-status-checker"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "URL Encoder, Decoder & Query String Parser Online",
    seoDescription:
      "Encode and decode URL percent-encoding (`encodeURIComponent` vs `encodeURI`) and parse full URLs into editable query string parameters locally in your browser.",
    introduction:
      "Debugging OAuth callback URLs, webhook query parameters, or double-encoded `%2520` strings is fast when you can both encode/decode components and inspect every query parameter in a clean table.",
    howToUse: [
      "Use the Encode / Decode tab to percent-encode or decode query values or full URIs.",
      "Switch to URL & Query Parser to dissect any `https://...` URL into host, path, fragment, and key-value parameters.",
      "Edit or add query parameters visually and copy the rebuilt URL.",
    ],
    features: [
      "Supports both `encodeURIComponent` (parameter values) and `encodeURI` (full URLs)",
      "Full URL anatomy breakdown (protocol, origin, hostname, port, pathname, hash)",
      "Interactive query-string table supporting repeated keys and live URL reconstruction",
    ],
    limitations: "Malformed percent sequences (such as `%ZZ`) trigger a clear decoding warning rather than silent corruption.",
    faq: [
      {
        question: "When should I use encodeURIComponent instead of encodeURI?",
        answer:
          "Use `encodeURIComponent` when encoding a single query parameter value (it escapes `&`, `=`, `?`, `/`). Use `encodeURI` only when encoding an entire URL while keeping its structural delimiters intact.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "jwt-decoder",
    slug: "jwt-decoder",
    title: "JWT Decoder & Claims Inspector",
    shortTitle: "JWT Decoder",
    shortDescription:
      "Decode JWT headers, payloads, and expiration timestamps 100% locally in your browser.",
    description:
      "Inspect JSON Web Tokens (`header.payload.signature`) client-side with readable JSON, human-friendly `iat`/`exp`/`nbf` timestamps, live expiration status, and standard RFC 7519 claim annotations.",
    category: "developer-tools",
    engineGroup: "developer-encoding",
    icon: "KeyRound",
    keywords: [
      "jwt decoder",
      "decode jwt token",
      "jwt inspector",
      "jwt expiration checker",
      "json web token decoder",
    ],
    synonyms: ["read bearer token", "inspect auth token", "check jwt exp"],
    relatedTools: ["base64-encoder-decoder", "unix-timestamp-converter", "json-formatter", "hash-generator"],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "JWT Decoder Online — Inspect Header, Payload & Expiration Locally",
    seoDescription:
      "Decode JSON Web Tokens (JWT) directly in your browser without sending tokens to any server. View header, payload claims, and human-readable expiration times.",
    introduction:
      "JSON Web Tokens are Base64URL-encoded segments separated by dots. This inspector decodes the Header and Payload entirely inside your browser so you can debug OAuth, Auth0, Supabase, or custom bearer tokens safely without leaking session credentials to external servers.",
    howToUse: [
      "Paste a JWT (`eyJhbGci...`) into the token box or click Load Sample Token.",
      "Review the color-coded Header (algorithm & type), Payload claims, and Signature segment.",
      "Check automatic human-readable conversions for `iat` (Issued At), `nbf` (Not Before), and `exp` (Expiration).",
    ],
    features: [
      "100% browser-local decoding — zero network requests, zero logging",
      "Automatic `exp`, `iat`, and `nbf` conversion to UTC, local time, and live expiry status",
      "Standard RFC 7519 claim tooltips (`iss`, `sub`, `aud`, `jti`, `exp`)",
      "Clear security reminder distinguishing decoding from cryptographic signature verification",
    ],
    formulaOrDetails:
      "A JWT consists of `Base64URL(Header).Base64URL(Payload).Signature`. Standard timestamps (`iat`, `nbf`, `exp`) are Unix NumericDates measured in seconds since 1970-01-01 UTC.",
    limitations:
      "CRITICAL SECURITY NOTE: Decoding a JWT does NOT verify its cryptographic signature, issuer, or authenticity. Anyone can forge an unsigned payload. Always verify JWT signatures on your backend server using your secret key or JWKS public keys.",
    faq: [
      {
        question: "Does decoding a JWT verify that the token is genuine?",
        answer:
          "No. Decoding simply Base64URL-decodes the public header and payload segments. Signature verification must always be performed server-side against your signing secret or JWKS public key.",
      },
      {
        question: "Is it safe to paste my JWT here?",
        answer:
          "Decoding executes purely in local browser JavaScript with no backend transmission. Even so, as general security hygiene, prefer staging or short-lived tokens when debugging.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "uuid-ulid-generator",
    slug: "uuid-ulid-generator",
    title: "UUID v4 / v7 & ULID Generator + Validator",
    shortTitle: "UUID & ULID Generator",
    shortDescription:
      "Generate cryptographically random UUID v4, time-sorted UUID v7, and ULIDs — or validate & decode IDs.",
    description:
      "Bulk-generate standards-compliant UUID v4, RFC 9562 time-ordered UUID v7, and lexicographically sortable ULIDs using Web Crypto randomness, plus validate any UUID/ULID and extract embedded timestamps.",
    category: "developer-tools",
    engineGroup: "developer-encoding",
    icon: "Fingerprint",
    keywords: [
      "uuid generator",
      "ulid generator",
      "uuid v7 generator",
      "uuid validator",
      "guid generator",
    ],
    synonyms: ["generate unique id", "random guid", "sortable id generator", "check valid uuid"],
    relatedTools: ["mongodb-objectid-inspector", "password-generator", "hash-generator", "dummy-data-generator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "UUID v4, UUID v7 & ULID Generator + Validator Online",
    seoDescription:
      "Generate bulk cryptographically secure UUID v4, time-sortable RFC 9562 UUID v7, and ULIDs using Web Crypto API. Includes instant UUID/ULID validator and timestamp decoder.",
    introduction:
      "Modern distributed databases often prefer time-sortable IDs like RFC 9562 UUID v7 or ULIDs over random UUID v4 to reduce B-tree index fragmentation. Generate 1 to 100 IDs at once using `crypto.getRandomValues()` or paste any existing UUID/ULID to validate its version and decode its creation time.",
    howToUse: [
      "Select UUID v4 (random), UUID v7 (Unix ms time-ordered), or ULID (Crockford Base32).",
      "Choose count (1–100) and formatting options (uppercase, strip hyphens), then click Generate.",
      "Switch to the Validate & Inspect tab to verify any UUID/ULID and decode timestamps from v7 or ULID.",
    ],
    features: [
      "Cryptographically secure browser randomness (`window.crypto.getRandomValues`)",
      "Supports UUID v4, RFC 9562 UUID v7, and Crockford Base32 ULIDs",
      "Bulk generation (up to 100 IDs) with one-click copy all or download",
      "Validator that detects UUID version/variant and decodes embedded timestamps",
    ],
    formulaOrDetails:
      "UUID v7 packs a 48-bit big-endian Unix millisecond timestamp into the first 6 bytes, followed by version bits (`0111`) and 74 random bits. ULID encodes a 48-bit ms timestamp + 80 random bits in 26 Crockford Base32 characters.",
    limitations: "Generated in-browser; monotonic multi-node sequencing requires server coordination at ultra-high throughput.",
    faq: [
      {
        question: "Should I use UUID v4, UUID v7, or ULID for database primary keys?",
        answer:
          "UUID v7 and ULID are time-ordered, which improves PostgreSQL/MySQL B-tree index locality compared to completely random UUID v4 while keeping global uniqueness.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "password-generator",
    slug: "password-generator",
    title: "Secure Password & Random String Generator",
    shortTitle: "Password Generator",
    shortDescription:
      "Generate cryptographically secure passwords and random tokens with live entropy analysis.",
    description:
      "Create unbiased, high-entropy passwords, API secrets, and random strings using `window.crypto.getRandomValues()` with rejection sampling, customizable character sets, and real Shannon entropy feedback.",
    category: "developer-tools",
    engineGroup: "developer-encoding",
    icon: "ShieldCheck",
    keywords: [
      "password generator",
      "random string generator",
      "strong password generator",
      "api secret generator",
      "password strength checker",
    ],
    synonyms: ["generate secure password", "random token generator", "hex secret key"],
    relatedTools: ["uuid-ulid-generator", "hash-generator", "base64-encoder-decoder"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Secure Password & Random String Generator — Web Crypto Entropy Meter",
    seoDescription:
      "Generate unbiased cryptographically strong passwords, hex API keys, and random strings using Web Crypto API directly in your browser. Nothing is stored or transmitted.",
    introduction:
      "Unlike weak `Math.random()` generators, this utility draws bytes strictly from your operating system's CSPRNG via `crypto.getRandomValues()` with modulo-bias rejection sampling, giving you true cryptographic entropy for passwords, session secrets, and API keys.",
    howToUse: [
      "Adjust password length (8–128 characters) and select character sets (uppercase, lowercase, numbers, symbols).",
      "Optionally exclude visually ambiguous characters (`0, O, l, 1, I`) or generate a batch of up to 20 strings.",
      "Review the exact calculated entropy in bits and copy directly to your password manager.",
    ],
    features: [
      "Unbiased Web Crypto CSPRNG with rejection sampling",
      "Includes Hex Secret (`openssl rand -hex` equivalent) and Alphanumeric Token presets",
      "Live entropy calculation (`length × log2(poolSize)`) and crack-resistance tier",
      "Zero storage, zero network calls, zero analytics logging of generated values",
    ],
    formulaOrDetails:
      "Entropy in bits equals `L × log₂(N)`, where `L` is password length and `N` is the active character pool size. Passwords above 80 bits provide strong protection against offline brute-force attacks.",
    limitations:
      "Always store generated passwords in a trusted password manager; closing or refreshing the page permanently discards generated values.",
    faq: [
      {
        question: "Does this password generator save or transmit generated passwords?",
        answer:
          "Never. Generation happens exclusively in local browser memory via the Web Crypto API, and nothing is sent to any server or analytics endpoint.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "hash-generator",
    slug: "hash-generator",
    title: "Hash Generator (SHA-256, SHA-512, SHA-1 & MD5)",
    shortTitle: "Hash Generator",
    shortDescription:
      "Compute SHA-256, SHA-512, SHA-384, SHA-1, and MD5 digests simultaneously — plus hash comparison.",
    description:
      "Generate cryptographic digests for text or uploaded files locally using the Web Crypto API (`crypto.subtle.digest`) and pure-TypeScript MD5, with uppercase toggle and instant checksum verification.",
    category: "developer-tools",
    engineGroup: "developer-encoding",
    icon: "Hash",
    keywords: [
      "hash generator",
      "sha256 generator",
      "md5 hash generator",
      "sha512 hash online",
      "checksum verifier",
    ],
    synonyms: ["create sha-256 checksum", "md5 string hash", "compare file hash"],
    relatedTools: ["password-generator", "base64-encoder-decoder", "jwt-decoder", "uuid-ulid-generator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Hash Generator Online — SHA-256, SHA-512, SHA-1 & MD5 Checksum Tool",
    seoDescription:
      "Generate SHA-256, SHA-384, SHA-512, SHA-1, and MD5 hashes for text or local files directly in your browser using Web Crypto API. Includes checksum comparison.",
    introduction:
      "Verify download integrity, build webhook signatures, or check cache keys by computing all major cryptographic hash digests side by side. SHA algorithms run on hardware-accelerated browser `SubtleCrypto`, and MD5 runs via a pure local RFC 1321 implementation.",
    howToUse: [
      "Enter or paste any text (or drop a local file to hash its raw binary bytes).",
      "View live SHA-256, SHA-512, SHA-384, SHA-1, and MD5 digests simultaneously.",
      "Paste an expected hash in the Verify Checksum box to check for an exact match.",
    ],
    features: [
      "Simultaneous SHA-256, SHA-384, SHA-512, SHA-1 (Web Crypto) + MD5 output",
      "Supports hashing both UTF-8 text and local files (up to 50 MB in browser)",
      "Built-in expected-hash matcher with clear match/mismatch status",
    ],
    limitations:
      "MD5 and SHA-1 are cryptographically broken against collisions — use them only for legacy checksums, never for passwords or digital signatures. For passwords, always use salted Argon2, scrypt, or bcrypt.",
    faq: [
      {
        question: "Can a SHA-256 or MD5 hash be decrypted back into the original text?",
        answer:
          "No. Cryptographic hash functions are one-way mathematical digests, not encryption. You can only verify input by hashing it again and comparing digests.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "cron-expression-generator",
    slug: "cron-expression-generator",
    title: "Cron Expression Generator & Schedule Parser",
    shortTitle: "Cron Generator",
    shortDescription:
      "Build and parse 5-field Unix cron schedules with human-readable English and next 10 run dates.",
    description:
      "Interactively compose or decode standard 5-field cron expressions (`min hour dom month dow`), translate them into clear English, and preview the exact next 10 scheduled execution timestamps.",
    category: "developer-tools",
    engineGroup: "developer-code",
    icon: "Clock",
    keywords: [
      "cron expression generator",
      "cron parser",
      "crontab guru alternative",
      "cron schedule tester",
    ],
    synonyms: ["explain cron job", "every 5 minutes cron", "next cron execution times"],
    relatedTools: ["unix-timestamp-converter", "world-clock-timezone-converter", "regex-tester"],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Cron Expression Generator & Parser — Human-Readable & Next 10 Runs",
    seoDescription:
      "Generate and parse 5-field Unix/Linux cron expressions with plain-English explanations, common presets, and an exact preview of the next 10 run times.",
    introduction:
      "A misconfigured cron expression can accidentally run a billing script every minute instead of once a day. Build or paste any 5-field cron expression to read its plain-English meaning and verify its next 10 exact trigger dates before deploying to Linux crontab, GitHub Actions, Vercel Cron, or Kubernetes CronJobs.",
    howToUse: [
      "Type a 5-field cron expression (e.g. `*/15 9-18 * * 1-5`) or pick a common preset.",
      "Use the interactive field editors to adjust Minute, Hour, Day of Month, Month, and Day of Week.",
      "Verify the plain-English summary and the next 10 computed run times in your local timezone.",
    ],
    features: [
      "Full 5-field cron parser supporting `*`, `,`, `-`, and `/step` syntax",
      "Computes and displays the exact next 10 future trigger timestamps",
      "Quick presets for common backup, cleanup, hourly, daily, and weekday schedules",
    ],
    formulaOrDetails:
      "Standard 5-field Unix cron syntax: `minute (0-59) hour (0-23) day-of-month (1-31) month (1-12) day-of-week (0-6, Sun=0)`.",
    limitations:
      "Supports standard 5-field Unix/Kubernetes/GitHub Actions cron. 6-field Quartz/Spring expressions with seconds or `L`/`W`/`#` modifiers are not evaluated.",
    faq: [
      {
        question: "What does `0 0 * * 0` mean in cron?",
        answer: "It runs at 00:00 (midnight) every Sunday (`0` represents Sunday in standard Unix cron).",
      },
      {
        question: "Which timezone do cron jobs execute in on servers?",
        answer:
          "Most cloud schedulers (GitHub Actions, Kubernetes, AWS EventBridge, Vercel) evaluate cron expressions in UTC unless a timezone is explicitly configured.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "regex-tester",
    slug: "regex-tester",
    title: "Regex Tester, Match Highlighter & Cheat Sheet",
    shortTitle: "Regex Tester",
    shortDescription:
      "Test JavaScript regular expressions live with highlighted matches, capture groups, replace mode & cheat sheet.",
    description:
      "Debug regular expressions interactively with live inline match highlighting, numbered & named capture group inspection, string replacement preview, ReDoS safety timeout, and a clickable quick-reference cheat sheet.",
    category: "developer-tools",
    engineGroup: "developer-code",
    icon: "Regex",
    keywords: [
      "regex tester",
      "regular expression tester",
      "regex cheat sheet",
      "javascript regex debugger",
    ],
    synonyms: ["test regexp online", "regex match groups", "regex replace preview"],
    relatedTools: ["find-and-replace", "email-url-extractor", "cron-expression-generator", "diff-checker"],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Regex Tester & Cheat Sheet Online — Live Match Highlighting & Groups",
    seoDescription:
      "Test JavaScript regular expressions online with live match highlighting, capture groups, replacement preview, ReDoS protection, and an interactive regex cheat sheet.",
    introduction:
      "Writing regular expressions blind leads to subtle edge-case bugs. Test patterns against multi-line sample text with instant match highlighting, inspect every numbered and named capture group, preview `.replace()` output, and reference common tokens without leaving the editor.",
    howToUse: [
      "Enter a regex pattern (without outer slashes) and toggle flags (`g`, `i`, `m`, `s`, `u`).",
      "Paste or type test strings — matches highlight immediately with total match counts.",
      "Inspect capture groups below or enter a replacement template (e.g. `$1-$2`) to preview substitutions.",
    ],
    features: [
      "Live inline match highlighting with alternating match contrast",
      "Detailed table of match indices, substrings, and numbered/named capture groups",
      "Interactive Replace mode plus clickable Regex Cheat Sheet & common presets (Email, URL, IPv4, ISO Date)",
      "Built-in execution cap guarding against catastrophic backtracking (ReDoS) hangs",
    ],
    limitations:
      "Uses the browser's ECMAScript (`RegExp`) engine. PCRE-only features like atomic groups or possessive quantifiers are not supported in JavaScript RegExp.",
    faq: [
      {
        question: "Why did my regex only highlight the first match?",
        answer:
          "Enable the `g` (global) flag so the engine finds every match across the test string rather than stopping after the first hit.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "code-formatter",
    slug: "code-formatter",
    title: "HTML, CSS & JavaScript Formatter & Minifier",
    shortTitle: "HTML / CSS / JS Formatter",
    shortDescription:
      "Beautify or minify HTML markup, CSS stylesheets, and JavaScript snippets directly in your browser.",
    description:
      "Cleanly indent minified HTML, CSS, or JavaScript code for debugging, or strip comments and whitespace to inspect minified payload sizes — zero external servers.",
    category: "developer-tools",
    engineGroup: "developer-code",
    icon: "Code2",
    keywords: [
      "html formatter",
      "css formatter",
      "css minifier",
      "javascript formatter",
      "javascript minifier",
    ],
    synonyms: ["beautify html", "prettify css", "minify js online", "unminify code"],
    relatedTools: ["json-formatter", "xml-formatter", "sql-formatter", "html-entity-encoder-decoder", "css-generator"],
    published: true,
    processingMode: "browser",
    seoTitle: "HTML, CSS & JavaScript Formatter & Minifier Online — Free Code Beautifier",
    seoDescription:
      "Beautify and minify HTML, CSS, and JavaScript code directly in your browser. Inspect byte savings, adjust indentation, and copy clean formatted snippets.",
    introduction:
      "Quickly unminify pasted CSS rules, inspect raw HTML emails, or compress standalone snippets without setting up Prettier or a build pipeline. Select HTML, CSS, or JavaScript, pick Beautify or Minify, and see exact byte-size differences immediately.",
    howToUse: [
      "Select HTML, CSS, or JavaScript at the top of the editor.",
      "Paste code or load a sample snippet.",
      "Click Format / Beautify to indent cleanly or Minify to strip comments and redundant whitespace.",
    ],
    features: [
      "Supports HTML tag-tree formatting, CSS brace/property indentation, and JS block formatting",
      "Safe whitespace & comment minifier preserving quoted string literals",
      "Displays original vs. output size and percentage reduction",
    ],
    limitations:
      "JavaScript minification removes comments and redundant whitespace without variable mangling or AST dead-code elimination — for production app bundles, use a dedicated bundler like Turbopack, Terser, or esbuild.",
    faq: [
      {
        question: "Does the JavaScript minifier rename variables?",
        answer:
          "No. It strips comments and collapses non-essential whitespace while keeping identifier names intact, making it safe for quick inline snippets.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "html-entity-encoder-decoder",
    slug: "html-entity-encoder-decoder",
    title: "HTML Entity Encoder & Decoder",
    shortTitle: "HTML Entities",
    shortDescription:
      "Escape HTML tags into safe entities (`&lt;`, `&gt;`, `&amp;`) or decode HTML entities back to text.",
    description:
      "Convert raw HTML snippets into XSS-safe escaped entities for documentation and code blocks, or decode named and numeric (`&#x27;`, `&#169;`) HTML entities back into readable Unicode characters.",
    category: "developer-tools",
    engineGroup: "developer-code",
    icon: "Code",
    keywords: [
      "html entity encoder",
      "html entity decoder",
      "escape html online",
      "unescape html entities",
    ],
    synonyms: ["convert < to &lt;", "html escape string", "decode &amp;"],
    relatedTools: ["url-encoder-decoder", "code-formatter", "markdown-editor", "base64-encoder-decoder"],
    published: true,
    processingMode: "browser",
    seoTitle: "HTML Entity Encoder & Decoder Online — Escape & Unescape HTML Safely",
    seoDescription:
      "Encode HTML special characters into named or numeric entities and decode escaped HTML entities back to readable text directly in your browser.",
    introduction:
      "Displaying HTML snippets inside articles, escaping user-provided attributes, or decoding scraped HTML strings (`&mdash;`, `&#8217;`) requires accurate entity handling. Encode or decode named and numeric HTML entities instantly without risking HTML execution.",
    howToUse: [
      "Paste raw HTML or entity-escaped text into the input panel.",
      "Toggle Encode HTML Entities (standard or encode all non-ASCII) or Decode Entities.",
      "Copy the clean output directly into your code or CMS.",
    ],
    features: [
      "Escapes `&`, `<`, `>`, `\"`, `'` and optionally encodes non-ASCII Unicode to numeric entities",
      "Safe decoding via DOM text extraction without executing embedded `<script>` tags",
      "Quick reference table of common HTML entities",
    ],
    limitations: "Encoding prevents raw markup injection in HTML text nodes; inside JavaScript or CSS contexts use context-appropriate escaping.",
    faq: [
      {
        question: "Why should I escape `<`, `>`, `&`, `\"`, and `'` in HTML?",
        answer:
          "Escaping those five characters prevents browsers from interpreting plain text as executable HTML tags or attribute breakouts (a primary defense against XSS).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "markdown-editor",
    slug: "markdown-editor",
    title: "Markdown Editor, Live Preview & HTML Converter",
    shortTitle: "Markdown Editor",
    shortDescription:
      "Write GitHub-Flavored Markdown with sanitized live preview, export clean HTML, or convert HTML to Markdown.",
    description:
      "Split-screen Markdown editor with real-time sanitized preview, GFM tables & fenced code blocks, clean HTML output export, and a reverse HTML-to-Markdown converter mode.",
    category: "developer-tools",
    engineGroup: "developer-code",
    icon: "FileText",
    keywords: [
      "markdown editor",
      "markdown previewer",
      "markdown to html",
      "html to markdown converter",
    ],
    synonyms: ["readme preview online", "md to html", "convert html to md"],
    relatedTools: ["word-counter", "html-entity-encoder-decoder", "code-formatter", "diff-checker"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Online Markdown Editor, Live Preview & HTML ↔ Markdown Converter",
    seoDescription:
      "Write and preview GitHub-Flavored Markdown live with sanitized HTML export and a built-in HTML-to-Markdown converter. Free and 100% browser-side.",
    introduction:
      "Draft README files, technical documentation, and blog posts in a distraction-free split-pane Markdown workspace. Switch effortlessly between rendered preview, clean generated HTML, and an HTML-to-Markdown reverse converter.",
    howToUse: [
      "Type or paste GitHub-Flavored Markdown in the left editor (or use toolbar formatting shortcuts).",
      "Inspect the live rendered preview on the right, or toggle to View HTML to copy generated markup.",
      "Switch to the HTML → Markdown tab to convert existing HTML snippets back into clean Markdown.",
    ],
    features: [
      "GitHub-Flavored Markdown (tables, checklists, fenced code blocks, blockquotes)",
      "Strict HTML sanitization preventing script execution in live preview",
      "Bidirectional Markdown → HTML and HTML → Markdown conversion + `.md` / `.html` export",
    ],
    limitations:
      "Custom React/MDX JSX components are treated as raw text rather than executed.",
    faq: [
      {
        question: "Is the live Markdown preview safe against XSS scripts?",
        answer:
          "Yes. Rendered HTML is sanitized with strict allowlists before being mounted in the preview pane so `<script>` or `onerror` handlers cannot run.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "diff-checker",
    slug: "diff-checker",
    title: "Text & Code Diff Checker",
    shortTitle: "Diff Checker",
    shortDescription:
      "Compare two versions of text, JSON, or code line-by-line with additions and removals highlighted.",
    description:
      "Find exact line-by-line differences between two texts or config files using an LCS diff algorithm, with ignore-whitespace and case-insensitive modes plus added/removed statistics.",
    category: "developer-tools",
    engineGroup: "developer-code",
    icon: "GitCompare",
    keywords: ["diff checker", "text compare tool", "code diff online", "json diff"],
    synonyms: ["compare two texts", "find differences between files", "online diff"],
    relatedTools: ["json-formatter", "duplicate-line-remover", "find-and-replace", "code-formatter"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Online Diff Checker & Text Compare Tool — Line-by-Line Code Diff",
    seoDescription:
      "Compare two texts, JSON payloads, or code files side-by-side online. Highlight added, removed, and unchanged lines locally in your browser.",
    introduction:
      "Spot subtle config regressions, compare two API JSON responses, or review copy edits without opening a terminal. Powered by an in-browser Longest Common Subsequence (LCS) algorithm with ignore-whitespace and case-insensitive switches.",
    howToUse: [
      "Paste the Original text on the left and the Modified text on the right.",
      "Toggle Ignore Whitespace or Ignore Case if you only care about semantic changes.",
      "Inspect color-coded removed (`-`) and added (`+`) lines with line numbers and copy a unified diff patch.",
    ],
    features: [
      "True LCS line-by-line diffing with original and modified line numbers",
      "Added, removed, and unchanged line counters plus unified patch export",
      "Ignore-whitespace and case-insensitive comparison toggles",
    ],
    limitations:
      "Capped at 800 lines per side to keep browser LCS computation instantaneous on mobile devices.",
    faq: [
      {
        question: "Can I compare JSON payloads cleanly with this tool?",
        answer:
          "Yes — for best results, run both JSON payloads through the JSON Formatter with 'Sort Keys' enabled first, then paste them here for an exact structural diff.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "http-status-code-lookup",
    slug: "http-status-code-lookup",
    title: "HTTP Status Code & MIME Type Reference",
    shortTitle: "HTTP Status & MIME",
    shortDescription:
      "Instantly search 60+ HTTP status codes (1xx–5xx) and 80+ MIME content types by extension.",
    description:
      "Developer quick-reference for HTTP response status codes (meaning, cacheability, REST best practices) and common MIME types mapped to file extensions.",
    category: "developer-tools",
    engineGroup: "developer-api",
    icon: "Globe",
    keywords: [
      "http status code lookup",
      "mime type lookup",
      "http error codes",
      "content-type by extension",
    ],
    synonyms: ["what is 422 status code", "308 vs 301 redirect", "mime type for webp"],
    relatedTools: ["http-header-status-checker", "curl-converter", "url-encoder-decoder", "user-agent-parser"],
    published: true,
    processingMode: "browser",
    seoTitle: "HTTP Status Code Lookup & MIME Type Reference for Developers",
    seoDescription:
      "Searchable reference of HTTP status codes (1xx–5xx) with REST usage notes and common file extension MIME types (`Content-Type`). Instant filter, zero bloat.",
    introduction:
      "Stop digging through long RFC pages to verify whether an API should return `409 Conflict` vs `422 Unprocessable Content`, or what exact `Content-Type` header to set for `.webp`, `.woff2`, or `.mjs` assets.",
    howToUse: [
      "Switch between HTTP Status Codes and MIME Types tabs.",
      "Type a code (`429`), phrase (`redirect`), or file extension (`.avif`) to filter instantaneously.",
      "Click any status code or MIME header to copy it directly.",
    ],
    features: [
      "60+ standard HTTP status codes grouped across 1xx, 2xx, 3xx, 4xx, and 5xx classes",
      "80+ common web, image, font, audio, video, and document MIME types",
      "One-click copy for `Content-Type` headers",
    ],
    faq: [
      {
        question: "What is the difference between 301 and 308 permanent redirects?",
        answer:
          "Both signal a permanent redirect for SEO, but `308 Permanent Redirect` strictly preserves the original HTTP method (e.g. POST stays POST), whereas `301` historically allowed clients to change POST to GET.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "user-agent-parser",
    slug: "user-agent-parser",
    title: "User-Agent Parser & Browser Inspector",
    shortTitle: "User-Agent Parser",
    shortDescription:
      "Decode any HTTP User-Agent string into browser, rendering engine, OS, device type & bot status.",
    description:
      "Automatically inspect your current browser's User-Agent or paste any custom log UA string to identify browser version, OS family, engine (Blink/Gecko/WebKit), device class, and crawler signatures.",
    category: "developer-tools",
    engineGroup: "developer-api",
    icon: "MonitorSmartphone",
    keywords: [
      "user agent parser",
      "what is my user agent",
      "parse ua string",
      "browser detector",
    ],
    synonyms: ["decode user-agent header", "detect bot user agent", "my browser info"],
    relatedTools: ["http-status-code-lookup", "http-header-status-checker", "url-encoder-decoder"],
    published: true,
    processingMode: "browser",
    seoTitle: "User-Agent Parser Online — Inspect Browser, OS, Engine & Bot Strings",
    seoDescription:
      "Parse any HTTP User-Agent string (or inspect your own browser) to extract browser name, version, OS, rendering engine, device class, and crawler detection.",
    introduction:
      "Analyzing server access logs, debugging mobile Safari layout bugs, or identifying search engine bots starts with understanding cryptic `User-Agent` headers. Auto-inspect your own device or paste any UA string from Nginx/Cloudflare logs.",
    howToUse: [
      "Your current browser's User-Agent is preloaded automatically on open.",
      "Paste any custom User-Agent string or select a sample (Googlebot, iOS Safari, Android Chrome).",
      "Inspect structured Browser, Engine, OS, Device, and Crawler classifications.",
    ],
    features: [
      "Auto-reads `navigator.userAgent` and viewport metadata locally",
      "Identifies Chrome, Edge, Firefox, Safari, Opera, Brave, iOS, Android, Windows, macOS, Linux",
      "Flags common crawlers (Googlebot, Bingbot, GPTBot, curl, Python requests)",
    ],
    limitations:
      "Modern browsers increasingly freeze minor version digits in User-Agent strings (User-Agent Reduction) in favor of Client Hints (`Sec-CH-UA`).",
    faq: [
      {
        question: "Why does every modern browser User-Agent start with Mozilla/5.0?",
        answer:
          "It is a historical compatibility convention dating back to the 1990s so legacy web servers would not block newer browsers from receiving standard HTML.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "json-to-typescript",
    slug: "json-to-typescript",
    title: "JSON to TypeScript & Zod Schema Generator",
    shortTitle: "JSON to TS / Zod",
    shortDescription:
      "Infer clean nested TypeScript interfaces and runtime Zod validation schemas from any JSON payload.",
    description:
      "Paste any API JSON response to automatically generate strictly typed nested TypeScript interfaces (`interface` / `type`) AND ready-to-use `zod` validation schemas.",
    category: "developer-tools",
    engineGroup: "developer-api",
    icon: "FileCode2",
    keywords: [
      "json to typescript",
      "json to ts interface",
      "json to zod schema",
      "generate typescript types from json",
    ],
    synonyms: ["infer ts interface from api", "create zod validator from json"],
    relatedTools: ["json-formatter", "json-schema-generator", "curl-converter", "sql-query-builder"],
    popular: true,
    isNew: true,
    published: true,
    processingMode: "browser",
    seoTitle: "JSON to TypeScript Interface & Zod Schema Generator Online",
    seoDescription:
      "Convert any JSON API response into clean nested TypeScript interfaces and Zod validation schemas instantly inside your browser. Zero uploads.",
    introduction:
      "Hand-writing TypeScript interfaces and Zod runtime validators for complex nested REST API responses is slow and error-prone. Paste a sample JSON payload to infer clean, modular TypeScript interfaces or an equivalent `z.object({...})` Zod schema in one click.",
    howToUse: [
      "Paste a JSON response object or array and set your preferred root type name (e.g. `ApiResponse`).",
      "Toggle between TypeScript Interfaces and Zod Schema output modes.",
      "Copy or download the generated `.ts` file directly into your Next.js, NestJS, or Node.js codebase.",
    ],
    features: [
      "Extracts nested objects into clean named PascalCase interfaces",
      "Merges array element shapes to detect optional (`?`) and nullable (`| null`) fields",
      "Generates ready-to-paste `zod` runtime schemas with `z.infer<>` type export",
    ],
    limitations:
      "Type inference reflects only the fields present in the sample JSON; mark additional optional or union fields manually if your API omits keys conditionally.",
    faq: [
      {
        question: "Why generate both TypeScript interfaces and Zod schemas?",
        answer:
          "TypeScript types are erased at compile time, while Zod validates untrusted external JSON payloads at runtime and automatically derives the TypeScript type via `z.infer`.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "curl-converter",
    slug: "curl-converter",
    title: "cURL to Fetch, Axios & Python Requests Converter",
    shortTitle: "cURL Converter",
    shortDescription:
      "Convert cURL commands into clean JavaScript Fetch, Axios, and Python Requests code.",
    description:
      "Paste any `curl` command from API docs or Chrome DevTools (`Copy as cURL`) to generate clean, idiomatic JavaScript `fetch()`, Axios, and Python `requests` snippets locally.",
    category: "developer-tools",
    engineGroup: "developer-api",
    icon: "Terminal",
    keywords: [
      "curl to fetch",
      "curl to axios",
      "curl to python requests",
      "curl converter online",
    ],
    synonyms: ["convert curl command to javascript", "chrome copy as curl to fetch"],
    relatedTools: ["json-to-typescript", "url-encoder-decoder", "http-status-code-lookup", "jwt-decoder"],
    popular: true,
    isNew: true,
    published: true,
    processingMode: "browser",
    seoTitle: "cURL to Fetch, Axios & Python Requests Converter Online",
    seoDescription:
      "Convert cURL commands into idiomatic JavaScript Fetch, Axios, and Python Requests code locally in your browser. Supports headers, JSON bodies, auth, and methods.",
    introduction:
      "API documentation and Chrome DevTools almost always give examples in `curl`. Paste your `curl` snippet here to translate `-X`, `-H`, `-d`, `--data-raw`, and `-u` flags into clean async JavaScript `fetch`, `axios`, or Python `requests` code without exposing Bearer tokens to any external converter.",
    howToUse: [
      "Paste a `curl` command (single-line or backslash-continued multi-line).",
      "Switch output tabs between JavaScript Fetch, Axios, and Python `requests`.",
      "Copy the ready-to-run code snippet into your project.",
    ],
    features: [
      "Parses single/double-quoted arguments, `-X/--request`, `-H/--header`, `-d/--data/--data-raw`, and `-u/--user`",
      "Detects JSON bodies and formats them cleanly with `JSON.stringify` / `json=`",
      "100% browser-side — safe for commands containing temporary Authorization headers",
    ],
    limitations:
      "Complex bash variable expansions (`$(...)`) or multipart `-F` file uploads may require minor manual adjustment.",
    faq: [
      {
        question: "Are Authorization headers or API keys in my cURL sent anywhere?",
        answer:
          "No. Parsing and code generation happen entirely inside your browser with zero HTTP requests executed.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "css-generator",
    slug: "css-generator",
    title: "CSS Gradient, Box Shadow & PX/REM Converter",
    shortTitle: "CSS Studio & PX/REM",
    shortDescription:
      "Design CSS linear/radial gradients, layered box shadows, and convert PX ↔ REM/EM values live.",
    description:
      "Interactive dark-mode CSS helper combining a live Gradient Generator, multi-parameter Box Shadow & Border Radius studio, and a complete PX ↔ REM / EM responsive unit converter.",
    category: "developer-tools",
    engineGroup: "developer-api",
    icon: "Palette",
    keywords: [
      "css gradient generator",
      "box shadow generator",
      "px to rem converter",
      "css unit converter",
    ],
    synonyms: ["make css shadow", "linear gradient css", "pixel to rem table"],
    relatedTools: ["color-picker-converter", "code-formatter", "unit-converter"],
    isNew: true,
    published: true,
    processingMode: "browser",
    seoTitle: "CSS Gradient Generator, Box Shadow Builder & PX to REM Converter",
    seoDescription:
      "Build CSS linear and radial gradients, smooth layered box-shadows, and convert PX to REM/EM with custom root font-size scales. Instant copyable CSS.",
    introduction:
      "Dial in polished UI surfaces visually instead of guessing hex stops and shadow offsets. Craft gradients, box shadows, and responsive `rem` typography scales side by side with copyable standard CSS and Tailwind arbitrary utility snippets.",
    howToUse: [
      "Choose the Gradient, Box Shadow, or PX ↔ REM tab.",
      "Adjust sliders, angles, colors, or root font size (default `16px`).",
      "Copy the generated CSS declaration directly into your stylesheet.",
    ],
    features: [
      "Linear & radial CSS gradient studio with angle & multi-stop color controls",
      "Interactive box-shadow & border-radius visualizer over dark or subtle canvas",
      "Instant PX ↔ REM / EM converter with full Tailwind-aligned typography reference scale",
    ],
    formulaOrDetails: "`rem = px / rootFontSize` (at standard `16px` root, `24px = 1.5rem`).",
    faq: [
      {
        question: "Why prefer `rem` over `px` for font sizes and spacing?",
        answer:
          "`rem` scales relative to the user's browser root font-size preference, improving accessibility for visitors who adjust their default text size.",
      },
    ],
    lastUpdated: UPDATED,
  },

  // =========================================================================
  // DATABASE & DATA TOOLS (7)
  // =========================================================================
  {
    id: "mongodb-query-builder",
    slug: "mongodb-query-builder",
    title: "MongoDB Query Builder",
    shortTitle: "MongoDB Query Builder",
    shortDescription:
      "Visually build MongoDB filter queries with AND/OR logic, operators, projection, sort & shell snippets.",
    description:
      "Construct error-free MongoDB queries using `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`, `$regex`, and `$exists` operators with nested dot-notation fields, `$and`/`$or` logic, and ready-to-run `db.collection.find()` or Mongoose snippets.",
    category: "database-tools",
    engineGroup: "database",
    icon: "Database",
    keywords: [
      "mongodb query builder",
      "mongo filter generator",
      "mongodb find query online",
      "mongoose query builder",
    ],
    synonyms: ["build mongo query", "mongodb $and $or generator", "nosql query builder"],
    relatedTools: [
      "mongodb-objectid-inspector",
      "json-formatter",
      "json-schema-generator",
      "sql-query-builder",
    ],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "MongoDB Query Builder Online — Filter JSON, Operators & Mongoose Code",
    seoDescription:
      "Visually build MongoDB filter queries with `$and`/`$or`, comparison operators, `$in`, `$regex`, nested fields, projection, and copyable Mongo Shell or Mongoose code.",
    introduction:
      "Remembering exact `$elemMatch`, `$in`, or nested `$or` syntax while debugging production collections slows down backend workflows. Assemble structured filter conditions visually, type values cleanly (String, Number, Boolean, Array, ObjectId), and export ready-to-paste Mongo Shell JSON or Mongoose `.find()` code.",
    howToUse: [
      "Set your collection name and choose top-level Match All (`$and`) or Match Any (`$or`).",
      "Add conditions by specifying field name (supports dot-notation like `address.city`), operator, value type, and value.",
      "Optionally configure Sort, Projection, and Limit, then copy the Filter JSON, `mongosh` command, or Mongoose snippet.",
    ],
    features: [
      "Supports `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`, `$regex`, and `$exists`",
      "Typed value casting for String, Number, Boolean, Comma-List Array, and ISO Date",
      "Outputs raw Filter JSON, `db.collection.find(...)` shell query, and Mongoose query code",
      "Includes real-world example presets (E-commerce active orders, User search, Date range)",
    ],
    limitations:
      "Generates MongoDB find filters, sort, projection, and limit. Multi-stage `$lookup` aggregation pipelines should be composed in MongoDB Compass or Atlas.",
    faq: [
      {
        question: "How do I query nested fields in MongoDB?",
        answer:
          "Use dot notation for the field name — for example `customer.address.city` — and MongoDB automatically traverses the embedded subdocument.",
      },
      {
        question: "Does this connect to my live MongoDB database?",
        answer:
          "No. It runs 100% locally in your browser to generate clean query syntax that you copy into `mongosh`, MongoDB Compass, or your Node.js/Mongoose code.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "mongodb-objectid-inspector",
    slug: "mongodb-objectid-inspector",
    title: "MongoDB ObjectId Inspector & Generator",
    shortTitle: "ObjectId Inspector",
    shortDescription:
      "Decode MongoDB ObjectId creation timestamps (UTC & IST), validate 24-hex IDs, or generate timestamped ObjectIds.",
    description:
      "Inspect any 24-character MongoDB BSON ObjectId to reveal its exact embedded creation timestamp, random process bytes, and incrementing counter — or synthesize an ObjectId for any custom date/time for fast `_id` range queries.",
    category: "database-tools",
    engineGroup: "database",
    icon: "Fingerprint",
    keywords: [
      "mongodb objectid inspector",
      "objectid to timestamp",
      "objectid generator",
      "bson objectid decoder",
    ],
    synonyms: ["get date from mongodb id", "decode mongo _id", "timestamp to objectid"],
    relatedTools: [
      "mongodb-query-builder",
      "unix-timestamp-converter",
      "uuid-ulid-generator",
      "json-formatter",
    ],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "MongoDB ObjectId Inspector & Timestamp Converter Online",
    seoDescription:
      "Decode exact UTC and IST creation timestamps from any MongoDB 24-hex ObjectId, inspect its 12-byte BSON structure, or generate ObjectIds from any date for range queries.",
    introduction:
      "Every MongoDB `_id` (BSON ObjectId) embeds a 4-byte Unix creation timestamp in its first 8 hexadecimal characters. Inspect any document's exact creation second without a `createdAt` field, or synthesize minimum/maximum ObjectIds for a specific date to run index-backed `_id` range queries.",
    howToUse: [
      "Paste any 24-character hex MongoDB ObjectId to decode its UTC, IST, Unix epoch, and byte segments.",
      "Or pick a Date & Time in the Generator panel to create an ObjectId (either zero-padded for `$gte` range queries or randomized).",
    ],
    features: [
      "Decodes 4-byte timestamp, 5-byte random value, and 3-byte counter per BSON ObjectId spec",
      "Shows UTC, ISO-8601, Asia/Kolkata (IST), and relative age simultaneously",
      "Generates boundary ObjectIds (`xxxxxxxx0000000000000000`) ideal for fast MongoDB `_id: { $gte: ObjectId(...) }` queries",
    ],
    formulaOrDetails:
      "BSON ObjectId (12 bytes = 24 hex chars): Bytes 0–3 = big-endian Unix timestamp in seconds; Bytes 4–8 = 5-byte random value; Bytes 9–11 = 3-byte incrementing counter.",
    faq: [
      {
        question: "Why generate a zero-padded ObjectId from a date?",
        answer:
          "Because `_id` is always indexed in MongoDB, filtering with `{ _id: { $gte: ObjectId('...') } }` lets you query documents created after a date even if `createdAt` is not indexed.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "sql-formatter",
    slug: "sql-formatter",
    title: "SQL Formatter & Minifier",
    shortTitle: "SQL Formatter",
    shortDescription:
      "Format complex SQL queries cleanly with keyword casing and indentation, or minify to one line.",
    description:
      "Beautify unreadable PostgreSQL, MySQL, SQL Server, or SQLite queries by aligning `SELECT`, `FROM`, `JOIN`, `WHERE`, `GROUP BY`, `ORDER BY`, and CTE clauses cleanly, or compress SQL into single-line strings.",
    category: "database-tools",
    engineGroup: "database",
    icon: "Database",
    keywords: ["sql formatter", "sql beautifier", "sql minifier", "format sql query online"],
    synonyms: ["pretty print sql", "indent mysql query", "format postgresql"],
    relatedTools: ["sql-query-builder", "mongodb-query-builder", "code-formatter", "json-formatter"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "SQL Formatter & Minifier Online — Beautify PostgreSQL, MySQL & SQLite",
    seoDescription:
      "Format and beautify SQL queries with uppercase/lowercase keyword styling and clean clause indentation, or minify SQL into single lines locally in your browser.",
    introduction:
      "Reading single-line ORM logs or slow-query traces is tedious. Paste raw SQL here to break major clauses onto structured lines, normalize keyword casing, and inspect joins and filters cleanly without transmitting proprietary database schemas to third parties.",
    howToUse: [
      "Paste any SQL query (`SELECT`, `INSERT`, `UPDATE`, `CREATE TABLE`, CTEs) into the editor.",
      "Choose keyword casing (UPPERCASE or lowercase) and click Format SQL or Minify SQL.",
      "Copy or download the formatted `.sql` file.",
    ],
    features: [
      "Clause-aware indentation for `SELECT`, `FROM`, `LEFT/INNER JOIN`, `WHERE`, `AND/OR`, `GROUP BY`, `HAVING`, `ORDER BY`",
      "Preserves single-quoted string literals and `--` / `/* */` comments cleanly",
      "Instant one-line SQL minifier for embedding queries in config or logs",
    ],
    limitations: "Dialect-agnostic lexical formatter — does not validate table/column existence against a live database.",
    faq: [
      {
        question: "Does this work with PostgreSQL, MySQL, and SQLite syntax?",
        answer:
          "Yes. It formats standard ANSI SQL clauses along with common extensions used across PostgreSQL, MySQL, MariaDB, SQLite, and SQL Server.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "sql-query-builder",
    slug: "sql-query-builder",
    title: "SQL Query, INSERT & UPDATE Generator",
    shortTitle: "SQL Query Generator",
    shortDescription:
      "Build parameterized SELECT/UPDATE queries or convert JSON arrays into bulk SQL INSERT statements.",
    description:
      "Generate dialect-aware `SELECT`, `UPDATE`, and bulk `INSERT INTO` SQL statements from visual clauses or pasted JSON arrays — supporting PostgreSQL, MySQL, and SQLite identifier quoting.",
    category: "database-tools",
    engineGroup: "database",
    icon: "Table2",
    keywords: [
      "sql query builder",
      "sql insert generator",
      "sql update query generator",
      "json to sql insert",
    ],
    synonyms: ["convert json to sql insert", "generate sql seed script", "build sql update"],
    relatedTools: ["sql-formatter", "dummy-data-generator", "csv-to-json", "mongodb-query-builder"],
    published: true,
    processingMode: "browser",
    seoTitle: "SQL Query Builder & JSON to SQL INSERT / UPDATE Generator",
    seoDescription:
      "Convert JSON arrays into dialect-safe bulk SQL INSERT statements or visually compose SELECT and UPDATE SQL queries for PostgreSQL, MySQL, and SQLite.",
    introduction:
      "Seeding test tables or crafting safe multi-column `UPDATE` queries manually is repetitive and prone to missing quotes. Switch between JSON-to-INSERT bulk script generation and visual SELECT/UPDATE builders with proper single-quote SQL escaping.",
    howToUse: [
      "Pick JSON → Bulk INSERT, Visual SELECT, or Visual UPDATE mode.",
      "Set table name and target SQL dialect (PostgreSQL, MySQL, or SQLite).",
      "Paste JSON data or add column/filter rows and copy the generated `.sql` script.",
    ],
    features: [
      "Escapes single quotes (`'` → `''`) properly and maps `null`, booleans, and numbers safely",
      "Supports single multi-row `INSERT` or individual statement-per-row output",
      "Dialect-aware identifier quoting (`\"col\"` for Postgres/SQLite, `` `col` `` for MySQL)",
    ],
    limitations:
      "Always review generated `UPDATE` statements and confirm a `WHERE` clause is present before running against production databases.",
    faq: [
      {
        question: "How are strings with apostrophes handled in generated SQL?",
        answer:
          "Apostrophes inside string values are escaped using standard ANSI SQL quote doubling (`O'Reilly` → `'O''Reilly'`).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "csv-viewer",
    slug: "csv-viewer",
    title: "CSV Viewer, Filter & Column Extractor",
    shortTitle: "CSV Viewer",
    shortDescription:
      "Inspect CSV files in a fast searchable, sortable table, filter columns, deduplicate rows & export.",
    description:
      "Open local CSV files directly in your browser without Excel. Search rows, sort by any column, toggle specific columns to extract a subset, remove duplicate rows, and download the cleaned CSV.",
    category: "database-tools",
    engineGroup: "database",
    icon: "Table2",
    keywords: [
      "csv viewer",
      "csv column extractor",
      "csv duplicate remover",
      "view csv online",
    ],
    synonyms: ["open csv in browser", "filter csv columns", "clean csv online"],
    relatedTools: ["csv-to-json", "json-to-csv", "duplicate-line-remover", "dummy-data-generator"],
    published: true,
    processingMode: "browser",
    seoTitle: "Online CSV Viewer, Column Extractor & Duplicate Row Remover",
    seoDescription:
      "Inspect, search, sort, deduplicate, and extract specific columns from CSV files directly in your browser. Fast private CSV explorer with instant export.",
    introduction:
      "Quickly inspect exported logs, customer lists, or analytics CSVs without waiting for heavy spreadsheet apps or accidentally corrupting date/ID formats. Filter rows, pick only the columns you need, deduplicate entries, and export a fresh CSV.",
    howToUse: [
      "Upload a local `.csv` file or paste CSV data directly.",
      "Search across rows, click column headers to sort, and uncheck columns you want to exclude.",
      "Optionally toggle Remove Duplicate Rows and click Export Filtered CSV.",
    ],
    features: [
      "Fast in-browser table viewer with live search and column sorting",
      "Column picker to extract a focused subset of columns cleanly",
      "One-click duplicate row removal and cleaned CSV export",
    ],
    limitations: "Displays up to 500 rows per view for smooth browser scrolling while exporting all matching rows.",
    faq: [
      {
        question: "Is my CSV file uploaded to any server?",
        answer:
          "No. Files are read locally via the browser `FileReader` API and never leave your machine.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "json-schema-generator",
    slug: "json-schema-generator",
    title: "JSON Schema Generator & Validator",
    shortTitle: "JSON Schema Tool",
    shortDescription:
      "Generate Draft 2020-12 JSON Schemas from sample JSON or validate payloads against a JSON Schema.",
    description:
      "Infer clean JSON Schema definitions (types, required keys, nested properties, format hints like email/URI/date-time) from example JSON — AND test JSON documents against a JSON Schema with path-level error diagnostics.",
    category: "database-tools",
    engineGroup: "database",
    icon: "FileCheck2",
    keywords: [
      "json schema generator",
      "json schema validator",
      "validate json against schema",
      "infer json schema",
    ],
    synonyms: ["create api json schema", "check json contract"],
    relatedTools: ["json-to-typescript", "json-formatter", "yaml-to-json", "mongodb-query-builder"],
    published: true,
    processingMode: "browser",
    seoTitle: "JSON Schema Generator & Validator Online (Draft 2020-12)",
    seoDescription:
      "Generate Draft 2020-12 JSON Schema from any JSON sample and validate JSON payloads against schema rules with exact path-level errors locally in your browser.",
    introduction:
      "JSON Schema is the backbone of OpenAPI specifications, MongoDB `$jsonSchema` collection validation, and API contract testing. Generate a clean starting schema from real data or validate sample payloads against your rules instantaneously.",
    howToUse: [
      "In Generate Schema mode, paste sample JSON to infer a Draft 2020-12 JSON Schema with detected formats.",
      "Switch to Validate JSON mode, provide both Schema and JSON Payload, and run validation.",
      "Inspect exact JSON-pointer error paths (e.g. `/user/email`) for any type, required, min/max, enum, or pattern violations.",
    ],
    features: [
      "Auto-detects string formats (`email`, `date-time`, `uri`, `uuid`) and integer vs number types",
      "Built-in validator checking `type`, `required`, `properties`, `items`, `enum`, `minLength`, `maxLength`, `minimum`, `maximum`, and `pattern`",
      "One-click transfer from generated schema straight into the validator tab",
    ],
    limitations:
      "Validator supports core JSON Schema keywords; remote `$ref` resolution over HTTP is intentionally disabled for offline privacy.",
    faq: [
      {
        question: "Can I use the generated schema in MongoDB `$jsonSchema` or OpenAPI?",
        answer:
          "Yes — the generated schema follows standard JSON Schema keywords compatible with OpenAPI 3.1, Ajv, and (with minor tweaks to `bsonType`) MongoDB schema validation.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "dummy-data-generator",
    slug: "dummy-data-generator",
    title: "Dummy JSON, CSV & SQL Mock Data Generator",
    shortTitle: "Dummy Data Generator",
    shortDescription:
      "Generate realistic mock users, orders, and custom datasets in JSON, CSV, or SQL INSERT format.",
    description:
      "Define custom fields (Full Name, Email, UUID, City, Company, ISO Date, Price, Boolean, Phone, Role) and generate 1 to 200 realistic mock records exportable as JSON, CSV, or SQL INSERT statements.",
    category: "database-tools",
    engineGroup: "database",
    icon: "Sparkles",
    keywords: [
      "dummy json data generator",
      "mock data generator",
      "dummy user data generator",
      "fake json generator",
    ],
    synonyms: ["generate sample json users", "test dataset generator", "seed data generator"],
    relatedTools: ["json-to-csv", "sql-query-builder", "json-formatter", "uuid-ulid-generator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Dummy JSON, CSV & SQL Mock Data Generator Online — Custom Fields",
    seoDescription:
      "Generate custom mock JSON, CSV, and SQL INSERT datasets with names, emails, UUIDs, dates, prices, and cities directly in your browser. Up to 200 rows instantly.",
    introduction:
      "Building tables, testing pagination, or prototyping dashboards requires realistic test fixtures fast. Pick or customize schema fields, choose row count (up to 200), and switch output formats between JSON, CSV, and SQL INSERT in one click.",
    howToUse: [
      "Keep the default User Profile schema or customize field names and data types.",
      "Choose how many records to generate (1–200) and select JSON, CSV, or SQL output.",
      "Click Regenerate anytime for fresh data, then copy or download.",
    ],
    features: [
      "12 built-in realistic field generators (ID, UUID, Full Name, Email, Company, City, Country, Phone, Price, Status, Boolean, ISO Date)",
      "Instant output switching across JSON, CSV, and SQL `INSERT INTO`",
      "Zero real personal data — all generated records are synthetic fixtures",
    ],
    faq: [
      {
        question: "Are the generated emails and phone numbers real people?",
        answer:
          "No. Emails use safe `.example.com` domains and synthetic combinations specifically intended for safe software testing.",
      },
    ],
    lastUpdated: UPDATED,
  },
];
