import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { BlogPost } from "@/models/BlogPost";
import { blogPostSchema } from "@/lib/validation";
import { estimateReadingTime, slugify } from "@/lib/utils";
import { revalidatePublicSite } from "@/lib/data";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  await connectDB();
  const post = await BlogPost.findById(id).lean();
  if (!post) return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
  return NextResponse.json({ post: { ...post, id: String(post._id) } });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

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
    const existing = await BlogPost.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }

    const desiredSlug = slugify(parsed.data.slug || parsed.data.title) || existing.slug;
    const conflict = await BlogPost.findOne({ slug: desiredSlug, _id: { $ne: id } });
    if (conflict) {
      return NextResponse.json(
        { error: "Another article already uses this slug." },
        { status: 409 }
      );
    }

    let publishedAt = existing.publishedAt ?? null;
    if (parsed.data.status === "published") {
      publishedAt = parsed.data.publishedAt
        ? new Date(parsed.data.publishedAt)
        : existing.publishedAt || new Date();
    } else if (parsed.data.status === "draft") {
      publishedAt = null;
    }

    const updated = await BlogPost.findByIdAndUpdate(
      id,
      {
        $set: {
          ...parsed.data,
          slug: desiredSlug,
          readingTimeMinutes: estimateReadingTime(parsed.data.content),
          publishedAt,
        },
      },
      { new: true }
    ).lean();

    revalidatePublicSite();
    revalidatePath(`/blog/${desiredSlug}`);
    if (existing.slug !== desiredSlug) revalidatePath(`/blog/${existing.slug}`);

    await logAdminActivity({
      action:
        parsed.data.status === "published" && existing.status !== "published"
          ? "Published blog post"
          : parsed.data.status === "draft" && existing.status === "published"
            ? "Unpublished blog post"
            : "Updated blog post",
      entityType: "blog",
      entityTitle: updated?.title || parsed.data.title,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ post: { ...updated, id: String(updated?._id) } });
  } catch (err) {
    console.error("Update blog post error:", err);
    return NextResponse.json({ error: "Failed to update blog post." }, { status: 500 });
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
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await BlogPost.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
    }

    revalidatePublicSite();
    revalidatePath(`/blog/${deleted.slug}`);
    await logAdminActivity({
      action: "Deleted blog post",
      entityType: "blog",
      entityTitle: deleted.title,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete blog post error:", err);
    return NextResponse.json({ error: "Failed to delete blog post." }, { status: 500 });
  }
}
