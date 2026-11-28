"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Edit3,
  Loader2,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import type { ExperienceDTO } from "@/lib/defaults";
import { formatExperienceDuration } from "@/lib/utils";
import { ImageUploader } from "@/components/admin/ImageUploader";

const EMPTY_FORM = {
  company: "",
  position: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  dateLabel: "",
  location: "Gurugram, Haryana, India",
  description: "",
  responsibilitiesText: "",
  achievementsText: "",
  technologiesText: "",
  companyWebsite: "",
  companyLogo: "",
  published: true,
};

export function ExperienceManager({
  initialItems,
}: {
  initialItems: ExperienceDTO[];
}) {
  const [items, setItems] = useState<ExperienceDTO[]>(initialItems);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    setFeedback(null);
  };

  const openEdit = (item: ExperienceDTO) => {
    setEditingId(item.id);
    setForm({
      company: item.company,
      position: item.position,
      startDate: item.startDate,
      endDate: item.endDate,
      isCurrent: item.isCurrent,
      dateLabel: item.dateLabel,
      location: item.location,
      description: item.description,
      responsibilitiesText: item.responsibilities.join("\n"),
      achievementsText: item.achievements.join("\n"),
      technologiesText: item.technologies.join(", "),
      companyWebsite: item.companyWebsite,
      companyLogo: item.companyLogo,
      published: item.published,
    });
    setShowForm(true);
    setFeedback(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      company: form.company,
      position: form.position,
      startDate: form.startDate,
      endDate: form.endDate,
      isCurrent: form.isCurrent,
      dateLabel: form.dateLabel,
      location: form.location,
      description: form.description,
      responsibilities: form.responsibilitiesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      achievements: form.achievementsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: form.technologiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      companyWebsite: form.companyWebsite,
      companyLogo: form.companyLogo,
      order: editingId
        ? items.find((i) => i.id === editingId)?.order ?? 1
        : items.length + 1,
      published: form.published,
    };

    try {
      const url = editingId ? `/api/admin/experience/${editingId}` : "/api/admin/experience";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { item?: ExperienceDTO; error?: string };
      if (!res.ok || !data.item) {
        setFeedback({ type: "err", msg: data.error || "Failed to save experience." });
        return;
      }

      if (editingId) {
        setItems((prev) => prev.map((it) => (it.id === editingId ? data.item! : it)));
        setFeedback({ type: "ok", msg: "Experience role updated." });
      } else {
        setItems((prev) => [...prev, data.item!]);
        setFeedback({ type: "ok", msg: "New experience role created." });
      }
      setShowForm(false);
    } catch {
      setFeedback({ type: "err", msg: "Network error while saving experience." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this career entry?")) return;
    const res = await fetch(`/api/admin/experience/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      setFeedback({ type: "ok", msg: "Career entry deleted." });
    }
  };

  const handleMove = async (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[idx], next[target]] = [next[target], next[idx]];
    setItems(next);
    await fetch("/api/admin/experience", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds: next.map((i) => i.id) }),
    });
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-slate-900">
            Professional Experience
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Edit employment dates, ongoing status, responsibilities, achievements, and display order.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors self-start"
        >
          <Plus className="w-4 h-4" />
          Add Role
        </button>
      </div>

      {feedback ? (
        <div
          className={`p-3.5 rounded-lg border text-sm flex items-center gap-2 ${
            feedback.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedback.msg}</span>
        </div>
      ) : null}

      {showForm ? (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display font-semibold text-base text-slate-900">
              {editingId ? "Edit Career Role" : "Add Career Role"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1.5 rounded-md text-slate-400 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Company Name *</label>
              <input
                type="text"
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Position / Role *</label>
              <input
                type="text"
                required
                value={form.position}
                onChange={(e) => setForm({ ...form, position: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Start Date</label>
              <input
                type="text"
                placeholder="e.g. July 2022"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">End Date</label>
              <input
                type="text"
                placeholder="Leave blank if current/open"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Custom Display Date Label (Optional override)
              </label>
              <input
                type="text"
                placeholder="e.g. Current Role / Started March 2024"
                value={form.dateLabel}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Company Website</label>
              <input
                type="url"
                placeholder="https://..."
                value={form.companyWebsite}
                onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-4 pt-4 text-sm">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isCurrent}
                  onChange={(e) => setForm({ ...form, isCurrent: e.target.checked })}
                />
                <span>Current role</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm({ ...form, published: e.target.checked })}
                />
                <span>Published</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Optional Company Logo URL
              </label>
              <input
                type="text"
                value={form.companyLogo}
                onChange={(e) => setForm({ ...form, companyLogo: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <ImageUploader
              folder="profile"
              label="Upload Company Logo"
              onUploaded={(files) => {
                if (files[0]) setForm((f) => ({ ...f, companyLogo: files[0].imageUrl }));
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Role Overview</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Responsibilities (one per line)
              </label>
              <textarea
                rows={5}
                value={form.responsibilitiesText}
                onChange={(e) => setForm({ ...form, responsibilitiesText: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Verified Achievements (one per line)
              </label>
              <textarea
                rows={5}
                value={form.achievementsText}
                onChange={(e) => setForm({ ...form, achievementsText: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Technologies (comma-separated)
            </label>
            <input
              type="text"
              placeholder="Next.js, NestJS, MongoDB, Redis, AWS, Docker"
              value={form.technologiesText}
              onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              <span>{editingId ? "Save Changes" : "Create Role"}</span>
            </button>
          </div>
        </form>
      ) : null}

      {/* List */}
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display font-semibold text-base text-slate-900">
                  {item.company}
                </h3>
                {item.isCurrent ? (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-mono">
                    Current
                  </span>
                ) : null}
                {!item.published ? (
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[11px] font-mono">
                    Hidden
                  </span>
                ) : null}
              </div>
              <p className="text-sm text-slate-700">{item.position}</p>
              <p className="text-xs font-mono text-slate-500">
                {formatExperienceDuration(item) || "Dates editable"} · {item.location}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => void handleMove(idx, -1)}
                aria-label="Move up"
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === items.length - 1}
                onClick={() => void handleMove(idx, 1)}
                aria-label="Move down"
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(item.id)}
                className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                aria-label="Delete role"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
