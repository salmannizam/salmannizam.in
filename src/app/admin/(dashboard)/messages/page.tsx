import { connectDB } from "@/lib/db";
import { ContactMessage } from "@/models/ContactMessage";
import {
  MessagesManager,
  type ContactMessageDTO,
} from "@/components/admin/MessagesManager";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  await connectDB();
  const docs = await ContactMessage.find().sort({ createdAt: -1 }).lean();

  const messages: ContactMessageDTO[] = docs.map((m) => ({
    id: String(m._id),
    fullName: m.fullName,
    email: m.email,
    company: m.company || "",
    phone: m.phone || "",
    subject: m.subject,
    message: m.message,
    status: m.status,
    notifiedByEmail: Boolean(m.notifiedByEmail),
    createdAt: m.createdAt ? new Date(m.createdAt).toISOString() : new Date().toISOString(),
  }));

  return <MessagesManager initialMessages={messages} />;
}
