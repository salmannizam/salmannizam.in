import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { BlogPost } from "@/models/BlogPost";
import { blogPostSchema } from "@/lib/validation";
import { estimateReadingTime, slugify } from "@/lib/utils";
import { revalidatePublicSite } from "@/lib/data";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    await connectDB();
    const posts = await BlogPost.find().sort({ updatedAt: -1 }).lean();
    return NextResponse.json({
      posts: posts.map((p) => ({ ...p, id: String(p._id) })),
    });
  } catch (err) {
    console.error("Admin get blogs error:", err);
    return NextResponse.json({ error: "Failed to load blog posts." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    const body = await request.json();
    const parsed = blogPostSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await connectDB();
    const baseSlug = slugify(parsed.data.slug || parsed.data.title) || `post-${Date.now()}`;
    let finalSlug = baseSlug;
    let counter = 2;
    while (await BlogPost.exists({ slug: finalSlug })) {
      finalSlug = `${baseSlug}-${counter++}`;
    }

    const publishedAt =
      parsed.data.status === "published"
        ? parsed.data.publishedAt
          ? new Date(parsed.data.publishedAt)
          : new Date()
        : null;

    const created = await BlogPost.create({
      ...parsed.data,
      slug: finalSlug,
      readingTimeMinutes: estimateReadingTime(parsed.data.content),
      publishedAt,
    });

    revalidatePublicSite();
    if (created.status === "published") {
      revalidatePath(`/blog/${created.slug}`);
    }

    await logAdminActivity({
      action: created.status === "published" ? "Published blog post" : "Created draft post",
      entityType: "blog",
      entityTitle: created.title,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json(
      { post: { ...created.toObject(), id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    console.error("Admin create blog error:", err);
    return NextResponse.json({ error: "Failed to create blog post." }, { status: 500 });
  }
}
