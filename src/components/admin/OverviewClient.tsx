"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  FileText,
  KeyRound,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import type { DbHealthStatus } from "@/lib/db/pool";

export default function OverviewClient({
  health,
  snapshotSource,
  counts,
  activeResume,
}: {
  health: DbHealthStatus;
  snapshotSource: "supabase" | "static-fallback";
  counts: {
    publishedBlogs: number;
    draftBlogs: number;
    projects: number;
    experiences: number;
    education: number;
    skills: number;
    notes: number;
    assets: number;
  };
  activeResume: { path: string; filename: string };
}) {
  const router = useRouter();
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwMsg, setPwMsg] = useState<string | null>(null);
  const [pwSaving, setPwSaving] = useState(false);

  const handleSeed = async (overwrite: boolean) => {
    if (
      overwrite &&
      !window.confirm(
        "Overwrite ALL database rows with your static TS defaults? Custom edits in Supabase will be reset."
      )
    ) {
      return;
    }
    setSeeding(true);
    setSeedMsg(null);
    try {
      const res = await fetch("/api/admin/seed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ overwrite }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        report?: Record<string, number | boolean>;
      };
      if (!res.ok) {
        setSeedMsg(json.error || "Seed failed.");
        return;
      }
      const r = json.report ?? {};
      setSeedMsg(
        `Seeded cleanly — Blogs: ${r.blogPosts ?? 0}, Projects: ${r.projects ?? 0}, Exp: ${r.experiences ?? 0}, Skills: ${r.skillCategories ?? 0}, Notes: ${r.engineeringNotes ?? 0}.`
      );
      router.refresh();
    } catch {
      setSeedMsg("Network error while seeding database.");
    } finally {
      setSeeding(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwSaving(true);
    setPwMsg(null);
    try {
      const res = await fetch("/api/admin/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setPwMsg(json.error || "Failed to update password.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setPwMsg("Admin password updated cleanly.");
    } catch {
      setPwMsg("Network error updating password.");
    } finally {
      setPwSaving(false);
    }
  };

  const statCards = [
    {
      label: "Published Blogs",
      value: counts.publishedBlogs,
      sub: `${counts.draftBlogs} drafts`,
      href: "/admin/blogs",
    },
    {
      label: "Case Studies",
      value: counts.projects,
      sub: "Selected Work rows",
      href: "/admin/projects",
    },
    {
      label: "Experience & Edu",
      value: counts.experiences + counts.education,
      sub: `${counts.experiences} roles · ${counts.education} degrees`,
      href: "/admin/experience",
    },
    {
      label: "Interactive Skills",
      value: counts.skills,
      sub: `${counts.notes} Sticky Notes`,
      href: "/admin/skills",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A]">
            ADMIN STUDIO · OVERVIEW
          </span>
          <h1 className="font-display text-[32px] font-medium tracking-[-0.03em] mt-1">
            Portfolio Control Center
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white font-sans text-[13.5px] font-medium hover:bg-[#D4430C] transition-colors"
          >
            <span>+ Write New Blog</span>
          </Link>
          <Link
            href="/admin/resume"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#EAEAEA] bg-white font-sans text-[13.5px] font-medium hover:border-[#141414] transition-colors"
          >
            <FileText className="w-4 h-4 text-[#D4430C]" />
            <span>Update Resume PDF</span>
          </Link>
        </div>
      </div>

      {/* Health & Fallback Card */}
      <div className="rounded-3xl bg-white border border-[#EAEAEA] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-[12px]">
            {health.connected ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-amber-600" />
            )}
            <span className="font-semibold">
              {health.connected
                ? `Supabase PostgreSQL Online (${health.latencyMs}ms)`
                : "Database Unavailable — Running Static Fallback"}
            </span>
          </div>
          <p className="font-sans text-[14px] text-[#5C5C5C] max-w-2xl">
            Public routes currently read from{" "}
            <strong className="text-[#141414]">
              {snapshotSource === "supabase"
                ? "Supabase PostgreSQL (with automatic TS static fallback)"
                : "Static TypeScript Defaults (src/data/*)"}
            </strong>
            . Active Resume:{" "}
            <a
              href={activeResume.path}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#D4430C] font-mono text-[12.5px]"
            >
              {activeResume.filename}
            </a>
            .
          </p>
          {seedMsg && (
            <p className="font-mono text-[12px] text-[#D4430C] pt-1">{seedMsg}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={seeding}
            onClick={() => handleSeed(false)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] hover:border-[#141414] font-mono text-[12px] font-medium cursor-pointer disabled:opacity-50"
          >
            <Database className="w-3.5 h-3.5 text-[#D4430C]" />
            <span>{seeding ? "Syncing..." : "Seed Missing Static → DB"}</span>
          </button>
          <button
            type="button"
            disabled={seeding}
            onClick={() => handleSeed(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#EAEAEA] hover:border-red-500 hover:text-red-700 font-mono text-[12px] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Restore Static Defaults</span>
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group p-6 rounded-2xl bg-white border border-[#EAEAEA] hover:border-[#141414] transition-colors space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7A7A7A]">
                {card.label}
              </span>
              <ArrowRight className="w-4 h-4 text-[#8E8E8E] group-hover:text-[#D4430C] transition-colors" />
            </div>
            <div className="font-display text-[36px] font-medium tabular-nums">
              {card.value}
            </div>
            <div className="font-mono text-[11.5px] text-[#5C5C5C]">{card.sub}</div>
          </Link>
        ))}
      </div>

      {/* Owner Password Security */}
      <div className="rounded-3xl bg-white border border-[#EAEAEA] p-6 sm:p-7 max-w-xl space-y-4">
        <div className="flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#5C5C5C]">
          <KeyRound className="w-3.5 h-3.5 text-[#D4430C]" />
          <span>ADMIN PASSWORD SECURITY</span>
        </div>
        <form onSubmit={handlePasswordChange} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="password"
              required
              placeholder="Current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px] focus:outline-none focus:border-[#141414]"
            />
            <input
              type="password"
              required
              minLength={8}
              placeholder="New password (min 8 chars)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px] focus:outline-none focus:border-[#141414]"
            />
          </div>
          {pwMsg && (
            <p className="font-mono text-[12px] text-[#D4430C]">{pwMsg}</p>
          )}
          <button
            type="submit"
            disabled={pwSaving}
            className="px-5 py-2 rounded-full bg-[#141414] text-white font-sans text-[13px] font-medium hover:bg-[#D4430C] disabled:opacity-50 cursor-pointer"
          >
            {pwSaving ? "Updating..." : "Change Admin Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
