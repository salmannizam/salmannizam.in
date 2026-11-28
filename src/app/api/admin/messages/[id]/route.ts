import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { logAdminActivity, requireAdminApi } from "@/lib/auth";
import { ContactMessage } from "@/models/ContactMessage";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid message ID." }, { status: 400 });
  }

  try {
    const body = (await request.json()) as { status?: string };
    if (!body.status || !["unread", "read", "archived"].includes(body.status)) {
      return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
    }

    await connectDB();
    const updated = await ContactMessage.findByIdAndUpdate(
      id,
      { $set: { status: body.status } },
      { new: true }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    return NextResponse.json({ message: { ...updated, id: String(updated._id) } });
  } catch (err) {
    console.error("Update message error:", err);
    return NextResponse.json({ error: "Failed to update message." }, { status: 500 });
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
    return NextResponse.json({ error: "Invalid message ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await ContactMessage.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Message not found." }, { status: 404 });
    }

    await logAdminActivity({
      action: "Deleted contact message",
      entityType: "message",
      entityTitle: `${deleted.fullName} — ${deleted.subject}`,
      actorEmail: auth.admin.email,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete message error:", err);
    return NextResponse.json({ error: "Failed to delete message." }, { status: 500 });
  }
}
