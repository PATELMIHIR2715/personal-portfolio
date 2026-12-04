export type BlogCategory =
  | "System Design"
  | "Backend Architecture"
  | "Distributed Queues"
  | "Security & Auth"
  | "Frontend Engineering"
  | "Full Stack Systems"
  | "Cloud & DevOps"
  | "Developer Tooling";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  readTime: string;
  publishedAt: string;
  author: string;
  tags: string[];
  content: string;
}
