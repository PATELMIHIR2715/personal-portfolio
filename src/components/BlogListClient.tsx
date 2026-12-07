"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search, X } from "lucide-react";
import type { BlogCategory, BlogPost } from "@/data/blogTypes";

const CATEGORY_PILL: Record<BlogCategory, string> = {
  "System Design": "bg-[#9DE57C]",
  "Distributed Queues": "bg-[#F4A3EF]",
  "Security & Auth": "bg-[#A6CDF8]",
  "Frontend Engineering": "bg-[#F8D08F]",
  "Backend Architecture": "bg-[#E49CF4]",
  "Developer Tooling": "bg-[#F6E37A]",
  "Full Stack Systems": "bg-[#8FC3F2]",
  "Cloud & DevOps": "bg-[#F7AD6E]",
};

export default function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const [selected, setSelected] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const counts = new Map<BlogCategory, number>();
    for (const post of posts) {
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, [posts]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (selected !== "All" && p.category !== selected) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, selected, query]);

  return (
    <>
      {/* Minimal Search + Category Filter Bar */}
      <div className="space-y-4 pb-6 sm:pb-8">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none w-4 h-4 text-[#7A7A7A] absolute left-4 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${posts.length} articles (Redis, RBAC, React...)`}
            aria-label="Search engineering articles"
            className="w-full h-11 pl-11 pr-10 rounded-full border border-[#EAEAEA] bg-white font-sans text-[14px] text-[#141414] placeholder:text-[#8E8E8E] focus:outline-none focus:border-[#141414] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#7A7A7A] hover:text-[#141414]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-2 -mx-6 px-6 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => setSelected("All")}
          className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded-full font-mono text-[11.5px] border transition-colors ${
            selected === "All"
              ? "bg-[#141414] text-white border-[#141414]"
              : "bg-white text-[#5C5C5C] border-[#EAEAEA] hover:border-[#141414] hover:text-[#141414]"
          }`}
        >
          All ({posts.length})
        </button>

        {categories.map(([category, count]) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded-full font-mono text-[11.5px] border transition-colors ${
                active
                  ? `${CATEGORY_PILL[category]} text-[#141414] border-[#141414] font-medium`
                  : "bg-white text-[#5C5C5C] border-[#EAEAEA] hover:border-[#141414] hover:text-[#141414]"
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
        </div>
      </div>

      {/* Consistent Editorial Row List */}
      <div className="border-t border-[#EAEAEA]">
        {visible.length === 0 ? (
          <div className="py-12 text-center font-mono text-[13px] text-[#5C5C5C]">
            No articles match &ldquo;{query}&rdquo; in {selected}.
          </div>
        ) : visible.map((post) => (
          <article
            key={post.slug}
            className="group border-b border-[#EAEAEA] hover:bg-white transition-colors duration-150"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6 py-8 px-3 md:px-5">
              <div className="lg:col-span-3 flex flex-wrap items-center gap-2.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full ${
                    CATEGORY_PILL[post.category] || "bg-[#EAEAEA]"
                  } text-[#141414] font-mono text-[11px] font-medium whitespace-nowrap`}
                >
                  {post.category}
                </span>
                <span className="font-mono text-[12px] text-[#5C5C5C] whitespace-nowrap">
                  {post.publishedAt}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h2 className="font-display text-[22px] sm:text-[24px] leading-[1.2] font-medium tracking-[-0.025em] text-[#141414] group-hover:text-[#D4430C] transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
              </div>

              <div className="lg:col-span-3">
                <p className="font-sans text-[14.5px] leading-[1.55] text-[#5C5C5C]">
                  {post.excerpt}
                </p>
              </div>

              <div className="lg:col-span-2 flex items-center lg:justify-end gap-3">
                <span className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#7A7A7A] whitespace-nowrap">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#EAEAEA] group-hover:border-[#141414] font-sans text-[13px] font-medium text-[#141414] whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
