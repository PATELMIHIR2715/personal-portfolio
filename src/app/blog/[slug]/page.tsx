import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Calendar, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { BLOG_POSTS } from "@/data/blogData";

const SITE_URL = "https://patelmihir.vercel.app";

const MONTH_MAP: Record<string, string> = {
  January: "01",
  February: "02",
  March: "03",
  April: "04",
  May: "05",
  June: "06",
  July: "07",
  August: "08",
  September: "09",
  October: "10",
  November: "11",
  December: "12",
};

function toIsoDate(label: string): string {
  const [monthName, year] = label.trim().split(/\s+/);
  const month = MONTH_MAP[monthName] || "01";
  const safeYear = /^\d{4}$/.test(year || "") ? year : "2026";
  return `${safeYear}-${month}-15T09:00:00+05:30`;
}

function buildSeoTitle(title: string): string {
  if (title.length <= 54) return title;
  let trimmed = title.slice(0, 54).replace(/\s+\S*$/, "");
  trimmed = trimmed.replace(/\s+(with|in|for|of|and|the|to|on|at|by|using|&|—|-)$/i, "").trim();
  return trimmed || title.slice(0, 54);
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const publishedTime = toIsoDate(post.publishedAt);
  const metaTitle = buildSeoTitle(post.title);

  return {
    title: metaTitle,
    description: post.excerpt,
    keywords: [
      ...post.tags,
      post.category,
      "Mihir Patel",
      "patelmihir2715",
      "Full Stack Engineering",
      "System Design",
    ],
    authors: [{ name: post.author, url: SITE_URL }],
    alternates: {
      canonical,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonical,
      locale: "en_US",
      type: "article",
      publishedTime,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: post.excerpt,
      images: ["/twitter-image"],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const currentIdx = BLOG_POSTS.findIndex((p) => p.slug === resolvedParams.slug);
  const post = BLOG_POSTS[currentIdx];

  if (!post) {
    notFound();
  }

  const nextPost = BLOG_POSTS[(currentIdx + 1) % BLOG_POSTS.length];
  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const wordCount = post.content.trim().split(/\s+/).length;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,
        mainEntityOfPage: canonical,
        headline: post.title,
        description: post.excerpt,
        image: `${SITE_URL}/mihir-avatar.png`,
        datePublished: toIsoDate(post.publishedAt),
        dateModified: toIsoDate(post.publishedAt),
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
        articleSection: post.category,
        keywords: [...post.tags, "Mihir Patel", "Patel Mihir", "patelmihir2715"].join(", "),
        wordCount,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Navbar />

      <main className="flex-1 bg-[#FAFAFA]">
        {/* Top White Editorial Header */}
        <section className="bg-white pt-12 pb-14 md:pt-16 md:pb-16 border-b border-[#EAEAEA]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 py-2 -my-2 font-mono text-[12px] uppercase tracking-[0.06em] text-[#5C5C5C] hover:text-[#141414] transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Articles</span>
            </Link>

            <div className="max-w-4xl space-y-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] font-mono text-[11px] uppercase tracking-[0.06em] text-[#141414]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4430C]" />
                <span>{post.category}</span>
              </span>

              <h1 className="font-display text-[32px] sm:text-[48px] leading-[1.1] font-medium tracking-[-0.035em] text-[#141414]">
                {post.title}
              </h1>

              <p className="font-sans text-[17px] md:text-[18px] leading-[1.6] text-[#5C5C5C]">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-6 font-mono text-[12px] text-[#5C5C5C] pt-2">
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#D4430C]" />
                  {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Article Body + Sticky Sidebar */}
        <section className="py-14 md:py-20">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <article className="lg:col-span-8 p-6 sm:p-10 rounded-3xl bg-white border border-[#EAEAEA]">
              <MarkdownRenderer content={post.content} />
            </article>

            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="p-7 rounded-2xl bg-white border border-[#EAEAEA] space-y-4">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#5C5C5C]">
                  TOPICS COVERED
                </div>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] font-mono text-[11.5px] text-[#141414]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/blog/${nextPost.slug}`}
                className="group block p-7 rounded-2xl bg-[#111111] border border-[#262626] text-[#EFE5D3] hover:border-[#3E3E3E] transition-colors space-y-2.5"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A]">
                  NEXT ENGINEERING NOTE
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display text-[20px] leading-[1.25] font-medium">
                    {nextPost.title}
                  </span>
                  <ArrowRight className="w-5 h-5 shrink-0 mt-1 transition-transform group-hover:translate-x-1 text-[#F8D08F]" />
                </div>
                <p className="font-mono text-[11.5px] text-[#A3A3A3]">
                  {nextPost.category} · {nextPost.readTime}
                </p>
              </Link>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
