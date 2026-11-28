import { NextResponse } from "next/server";
import { getPublishedGalleryImages } from "@/lib/data";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const album = searchParams.get("album") || "all";
    const page = Math.max(1, Number(searchParams.get("page") || "1") || 1);
    const limit = Math.min(36, Math.max(1, Number(searchParams.get("limit") || "12") || 12));

    const result = await getPublishedGalleryImages({
      albumSlug: album,
      page,
      limit,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("Public gallery API error:", err);
    return NextResponse.json({ error: "Failed to load gallery images" }, { status: 500 });
  }
}
