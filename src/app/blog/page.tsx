import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogListClient from "@/components/BlogListClient";
import { getBlogPosts } from "@/lib/cms/repository";

export const revalidate = 300;

const SITE_URL = "https://patelmihir.vercel.app";

export const metadata: Metadata = {
  title: "Engineering Blog — Systems, Redis, RBAC & React",
  description:
    "27 engineering articles by Mihir Patel (patelmihir2715) on distributed system design, Redis & BullMQ queues, PostgreSQL indexing & concurrency, RBAC security, Docker CI/CD, and Next.js performance.",
  keywords: [
    "Mihir Patel Blog",
    "patelmihir2715 Blog",
    "Redis BullMQ Node.js Queues",
    "PostgreSQL Indexing Transactions",
    "RBAC React Node.js Architecture",
    "System Design Engineering Notes",
    "Next.js App Router Performance",
    "Full Stack Engineering",
  ],
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: "Engineering Blog | Mihir Patel (patelmihir2715)",
    description:
      "27 technical deep dives by Mihir Patel on system design, Redis, BullMQ, PostgreSQL, RBAC, React performance, Docker CI/CD, and developer tooling.",
    url: `${SITE_URL}/blog`,
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mihir Patel Engineering Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Blog | Mihir Patel",
    description:
      "27 technical writeups on Node.js, PostgreSQL, Redis, React, and system architecture by Mihir Patel.",
    images: ["/twitter-image"],
  },
};

export default async function BlogIndexPage() {
  const posts = await getBlogPosts();

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: "Mihir Patel Engineering Blog",
        description:
          "Production architecture notes and engineering tutorials by Mihir Patel (patelmihir2715).",
        publisher: { "@id": `${SITE_URL}/#person` },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          url: `${SITE_URL}/blog/${post.slug}`,
          author: { "@id": `${SITE_URL}/#person` },
          keywords: post.tags.join(", "),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <Navbar />

      <main className="flex-1 bg-[#FAFAFA] py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 py-2 -my-2 font-mono text-[12px] uppercase tracking-[0.06em] text-[#5C5C5C] hover:text-[#141414] transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          {/* Editorial Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#EAEAEA] font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C5C]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4430C]" />
                <span>Engineering Notes &amp; Architecture</span>
              </span>
              <h1 className="font-display text-[36px] sm:text-[52px] leading-[1.08] font-medium tracking-[-0.035em] text-[#141414]">
                Writing on <span className="text-[#8E8E8E]">systems, queues, and</span>{" "}
                clean interfaces.
              </h1>
              <p className="font-sans text-[17px] leading-[1.6] text-[#5C5C5C]">
                Practical engineering deep dives from production React, Next.js,
                Node.js, PostgreSQL, and Redis architectures.
              </p>
            </div>

            <div className="font-mono text-[13px] text-[#5C5C5C] tabular-nums shrink-0">
              ({String(posts.length).padStart(2, "0")}) ARTICLES
            </div>
          </div>

          <BlogListClient posts={posts} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
