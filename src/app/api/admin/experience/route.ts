import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { Experience } from "@/models/Experience";
import { experienceSchema } from "@/lib/validation";
import { revalidatePublicSite } from "@/lib/data";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    await connectDB();
    const items = await Experience.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({
      items: items.map((d) => ({ ...d, id: String(d._id) })),
    });
  } catch (err) {
    console.error("Admin get experience error:", err);
    return NextResponse.json({ error: "Failed to load experiences." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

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
    const created = await Experience.create(parsed.data);

    revalidatePublicSite();
    await logAdminActivity({
      action: "Added experience",
      entityType: "experience",
      entityTitle: `${created.position} — ${created.company}`,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json(
      { item: { ...created.toObject(), id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    console.error("Admin create experience error:", err);
    return NextResponse.json({ error: "Failed to create experience." }, { status: 500 });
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
      body.orderedIds.map((id, index) =>
        Experience.updateOne({ _id: id }, { $set: { order: index + 1 } })
      )
    );
    revalidatePublicSite();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Reorder experience error:", err);
    return NextResponse.json({ error: "Failed to reorder experience." }, { status: 500 });
  }
}
