import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { Project } from "@/models/Project";
import { projectSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";
import { revalidatePublicSite } from "@/lib/data";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  await connectDB();
  const item = await Project.findById(id).lean();
  if (!item) return NextResponse.json({ error: "Project not found." }, { status: 404 });
  return NextResponse.json({ item: { ...item, id: String(item._id) } });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await Project.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const desiredSlug = slugify(parsed.data.slug || parsed.data.title) || existing.slug;
    const conflict = await Project.findOne({ slug: desiredSlug, _id: { $ne: id } });
    if (conflict) {
      return NextResponse.json(
        { error: "Another project already uses this URL slug." },
        { status: 409 }
      );
    }

    const updated = await Project.findByIdAndUpdate(
      id,
      { $set: { ...parsed.data, slug: desiredSlug } },
      { new: true }
    ).lean();

    revalidatePublicSite();
    revalidatePath(`/projects/${desiredSlug}`);
    if (existing.slug !== desiredSlug) revalidatePath(`/projects/${existing.slug}`);

    await logAdminActivity({
      action: "Updated project",
      entityType: "project",
      entityTitle: updated?.title || parsed.data.title,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ item: { ...updated, id: String(updated?._id) } });
  } catch (err) {
    console.error("Update project error:", err);
    return NextResponse.json({ error: "Failed to update project." }, { status: 500 });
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
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Project.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    revalidatePublicSite();
    revalidatePath(`/projects/${deleted.slug}`);
    await logAdminActivity({
      action: "Deleted project",
      entityType: "project",
      entityTitle: deleted.title,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete project error:", err);
    return NextResponse.json({ error: "Failed to delete project." }, { status: 500 });
  }
}
