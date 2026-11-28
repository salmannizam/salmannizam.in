import { NextResponse } from "next/server";
import { getPublishedBlogPosts } from "@/lib/data";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || "all";
    const search = searchParams.get("q") || "";

    const posts = await getPublishedBlogPosts({ category, search });
    return NextResponse.json({ posts });
  } catch (err) {
    console.error("Public blog API error:", err);
    return NextResponse.json({ error: "Failed to load blog posts" }, { status: 500 });
  }
}
