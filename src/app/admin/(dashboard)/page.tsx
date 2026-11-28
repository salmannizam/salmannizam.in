import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FilePenLine,
  FileText,
  FolderKanban,
  Images,
  Mail,
  Plus,
} from "lucide-react";
import { connectDB } from "@/lib/db";
import { Project } from "@/models/Project";
import { BlogPost } from "@/models/BlogPost";
import { GalleryImage } from "@/models/GalleryImage";
import { ContactMessage } from "@/models/ContactMessage";
import { ActivityLog } from "@/models/ActivityLog";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  await connectDB();

  const [
    totalProjects,
    publishedBlogs,
    draftBlogs,
    galleryImages,
    unreadMessages,
    totalMessages,
    recentActivity,
    recentMessages,
  ] = await Promise.all([
    Project.countDocuments(),
    BlogPost.countDocuments({ status: "published" }),
    BlogPost.countDocuments({ status: "draft" }),
    GalleryImage.countDocuments(),
    ContactMessage.countDocuments({ status: "unread" }),
    ContactMessage.countDocuments(),
    ActivityLog.find().sort({ createdAt: -1 }).limit(10).lean(),
    ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  const statCards = [
    {
      label: "Total Projects",
      value: totalProjects,
      href: "/admin/projects",
      icon: FolderKanban,
      accent: "text-stone-900",
    },
    {
      label: "Published Blogs",
      value: publishedBlogs,
      href: "/admin/blog",
      icon: FileText,
      accent: "text-emerald-700",
    },
    {
      label: "Draft Blogs",
      value: draftBlogs,
      href: "/admin/blog",
      icon: FilePenLine,
      accent: "text-amber-700",
    },
    {
      label: "Gallery Photos",
      value: galleryImages,
      href: "/admin/gallery",
      icon: Images,
      accent: "text-stone-900",
    },
    {
      label: "Unread Messages",
      value: unreadMessages,
      sub: `${totalMessages} total`,
      href: "/admin/messages",
      icon: Mail,
      accent: unreadMessages > 0 ? "text-amber-700" : "text-stone-900",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-copper-dark">
            Executive Overview
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mt-1">
            Dashboard
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Manage content, gallery uploads, blog publishing, inquiries, and SEO for{" "}
            <span className="font-mono text-stone-700">salmannizam.in</span>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/blog"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-obsidian text-ink-light text-xs font-medium hover:bg-stone-800 transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-copper" />
            New Article
          </Link>
          <Link
            href="/admin/gallery"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-stone-200 bg-white text-stone-800 text-xs font-medium hover:bg-stone-50 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Upload Photos
          </Link>
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-stone-200 bg-white text-stone-800 text-xs font-medium hover:bg-stone-50 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Project
          </Link>
        </div>
      </div>

      {/* Crisp Executive KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group bg-white border border-stone-200 rounded-2xl p-5 hover:border-stone-400 transition-colors space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-stone-500">{card.label}</span>
                <Icon className="w-4 h-4 text-stone-400 group-hover:text-copper-dark transition-colors" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className={`font-display text-3xl font-semibold tabular-nums ${card.accent}`}>
                  {card.value}
                </span>
                {card.sub ? <span className="text-xs text-stone-400">{card.sub}</span> : null}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
            <h2 className="font-display font-semibold text-base text-stone-900">
              Recent Contact Inquiries
            </h2>
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-stone-900"
            >
              Open Inbox
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentMessages.length > 0 ? (
            <div className="divide-y divide-stone-100">
              {recentMessages.map((msg) => (
                <Link
                  key={String(msg._id)}
                  href="/admin/messages"
                  className="flex items-start justify-between gap-4 px-6 py-4 hover:bg-stone-50 transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      {msg.status === "unread" ? (
                        <span className="w-2 h-2 rounded-full bg-copper shrink-0" />
                      ) : null}
                      <p className="text-sm font-medium text-stone-900 truncate">{msg.subject}</p>
                    </div>
                    <p className="text-xs text-stone-500 truncate">
                      {msg.fullName} · {msg.email}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-stone-400 shrink-0">
                    {formatDate(msg.createdAt)}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center text-sm text-stone-500">
              No contact submissions yet. Messages from <span className="font-mono">/contact</span>{" "}
              appear here automatically.
            </div>
          )}
        </section>

        <section className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-200">
            <h2 className="font-display font-semibold text-base text-stone-900">Recent Activity</h2>
          </div>

          {recentActivity.length > 0 ? (
            <ul className="divide-y divide-stone-100">
              {recentActivity.map((act) => (
                <li
                  key={String(act._id)}
                  className="px-6 py-3.5 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm text-stone-800">
                      <span className="font-medium">{act.action}</span>
                      {act.entityTitle ? (
                        <span className="text-stone-500"> — {act.entityTitle}</span>
                      ) : null}
                    </p>
                    <p className="text-[10px] font-mono text-stone-400 uppercase mt-0.5">
                      {act.entityType}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-stone-400 shrink-0">
                    <Clock className="w-3 h-3" />
                    {formatDate(act.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-10 text-center text-sm text-stone-500">
              Activity logs record edits, uploads, and publications automatically.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
