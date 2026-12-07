"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  FolderGit2,
  LayoutDashboard,
  LogOut,
  Menu,
  StickyNote,
  X,
} from "lucide-react";
import type { DbHealthStatus } from "@/lib/db/pool";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Blogs & SEO", href: "/admin/blogs", icon: BookOpen },
  { label: "Resume & Profile", href: "/admin/resume", icon: FileText },
  { label: "Projects & Cases", href: "/admin/projects", icon: FolderGit2 },
  { label: "Experience & Edu", href: "/admin/experience", icon: Briefcase },
  { label: "Skills & Proof", href: "/admin/skills", icon: Cpu },
  { label: "Sticky Notes", href: "/admin/notes", icon: StickyNote },
];

export default function AdminShell({
  email,
  health,
  children,
}: {
  email: string;
  health: DbHealthStatus;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  };

  const navContent = (
    <div className="flex flex-col h-full justify-between p-5">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2"
          >
            <span className="font-display text-[24px] font-semibold tracking-[-0.04em] leading-none text-[#141414]">
              M<span className="text-[#D4430C]">.</span>
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A]">
              STUDIO
            </span>
          </Link>
        </div>

        {/* DB Health Badge */}
        <div className="p-3 rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] space-y-1">
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span
              className={`w-2 h-2 rounded-full ${
                health.connected ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            <span className="font-medium text-[#141414]">
              {health.connected ? "Supabase Connected" : "Fallback Mode"}
            </span>
          </div>
          <div className="font-mono text-[10.5px] text-[#7A7A7A] flex items-center gap-1.5">
            <Database className="w-3 h-3" />
            <span>
              {health.connected && health.latencyMs !== null
                ? `PostgreSQL · ${health.latencyMs}ms`
                : "Serving static TS fallback"}
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-[14px] transition-colors ${
                  active
                    ? "bg-[#141414] text-white font-medium"
                    : "text-[#5C5C5C] hover:bg-[#F5F5F5] hover:text-[#141414]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    active ? "text-[#D4430C]" : "text-[#7A7A7A]"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 pt-6 border-t border-[#EAEAEA]">
        <div className="px-2 font-mono text-[11px] text-[#7A7A7A] truncate">
          {email}
        </div>
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2 rounded-xl border border-[#EAEAEA] bg-white font-sans text-[13px] font-medium text-[#141414] hover:border-[#141414] transition-colors"
        >
          <span>View Live Site</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#D4430C]" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl font-sans text-[13px] text-[#5C5C5C] hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#141414] flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0 bg-white border-r border-[#EAEAEA] sticky top-0 h-screen overflow-y-auto">
        {navContent}
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#EAEAEA] px-4 h-14 flex items-center justify-between">
        <Link href="/admin" className="font-display text-[22px] font-semibold">
          M<span className="text-[#D4430C]">.</span>{" "}
          <span className="font-mono text-[11px] uppercase text-[#7A7A7A]">
            STUDIO
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label="Toggle admin menu"
          className="p-2 rounded-full border border-[#EAEAEA]"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </header>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-14 z-50 bg-white overflow-y-auto">
          {navContent}
        </div>
      )}

      {/* Main Content Workspace */}
      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 max-w-[1320px] w-full">
        {children}
      </main>
    </div>
  );
}
