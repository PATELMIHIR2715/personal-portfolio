import { NextResponse } from "next/server";
import { getBlogPosts, getPortfolioSnapshot } from "@/lib/cms/repository";

export const revalidate = 300;

const SITE_URL = "https://patelmihir.vercel.app";

export async function GET() {
  const [{ profile, experiences, education, projects }, posts] = await Promise.all([
    getPortfolioSnapshot(),
    getBlogPosts(),
  ]);

  const resumeUrl = profile.resumePath.startsWith("http")
    ? profile.resumePath
    : `${SITE_URL}${profile.resumePath}`;

  const lines: string[] = [
    `# ${profile.name} (patelmihir2715)`,
    "",
    `> ${profile.title} at OpenXcell building React.js, Next.js, TypeScript, Node.js, PostgreSQL, Prisma, Redis, and BullMQ systems. Creator of CarpoolApp and Motibhai Amin Award Portal. ${profile.dsaSolved} DSA solved, CodeChef ${profile.codechefRating}. Available for global / remote full-stack engineering roles.`,
    "",
    "## Identity & Verified Profiles",
    `- Canonical Website: ${SITE_URL}`,
    `- Engineering Blog: ${SITE_URL}/blog`,
    `- Handle: patelmihir2715`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- LeetCode: ${profile.leetcode}`,
    `- CodeChef: ${profile.codechef} (${profile.codechefRating})`,
    `- Resume (PDF): ${resumeUrl}`,
    `- Email: ${profile.email}`,
    `- Full AI Dossier: ${SITE_URL}/llms-full.txt`,
    "",
    "## Experience",
    ...experiences.map(
      (exp) => `- ${exp.role} at ${exp.company} (${exp.period}): ${exp.description[0] ?? ""}`
    ),
    "",
    "## Education",
    ...education.map(
      (edu) =>
        `- ${edu.degree}, ${edu.institution} (${edu.period}) — ${edu.grade}${edu.rank ? `, ${edu.rank}` : ""}`
    ),
    "",
    "## Shipped Case Studies",
    ...projects.map(
      (p) => `- [${p.title} (${p.subtitle})](${SITE_URL}/projects/${p.id}): ${p.tagline}`
    ),
    "",
    `## Engineering Blog (${posts.length} Technical Articles)`,
    ...posts.map(
      (post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}) (${post.category}): ${post.excerpt}`
    ),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
