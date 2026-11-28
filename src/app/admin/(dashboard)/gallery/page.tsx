import { connectDB } from "@/lib/db";
import { GalleryAlbum } from "@/models/GalleryAlbum";
import { GalleryImage } from "@/models/GalleryImage";
import { GalleryManager } from "@/components/admin/GalleryManager";
import type { GalleryAlbumDTO, GalleryImageDTO } from "@/lib/defaults";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  await connectDB();
  const [imgDocs, albumDocs] = await Promise.all([
    GalleryImage.find().sort({ order: 1, createdAt: -1 }).lean(),
    GalleryAlbum.find().sort({ order: 1, name: 1 }).lean(),
  ]);

  const images: GalleryImageDTO[] = imgDocs.map((d) => ({
    id: String(d._id),
    title: d.title,
    caption: d.caption || "",
    altText: d.altText || d.title,
    imageUrl: d.imageUrl,
    thumbnailUrl: d.thumbnailUrl || d.imageUrl,
    width: d.width || 1200,
    height: d.height || 900,
    albumId: d.albumId ? String(d.albumId) : null,
    albumName: d.albumName || "General",
    albumSlug: d.albumSlug || "general",
    takenDate: d.takenDate || "",
    location: d.location || "",
    order: d.order ?? 0,
    published: Boolean(d.published),
    featured: Boolean(d.featured),
  }));

  const albums: GalleryAlbumDTO[] = albumDocs.map((a) => ({
    id: String(a._id),
    name: a.name,
    slug: a.slug,
    description: a.description || "",
    order: a.order ?? 0,
    published: Boolean(a.published),
  }));

  return <GalleryManager initialImages={images} initialAlbums={albums} />;
}
