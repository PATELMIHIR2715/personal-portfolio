import {
  INITIAL_EDUCATION,
  INITIAL_EXPERIENCES,
  INITIAL_PERSONAL_INFO,
  INITIAL_PROJECTS,
  INITIAL_SKILL_CATEGORIES,
  PROJECT_PREVIEWS,
} from "@/data/portfolioData";
import { PROJECT_CASE_STUDIES } from "@/data/projectCaseStudies";
import { BLOG_POSTS } from "@/data/blogData";
import type {
  BlogPostRecord,
  EngineeringNoteRecord,
  ProfileRecord,
  ProjectRecord,
  SkillCategoryRecord,
} from "./types";

export const DEFAULT_PROFILE: ProfileRecord = {
  ...INITIAL_PERSONAL_INFO,
  resumeFilename: "MihirPatel_Resume.pdf",
};

export const DEFAULT_PROJECTS: ProjectRecord[] = INITIAL_PROJECTS.map((project, idx) => ({
  ...project,
  preview: PROJECT_PREVIEWS[project.id] ?? {
    imageSrc: "/previews/systems.png",
    hoverSrc: "/previews/hover-systems.png",
    caption: project.title,
    badge: project.category,
  },
  caseStudy: PROJECT_CASE_STUDIES[project.id],
  sortOrder: idx,
  published: true,
}));

export const DEFAULT_BLOG_POSTS: BlogPostRecord[] = BLOG_POSTS.map((post, idx) => ({
  ...post,
  status: "published" as const,
  sortOrder: idx,
}));

const CATEGORY_THEMES: Record<
  string,
  { glowRgb: string; borderHover: string; dotHex: string }
> = {
  "Frontend Development": {
    glowRgb: "244, 163, 239",
    borderHover: "hover:border-[#F4A3EF]/35",
    dotHex: "#F4A3EF",
  },
  "Backend & Databases": {
    glowRgb: "248, 208, 143",
    borderHover: "hover:border-[#F8D08F]/35",
    dotHex: "#F8D08F",
  },
  "Architecture & Tools": {
    glowRgb: "166, 205, 248",
    borderHover: "hover:border-[#A6CDF8]/35",
    dotHex: "#A6CDF8",
  },
  "Languages & Problem Solving": {
    glowRgb: "157, 229, 124",
    borderHover: "hover:border-[#9DE57C]/35",
    dotHex: "#9DE57C",
  },
};

const SKILL_PROOF_DEFAULTS: Record<
  string,
  { proofLabel: string; proofHref: string; proofExternal?: boolean }
> = {
  "React.js": { proofLabel: "OpenXcell (Speed) · Motibhai", proofHref: "/projects/motibhai-amin" },
  TypeScript: { proofLabel: "CarpoolApp · OpenXcell", proofHref: "/projects/carpool-app" },
  "Next.js": { proofLabel: "Portfolio SSR & Engineering Blog", proofHref: "/blog" },
  "Tailwind CSS": { proofLabel: "Portfolio Design System", proofHref: "/#work" },
  "Material UI": { proofLabel: "Motibhai Portal · Panarait", proofHref: "/projects/motibhai-amin" },
  "Formik & Zod": { proofLabel: "OpenXcell PromoCode & KYB", proofHref: "/#about" },
  "Node.js & Express": { proofLabel: "CarpoolApp 50+ APIs · Motibhai", proofHref: "/projects/carpool-app" },
  "PostgreSQL & SQL": { proofLabel: "CarpoolApp 9-Table Schema", proofHref: "/projects/carpool-app" },
  "Prisma ORM": { proofLabel: "CarpoolApp Atomic Booking", proofHref: "/projects/carpool-app" },
  "Redis Caching": { proofLabel: "OTP TTL & BullMQ Queues", proofHref: "/blog/redis-bullmq-background-queues" },
  "Socket.io WebSockets": { proofLabel: "CarpoolApp Live Chat & Seats", proofHref: "/projects/carpool-app" },
  "BullMQ Job Queues": { proofLabel: "CarpoolApp Async Queues", proofHref: "/projects/carpool-app" },
  MongoDB: { proofLabel: "Motibhai · Tournament Engine", proofHref: "/projects/tournament-app" },
  "REST API Design": { proofLabel: "CarpoolApp · DevTool Proxy", proofHref: "/projects/custom-api-tooling" },
  "Role-Based Access Control (RBAC)": { proofLabel: "Motibhai 7-Role Matrix", proofHref: "/projects/motibhai-amin" },
  "SDK & API Integrations": { proofLabel: "Sumsub KYB · Notion Sync", proofHref: "/#about" },
  "Git & GitHub": { proofLabel: "OpenXcell · OSS Repositories", proofHref: "https://github.com/PATELMIHIR2715", proofExternal: true },
  Docker: { proofLabel: "CarpoolApp Container Stack", proofHref: "/projects/carpool-app" },
  "GitHub Actions (CI/CD)": { proofLabel: "CarpoolApp 6-Stage Pipeline", proofHref: "/projects/carpool-app" },
  "JavaScript / TypeScript": { proofLabel: "Full Stack Production Systems", proofHref: "/#work" },
  Java: { proofLabel: "CS Fundamentals & Backend", proofHref: "/#about" },
  "C++": { proofLabel: "CodeChef 2★ (1410) Practice", proofHref: "https://www.codechef.com/users/patelmihir2715", proofExternal: true },
  PHP: { proofLabel: "WP Admin To-Do Plugin", proofHref: "/projects/wordpress-todo-plugin" },
  "Data Structures & Algorithms": { proofLabel: "600+ Solved on LeetCode", proofHref: "https://leetcode.com/u/patelmihir/", proofExternal: true },
};

export const DEFAULT_SKILL_CATEGORIES: SkillCategoryRecord[] =
  INITIAL_SKILL_CATEGORIES.map((group, idx) => ({
    id: group.category.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    category: group.category,
    theme: CATEGORY_THEMES[group.category] ?? {
      glowRgb: "248, 208, 143",
      borderHover: "hover:border-[#F8D08F]/35",
      dotHex: "#F8D08F",
    },
    skills: group.skills.map((skill) => ({
      ...skill,
      ...(SKILL_PROOF_DEFAULTS[skill.name] ?? {}),
    })),
    sortOrder: idx,
  }));

export const DEFAULT_EXPERIENCES = INITIAL_EXPERIENCES;
export const DEFAULT_EDUCATION = INITIAL_EDUCATION;

export const DEFAULT_ENGINEERING_NOTES: EngineeringNoteRecord[] = [
  {
    id: "carpool-concurrency",
    tag: "Concurrency Note",
    summary:
      "Prevented ride double-booking under race conditions via atomic SQL decrements inside Prisma transactions, backed by 10-min TTL Redis boarding OTPs.",
    title: "CarpoolApp Architecture",
    meta: "Postgres · Prisma · Redis · BullMQ",
    href: "/projects/carpool-app",
    bgClass: "bg-[#F6E37A]",
    rotateDeg: -3,
    offsetYClass: "",
    sortOrder: 0,
    isVisible: true,
  },
  {
    id: "motibhai-governance",
    tag: "Governance & RBAC",
    summary:
      "Replaced district-level spreadsheets for Gujarat State Library with 7 isolated capability roles, clamped 9-category scoring, and instant PDF/Excel exports.",
    title: "Motibhai Amin Portal",
    meta: "Live · https://dol-gialib.com",
    href: "/projects/motibhai-amin",
    bgClass: "bg-[#8FC3F2]",
    rotateDeg: 2,
    offsetYClass: "md:translate-y-4",
    sortOrder: 1,
    isVisible: true,
  },
  {
    id: "openxcell-fintech",
    tag: "Fintech Scale",
    summary:
      "Led Persona-to-Sumsub KYB migration across 500+ businesses and built schema-driven React form renderers cutting UI development time by 40%.",
    title: "OpenXcell (Speed) Systems",
    meta: "React · TypeScript · Sumsub KYB",
    href: "/#about",
    bgClass: "bg-[#F29AD8]",
    rotateDeg: -2,
    offsetYClass: "",
    sortOrder: 2,
    isVisible: true,
  },
];
