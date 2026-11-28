"use client";

import { useRef, useState } from "react";
import { Loader2, Upload } from "lucide-react";

export interface UploadedImageInfo {
  originalName: string;
  imageUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  storageKey: string;
  thumbStorageKey: string;
}

export function ImageUploader({
  folder,
  multiple = false,
  label = "Upload Image",
  onUploaded,
}: {
  folder: "gallery" | "projects" | "blog" | "profile";
  multiple?: boolean;
  label?: string;
  onUploaded: (files: UploadedImageInfo[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError("");
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("folder", folder);
      for (const file of Array.from(fileList)) {
        formData.append("files", file);
      }

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as { files?: UploadedImageInfo[]; error?: string };
      if (!res.ok || !data.files) {
        setError(data.error || "Upload failed.");
        return;
      }

      onUploaded(data.files);
      if (inputRef.current) inputRef.current.value = "";
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
        multiple={multiple}
        onChange={(e) => void handleFiles(e.target.files)}
        className="hidden"
      />
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors disabled:opacity-50"
      >
        {uploading ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Optimizing &amp; Uploading...</span>
          </>
        ) : (
          <>
            <Upload className="w-3.5 h-3.5 text-amber-600" />
            <span>{label}</span>
          </>
        )}
      </button>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
