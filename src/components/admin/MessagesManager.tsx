"use client";

import { useMemo, useState } from "react";
import {
  Archive,
  Building2,
  Mail,
  MailOpen,
  Phone,
  Search,
  Trash2,
} from "lucide-react";
import { cn, formatDate } from "@/lib/utils";

export interface ContactMessageDTO {
  id: string;
  fullName: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "archived";
  notifiedByEmail: boolean;
  createdAt: string;
}

export function MessagesManager({
  initialMessages,
}: {
  initialMessages: ContactMessageDTO[];
}) {
  const [messages, setMessages] = useState<ContactMessageDTO[]>(initialMessages);
  const [statusFilter, setStatusFilter] = useState<"all" | "unread" | "read" | "archived">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(initialMessages[0]?.id || null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return messages.filter((m) => {
      if (statusFilter !== "all" && m.status !== statusFilter) return false;
      if (!q) return true;
      return (
        m.fullName.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.company.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    });
  }, [messages, statusFilter, query]);

  const selected = useMemo(
    () => messages.find((m) => m.id === selectedId) || filtered[0] || null,
    [messages, selectedId, filtered]
  );

  const updateStatus = async (id: string, nextStatus: "unread" | "read" | "archived") => {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status: nextStatus } : m))
      );
    }
  };

  const handleSelect = (msg: ContactMessageDTO) => {
    setSelectedId(msg.id);
    if (msg.status === "unread") {
      void updateStatus(msg.id, "read");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message permanently?")) return;
    const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      if (selectedId === id) setSelectedId(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-slate-900">
            Contact Inquiries ({messages.length})
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review, archive, search, and respond to inquiries submitted via{" "}
            <span className="font-mono">/contact</span>.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search messages..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(["all", "unread", "read", "archived"] as const).map((tab) => {
          const count =
            tab === "all"
              ? messages.length
              : messages.filter((m) => m.status === tab).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors",
                statusFilter === tab
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              )}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-12 text-center text-sm text-slate-500">
          No messages match the current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Inbox List */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
            {filtered.map((msg) => {
              const isSelected = selected?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => handleSelect(msg)}
                  className={cn(
                    "w-full text-left p-4 transition-colors space-y-1",
                    isSelected ? "bg-slate-100/90" : "hover:bg-slate-50"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 min-w-0">
                      {msg.status === "unread" ? (
                        <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                      ) : null}
                      <span
                        className={cn(
                          "text-sm truncate",
                          msg.status === "unread"
                            ? "font-semibold text-slate-900"
                            : "font-medium text-slate-700"
                        )}
                      >
                        {msg.fullName}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 shrink-0">
                      {formatDate(msg.createdAt)}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-800 truncate">{msg.subject}</p>
                  <p className="text-xs text-slate-500 line-clamp-1">{msg.message}</p>
                </button>
              );
            })}
          </div>

          {/* Reading Pane */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            {selected ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="space-y-1">
                    <h2 className="font-display text-xl font-semibold text-slate-900">
                      {selected.subject}
                    </h2>
                    <p className="text-xs font-mono text-slate-500">
                      Received {formatDate(selected.createdAt)} · Status:{" "}
                      <span className="uppercase">{selected.status}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        void updateStatus(
                          selected.id,
                          selected.status === "unread" ? "read" : "unread"
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {selected.status === "unread" ? (
                        <>
                          <MailOpen className="w-3.5 h-3.5" />
                          Mark Read
                        </>
                      ) : (
                        <>
                          <Mail className="w-3.5 h-3.5" />
                          Mark Unread
                        </>
                      )}
                    </button>
                    {selected.status !== "archived" ? (
                      <button
                        type="button"
                        onClick={() => void updateStatus(selected.id, "archived")}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Archive className="w-3.5 h-3.5" />
                        Archive
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => void handleDelete(selected.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-lg bg-slate-50 text-xs">
                  <div>
                    <span className="text-slate-400 block">From</span>
                    <span className="font-medium text-slate-900">{selected.fullName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Email</span>
                    <a
                      href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                      className="font-medium text-amber-700 hover:underline"
                    >
                      {selected.email}
                    </a>
                  </div>
                  {selected.company ? (
                    <div className="inline-flex items-center gap-1.5 text-slate-700">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>{selected.company}</span>
                    </div>
                  ) : null}
                  {selected.phone ? (
                    <div className="inline-flex items-center gap-1.5 text-slate-700">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{selected.phone}</span>
                    </div>
                  ) : null}
                </div>

                <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Reply via Email
                  </a>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
