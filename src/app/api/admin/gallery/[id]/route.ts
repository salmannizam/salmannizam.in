import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { GalleryImage } from "@/models/GalleryImage";
import { GalleryAlbum } from "@/models/GalleryAlbum";
import { galleryImageSchema } from "@/lib/validation";
import { deleteStoredImage } from "@/lib/storage";
import { slugify } from "@/lib/utils";
import { revalidatePublicSite } from "@/lib/data";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid image ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = galleryImageSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await connectDB();
    const updatePayload: Record<string, unknown> = { ...parsed.data };

    if (parsed.data.albumId) {
      const album = await GalleryAlbum.findById(parsed.data.albumId).lean();
      if (album) {
        updatePayload.albumName = album.name;
        updatePayload.albumSlug = album.slug;
      }
    } else if (parsed.data.albumName) {
      updatePayload.albumSlug = slugify(parsed.data.albumName) || "general";
    }

    const updated = await GalleryImage.findByIdAndUpdate(
      id,
      { $set: updatePayload },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }

    revalidatePublicSite();
    await logAdminActivity({
      action: "Updated gallery image",
      entityType: "gallery",
      entityTitle: updated.title,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({
      image: {
        ...updated,
        id: String(updated._id),
        albumId: updated.albumId ? String(updated.albumId) : null,
      },
    });
  } catch (err) {
    console.error("Update gallery image error:", err);
    return NextResponse.json({ error: "Failed to update gallery image." }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid image ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await GalleryImage.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }

    await deleteStoredImage(deleted.storageKey, deleted.thumbStorageKey);
    revalidatePublicSite();

    await logAdminActivity({
      action: "Deleted gallery image",
      entityType: "gallery",
      entityTitle: deleted.title,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete gallery image error:", err);
    return NextResponse.json({ error: "Failed to delete gallery image." }, { status: 500 });
  }
}
