import { NextResponse } from "next/server";
import type { Education, Experience } from "@/data/portfolioData";
import { requireAdminApi } from "@/lib/auth/apiGuard";
import { getPgPool } from "@/lib/db/pool";
import { CMS_TAGS, revalidateCms } from "@/lib/cms/repository";
import { slugifyTitle } from "@/lib/cms/seo";
import type { EngineeringNoteRecord, SkillCategoryRecord } from "@/lib/cms/types";

type SectionPayload =
  | { section: "experiences"; items: Experience[] }
  | { section: "education"; items: Education[] }
  | { section: "skills"; items: SkillCategoryRecord[] }
  | { section: "notes"; items: EngineeringNoteRecord[] };

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  try {
    const body = (await request.json()) as SectionPayload;
    if (!body?.section || !Array.isArray(body.items)) {
      return NextResponse.json({ error: "Invalid section payload." }, { status: 400 });
    }

    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      if (body.section === "experiences") {
        await client.query("DELETE FROM experiences");
        for (let i = 0; i < body.items.length; i++) {
          const item = body.items[i];
          const id = item.id?.trim() || slugifyTitle(`${item.company}-${item.role}`) || `exp-${i}`;
          await client.query(
            `INSERT INTO experiences (id, role, company, location, period, description, skills, sort_order, is_visible, updated_at)
             VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb,$8,true,now())`,
            [
              id,
              item.role.trim(),
              item.company.trim(),
              item.location.trim(),
              item.period.trim(),
              JSON.stringify(item.description ?? []),
              JSON.stringify(item.skills ?? []),
              i,
            ]
          );
        }
        revalidateCms([CMS_TAGS.experiences]);
      } else if (body.section === "education") {
        await client.query("DELETE FROM education");
        for (let i = 0; i < body.items.length; i++) {
          const item = body.items[i];
          const id = slugifyTitle(item.degree) || `edu-${i}`;
          await client.query(
            `INSERT INTO education (id, degree, institution, university, period, grade, rank, details, sort_order, is_visible, updated_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,true,now())`,
            [
              id,
              item.degree.trim(),
              item.institution.trim(),
              item.university.trim(),
              item.period.trim(),
              item.grade.trim(),
              item.rank?.trim() || null,
              JSON.stringify(item.details ?? []),
              i,
            ]
          );
        }
        revalidateCms([CMS_TAGS.education]);
      } else if (body.section === "skills") {
        await client.query("DELETE FROM skill_categories");
        for (let i = 0; i < body.items.length; i++) {
          const cat = body.items[i];
          const id = cat.id?.trim() || slugifyTitle(cat.category) || `cat-${i}`;
          await client.query(
            `INSERT INTO skill_categories (id, category, theme, skills, sort_order, updated_at)
             VALUES ($1,$2,$3::jsonb,$4::jsonb,$5,now())`,
            [
              id,
              cat.category.trim(),
              JSON.stringify(cat.theme ?? {}),
              JSON.stringify(cat.skills ?? []),
              i,
            ]
          );
        }
        revalidateCms([CMS_TAGS.skills]);
      } else if (body.section === "notes") {
        await client.query("DELETE FROM engineering_notes");
        for (let i = 0; i < body.items.length; i++) {
          const note = body.items[i];
          const id = note.id?.trim() || slugifyTitle(note.title) || `note-${i}`;
          await client.query(
            `INSERT INTO engineering_notes (id, tag, summary, title, meta, href, bg_class, rotate_deg, offset_y_class, sort_order, is_visible, updated_at)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,now())`,
            [
              id,
              note.tag.trim(),
              note.summary.trim(),
              note.title.trim(),
              note.meta.trim(),
              note.href.trim(),
              note.bgClass || "bg-[#F6E37A]",
              Number(note.rotateDeg ?? 0),
              note.offsetYClass || "",
              i,
              note.isVisible !== false,
            ]
          );
        }
        revalidateCms([CMS_TAGS.notes]);
      } else {
        return NextResponse.json({ error: "Unknown section" }, { status: 400 });
      }

      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/admin/sections PUT] error:", err);
    return NextResponse.json({ error: "Failed to save section." }, { status: 500 });
  }
}
