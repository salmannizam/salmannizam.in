"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  Briefcase,
  ExternalLink,
  FileText,
  FolderKanban,
  Images,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  UserCircle,
  X,
} from "lucide-react";
import type { AuthenticatedAdmin } from "@/lib/auth";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Profile & Skills", href: "/admin/profile", icon: UserCircle },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Gallery Studio", href: "/admin/gallery", icon: Images },
  { label: "Blog Studio", href: "/admin/blog", icon: FileText },
  { label: "Messages", href: "/admin/messages", icon: Mail, showUnread: true },
  { label: "SEO & Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({
  admin,
  unreadCount,
  children,
}: {
  admin: AuthenticatedAdmin;
  unreadCount: number;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const navContent = (
    <div className="flex flex-col h-full bg-[#FCFBF8]">
      <div className="px-5 py-5 border-b border-stone-200 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full bg-obsidian text-copper flex items-center justify-center font-editorial italic text-lg shadow-xs">
            SN
          </span>
          <div>
            <p className="font-display font-semibold text-sm text-stone-900 leading-tight">
              Salman Studio
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
              salmannizam.in
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-stone-500 hover:bg-stone-100"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav aria-label="Admin navigation" className="flex-1 p-3.5 space-y-1 overflow-y-auto">
        <p className="px-3 pb-1.5 pt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
          Workspace
        </p>
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-150",
                active
                  ? "bg-obsidian text-ink-light shadow-xs"
                  : "text-stone-600 hover:bg-stone-200/60 hover:text-stone-900"
              )}
            >
              <span className="flex items-center gap-3">
                <Icon className={cn("w-4 h-4", active ? "text-copper" : "text-stone-400")} />
                <span>{item.label}</span>
              </span>
              {item.showUnread && unreadCount > 0 ? (
                <span
                  className={cn(
                    "px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold",
                    active ? "bg-copper text-obsidian" : "bg-amber-100 text-amber-900"
                  )}
                >
                  {unreadCount}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-stone-200 space-y-3 bg-stone-100/60">
        <div className="text-xs">
          <p className="font-semibold text-stone-900 truncate">{admin.name}</p>
          <p className="text-stone-500 truncate font-mono text-[11px]">{admin.email}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            disabled={loggingOut}
            onClick={() => void handleLogout()}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 bg-white text-xs font-medium text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F5F4F0] text-stone-900">
      <aside className="hidden lg:block w-64 shrink-0 border-r border-stone-200 sticky top-0 h-screen">
        {navContent}
      </aside>

      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-obsidian/50 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {navContent}
          </aside>
        </div>
      ) : null}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden sticky top-0 z-30 bg-[#FCFBF8] border-b border-stone-200 px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open admin menu"
            className="p-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-100"
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="font-display font-semibold text-sm text-stone-900">Salman Studio</span>
          <Link href="/" target="_blank" className="text-xs font-mono text-stone-600">
            Site ↗
          </Link>
        </header>

        <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
