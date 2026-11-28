"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  FolderPlus,
  Loader2,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { GalleryAlbumDTO, GalleryImageDTO } from "@/lib/defaults";
import { ImageUploader, type UploadedImageInfo } from "@/components/admin/ImageUploader";

export function GalleryManager({
  initialImages,
  initialAlbums,
}: {
  initialImages: GalleryImageDTO[];
  initialAlbums: GalleryAlbumDTO[];
}) {
  const [images, setImages] = useState<GalleryImageDTO[]>(initialImages);
  const [albums, setAlbums] = useState<GalleryAlbumDTO[]>(initialAlbums);
  const [uploadAlbumId, setUploadAlbumId] = useState<string>(initialAlbums[0]?.id || "");
  const [newAlbumName, setNewAlbumName] = useState("");
  const [creatingAlbum, setCreatingAlbum] = useState(false);

  const [editing, setEditing] = useState<GalleryImageDTO | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const handleBatchUploaded = async (files: UploadedImageInfo[]) => {
    setFeedback(null);
    const chosenAlbum = albums.find((a) => a.id === uploadAlbumId);

    const items = files.map((file) => ({
      title: file.originalName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
      caption: "",
      altText: file.originalName.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
      imageUrl: file.imageUrl,
      thumbnailUrl: file.thumbnailUrl,
      width: file.width,
      height: file.height,
      albumId: chosenAlbum?.id || null,
      albumName: chosenAlbum?.name || "General",
      albumSlug: chosenAlbum?.slug || "general",
      takenDate: "",
      location: "",
      published: true,
      featured: false,
      storageKey: file.storageKey,
      thumbStorageKey: file.thumbStorageKey,
    }));

    const res = await fetch("/api/admin/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    const data = (await res.json()) as { images?: GalleryImageDTO[]; error?: string };
    if (!res.ok || !data.images) {
      setFeedback({ type: "err", msg: data.error || "Failed to save uploaded images." });
      return;
    }

    setImages((prev) => [...prev, ...data.images!]);
    setFeedback({
      type: "ok",
      msg: `Uploaded and optimized ${data.images.length} photo${data.images.length > 1 ? "s" : ""} (WebP + thumbnails).`,
    });
  };

  const handleCreateAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlbumName.trim()) return;
    setCreatingAlbum(true);
    try {
      const res = await fetch("/api/admin/gallery/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newAlbumName.trim(), published: true }),
      });
      const data = (await res.json()) as { album?: GalleryAlbumDTO; error?: string };
      if (res.ok && data.album) {
        setAlbums((prev) => [...prev, data.album!]);
        setUploadAlbumId(data.album.id);
        setNewAlbumName("");
        setFeedback({ type: "ok", msg: `Album "${data.album.name}" created.` });
      } else {
        setFeedback({ type: "err", msg: data.error || "Failed to create album." });
      }
    } finally {
      setCreatingAlbum(false);
    }
  };

  const handleDeleteAlbum = async (id: string) => {
    if (!confirm("Delete this album? Photos inside will move to General.")) return;
    const res = await fetch(`/api/admin/gallery/albums?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setAlbums((prev) => prev.filter((a) => a.id !== id));
      setImages((prev) =>
        prev.map((img) =>
          img.albumId === id
            ? { ...img, albumId: null, albumName: "General", albumSlug: "general" }
            : img
        )
      );
    }
  };

  const handleTogglePublished = async (img: GalleryImageDTO) => {
    const res = await fetch(`/api/admin/gallery/${img.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !img.published }),
    });
    if (res.ok) {
      setImages((prev) =>
        prev.map((i) => (i.id === img.id ? { ...i, published: !i.published } : i))
      );
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/admin/gallery/${editing.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editing.title,
          caption: editing.caption,
          altText: editing.altText,
          albumId: editing.albumId,
          takenDate: editing.takenDate,
          location: editing.location,
          published: editing.published,
          featured: editing.featured,
        }),
      });
      const data = (await res.json()) as { image?: GalleryImageDTO; error?: string };
      if (res.ok && data.image) {
        setImages((prev) => prev.map((i) => (i.id === editing.id ? data.image! : i)));
        setEditing(null);
        setFeedback({ type: "ok", msg: "Photo metadata updated." });
      } else {
        setFeedback({ type: "err", msg: data.error || "Failed to update photo." });
      }
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteImage = async (id: string) => {
    if (!confirm("Permanently delete this photograph and its files?")) return;
    const res = await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setImages((prev) => prev.filter((i) => i.id !== id));
      setFeedback({ type: "ok", msg: "Photograph deleted." });
    }
  };

  const handleReorder = async (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[idx], next[target]] = [next[target], next[idx]];
    setImages(next);
    await fetch("/api/admin/gallery", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds: next.map((i) => i.id) }),
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="font-display text-2xl font-semibold text-slate-900">
          Personal Gallery Studio ({images.length})
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Upload multiple photographs at once. All images are automatically resized and converted to
          WebP + thumbnails without bloating the database.
        </p>
      </div>

      {feedback ? (
        <div
          className={`p-3.5 rounded-lg border text-sm flex items-center gap-2 ${
            feedback.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedback.msg}</span>
        </div>
      ) : null}

      {/* Upload & Album Management Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <h2 className="font-display font-semibold text-sm text-slate-900">
            Batch Upload Photographs
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={uploadAlbumId}
              onChange={(e) => setUploadAlbumId(e.target.value)}
              aria-label="Target album for upload"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
            >
              <option value="">General (No Album)</option>
              {albums.map((a) => (
                <option key={a.id} value={a.id}>
                  Album: {a.name}
                </option>
              ))}
            </select>
            <ImageUploader
              folder="gallery"
              multiple
              label="Select Photos (Multi-Upload, up to 20)"
              onUploaded={(files) => void handleBatchUploaded(files)}
            />
          </div>
          <p className="text-xs text-slate-500">
            Supports JPEG, PNG, WebP, AVIF, GIF up to 10 MB each. EXIF metadata is automatically
            stripped for privacy.
          </p>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <h2 className="font-display font-semibold text-sm text-slate-900">
            Albums / Categories ({albums.length})
          </h2>
          <form onSubmit={(e) => void handleCreateAlbum(e)} className="flex gap-2">
            <input
              type="text"
              value={newAlbumName}
              onChange={(e) => setNewAlbumName(e.target.value)}
              placeholder="New album name..."
              className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <button
              type="submit"
              disabled={creatingAlbum}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 disabled:opacity-60"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              Add
            </button>
          </form>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {albums.map((album) => (
              <span
                key={album.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-xs text-slate-700"
              >
                <span>{album.name}</span>
                <button
                  type="button"
                  onClick={() => void handleDeleteAlbum(album.id)}
                  aria-label={`Delete album ${album.name}`}
                  className="text-slate-400 hover:text-red-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Modal / Inline Card */}
      {editing ? (
        <form
          onSubmit={(e) => void handleSaveEdit(e)}
          className="bg-white border border-slate-300 rounded-xl p-6 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display font-semibold text-base text-slate-900">
              Edit Photo Details
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="p-1.5 rounded-md text-slate-400 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Title *</label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Album</label>
              <select
                value={editing.albumId || ""}
                onChange={(e) => setEditing({ ...editing, albumId: e.target.value || null })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
              >
                <option value="">General</option>
                {albums.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Alt Text (SEO &amp; Accessibility)</label>
              <input
                type="text"
                value={editing.altText}
                onChange={(e) => setEditing({ ...editing, altText: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Date Taken</label>
                <input
                  type="text"
                  placeholder="Nov 2026"
                  value={editing.takenDate}
                  onChange={(e) => setEditing({ ...editing, takenDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Location</label>
                <input
                  type="text"
                  placeholder="Gurugram, India"
                  value={editing.location}
                  onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Caption</label>
            <textarea
              rows={2}
              value={editing.caption}
              onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-5 text-sm">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                />
                <span>Published publicly</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editing.featured}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                />
                <span>Featured on Homepage</span>
              </label>
            </div>
            <button
              type="submit"
              disabled={savingEdit}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 disabled:opacity-60"
            >
              {savingEdit ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      ) : null}

      {/* Photo Grid */}
      {images.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-12 text-center space-y-2">
          <p className="font-display font-medium text-base text-slate-900">
            Your gallery archive is empty
          </p>
          <p className="text-sm text-slate-500">
            Use the uploader above to upload personal photographs. They will appear immediately on{" "}
            <span className="font-mono">/gallery</span> once published.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {images.map((img, idx) => (
            <div
              key={img.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] bg-slate-100">
                  <Image
                    src={img.thumbnailUrl || img.imageUrl}
                    alt={img.altText || img.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span
                    className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                      img.published
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-900/80 text-slate-200"
                    }`}
                  >
                    {img.published ? "Published" : "Hidden"}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-[11px] font-mono text-amber-700 uppercase">{img.albumName}</p>
                  <h3 className="font-display font-semibold text-sm text-slate-900 truncate">
                    {img.title}
                  </h3>
                  {img.caption ? (
                    <p className="text-xs text-slate-500 line-clamp-2">{img.caption}</p>
                  ) : null}
                </div>
              </div>

              <div className="px-3 py-2.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => void handleReorder(idx, -1)}
                    aria-label="Move earlier"
                    className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-30"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === images.length - 1}
                    onClick={() => void handleReorder(idx, 1)}
                    aria-label="Move later"
                    className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-30"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => void handleTogglePublished(img)}
                    title={img.published ? "Unpublish" : "Publish"}
                    className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  >
                    {img.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(img)}
                    title="Edit details"
                    className="p-1.5 rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteImage(img.id)}
                    title="Delete photo"
                    className="p-1.5 rounded border border-red-200 bg-white text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
