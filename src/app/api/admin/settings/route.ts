import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { SiteSettings } from "@/models/SiteSettings";
import { settingsSchema } from "@/lib/validation";
import { DEFAULT_SETTINGS } from "@/lib/defaults";
import { revalidatePublicSite } from "@/lib/data";
import { isSmtpConfigured } from "@/lib/mail";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    await connectDB();
    let doc = await SiteSettings.findOne({ key: "primary" }).lean();
    if (!doc) {
      await SiteSettings.create({ key: "primary", ...DEFAULT_SETTINGS });
      doc = await SiteSettings.findOne({ key: "primary" }).lean();
    }
    return NextResponse.json({
      settings: doc,
      runtime: {
        smtpConfigured: isSmtpConfigured(),
        storageProvider: (process.env.STORAGE_PROVIDER || "local").toLowerCase(),
      },
    });
  } catch (err) {
    console.error("Admin get settings error:", err);
    return NextResponse.json({ error: "Failed to load settings." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    const body = await request.json();
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const normalizedCanonical = parsed.data.canonicalUrl
      .replace(/\/+$/, "")
      .replace(/^https?:\/\/www\./i, "https://");

    await connectDB();
    const updated = await SiteSettings.findOneAndUpdate(
      { key: "primary" },
      { $set: { key: "primary", ...parsed.data, canonicalUrl: normalizedCanonical } },
      { new: true, upsert: true }
    ).lean();

    revalidatePublicSite();
    await logAdminActivity({
      action: "Updated SEO & site settings",
      entityType: "settings",
      entityTitle: normalizedCanonical,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ settings: updated });
  } catch (err) {
    console.error("Admin update settings error:", err);
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }
}
