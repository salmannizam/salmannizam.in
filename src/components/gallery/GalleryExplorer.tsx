"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  X,
} from "lucide-react";
import type { GalleryAlbumDTO, GalleryImageDTO } from "@/lib/defaults";
import { ARCH_EASE, ImageCurtainReveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;

export function GalleryExplorer({
  initialImages,
  initialTotal,
  initialHasMore,
  albums,
}: {
  initialImages: GalleryImageDTO[];
  initialTotal: number;
  initialHasMore: boolean;
  albums: GalleryAlbumDTO[];
}) {
  const [selectedAlbum, setSelectedAlbum] = useState("all");
  const [images, setImages] = useState<GalleryImageDTO[]>(initialImages);
  const [total, setTotal] = useState(initialTotal);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);

  const fetchGallery = useCallback(async (albumSlug: string, nextPage: number, append: boolean) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/gallery?album=${encodeURIComponent(albumSlug)}&page=${nextPage}&limit=${PAGE_SIZE}`
      );
      if (!res.ok) return;
      const data = (await res.json()) as {
        items: GalleryImageDTO[];
        total: number;
        hasMore: boolean;
      };
      setImages((prev) => (append ? [...prev, ...data.items] : data.items));
      setTotal(data.total);
      setHasMore(data.hasMore);
      setPage(nextPage);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleAlbumChange = (slug: string) => {
    setSelectedAlbum(slug);
    setLightboxIdx(null);
    if (slug === "all" && page === 1 && images === initialImages) return;
    void fetchGallery(slug, 1, false);
  };

  const handleNext = useCallback(() => {
    setDirection(1);
    setLightboxIdx((curr) => (curr === null ? null : (curr + 1) % images.length));
  }, [images.length]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setLightboxIdx((curr) =>
      curr === null ? null : (curr - 1 + images.length) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, handleNext, handlePrev]);

  const activeImage = lightboxIdx !== null ? images[lightboxIdx] : null;

  return (
    <div className="space-y-12">
      {/* Spring Animated Album Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border-dark">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery albums">
          {[
            { slug: "all", name: "All Photographs" },
            ...albums.map((a) => ({ slug: a.slug, name: a.name })),
          ].map((album) => {
            const active = selectedAlbum === album.slug;
            return (
              <button
                key={album.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleAlbumChange(album.slug)}
                className={cn(
                  "relative px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors cursor-pointer",
                  active
                    ? "text-obsidian font-semibold"
                    : "border border-border-dark bg-surface text-ink-light-muted hover:border-copper/60 hover:text-ink-light"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="gallery-album-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-copper"
                  />
                ) : null}
                <span className="relative z-10">{album.name}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-ink-light-muted">
          {total > 0 ? `${images.length} of ${total} frames` : "Curated Archive Ready"}
        </span>
      </div>

      {/* Editorial Masonry Grid or Art-Directed Placeholder Contact Sheet */}
      {images.length > 0 ? (
        <>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {images.map((img, idx) => (
              <ImageCurtainReveal
                key={img.id}
                delay={Math.min(idx * 0.04, 0.24)}
                className="break-inside-avoid"
              >
                <figure className="rounded-xl overflow-hidden border border-border-dark bg-surface group hover:border-copper/50 transition-colors">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-copper"
                    aria-label={`Open photo: ${img.title}`}
                  >
                    <div className="relative w-full overflow-hidden bg-obsidian">
                      <Image
                        src={img.thumbnailUrl || img.imageUrl}
                        alt={img.altText || img.title}
                        width={img.width || 1200}
                        height={img.height || 900}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="p-5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-copper">
                        <span>{img.albumName}</span>
                        {img.takenDate ? (
                          <span className="text-ink-light-muted">{img.takenDate}</span>
                        ) : null}
                      </div>
                      <h2 className="font-display font-semibold text-base text-ink-light group-hover:text-copper-light transition-colors">
                        {img.title}
                      </h2>
                      {img.caption ? (
                        <p className="text-xs text-ink-light-muted leading-relaxed line-clamp-2">
                          {img.caption}
                        </p>
                      ) : null}
                    </figcaption>
                  </button>
                </figure>
              </ImageCurtainReveal>
            ))}
          </div>

          {hasMore ? (
            <div className="pt-8 text-center">
              <button
                type="button"
                disabled={loading}
                onClick={() => void fetchGallery(selectedAlbum, page + 1, true)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-copper text-obsidian text-sm font-semibold hover:bg-copper-light transition-colors disabled:opacity-60 cursor-pointer"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                <span>{loading ? "Loading Frames..." : "Load More Photographs"}</span>
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-border-dark bg-surface text-ink-light p-8 sm:p-10 space-y-5 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-16 blur-3xl"
              style={{ background: "radial-gradient(circle, #D99B58 0%, transparent 70%)" }}
            />
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
              <span>Archive Status</span>
              <Camera className="w-4 h-4" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-ink-light">
              Authentic frames only —{" "}
              <span className="font-editorial italic font-normal text-copper-light">
                zero stock imagery.
              </span>
            </h2>
            <p className="text-sm text-ink-light-muted leading-relaxed">
              This archive stays intentionally free of fabricated photography. Upload, optimize,
              caption, and organize real photographs into albums anytime via the Admin Gallery
              Studio.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                roll: "ROLL 01",
                label: "Work & Leadership",
                desc: "Engineering sprints, CoderLala studio milestones & product launches.",
                aspect: "aspect-[3/4]",
              },
              {
                roll: "ROLL 02",
                label: "Events & Speaking",
                desc: "Tech meetups, panel talks & community workshops.",
                aspect: "aspect-[3/4]",
              },
              {
                roll: "ROLL 03",
                label: "Personal & Travel",
                desc: "Candid photography and travels beyond the screen.",
                aspect: "aspect-[3/4]",
              },
            ].map((slot) => (
              <div
                key={slot.roll}
                className="rounded-xl border border-border-dark bg-surface overflow-hidden flex flex-col justify-between"
              >
                <div
                  className={`${slot.aspect} bg-obsidian/80 bg-arch-grid-dark p-5 flex flex-col justify-between`}
                >
                  <span className="font-mono text-[10px] tracking-[0.18em] text-copper">
                    {slot.roll}
                  </span>
                  <div className="w-11 h-11 rounded-full border border-border-dark bg-surface flex items-center justify-center mx-auto">
                    <Camera className="w-4 h-4 text-copper" />
                  </div>
                  <span className="font-mono text-[10px] text-ink-light-muted text-center uppercase tracking-wider">
                    Placeholder Frame
                  </span>
                </div>
                <div className="p-4 space-y-1 border-t border-border-dark">
                  <p className="font-display font-semibold text-sm text-ink-light">{slot.label}</p>
                  <p className="text-xs text-ink-light-muted leading-relaxed">{slot.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Animated Directional Fullscreen Lightbox */}
      <AnimatePresence>
        {activeImage && lightboxIdx !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 bg-obsidian/96 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between text-ink-light"
            >
              <span className="font-mono text-xs tracking-wider text-ink-light-muted">
                {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")} · {activeImage.albumName}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-dark bg-surface text-ink-light hover:border-copper transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            >
              {images.length > 1 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-0 sm:left-2 z-10 inline-flex items-center justify-center w-12 h-12 rounded-full border border-border-dark bg-surface/90 text-ink-light hover:border-copper hover:bg-copper hover:text-obsidian transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              ) : null}

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeImage.id}
                  initial={{ opacity: 0, x: direction * 36, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -36, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: ARCH_EASE }}
                  className="relative max-w-5xl max-h-[72vh] w-full h-full flex items-center justify-center px-14"
                >
                  <Image
                    src={activeImage.imageUrl}
                    alt={activeImage.altText || activeImage.title}
                    width={activeImage.width || 1600}
                    height={activeImage.height || 1000}
                    priority
                    className="max-h-[72vh] w-auto h-auto object-contain rounded-xl border border-border-dark shadow-2xl"
                  />
                </motion.div>
              </AnimatePresence>

              {images.length > 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-0 sm:right-2 z-10 inline-flex items-center justify-center w-12 h-12 rounded-full border border-border-dark bg-surface/90 text-ink-light hover:border-copper hover:bg-copper hover:text-obsidian transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : null}
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl mx-auto w-full text-center space-y-1.5 text-ink-light"
            >
              <h3 className="font-display text-lg font-medium">{activeImage.title}</h3>
              {activeImage.caption ? (
                <p className="text-sm text-ink-light-muted">{activeImage.caption}</p>
              ) : null}
              <div className="flex flex-wrap justify-center gap-4 text-xs font-mono text-ink-light-muted pt-1">
                {activeImage.takenDate ? (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-copper" />
                    {activeImage.takenDate}
                  </span>
                ) : null}
                {activeImage.location ? (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-copper" />
                    {activeImage.location}
                  </span>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
