"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  Edit3,
  ExternalLink,
  Loader2,
  Plus,
  Save,
  Star,
  Trash2,
  X,
} from "lucide-react";
import type { ProjectDTO } from "@/lib/defaults";
import { ImageUploader } from "@/components/admin/ImageUploader";

interface ProjectFormState {
  title: string;
  slug: string;
  tagline: string;
  description: string;
  problemSolved: string;
  solution: string;
  roleText: string;
  outcome: string;
  technologiesText: string;
  category: string;
  coverImage: string;
  screenshots: { url: string; alt: string; caption?: string }[];
  liveUrl: string;
  extraLinksText: string;
  githubUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  seoTitle: string;
  seoDescription: string;
}

const EMPTY_PROJECT: ProjectFormState = {
  title: "",
  slug: "",
  tagline: "",
  description: "",
  problemSolved: "",
  solution: "",
  roleText: "",
  outcome: "",
  technologiesText: "",
  category: "Full-Stack Platform",
  coverImage: "",
  screenshots: [],
  liveUrl: "",
  extraLinksText: "",
  githubUrl: "",
  featured: false,
  published: true,
  order: 0,
  seoTitle: "",
  seoDescription: "",
};

export function ProjectsManager({ initialProjects }: { initialProjects: ProjectDTO[] }) {
  const [projects, setProjects] = useState<ProjectDTO[]>(initialProjects);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_PROJECT);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_PROJECT, order: projects.length + 1 });
    setShowForm(true);
    setFeedback(null);
  };

  const openEdit = (p: ProjectDTO) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      tagline: p.tagline,
      description: p.description,
      problemSolved: p.problemSolved,
      solution: p.solution,
      roleText: p.roleAndContribution.join("\n"),
      outcome: p.outcome,
      technologiesText: p.technologies.join(", "),
      category: p.category,
      coverImage: p.coverImage,
      screenshots: p.screenshots || [],
      liveUrl: p.liveUrl,
      extraLinksText: (p.extraLinks || []).map((l) => `${l.label} | ${l.url}`).join("\n"),
      githubUrl: p.githubUrl,
      featured: p.featured,
      published: p.published,
      order: p.order,
      seoTitle: p.seoTitle,
      seoDescription: p.seoDescription,
    });
    setShowForm(true);
    setFeedback(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const extraLinks = form.extraLinksText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, url] = line.split("|").map((s) => s.trim());
        return { label: label || "Link", url: url || "" };
      })
      .filter((l) => l.url);

    const payload = {
      title: form.title,
      slug: form.slug,
      tagline: form.tagline,
      description: form.description,
      problemSolved: form.problemSolved,
      solution: form.solution,
      roleAndContribution: form.roleText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      outcome: form.outcome,
      technologies: form.technologiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      category: form.category,
      coverImage: form.coverImage,
      screenshots: form.screenshots,
      liveUrl: form.liveUrl,
      extraLinks,
      githubUrl: form.githubUrl,
      featured: form.featured,
      published: form.published,
      order: Number(form.order) || 0,
      seoTitle: form.seoTitle,
      seoDescription: form.seoDescription,
    };

    try {
      const url = editingId ? `/api/admin/projects/${editingId}` : "/api/admin/projects";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { item?: ProjectDTO; error?: string };
      if (!res.ok || !data.item) {
        setFeedback({ type: "err", msg: data.error || "Failed to save project." });
        return;
      }

      if (editingId) {
        setProjects((prev) => prev.map((it) => (it.id === editingId ? data.item! : it)));
        setFeedback({ type: "ok", msg: "Project updated successfully." });
      } else {
        setProjects((prev) => [...prev, data.item!]);
        setFeedback({ type: "ok", msg: "Project created successfully." });
      }
      setShowForm(false);
    } catch {
      setFeedback({ type: "err", msg: "Network error while saving project." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project permanently?")) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setFeedback({ type: "ok", msg: "Project deleted." });
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-slate-900">
            Projects Portfolio ({projects.length})
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Add unlimited projects with problem/solution breakdowns, screenshots, and custom SEO.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 self-start"
        >
          <Plus className="w-4 h-4" />
          New Project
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
              {editingId ? "Edit Project" : "Create Project"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1.5 rounded-md text-slate-400 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1">Project Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">URL Slug (auto if blank)</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="saarthii-b2b-platform"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Category *</label>
              <input
                type="text"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="B2B Travel & Fintech"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Display Order</label>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="flex items-center gap-5 pt-5 text-sm">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                <span>Featured</span>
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

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">One-Line Tagline</label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Summary Description *</label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Problem Solved</label>
              <textarea
                rows={4}
                value={form.problemSolved}
                onChange={(e) => setForm({ ...form, problemSolved: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Engineering Solution</label>
              <textarea
                rows={4}
                value={form.solution}
                onChange={(e) => setForm({ ...form, solution: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Role &amp; Contributions (one per line)
              </label>
              <textarea
                rows={4}
                value={form.roleText}
                onChange={(e) => setForm({ ...form, roleText: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Outcome / Impact</label>
              <textarea
                rows={4}
                value={form.outcome}
                onChange={(e) => setForm({ ...form, outcome: e.target.value })}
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
              value={form.technologiesText}
              onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
              placeholder="Next.js, NestJS, TypeScript, MongoDB, Redis, AWS, Docker"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Live URL</label>
              <input
                type="url"
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">GitHub URL</label>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                placeholder="https://github.com/salmannizam/..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Additional Portal Links (optional, one per line as: Label | https://url)
            </label>
            <textarea
              rows={2}
              value={form.extraLinksText}
              onChange={(e) => setForm({ ...form, extraLinksText: e.target.value })}
              placeholder="Wallet Portal | https://wallet.saarthii.co.in"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
            />
          </div>

          {/* Cover & Screenshots Upload */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-600">Cover Image</label>
              <input
                type="text"
                value={form.coverImage}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                placeholder="/api/media/projects/..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <ImageUploader
                folder="projects"
                label="Upload Cover Image"
                onUploaded={(files) => {
                  if (files[0]) setForm((f) => ({ ...f, coverImage: files[0].imageUrl }));
                }}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-600">
                Screenshots ({form.screenshots.length})
              </label>
              <ImageUploader
                folder="projects"
                multiple
                label="Upload Project Screenshots"
                onUploaded={(files) =>
                  setForm((f) => ({
                    ...f,
                    screenshots: [
                      ...f.screenshots,
                      ...files.map((file) => ({
                        url: file.imageUrl,
                        alt: file.originalName.replace(/\.[^.]+$/, ""),
                        caption: "",
                      })),
                    ],
                  }))
                }
              />
              {form.screenshots.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {form.screenshots.map((shot, idx) => (
                    <div
                      key={`${shot.url}-${idx}`}
                      className="relative w-16 h-12 rounded border border-slate-200 overflow-hidden"
                    >
                      <Image src={shot.url} alt={shot.alt} fill sizes="64px" className="object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((f) => ({
                            ...f,
                            screenshots: f.screenshots.filter((_, i) => i !== idx),
                          }))
                        }
                        className="absolute top-0.5 right-0.5 bg-slate-900/80 text-white rounded p-0.5"
                      >
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* SEO Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">SEO Title Override</label>
              <input
                type="text"
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">SEO Meta Description</label>
              <input
                type="text"
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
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
              <span>{editingId ? "Update Project" : "Create Project"}</span>
            </button>
          </div>
        </form>
      ) : null}

      {/* Projects List */}
      <div className="space-y-3">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display font-semibold text-base text-slate-900">{p.title}</h3>
                {p.featured ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-mono">
                    <Star className="w-3 h-3 fill-current" />
                    Featured
                  </span>
                ) : null}
                {!p.published ? (
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[11px] font-mono">
                    Draft / Hidden
                  </span>
                ) : null}
              </div>
              <p className="text-xs font-mono text-slate-500">
                /projects/{p.slug} · {p.category} · {p.technologies.slice(0, 4).join(", ")}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {p.published ? (
                <Link
                  href={`/projects/${p.slug}`}
                  target="_blank"
                  className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                  title="View live project page"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              ) : null}
              <button
                type="button"
                onClick={() => openEdit(p)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(p.id)}
                className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                aria-label="Delete project"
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
