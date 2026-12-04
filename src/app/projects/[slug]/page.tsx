import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Lock,
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { INITIAL_PROJECTS } from "@/data/portfolioData";
import { PROJECT_CASE_STUDIES } from "@/data/projectCaseStudies";
import { BLOG_POSTS } from "@/data/blogData";
import { CodeTerminal } from "@/components/ui/code-terminal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PREVIEW_MAP: Record<string, string> = {
  "carpool-app": "/previews/carpool.svg",
  "motibhai-amin": "/previews/motibhai.svg",
  "custom-api-tooling": "/previews/devtool.svg",
  "tournament-app": "/previews/tournament.svg",
  "wordpress-todo-plugin": "/previews/systems.svg",
};

const SITE_URL = "https://patelmihir.vercel.app";

export async function generateStaticParams() {
  return INITIAL_PROJECTS.map((p) => ({
    slug: p.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = INITIAL_PROJECTS.find((p) => p.id === slug);
  if (!project) return { title: "Project Not Found" };

  const canonical = `${SITE_URL}/projects/${project.id}`;
  return {
    title: `${project.title} — ${project.subtitle} | Case Study`,
    description: `${project.tagline} Built by Mihir Patel (${project.stack.slice(0, 4).join(", ")}).`,
    keywords: [
      project.title,
      project.subtitle,
      ...project.stack,
      "Mihir Patel",
      "Patel Mihir",
      "patelmihir2715",
      "Mihir 2715",
      "Mihir Patel Projects",
      "Mihir Gandhinagar",
    ],
    authors: [{ name: "Mihir Patel", url: SITE_URL }],
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${project.title} — Case Study | Mihir Patel`,
      description: project.tagline,
      url: canonical,
      type: "article",
      images: [
        {
          url: "/mihir-avatar.png",
          width: 800,
          height: 800,
          alt: `${project.title} — Mihir Patel Case Study`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case Study`,
      description: project.tagline,
      images: ["/mihir-avatar.png"],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIdx = INITIAL_PROJECTS.findIndex((p) => p.id === slug);
  const project = INITIAL_PROJECTS[currentIdx];

  if (!project) {
    notFound();
  }

  const nextProject =
    INITIAL_PROJECTS[(currentIdx + 1) % INITIAL_PROJECTS.length];
  const prevProject =
    INITIAL_PROJECTS[
      (currentIdx - 1 + INITIAL_PROJECTS.length) % INITIAL_PROJECTS.length
    ];
  const previewSrc = PREVIEW_MAP[project.id] || "/previews/systems.svg";
  const extra = PROJECT_CASE_STUDIES[project.id];
  const relatedPosts = (extra?.relatedPostSlugs ?? [])
    .map((postSlug) => BLOG_POSTS.find((p) => p.slug === postSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const canonical = `${SITE_URL}/projects/${project.id}`;
  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${canonical}#project`,
        name: project.title,
        description: project.description,
        url: project.live || project.github || canonical,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        author: { "@id": `${SITE_URL}/#person` },
        creator: { "@id": `${SITE_URL}/#person` },
        keywords: [...project.stack, "Mihir Patel", "patelmihir2715"].join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Selected Work", item: `${SITE_URL}/#work` },
          { "@type": "ListItem", position: 3, name: project.title, item: canonical },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* Top Gallery Header */}
        <section className="bg-white pt-12 pb-16 md:pt-16 md:pb-20 border-b border-[#EAEAEA]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.06em] text-[#5C5C5C] hover:text-[#141414] transition-colors mb-10"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Selected Work</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full ${
                      extra?.badgeBg || "bg-[#F8D08F]"
                    } text-[#141414] font-mono text-[11px] font-medium`}
                  >
                    {project.category}
                  </span>
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#5C5C5C]">
                    Case Study · {String(currentIdx + 1).padStart(2, "0")} /{" "}
                    {String(INITIAL_PROJECTS.length).padStart(2, "0")}
                  </span>
                </div>

                <h1 className="font-display text-[36px] sm:text-[52px] leading-[1.06] font-medium tracking-[-0.035em] text-[#141414]">
                  {project.title}{" "}
                  <span className="text-[#8E8E8E]">— {project.subtitle}</span>
                </h1>

                {extra?.roleScope && (
                  <p className="font-mono text-[12px] uppercase tracking-[0.05em] text-[#7A7A7A]">
                    {extra.roleScope}
                  </p>
                )}

                <p className="font-sans text-[17px] md:text-[18px] leading-[1.6] text-[#5C5C5C]">
                  {project.tagline}
                </p>

                {extra?.metrics && (
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 pb-2 border-t border-[#EAEAEA]">
                    {extra.metrics.map((m) => (
                      <div key={m.label} className="min-w-0">
                        <div className="font-display text-[16px] sm:text-[24px] md:text-[26px] font-medium text-[#141414] tabular-nums whitespace-nowrap">
                          {m.value}
                        </div>
                        <div className="font-mono text-[10px] sm:text-[11px] text-[#5C5C5C] uppercase mt-0.5 leading-snug">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141414] text-white font-sans text-[14px] font-medium hover:scale-[1.02] transition-transform"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>View Source on GitHub</span>
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4430C] text-white font-sans text-[14px] font-medium hover:bg-[#B9390A] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Visit Live App</span>
                    </a>
                  )}

                  {!project.github && !project.live && (
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] font-mono text-[12px] text-[#5C5C5C]">
                      <Lock className="w-3.5 h-3.5 text-[#D4430C]" />
                      <span>Internal Engineering Tool · Private Repo</span>
                    </span>
                  )}

                  <a
                    href="#implementation"
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#EAEAEA] bg-white hover:border-[#141414] font-sans text-[13.5px] font-medium text-[#141414] transition-colors"
                  >
                    <span>Inspect Code</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              {/* Framed Preview Card */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-full max-w-[340px] aspect-[3/4] rounded-3xl bg-white p-2.5 border border-[#EAEAEA] shadow-card-fan relative">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#111111]">
                    <Image
                      src={previewSrc}
                      alt={project.title}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Architecture, Decisions, Code Terminal & Highlights */}
        <section className="bg-[#FAFAFA] py-16 md:py-20">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-10">
              {/* Overview + Problem / System Design */}
              <div className="p-7 sm:p-8 rounded-3xl bg-white border border-[#EAEAEA] space-y-6">
                <div>
                  <h2 className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#5C5C5C] mb-2.5">
                    OVERVIEW
                  </h2>
                  <p className="font-sans text-[16.5px] leading-[1.7] text-[#141414]">
                    {project.description}
                  </p>
                </div>

                {extra && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#EAEAEA]">
                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#D4430C] mb-2">
                        THE CHALLENGE
                      </h3>
                      <p className="font-sans text-[14.5px] leading-[1.62] text-[#5C5C5C]">
                        {extra.problem}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#141414] mb-2">
                        SYSTEM DESIGN
                      </h3>
                      <p className="font-sans text-[14.5px] leading-[1.62] text-[#5C5C5C]">
                        {extra.architecture}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Architecture Decisions & Trade-offs */}
              {extra?.decisions && extra.decisions.length > 0 && (
                <div className="space-y-4">
                  <h2 className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#5C5C5C]">
                    ARCHITECTURE DECISIONS &amp; TRADE-OFFS
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {extra.decisions.map((decision, idx) => (
                      <div
                        key={decision.title}
                        className="p-5 rounded-2xl bg-white border border-[#EAEAEA] space-y-2"
                      >
                        <div className="font-mono text-[11px] text-[#D4430C]">
                          0{idx + 1}
                        </div>
                        <h3 className="font-display text-[16px] font-medium leading-[1.3] text-[#141414]">
                          {decision.title}
                        </h3>
                        <p className="font-sans text-[13.5px] leading-[1.55] text-[#5C5C5C]">
                          {decision.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Core Implementation Code Terminal */}
              {extra?.tabs && extra.tabs.length > 0 && (
                <div id="implementation" className="scroll-mt-24 space-y-3">
                  <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#5C5C5C]">
                    CORE IMPLEMENTATION
                  </div>
                  <CodeTerminal
                    title={extra.terminalTitle}
                    statusText={extra.terminalStatus}
                    tabs={extra.tabs}
                  />
                </div>
              )}

              {/* Key Engineering Highlights */}
              <div className="space-y-4">
                <h2 className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#5C5C5C]">
                  KEY ENGINEERING HIGHLIGHTS
                </h2>
                <ul className="space-y-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-[#EAEAEA]"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#D4430C] shrink-0 mt-0.5" />
                      <span className="font-sans text-[15px] leading-[1.55] text-[#141414]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="p-7 rounded-2xl bg-white border border-[#EAEAEA] space-y-4">
                <div className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#5C5C5C]">
                  TECHNOLOGY STACK
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full bg-[#FAFAFA] border border-[#EAEAEA] font-mono text-[12px] text-[#141414]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {relatedPosts.length > 0 && (
                <div className="p-7 rounded-2xl bg-white border border-[#EAEAEA] space-y-4">
                  <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#5C5C5C]">
                    <BookOpen className="w-3.5 h-3.5 text-[#D4430C]" />
                    <span>RELATED ENGINEERING NOTES</span>
                  </div>
                  <div className="divide-y divide-[#EAEAEA]">
                    {relatedPosts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group block py-3 first:pt-0 last:pb-0"
                      >
                        <div className="font-sans text-[14.5px] font-medium leading-[1.35] text-[#141414] group-hover:text-[#D4430C] transition-colors">
                          {post.title}
                        </div>
                        <div className="font-mono text-[11px] text-[#7A7A7A] mt-1">
                          {post.category} · {post.readTime}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <Link
                href={`/projects/${nextProject.id}`}
                className="group block p-7 rounded-2xl bg-[#111111] border border-[#262626] text-[#EFE5D3] hover:border-[#3E3E3E] transition-colors space-y-2.5"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A]">
                  NEXT CASE STUDY
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-[22px] font-medium">
                    {nextProject.title}
                  </span>
                  <ArrowRight className="w-5 h-5 text-[#F8D08F] transition-transform group-hover:translate-x-1" />
                </div>
                <p className="font-sans text-[13.5px] text-[#A3A3A3]">
                  {nextProject.subtitle}
                </p>
              </Link>

              <Link
                href={`/projects/${prevProject.id}`}
                className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.06em] text-[#5C5C5C] hover:text-[#141414] transition-colors px-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous: {prevProject.title}</span>
              </Link>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
