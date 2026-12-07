import { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blogData";
import { INITIAL_PROJECTS } from "@/data/portfolioData";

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

function parsePublishedDate(label: string): Date {
  const [monthName, year] = label.trim().split(/\s+/);
  const month = MONTH_MAP[monthName] || "01";
  const safeYear = /^\d{4}$/.test(year || "") ? year : "2026";
  return new Date(`${safeYear}-${month}-15T00:00:00Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://patelmihir.vercel.app";
  const releaseDate = new Date("2026-12-07T00:00:00Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: releaseDate,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: releaseDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: parsePublishedDate(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const projectRoutes: MetadataRoute.Sitemap = INITIAL_PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: releaseDate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
