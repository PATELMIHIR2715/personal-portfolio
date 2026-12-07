"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("patelmihir2712005@gmail.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(json.error || "Sign in failed.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAFAFA] text-[#141414] px-6 py-10">
      <div className="max-w-[440px] w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.06em] text-[#5C5C5C] hover:text-[#141414] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      <div className="max-w-[440px] w-full mx-auto bg-white rounded-3xl border border-[#EAEAEA] p-8 sm:p-10 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-0.5">
            <span className="font-display text-[28px] font-semibold tracking-[-0.04em] leading-none">
              M
            </span>
            <span className="inline-block w-2 h-2 rounded-full bg-[#D4430C] translate-y-1.5" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] font-mono text-[11px] text-[#5C5C5C]">
            <Lock className="w-3 h-3 text-[#D4430C]" />
            <span>OWNER CMS</span>
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-[28px] font-medium tracking-[-0.03em]">
            Sign in to Admin Studio
          </h1>
          <p className="font-sans text-[14.5px] text-[#5C5C5C]">
            Manage blogs, SEO URLs, PDF resume, case studies, skills, and timeline entries.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="admin-email"
              className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C5C]"
            >
              Owner Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-4 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-sans text-[14px] text-[#141414] focus:outline-none focus:bg-white focus:border-[#141414] transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C5C]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full h-11 px-4 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-sans text-[14px] text-[#141414] focus:outline-none focus:bg-white focus:border-[#141414] transition-colors"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 font-sans text-[13px] text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-full bg-[#141414] text-white font-sans text-[14px] font-medium inline-flex items-center justify-center gap-2 hover:bg-[#D4430C] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <span>{loading ? "Signing in..." : "Enter Admin Studio"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div className="max-w-[440px] w-full mx-auto text-center font-mono text-[11px] text-[#8E8E8E]">
        SUPABASE POSTGRESQL + ZERO-DOWNTIME STATIC FALLBACK
      </div>
    </div>
  );
}
