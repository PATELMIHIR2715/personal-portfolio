import type {
  Education,
  Experience,
  PersonalInfo,
  Project,
  SkillCategory,
} from "@/data/portfolioData";
import type { BlogCategory, BlogPost } from "@/data/blogTypes";
import type { ProjectCaseStudyExtra } from "@/data/projectCaseStudies";

export interface ProfileRecord extends PersonalInfo {
  resumeFilename: string;
}

export interface ProjectPreviewMeta {
  imageSrc: string;
  hoverSrc: string;
  caption: string;
  badge: string;
}

export interface ProjectRecord extends Project {
  preview: ProjectPreviewMeta;
  caseStudy?: ProjectCaseStudyExtra;
  sortOrder: number;
  published: boolean;
}

export interface BlogPostRecord extends BlogPost {
  status: "draft" | "published";
  seoTitle?: string;
  seoDescription?: string;
  coverImageUrl?: string;
  youtubeUrl?: string;
  sortOrder: number;
  updatedAt?: string;
}

export interface SkillItemWithProof {
  name: string;
  level?: "Advanced" | "Proficient" | "Familiar";
  proofLabel?: string;
  proofHref?: string;
  proofExternal?: boolean;
}

export interface SkillCategoryTheme {
  glowRgb: string;
  borderHover: string;
  dotHex: string;
}

export interface SkillCategoryRecord extends Omit<SkillCategory, "skills"> {
  id: string;
  theme: SkillCategoryTheme;
  skills: SkillItemWithProof[];
  sortOrder: number;
}

export interface EngineeringNoteRecord {
  id: string;
  tag: string;
  summary: string;
  title: string;
  meta: string;
  href: string;
  bgClass: string;
  rotateDeg: number;
  offsetYClass: string;
  sortOrder: number;
  isVisible: boolean;
}

export interface UploadedAssetMeta {
  id: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  kind: "resume" | "image";
  createdAt: string;
  url: string;
}

export interface PortfolioSnapshot {
  profile: ProfileRecord;
  experiences: Experience[];
  education: Education[];
  projects: ProjectRecord[];
  skillCategories: SkillCategoryRecord[];
  notes: EngineeringNoteRecord[];
  source: "supabase" | "static-fallback";
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "System Design",
  "Backend Architecture",
  "Distributed Queues",
  "Security & Auth",
  "Frontend Engineering",
  "Full Stack Systems",
  "Cloud & DevOps",
  "Developer Tooling",
];
