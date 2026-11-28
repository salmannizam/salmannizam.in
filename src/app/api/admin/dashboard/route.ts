import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";
import { Project } from "@/models/Project";
import { BlogPost } from "@/models/BlogPost";
import { GalleryImage } from "@/models/GalleryImage";
import { GalleryAlbum } from "@/models/GalleryAlbum";
import { ContactMessage } from "@/models/ContactMessage";
import { Experience } from "@/models/Experience";
import { ActivityLog } from "@/models/ActivityLog";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    await connectDB();

    const [
      totalProjects,
      publishedBlogs,
      draftBlogs,
      galleryImages,
      galleryAlbums,
      unreadMessages,
      totalMessages,
      totalExperiences,
      recentActivity,
      recentMessages,
    ] = await Promise.all([
      Project.countDocuments(),
      BlogPost.countDocuments({ status: "published" }),
      BlogPost.countDocuments({ status: "draft" }),
      GalleryImage.countDocuments(),
      GalleryAlbum.countDocuments(),
      ContactMessage.countDocuments({ status: "unread" }),
      ContactMessage.countDocuments(),
      Experience.countDocuments(),
      ActivityLog.find().sort({ createdAt: -1 }).limit(12).lean(),
      ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    return NextResponse.json({
      stats: {
        totalProjects,
        publishedBlogs,
        draftBlogs,
        galleryImages,
        galleryAlbums,
        unreadMessages,
        totalMessages,
        totalExperiences,
      },
      recentActivity: recentActivity.map((a) => ({
        id: String(a._id),
        action: a.action,
        entityType: a.entityType,
        entityTitle: a.entityTitle,
        actorEmail: a.actorEmail,
        createdAt: a.createdAt,
      })),
      recentMessages: recentMessages.map((m) => ({
        id: String(m._id),
        fullName: m.fullName,
        email: m.email,
        subject: m.subject,
        status: m.status,
        createdAt: m.createdAt,
      })),
    });
  } catch (err) {
    console.error("Dashboard stats error:", err);
    return NextResponse.json({ error: "Failed to load dashboard data." }, { status: 500 });
  }
}
