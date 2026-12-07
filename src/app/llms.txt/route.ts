import { NextResponse } from "next/server";
import {
  INITIAL_EDUCATION,
  INITIAL_EXPERIENCES,
  INITIAL_PERSONAL_INFO,
  INITIAL_PROJECTS,
} from "@/data/portfolioData";
import { BLOG_POSTS } from "@/data/blogData";

export const dynamic = "force-static";

const SITE_URL = "https://patelmihir.vercel.app";

export function GET() {
  const lines: string[] = [
    `# ${INITIAL_PERSONAL_INFO.name} (patelmihir2715)`,
    "",
    `> Full Stack Engineer at OpenXcell building React.js, Next.js, TypeScript, Node.js, PostgreSQL, Prisma, Redis, and BullMQ systems. Creator of CarpoolApp (50+ REST endpoints, Socket.io, Redis OTP queues) and Motibhai Amin Award Portal (dol-gialib.com). 600+ DSA solved, CodeChef 2-Star (1410). Available for global / remote full-stack engineering roles.`,
    "",
    "## Identity & Verified Profiles",
    `- Canonical Website: ${SITE_URL}`,
    `- Engineering Blog: ${SITE_URL}/blog`,
    `- Handle: patelmihir2715`,
    `- GitHub: ${INITIAL_PERSONAL_INFO.socials.github}`,
    `- LinkedIn: ${INITIAL_PERSONAL_INFO.socials.linkedin}`,
    `- LeetCode: ${INITIAL_PERSONAL_INFO.socials.leetcode}`,
    `- CodeChef: ${INITIAL_PERSONAL_INFO.socials.codechef} (${INITIAL_PERSONAL_INFO.codechefRating})`,
    `- Resume (PDF): ${SITE_URL}${INITIAL_PERSONAL_INFO.resumePath}`,
    `- Email: ${INITIAL_PERSONAL_INFO.email}`,
    `- Full AI Dossier: ${SITE_URL}/llms-full.txt`,
    "",
    "## Experience",
    ...INITIAL_EXPERIENCES.map(
      (exp) => `- ${exp.role} at ${exp.company} (${exp.period}): ${exp.description[0]}`
    ),
    "",
    "## Education",
    ...INITIAL_EDUCATION.map(
      (edu) =>
        `- ${edu.degree}, ${edu.institution} (${edu.period}) — ${edu.grade}${edu.rank ? `, ${edu.rank}` : ""}`
    ),
    "",
    "## Shipped Case Studies",
    ...INITIAL_PROJECTS.map(
      (p) => `- [${p.title} (${p.subtitle})](${SITE_URL}/projects/${p.id}): ${p.tagline}`
    ),
    "",
    `## Engineering Blog (${BLOG_POSTS.length} Technical Articles)`,
    ...BLOG_POSTS.map(
      (post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}) (${post.category}): ${post.excerpt}`
    ),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
