import type { ToolDefinition } from "@/features/tools/types";

const UPDATED = "2026-12-09";

export const IMAGE_AND_WEB_TOOLS: ToolDefinition[] = [
  // =========================================================================
  // IMAGE & MEDIA TOOLS (9)
  // =========================================================================
  {
    id: "image-compressor",
    slug: "image-compressor",
    title: "Image Compressor (100% Browser-Side)",
    shortTitle: "Image Compressor",
    shortDescription:
      "Compress JPG, PNG, and WebP images right inside your browser with live size savings and zero uploads.",
    description:
      "Reduce image file size for faster websites and Core Web Vitals using HTML5 Canvas compression. Adjust quality, optionally cap max width, switch output format to WebP/JPEG, preview before/after, and download — your photos never leave your device.",
    category: "image-tools",
    engineGroup: "image",
    icon: "ImageDown",
    keywords: [
      "image compressor",
      "compress image online",
      "reduce image size",
      "webp compressor",
      "private image compressor",
    ],
    synonyms: ["shrink photo kb", "optimize images for web", "compress jpg without uploading"],
    relatedTools: [
      "image-resizer",
      "image-format-converter",
      "image-cropper",
      "image-metadata-viewer",
    ],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Free Private Image Compressor Online — Compress JPG, PNG & WebP Locally",
    seoDescription:
      "Compress JPG, PNG, and WebP images directly in your browser with live quality adjustment and exact KB/MB savings. 100% client-side — your private photos are never uploaded.",
    introduction:
      "Oversized hero banners and blog thumbnails are the #1 cause of slow Largest Contentful Paint (LCP). Compress images to modern WebP or JPEG directly in your browser using HTML5 Canvas — instant previews, zero server uploads, and automatic EXIF metadata stripping.",
    howToUse: [
      "Drag & drop or select a JPG, PNG, or WebP image (up to 25 MB).",
      "Adjust the Quality slider (75–85% WebP usually saves 60–80% with crisp visual fidelity) and optional Max Width.",
      "Compare Original vs. Compressed size and preview, then click Download.",
    ],
    features: [
      "100% local HTML5 Canvas processing — private photos never touch any server",
      "Live original vs. compressed size comparison and percentage saved badge",
      "Supports WebP, JPEG, and PNG output plus optional max-width downscaling",
      "Automatically strips camera EXIF metadata on re-encoding",
    ],
    limitations:
      "PNG output is lossless so adjusting the quality slider reduces file size primarily for WebP and JPEG output. Animated GIFs/WebPs flatten to their first frame.",
    faq: [
      {
        question: "Are my photos uploaded to your server during compression?",
        answer:
          "No. Everything runs locally inside your browser using the File API and HTML5 Canvas. You can even disconnect from the internet after the page loads and it still works.",
      },
      {
        question: "Which format gives the smallest file size for websites?",
        answer:
          "WebP at 78–85% quality typically delivers 25–40% smaller files than equivalent-quality JPEG and supports transparency.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "image-resizer",
    slug: "image-resizer",
    title: "Image Resizer & Dimension Checker",
    shortTitle: "Image Resizer",
    shortDescription:
      "Check exact image dimensions and resize by pixels, percentage, or social media presets locally.",
    description:
      "Inspect an image's native pixel dimensions and aspect ratio, then resize cleanly with aspect-ratio lock, percentage scaling, or 1-click presets (Open Graph 1200×630, Instagram, YouTube, HD) entirely in your browser.",
    category: "image-tools",
    engineGroup: "image",
    icon: "Maximize2",
    keywords: [
      "image resizer",
      "image dimension checker",
      "resize photo pixels",
      "change image resolution online",
    ],
    synonyms: ["resize to 1200x630", "check image width height", "scale photo down"],
    relatedTools: ["image-compressor", "image-cropper", "image-format-converter", "ratio-calculator"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Image Resizer & Dimension Checker Online — Free Browser Pixel Scaler",
    seoDescription:
      "Inspect image dimensions and resize JPG, PNG, or WebP photos by exact pixels, percentage, or social presets (OG 1200×630, Instagram, 1080p) privately in your browser.",
    introduction:
      "Prepare crisp Open Graph thumbnails, profile avatars, or product gallery images at exact pixel dimensions without opening Photoshop. Aspect-ratio locking prevents accidental stretching.",
    howToUse: [
      "Drop or choose any local image to view its exact width, height, aspect ratio, and file size.",
      "Enter target Width/Height (with Aspect Lock on or off), choose a percentage scale, or click a social preset.",
      "Select output format (PNG, WebP, or JPEG) and click Download Resized Image.",
    ],
    features: [
      "Instant pixel dimensions, megapixels, and simplified aspect ratio readout",
      "Locked aspect-ratio scaling + percentage buttons (25%, 50%, 75%)",
      "1-click web presets: Open Graph (1200×630), Full HD (1920×1080), Square (1080×1080), Avatar (512×512)",
    ],
    limitations: "Upscaling low-resolution images beyond their native dimensions cannot invent lost detail.",
    faq: [
      {
        question: "How do I resize without stretching or distorting my photo?",
        answer:
          "Keep 'Lock Aspect Ratio' enabled — typing a new width automatically computes the exact proportional height.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "image-cropper",
    slug: "image-cropper",
    title: "Interactive Image Cropper",
    shortTitle: "Image Cropper",
    shortDescription:
      "Crop images visually to freeform, 1:1 square, 16:9, 4:3, or 4:5 ratios locally in your browser.",
    description:
      "Select exact crop regions visually with aspect-ratio presets and precision coordinate sliders, inspect live cropped output dimensions, and download PNG, WebP, or JPEG privately.",
    category: "image-tools",
    engineGroup: "image",
    icon: "Crop",
    keywords: ["image cropper", "crop image online", "square photo cropper", "16:9 image crop"],
    synonyms: ["cut photo online", "trim image borders", "crop avatar square"],
    relatedTools: ["image-resizer", "image-compressor", "favicon-generator", "image-format-converter"],
    published: true,
    processingMode: "browser",
    seoTitle: "Online Image Cropper — Free 1:1, 16:9, 4:3 & Custom Browser Crop Tool",
    seoDescription:
      "Crop JPG, PNG, and WebP images cleanly using preset aspect ratios (1:1, 16:9, 4:3, 4:5) or custom bounds entirely inside your browser with instant download.",
    introduction:
      "Frame portraits, trim screenshots, or cut widescreen banners cleanly using exact visual bounds and ratio presets — with zero server upload and crisp lossless Canvas extraction.",
    howToUse: [
      "Upload a local image.",
      "Choose an aspect preset (Free, 1:1, 16:9, 4:3, 4:5) and adjust crop position and size visually.",
      "Click Export Cropped Image to save as PNG, WebP, or JPEG.",
    ],
    features: [
      "Visual overlay preview highlighting the exact kept frame",
      "1-click center-fit aspect presets (1:1 Avatar, 16:9 Banner, 4:3 Editorial, 4:5 Portrait)",
      "Precision pixel readout and format choice (PNG/WebP/JPEG)",
    ],
    faq: [
      {
        question: "Does cropping reduce image quality?",
        answer:
          "Exporting as PNG extracts the cropped pixels losslessly; exporting as WebP or JPEG lets you control compression quality.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "image-format-converter",
    slug: "image-format-converter",
    title: "Image Format Converter (JPG, PNG & WebP)",
    shortTitle: "Image Converter",
    shortDescription:
      "Convert JPG to PNG, PNG to JPG, JPG/PNG to WebP, and WebP to PNG/JPG directly in your browser.",
    description:
      "Universal browser-side image format converter supporting JPG, PNG, and WebP conversions with quality tuning and custom background matte color when converting transparent PNG/WebP to JPG.",
    category: "image-tools",
    engineGroup: "image",
    icon: "Image",
    keywords: [
      "image format converter",
      "jpg to png converter",
      "png to jpg converter",
      "jpg to webp converter",
      "png to webp converter",
      "webp to png converter",
      "webp to jpg converter",
    ],
    synonyms: ["convert image to webp", "change webp into png", "save png as jpeg"],
    relatedTools: ["image-compressor", "image-resizer", "image-base64-converter", "favicon-generator"],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Image Format Converter — JPG, PNG & WebP Online (100% Browser-Side)",
    seoDescription:
      "Convert between JPG, PNG, and WebP online for free directly inside your browser. Choose quality, set transparent-to-JPG background color, and download instantly.",
    introduction:
      "Need to turn downloaded `.webp` assets into `.png` for a slide deck, or convert heavy `.png` screenshots into fast `.webp` for Next.js? Convert effortlessly between JPG, PNG, and WebP with zero server round-trips.",
    howToUse: [
      "Drop or choose any JPG, PNG, WebP, GIF, or SVG image.",
      "Select Target Format (WebP, PNG, or JPEG), quality level, and background matte color (used when converting transparent images to JPEG).",
      "Inspect file size comparison and download immediately.",
    ],
    features: [
      "Supports all directions: JPG ↔ PNG ↔ WebP (plus SVG/BMP input → PNG/WebP/JPG)",
      "Custom background matte color picker so transparent PNGs never turn ugly black in JPEG",
      "Instant file size comparison showing savings or expansion",
    ],
    limitations: "JPEG does not support alpha transparency; transparent areas are filled with your chosen matte color.",
    faq: [
      {
        question: "Why did my transparent PNG get a colored background when converted to JPG?",
        answer:
          "The JPEG format does not support transparency. Use the Matte Background picker (default white or dark) to control the fill color, or choose PNG/WebP to preserve transparency.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "image-base64-converter",
    slug: "image-base64-converter",
    title: "Image to Base64 & Base64 to Image Converter",
    shortTitle: "Image ↔ Base64",
    shortDescription:
      "Convert images into Data URI / CSS / HTML Base64 strings, or preview & download Base64 image strings.",
    description:
      "Encode local images into copyable Data URIs (`data:image/...;base64,...`), raw Base64, CSS `background-image`, or HTML `<img>` tags — and decode pasted Base64 strings back into downloadable image files.",
    category: "image-tools",
    engineGroup: "image",
    icon: "Binary",
    keywords: [
      "image to base64 converter",
      "base64 to image converter",
      "data uri generator",
      "decode base64 image",
    ],
    synonyms: ["convert png to data url", "preview base64 photo"],
    relatedTools: ["base64-encoder-decoder", "image-format-converter", "image-compressor"],
    published: true,
    processingMode: "browser",
    seoTitle: "Image to Base64 & Base64 to Image Converter Online (Data URI)",
    seoDescription:
      "Convert images to Base64 Data URIs, CSS background snippets, or HTML img tags — and decode Base64 strings back into previewable downloadable images locally.",
    introduction:
      "Inlining tiny icons into HTML emails, debugging API responses that return Base64 avatars, or embedding SVG/PNG data URLs in CSS takes one drop or paste — completely client-side.",
    howToUse: [
      "In Image → Base64, drop an image to generate Data URI, Raw Base64, CSS `url()`, and HTML `<img>` outputs.",
      "Switch to Base64 → Image, paste any Data URI or raw Base64 image payload, preview it live, and download the decoded file.",
    ],
    features: [
      "Generates Data URI, Raw Base64, CSS, and HTML `<img>` snippets simultaneously",
      "Auto-detects PNG/JPEG/WebP/GIF/SVG magic signatures when decoding raw Base64 without a `data:` prefix",
      "Shows byte size overhead (+33% Base64 expansion warning for large files)",
    ],
    faq: [
      {
        question: "Should I Base64-inline large hero images in HTML/CSS?",
        answer:
          "No — Base64 increases payload size by ~33% and prevents separate browser image caching. Reserve Base64 Data URIs for tiny icons (<4 KB) or email/API transport.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "favicon-generator",
    slug: "favicon-generator",
    title: "Favicon Generator (PNG Set + Multi-Size .ICO)",
    shortTitle: "Favicon Generator",
    shortDescription:
      "Generate crisp 16×16, 32×32, 180×180 Apple Touch, 512×512 PWA PNGs & real .ICO favicons from an image or initials.",
    description:
      "Upload a logo or design a clean monogram favicon with custom colors, border radius, and font — then download standards-compliant `.ico` (multi-size 16px+32px) and individual PNG icons plus copyable `<head>` HTML tags.",
    category: "image-tools",
    engineGroup: "image",
    icon: "Sparkles",
    keywords: [
      "favicon generator",
      "ico converter",
      "apple touch icon generator",
      "monogram favicon maker",
    ],
    synonyms: ["make favicon.ico online", "create website tab icon"],
    relatedTools: ["image-resizer", "image-cropper", "open-graph-twitter-preview"],
    isNew: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Favicon Generator Online — Multi-Size .ICO, Apple Touch & PWA Icons",
    seoDescription:
      "Create real multi-size `favicon.ico` (16px + 32px), Apple Touch Icon (180×180), and Android/PWA PNG icons from any logo or monogram directly in your browser.",
    introduction:
      "Every professional web app needs crisp favicons across desktop browser tabs, iOS Home Screen bookmarks, and PWA manifests. Upload your brand mark — or craft a clean text monogram — and export a genuine multi-resolution `.ico` binary plus PNG sizes and `<link>` HTML.",
    howToUse: [
      "Choose Upload Logo Image or Monogram Text mode (customize initials, background/text colors, and corner radius).",
      "Preview how your favicon looks across 16px browser tab, 32px retina tab, 180px iOS icon, and 512px PWA icon.",
      "Download `favicon.ico`, individual PNGs, and copy the ready-to-paste HTML `<link>` tags.",
    ],
    features: [
      "Generates genuine binary `.ico` files embedding crisp 16×16 and 32×32 PNG frames",
      "Exports 16×16, 32×32, 180×180 (`apple-touch-icon`), and 512×512 PNG icons",
      "Includes built-in Monogram studio for instant text-based brand icons",
    ],
    faq: [
      {
        question: "Which favicon files do modern Next.js sites actually need?",
        answer:
          "At minimum `favicon.ico` (32×32), an SVG or 32×32 PNG icon, a 180×180 `apple-touch-icon.png`, and 192×192 / 512×512 PNGs for web manifests.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "qr-code-generator",
    slug: "qr-code-generator",
    title: "QR Code Generator & QR Code Reader",
    shortTitle: "QR Code Studio",
    shortDescription:
      "Generate customizable PNG & SVG QR codes for URLs, Wi-Fi, email & text — or decode QR images locally.",
    description:
      "Create crisp, standards-compliant QR codes with custom foreground/background colors, size, quiet-zone margin, and error correction (`L/M/Q/H`), downloadable as high-res PNG or lossless vector SVG — plus a built-in browser QR image reader.",
    category: "image-tools",
    engineGroup: "image",
    icon: "QrCode",
    keywords: [
      "qr code generator",
      "qr code reader",
      "qr code generator for urls",
      "svg qr code maker",
      "wifi qr code generator",
    ],
    synonyms: ["make qr code for website", "scan qr from image", "download vector qr"],
    relatedTools: ["utm-link-builder", "url-encoder-decoder", "image-format-converter"],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Free QR Code Generator (PNG & SVG) & Online QR Code Reader",
    seoDescription:
      "Generate crisp customizable QR codes for URLs, text, Wi-Fi, and email with PNG and vector SVG downloads, plus decode QR code images locally in your browser.",
    introduction:
      "Unlike SaaS QR generators that wrap your link inside expiring tracking redirects, this tool encodes your exact URL, Wi-Fi config, or text directly into a permanent, static QR code with zero expiration — downloadable in crisp PNG or infinite-resolution SVG.",
    howToUse: [
      "Pick a content type (URL / Text, Wi-Fi Network, or Email) and enter your payload.",
      "Customize Foreground/Background colors, pixel size, and Error Correction Level (`M` or `H` for printed materials).",
      "Download PNG or SVG — or switch to the Read QR Image tab to decode any uploaded QR screenshot locally.",
    ],
    features: [
      "Static, permanent QR codes — no tracking redirects, never expire",
      "High-resolution PNG and lossless vector SVG export",
      "Configurable Error Correction (`L` 7%, `M` 15%, `Q` 25%, `H` 30%) and contrast warning",
      "Built-in browser QR Code Reader powered by `jsQR` (no camera or server upload needed)",
    ],
    limitations:
      "Always keep strong foreground-to-background contrast (dark modules on a light background) so mobile cameras scan reliably.",
    faq: [
      {
        question: "Do QR codes generated here ever expire?",
        answer:
          "Never. Your exact URL or text is encoded directly inside the QR matrix with no third-party shortener or paywall in between.",
      },
      {
        question: "Which error correction level should I choose for print?",
        answer:
          "Level `M` (15%) is ideal for screens and standard print; choose `Q` (25%) or `H` (30%) for outdoor posters or packaging prone to scuffs.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "color-picker-converter",
    slug: "color-picker-converter",
    title: "Color Picker, Code Converter & WCAG Contrast Checker",
    shortTitle: "Color & Contrast Tool",
    shortDescription:
      "Convert HEX, RGB, HSL & CMYK colors, sample pixels from images, and check WCAG 2.2 AA/AAA contrast.",
    description:
      "All-in-one color engineering studio: convert live across HEX, RGB, HSL, and CMYK, sample exact pixel hex codes by clicking any uploaded image, generate tint/shade palettes, and verify WCAG 2.2 AA/AAA text contrast ratios.",
    category: "image-tools",
    engineGroup: "image",
    icon: "Pipette",
    keywords: [
      "color picker",
      "color code converter",
      "hex to rgb",
      "color contrast checker",
      "wcag contrast checker",
    ],
    synonyms: ["pick color from image", "rgb to hsl converter", "check text accessibility contrast"],
    relatedTools: ["css-generator", "favicon-generator", "image-compressor"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Color Picker, HEX/RGB/HSL/CMYK Converter & WCAG 2.2 Contrast Checker",
    seoDescription:
      "Convert HEX, RGB, HSL, and CMYK colors, sample hex colors directly from any uploaded image, generate tonal shades, and verify WCAG 2.2 AA/AAA contrast ratios.",
    introduction:
      "Consistent design systems require exact color conversions and accessible text contrast. Convert colors across web & print spaces, pick exact pixels off a reference screenshot, and validate WCAG 2.2 AA (4.5:1) and AAA (7:1) readability.",
    howToUse: [
      "Pick a color or enter any HEX, RGB, or HSL value to update all formats and the 9-step shade ramp.",
      "Switch to WCAG Contrast Checker to verify foreground text against any background color.",
      "Switch to Pick From Image to drop a screenshot and click anywhere on it to capture exact pixel hex codes.",
    ],
    features: [
      "Live bidirectional HEX, RGB, HSL, and CMYK conversion",
      "WCAG 2.2 relative-luminance contrast ratio calculator with AA/AAA pass badges",
      "Interactive image pixel eyedropper running 100% on HTML5 Canvas",
    ],
    formulaOrDetails:
      "WCAG Contrast Ratio = `(L1 + 0.05) / (L2 + 0.05)`, where `L1` and `L2` are linearized sRGB relative luminances of the lighter and darker colors.",
    faq: [
      {
        question: "What contrast ratio is required for WCAG AA body text?",
        answer:
          "WCAG 2.2 AA requires at least `4.5:1` for normal body text and `3.0:1` for large text (18pt / 24px regular or 14pt / 18.67px bold).",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "image-metadata-viewer",
    slug: "image-metadata-viewer",
    title: "Image Metadata & EXIF Viewer + Privacy Stripper",
    shortTitle: "Image Metadata & EXIF",
    shortDescription:
      "Inspect JPEG EXIF camera/date/GPS tags and PNG/WebP metadata locally — and strip metadata cleanly.",
    description:
      "Read file details, pixel dimensions, color depth, and embedded JPEG EXIF tags (camera make/model, capture date, orientation, software, GPS tag presence) 100% locally — plus re-export a clean metadata-stripped copy.",
    category: "image-tools",
    engineGroup: "image",
    icon: "ScanEye",
    keywords: [
      "image metadata viewer",
      "exif viewer online",
      "remove exif data",
      "strip photo metadata",
    ],
    synonyms: ["check photo gps location", "inspect camera info in jpg", "clean photo exif"],
    relatedTools: ["image-compressor", "image-format-converter", "image-resizer"],
    isNew: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Image Metadata & EXIF Viewer + Metadata Stripper Online (Private)",
    seoDescription:
      "Inspect JPEG EXIF camera, date, software, and GPS metadata locally in your browser without uploading photos, and download a clean metadata-stripped copy in one click.",
    introduction:
      "Photos shot on smartphones often embed exact GPS coordinates, device model, and timestamps inside EXIF headers. Inspect what metadata is embedded in your image privately in-browser and export a clean stripped version before publishing online.",
    howToUse: [
      "Drop or select any JPEG, PNG, or WebP file.",
      "Review file properties, pixel dimensions, and parsed JPEG EXIF tags (Make, Model, DateTime, Orientation, Software, GPS IFD flag).",
      "Click Download Clean Copy (Metadata Stripped) to re-encode without EXIF/IPTC headers.",
    ],
    features: [
      "Pure binary `DataView` JPEG APP1/EXIF parser running 100% locally",
      "Flags GPS IFD tag presence clearly for privacy verification",
      "One-click metadata stripper exporting a fresh Canvas-encoded copy",
    ],
    limitations:
      "Parses standard TIFF-structured JPEG EXIF tags (IFD0/ExifIFD/GPS pointer). Proprietary RAW camera maker-notes and XMP sidecars are not expanded in full.",
    faq: [
      {
        question: "Does downloading a stripped copy remove GPS coordinates?",
        answer:
          "Yes. Re-drawing the decoded pixels onto an HTML5 Canvas and exporting a new file discards all EXIF, GPS, IPTC, and XMP metadata segments.",
      },
    ],
    lastUpdated: UPDATED,
  },

  // =========================================================================
  // WEB & SEO TOOLS (8)
  // =========================================================================
  {
    id: "serp-meta-preview",
    slug: "serp-meta-preview",
    title: "Google SERP, Meta Title & Description Length Checker",
    shortTitle: "Google SERP Preview",
    shortDescription:
      "Preview desktop & mobile Google snippets with pixel-width estimation and copy clean meta tags.",
    description:
      "Test how your page title, breadcrumb URL, and meta description appear in Google Desktop and Mobile search results using real character and pixel-width estimates — plus export ready-to-paste HTML `<title>` and `<meta>` tags.",
    category: "web-tools",
    engineGroup: "web-seo",
    icon: "Search",
    keywords: [
      "serp preview tool",
      "meta title length checker",
      "meta description checker",
      "website title preview",
      "html meta tag generator",
    ],
    synonyms: ["google snippet simulator", "check seo title pixel width", "preview google result"],
    relatedTools: [
      "open-graph-twitter-preview",
      "schema-markup-generator",
      "html-seo-analyzer",
      "slug-generator",
    ],
    popular: true,
    featured: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Google SERP Preview Tool — Meta Title & Description Pixel Length Checker",
    seoDescription:
      "Preview your page title, URL, and meta description in Google Desktop and Mobile search results with pixel-width gauges and copyable HTML meta tags.",
    introduction:
      "Google truncates titles based on rendered pixel width (~580–600px on desktop), not strictly character count (`W` is much wider than `i`). Measure approximate pixel width, preview Desktop & Mobile snippets live, and copy clean HTML tags.",
    howToUse: [
      "Enter your Page Title, Canonical URL, and Meta Description.",
      "Toggle Desktop vs. Mobile SERP preview and watch pixel/character progress indicators.",
      "Copy the generated `<title>`, `<meta name=\"description\">`, and `<link rel=\"canonical\">` HTML block.",
    ],
    features: [
      "Desktop and Mobile Google snippet simulations with realistic truncation",
      "Canvas-measured font pixel-width estimation alongside character count bars",
      "Instant copyable HTML `<head>` meta tag block",
    ],
    limitations:
      "This is a client-side snippet simulator based on current Google SERP typography norms; Google may dynamically rewrite titles or descriptions depending on a user's specific search query.",
    faq: [
      {
        question: "What is the recommended length for an SEO title and meta description?",
        answer:
          "Aim for 50–60 characters (~580px) for page titles and 140–160 characters (~920px desktop / ~680px mobile) for meta descriptions so key messaging avoids truncation.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "open-graph-twitter-preview",
    slug: "open-graph-twitter-preview",
    title: "Open Graph & Twitter/X Card Preview + Generator",
    shortTitle: "OG & Twitter Card",
    shortDescription:
      "Preview LinkedIn, Facebook & X/Twitter link share cards and generate complete OG/Twitter meta tags.",
    description:
      "Design and preview how your URL looks when shared on LinkedIn, Facebook, WhatsApp, and X/Twitter (`summary_large_image` and `summary`), and generate complete copy-ready `<meta property=\"og:*\">` and `<meta name=\"twitter:*\">` tags.",
    category: "web-tools",
    engineGroup: "web-seo",
    icon: "Share2",
    keywords: [
      "open graph preview tool",
      "twitter card preview tool",
      "og meta tag generator",
      "social share card preview",
    ],
    synonyms: ["linkedin link preview tester", "generate og image meta tags"],
    relatedTools: ["serp-meta-preview", "image-resizer", "schema-markup-generator", "utm-link-builder"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "Open Graph & Twitter/X Card Preview + Meta Tag Generator Online",
    seoDescription:
      "Preview how your links look on LinkedIn, Facebook, and X/Twitter (`summary_large_image`) and generate clean Open Graph and Twitter Card HTML meta tags.",
    introduction:
      "A sharp Open Graph card dramatically boosts click-through rates when sharing articles or portfolio links on LinkedIn and X. Preview your title, description, and 1200×630 image live and copy valid HTML tags.",
    howToUse: [
      "Fill in Page Title, Description, Canonical URL, Site Name, and an Image URL (or preview a local image file).",
      "Inspect LinkedIn/Facebook Open Graph card and X/Twitter Large Card previews side by side.",
      "Copy the generated HTML `<meta>` tags into your site's `<head>` or Next.js Metadata API.",
    ],
    features: [
      "Live LinkedIn/Facebook OG card AND X/Twitter (`summary_large_image` / `summary`) previews",
      "Supports previewing either an external image URL or a local uploaded OG banner",
      "Generates complete, cleanly escaped HTML `<meta>` tags",
    ],
    faq: [
      {
        question: "What image size works best for both Open Graph and Twitter Cards?",
        answer:
          "1200 × 630 pixels (1.91:1 aspect ratio) under 1 MB in PNG, WebP, or JPG format renders cleanly across LinkedIn, Facebook, X/Twitter, Slack, and WhatsApp.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "robots-txt-generator",
    slug: "robots-txt-generator",
    title: "Robots.txt Generator",
    shortTitle: "Robots.txt Generator",
    shortDescription:
      "Build standards-compliant `robots.txt` rules for Googlebot, Bingbot, AI crawlers & sitemap declarations.",
    description:
      "Configure `User-agent` rules, `Allow`/`Disallow` paths, optional AI-bot directives (`GPTBot`, `CCBot`), and XML Sitemap links to generate a clean, copyable or downloadable `robots.txt` file.",
    category: "web-tools",
    engineGroup: "web-seo",
    icon: "Bot",
    keywords: ["robots.txt generator", "create robots txt", "seo robots file builder"],
    synonyms: ["block /admin in robots.txt", "allow googlebot disallow gptbot"],
    relatedTools: ["sitemap-xml-generator", "serp-meta-preview", "http-header-status-checker"],
    published: true,
    processingMode: "browser",
    seoTitle: "Robots.txt Generator Online — Crawler Rules & Sitemap Builder",
    seoDescription:
      "Generate a clean, valid `robots.txt` file with Allow/Disallow paths, crawler-specific rules (Googlebot, Bingbot, GPTBot), and Sitemap directives.",
    introduction:
      "One accidental `Disallow: /` in `robots.txt` can de-index an entire website. Compose clear crawler rules visually with instant syntax preview and safety warnings before deploying.",
    howToUse: [
      "Add or edit crawler rule groups (default `*` for all bots, plus optional specific bots).",
      "List Disallow paths (e.g. `/admin/`, `/api/`) and Allow paths, and add your full `https://.../sitemap.xml` URL.",
      "Copy or download `robots.txt` for your domain root.",
    ],
    features: [
      "Multi-agent rule editor with presets (Standard Next.js/SaaS, Block AI Scrapers, Staging No-Crawl)",
      "Safety warning whenever `Disallow: /` is active on `User-agent: *`",
      "Instant copy and `robots.txt` file download",
    ],
    limitations:
      "`robots.txt` guides compliant crawlers on crawling, not authentication — never rely on `robots.txt` to secure private routes; always enforce server-side auth and `noindex` headers.",
    faq: [
      {
        question: "Does blocking a page in robots.txt guarantee it won't appear in Google?",
        answer:
          "Not always — if external sites link to it, Google may index the URL without crawling its content. To keep a page out of search results, return a `noindex` meta tag or `X-Robots-Tag: noindex` header.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "sitemap-xml-generator",
    slug: "sitemap-xml-generator",
    title: "XML Sitemap Generator",
    shortTitle: "Sitemap XML Generator",
    shortDescription:
      "Convert a list of URLs into a valid sitemaps.org `sitemap.xml` with lastmod, changefreq & priority.",
    description:
      "Paste your site's canonical URLs to generate a properly XML-escaped, UTF-8 `sitemap.xml` ready for Google Search Console and Bing Webmaster Tools — with duplicate removal and URL validation.",
    category: "web-tools",
    engineGroup: "web-seo",
    icon: "Map",
    keywords: ["sitemap xml generator", "create sitemap.xml", "xml sitemap builder online"],
    synonyms: ["generate google sitemap from urls", "make sitemap file"],
    relatedTools: ["robots-txt-generator", "serp-meta-preview", "schema-markup-generator"],
    published: true,
    processingMode: "browser",
    seoTitle: "XML Sitemap Generator Online — Build Valid sitemap.xml for Search Console",
    seoDescription:
      "Generate a valid sitemaps.org `sitemap.xml` from your URL list with automatic deduplication, XML escaping, `lastmod` dates, and instant file download.",
    introduction:
      "Need a quick static `sitemap.xml` for a landing page, documentation bundle, or migration test? Paste your canonical HTTPS URLs, set optional `<lastmod>` dates, validate syntax, and download immediately.",
    howToUse: [
      "Paste one full URL per line (`https://example.com/...`).",
      "Choose whether to include `<lastmod>`, `<changefreq>`, and `<priority>` tags.",
      "Review valid vs. skipped URLs and copy or download `sitemap.xml`.",
    ],
    features: [
      "Strict `http://` / `https://` URL validation and automatic duplicate removal",
      "Proper XML entity escaping for query characters (`&` → `&amp;`)",
      "Standards-compliant `sitemaps.org/schemas/sitemap/0.9` output",
    ],
    limitations:
      "Generates sitemaps from URLs you supply (it does not crawl websites automatically). Standard sitemaps allow up to 50,000 URLs per file.",
    faq: [
      {
        question: "Does Google still use `<priority>` and `<changefreq>` in sitemaps?",
        answer:
          "Google ignores `<priority>` and `<changefreq>`, but actively uses `<lastmod>` when it accurately reflects meaningful page updates.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "schema-markup-generator",
    slug: "schema-markup-generator",
    title: "JSON-LD Schema Markup Generator",
    shortTitle: "JSON-LD Schema Generator",
    shortDescription:
      "Generate valid Schema.org JSON-LD scripts for Person, Organization, Article, FAQ, Breadcrumb & SoftwareApp.",
    description:
      "Build clean, validated Schema.org JSON-LD `<script type=\"application/ld+json\">` blocks for Person, Organization, BlogPosting/Article, FAQPage, BreadcrumbList, and SoftwareApplication.",
    category: "web-tools",
    engineGroup: "web-seo",
    icon: "Braces",
    keywords: [
      "schema markup generator",
      "json-ld generator",
      "structured data generator",
      "faq schema generator",
      "person schema generator",
    ],
    synonyms: ["create google rich snippet json-ld", "schema.org builder"],
    relatedTools: ["serp-meta-preview", "open-graph-twitter-preview", "json-formatter", "html-seo-analyzer"],
    popular: true,
    published: true,
    processingMode: "browser",
    seoTitle: "JSON-LD Schema Markup Generator — Person, Article, FAQ & Organization",
    seoDescription:
      "Generate valid Schema.org JSON-LD structured data for Person, Organization, Article, FAQPage, BreadcrumbList, and SoftwareApplication. Copy ready `<script>` tags.",
    introduction:
      "Structured data helps Google connect your pages to verified real-world entities (authors, organizations, software apps, and breadcrumbs). Build clean JSON-LD markup without syntax typos and verify it directly in Google's Rich Results Test.",
    howToUse: [
      "Pick a Schema.org type: Person, Organization, Article / BlogPosting, FAQPage, BreadcrumbList, or SoftwareApplication.",
      "Fill in only factual fields matching visible content on your target page.",
      "Copy either raw JSON-LD or the wrapped `<script type=\"application/ld+json\">` tag.",
    ],
    features: [
      "6 essential Schema.org templates covering personal brands, SaaS, blogs, and docs",
      "Omits blank optional properties automatically for crisp, clean output",
      "Escapes `<` safely (`\\u003c`) for secure inline script embedding",
    ],
    limitations:
      "Adding valid structured data makes a page eligible for rich results where supported, but Google decides display independently based on page quality and guidelines. Always match schema data to visible page content.",
    faq: [
      {
        question: "Where should JSON-LD schema be placed in HTML?",
        answer:
          "JSON-LD `<script type=\"application/ld+json\">` blocks can be placed inside `<head>` or `<body>` — Google recommends JSON-LD over Microdata or RDFa.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "utm-link-builder",
    slug: "utm-link-builder",
    title: "UTM Campaign Link Builder",
    shortTitle: "UTM Link Builder",
    shortDescription:
      "Build clean, lowercase GA4 campaign tracking URLs with channel presets and instant validation.",
    description:
      "Create consistent `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, and `utm_content` URLs for Google Analytics 4 attribution across LinkedIn, newsletters, YouTube, and ads.",
    category: "web-tools",
    engineGroup: "web-seo",
    icon: "Link2",
    keywords: [
      "utm link builder",
      "campaign url builder",
      "ga4 utm generator",
      "utm parameter builder",
    ],
    synonyms: ["track linkedin campaign url", "build google analytics link"],
    relatedTools: ["url-encoder-decoder", "qr-code-generator", "open-graph-twitter-preview"],
    published: true,
    processingMode: "browser",
    seoTitle: "UTM Link Builder Online — Clean GA4 Campaign URL Generator",
    seoDescription:
      "Create consistent Google Analytics 4 UTM tracking URLs with `utm_source`, `utm_medium`, and `utm_campaign`, channel presets, lowercase normalization, and validation.",
    introduction:
      "Inconsistent UTM tags (`LinkedIn` vs `linkedin`) fragment your Google Analytics 4 Acquisition reports. Build standardized, lowercase campaign URLs with channel presets aligned to GA4 Default Channel Grouping.",
    howToUse: [
      "Enter your destination URL (existing query parameters and `#hash` fragments are preserved safely).",
      "Pick a quick preset (LinkedIn Post, Email Newsletter, YouTube Bio, Google CPC) or fill Source, Medium, and Campaign.",
      "Copy the clean tracked URL (or send it straight into the QR Code Generator).",
    ],
    features: [
      "Preserves existing query parameters and URL fragments (`#section`)",
      "Optional lowercase + hyphen normalization preventing fragmented GA4 reports",
      "Channel presets aligned to GA4 Default Channel Grouping rules",
    ],
    faq: [
      {
        question: "Should I ever put UTM parameters on internal links inside my own website?",
        answer:
          "No. Using UTM parameters on internal links overwrites the visitor's original traffic source in Google Analytics and inflates session counts. Use UTMs strictly for inbound external links.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "html-seo-analyzer",
    slug: "html-seo-analyzer",
    title: "HTML Heading, Meta, Canonical & Link Inspector",
    shortTitle: "HTML SEO Inspector",
    shortDescription:
      "Paste HTML source to audit `<title>`, meta description, canonical URL, H1–H6 heading tree, links & word count.",
    description:
      "Inspect any page's HTML locally in your browser: extract `<title>`, meta description, robots & canonical tags, visualize the complete `H1`–`H6` heading outline with hierarchy warnings, count words, and list all links.",
    category: "web-tools",
    engineGroup: "web-seo",
    icon: "Code",
    keywords: [
      "heading structure checker",
      "canonical url checker",
      "website word counter",
      "html seo checker",
      "h1 h2 h3 outline checker",
    ],
    synonyms: ["inspect html meta tags", "check page heading hierarchy", "extract page links"],
    relatedTools: [
      "serp-meta-preview",
      "http-header-status-checker",
      "schema-markup-generator",
      "word-counter",
    ],
    published: true,
    processingMode: "browser",
    seoTitle: "HTML Heading Structure, Canonical & Meta Tag Inspector Online",
    seoDescription:
      "Paste HTML markup to inspect `<title>`, meta description, canonical link, robots directives, H1–H6 heading hierarchy, word count, and internal/external links locally.",
    introduction:
      "Quickly audit rendered HTML markup from view-source or a local dev build before shipping. Spot missing or multiple `<h1>` tags, skipped heading levels (`H1 → H4`), missing canonical links, or images lacking `alt` attributes.",
    howToUse: [
      "Paste raw HTML source (`Ctrl+U` View Source or component output) into the editor.",
      "Inspect extracted Title, Meta Description, Canonical URL, Robots tag, H1–H6 tree, Image alt coverage, and Link inventory.",
    ],
    features: [
      "Parses HTML safely using browser `DOMParser` (never executes embedded scripts)",
      "Flags missing/duplicate `<h1>` tags and skipped heading levels",
      "Checks `<img>` alt-text coverage, visible body word count, and `<a href>` inventory",
    ],
    limitations:
      "Analyzes the exact HTML markup you paste — it is a focused on-page HTML markup inspector, not a full multi-page site crawler or Core Web Vitals lab benchmark.",
    faq: [
      {
        question: "Why does heading hierarchy (H1 → H2 → H3) matter?",
        answer:
          "Logical heading nesting helps screen-reader users navigate sections cleanly and gives search engines a clear outline of your page's primary and supporting topics.",
      },
    ],
    lastUpdated: UPDATED,
  },
  {
    id: "http-header-status-checker",
    slug: "http-header-status-checker",
    title: "HTTP Header, Status & Redirect Chain Checker",
    shortTitle: "HTTP Header & Redirects",
    shortDescription:
      "Inspect live HTTP status codes, trace 301/302/308 redirect chains, latency & security headers safely.",
    description:
      "Enter any public `https://` or `http://` URL to inspect the live HTTP response status, trace every redirect hop (`301`/`302`/`307`/`308`), measure response latency, and review security & caching headers (HSTS, CSP, X-Robots-Tag, Cache-Control).",
    category: "web-tools",
    engineGroup: "web-seo",
    icon: "Activity",
    keywords: [
      "http header viewer",
      "website status checker",
      "redirect checker",
      "check 301 redirect chain",
      "security headers checker",
    ],
    synonyms: ["trace url redirects", "inspect response headers", "check http status code"],
    relatedTools: [
      "http-status-code-lookup",
      "html-seo-analyzer",
      "robots-txt-generator",
      "url-encoder-decoder",
    ],
    popular: true,
    isNew: true,
    published: true,
    processingMode: "server-hardened",
    seoTitle: "HTTP Header Viewer, Website Status & Redirect Chain Checker",
    seoDescription:
      "Check live HTTP status codes, trace 301/302/308 redirect chains hop by hop, measure response latency, and audit security & SEO headers (HSTS, CSP, X-Robots-Tag).",
    introduction:
      "Verify that `www` permanently redirects (`301`/`308`) to your canonical apex domain, confirm `X-Robots-Tag` or `Cache-Control` headers are live after deployment, and check core security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`).",
    howToUse: [
      "Enter any public `https://` or `http://` URL (e.g. `https://salmannizam.in`).",
      "Click Inspect URL to trace up to 6 redirect hops with status codes, latency, and response headers.",
      "Review the Security & SEO Header checklist on the final destination response.",
    ],
    features: [
      "Traces full redirect chains hop-by-hop (`301`, `302`, `307`, `308`) with latency per hop",
      "Audits key security & SEO headers (`HSTS`, `CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `X-Robots-Tag`, `Cache-Control`)",
      "Hardened server-side protection: DNS-level SSRF blocking, rate limiting, and strict timeouts",
    ],
    limitations:
      "Because browsers block cross-origin header inspection via CORS, this tool sends a lightweight server-side probe restricted strictly to public internet HTTP/HTTPS hosts (private IPs, localhost, and internal networks are blocked). Sites behind strict WAF/bot walls may return 403/429 to automated probes.",
    faq: [
      {
        question: "Why does this tool run on the server while most other tools run in the browser?",
        answer:
          "Browser CORS security policies prevent JavaScript from reading HTTP headers or redirect chains of arbitrary external websites. Our server endpoint runs with strict SSRF protection, rate limits, and zero URL logging.",
      },
      {
        question: "Why are redirect chains bad for SEO?",
        answer:
          "Multiple hops (e.g. `http://www.` → `https://www.` → `https://`) add mobile latency and dilute crawl efficiency. Aim for a single permanent 301/308 redirect straight to your canonical URL.",
      },
    ],
    lastUpdated: UPDATED,
  },
];
