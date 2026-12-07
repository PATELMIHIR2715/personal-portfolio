import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth/apiGuard";
import { getPgPool } from "@/lib/db/pool";
import { CMS_TAGS, getSiteProfile, revalidateCms } from "@/lib/cms/repository";
import { seedDatabaseFromStatic } from "@/lib/cms/seed";
import type { ProfileRecord } from "@/lib/cms/types";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const profile = await getSiteProfile();
  return NextResponse.json({ profile });
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  try {
    const body = (await request.json()) as Partial<ProfileRecord>;
    const { rows } = await pool.query("SELECT id FROM site_profile WHERE id = 1");
    if (rows.length === 0) {
      await seedDatabaseFromStatic({ overwrite: false });
    }

    await pool.query(
      `UPDATE site_profile SET
         name = COALESCE($1, name),
         title = COALESCE($2, title),
         short_bio = COALESCE($3, short_bio),
         long_about = COALESCE($4, long_about),
         location = COALESCE($5, location),
         email = COALESCE($6, email),
         phone = COALESCE($7, phone),
         resume_path = COALESCE($8, resume_path),
         resume_filename = COALESCE($9, resume_filename),
         photo_path = COALESCE($10, photo_path),
         github = COALESCE($11, github),
         linkedin = COALESCE($12, linkedin),
         leetcode = COALESCE($13, leetcode),
         codechef = COALESCE($14, codechef),
         years_exp = COALESCE($15, years_exp),
         dsa_solved = COALESCE($16, dsa_solved),
         codechef_rating = COALESCE($17, codechef_rating),
         updated_at = now()
       WHERE id = 1`,
      [
        body.name ?? null,
        body.title ?? null,
        body.shortBio ?? null,
        body.longAbout ?? null,
        body.location ?? null,
        body.email ?? null,
        body.phone ?? null,
        body.resumePath ?? null,
        body.resumeFilename ?? null,
        body.photoPath ?? null,
        body.github ?? null,
        body.linkedin ?? null,
        body.leetcode ?? null,
        body.codechef ?? null,
        body.yearsExp ?? null,
        body.dsaSolved ?? null,
        body.codechefRating ?? null,
      ]
    );

    revalidateCms([CMS_TAGS.profile]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/admin/profile PUT] error:", err);
    return NextResponse.json({ error: "Failed to save profile." }, { status: 500 });
  }
}
