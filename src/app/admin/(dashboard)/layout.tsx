import type { ReactNode } from "react";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ContactMessage } from "@/models/ContactMessage";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdminPage();

  let unreadCount = 0;
  try {
    await connectDB();
    unreadCount = await ContactMessage.countDocuments({ status: "unread" });
  } catch {
    unreadCount = 0;
  }

  return (
    <AdminShell admin={admin} unreadCount={unreadCount}>
      {children}
    </AdminShell>
  );
}
