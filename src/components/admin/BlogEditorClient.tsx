"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  ImagePlus,
  Save,
  Sparkles,
} from "lucide-react";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { BLOG_CATEGORIES, type BlogPostRecord } from "@/lib/cms/types";
import { buildSeoTitle, estimateReadTime, slugifyTitle } from "@/lib/cms/seo";
import type { BlogCategory } from "@/data/blogTypes";

const DEFAULT_NEW_POST: BlogPostRecord = {
  slug: "",
  title: "",
  excerpt: "",
  category: "System Design",
  readTime: "4 min read",
  publishedAt: new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  }),
  author: "Mihir Patel",
  tags: ["System Design", "Node.js"],
  content: `### Overview\n\nWrite your engineering deep dive here using Markdown and TypeScript blocks.\n\n\`\`\`typescript\nexport function example() {\n  return "Clean production code";\n}\n\`\`\`\n`,
  status: "published",
  seoTitle: "",
  seoDescription: "",
  coverImageUrl: "",
  youtubeUrl: "",
  sortOrder: -1,
};

export default function BlogEditorClient({
  initialPost,
  isNew,
}: {
  initialPost?: BlogPostRecord;
  isNew: boolean;
}) {
  const router = useRouter();
  const base = initialPost ?? DEFAULT_NEW_POST;

  const [title, setTitle] = useState(base.title);
  const [slug, setSlug] = useState(base.slug);
  const [slugLocked, setSlugLocked] = useState(!isNew);
  const [excerpt, setExcerpt] = useState(base.excerpt);
  const [category, setCategory] = useState<BlogCategory>(base.category);
  const [publishedAt, setPublishedAt] = useState(base.publishedAt);
  const [author, setAuthor] = useState(base.author);
  const [tagsText, setTagsText] = useState(base.tags.join(", "));
  const [content, setContent] = useState(base.content);
  const [status, setStatus] = useState<"draft" | "published">(base.status);
  const [seoTitle, setSeoTitle] = useState(base.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(base.seoDescription || "");
  const [coverImageUrl, setCoverImageUrl] = useState(base.coverImageUrl || "");
  const [youtubeUrl, setYoutubeUrl] = useState(base.youtubeUrl || "");
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const autoReadTime = useMemo(() => estimateReadTime(content), [content]);
  const cleanSlug = useMemo(() => slugifyTitle(slug || title), [slug, title]);
  const serpTitle = buildSeoTitle(title || "Untitled Article", seoTitle);
  const serpDescription =
    (seoDescription || excerpt || "Production engineering writeup by Mihir Patel.")
      .trim()
      .slice(0, 158);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugLocked) {
      setSlug(slugifyTitle(val));
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    setMsg(null);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("kind", "image");
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const json = (await res.json()) as {
        error?: string;
        asset?: { url: string };
      };
      if (!res.ok || !json.asset) {
        setMsg({ ok: false, text: json.error || "Cover upload failed." });
        return;
      }
      setCoverImageUrl(json.asset.url);
      setMsg({ ok: true, text: "Cover thumbnail uploaded cleanly." });
    } finally {
      setUploadingCover(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);

    const payload: BlogPostRecord = {
      title: title.trim(),
      slug: cleanSlug,
      excerpt: excerpt.trim(),
      category,
      readTime: autoReadTime,
      publishedAt: publishedAt.trim(),
      author: author.trim() || "Mihir Patel",
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      content,
      status,
      seoTitle: seoTitle.trim() || undefined,
      seoDescription: seoDescription.trim() || undefined,
      coverImageUrl: coverImageUrl.trim() || undefined,
      youtubeUrl: youtubeUrl.trim() || undefined,
      sortOrder: base.sortOrder ?? 0,
    };

    try {
      const url = isNew
        ? "/api/admin/blogs"
        : `/api/admin/blogs/${encodeURIComponent(base.slug)}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { slug?: string; error?: string };
      if (!res.ok) {
        setMsg({ ok: false, text: json.error || "Failed to save article." });
        return;
      }

      const savedSlug = json.slug || cleanSlug;
      setMsg({
        ok: true,
        text: `Saved & revalidated cleanly at /blog/${savedSlug}`,
      });
      setSlugLocked(true);
      if (isNew || savedSlug !== base.slug) {
        router.replace(`/admin/blogs/${encodeURIComponent(savedSlug)}`);
      }
      router.refresh();
    } catch {
      setMsg({ ok: false, text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  const insertSnippet = (snippet: string) => {
    setContent((prev) => `${prev.trimEnd()}\n\n${snippet}\n`);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/admin/blogs"
            className="inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#5C5C5C] hover:text-[#141414]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Blogs</span>
          </Link>
          <h1 className="font-display text-[28px] font-medium tracking-[-0.03em]">
            {isNew ? "Write New Article" : "Edit Engineering Article"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isNew && cleanSlug && (
            <Link
              href={`/blog/${cleanSlug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#EAEAEA] bg-white font-mono text-[12px] hover:border-[#141414]"
            >
              <span>Preview Live</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D4430C]" />
            </Link>
          )}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "draft" | "published")}
            aria-label="Publication status"
            className="h-10 px-4 rounded-full border border-[#EAEAEA] bg-white font-mono text-[12px]"
          >
            <option value="published">Published (Live)</option>
            <option value="draft">Draft (Hidden)</option>
          </select>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white font-sans text-[13.5px] font-medium hover:bg-[#D4430C] disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save & Publish"}</span>
          </button>
        </div>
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

      {/* Live Google Search Snippet Preview (GFG-style Breadcrumb + Meta Card) */}
      <div className="rounded-2xl bg-[#141414] text-[#EFE5D3] p-5 sm:p-6 space-y-2 border border-[#262626]">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#F8D08F]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Live Google Search &amp; Breadcrumb Preview</span>
          </span>
          <span className="font-mono text-[10.5px] text-[#7A7A7A]">
            {autoReadTime}
          </span>
        </div>
        <div className="font-sans text-[12px] text-[#A3A3A3]">
          https://patelmihir.vercel.app › Blog › {category} ›{" "}
          <span className="text-[#EFE5D3]">{cleanSlug || "your-slug"}</span>
        </div>
        <div className="font-sans text-[19px] font-medium text-[#8AB4F8] leading-snug">
          {serpTitle} | Mihir Patel
        </div>
        <p className="font-sans text-[13.5px] text-[#BDC1C6] max-w-2xl leading-relaxed">
          {serpDescription}
        </p>
      </div>

      {/* Metadata Grid */}
      <div className="bg-white rounded-3xl border border-[#EAEAEA] p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2 space-y-1.5">
          <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
            Article Title *
          </label>
          <input
            required
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="e.g., Arrays in Java — Memory Layout, Complexity & Patterns"
            className="w-full h-11 px-4 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[15px] font-medium focus:outline-none focus:border-[#141414]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
              Dynamic SEO URL Slug *
            </label>
            <button
              type="button"
              onClick={() => {
                setSlugLocked(false);
                setSlug(slugifyTitle(title));
              }}
              className="font-mono text-[10.5px] text-[#D4430C] hover:underline cursor-pointer"
            >
              Regenerate from title
            </button>
          </div>
          <div className="flex items-center h-10 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] overflow-hidden">
            <span className="px-3 font-mono text-[12px] text-[#7A7A7A] border-r border-[#EAEAEA]">
              /blog/
            </span>
            <input
              required
              value={slug}
              onChange={(e) => {
                setSlugLocked(true);
                setSlug(e.target.value);
              }}
              placeholder="arrays-in-java"
              className="flex-1 px-3 bg-transparent font-mono text-[12.5px] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
              Category (Breadcrumb)
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as BlogCategory)}
              className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
            >
              {BLOG_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
              Published Month/Year
            </label>
            <input
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              placeholder="December 2026"
              className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12.5px]"
            />
          </div>
        </div>

        <div className="md:col-span-2 space-y-1.5">
          <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
            Excerpt / Card Summary *
          </label>
          <textarea
            required
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Concise 1-2 line summary shown on blog cards and search snippet fallback."
            className="w-full p-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[14px] focus:outline-none focus:border-[#141414]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
            Tags (comma-separated)
          </label>
          <input
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            placeholder="Java, Arrays, DSA, Time Complexity"
            className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12.5px]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
            Author
          </label>
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
          />
        </div>

        {/* Optional SEO & Rich Snippet Overrides */}
        <div className="space-y-1.5">
          <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
            SEO Title Override ({seoTitle.length}/54)
          </label>
          <input
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
            placeholder="Optional shorter search title"
            className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
            SEO Meta Description ({seoDescription.length}/155)
          </label>
          <input
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            placeholder="Optional custom Google snippet description"
            className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
            Cover Thumbnail (Optional — defaults to dynamic OG card)
          </label>
          <div className="flex gap-2">
            <input
              value={coverImageUrl}
              onChange={(e) => setCoverImageUrl(e.target.value)}
              placeholder="/api/assets/... or leave blank for auto OG card"
              className="flex-1 h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
            />
            <label className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl border border-[#EAEAEA] bg-white hover:border-[#141414] font-mono text-[11.5px] cursor-pointer shrink-0">
              <ImagePlus className="w-3.5 h-3.5 text-[#D4430C]" />
              <span>{uploadingCover ? "..." : "Upload"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleCoverUpload}
                className="sr-only"
              />
            </label>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
            Video / YouTube URL (Optional — enables VideoObject schema)
          </label>
          <input
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            placeholder="https://youtube.com/watch?v=..."
            className="w-full h-10 px-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
          />
        </div>
      </div>

      {/* Split-Screen Markdown Studio */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
        <div className="bg-white rounded-3xl border border-[#EAEAEA] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EAEAEA]">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C5C]">
              MARKDOWN EDITOR
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => insertSnippet("### Section Heading")}
                className="px-2.5 py-1 rounded-full border border-[#EAEAEA] font-mono text-[10.5px] hover:border-[#141414] cursor-pointer"
              >
                + Heading
              </button>
              <button
                type="button"
                onClick={() =>
                  insertSnippet("```typescript\n// code snippet\n```")
                }
                className="px-2.5 py-1 rounded-full border border-[#EAEAEA] font-mono text-[10.5px] hover:border-[#141414] cursor-pointer"
              >
                + Code Block
              </button>
              <button
                type="button"
                onClick={() => insertSnippet("---")}
                className="px-2.5 py-1 rounded-full border border-[#EAEAEA] font-mono text-[10.5px] hover:border-[#141414] cursor-pointer"
              >
                + Divider
              </button>
            </div>
          </div>
          <textarea
            required
            rows={24}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-3 rounded-xl bg-[#FAFAFA] border border-[#EAEAEA] font-mono text-[13px] leading-relaxed focus:outline-none focus:border-[#141414]"
          />
        </div>

        <div className="bg-white rounded-3xl border border-[#EAEAEA] p-6 sm:p-8 min-h-[580px] space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C5C] pb-2 border-b border-[#EAEAEA]">
            LIVE ARTICLE PREVIEW
          </div>
          <MarkdownRenderer content={content} />
        </div>
      </div>
    </form>
  );
}
