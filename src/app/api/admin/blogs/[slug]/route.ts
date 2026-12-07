import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth/apiGuard";
import { dbQuery, getPgPool } from "@/lib/db/pool";
import { CMS_TAGS, getAdminAllBlogs, revalidateCms } from "@/lib/cms/repository";
import { seedDatabaseFromStatic } from "@/lib/cms/seed";
import { estimateReadTime, slugifyTitle } from "@/lib/cms/seo";
import type { BlogPostRecord } from "@/lib/cms/types";

interface Params {
  params: Promise<{ slug: string }>;
}

export async function GET(_req: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { slug } = await params;
  const { posts } = await getAdminAllBlogs();
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return NextResponse.json({ error: "Article not found" }, { status: 404 });
  }
  return NextResponse.json({ post });
}

export async function PUT(request: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  try {
    const { slug: oldSlug } = await params;
    const body = (await request.json()) as Partial<BlogPostRecord>;
    const title = (body.title || "").trim();
    const newSlug = slugifyTitle((body.slug || "").trim() || oldSlug);
    const content = (body.content || "").trim();
    const excerpt = (body.excerpt || "").trim();

    if (!title || !newSlug || !content || !excerpt) {
      return NextResponse.json(
        { error: "Title, slug, excerpt, and markdown content are required." },
        { status: 400 }
      );
    }

    const { rows: existingCount } = await pool.query(
      "SELECT COUNT(*)::int AS cnt FROM blog_posts"
    );
    if ((existingCount[0]?.cnt ?? 0) === 0) {
      await seedDatabaseFromStatic({ overwrite: false });
    }

    const tags = Array.isArray(body.tags) ? body.tags : [];
    const readTime = (body.readTime || "").trim() || estimateReadTime(content);
    const status = body.status === "draft" ? "draft" : "published";

    if (newSlug !== oldSlug) {
      const { rows: clash } = await pool.query(
        "SELECT slug FROM blog_posts WHERE slug = $1 LIMIT 1",
        [newSlug]
      );
      if (clash.length > 0) {
        return NextResponse.json(
          { error: `Cannot rename: slug "${newSlug}" already exists.` },
          { status: 409 }
        );
      }
      await pool.query("DELETE FROM blog_posts WHERE slug = $1", [oldSlug]);
    }

    await pool.query(
      `INSERT INTO blog_posts
         (slug, title, excerpt, category, read_time, published_at, author, tags, content, status, seo_title, seo_description, cover_image_url, youtube_url, sort_order, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11,$12,$13,$14,$15,now())
       ON CONFLICT (slug) DO UPDATE SET
         title=EXCLUDED.title, excerpt=EXCLUDED.excerpt, category=EXCLUDED.category, read_time=EXCLUDED.read_time,
         published_at=EXCLUDED.published_at, author=EXCLUDED.author, tags=EXCLUDED.tags, content=EXCLUDED.content,
         status=EXCLUDED.status, seo_title=EXCLUDED.seo_title, seo_description=EXCLUDED.seo_description,
         cover_image_url=EXCLUDED.cover_image_url, youtube_url=EXCLUDED.youtube_url,
         sort_order=EXCLUDED.sort_order, updated_at=now()`,
      [
        newSlug,
        title,
        excerpt,
        body.category || "System Design",
        readTime,
        (body.publishedAt || "").trim() || "2026",
        (body.author || "").trim() || "Mihir Patel",
        JSON.stringify(tags),
        content,
        status,
        body.seoTitle?.trim() || null,
        body.seoDescription?.trim() || null,
        body.coverImageUrl?.trim() || null,
        body.youtubeUrl?.trim() || null,
        Number(body.sortOrder ?? 0),
      ]
    );

    revalidateCms([CMS_TAGS.blogs]);
    revalidatePath(`/blog/${oldSlug}`);
    revalidatePath(`/blog/${newSlug}`);
    return NextResponse.json({ ok: true, slug: newSlug });
  } catch (err) {
    console.error("[api/admin/blogs PUT] error:", err);
    return NextResponse.json({ error: "Failed to save article." }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  try {
    const { slug } = await params;
    const { rows: existingCount } = await dbQuery<{ cnt: number }>(
      pool,
      "SELECT COUNT(*)::int AS cnt FROM blog_posts"
    );
    if ((existingCount[0]?.cnt ?? 0) === 0) {
      await seedDatabaseFromStatic({ overwrite: false });
    }

    await dbQuery(pool, "DELETE FROM blog_posts WHERE slug = $1", [slug]);
    revalidateCms([CMS_TAGS.blogs]);
    revalidatePath(`/blog/${slug}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/admin/blogs DELETE] error:", err);
    return NextResponse.json({ error: "Failed to delete article." }, { status: 500 });
  }
}
