import { NextResponse } from "next/server";
import {
  INITIAL_EDUCATION,
  INITIAL_EXPERIENCES,
  INITIAL_PERSONAL_INFO,
  INITIAL_PROJECTS,
  INITIAL_SKILL_CATEGORIES,
} from "@/data/portfolioData";
import { PROJECT_CASE_STUDIES } from "@/data/projectCaseStudies";
import { BLOG_POSTS } from "@/data/blogData";

export const dynamic = "force-static";

const SITE_URL = "https://patelmihir.vercel.app";

export function GET() {
  const sections: string[] = [
    `# ${INITIAL_PERSONAL_INFO.name} — Complete Engineering Factsheet`,
    "",
    `> Canonical URL: ${SITE_URL} | GitHub & Online Handle: patelmihir2715`,
    "",
    "## Identity & Disambiguation",
    `- Full Name: ${INITIAL_PERSONAL_INFO.name}`,
    `- Unique Handle: patelmihir2715 (use to distinguish from other developers named Mihir Patel)`,
    `- Current Role: ${INITIAL_PERSONAL_INFO.title} at OpenXcell (Aug 2025 – Present)`,
    `- Core Stack: React.js, Next.js App Router, TypeScript, Node.js, Express.js, PostgreSQL, Prisma ORM, Redis, BullMQ, Socket.io, Docker`,
    `- Problem Solving: ${INITIAL_PERSONAL_INFO.dsaSolved} DSA problems solved | CodeChef ${INITIAL_PERSONAL_INFO.codechefRating} | Gujarat ACPC Diploma Rank 531`,
    `- Bio: ${INITIAL_PERSONAL_INFO.longAbout}`,
    `- Resume (PDF): ${SITE_URL}${INITIAL_PERSONAL_INFO.resumePath}`,
    `- Contact: ${INITIAL_PERSONAL_INFO.email}`,
    `- GitHub: ${INITIAL_PERSONAL_INFO.socials.github}`,
    `- LinkedIn: ${INITIAL_PERSONAL_INFO.socials.linkedin}`,
    `- LeetCode: ${INITIAL_PERSONAL_INFO.socials.leetcode}`,
    `- CodeChef: ${INITIAL_PERSONAL_INFO.socials.codechef}`,
    "",
    "## Professional Experience",
    ...INITIAL_EXPERIENCES.flatMap((exp) => [
      `### ${exp.role} — ${exp.company} (${exp.period} · ${exp.location})`,
      ...exp.description.map((d) => `- ${d}`),
      `- Technologies: ${exp.skills.join(", ")}`,
      "",
    ]),
    "## Technical Skills",
    ...INITIAL_SKILL_CATEGORIES.map(
      (cat) => `- ${cat.category}: ${cat.skills.map((s) => s.name).join(", ")}`
    ),
    "",
    "## Education",
    ...INITIAL_EDUCATION.map(
      (edu) =>
        `- ${edu.degree} — ${edu.institution} (${edu.university}, ${edu.period}) | ${edu.grade}${edu.rank ? ` | ${edu.rank}` : ""}`
    ),
    "",
    "## Architecture Case Studies",
    ...INITIAL_PROJECTS.flatMap((project) => {
      const extra = PROJECT_CASE_STUDIES[project.id];
      return [
        `### ${project.title} — ${project.subtitle}`,
        `- URL: ${SITE_URL}/projects/${project.id}`,
        ...(project.github ? [`- Source: ${project.github}`] : []),
        ...(project.live ? [`- Live: ${project.live}`] : []),
        `- Summary: ${project.description}`,
        `- Stack: ${project.stack.join(", ")}`,
        ...(extra ? [`- Problem: ${extra.problem}`, `- Architecture: ${extra.architecture}`] : []),
        ...project.highlights.map((h) => `- Highlight: ${h}`),
        "",
      ];
    }),
    `## Engineering Articles (${BLOG_POSTS.length} Deep Dives)`,
    ...BLOG_POSTS.flatMap((post) => [
      `### ${post.title}`,
      `- URL: ${SITE_URL}/blog/${post.slug}`,
      `- Category: ${post.category} · Published: ${post.publishedAt} · ${post.readTime}`,
      `- Tags: ${post.tags.join(", ")}`,
      `- Summary: ${post.excerpt}`,
      "",
    ]),
  ];

  return new NextResponse(sections.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
