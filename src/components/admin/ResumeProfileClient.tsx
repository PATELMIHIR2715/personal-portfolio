"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import type { ProfileRecord, UploadedAssetMeta } from "@/lib/cms/types";

export default function ResumeProfileClient({
  initialProfile,
  initialAssets,
}: {
  initialProfile: ProfileRecord;
  initialAssets: UploadedAssetMeta[];
}) {
  const router = useRouter();
  const [profile, setProfile] = useState(initialProfile);
  const [assets, setAssets] = useState(initialAssets);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("kind", "resume");
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const json = (await res.json()) as {
        error?: string;
        asset?: UploadedAssetMeta & { id: string; url: string };
      };
      if (!res.ok || !json.asset) {
        setMsg({ ok: false, text: json.error || "Resume upload failed." });
        return;
      }

      const newAsset: UploadedAssetMeta = {
        ...json.asset,
        createdAt: new Date().toISOString(),
      };
      setAssets((prev) => [newAsset, ...prev]);
      setProfile((prev) => ({
        ...prev,
        resumePath: newAsset.url,
        resumeFilename: newAsset.filename,
      }));
      setMsg({
        ok: true,
        text: `Uploaded & activated "${newAsset.filename}" across About section!`,
      });
      router.refresh();
    } catch {
      setMsg({ ok: false, text: "Network error uploading resume." });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleActivateResume = async (url: string, filename: string) => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumePath: url, resumeFilename: filename }),
      });
      if (!res.ok) {
        setMsg({ ok: false, text: "Failed to switch active resume." });
        return;
      }
      setProfile((prev) => ({ ...prev, resumePath: url, resumeFilename: filename }));
      setMsg({ ok: true, text: `Active resume switched to "${filename}".` });
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAsset = async (asset: UploadedAssetMeta) => {
    if (!window.confirm(`Delete "${asset.filename}"?`)) return;
    await fetch(`/api/admin/upload?id=${encodeURIComponent(asset.id)}`, {
      method: "DELETE",
    });
    setAssets((prev) => prev.filter((a) => a.id !== asset.id));
    if (profile.resumePath === asset.url) {
      await handleActivateResume("/MihirPatel_Resume.pdf", "MihirPatel_Resume.pdf");
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setMsg({ ok: false, text: json.error || "Failed to save profile." });
        return;
      }
      setMsg({ ok: true, text: "Profile, bio, stats & socials saved cleanly." });
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A]">
          RESUME STORAGE &amp; PROFILE
        </span>
        <h1 className="font-display text-[30px] font-medium tracking-[-0.03em] mt-1">
          Resume PDF &amp; Personal Info
        </h1>
      </div>

      {msg && (
        <div
          className={`p-3.5 rounded-2xl border font-mono text-[12.5px] ${
            msg.ok
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {msg.text}
        </div>
      )}

      {/* Resume Upload & Live PDF Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-6 bg-white rounded-3xl border border-[#EAEAEA] p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase text-[#5C5C5C]">
              <FileText className="w-4 h-4 text-[#D4430C]" />
              <span>ACTIVE RESUME PDF</span>
            </div>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#D4430C] hover:underline"
            >
              <span>Open PDF</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAFAFA] border border-[#EAEAEA] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-sans text-[14.5px] font-semibold truncate">
                {profile.resumeFilename}
              </div>
              <div className="font-mono text-[11px] text-[#7A7A7A] truncate">
                {profile.resumePath}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                handleActivateResume("/MihirPatel_Resume.pdf", "MihirPatel_Resume.pdf")
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#EAEAEA] bg-white hover:border-[#141414] font-mono text-[11px] shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Static PDF</span>
            </button>
          </div>

          <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed border-[#D4D4D4] bg-[#FAFAFA] hover:border-[#141414] transition-colors cursor-pointer text-center">
            <Upload className="w-5 h-5 text-[#D4430C]" />
            <span className="font-sans text-[14px] font-medium">
              {uploading
                ? "Uploading PDF to Supabase..."
                : "Click to upload new Resume PDF (max 8 MB)"}
            </span>
            <span className="font-mono text-[11px] text-[#7A7A7A]">
              Stored persistently in PostgreSQL · Immediately updates About &amp; /llms.txt
            </span>
            <input
              type="file"
              accept="application/pdf"
              disabled={uploading}
              onChange={handleResumeUpload}
              className="sr-only"
            />
          </label>

          {/* Uploaded Resume History */}
          {assets.length > 0 && (
            <div className="space-y-2 pt-2">
              <div className="font-mono text-[11px] uppercase text-[#7A7A7A]">
                UPLOADED VERSIONS ({assets.length})
              </div>
              <div className="divide-y divide-[#EAEAEA] border border-[#EAEAEA] rounded-2xl overflow-hidden">
                {assets.map((asset) => {
                  const isActive = profile.resumePath === asset.url;
                  return (
                    <div
                      key={asset.id}
                      className="p-3 bg-white flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[12px] text-[#141414] truncate">
                          {asset.filename}
                        </div>
                        <div className="font-mono text-[10.5px] text-[#7A7A7A]">
                          {Math.round(asset.sizeBytes / 1024)} KB ·{" "}
                          {new Date(asset.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {isActive ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-[10.5px] text-emerald-700">
                            <CheckCircle2 className="w-3 h-3" />
                            Active
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              handleActivateResume(asset.url, asset.filename)
                            }
                            className="px-3 py-1 rounded-full border border-[#EAEAEA] font-mono text-[11px] hover:border-[#141414] cursor-pointer"
                          >
                            Use
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteAsset(asset)}
                          aria-label={`Delete ${asset.filename}`}
                          className="p-1.5 rounded-full text-[#7A7A7A] hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="xl:col-span-6 bg-white rounded-3xl border border-[#EAEAEA] p-4 space-y-2">
          <div className="font-mono text-[11px] uppercase text-[#5C5C5C] px-2 pt-1">
            LIVE BROWSER PDF PREVIEW
          </div>
          <iframe
            src={profile.resumePath}
            title="Active Resume Preview"
            className="w-full h-[500px] rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA]"
          />
        </div>
      </div>

      {/* Profile, Bio, Metrics & Social Links Form */}
      <form
        onSubmit={handleProfileSave}
        className="bg-white rounded-3xl border border-[#EAEAEA] p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#EAEAEA] pb-4">
          <h2 className="font-display text-[22px] font-medium">
            Bio, Stats &amp; Social Profiles
          </h2>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white font-sans text-[13.5px] font-medium hover:bg-[#D4430C] disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save Profile"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Name</label>
            <input
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[14px]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Title</label>
            <input
              value={profile.title}
              onChange={(e) => setProfile({ ...profile, title: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[14px]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Email</label>
            <input
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[13px]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Location</label>
            <input
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[14px]"
            />
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
              About Narrative (longAbout)
            </label>
            <textarea
              rows={4}
              value={profile.longAbout}
              onChange={(e) => setProfile({ ...profile, longAbout: e.target.value })}
              className="w-full p-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[14px] leading-relaxed"
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
              Years Hands-On Stat
            </label>
            <input
              value={profile.yearsExp}
              onChange={(e) => setProfile({ ...profile, yearsExp: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[13px]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
                DSA Solved
              </label>
              <input
                value={profile.dsaSolved}
                onChange={(e) => setProfile({ ...profile, dsaSolved: e.target.value })}
                className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[13px]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
                CodeChef Rating
              </label>
              <input
                value={profile.codechefRating}
                onChange={(e) =>
                  setProfile({ ...profile, codechefRating: e.target.value })
                }
                className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[13px]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">GitHub URL</label>
            <input
              value={profile.github}
              onChange={(e) => setProfile({ ...profile, github: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12.5px]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">LinkedIn URL</label>
            <input
              value={profile.linkedin}
              onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12.5px]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">CodeChef URL</label>
            <input
              value={profile.codechef}
              onChange={(e) => setProfile({ ...profile, codechef: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12.5px]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">LeetCode URL</label>
            <input
              value={profile.leetcode}
              onChange={(e) => setProfile({ ...profile, leetcode: e.target.value })}
              className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12.5px]"
            />
          </div>
        </div>
      </form>
    </div>
  );
}
