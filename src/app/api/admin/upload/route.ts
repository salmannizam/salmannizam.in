import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { processAndStoreImage } from "@/lib/storage";

const ALLOWED_FOLDERS = new Set(["gallery", "projects", "blog", "profile"] as const);
type UploadFolder = "gallery" | "projects" | "blog" | "profile";

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    const formData = await request.formData();
    const rawFolder = String(formData.get("folder") || "gallery");
    const folder: UploadFolder = ALLOWED_FOLDERS.has(rawFolder as UploadFolder)
      ? (rawFolder as UploadFolder)
      : "gallery";

    const entries = formData.getAll("files");
    const singleFile = formData.get("file");
    const files: File[] = [];

    for (const item of entries) {
      if (item instanceof File && item.size > 0) files.push(item);
    }
    if (files.length === 0 && singleFile instanceof File && singleFile.size > 0) {
      files.push(singleFile);
    }

    if (files.length === 0) {
      return NextResponse.json({ error: "No image files provided." }, { status: 400 });
    }
    if (files.length > 20) {
      return NextResponse.json(
        { error: "Maximum 20 images can be uploaded per batch." },
        { status: 400 }
      );
    }

    const uploaded = [];
    for (const file of files) {
      const stored = await processAndStoreImage(file, folder);
      uploaded.push({
        originalName: file.name,
        ...stored,
      });
    }

    await logAdminActivity({
      action: `Uploaded ${uploaded.length} image${uploaded.length > 1 ? "s" : ""}`,
      entityType: folder,
      entityTitle: uploaded[0]?.originalName || folder,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ files: uploaded }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Image upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
