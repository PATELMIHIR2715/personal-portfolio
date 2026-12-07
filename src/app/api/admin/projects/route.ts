import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth/apiGuard";
import { getPgPool } from "@/lib/db/pool";
import { CMS_TAGS, getAdminAllProjects, revalidateCms } from "@/lib/cms/repository";
import { seedDatabaseFromStatic } from "@/lib/cms/seed";
import { slugifyTitle } from "@/lib/cms/seo";
import type { ProjectRecord } from "@/lib/cms/types";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const data = await getAdminAllProjects();
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  try {
    const body = (await request.json()) as { projects?: ProjectRecord[] };
    const list = body.projects;
    if (!Array.isArray(list)) {
      return NextResponse.json({ error: "projects array required." }, { status: 400 });
    }

    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query("DELETE FROM projects");

      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        const id = slugifyTitle(p.id || p.title) || `project-${i + 1}`;
        await client.query(
          `INSERT INTO projects
             (id, title, subtitle, tagline, category, stack, description, highlights, github, live, featured, image_src, hover_src, preview_caption, preview_badge, case_study, sort_order, published, updated_at)
           VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8::jsonb,$9,$10,$11,$12,$13,$14,$15,$16::jsonb,$17,$18,now())`,
          [
            id,
            p.title.trim(),
            p.subtitle.trim(),
            p.tagline.trim(),
            p.category || "Full Stack",
            JSON.stringify(p.stack ?? []),
            p.description.trim(),
            JSON.stringify(p.highlights ?? []),
            p.github?.trim() || null,
            p.live?.trim() || null,
            Boolean(p.featured),
            p.preview?.imageSrc?.trim() || "/previews/systems.png",
            p.preview?.hoverSrc?.trim() || "/previews/hover-systems.png",
            p.preview?.caption?.trim() || p.title.trim(),
            p.preview?.badge?.trim() || p.category,
            p.caseStudy ? JSON.stringify(p.caseStudy) : null,
            i,
            p.published !== false,
          ]
        );
      }

      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }

    revalidateCms([CMS_TAGS.projects]);
    for (const p of list) {
      if (p.id) revalidatePath(`/projects/${p.id}`);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/admin/projects PUT] error:", err);
    return NextResponse.json({ error: "Failed to save projects." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  try {
    const { rows: existing } = await pool.query(
      "SELECT COUNT(*)::int AS cnt FROM projects"
    );
    if ((existing[0]?.cnt ?? 0) === 0) {
      await seedDatabaseFromStatic({ overwrite: false });
    }

    const p = (await request.json()) as ProjectRecord;
    const id = slugifyTitle(p.id || p.title);
    if (!id || !p.title) {
      return NextResponse.json({ error: "Title and ID are required." }, { status: 400 });
    }

    await pool.query(
      `INSERT INTO projects
         (id, title, subtitle, tagline, category, stack, description, highlights, github, live, featured, image_src, hover_src, preview_caption, preview_badge, case_study, sort_order, published)
       VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8::jsonb,$9,$10,$11,$12,$13,$14,$15,$16::jsonb,$17,$18)`,
      [
        id,
        p.title.trim(),
        p.subtitle?.trim() || "",
        p.tagline?.trim() || "",
        p.category || "Full Stack",
        JSON.stringify(p.stack ?? []),
        p.description?.trim() || "",
        JSON.stringify(p.highlights ?? []),
        p.github?.trim() || null,
        p.live?.trim() || null,
        Boolean(p.featured),
        p.preview?.imageSrc || "/previews/systems.png",
        p.preview?.hoverSrc || "/previews/hover-systems.png",
        p.preview?.caption || p.title.trim(),
        p.preview?.badge || p.category,
        p.caseStudy ? JSON.stringify(p.caseStudy) : null,
        Number(p.sortOrder ?? 99),
        p.published !== false,
      ]
    );

    revalidateCms([CMS_TAGS.projects]);
    return NextResponse.json({ ok: true, id }, { status: 201 });
  } catch (err) {
    console.error("[api/admin/projects POST] error:", err);
    return NextResponse.json({ error: "Failed to add project." }, { status: 500 });
  }
}
