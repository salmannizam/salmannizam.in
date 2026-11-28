import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { requireAdminApi } from "@/lib/auth";
import { ContactMessage } from "@/models/ContactMessage";

export async function GET(request: Request) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || "all";
    const q = (searchParams.get("q") || "").trim();

    const filter: Record<string, unknown> = {};
    if (status === "unread" || status === "read" || status === "archived") {
      filter.status = status;
    }
    if (q) {
      const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { fullName: { $regex: escaped, $options: "i" } },
        { email: { $regex: escaped, $options: "i" } },
        { company: { $regex: escaped, $options: "i" } },
        { subject: { $regex: escaped, $options: "i" } },
        { message: { $regex: escaped, $options: "i" } },
      ];
    }

    await connectDB();
    const messages = await ContactMessage.find(filter).sort({ createdAt: -1 }).lean();
    const counts = {
      all: await ContactMessage.countDocuments(),
      unread: await ContactMessage.countDocuments({ status: "unread" }),
      read: await ContactMessage.countDocuments({ status: "read" }),
      archived: await ContactMessage.countDocuments({ status: "archived" }),
    };

    return NextResponse.json({
      messages: messages.map((m) => ({ ...m, id: String(m._id) })),
      counts,
    });
  } catch (err) {
    console.error("Admin get messages error:", err);
    return NextResponse.json({ error: "Failed to load messages." }, { status: 500 });
  }
}
