import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { GalleryAlbum } from "@/models/GalleryAlbum";
import { GalleryImage } from "@/models/GalleryImage";
import { galleryAlbumSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";
import { revalidatePublicSite } from "@/lib/data";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  await connectDB();
  const albums = await GalleryAlbum.find().sort({ order: 1, name: 1 }).lean();
  return NextResponse.json({
    albums: albums.map((a) => ({ ...a, id: String(a._id) })),
  });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    const body = await request.json();
    const parsed = galleryAlbumSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await connectDB();
    const baseSlug = slugify(parsed.data.slug || parsed.data.name) || `album-${Date.now()}`;
    let slug = baseSlug;
    let i = 2;
    while (await GalleryAlbum.exists({ slug })) {
      slug = `${baseSlug}-${i++}`;
    }

    const created = await GalleryAlbum.create({ ...parsed.data, slug });
    revalidatePublicSite();

    await logAdminActivity({
      action: "Created gallery album",
      entityType: "gallery",
      entityTitle: created.name,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json(
      { album: { ...created.toObject(), id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create album error:", err);
    return NextResponse.json({ error: "Failed to create album." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") || "";
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Valid album id required." }, { status: 400 });
  }

  await connectDB();
  const deleted = await GalleryAlbum.findByIdAndDelete(id).lean();
  if (!deleted) return NextResponse.json({ error: "Album not found." }, { status: 404 });

  await GalleryImage.updateMany(
    { albumId: id },
    { $set: { albumId: null, albumName: "General", albumSlug: "general" } }
  );
  revalidatePublicSite();
  return NextResponse.json({ ok: true });
}
