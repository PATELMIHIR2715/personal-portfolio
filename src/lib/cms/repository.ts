import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import type { Education, Experience } from "@/data/portfolioData";
import { queryWithFallback } from "@/lib/db/pool";
import {
  DEFAULT_BLOG_POSTS,
  DEFAULT_EDUCATION,
  DEFAULT_ENGINEERING_NOTES,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILL_CATEGORIES,
} from "./defaults";
import type {
  BlogPostRecord,
  EngineeringNoteRecord,
  PortfolioSnapshot,
  ProfileRecord,
  ProjectRecord,
  SkillCategoryRecord,
  UploadedAssetMeta,
} from "./types";

export const CMS_TAGS = {
  all: "cms:all",
  profile: "cms:profile",
  experiences: "cms:experiences",
  education: "cms:education",
  projects: "cms:projects",
  blogs: "cms:blogs",
  skills: "cms:skills",
  notes: "cms:notes",
} as const;

export function revalidateCms(tags: string[] = [CMS_TAGS.all]): void {
  const unique = Array.from(new Set([CMS_TAGS.all, ...tags]));
  for (const tag of unique) {
    revalidateTag(tag, "max");
  }
  revalidatePath("/", "layout");
  revalidatePath("/blog", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/llms.txt");
  revalidatePath("/llms-full.txt");
}

function parseJsonField<T>(val: unknown, fallback: T): T {
  if (val == null) return fallback;
  if (typeof val === "string") {
    try {
      return JSON.parse(val) as T;
    } catch {
      return fallback;
    }
  }
  return val as T;
}

const fetchSiteProfileCached = unstable_cache(
  async (): Promise<{ data: ProfileRecord; fromDb: boolean }> =>
    queryWithFallback(
      "site_profile",
      async (pool) => {
        const { rows } = await pool.query(
          "SELECT * FROM site_profile WHERE id = 1 LIMIT 1"
        );
        if (rows.length === 0) throw new Error("site_profile not seeded");
        const r = rows[0];
        const resumePath =
          typeof r.resume_path === "string" && r.resume_path.trim()
            ? r.resume_path.trim()
            : DEFAULT_PROFILE.resumePath;

        return {
          ...DEFAULT_PROFILE,
          name: r.name,
          title: r.title,
          shortBio: r.short_bio,
          longAbout: r.long_about,
          location: r.location,
          email: r.email,
          phone: r.phone,
          resumePath,
          resumeFilename: r.resume_filename || "MihirPatel_Resume.pdf",
          photoPath: r.photo_path || DEFAULT_PROFILE.photoPath,
          github: r.github,
          linkedin: r.linkedin,
          leetcode: r.leetcode,
          codechef: r.codechef,
          socials: {
            github: r.github,
            linkedin: r.linkedin,
            leetcode: r.leetcode,
            codechef: r.codechef,
          },
          yearsExp: r.years_exp,
          dsaSolved: r.dsa_solved,
          codechefRating: r.codechef_rating,
        };
      },
      () => DEFAULT_PROFILE
    ),
  ["cms-site-profile"],
  { tags: [CMS_TAGS.all, CMS_TAGS.profile], revalidate: 300 }
);

const fetchExperiencesCached = unstable_cache(
  async (): Promise<{ data: Experience[]; fromDb: boolean }> =>
    queryWithFallback(
      "experiences",
      async (pool) => {
        const { rows } = await pool.query(
          "SELECT * FROM experiences WHERE is_visible = true ORDER BY sort_order ASC, id ASC"
        );
        if (rows.length === 0) throw new Error("experiences not seeded");
        return rows.map((r) => ({
          id: r.id,
          role: r.role,
          company: r.company,
          location: r.location,
          period: r.period,
          description: parseJsonField<string[]>(r.description, []),
          skills: parseJsonField<string[]>(r.skills, []),
        }));
      },
      () => DEFAULT_EXPERIENCES
    ),
  ["cms-experiences"],
  { tags: [CMS_TAGS.all, CMS_TAGS.experiences], revalidate: 300 }
);

const fetchEducationCached = unstable_cache(
  async (): Promise<{ data: Education[]; fromDb: boolean }> =>
    queryWithFallback(
      "education",
      async (pool) => {
        const { rows } = await pool.query(
          "SELECT * FROM education WHERE is_visible = true ORDER BY sort_order ASC, id ASC"
        );
        if (rows.length === 0) throw new Error("education not seeded");
        return rows.map((r) => ({
          degree: r.degree,
          institution: r.institution,
          university: r.university,
          period: r.period,
          grade: r.grade,
          rank: r.rank || undefined,
          details: parseJsonField<string[]>(r.details, []),
        }));
      },
      () => DEFAULT_EDUCATION
    ),
  ["cms-education"],
  { tags: [CMS_TAGS.all, CMS_TAGS.education], revalidate: 300 }
);

const fetchProjectsCached = unstable_cache(
  async (): Promise<{ data: ProjectRecord[]; fromDb: boolean }> =>
    queryWithFallback(
      "projects",
      async (pool) => {
        const { rows } = await pool.query(
          "SELECT * FROM projects WHERE published = true ORDER BY sort_order ASC, id ASC"
        );
        if (rows.length === 0) throw new Error("projects not seeded");
        return rows.map((r) => ({
          id: r.id,
          title: r.title,
          subtitle: r.subtitle,
          tagline: r.tagline,
          category: r.category,
          stack: parseJsonField<string[]>(r.stack, []),
          description: r.description,
          highlights: parseJsonField<string[]>(r.highlights, []),
          github: r.github || undefined,
          live: r.live || undefined,
          featured: Boolean(r.featured),
          preview: {
            imageSrc: r.image_src || "/previews/systems.png",
            hoverSrc: r.hover_src || "/previews/hover-systems.png",
            caption: r.preview_caption || r.title,
            badge: r.preview_badge || r.category,
          },
          caseStudy: parseJsonField(r.case_study, undefined),
          sortOrder: Number(r.sort_order ?? 0),
          published: Boolean(r.published),
        }));
      },
      () => DEFAULT_PROJECTS
    ),
  ["cms-projects"],
  { tags: [CMS_TAGS.all, CMS_TAGS.projects], revalidate: 300 }
);

const fetchPublishedBlogsCached = unstable_cache(
  async (): Promise<{ data: BlogPostRecord[]; fromDb: boolean }> =>
    queryWithFallback(
      "blog_posts",
      async (pool) => {
        const { rows } = await pool.query(
          "SELECT * FROM blog_posts WHERE status = 'published' ORDER BY sort_order ASC, created_at DESC"
        );
        if (rows.length === 0) throw new Error("blog_posts not seeded");
        return rows.map((r) => ({
          slug: r.slug,
          title: r.title,
          excerpt: r.excerpt,
          category: r.category,
          readTime: r.read_time,
          publishedAt: r.published_at,
          author: r.author || "Mihir Patel",
          tags: parseJsonField<string[]>(r.tags, []),
          content: r.content,
          status: r.status === "draft" ? "draft" : "published",
          seoTitle: r.seo_title || undefined,
          seoDescription: r.seo_description || undefined,
          coverImageUrl: r.cover_image_url || undefined,
          youtubeUrl: r.youtube_url || undefined,
          sortOrder: Number(r.sort_order ?? 0),
          updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : undefined,
        }));
      },
      () => DEFAULT_BLOG_POSTS
    ),
  ["cms-blog-posts"],
  { tags: [CMS_TAGS.all, CMS_TAGS.blogs], revalidate: 300 }
);

const fetchSkillsCached = unstable_cache(
  async (): Promise<{ data: SkillCategoryRecord[]; fromDb: boolean }> =>
    queryWithFallback(
      "skill_categories",
      async (pool) => {
        const { rows } = await pool.query(
          "SELECT * FROM skill_categories ORDER BY sort_order ASC, id ASC"
        );
        if (rows.length === 0) throw new Error("skill_categories not seeded");
        return rows.map((r) => ({
          id: r.id,
          category: r.category,
          theme: parseJsonField(r.theme, {
            glowRgb: "248, 208, 143",
            borderHover: "hover:border-[#F8D08F]/35",
            dotHex: "#F8D08F",
          }),
          skills: parseJsonField(r.skills, []),
          sortOrder: Number(r.sort_order ?? 0),
        }));
      },
      () => DEFAULT_SKILL_CATEGORIES
    ),
  ["cms-skills"],
  { tags: [CMS_TAGS.all, CMS_TAGS.skills], revalidate: 300 }
);

const fetchNotesCached = unstable_cache(
  async (): Promise<{ data: EngineeringNoteRecord[]; fromDb: boolean }> =>
    queryWithFallback(
      "engineering_notes",
      async (pool) => {
        const { rows } = await pool.query(
          "SELECT * FROM engineering_notes WHERE is_visible = true ORDER BY sort_order ASC, id ASC"
        );
        if (rows.length === 0) throw new Error("engineering_notes not seeded");
        return rows.map((r) => ({
          id: r.id,
          tag: r.tag,
          summary: r.summary,
          title: r.title,
          meta: r.meta,
          href: r.href,
          bgClass: r.bg_class,
          rotateDeg: Number(r.rotate_deg ?? 0),
          offsetYClass: r.offset_y_class || "",
          sortOrder: Number(r.sort_order ?? 0),
          isVisible: Boolean(r.is_visible),
        }));
      },
      () => DEFAULT_ENGINEERING_NOTES
    ),
  ["cms-notes"],
  { tags: [CMS_TAGS.all, CMS_TAGS.notes], revalidate: 300 }
);

export async function getSiteProfile(): Promise<ProfileRecord> {
  return (await fetchSiteProfileCached()).data;
}

export async function getExperiences(): Promise<Experience[]> {
  return (await fetchExperiencesCached()).data;
}

export async function getEducation(): Promise<Education[]> {
  return (await fetchEducationCached()).data;
}

export async function getProjects(): Promise<ProjectRecord[]> {
  return (await fetchProjectsCached()).data;
}

export async function getProjectBySlug(slug: string): Promise<ProjectRecord | null> {
  const list = await getProjects();
  return list.find((p) => p.id === slug) ?? null;
}

export async function getBlogPosts(): Promise<BlogPostRecord[]> {
  return (await fetchPublishedBlogsCached()).data;
}

export async function getBlogBySlug(slug: string): Promise<BlogPostRecord | null> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getSkillCategories(): Promise<SkillCategoryRecord[]> {
  return (await fetchSkillsCached()).data;
}

export async function getEngineeringNotes(): Promise<EngineeringNoteRecord[]> {
  return (await fetchNotesCached()).data;
}

export async function getPortfolioSnapshot(): Promise<PortfolioSnapshot> {
  const [profileRes, expRes, eduRes, projRes, skillsRes, notesRes] =
    await Promise.all([
      fetchSiteProfileCached(),
      fetchExperiencesCached(),
      fetchEducationCached(),
      fetchProjectsCached(),
      fetchSkillsCached(),
      fetchNotesCached(),
    ]);

  const anyDb =
    profileRes.fromDb ||
    expRes.fromDb ||
    eduRes.fromDb ||
    projRes.fromDb ||
    skillsRes.fromDb ||
    notesRes.fromDb;

  return {
    profile: profileRes.data,
    experiences: expRes.data,
    education: eduRes.data,
    projects: projRes.data,
    skillCategories: skillsRes.data,
    notes: notesRes.data,
    source: anyDb ? "supabase" : "static-fallback",
  };
}

/** Direct uncached admin read for all blog posts including drafts. */
export async function getAdminAllBlogs(): Promise<{
  posts: BlogPostRecord[];
  fromDb: boolean;
}> {
  const res = await queryWithFallback(
    "admin_blogs",
    async (pool) => {
      const { rows } = await pool.query(
        "SELECT * FROM blog_posts ORDER BY sort_order ASC, created_at DESC"
      );
      if (rows.length === 0) throw new Error("blog_posts empty");
      return rows.map((r) => ({
        slug: r.slug,
        title: r.title,
        excerpt: r.excerpt,
        category: r.category,
        readTime: r.read_time,
        publishedAt: r.published_at,
        author: r.author || "Mihir Patel",
        tags: parseJsonField<string[]>(r.tags, []),
        content: r.content,
        status: r.status === "draft" ? ("draft" as const) : ("published" as const),
        seoTitle: r.seo_title || undefined,
        seoDescription: r.seo_description || undefined,
        coverImageUrl: r.cover_image_url || undefined,
        youtubeUrl: r.youtube_url || undefined,
        sortOrder: Number(r.sort_order ?? 0),
        updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : undefined,
      }));
    },
    () => DEFAULT_BLOG_POSTS
  );
  return { posts: res.data, fromDb: res.fromDb };
}

/** Direct uncached admin read for all projects including unpublished ones. */
export async function getAdminAllProjects(): Promise<{
  projects: ProjectRecord[];
  fromDb: boolean;
}> {
  const res = await queryWithFallback(
    "admin_projects",
    async (pool) => {
      const { rows } = await pool.query(
        "SELECT * FROM projects ORDER BY sort_order ASC, id ASC"
      );
      if (rows.length === 0) throw new Error("projects empty");
      return rows.map((r) => ({
        id: r.id,
        title: r.title,
        subtitle: r.subtitle,
        tagline: r.tagline,
        category: r.category,
        stack: parseJsonField<string[]>(r.stack, []),
        description: r.description,
        highlights: parseJsonField<string[]>(r.highlights, []),
        github: r.github || undefined,
        live: r.live || undefined,
        featured: Boolean(r.featured),
        preview: {
          imageSrc: r.image_src || "/previews/systems.png",
          hoverSrc: r.hover_src || "/previews/hover-systems.png",
          caption: r.preview_caption || r.title,
          badge: r.preview_badge || r.category,
        },
        caseStudy: parseJsonField(r.case_study, undefined),
        sortOrder: Number(r.sort_order ?? 0),
        published: Boolean(r.published),
      }));
    },
    () => DEFAULT_PROJECTS
  );
  return { projects: res.data, fromDb: res.fromDb };
}

export async function getUploadedAssets(
  kind?: "resume" | "image"
): Promise<UploadedAssetMeta[]> {
  const res = await queryWithFallback(
    "uploaded_assets",
    async (pool) => {
      const sql = kind
        ? "SELECT id, filename, mime_type, size_bytes, kind, created_at FROM uploaded_assets WHERE kind = $1 ORDER BY created_at DESC"
        : "SELECT id, filename, mime_type, size_bytes, kind, created_at FROM uploaded_assets ORDER BY created_at DESC";
      const { rows } = await pool.query(sql, kind ? [kind] : []);
      return rows.map((r) => ({
        id: r.id,
        filename: r.filename,
        mimeType: r.mime_type,
        sizeBytes: Number(r.size_bytes),
        kind: r.kind,
        createdAt: new Date(r.created_at).toISOString(),
        url: `/api/assets/${encodeURIComponent(r.id)}/${encodeURIComponent(r.filename)}`,
      }));
    },
    () => []
  );
  return res.data;
}
