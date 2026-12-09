"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import jsQR from "jsqr";
import { Download, Image as ImageIcon, ShieldCheck, Upload } from "lucide-react";
import {
  CopyButton,
  DownloadButton,
  INPUT_CLASS,
  LABEL_CLASS,
  MONO_TEXTAREA_CLASS,
  ResetButton,
  ToolAlert,
  ToolButton,
  ToolStat,
  ToolTabs,
} from "@/features/tools/components/ToolWorkspaceUi";
import { downloadBlob, formatBytes } from "@/features/tools/utils/clipboard";
import { trackToolEvent } from "@/features/tools/utils/analytics";

const MAX_IMAGE_BYTES = 25 * 1024 * 1024; // 25 MB client-side guard

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function validateImageFile(file: File | undefined): string | null {
  if (!file) return "No file selected.";
  if (!file.type.startsWith("image/") && !/\.(png|jpe?g|webp|gif|bmp|svg|ico)$/i.test(file.name)) {
    return "Please choose a valid image file (JPG, PNG, WebP, GIF, BMP, or SVG).";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `File exceeds the ${formatBytes(MAX_IMAGE_BYTES)} browser processing limit.`;
  }
  return null;
}

function loadImageFromFile(file: File): Promise<{ img: HTMLImageElement; objectUrl: string }> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => resolve({ img, objectUrl });
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Browser could not decode this image file."));
    };
    img.src = objectUrl;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Canvas export failed."));
      },
      mime,
      quality
    );
  });
}

function DropZone({
  onFile,
  accept = "image/*",
  label = "Drop an image here or click to browse",
  sub = "JPG, PNG, WebP · up to 25 MB · Processed 100% locally in your browser",
}: {
  onFile: (file: File) => void;
  accept?: string;
  label?: string;
  sub?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const f = e.dataTransfer.files?.[0];
        if (f) onFile(f);
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      className={`rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center cursor-pointer transition-colors ${
        dragging
          ? "border-copper bg-copper/10"
          : "border-border-dark bg-charcoal/70 hover:border-copper/60 hover:bg-charcoal"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
        }}
      />
      <Upload className="w-7 h-7 text-copper mx-auto mb-2.5" />
      <p className="text-sm font-medium text-ink-light">{label}</p>
      <p className="text-xs text-ink-light-muted mt-1">{sub}</p>
    </div>
  );
}

/* =========================================================================
 * 1. IMAGE COMPRESSOR
 * ========================================================================= */
function ImageCompressorTool() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState("");
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [quality, setQuality] = useState(80);
  const [format, setFormat] = useState<"image/webp" | "image/jpeg" | "image/png">("image/webp");
  const [maxWidth, setMaxWidth] = useState("");
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultUrl, setResultUrl] = useState("");
  const [outDims, setOutDims] = useState({ w: 0, h: 0 });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const imgRef = useRef<HTMLImageElement | null>(null);

  const recompress = useCallback(
    async (
      img: HTMLImageElement,
      targetMime: "image/webp" | "image/jpeg" | "image/png",
      q: number,
      capW: string
    ) => {
      setBusy(true);
      try {
        const cap = Number(capW);
        let tw = img.naturalWidth;
        let th = img.naturalHeight;
        if (cap > 0 && cap < tw) {
          th = Math.max(1, Math.round((th * cap) / tw));
          tw = Math.round(cap);
        }
        const canvas = document.createElement("canvas");
        canvas.width = tw;
        canvas.height = th;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas context unavailable.");
        if (targetMime === "image/jpeg") {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, tw, th);
        }
        ctx.drawImage(img, 0, 0, tw, th);
        const blob = await canvasToBlob(canvas, targetMime, q / 100);
        setResultBlob(blob);
        setOutDims({ w: tw, h: th });
        setResultUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
        setError("");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Compression failed.");
      } finally {
        setBusy(false);
      }
    },
    []
  );

  const handleFile = async (file: File) => {
    const err = validateImageFile(file);
    if (err) {
      setError(err);
      return;
    }
    try {
      const { img, objectUrl } = await loadImageFromFile(file);
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      imgRef.current = img;
      setSourceFile(file);
      setSourceUrl(objectUrl);
      setDims({ w: img.naturalWidth, h: img.naturalHeight });
      trackToolEvent("tool_use", { tool_slug: "image-compressor", tool_category: "image-tools" });
      await recompress(img, format, quality, maxWidth);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load image.");
    }
  };

  useEffect(() => {
    if (imgRef.current) {
      void recompress(imgRef.current, format, quality, maxWidth);
    }
  }, [format, quality, maxWidth, recompress]);

  useEffect(() => {
    return () => {
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const savingsPct =
    sourceFile && resultBlob ? ((sourceFile.size - resultBlob.size) / sourceFile.size) * 100 : 0;

  const ext = format === "image/webp" ? "webp" : format === "image/jpeg" ? "jpg" : "png";
  const baseName = sourceFile ? sourceFile.name.replace(/\.[^.]+$/, "") : "compressed";

  return (
    <div className="space-y-5">
      <DropZone onFile={(f) => void handleFile(f)} />
      {error ? <ToolAlert type="error" message={error} /> : null}

      {sourceFile ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-border-dark bg-charcoal">
            <div>
              <label className={LABEL_CLASS} htmlFor="comp-fmt">
                Output Format
              </label>
              <select
                id="comp-fmt"
                value={format}
                onChange={(e) => setFormat(e.target.value as "image/webp" | "image/jpeg" | "image/png")}
                className={INPUT_CLASS}
              >
                <option value="image/webp">WebP (Smallest · Supports Alpha)</option>
                <option value="image/jpeg">JPEG (Universal · Lossy)</option>
                <option value="image/png">PNG (Lossless)</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="comp-q">
                Quality ({quality}%) {format === "image/png" ? "· Lossless PNG" : ""}
              </label>
              <input
                id="comp-q"
                type="range"
                min={10}
                max={100}
                value={quality}
                disabled={format === "image/png"}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-copper mt-2"
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="comp-w">
                Max Width px (Optional)
              </label>
              <input
                id="comp-w"
                type="number"
                min={50}
                max={8000}
                value={maxWidth}
                onChange={(e) => setMaxWidth(e.target.value)}
                placeholder={`Original (${dims.w}px)`}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <ToolStat label="Original Size" value={formatBytes(sourceFile.size)} sub={`${dims.w} × ${dims.h} px`} />
            <ToolStat
              label="Compressed Size"
              value={resultBlob ? formatBytes(resultBlob.size) : busy ? "…" : "—"}
              sub={`${outDims.w} × ${outDims.h} px`}
              accent="copper"
            />
            <ToolStat
              label="Size Change"
              value={
                resultBlob
                  ? savingsPct >= 0
                    ? `-${savingsPct.toFixed(1)}%`
                    : `+${Math.abs(savingsPct).toFixed(1)}%`
                  : "—"
              }
              sub={savingsPct >= 0 ? "Saved" : "Larger than original"}
              accent={savingsPct >= 0 ? "teal" : "default"}
            />
            <ToolStat label="EXIF Metadata" value="Stripped" sub="Clean Canvas re-encode" />
          </div>

          <div className="flex flex-wrap gap-2.5 items-center">
            <ToolButton
              disabled={!resultBlob || busy}
              onClick={() => {
                if (resultBlob) {
                  downloadBlob(resultBlob, `${baseName}-compressed.${ext}`, {
                    toolSlug: "image-compressor",
                    category: "image-tools",
                  });
                }
              }}
            >
              <Download className="w-4 h-4" />
              <span>Download .{ext.toUpperCase()}</span>
            </ToolButton>
            <ResetButton
              onClick={() => {
                setSourceFile(null);
                setResultBlob(null);
                setMaxWidth("");
                setError("");
                imgRef.current = null;
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-border-dark bg-obsidian p-3 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">
                Original ({formatBytes(sourceFile.size)})
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sourceUrl} alt="Original preview" className="max-h-72 mx-auto rounded-lg object-contain" />
            </div>
            <div className="rounded-xl border border-border-dark bg-obsidian p-3 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-copper-light">
                Compressed ({resultBlob ? formatBytes(resultBlob.size) : "…"})
              </p>
              {resultUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={resultUrl} alt="Compressed preview" className="max-h-72 mx-auto rounded-lg object-contain" />
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

/* =========================================================================
 * 2. IMAGE RESIZER & DIMENSION CHECKER
 * ========================================================================= */
const RESIZE_PRESETS = [
  { label: "OG Social (1200×630)", w: 1200, h: 630 },
  { label: "Full HD (1920×1080)", w: 1920, h: 1080 },
  { label: "Square (1080×1080)", w: 1080, h: 1080 },
  { label: "Avatar (512×512)", w: 512, h: 512 },
  { label: "YouTube (1280×720)", w: 1280, h: 720 },
];

function ImageResizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [orig, setOrig] = useState({ w: 0, h: 0 });
  const [w, setW] = useState(0);
  const [h, setH] = useState(0);
  const [lockRatio, setLockRatio] = useState(true);
  const [format, setFormat] = useState<"image/png" | "image/webp" | "image/jpeg">("image/webp");
  const [quality, setQuality] = useState(88);
  const [error, setError] = useState("");
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFile = async (f: File) => {
    const err = validateImageFile(f);
    if (err) return setError(err);
    try {
      const { img, objectUrl } = await loadImageFromFile(f);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      imgRef.current = img;
      setFile(f);
      setPreviewUrl(objectUrl);
      setOrig({ w: img.naturalWidth, h: img.naturalHeight });
      setW(img.naturalWidth);
      setH(img.naturalHeight);
      setError("");
      trackToolEvent("tool_use", { tool_slug: "image-resizer", tool_category: "image-tools" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load image.");
    }
  };

  const handleWChange = (nextW: number) => {
    const clean = Math.max(1, Math.min(10000, Math.round(nextW || 1)));
    setW(clean);
    if (lockRatio && orig.w > 0) {
      setH(Math.max(1, Math.round((clean * orig.h) / orig.w)));
    }
  };

  const handleHChange = (nextH: number) => {
    const clean = Math.max(1, Math.min(10000, Math.round(nextH || 1)));
    setH(clean);
    if (lockRatio && orig.h > 0) {
      setW(Math.max(1, Math.round((clean * orig.w) / orig.h)));
    }
  };

  const handleExport = async () => {
    if (!imgRef.current || !file || w < 1 || h < 1) return;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable.");
      if (format === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, w, h);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(imgRef.current, 0, 0, w, h);
      const blob = await canvasToBlob(canvas, format, quality / 100);
      const ext = format === "image/webp" ? "webp" : format === "image/jpeg" ? "jpg" : "png";
      const base = file.name.replace(/\.[^.]+$/, "");
      downloadBlob(blob, `${base}-${w}x${h}.${ext}`, {
        toolSlug: "image-resizer",
        category: "image-tools",
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Resize export failed.");
    }
  };

  const ratioDiv = orig.w && orig.h ? gcd(orig.w, orig.h) : 1;

  return (
    <div className="space-y-5">
      <DropZone onFile={(f) => void handleFile(f)} label="Drop an image to inspect dimensions & resize" />
      {error ? <ToolAlert type="error" message={error} /> : null}

      {file ? (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <ToolStat label="Native Dimensions" value={`${orig.w} × ${orig.h}`} sub="Pixels (W × H)" accent="copper" />
            <ToolStat label="Aspect Ratio" value={`${orig.w / ratioDiv}:${orig.h / ratioDiv}`} sub={(orig.w / (orig.h || 1)).toFixed(2)} />
            <ToolStat label="Megapixels" value={`${((orig.w * orig.h) / 1_000_000).toFixed(2)} MP`} sub={file.type || "Image"} />
            <ToolStat label="File Size" value={formatBytes(file.size)} sub={file.name.slice(0, 22)} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 rounded-xl border border-border-dark bg-charcoal">
            <div className="md:col-span-3">
              <label className={LABEL_CLASS} htmlFor="res-w">Target Width (px)</label>
              <input id="res-w" type="number" min={1} max={10000} value={w} onChange={(e) => handleWChange(Number(e.target.value))} className={INPUT_CLASS} />
            </div>
            <div className="md:col-span-3">
              <label className={LABEL_CLASS} htmlFor="res-h">Target Height (px)</label>
              <input id="res-h" type="number" min={1} max={10000} value={h} onChange={(e) => handleHChange(Number(e.target.value))} className={INPUT_CLASS} />
            </div>
            <div className="md:col-span-3">
              <label className={LABEL_CLASS} htmlFor="res-fmt">Format</label>
              <select id="res-fmt" value={format} onChange={(e) => setFormat(e.target.value as "image/png" | "image/webp" | "image/jpeg")} className={INPUT_CLASS}>
                <option value="image/webp">WebP</option>
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPEG</option>
              </select>
            </div>
            <div className="md:col-span-3 flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-xs text-ink-light cursor-pointer">
                <input type="checkbox" checked={lockRatio} onChange={(e) => setLockRatio(e.target.checked)} className="accent-copper w-4 h-4" />
                <span>Lock Aspect Ratio</span>
              </label>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className={LABEL_CLASS}>Quick Percentage Scale &amp; Social Presets</p>
            <div className="flex flex-wrap gap-2">
              {[25, 50, 75, 100].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => {
                    setW(Math.max(1, Math.round((orig.w * pct) / 100)));
                    setH(Math.max(1, Math.round((orig.h * pct) / 100)));
                  }}
                  className="px-3 py-1.5 rounded-lg border border-border-dark bg-charcoal text-xs font-mono text-ink-light-muted hover:text-copper-light hover:border-copper/60 cursor-pointer"
                >
                  {pct}%
                </button>
              ))}
              {RESIZE_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setLockRatio(false);
                    setW(p.w);
                    setH(p.h);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-border-dark bg-surface text-xs text-ink-light-muted hover:text-ink-light hover:border-copper/60 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {format !== "image/png" ? (
            <div className="max-w-xs">
              <label className={LABEL_CLASS} htmlFor="res-q">Export Quality ({quality}%)</label>
              <input id="res-q" type="range" min={20} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="w-full accent-copper" />
            </div>
          ) : null}

          <div className="flex flex-wrap gap-3 items-center">
            <ToolButton onClick={() => void handleExport()}>
              <Download className="w-4 h-4" />
              <span>Download Resized ({w} × {h})</span>
            </ToolButton>
            <ResetButton onClick={() => { setW(orig.w); setH(orig.h); setLockRatio(true); }} label="Reset Dimensions" />
          </div>

          <div className="rounded-xl border border-border-dark bg-obsidian p-4 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={previewUrl} alt="Source image preview" className="max-h-72 mx-auto rounded-lg object-contain" />
          </div>
        </>
      ) : null}
    </div>
  );
}

/* =========================================================================
 * 3. INTERACTIVE IMAGE CROPPER
 * ========================================================================= */
function ImageCropperTool() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [nat, setNat] = useState({ w: 0, h: 0 });
  const [crop, setCrop] = useState({ x: 0, y: 0, w: 100, h: 100 }); // percentages 0-100
  const [format, setFormat] = useState<"image/png" | "image/webp" | "image/jpeg">("image/png");
  const [error, setError] = useState("");
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFile = async (f: File) => {
    const err = validateImageFile(f);
    if (err) return setError(err);
    try {
      const { img, objectUrl } = await loadImageFromFile(f);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      imgRef.current = img;
      setFile(f);
      setPreviewUrl(objectUrl);
      setNat({ w: img.naturalWidth, h: img.naturalHeight });
      setCrop({ x: 10, y: 10, w: 80, h: 80 });
      setError("");
      trackToolEvent("tool_use", { tool_slug: "image-cropper", tool_category: "image-tools" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load image.");
    }
  };

  const applyAspect = (ratio: number | null) => {
    if (!nat.w || !nat.h) return;
    if (ratio === null) {
      setCrop({ x: 0, y: 0, w: 100, h: 100 });
      return;
    }
    // Maximize centered crop matching pixel aspect ratio
    let cw = nat.w;
    let ch = cw / ratio;
    if (ch > nat.h) {
      ch = nat.h;
      cw = ch * ratio;
    }
    const wp = (cw / nat.w) * 100;
    const hp = (ch / nat.h) * 100;
    setCrop({
      x: Math.round(((100 - wp) / 2) * 10) / 10,
      y: Math.round(((100 - hp) / 2) * 10) / 10,
      w: Math.round(wp * 10) / 10,
      h: Math.round(hp * 10) / 10,
    });
  };

  const pxCrop = useMemo(() => {
    const sx = Math.round((crop.x / 100) * nat.w);
    const sy = Math.round((crop.y / 100) * nat.h);
    const sw = Math.max(1, Math.round((crop.w / 100) * nat.w));
    const sh = Math.max(1, Math.round((crop.h / 100) * nat.h));
    return { sx, sy, sw: Math.min(sw, nat.w - sx), sh: Math.min(sh, nat.h - sy) };
  }, [crop, nat]);

  const handleExport = async () => {
    if (!imgRef.current || !file || pxCrop.sw < 1 || pxCrop.sh < 1) return;
    const canvas = document.createElement("canvas");
    canvas.width = pxCrop.sw;
    canvas.height = pxCrop.sh;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (format === "image/jpeg") {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, pxCrop.sw, pxCrop.sh);
    }
    ctx.drawImage(
      imgRef.current,
      pxCrop.sx,
      pxCrop.sy,
      pxCrop.sw,
      pxCrop.sh,
      0,
      0,
      pxCrop.sw,
      pxCrop.sh
    );
    const blob = await canvasToBlob(canvas, format, 0.92);
    const ext = format === "image/webp" ? "webp" : format === "image/jpeg" ? "jpg" : "png";
    downloadBlob(blob, `${file.name.replace(/\.[^.]+$/, "")}-crop-${pxCrop.sw}x${pxCrop.sh}.${ext}`, {
      toolSlug: "image-cropper",
      category: "image-tools",
    });
  };

  return (
    <div className="space-y-5">
      <DropZone onFile={(f) => void handleFile(f)} label="Drop an image to crop locally" />
      {error ? <ToolAlert type="error" message={error} /> : null}

      {file ? (
        <>
          <div className="flex flex-wrap gap-2 items-center">
            {[
              { label: "Full (Reset)", ratio: null },
              { label: "1:1 Avatar", ratio: 1 },
              { label: "16:9 Banner", ratio: 16 / 9 },
              { label: "4:3 Editorial", ratio: 4 / 3 },
              { label: "4:5 Portrait", ratio: 4 / 5 },
              { label: "1.91:1 OG Card", ratio: 1200 / 630 },
            ].map((p) => (
              <ToolButton key={p.label} variant="secondary" onClick={() => applyAspect(p.ratio)} className="text-xs px-3 py-1.5">
                {p.label}
              </ToolButton>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 rounded-xl border border-border-dark bg-obsidian p-4 flex justify-center overflow-hidden">
              <div className="relative inline-block max-w-full select-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewUrl} alt="Crop workspace" className="block max-h-[420px] max-w-full h-auto rounded" />
                {/* Shaded outer regions + copper frame */}
                <div
                  className="absolute border-2 border-copper shadow-[0_0_0_9999px_rgba(7,8,11,0.68)] pointer-events-none"
                  style={{
                    left: `${crop.x}%`,
                    top: `${crop.y}%`,
                    width: `${crop.w}%`,
                    height: `${crop.h}%`,
                  }}
                >
                  <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
                    {Array.from({ length: 9 }).map((_, i) => (
                      <div key={i} className="border border-white/15" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4 rounded-xl border border-border-dark bg-charcoal p-4">
              <div className="grid grid-cols-2 gap-3">
                <ToolStat label="Crop Output" value={`${pxCrop.sw} × ${pxCrop.sh}`} sub="Pixels" accent="copper" />
                <ToolStat label="Origin (X, Y)" value={`${pxCrop.sx}, ${pxCrop.sy}`} sub={`of ${nat.w}×${nat.h}`} />
              </div>

              {(
                [
                  { key: "x", label: "Left Offset (%)", max: Math.max(0, 100 - crop.w) },
                  { key: "y", label: "Top Offset (%)", max: Math.max(0, 100 - crop.h) },
                  { key: "w", label: "Crop Width (%)", max: Math.max(5, 100 - crop.x) },
                  { key: "h", label: "Crop Height (%)", max: Math.max(5, 100 - crop.y) },
                ] as const
              ).map((ctrl) => (
                <div key={ctrl.key}>
                  <div className="flex justify-between text-xs font-mono text-ink-light-muted mb-1">
                    <span>{ctrl.label}</span>
                    <span className="text-copper-light">{crop[ctrl.key].toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={ctrl.key === "w" || ctrl.key === "h" ? 5 : 0}
                    max={ctrl.max}
                    step={0.5}
                    value={crop[ctrl.key]}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setCrop((prev) => {
                        const next = { ...prev, [ctrl.key]: val };
                        if (next.x + next.w > 100) next.w = Math.max(5, 100 - next.x);
                        if (next.y + next.h > 100) next.h = Math.max(5, 100 - next.y);
                        return next;
                      });
                    }}
                    className="w-full accent-copper"
                  />
                </div>
              ))}

              <div>
                <label className={LABEL_CLASS} htmlFor="crop-fmt">Export Format</label>
                <select id="crop-fmt" value={format} onChange={(e) => setFormat(e.target.value as "image/png" | "image/webp" | "image/jpeg")} className={INPUT_CLASS}>
                  <option value="image/png">PNG (Lossless)</option>
                  <option value="image/webp">WebP (Optimized)</option>
                  <option value="image/jpeg">JPEG</option>
                </select>
              </div>

              <ToolButton onClick={() => void handleExport()} className="w-full">
                <Download className="w-4 h-4" />
                <span>Export Cropped Image</span>
              </ToolButton>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

/* =========================================================================
 * 4. IMAGE FORMAT CONVERTER (JPG ↔ PNG ↔ WebP)
 * ========================================================================= */
function ImageFormatConverterTool() {
  const [file, setFile] = useState<File | null>(null);
  const [target, setTarget] = useState<"image/webp" | "image/png" | "image/jpeg">("image/webp");
  const [quality, setQuality] = useState(88);
  const [matte, setMatte] = useState("#FFFFFF");
  const [outBlob, setOutBlob] = useState<Blob | null>(null);
  const [outUrl, setOutUrl] = useState("");
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [error, setError] = useState("");
  const imgRef = useRef<HTMLImageElement | null>(null);

  const convert = useCallback(
    async (img: HTMLImageElement, mime: "image/webp" | "image/png" | "image/jpeg", q: number, bg: string) => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || 512;
        canvas.height = img.naturalHeight || 512;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas unavailable.");
        if (mime === "image/jpeg") {
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const blob = await canvasToBlob(canvas, mime, q / 100);
        setOutBlob(blob);
        setOutUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return URL.createObjectURL(blob);
        });
        setError("");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Conversion failed.");
      }
    },
    []
  );

  const handleFile = async (f: File) => {
    const err = validateImageFile(f);
    if (err) return setError(err);
    try {
      const { img, objectUrl } = await loadImageFromFile(f);
      URL.revokeObjectURL(objectUrl);
      imgRef.current = img;
      setFile(f);
      setDims({ w: img.naturalWidth, h: img.naturalHeight });
      const suggested =
        f.type === "image/webp" ? "image/png" : f.type === "image/png" ? "image/webp" : "image/webp";
      setTarget(suggested);
      trackToolEvent("tool_use", { tool_slug: "image-format-converter", tool_category: "image-tools" });
      await convert(img, suggested, quality, matte);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not decode image.");
    }
  };

  useEffect(() => {
    if (imgRef.current) {
      void convert(imgRef.current, target, quality, matte);
    }
  }, [target, quality, matte, convert]);

  const ext = target === "image/webp" ? "webp" : target === "image/jpeg" ? "jpg" : "png";

  return (
    <div className="space-y-5">
      <DropZone
        onFile={(f) => void handleFile(f)}
        label="Drop a JPG, PNG, WebP, GIF, BMP, or SVG image"
        sub="Convert seamlessly between WebP, PNG, and JPEG — 100% locally in your browser"
      />
      {error ? <ToolAlert type="error" message={error} /> : null}

      {file ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-border-dark bg-charcoal">
            <div>
              <label className={LABEL_CLASS} htmlFor="conv-fmt">Target Format</label>
              <select
                id="conv-fmt"
                value={target}
                onChange={(e) => setTarget(e.target.value as "image/webp" | "image/png" | "image/jpeg")}
                className={INPUT_CLASS}
              >
                <option value="image/webp">WebP (.webp)</option>
                <option value="image/png">PNG (.png — preserves transparency)</option>
                <option value="image/jpeg">JPEG (.jpg)</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="conv-q">
                Quality ({quality}%) {target === "image/png" ? "· Lossless" : ""}
              </label>
              <input
                id="conv-q"
                type="range"
                min={20}
                max={100}
                disabled={target === "image/png"}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-copper mt-2"
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="conv-matte">
                JPEG Transparency Matte
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="conv-matte"
                  type="color"
                  disabled={target !== "image/jpeg"}
                  value={matte}
                  onChange={(e) => setMatte(e.target.value)}
                  className="h-10 w-14 rounded-lg border border-border-dark bg-obsidian p-1 cursor-pointer disabled:opacity-40"
                />
                <span className="font-mono text-xs text-ink-light-muted">{matte}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <ToolStat label="Source" value={formatBytes(file.size)} sub={`${file.type || "Image"} · ${dims.w}×${dims.h}`} />
            <ToolStat label={`Converted (.${ext})`} value={outBlob ? formatBytes(outBlob.size) : "…"} sub={target} accent="copper" />
            <ToolStat
              label="Delta"
              value={
                outBlob
                  ? `${outBlob.size <= file.size ? "-" : "+"}${Math.abs(((outBlob.size - file.size) / file.size) * 100).toFixed(1)}%`
                  : "—"
              }
              accent={outBlob && outBlob.size <= file.size ? "teal" : "default"}
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <ToolButton
              disabled={!outBlob}
              onClick={() => {
                if (outBlob) {
                  downloadBlob(outBlob, `${file.name.replace(/\.[^.]+$/, "")}.${ext}`, {
                    toolSlug: "image-format-converter",
                    category: "image-tools",
                  });
                }
              }}
            >
              <Download className="w-4 h-4" />
              <span>Download Converted .{ext.toUpperCase()}</span>
            </ToolButton>
          </div>

          {outUrl ? (
            <div className="rounded-xl border border-border-dark bg-obsidian p-4 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={outUrl} alt="Converted output preview" className="max-h-72 mx-auto rounded-lg object-contain" />
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

/* =========================================================================
 * 5. IMAGE ↔ BASE64 CONVERTER
 * ========================================================================= */
function detectBase64Mime(raw: string): { mime: string; ext: string } {
  const clean = raw.trim();
  const dataMatch = clean.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,/);
  if (dataMatch) {
    const m = dataMatch[1].toLowerCase();
    const ext = m.includes("png") ? "png" : m.includes("webp") ? "webp" : m.includes("gif") ? "gif" : m.includes("svg") ? "svg" : "jpg";
    return { mime: m, ext };
  }
  if (clean.startsWith("iVBORw0KGgo")) return { mime: "image/png", ext: "png" };
  if (clean.startsWith("/9j/")) return { mime: "image/jpeg", ext: "jpg" };
  if (clean.startsWith("UklGR")) return { mime: "image/webp", ext: "webp" };
  if (clean.startsWith("R0lGOD")) return { mime: "image/gif", ext: "gif" };
  if (clean.startsWith("PHN2Zy")) return { mime: "image/svg+xml", ext: "svg" };
  return { mime: "image/png", ext: "png" };
}

function ImageBase64Tool() {
  const [tab, setTab] = useState<"to-b64" | "from-b64">("to-b64");
  const [dataUri, setDataUri] = useState("");
  const [fileInfo, setFileInfo] = useState<{ name: string; size: number } | null>(null);
  const [b64Input, setB64Input] = useState("");
  const [error, setError] = useState("");

  const handleFile = (f: File) => {
    const err = validateImageFile(f);
    if (err) return setError(err);
    const reader = new FileReader();
    reader.onload = () => {
      setDataUri(String(reader.result || ""));
      setFileInfo({ name: f.name, size: f.size });
      setError("");
      trackToolEvent("tool_use", { tool_slug: "image-base64-converter", tool_category: "image-tools" });
    };
    reader.onerror = () => setError("Could not read file.");
    reader.readAsDataURL(f);
  };

  const rawBase64 = useMemo(() => {
    const idx = dataUri.indexOf(",");
    return idx >= 0 ? dataUri.slice(idx + 1) : dataUri;
  }, [dataUri]);

  const decoded = useMemo(() => {
    const trimmed = b64Input.trim();
    if (!trimmed) return null;
    const { mime, ext } = detectBase64Mime(trimmed);
    const src = trimmed.startsWith("data:") ? trimmed : `data:${mime};base64,${trimmed.replace(/\s+/g, "")}`;
    return { src, mime, ext };
  }, [b64Input]);

  const downloadDecoded = async () => {
    if (!decoded) return;
    try {
      const res = await fetch(decoded.src);
      const blob = await res.blob();
      downloadBlob(blob, `decoded-image.${decoded.ext}`, {
        toolSlug: "image-base64-converter",
        category: "image-tools",
      });
    } catch {
      setError("Could not decode Base64 payload into a valid image.");
    }
  };

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "to-b64", label: "Image → Base64" },
          { id: "from-b64", label: "Base64 → Image" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {error ? <ToolAlert type="error" message={error} /> : null}

      {tab === "to-b64" ? (
        <div className="space-y-4">
          <DropZone onFile={handleFile} label="Drop an image to encode as Base64 Data URI" />
          {dataUri && fileInfo ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <ToolStat label="Original Size" value={formatBytes(fileInfo.size)} />
                <ToolStat label="Base64 Length" value={`${dataUri.length.toLocaleString()} chars`} accent="copper" />
                <ToolStat label="Overhead" value="+33%" sub={fileInfo.size > 16384 ? "Large for HTML inline" : "Great for inline"} />
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className={LABEL_CLASS}>Data URI</label>
                    <CopyButton text={dataUri} label="Copy Data URI" toolSlug="image-base64-converter" category="image-tools" />
                  </div>
                  <textarea readOnly rows={4} value={dataUri} className={MONO_TEXTAREA_CLASS} />
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <CopyButton text={rawBase64} label="Copy Raw Base64" toolSlug="image-base64-converter" category="image-tools" />
                  <CopyButton text={`background-image: url('${dataUri}');`} label="Copy CSS url()" toolSlug="image-base64-converter" category="image-tools" />
                  <CopyButton text={`<img src="${dataUri}" alt="${fileInfo.name}" />`} label="Copy HTML <img>" toolSlug="image-base64-converter" category="image-tools" />
                </div>
              </div>
            </>
          ) : null}
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className={LABEL_CLASS} htmlFor="b64-img-in">
              Paste Data URI or Raw Base64 Image String
            </label>
            <textarea
              id="b64-img-in"
              rows={5}
              value={b64Input}
              onChange={(e) => {
                setB64Input(e.target.value);
                setError("");
              }}
              placeholder="data:image/png;base64,iVBORw0KGgo... or raw iVBORw0KGgo..."
              className={MONO_TEXTAREA_CLASS}
            />
          </div>

          {decoded ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-teal-tech">Detected MIME: {decoded.mime}</span>
                <ToolButton onClick={() => void downloadDecoded()}>
                  <Download className="w-4 h-4" />
                  <span>Download .{decoded.ext.toUpperCase()}</span>
                </ToolButton>
              </div>
              <div className="rounded-xl border border-border-dark bg-obsidian p-5 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={decoded.src}
                  alt="Decoded Base64 preview"
                  onError={() => setError("Invalid Base64 image data — could not render preview.")}
                  className="max-h-72 mx-auto rounded-lg object-contain"
                />
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 6. FAVICON GENERATOR (Real Multi-Size .ICO + PNG Set + Monogram Studio)
 * ========================================================================= */
function buildMultiSizeIco(pngBuffers: { size: number; bytes: Uint8Array }[]): Blob {
  const count = pngBuffers.length;
  const headerSize = 6 + count * 16;
  const totalBytes = headerSize + pngBuffers.reduce((s, p) => s + p.bytes.length, 0);
  const out = new Uint8Array(totalBytes);
  const view = new DataView(out.buffer);

  // ICONDIR header
  view.setUint16(0, 0, true); // reserved
  view.setUint16(2, 1, true); // type = 1 (ICO)
  view.setUint16(4, count, true);

  let offset = headerSize;
  pngBuffers.forEach((entry, idx) => {
    const dirOffset = 6 + idx * 16;
    const dim = entry.size >= 256 ? 0 : entry.size;
    view.setUint8(dirOffset, dim); // width
    view.setUint8(dirOffset + 1, dim); // height
    view.setUint8(dirOffset + 2, 0); // palette
    view.setUint8(dirOffset + 3, 0); // reserved
    view.setUint16(dirOffset + 4, 1, true); // planes
    view.setUint16(dirOffset + 6, 32, true); // bpp
    view.setUint32(dirOffset + 8, entry.bytes.length, true); // image data length
    view.setUint32(dirOffset + 12, offset, true); // offset
    out.set(entry.bytes, offset);
    offset += entry.bytes.length;
  });

  return new Blob([out], { type: "image/x-icon" });
}

function FaviconGeneratorTool() {
  const [mode, setMode] = useState<"monogram" | "upload">("monogram");
  const [text, setText] = useState("SN");
  const [bgColor, setBgColor] = useState("#07080B");
  const [fgColor, setFgColor] = useState("#D99B58");
  const [radiusPct, setRadiusPct] = useState(24);
  const [fontKind, setFontKind] = useState<"serif" | "sans" | "mono">("serif");
  const [uploadedImg, setUploadedImg] = useState<HTMLImageElement | null>(null);
  const [previewDataUrl, setPreviewDataUrl] = useState("");
  const [error, setError] = useState("");

  const renderToCanvas = useCallback(
    (size: number): HTMLCanvasElement => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return canvas;

      const r = (radiusPct / 100) * (size / 2);
      ctx.beginPath();
      ctx.roundRect(0, 0, size, size, r);
      ctx.clip();

      if (mode === "upload" && uploadedImg) {
        const iw = uploadedImg.naturalWidth;
        const ih = uploadedImg.naturalHeight;
        const scale = Math.max(size / iw, size / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.drawImage(uploadedImg, (size - dw) / 2, (size - dh) / 2, dw, dh);
      } else {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, size, size);
        ctx.strokeStyle = fgColor;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = Math.max(1, size * 0.04);
        ctx.beginPath();
        ctx.roundRect(size * 0.04, size * 0.04, size * 0.92, size * 0.92, Math.max(0, r * 0.9));
        ctx.stroke();
        ctx.globalAlpha = 1;

        const clean = (text || "SN").slice(0, 3);
        const fontFamily =
          fontKind === "serif"
            ? "Georgia, serif"
            : fontKind === "mono"
              ? "ui-monospace, monospace"
              : "system-ui, sans-serif";
        const fontSize = Math.round(size * (clean.length === 1 ? 0.58 : clean.length === 2 ? 0.46 : 0.34));
        ctx.fillStyle = fgColor;
        ctx.font = `${fontKind === "serif" ? "italic " : ""}700 ${fontSize}px ${fontFamily}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(clean, size / 2, size / 2 + size * 0.03);
      }

      return canvas;
    },
    [mode, uploadedImg, text, bgColor, fgColor, radiusPct, fontKind]
  );

  useEffect(() => {
    const c = renderToCanvas(256);
    setPreviewDataUrl(c.toDataURL("image/png"));
  }, [renderToCanvas]);

  const handleUpload = async (f: File) => {
    const err = validateImageFile(f);
    if (err) return setError(err);
    try {
      const { img, objectUrl } = await loadImageFromFile(f);
      URL.revokeObjectURL(objectUrl);
      setUploadedImg(img);
      setMode("upload");
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load logo.");
    }
  };

  const downloadPng = async (size: number, filename: string) => {
    const blob = await canvasToBlob(renderToCanvas(size), "image/png");
    downloadBlob(blob, filename, { toolSlug: "favicon-generator", category: "image-tools" });
  };

  const downloadIco = async () => {
    trackToolEvent("tool_use", { tool_slug: "favicon-generator", tool_category: "image-tools", action_label: "ico" });
    const sizes = [16, 32, 48];
    const buffers: { size: number; bytes: Uint8Array }[] = [];
    for (const s of sizes) {
      const blob = await canvasToBlob(renderToCanvas(s), "image/png");
      buffers.push({ size: s, bytes: new Uint8Array(await blob.arrayBuffer()) });
    }
    const icoBlob = buildMultiSizeIco(buffers);
    downloadBlob(icoBlob, "favicon.ico", { toolSlug: "favicon-generator", category: "image-tools" });
  };

  const headHtml = `<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`;

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "monogram", label: "Monogram Studio" },
          { id: "upload", label: "Upload Logo Image" },
        ]}
        value={mode}
        onChange={setMode}
      />

      {error ? <ToolAlert type="error" message={error} /> : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-4 rounded-xl border border-border-dark bg-charcoal p-4">
          {mode === "monogram" ? (
            <>
              <div>
                <label className={LABEL_CLASS} htmlFor="fav-txt">Initials (1–3 chars)</label>
                <input id="fav-txt" maxLength={3} value={text} onChange={(e) => setText(e.target.value)} className={INPUT_CLASS} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={LABEL_CLASS} htmlFor="fav-bg">Background</label>
                  <div className="flex gap-2 items-center">
                    <input id="fav-bg" type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-10 w-14 rounded-lg border border-border-dark bg-obsidian p-1" />
                    <span className="font-mono text-xs text-ink-light-muted">{bgColor}</span>
                  </div>
                </div>
                <div>
                  <label className={LABEL_CLASS} htmlFor="fav-fg">Foreground</label>
                  <div className="flex gap-2 items-center">
                    <input id="fav-fg" type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} className="h-10 w-14 rounded-lg border border-border-dark bg-obsidian p-1" />
                    <span className="font-mono text-xs text-ink-light-muted">{fgColor}</span>
                  </div>
                </div>
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="fav-font">Typography Style</label>
                <select id="fav-font" value={fontKind} onChange={(e) => setFontKind(e.target.value as "serif" | "sans" | "mono")} className={INPUT_CLASS}>
                  <option value="serif">Editorial Serif Italic</option>
                  <option value="sans">Modern Geometric Sans</option>
                  <option value="mono">Technical Monospace</option>
                </select>
              </div>
            </>
          ) : (
            <DropZone onFile={(f) => void handleUpload(f)} label="Upload square logo (PNG, SVG, JPG, WebP)" />
          )}

          <div>
            <div className="flex justify-between text-xs font-mono text-ink-light-muted mb-1">
              <span>Corner Radius</span>
              <span className="text-copper-light">{radiusPct}%</span>
            </div>
            <input type="range" min={0} max={100} value={radiusPct} onChange={(e) => setRadiusPct(Number(e.target.value))} className="w-full accent-copper" />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4 rounded-xl border border-border-dark bg-obsidian p-5">
          {/* Simulated Browser Tab */}
          <div className="rounded-lg border border-border-dark bg-charcoal px-3 py-2 flex items-center gap-2.5 w-fit max-w-full">
            {previewDataUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={previewDataUrl} alt="16px tab preview" className="w-4 h-4 shrink-0" />
            ) : null}
            <span className="text-xs text-ink-light truncate">salmannizam.in — Browser Tab Preview</span>
          </div>

          <div className="flex flex-wrap items-end gap-5 pt-2">
            {[16, 32, 64, 128].map((sz) => (
              <div key={sz} className="text-center space-y-1.5">
                {previewDataUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={previewDataUrl}
                    alt={`${sz}px preview`}
                    style={{ width: sz, height: sz }}
                    className="mx-auto border border-border-dark/70 rounded"
                  />
                ) : null}
                <p className="font-mono text-[10px] text-ink-light-muted">{sz}×{sz}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <ToolButton onClick={() => void downloadIco()}>
              <Download className="w-4 h-4" />
              <span>Download favicon.ico (16/32/48)</span>
            </ToolButton>
            <ToolButton variant="secondary" onClick={() => void downloadPng(32, "favicon-32x32.png")}>32px PNG</ToolButton>
            <ToolButton variant="secondary" onClick={() => void downloadPng(180, "apple-touch-icon.png")}>180px Apple</ToolButton>
            <ToolButton variant="secondary" onClick={() => void downloadPng(512, "icon-512x512.png")}>512px PWA</ToolButton>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className={LABEL_CLASS}>HTML &lt;head&gt; Tags</label>
          <CopyButton text={headHtml} label="Copy HTML Tags" toolSlug="favicon-generator" category="image-tools" />
        </div>
        <pre className="p-4 rounded-xl border border-border-dark bg-obsidian text-xs font-mono text-ink-light overflow-x-auto">{headHtml}</pre>
      </div>
    </div>
  );
}

/* =========================================================================
 * 7. QR CODE GENERATOR (PNG/SVG) & QR CODE READER (jsQR)
 * ========================================================================= */
function relativeLuminanceHex(hex: string): number {
  const m = hex.replace("#", "");
  if (m.length !== 6) return 0;
  const rgb = [0, 2, 4].map((i) => {
    const v = parseInt(m.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrastRatioHex(a: string, b: string): number {
  const l1 = relativeLuminanceHex(a);
  const l2 = relativeLuminanceHex(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function QrCodeStudioTool() {
  const [mode, setMode] = useState<"generate" | "read">("generate");
  const [payloadType, setPayloadType] = useState<"url" | "wifi" | "email">("url");
  const [text, setText] = useState("https://salmannizam.in/tools");
  const [wifiSsid, setWifiSsid] = useState("");
  const [wifiPass, setWifiPass] = useState("");
  const [wifiAuth, setWifiAuth] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [emailTo, setEmailTo] = useState("");
  const [emailSubj, setEmailSubj] = useState("");

  const [fg, setFg] = useState("#07080B");
  const [bg, setBg] = useState("#FFFFFF");
  const [size, setSize] = useState(512);
  const [margin, setMargin] = useState(2);
  const [ecLevel, setEcLevel] = useState<"L" | "M" | "Q" | "H">("M");

  const [pngUrl, setPngUrl] = useState("");
  const [svgMarkup, setSvgMarkup] = useState("");
  const [genError, setGenError] = useState("");

  // Reader state
  const [decodedText, setDecodedText] = useState("");
  const [readError, setReadError] = useState("");

  const payload = useMemo(() => {
    if (payloadType === "url") return text.trim();
    if (payloadType === "wifi") {
      const esc = (s: string) => s.replace(/([\\;,:"])/g, "\\$1");
      return `WIFI:T:${wifiAuth};S:${esc(wifiSsid)};P:${esc(wifiPass)};;`;
    }
    return `mailto:${emailTo.trim()}${emailSubj.trim() ? `?subject=${encodeURIComponent(emailSubj.trim())}` : ""}`;
  }, [payloadType, text, wifiSsid, wifiPass, wifiAuth, emailTo, emailSubj]);

  useEffect(() => {
    let active = true;
    if (!payload) {
      setPngUrl("");
      setSvgMarkup("");
      return;
    }
    (async () => {
      try {
        const opts = {
          width: size,
          margin,
          errorCorrectionLevel: ecLevel,
          color: { dark: fg, light: bg },
        };
        const [dataUrl, svg] = await Promise.all([
          QRCode.toDataURL(payload, opts),
          QRCode.toString(payload, { ...opts, type: "svg" }),
        ]);
        if (active) {
          setPngUrl(dataUrl);
          setSvgMarkup(svg);
          setGenError("");
        }
      } catch (e) {
        if (active) setGenError(e instanceof Error ? e.message : "Could not generate QR code.");
      }
    })();
    return () => {
      active = false;
    };
  }, [payload, size, margin, ecLevel, fg, bg]);

  const qrContrast = contrastRatioHex(fg, bg);

  const handleReadFile = async (f: File) => {
    const err = validateImageFile(f);
    if (err) return setReadError(err);
    try {
      const { img, objectUrl } = await loadImageFromFile(f);
      URL.revokeObjectURL(objectUrl);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable.");
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, imageData.width, imageData.height);
      trackToolEvent("tool_use", { tool_slug: "qr-code-generator", tool_category: "image-tools", action_label: "read" });
      if (code?.data) {
        setDecodedText(code.data);
        setReadError("");
      } else {
        setDecodedText("");
        setReadError("No QR code could be detected in this image. Ensure the QR code is sharp and uncropped.");
      }
    } catch (e) {
      setReadError(e instanceof Error ? e.message : "Could not decode image.");
    }
  };

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "generate", label: "Generate QR Code" },
          { id: "read", label: "Read QR Image" },
        ]}
        value={mode}
        onChange={setMode}
      />

      {mode === "generate" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <ToolTabs
              tabs={[
                { id: "url", label: "URL / Text" },
                { id: "wifi", label: "Wi-Fi" },
                { id: "email", label: "Email" },
              ]}
              value={payloadType}
              onChange={setPayloadType}
            />

            {payloadType === "url" ? (
              <div>
                <label className={LABEL_CLASS} htmlFor="qr-text">URL or Text Payload</label>
                <textarea
                  id="qr-text"
                  rows={3}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="https://salmannizam.in"
                  className={MONO_TEXTAREA_CLASS}
                />
              </div>
            ) : payloadType === "wifi" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={LABEL_CLASS} htmlFor="qr-ssid">Network Name (SSID)</label>
                  <input id="qr-ssid" value={wifiSsid} onChange={(e) => setWifiSsid(e.target.value)} placeholder="Office-WiFi" className={INPUT_CLASS} />
                </div>
                <div>
                  <label className={LABEL_CLASS} htmlFor="qr-auth">Security</label>
                  <select id="qr-auth" value={wifiAuth} onChange={(e) => setWifiAuth(e.target.value as "WPA" | "WEP" | "nopass")} className={INPUT_CLASS}>
                    <option value="WPA">WPA / WPA2 / WPA3</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">Open (No Password)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className={LABEL_CLASS} htmlFor="qr-pass">Wi-Fi Password (Never leaves your browser)</label>
                  <input id="qr-pass" type="text" value={wifiPass} onChange={(e) => setWifiPass(e.target.value)} placeholder="Enter Wi-Fi password" className={INPUT_CLASS} />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={LABEL_CLASS} htmlFor="qr-em">Recipient Email</label>
                  <input id="qr-em" type="email" value={emailTo} onChange={(e) => setEmailTo(e.target.value)} placeholder="salman.nizam@coderlala.com" className={INPUT_CLASS} />
                </div>
                <div>
                  <label className={LABEL_CLASS} htmlFor="qr-esub">Subject (Optional)</label>
                  <input id="qr-esub" value={emailSubj} onChange={(e) => setEmailSubj(e.target.value)} placeholder="Project Inquiry" className={INPUT_CLASS} />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className={LABEL_CLASS} htmlFor="qr-fg">Foreground</label>
                <input id="qr-fg" type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-full rounded-lg border border-border-dark bg-obsidian p-1 cursor-pointer" />
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="qr-bg">Background</label>
                <input id="qr-bg" type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-full rounded-lg border border-border-dark bg-obsidian p-1 cursor-pointer" />
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="qr-size">PNG Size</label>
                <select id="qr-size" value={size} onChange={(e) => setSize(Number(e.target.value))} className={INPUT_CLASS}>
                  <option value={256}>256 px</option>
                  <option value={512}>512 px</option>
                  <option value={1024}>1024 px</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="qr-ec">Error Corr.</label>
                <select id="qr-ec" value={ecLevel} onChange={(e) => setEcLevel(e.target.value as "L" | "M" | "Q" | "H")} className={INPUT_CLASS}>
                  <option value="L">L (7%)</option>
                  <option value="M">M (15%)</option>
                  <option value="Q">Q (25%)</option>
                  <option value="H">H (30%)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-ink-light-muted mb-1">
                <span>Quiet Zone Margin</span>
                <span className="text-copper-light">{margin} modules</span>
              </div>
              <input type="range" min={0} max={6} value={margin} onChange={(e) => setMargin(Number(e.target.value))} className="w-full accent-copper" />
            </div>

            {qrContrast < 3 ? (
              <ToolAlert type="error" message={`Low contrast (${qrContrast.toFixed(1)}:1). Phone cameras scan most reliably with dark foreground modules on a light background.`} />
            ) : null}
            {genError ? <ToolAlert type="error" message={genError} /> : null}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-border-dark bg-obsidian p-6 flex flex-col items-center gap-4">
            {pngUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={pngUrl} alt="Generated QR code" className="w-56 h-56 rounded-xl border border-border-dark bg-white object-contain" />
            ) : (
              <div className="w-56 h-56 rounded-xl border border-dashed border-border-dark flex items-center justify-center text-xs text-ink-light-muted">
                Enter content to generate
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-2">
              <ToolButton
                disabled={!pngUrl}
                onClick={async () => {
                  const res = await fetch(pngUrl);
                  const blob = await res.blob();
                  downloadBlob(blob, `qrcode-${size}px.png`, { toolSlug: "qr-code-generator", category: "image-tools" });
                }}
              >
                <Download className="w-4 h-4" />
                <span>PNG ({size}px)</span>
              </ToolButton>
              <DownloadButton
                content={svgMarkup}
                filename="qrcode.svg"
                mimeType="image/svg+xml;charset=utf-8"
                label="Vector SVG"
                toolSlug="qr-code-generator"
                category="image-tools"
              />
              <CopyButton text={svgMarkup} label="Copy SVG" toolSlug="qr-code-generator" category="image-tools" />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <DropZone onFile={(f) => void handleReadFile(f)} label="Upload a QR code image or screenshot to decode locally" />
          {readError ? <ToolAlert type="error" message={readError} /> : null}
          {decodedText ? (
            <div className="rounded-xl border border-teal-tech/35 bg-charcoal p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-teal-tech">Decoded QR Payload</span>
                <CopyButton text={decodedText} toolSlug="qr-code-generator" category="image-tools" />
              </div>
              <p className="font-mono text-sm text-ink-light break-all bg-obsidian p-3 rounded-lg border border-border-dark">
                {decodedText}
              </p>
              {/^https?:\/\//i.test(decodedText) ? (
                <a
                  href={decodedText}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-mono text-copper hover:text-copper-light underline"
                >
                  Open decoded link in new tab ↗
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 8. COLOR PICKER, CODE CONVERTER & WCAG 2.2 CONTRAST CHECKER
 * ========================================================================= */
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.trim().replace(/^#/, "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  const sn = s / 100;
  const ln = l / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

function rgbToCmyk(r: number, g: number, b: number) {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const k = 1 - Math.max(rn, gn, bn);
  if (k === 1) return { c: 0, m: 0, y: 0, k: 100 };
  return {
    c: Math.round(((1 - rn - k) / (1 - k)) * 100),
    m: Math.round(((1 - gn - k) / (1 - k)) * 100),
    y: Math.round(((1 - bn - k) / (1 - k)) * 100),
    k: Math.round(k * 100),
  };
}

function ColorPickerConverterTool() {
  const [tab, setTab] = useState<"convert" | "contrast" | "image">("convert");
  const [hex, setHex] = useState("#D99B58");
  const [hexDraft, setHexDraft] = useState("#D99B58");

  // Contrast state
  const [fg, setFg] = useState("#F4F5F7");
  const [bg, setBg] = useState("#07080B");

  // Image picker state
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [sampledColors, setSampledColors] = useState<string[]>([]);
  const [imgErr, setImgErr] = useState("");

  const rgb = hexToRgb(hex) || { r: 217, g: 155, b: 88 };
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);

  const shades = useMemo(
    () =>
      [92, 80, 68, 56, 46, 36, 26, 16, 10].map((l) => {
        const c = hslToRgb(hsl.h, hsl.s, l);
        return rgbToHex(c.r, c.g, c.b);
      }),
    [hsl.h, hsl.s]
  );

  const contrast = contrastRatioHex(fg, bg);

  const handleSampleImage = async (f: File) => {
    const err = validateImageFile(f);
    if (err) return setImgErr(err);
    try {
      const { img, objectUrl } = await loadImageFromFile(f);
      URL.revokeObjectURL(objectUrl);
      const canvas = canvasRef.current;
      if (!canvas) return;
      const maxW = 720;
      const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
      setImgLoaded(true);
      setImgErr("");
    } catch (e) {
      setImgErr(e instanceof Error ? e.message : "Could not load image.");
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * canvas.width);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * canvas.height);
    const ctx = canvas.getContext("2d");
    const pixel = ctx?.getImageData(x, y, 1, 1).data;
    if (!pixel) return;
    const picked = rgbToHex(pixel[0], pixel[1], pixel[2]);
    setHex(picked);
    setHexDraft(picked);
    setSampledColors((prev) => [picked, ...prev.filter((c) => c !== picked)].slice(0, 10));
  };

  const hexStr = hex.toUpperCase();
  const rgbStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hslStr = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
  const cmykStr = `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`;

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "convert", label: "Color Converter & Shades" },
          { id: "contrast", label: "WCAG 2.2 Contrast Checker" },
          { id: "image", label: "Pick From Image" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === "convert" ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-5 rounded-2xl border border-border-dark overflow-hidden">
              <div className="h-36 flex items-end justify-between p-4" style={{ backgroundColor: hexStr }}>
                <span
                  className="font-mono text-sm font-semibold px-2.5 py-1 rounded-md"
                  style={{
                    backgroundColor: "rgba(7,8,11,0.7)",
                    color: "#F4F5F7",
                  }}
                >
                  {hexStr}
                </span>
                <input
                  type="color"
                  aria-label="Pick color"
                  value={hexStr}
                  onChange={(e) => {
                    setHex(e.target.value.toUpperCase());
                    setHexDraft(e.target.value.toUpperCase());
                  }}
                  className="w-10 h-10 rounded-lg border border-white/30 cursor-pointer bg-transparent"
                />
              </div>
              <div className="p-4 bg-charcoal space-y-3">
                <div>
                  <label className={LABEL_CLASS} htmlFor="col-hex">HEX Input</label>
                  <input
                    id="col-hex"
                    value={hexDraft}
                    onChange={(e) => {
                      setHexDraft(e.target.value);
                      const parsed = hexToRgb(e.target.value);
                      if (parsed) setHex(rgbToHex(parsed.r, parsed.g, parsed.b));
                    }}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["r", "g", "b"] as const).map((ch) => (
                    <div key={ch}>
                      <label className={LABEL_CLASS}>{ch.toUpperCase()}</label>
                      <input
                        type="number"
                        min={0}
                        max={255}
                        value={rgb[ch]}
                        onChange={(e) => {
                          const next = { ...rgb, [ch]: Number(e.target.value) };
                          const h = rgbToHex(next.r, next.g, next.b);
                          setHex(h);
                          setHexDraft(h);
                        }}
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-7 space-y-3">
              {[
                { label: "HEX", val: hexStr },
                { label: "RGB", val: rgbStr },
                { label: "HSL", val: hslStr },
                { label: "CMYK", val: cmykStr },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border-dark bg-charcoal">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-light-muted">{row.label}</p>
                    <p className="font-mono text-sm text-ink-light mt-0.5">{row.val}</p>
                  </div>
                  <CopyButton text={row.val} label="Copy" toolSlug="color-picker-converter" category="image-tools" />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className={LABEL_CLASS}>9-Step Tonal Ramp (Click any swatch to select)</p>
            <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
              {shades.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setHex(s);
                    setHexDraft(s);
                  }}
                  className="group rounded-xl overflow-hidden border border-border-dark hover:border-copper transition-colors cursor-pointer text-left"
                >
                  <div className="h-12 w-full" style={{ backgroundColor: s }} />
                  <p className="font-mono text-[10px] text-ink-light-muted bg-charcoal px-1.5 py-1 text-center">{s}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : tab === "contrast" ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-border-dark bg-charcoal space-y-2">
              <label className={LABEL_CLASS} htmlFor="wcag-fg">Foreground Text Color</label>
              <div className="flex items-center gap-3">
                <input id="wcag-fg" type="color" value={fg} onChange={(e) => setFg(e.target.value.toUpperCase())} className="h-10 w-14 rounded-lg border border-border-dark bg-obsidian p-1" />
                <input value={fg} onChange={(e) => setFg(e.target.value)} className={INPUT_CLASS} />
              </div>
            </div>
            <div className="p-4 rounded-xl border border-border-dark bg-charcoal space-y-2">
              <label className={LABEL_CLASS} htmlFor="wcag-bg">Background Surface Color</label>
              <div className="flex items-center gap-3">
                <input id="wcag-bg" type="color" value={bg} onChange={(e) => setBg(e.target.value.toUpperCase())} className="h-10 w-14 rounded-lg border border-border-dark bg-obsidian p-1" />
                <input value={bg} onChange={(e) => setBg(e.target.value)} className={INPUT_CLASS} />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <ToolButton variant="secondary" onClick={() => { const t = fg; setFg(bg); setBg(t); }}>
              Swap Foreground &amp; Background
            </ToolButton>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <ToolStat label="Contrast Ratio" value={`${contrast.toFixed(2)}:1`} accent={contrast >= 4.5 ? "teal" : "copper"} />
            <ToolStat label="AA Normal (4.5:1)" value={contrast >= 4.5 ? "PASS" : "FAIL"} accent={contrast >= 4.5 ? "teal" : "default"} />
            <ToolStat label="AAA Normal (7.0:1)" value={contrast >= 7 ? "PASS" : "FAIL"} accent={contrast >= 7 ? "teal" : "default"} />
            <ToolStat label="AA Large (3.0:1)" value={contrast >= 3 ? "PASS" : "FAIL"} accent={contrast >= 3 ? "teal" : "default"} />
            <ToolStat label="UI Border (3.0:1)" value={contrast >= 3 ? "PASS" : "FAIL"} accent={contrast >= 3 ? "teal" : "default"} />
          </div>

          <div className="rounded-2xl border border-border-dark p-6 space-y-2" style={{ backgroundColor: bg, color: fg }}>
            <p className="font-display text-2xl font-semibold">Large Heading Specimen (24px Bold)</p>
            <p className="text-sm leading-relaxed">
              Normal body text preview (14px–16px). WCAG 2.2 AA requires at least 4.5:1 contrast for body copy so users with low vision or outdoor glare can read comfortably.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <DropZone onFile={(f) => void handleSampleImage(f)} label="Drop any screenshot or photo — then click anywhere to sample its pixel color" />
          {imgErr ? <ToolAlert type="error" message={imgErr} /> : null}

          <div className={imgLoaded ? "space-y-4" : "hidden"}>
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-border-dark bg-charcoal">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg border border-white/20" style={{ backgroundColor: hexStr }} />
                <div className="font-mono text-xs">
                  <p className="text-ink-light font-semibold">{hexStr}</p>
                  <p className="text-ink-light-muted">{rgbStr}</p>
                </div>
              </div>
              <CopyButton text={hexStr} label="Copy Sampled HEX" toolSlug="color-picker-converter" category="image-tools" />
            </div>

            <div className="rounded-xl border border-border-dark bg-obsidian p-3 overflow-auto text-center">
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                className="max-w-full h-auto mx-auto rounded cursor-crosshair"
              />
            </div>

            {sampledColors.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {sampledColors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => { setHex(c); setHexDraft(c); }}
                    className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-border-dark bg-charcoal font-mono text-xs text-ink-light cursor-pointer hover:border-copper"
                  >
                    <span className="w-3.5 h-3.5 rounded-sm border border-white/20" style={{ backgroundColor: c }} />
                    {c}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 9. IMAGE METADATA & EXIF VIEWER + PRIVACY STRIPPER
 * ========================================================================= */
const EXIF_TAG_NAMES: Record<number, string> = {
  0x010f: "Camera Make",
  0x0110: "Camera Model",
  0x0112: "Orientation",
  0x0131: "Software",
  0x0132: "Date Modified",
  0x013b: "Artist",
  0x8298: "Copyright",
  0x8769: "ExifIFDPointer",
  0x8825: "GPSInfoIFDPointer",
  0x9003: "DateTime Original",
  0x9004: "DateTime Digitized",
  0x829a: "Exposure Time",
  0x829d: "F-Number",
  0x8827: "ISO Speed",
  0x920a: "Focal Length",
};

function readAscii(view: DataView, start: number, len: number): string {
  let out = "";
  for (let i = 0; i < len; i++) {
    if (start + i >= view.byteLength) break;
    const code = view.getUint8(start + i);
    if (code === 0) break;
    if (code >= 32 && code <= 126) out += String.fromCharCode(code);
  }
  return out.trim();
}

function parseJpegExif(buf: ArrayBuffer): { tags: { name: string; value: string }[]; hasGps: boolean } {
  const view = new DataView(buf);
  const tags: { name: string; value: string }[] = [];
  let hasGps = false;

  if (view.byteLength < 12 || view.getUint16(0, false) !== 0xffd8) {
    return { tags, hasGps };
  }

  let offset = 2;
  while (offset + 4 < view.byteLength) {
    const marker = view.getUint16(offset, false);
    offset += 2;
    if (marker === 0xffda || marker === 0xffd9) break;
    const segLen = view.getUint16(offset, false);
    if (marker === 0xffe1 && offset + 8 < view.byteLength) {
      const header = readAscii(view, offset + 2, 4);
      if (header === "Exif") {
        const tiffStart = offset + 8;
        const little = view.getUint16(tiffStart, false) === 0x4949;
        const ifd0Offset = view.getUint32(tiffStart + 4, little);

        const parseIfd = (ifdRelOffset: number) => {
          const base = tiffStart + ifdRelOffset;
          if (base + 2 > view.byteLength) return;
          const entries = view.getUint16(base, little);
          for (let i = 0; i < entries; i++) {
            const entryOff = base + 2 + i * 12;
            if (entryOff + 12 > view.byteLength) break;
            const tag = view.getUint16(entryOff, little);
            const type = view.getUint16(entryOff + 2, little);
            const count = view.getUint32(entryOff + 4, little);
            const valOff = entryOff + 8;

            if (tag === 0x8825) {
              hasGps = true;
              continue;
            }
            if (tag === 0x8769) {
              const subOff = view.getUint32(valOff, little);
              parseIfd(subOff);
              continue;
            }

            const name = EXIF_TAG_NAMES[tag];
            if (!name) continue;

            if (type === 2) {
              // ASCII
              const strOff = count > 4 ? tiffStart + view.getUint32(valOff, little) : valOff;
              const val = readAscii(view, strOff, count);
              if (val) tags.push({ name, value: val });
            } else if (type === 3) {
              // SHORT
              const v = view.getUint16(valOff, little);
              tags.push({ name, value: String(v) });
            } else if (type === 5) {
              // RATIONAL
              const rOff = tiffStart + view.getUint32(valOff, little);
              if (rOff + 8 <= view.byteLength) {
                const num = view.getUint32(rOff, little);
                const den = view.getUint32(rOff + 4, little) || 1;
                const formatted =
                  tag === 0x829a && num < den
                    ? `1/${Math.round(den / Math.max(1, num))}s`
                    : tag === 0x829d
                      ? `f/${(num / den).toFixed(1)}`
                      : tag === 0x920a
                        ? `${(num / den).toFixed(1)} mm`
                        : `${(num / den).toFixed(2)}`;
                tags.push({ name, value: formatted });
              }
            }
          }
        };

        parseIfd(ifd0Offset);
      }
      break;
    }
    offset += segLen;
  }

  return { tags, hasGps };
}

function ImageMetadataViewerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [exifTags, setExifTags] = useState<{ name: string; value: string }[]>([]);
  const [hasGps, setHasGps] = useState(false);
  const [error, setError] = useState("");
  const imgRef = useRef<HTMLImageElement | null>(null);

  const handleFile = async (f: File) => {
    const err = validateImageFile(f);
    if (err) return setError(err);
    try {
      const [{ img, objectUrl }, buf] = await Promise.all([loadImageFromFile(f), f.arrayBuffer()]);
      URL.revokeObjectURL(objectUrl);
      imgRef.current = img;
      setFile(f);
      setDims({ w: img.naturalWidth, h: img.naturalHeight });
      const parsed = parseJpegExif(buf);
      setExifTags(parsed.tags);
      setHasGps(parsed.hasGps);
      setError("");
      trackToolEvent("tool_use", { tool_slug: "image-metadata-viewer", tool_category: "image-tools" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not inspect image.");
    }
  };

  const downloadClean = async () => {
    if (!imgRef.current || !file) return;
    const canvas = document.createElement("canvas");
    canvas.width = imgRef.current.naturalWidth;
    canvas.height = imgRef.current.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const outMime = file.type === "image/png" ? "image/png" : file.type === "image/webp" ? "image/webp" : "image/jpeg";
    if (outMime === "image/jpeg") {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(imgRef.current, 0, 0);
    const blob = await canvasToBlob(canvas, outMime, 0.94);
    const ext = outMime === "image/png" ? "png" : outMime === "image/webp" ? "webp" : "jpg";
    downloadBlob(blob, `${file.name.replace(/\.[^.]+$/, "")}-clean.${ext}`, {
      toolSlug: "image-metadata-viewer",
      category: "image-tools",
    });
  };

  return (
    <div className="space-y-5">
      <DropZone onFile={(f) => void handleFile(f)} label="Drop a JPEG, PNG, or WebP photo to inspect EXIF metadata locally" />
      {error ? <ToolAlert type="error" message={error} /> : null}

      {file ? (
        <>
          {hasGps ? (
            <ToolAlert
              type="error"
              message="GPS EXIF Pointer detected! This JPEG appears to contain embedded location metadata. Use 'Download Clean Copy' below to strip all EXIF/GPS tags before sharing."
            />
          ) : (
            <ToolAlert
              type="success"
              message="No embedded GPS EXIF tag detected in standard JPEG APP1 headers."
            />
          )}

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <ToolStat label="Dimensions" value={`${dims.w} × ${dims.h}`} sub={`${((dims.w * dims.h) / 1_000_000).toFixed(2)} MP`} accent="copper" />
            <ToolStat label="File Size" value={formatBytes(file.size)} sub={file.type || "Unknown MIME"} />
            <ToolStat label="EXIF Tags Found" value={exifTags.length} sub={hasGps ? "Includes GPS IFD" : "No GPS IFD"} accent={hasGps ? "copper" : "teal"} />
            <ToolStat label="Last Modified" value={new Date(file.lastModified).toISOString().slice(0, 10)} />
          </div>

          <div className="flex flex-wrap gap-3">
            <ToolButton onClick={() => void downloadClean()}>
              <ShieldCheck className="w-4 h-4" />
              <span>Download Clean Copy (Metadata Stripped)</span>
            </ToolButton>
          </div>

          <div className="rounded-xl border border-border-dark bg-charcoal overflow-hidden">
            <div className="px-4 py-3 border-b border-border-dark flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-copper" />
              <span className="font-mono text-xs uppercase tracking-wider text-ink-light">
                Parsed EXIF &amp; File Properties
              </span>
            </div>
            {exifTags.length > 0 ? (
              <div className="divide-y divide-border-dark/60">
                {exifTags.map((t, i) => (
                  <div key={`${t.name}-${i}`} className="px-4 py-2.5 flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-mono text-ink-light-muted">{t.name}</span>
                    <span className="font-mono text-ink-light break-all">{t.value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="p-4 text-xs sm:text-sm text-ink-light-muted">
                No standard JPEG EXIF camera tags were found (common for PNG/WebP files, screenshots, or already-stripped images).
              </p>
            )}
          </div>
        </>
      ) : null}
    </div>
  );
}

/* =========================================================================
 * DISPATCHER
 * ========================================================================= */
export default function ImageTools({ slug }: { slug: string }) {
  switch (slug) {
    case "image-compressor":
      return <ImageCompressorTool />;
    case "image-resizer":
      return <ImageResizerTool />;
    case "image-cropper":
      return <ImageCropperTool />;
    case "image-format-converter":
      return <ImageFormatConverterTool />;
    case "image-base64-converter":
      return <ImageBase64Tool />;
    case "favicon-generator":
      return <FaviconGeneratorTool />;
    case "qr-code-generator":
      return <QrCodeStudioTool />;
    case "color-picker-converter":
      return <ColorPickerConverterTool />;
    case "image-metadata-viewer":
      return <ImageMetadataViewerTool />;
    default:
      return <ToolAlert type="error" message={`Unknown image tool: ${slug}`} />;
  }
}
