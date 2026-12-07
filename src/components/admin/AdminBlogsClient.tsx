"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit3, ExternalLink, Plus, Search, Trash2 } from "lucide-react";
import type { BlogPostRecord } from "@/lib/cms/types";
import { BLOG_CATEGORIES } from "@/lib/cms/types";

export default function AdminBlogsClient({
  initialPosts,
  fromDb,
}: {
  initialPosts: BlogPostRecord[];
  fromDb: boolean;
}) {
  const router = useRouter();
  const [posts, setPosts] = useState(initialPosts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, query, category, statusFilter]);

  const handleToggleStatus = async (post: BlogPostRecord) => {
    setBusySlug(post.slug);
    setNotice(null);
    const nextStatus = post.status === "published" ? "draft" : "published";
    try {
      const res = await fetch(`/api/admin/blogs/${encodeURIComponent(post.slug)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...post, status: nextStatus }),
      });
      if (!res.ok) {
        const j = (await res.json()) as { error?: string };
        setNotice(j.error || "Failed to update status.");
        return;
      }
      setPosts((prev) =>
        prev.map((p) => (p.slug === post.slug ? { ...p, status: nextStatus } : p))
      );
      router.refresh();
    } finally {
      setBusySlug(null);
    }
  };

  const handleDelete = async (slug: string, title: string) => {
    if (!window.confirm(`Delete "${title}" permanently from Supabase?`)) return;
    setBusySlug(slug);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/blogs/${encodeURIComponent(slug)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const j = (await res.json()) as { error?: string };
        setNotice(j.error || "Failed to delete post.");
        return;
      }
      setPosts((prev) => prev.filter((p) => p.slug !== slug));
      setNotice(`Deleted "${title}".`);
      router.refresh();
    } finally {
      setBusySlug(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A]">
            BLOGS &amp; DYNAMIC SEO URLS ({posts.length}) ·{" "}
            {fromDb ? "SUPABASE LIVE" : "STATIC SEED PENDING"}
          </span>
          <h1 className="font-display text-[30px] font-medium tracking-[-0.03em] mt-1">
            Engineering Blog Studio
          </h1>
        </div>
        <Link
          href="/admin/blogs/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white font-sans text-[13.5px] font-medium hover:bg-[#D4430C] transition-colors w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>New Article</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-[#EAEAEA] p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#7A7A7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by title, slug, or tag..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px] focus:outline-none focus:border-[#141414]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter category"
            className="h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
          >
            <option value="All">All Categories</option>
            {BLOG_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | "published" | "draft")
            }
            aria-label="Filter status"
            className="h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </div>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-white border border-[#EAEAEA] font-mono text-[12px] text-[#D4430C]">
          {notice}
        </div>
      )}

      {/* Article Rows */}
      <div className="bg-white rounded-2xl border border-[#EAEAEA] divide-y divide-[#EAEAEA]">
        {visible.length === 0 ? (
          <div className="p-10 text-center font-mono text-[13px] text-[#7A7A7A]">
            No articles match your filter.
          </div>
        ) : (
          visible.map((post) => (
            <div
              key={post.slug}
              className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#FAFAFA] transition-colors"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busySlug === post.slug}
                    onClick={() => handleToggleStatus(post)}
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[10.5px] font-medium cursor-pointer border ${
                      post.status === "published"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-amber-50 border-amber-200 text-amber-700"
                    }`}
                  >
                    {post.status.toUpperCase()}
                  </button>
                  <span className="font-mono text-[11px] text-[#5C5C5C]">
                    {post.category} · {post.publishedAt} · {post.readTime}
                  </span>
                </div>
                <div className="font-display text-[18px] font-medium text-[#141414] truncate">
                  {post.title}
                </div>
                <div className="font-mono text-[11.5px] text-[#7A7A7A] truncate">
                  /blog/{post.slug}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#EAEAEA] bg-white font-mono text-[11.5px] text-[#5C5C5C] hover:border-[#141414] hover:text-[#141414]"
                >
                  <span>View</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
                <Link
                  href={`/admin/blogs/${encodeURIComponent(post.slug)}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#141414] text-white font-mono text-[11.5px] hover:bg-[#D4430C] transition-colors"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </Link>
                <button
                  type="button"
                  disabled={busySlug === post.slug}
                  onClick={() => handleDelete(post.slug, post.title)}
                  aria-label={`Delete ${post.title}`}
                  className="p-2 rounded-full border border-[#EAEAEA] text-[#7A7A7A] hover:text-red-700 hover:border-red-300 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
