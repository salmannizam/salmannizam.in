"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Code2,
  Edit3,
  ExternalLink,
  Eye,
  Heading2,
  Loader2,
  Plus,
  Quote,
  Save,
  Send,
  Trash2,
  X,
} from "lucide-react";
import type { BlogPostDTO } from "@/lib/defaults";
import { estimateReadingTime, formatDate } from "@/lib/utils";
import { ImageUploader } from "@/components/admin/ImageUploader";

interface BlogFormState {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string;
  category: string;
  tagsText: string;
  authorName: string;
  status: "draft" | "published";
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
}

const EMPTY_BLOG: BlogFormState = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  coverAlt: "",
  category: "Engineering",
  tagsText: "",
  authorName: "Salman Nizam",
  status: "draft",
  featured: false,
  seoTitle: "",
  seoDescription: "",
  ogImage: "",
};

function renderSimpleClientPreview(md: string): string {
  // Lightweight safe preview for editor pane (actual public page renders via sanitized server markdown)
  const escaped = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped
    .replace(/```([\s\S]*?)```/g, "<pre><code>$1</code></pre>")
    .replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^> (.*)$/gm, "<blockquote>$1</blockquote>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/^(.+)$/gm, (m) => (m.startsWith("<") ? m : `<p>${m}</p>`));
}

export function BlogManager({ initialPosts }: { initialPosts: BlogPostDTO[] }) {
  const [posts, setPosts] = useState<BlogPostDTO[]>(initialPosts);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [form, setForm] = useState<BlogFormState>(EMPTY_BLOG);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const readingMinutes = useMemo(() => estimateReadingTime(form.content), [form.content]);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_BLOG);
    setShowEditor(true);
    setShowPreview(false);
    setFeedback(null);
  };

  const openEdit = (post: BlogPostDTO) => {
    setEditingId(post.id);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage,
      coverAlt: post.coverAlt,
      category: post.category,
      tagsText: post.tags.join(", "),
      authorName: post.authorName || "Salman Nizam",
      status: post.status,
      featured: post.featured,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      ogImage: post.ogImage,
    });
    setShowEditor(true);
    setShowPreview(false);
    setFeedback(null);
  };

  const insertSnippet = (before: string, after = "") => {
    const el = contentRef.current;
    if (!el) {
      setForm((f) => ({ ...f, content: `${f.content}\n${before}${after}` }));
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = form.content.slice(start, end);
    const updated =
      form.content.slice(0, start) + before + selected + after + form.content.slice(end);
    setForm((f) => ({ ...f, content: updated }));
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 0);
  };

  const saveArticle = async (targetStatus: "draft" | "published") => {
    setSaving(true);
    setFeedback(null);

    const payload = {
      title: form.title,
      slug: form.slug,
      excerpt: form.excerpt,
      content: form.content,
      coverImage: form.coverImage,
      coverAlt: form.coverAlt,
      category: form.category,
      tags: form.tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      authorName: form.authorName || "Salman Nizam",
      status: targetStatus,
      featured: form.featured,
      seoTitle: form.seoTitle,
      seoDescription: form.seoDescription,
      ogImage: form.ogImage,
    };

    try {
      const url = editingId ? `/api/admin/blog/${editingId}` : "/api/admin/blog";
      const res = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { post?: BlogPostDTO; error?: string };
      if (!res.ok || !data.post) {
        setFeedback({ type: "err", msg: data.error || "Failed to save blog post." });
        return;
      }

      if (editingId) {
        setPosts((prev) => prev.map((p) => (p.id === editingId ? data.post! : p)));
      } else {
        setPosts((prev) => [data.post!, ...prev]);
        setEditingId(data.post.id);
      }

      setForm((f) => ({
        ...f,
        slug: data.post!.slug,
        status: data.post!.status,
      }));

      setFeedback({
        type: "ok",
        msg:
          targetStatus === "published"
            ? "Article published live and added to sitemap."
            : "Saved as private draft (hidden from public pages & sitemap).",
      });
    } catch {
      setFeedback({ type: "err", msg: "Network error while saving article." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this blog post permanently?")) return;
    const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
      if (editingId === id) setShowEditor(false);
      setFeedback({ type: "ok", msg: "Blog post deleted." });
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-slate-900">
            Blog Publishing Studio ({posts.length})
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Write technical essays in Markdown with live preview, draft protection, and full SEO
            controls.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 self-start"
        >
          <Plus className="w-4 h-4" />
          Write New Article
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

      {showEditor ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <h2 className="font-display font-semibold text-base text-slate-900">
                {editingId ? "Edit Article" : "New Article"}
              </h2>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono ${
                  form.status === "published"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {form.status === "published" ? "Published" : "Draft"}
              </span>
              <span className="text-xs font-mono text-slate-400">
                ~{readingMinutes} min read
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {editingId && form.slug ? (
                <Link
                  href={`/blog/${form.slug}${form.status === "draft" ? "?preview=1" : ""}`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{form.status === "draft" ? "Preview Draft" : "View Live"}</span>
                </Link>
              ) : null}
              <button
                type="button"
                disabled={saving}
                onClick={() => void saveArticle("draft")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>Save Draft</span>
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void saveArticle("published")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 disabled:opacity-50"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>Publish</span>
              </button>
              <button
                type="button"
                onClick={() => setShowEditor(false)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
                aria-label="Close editor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1">Article Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Designing Fault-Tolerant NestJS Microservices with RabbitMQ"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-base font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">URL Slug (auto if blank)</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="nestjs-microservices-rabbitmq"
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="Backend Architecture"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={form.tagsText}
                onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                placeholder="NestJS, MongoDB, Microservices, DevOps"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-slate-700 pt-5">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              <span>Featured article spotlight</span>
            </label>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Excerpt / Summary</label>
            <textarea
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="Concise 1–2 sentence summary displayed on the blog listing and homepage."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          {/* Cover Image */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-5">
              <label className="block text-xs font-medium text-slate-600 mb-1">Cover Image URL</label>
              <input
                type="text"
                value={form.coverImage}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="block text-xs font-medium text-slate-600 mb-1">Cover Alt Text</label>
              <input
                type="text"
                value={form.coverAlt}
                onChange={(e) => setForm({ ...form, coverAlt: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="sm:col-span-3">
              <ImageUploader
                folder="blog"
                label="Upload Cover"
                onUploaded={(files) => {
                  if (files[0]) setForm((f) => ({ ...f, coverImage: files[0].imageUrl }));
                }}
              />
            </div>
          </div>

          {/* Comfortable Long-Form Markdown Editor */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => insertSnippet("\n## ", "")}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 text-xs hover:bg-slate-100"
                >
                  <Heading2 className="w-3.5 h-3.5" />
                  H2
                </button>
                <button
                  type="button"
                  onClick={() => insertSnippet("**", "**")}
                  className="px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 text-xs font-bold hover:bg-slate-100"
                >
                  B
                </button>
                <button
                  type="button"
                  onClick={() => insertSnippet("\n```ts\n", "\n```\n")}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 text-xs hover:bg-slate-100"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Code Block
                </button>
                <button
                  type="button"
                  onClick={() => insertSnippet("\n> ", "")}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-200 bg-slate-50 text-xs hover:bg-slate-100"
                >
                  <Quote className="w-3.5 h-3.5" />
                  Quote
                </button>
                <ImageUploader
                  folder="blog"
                  label="Insert Inline Image"
                  onUploaded={(files) => {
                    if (files[0]) {
                      insertSnippet(`\n![${files[0].originalName}](${files[0].imageUrl})\n`);
                    }
                  }}
                />
              </div>

              <button
                type="button"
                onClick={() => setShowPreview((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <Eye className="w-3.5 h-3.5" />
                {showPreview ? "Hide Split Preview" : "Show Split Preview"}
              </button>
            </div>

            <div className={showPreview ? "grid grid-cols-1 lg:grid-cols-2 gap-4" : ""}>
              <textarea
                ref={contentRef}
                rows={18}
                required
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder={`## Introduction\n\nWrite your article using Markdown. Headings (## and ###) automatically build the sticky Table of Contents on the live page.`}
                className="w-full p-4 rounded-lg border border-slate-300 font-mono text-sm leading-relaxed focus:outline-none focus:border-slate-900"
              />
              {showPreview ? (
                <div
                  className="p-5 rounded-lg border border-slate-200 bg-slate-50/70 article-prose-light max-h-[480px] overflow-y-auto"
                  dangerouslySetInnerHTML={{
                    __html: renderSimpleClientPreview(form.content || "_Start writing to preview..._"),
                  }}
                />
              ) : null}
            </div>
          </div>

          {/* SEO Panel */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">SEO Title</label>
              <input
                type="text"
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">SEO Description</label>
              <input
                type="text"
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Custom OG Image URL</label>
              <input
                type="text"
                value={form.ogImage}
                onChange={(e) => setForm({ ...form, ogImage: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Posts Table/List */}
      {posts.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-xl p-12 text-center space-y-2">
          <p className="font-display font-medium text-base text-slate-900">No articles yet</p>
          <p className="text-sm text-slate-500">
            Click &ldquo;Write New Article&rdquo; to create your first draft or publish directly to{" "}
            <span className="font-mono">/blog</span>.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display font-semibold text-base text-slate-900">
                    {post.title}
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                      post.status === "published"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {post.status === "published" ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="text-xs font-mono text-slate-500">
                  /blog/{post.slug} · {post.category} · {post.readingTimeMinutes} min read ·{" "}
                  {post.publishedAt
                    ? `Published ${formatDate(post.publishedAt)}`
                    : `Updated ${formatDate(post.updatedAt || post.createdAt)}`}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/blog/${post.slug}${post.status === "draft" ? "?preview=1" : ""}`}
                  target="_blank"
                  className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                  title={post.status === "draft" ? "Preview Draft" : "Open Published Article"}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEdit(post)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(post.id)}
                  className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                  aria-label="Delete article"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
