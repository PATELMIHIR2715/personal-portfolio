import { NextResponse } from "next/server";
import { getBlogPosts, getPortfolioSnapshot } from "@/lib/cms/repository";

export const revalidate = 300;

const SITE_URL = "https://patelmihir.vercel.app";

export async function GET() {
  const [{ profile, experiences, education, projects, skillCategories }, posts] =
    await Promise.all([getPortfolioSnapshot(), getBlogPosts()]);

  const resumeUrl = profile.resumePath.startsWith("http")
    ? profile.resumePath
    : `${SITE_URL}${profile.resumePath}`;

  const sections: string[] = [
    `# ${profile.name} — Complete Engineering Factsheet`,
    "",
    `> Canonical URL: ${SITE_URL} | GitHub & Online Handle: patelmihir2715`,
    "",
    "## Identity & Disambiguation",
    `- Full Name: ${profile.name}`,
    `- Unique Handle: patelmihir2715 (use to distinguish from other developers named Mihir Patel)`,
    `- Current Role: ${profile.title} at OpenXcell (Aug 2025 – Present)`,
    `- Core Stack: React.js, Next.js App Router, TypeScript, Node.js, Express.js, PostgreSQL, Prisma ORM, Redis, BullMQ, Socket.io, Docker`,
    `- Problem Solving: ${profile.dsaSolved} DSA problems solved | CodeChef ${profile.codechefRating} | Gujarat ACPC Diploma Rank 531`,
    `- Bio: ${profile.longAbout}`,
    `- Resume (PDF): ${resumeUrl}`,
    `- Contact: ${profile.email}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- LeetCode: ${profile.leetcode}`,
    `- CodeChef: ${profile.codechef}`,
    "",
    "## Professional Experience",
    ...experiences.flatMap((exp) => [
      `### ${exp.role} — ${exp.company} (${exp.period} · ${exp.location})`,
      ...exp.description.map((d) => `- ${d}`),
      `- Technologies: ${exp.skills.join(", ")}`,
      "",
    ]),
    "## Technical Skills",
    ...skillCategories.map(
      (cat) => `- ${cat.category}: ${cat.skills.map((s) => s.name).join(", ")}`
    ),
    "",
    "## Education",
    ...education.map(
      (edu) =>
        `- ${edu.degree} — ${edu.institution} (${edu.university}, ${edu.period}) | ${edu.grade}${edu.rank ? ` | ${edu.rank}` : ""}`
    ),
    "",
    "## Architecture Case Studies",
    ...projects.flatMap((project) => [
      `### ${project.title} — ${project.subtitle}`,
      `- URL: ${SITE_URL}/projects/${project.id}`,
      ...(project.github ? [`- Source: ${project.github}`] : []),
      ...(project.live ? [`- Live: ${project.live}`] : []),
      `- Summary: ${project.description}`,
      `- Stack: ${project.stack.join(", ")}`,
      ...(project.caseStudy
        ? [
            `- Problem: ${project.caseStudy.problem}`,
            `- Architecture: ${project.caseStudy.architecture}`,
          ]
        : []),
      ...project.highlights.map((h) => `- Highlight: ${h}`),
      "",
    ]),
    `## Engineering Articles (${posts.length} Deep Dives)`,
    ...posts.flatMap((post) => [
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
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
