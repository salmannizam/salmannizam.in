import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { GalleryImage } from "@/models/GalleryImage";
import { GalleryAlbum } from "@/models/GalleryAlbum";
import { galleryImageSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";
import { revalidatePublicSite } from "@/lib/data";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    await connectDB();
    const [images, albums] = await Promise.all([
      GalleryImage.find().sort({ order: 1, createdAt: -1 }).lean(),
      GalleryAlbum.find().sort({ order: 1, name: 1 }).lean(),
    ]);

    return NextResponse.json({
      images: images.map((d) => ({
        ...d,
        id: String(d._id),
        albumId: d.albumId ? String(d.albumId) : null,
      })),
      albums: albums.map((a) => ({ ...a, id: String(a._id) })),
    });
  } catch (err) {
    console.error("Admin get gallery error:", err);
    return NextResponse.json({ error: "Failed to load gallery." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    const body = await request.json();
    const items = Array.isArray(body.items) ? body.items : [body];

    await connectDB();
    const maxDoc = await GalleryImage.findOne().sort({ order: -1 }).select("order").lean();
    let nextOrder = (maxDoc?.order ?? 0) + 1;

    const createdDocs = [];
    for (const raw of items) {
      const parsed = galleryImageSchema.safeParse(raw);
      if (!parsed.success) {
        return NextResponse.json(
          { error: "Validation failed", details: parsed.error.flatten() },
          { status: 400 }
        );
      }

      let albumName = parsed.data.albumName || "General";
      let albumSlug = slugify(parsed.data.albumSlug || albumName) || "general";
      let albumId = parsed.data.albumId || null;

      if (albumId) {
        const album = await GalleryAlbum.findById(albumId).lean();
        if (album) {
          albumName = album.name;
          albumSlug = album.slug;
        } else {
          albumId = null;
        }
      }

      const created = await GalleryImage.create({
        ...parsed.data,
        albumId,
        albumName,
        albumSlug,
        altText: parsed.data.altText || parsed.data.title,
        order: parsed.data.order || nextOrder++,
      });
      createdDocs.push({
        ...created.toObject(),
        id: String(created._id),
        albumId: created.albumId ? String(created.albumId) : null,
      });
    }

    revalidatePublicSite();
    await logAdminActivity({
      action: `Added ${createdDocs.length} gallery photo${createdDocs.length > 1 ? "s" : ""}`,
      entityType: "gallery",
      entityTitle: createdDocs[0]?.title || "Gallery",
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ images: createdDocs }, { status: 201 });
  } catch (err) {
    console.error("Admin create gallery image error:", err);
    return NextResponse.json({ error: "Failed to save gallery image." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    const body = (await request.json()) as { orderedIds?: string[] };
    if (!Array.isArray(body.orderedIds)) {
      return NextResponse.json({ error: "orderedIds array required" }, { status: 400 });
    }
    await connectDB();
    await Promise.all(
      body.orderedIds.map((id, idx) =>
        GalleryImage.updateOne({ _id: id }, { $set: { order: idx + 1 } })
      )
    );
    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Reorder gallery error:", err);
    return NextResponse.json({ error: "Failed to reorder gallery." }, { status: 500 });
  }
}
