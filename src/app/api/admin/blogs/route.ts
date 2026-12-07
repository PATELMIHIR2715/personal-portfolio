import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth/apiGuard";
import { getPgPool } from "@/lib/db/pool";
import { CMS_TAGS, getAdminAllBlogs, revalidateCms } from "@/lib/cms/repository";
import { seedDatabaseFromStatic } from "@/lib/cms/seed";
import { estimateReadTime, slugifyTitle } from "@/lib/cms/seo";
import type { BlogPostRecord } from "@/lib/cms/types";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const result = await getAdminAllBlogs();
  return NextResponse.json(result);
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  try {
    const body = (await request.json()) as Partial<BlogPostRecord>;
    const title = (body.title || "").trim();
    const rawSlug = (body.slug || "").trim();
    const slug = slugifyTitle(rawSlug || title);
    const content = (body.content || "").trim();
    const excerpt = (body.excerpt || "").trim();

    if (!title || !slug || !content || !excerpt) {
      return NextResponse.json(
        { error: "Title, slug, excerpt, and markdown content are required." },
        { status: 400 }
      );
    }

    // Ensure blog_posts is populated first if user creates a post before manual seed
    const { rows: existingCount } = await pool.query(
      "SELECT COUNT(*)::int AS cnt FROM blog_posts"
    );
    if ((existingCount[0]?.cnt ?? 0) === 0) {
      await seedDatabaseFromStatic({ overwrite: false });
    }

    const { rows: clash } = await pool.query(
      "SELECT slug FROM blog_posts WHERE slug = $1 LIMIT 1",
      [slug]
    );
    if (clash.length > 0) {
      return NextResponse.json(
        { error: `A post with slug "${slug}" already exists.` },
        { status: 409 }
      );
    }

    const tags = Array.isArray(body.tags) ? body.tags : [];
    const readTime = (body.readTime || "").trim() || estimateReadTime(content);
    const status = body.status === "draft" ? "draft" : "published";
    const publishedAt =
      (body.publishedAt || "").trim() ||
      new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

    await pool.query(
      `INSERT INTO blog_posts
         (slug, title, excerpt, category, read_time, published_at, author, tags, content, status, seo_title, seo_description, cover_image_url, youtube_url, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11,$12,$13,$14,$15)`,
      [
        slug,
        title,
        excerpt,
        body.category || "System Design",
        readTime,
        publishedAt,
        (body.author || "").trim() || "Mihir Patel",
        JSON.stringify(tags),
        content,
        status,
        body.seoTitle?.trim() || null,
        body.seoDescription?.trim() || null,
        body.coverImageUrl?.trim() || null,
        body.youtubeUrl?.trim() || null,
        Number(body.sortOrder ?? -1),
      ]
    );

    revalidateCms([CMS_TAGS.blogs]);
    revalidatePath(`/blog/${slug}`);
    return NextResponse.json({ ok: true, slug }, { status: 201 });
  } catch (err) {
    console.error("[api/admin/blogs POST] error:", err);
    return NextResponse.json({ error: "Failed to create article." }, { status: 500 });
  }
}
