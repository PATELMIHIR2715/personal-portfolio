"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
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

  const categories = useMemo(() => {
    const counts = new Map<BlogCategory, number>();
    for (const post of posts) {
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    }
    return Array.from(counts.entries());
  }, [posts]);

  const visible = useMemo(
    () => (selected === "All" ? posts : posts.filter((p) => p.category === selected)),
    [posts, selected]
  );

  return (
    <>
      {/* Minimal Category Filter Bar */}
      <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-2 pb-6 sm:pb-8 -mx-6 px-6 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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

      {/* Consistent Editorial Row List */}
      <div className="border-t border-[#EAEAEA]">
        {visible.map((post) => (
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
