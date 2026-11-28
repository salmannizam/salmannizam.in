import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { Project } from "@/models/Project";
import { projectSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";
import { revalidatePublicSite } from "@/lib/data";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    await connectDB();
    const items = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({
      items: items.map((d) => ({ ...d, id: String(d._id) })),
    });
  } catch (err) {
    console.error("Admin get projects error:", err);
    return NextResponse.json({ error: "Failed to load projects." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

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
    const baseSlug = slugify(parsed.data.slug || parsed.data.title) || `project-${Date.now()}`;
    let finalSlug = baseSlug;
    let counter = 2;
    while (await Project.exists({ slug: finalSlug })) {
      finalSlug = `${baseSlug}-${counter++}`;
    }

    const created = await Project.create({
      ...parsed.data,
      slug: finalSlug,
    });

    revalidatePublicSite();
    await logAdminActivity({
      action: "Created project",
      entityType: "project",
      entityTitle: created.title,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json(
      { item: { ...created.toObject(), id: String(created._id) } },
      { status: 201 }
    );
  } catch (err) {
    console.error("Admin create project error:", err);
    return NextResponse.json({ error: "Failed to create project." }, { status: 500 });
  }
}
