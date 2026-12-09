"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckCircle2, Loader2, Plus, Save, Trash2 } from "lucide-react";
import type { ProfileDTO } from "@/lib/defaults";
import { ImageUploader } from "@/components/admin/ImageUploader";

export function ProfileManager({ initialProfile }: { initialProfile: ProfileDTO }) {
  const [profile, setProfile] = useState<ProfileDTO>(initialProfile);
  const [fullBioText, setFullBioText] = useState(initialProfile.fullBio.join("\n\n"));
  const [interestsText, setInterestsText] = useState(initialProfile.interests.join("\n"));
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    const payload: ProfileDTO = {
      ...profile,
      fullBio: fullBioText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      interests: interestsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      skills: profile.skills
        .filter((s) => s.name.trim() && s.category.trim())
        .map((s, idx) => ({ ...s, order: idx + 1 })),
      education: profile.education
        .filter((ed) => ed.degree.trim() && ed.institution.trim())
        .map((ed, idx) => ({ ...ed, order: idx + 1 })),
      certifications: profile.certifications
        .filter((c) => c.title.trim() && c.issuer.trim())
        .map((c, idx) => ({ ...c, order: idx + 1 })),
      milestones: profile.milestones
        .filter((m) => m.year.trim() && m.title.trim() && m.description.trim())
        .map((m, idx) => ({ ...m, order: idx + 1 })),
    };

    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStatus({ type: "err", msg: data.error || "Failed to save profile." });
        return;
      }
      setStatus({ type: "ok", msg: "Profile saved and public website updated." });
    } catch {
      setStatus({ type: "err", msg: "Network error while saving profile." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSave(e)} className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-slate-900">
            Profile, Skills &amp; Education
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Changes update the Homepage, About page, Contact page, Footer, and Person JSON-LD.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors disabled:opacity-60 self-start sm:self-auto"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? "Saving..." : "Save Profile"}</span>
        </button>
      </div>

      {status ? (
        <div
          className={`p-4 rounded-lg border text-sm flex items-center gap-2.5 ${
            status.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-red-50 border-red-200 text-red-900"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{status.msg}</span>
        </div>
      ) : null}

      {/* Core Identity & Portrait */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <h2 className="font-display font-semibold text-base text-slate-900 border-b border-slate-100 pb-3">
          Core Identity &amp; Portrait
        </h2>

        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="relative w-28 h-32 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
            <Image
              src={profile.portraitUrl || "/images/salman-nizam-portrait.webp"}
              alt={profile.portraitAlt || profile.fullName}
              fill
              sizes="112px"
              className="object-cover object-top"
            />
          </div>
          <div className="space-y-3 flex-1">
            <ImageUploader
              folder="profile"
              label="Upload New Portrait"
              onUploaded={(files) => {
                if (files[0]) {
                  setProfile((p) => ({ ...p, portraitUrl: files[0].imageUrl }));
                }
              }}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Portrait URL</label>
                <input
                  type="text"
                  value={profile.portraitUrl}
                  onChange={(e) => setProfile({ ...profile, portraitUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Portrait Alt Text</label>
                <input
                  type="text"
                  value={profile.portraitAlt}
                  onChange={(e) => setProfile({ ...profile, portraitAlt: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={profile.fullName}
              onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Additional Expertise Label
            </label>
            <input
              type="text"
              value={profile.additionalExpertise}
              onChange={(e) => setProfile({ ...profile, additionalExpertise: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Official Professional Title (used across Hero, About &amp; Person Schema)
          </label>
          <input
            type="text"
            required
            value={profile.professionalTitle}
            onChange={(e) => setProfile({ ...profile, professionalTitle: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Hero Headline</label>
          <input
            type="text"
            required
            value={profile.heroHeadline}
            onChange={(e) => setProfile({ ...profile, heroHeadline: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Short Introduction (Hero &amp; Author Bio)</label>
          <textarea
            rows={3}
            required
            value={profile.shortBio}
            onChange={(e) => setProfile({ ...profile, shortBio: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Full Location</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Short Location</label>
            <input
              type="text"
              value={profile.locationShort}
              onChange={(e) => setProfile({ ...profile, locationShort: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-9">
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Availability Status Banner
            </label>
            <input
              type="text"
              value={profile.availabilityStatus}
              onChange={(e) => setProfile({ ...profile, availabilityStatus: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <label className="sm:col-span-3 flex items-center gap-2 text-sm text-slate-700 pt-4">
            <input
              type="checkbox"
              checked={profile.isAvailable}
              onChange={(e) => setProfile({ ...profile, isAvailable: e.target.checked })}
              className="rounded border-slate-300"
            />
            <span>Show availability badge</span>
          </label>
        </div>
      </section>

      {/* Contact & Public Privacy Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <h2 className="font-display font-semibold text-base text-slate-900 border-b border-slate-100 pb-3">
          Contact &amp; Verified Social Links (Privacy-Controlled)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Public Email</label>
            <input
              type="email"
              required
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Phone Number (hidden publicly unless checked below)
            </label>
            <input
              type="text"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              placeholder="+91 ..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 mt-2">
              <input
                type="checkbox"
                checked={profile.showPhonePublicly}
                onChange={(e) => setProfile({ ...profile, showPhonePublicly: e.target.checked })}
              />
              <span>Publish phone number on /contact and footer</span>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">LinkedIn URL</label>
            <input
              type="url"
              value={profile.socialLinks.linkedin}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, linkedin: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">GitHub URL</label>
            <input
              type="url"
              value={profile.socialLinks.github}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, github: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Medium URL</label>
            <input
              type="url"
              value={profile.socialLinks.medium || ""}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, medium: e.target.value },
                })
              }
              placeholder="https://medium.com/@salmannizam"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">CoderLala Website</label>
            <input
              type="url"
              value={profile.socialLinks.coderlala}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, coderlala: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">CoderLala Team Profile URL</label>
            <input
              type="url"
              value={profile.socialLinks.coderlalaTeam}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, coderlalaTeam: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Instagram URL</label>
            <input
              type="url"
              value={profile.socialLinks.instagram}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, instagram: e.target.value },
                })
              }
              placeholder="https://instagram.com/..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 mt-2">
              <input
                type="checkbox"
                checked={profile.showInstagramPublicly}
                onChange={(e) =>
                  setProfile({ ...profile, showInstagramPublicly: e.target.checked })
                }
              />
              <span>Publish Instagram publicly</span>
            </label>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">X / Twitter URL</label>
            <input
              type="url"
              value={profile.socialLinks.twitter}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, twitter: e.target.value },
                })
              }
              placeholder="https://x.com/..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 mt-2">
              <input
                type="checkbox"
                checked={profile.showTwitterPublicly}
                onChange={(e) =>
                  setProfile({ ...profile, showTwitterPublicly: e.target.checked })
                }
              />
              <span>Publish X / Twitter publicly</span>
            </label>
          </div>
        </div>
      </section>

      {/* Biography & Narrative */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="font-display font-semibold text-base text-slate-900 border-b border-slate-100 pb-3">
          About Page Narrative
        </h2>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Full Biography Paragraphs (separate paragraphs with a blank line)
          </label>
          <textarea
            rows={6}
            value={fullBioText}
            onChange={(e) => setFullBioText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Career Journey</label>
          <textarea
            rows={3}
            value={profile.careerJourney}
            onChange={(e) => setProfile({ ...profile, careerJourney: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Entrepreneurial Journey (CoderLala Technologies)
          </label>
          <textarea
            rows={3}
            value={profile.entrepreneurialJourney}
            onChange={(e) => setProfile({ ...profile, entrepreneurialJourney: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">Working Philosophy</label>
          <textarea
            rows={3}
            value={profile.engineeringPhilosophy}
            onChange={(e) => setProfile({ ...profile, engineeringPhilosophy: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Professional Interests (one per line)
          </label>
          <textarea
            rows={4}
            value={interestsText}
            onChange={(e) => setInterestsText(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
          />
        </div>
      </section>

      {/* Education CRUD */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="font-display font-semibold text-base text-slate-900">Education</h2>
            <p className="text-xs text-slate-500">
              Left blank initially. Add degrees or academic qualifications when ready.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setProfile((p) => ({
                ...p,
                education: [
                  ...p.education,
                  {
                    degree: "",
                    field: "",
                    institution: "",
                    location: "",
                    startYear: "",
                    endYear: "",
                    description: "",
                    order: p.education.length + 1,
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Education
          </button>
        </div>

        {profile.education.length === 0 ? (
          <p className="text-sm text-slate-500">
            No education entries added yet. The Education block stays cleanly hidden on{" "}
            <span className="font-mono">/about</span> until you add one.
          </p>
        ) : (
          <div className="space-y-4">
            {profile.education.map((edu, idx) => (
              <div key={idx} className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Degree (e.g., B.Tech / BCA)"
                    value={edu.degree}
                    onChange={(e) => {
                      const next = [...profile.education];
                      next[idx] = { ...edu, degree: e.target.value };
                      setProfile({ ...profile, education: next });
                    }}
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Field of Study"
                    value={edu.field || ""}
                    onChange={(e) => {
                      const next = [...profile.education];
                      next[idx] = { ...edu, field: e.target.value };
                      setProfile({ ...profile, education: next });
                    }}
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Institution / University"
                    value={edu.institution}
                    onChange={(e) => {
                      const next = [...profile.education];
                      next[idx] = { ...edu, institution: e.target.value };
                      setProfile({ ...profile, education: next });
                    }}
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
                  <input
                    type="text"
                    placeholder="Location"
                    value={edu.location || ""}
                    onChange={(e) => {
                      const next = [...profile.education];
                      next[idx] = { ...edu, location: e.target.value };
                      setProfile({ ...profile, education: next });
                    }}
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Start Year"
                    value={edu.startYear || ""}
                    onChange={(e) => {
                      const next = [...profile.education];
                      next[idx] = { ...edu, startYear: e.target.value };
                      setProfile({ ...profile, education: next });
                    }}
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="End Year"
                    value={edu.endYear || ""}
                    onChange={(e) => {
                      const next = [...profile.education];
                      next[idx] = { ...edu, endYear: e.target.value };
                      setProfile({ ...profile, education: next });
                    }}
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setProfile({
                        ...profile,
                        education: profile.education.filter((_, i) => i !== idx),
                      })
                    }
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Skills CRUD */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="font-display font-semibold text-base text-slate-900">
              Technologies &amp; Skills ({profile.skills.length})
            </h2>
            <p className="text-xs text-slate-500">Displayed in the interactive homepage technology matrix.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setProfile((p) => ({
                ...p,
                skills: [
                  ...p.skills,
                  {
                    name: "",
                    category: "Backend & Architecture",
                    summary: "",
                    order: p.skills.length + 1,
                  },
                ],
              }))
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Skill
          </button>
        </div>

        <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
          {profile.skills.map((skill, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
              <input
                type="text"
                placeholder="Technology"
                value={skill.name}
                onChange={(e) => {
                  const next = [...profile.skills];
                  next[idx] = { ...skill, name: e.target.value };
                  setProfile({ ...profile, skills: next });
                }}
                className="sm:col-span-3 px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Category"
                value={skill.category}
                onChange={(e) => {
                  const next = [...profile.skills];
                  next[idx] = { ...skill, category: e.target.value };
                  setProfile({ ...profile, skills: next });
                }}
                className="sm:col-span-3 px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Concise architecture note"
                value={skill.summary || ""}
                onChange={(e) => {
                  const next = [...profile.skills];
                  next[idx] = { ...skill, summary: e.target.value };
                  setProfile({ ...profile, skills: next });
                }}
                className="sm:col-span-5 px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <button
                type="button"
                aria-label="Remove skill"
                onClick={() =>
                  setProfile({
                    ...profile,
                    skills: profile.skills.filter((_, i) => i !== idx),
                  })
                }
                className="sm:col-span-1 p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 flex justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </form>
  );
}
