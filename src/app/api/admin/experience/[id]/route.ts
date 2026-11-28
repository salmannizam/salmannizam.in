import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { Experience } from "@/models/Experience";
import { experienceSchema } from "@/lib/validation";
import { revalidatePublicSite } from "@/lib/data";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid experience ID." }, { status: 400 });
  }

  try {
    const body = await request.json();
    const parsed = experienceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await Experience.findByIdAndUpdate(id, { $set: parsed.data }, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Experience not found." }, { status: 404 });
    }

    revalidatePublicSite();
    await logAdminActivity({
      action: "Updated experience",
      entityType: "experience",
      entityTitle: `${updated.position} — ${updated.company}`,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ item: { ...updated, id: String(updated._id) } });
  } catch (err) {
    console.error("Update experience error:", err);
    return NextResponse.json({ error: "Failed to update experience." }, { status: 500 });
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
    return NextResponse.json({ error: "Invalid experience ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await Experience.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Experience not found." }, { status: 404 });
    }

    revalidatePublicSite();
    await logAdminActivity({
      action: "Deleted experience",
      entityType: "experience",
      entityTitle: `${deleted.position} — ${deleted.company}`,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete experience error:", err);
    return NextResponse.json({ error: "Failed to delete experience." }, { status: 500 });
  }
}
