"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Save, Server } from "lucide-react";
import type { SettingsDTO } from "@/lib/defaults";
import { ImageUploader } from "@/components/admin/ImageUploader";

export function SettingsManager({
  initialSettings,
  smtpConfigured,
  storageProvider,
}: {
  initialSettings: SettingsDTO;
  smtpConfigured: boolean;
  storageProvider: string;
}) {
  const [settings, setSettings] = useState<SettingsDTO>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setFeedback({ type: "err", msg: data.error || "Failed to update settings." });
        return;
      }
      setFeedback({ type: "ok", msg: "SEO and site settings saved successfully." });
    } catch {
      setFeedback({ type: "err", msg: "Network error while saving settings." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSave(e)} className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-slate-900">
            SEO &amp; Site Settings
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Control global metadata, canonical domain, Google Search Console verification, and GA4
            without editing source code.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 disabled:opacity-60 self-start"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? "Saving..." : "Save Settings"}</span>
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

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-display font-semibold text-base text-slate-900 border-b border-slate-100 pb-3">
          Global SEO &amp; Indexing
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Site Name</label>
            <input
              type="text"
              required
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Canonical Domain (Apex without www)
            </label>
            <input
              type="url"
              required
              value={settings.canonicalUrl}
              onChange={(e) => setSettings({ ...settings, canonicalUrl: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Default SEO Title</label>
          <input
            type="text"
            required
            value={settings.defaultSeoTitle}
            onChange={(e) => setSettings({ ...settings, defaultSeoTitle: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Default Meta Description
          </label>
          <textarea
            rows={3}
            required
            value={settings.defaultSeoDescription}
            onChange={(e) => setSettings({ ...settings, defaultSeoDescription: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-8">
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Default Open Graph Image URL (default: /opengraph-image)
            </label>
            <input
              type="text"
              value={settings.defaultOgImage}
              onChange={(e) => setSettings({ ...settings, defaultOgImage: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
            />
          </div>
          <div className="sm:col-span-4">
            <ImageUploader
              folder="profile"
              label="Upload Custom OG Image"
              onUploaded={(files) => {
                if (files[0]) setSettings((s) => ({ ...s, defaultOgImage: files[0].imageUrl }));
              }}
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-slate-700 pt-1">
          <input
            type="checkbox"
            checked={settings.robotsIndex}
            onChange={(e) => setSettings({ ...settings, robotsIndex: e.target.checked })}
          />
          <span>Allow search engines to index public pages (robots.txt &amp; meta robots)</span>
        </label>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-display font-semibold text-base text-slate-900 border-b border-slate-100 pb-3">
          Google Search Console, Analytics &amp; Social Handles
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Google Site Verification Code
            </label>
            <input
              type="text"
              placeholder="Paste content token from GSC"
              value={settings.googleSiteVerification}
              onChange={(e) =>
                setSettings({ ...settings, googleSiteVerification: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Google Analytics 4 ID
            </label>
            <input
              type="text"
              placeholder="G-XXXXXXXXXX"
              value={settings.gaMeasurementId}
              onChange={(e) => setSettings({ ...settings, gaMeasurementId: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              X / Twitter Creator Handle (Optional)
            </label>
            <input
              type="text"
              placeholder="@handle"
              value={settings.twitterHandle}
              onChange={(e) => setSettings({ ...settings, twitterHandle: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
            />
          </div>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-display font-semibold text-base text-slate-900 border-b border-slate-100 pb-3">
          Brand Copy &amp; Runtime Status
        </h2>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Footer Tagline</label>
          <textarea
            rows={2}
            value={settings.footerTagline}
            onChange={(e) => setSettings({ ...settings, footerTagline: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Contact Response Time Note
          </label>
          <input
            type="text"
            value={settings.contactResponseTime}
            onChange={(e) => setSettings({ ...settings, contactResponseTime: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-50 flex items-center gap-3">
            <Server className="w-4 h-4 text-slate-500" />
            <div>
              <p className="font-semibold text-slate-800">Media Storage Provider</p>
              <p className="text-slate-500 font-mono uppercase">{storageProvider}</p>
            </div>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 flex items-center gap-3">
            <Server className="w-4 h-4 text-slate-500" />
            <div>
              <p className="font-semibold text-slate-800">SMTP Contact Notifications</p>
              <p className="text-slate-500">
                {smtpConfigured
                  ? "Configured via environment variables"
                  : "Not configured (inquiries saved safely to MongoDB)"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </form>
  );
}
