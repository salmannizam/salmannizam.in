import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { SiteProfile } from "@/models/SiteProfile";
import { profileSchema } from "@/lib/validation";
import { DEFAULT_PROFILE } from "@/lib/defaults";
import { revalidatePublicSite } from "@/lib/data";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    await connectDB();
    let doc = await SiteProfile.findOne({ key: "primary" }).lean();
    if (!doc) {
      await SiteProfile.create({ key: "primary", ...DEFAULT_PROFILE });
      doc = await SiteProfile.findOne({ key: "primary" }).lean();
    }
    if (doc && doc.socialLinks && typeof doc.socialLinks.medium !== "string") {
      doc.socialLinks.medium = DEFAULT_PROFILE.socialLinks.medium;
    }
    return NextResponse.json({ profile: doc });
  } catch (err) {
    console.error("Admin get profile error:", err);
    return NextResponse.json({ error: "Failed to fetch profile." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    const body = await request.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await SiteProfile.findOneAndUpdate(
      { key: "primary" },
      { $set: { key: "primary", ...parsed.data } },
      { new: true, upsert: true }
    ).lean();

    revalidatePublicSite();
    await logAdminActivity({
      action: "Updated profile",
      entityType: "profile",
      entityTitle: parsed.data.fullName,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ profile: updated });
  } catch (err) {
    console.error("Admin update profile error:", err);
    return NextResponse.json({ error: "Failed to save profile." }, { status: 500 });
  }
}
