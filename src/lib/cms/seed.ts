import fs from "node:fs";
import path from "node:path";
import type { Pool } from "pg";
import { getPgPool } from "@/lib/db/pool";
import { getAllowedAdminEmail, hashPassword } from "@/lib/auth/adminSession";
import {
  DEFAULT_BLOG_POSTS,
  DEFAULT_EDUCATION,
  DEFAULT_ENGINEERING_NOTES,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILL_CATEGORIES,
} from "./defaults";

/** Ensures all required PostgreSQL tables exist cleanly. */
export async function ensureSchema(pool: Pool): Promise<void> {
  const check = await pool.query(
    "SELECT to_regclass('public.blog_posts') AS b, to_regclass('public.admin_users') AS a"
  );
  if (check.rows[0]?.b && check.rows[0]?.a) return;

  const schemaPath = path.join(process.cwd(), "supabase", "schema.sql");
  const sql = fs.readFileSync(schemaPath, "utf8");
  await pool.query(sql);
}

/** Ensures the owner admin user exists in admin_users (preserving any existing password). */
export async function ensureAdminUser(
  pool: Pool,
  initialPassword?: string
): Promise<boolean> {
  const email = getAllowedAdminEmail();
  const existing = await pool.query(
    "SELECT email FROM admin_users WHERE email = $1 LIMIT 1",
    [email]
  );
  if (existing.rows.length > 0) return false;

  const password =
    initialPassword?.trim() ||
    process.env.ADMIN_INITIAL_PASSWORD?.trim() ||
    "MihirAdmin@2026";
  const passwordHash = hashPassword(password);
  await pool.query(
    "INSERT INTO admin_users (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING",
    [email, passwordHash]
  );
  return true;
}

export interface SeedReport {
  profile: number;
  experiences: number;
  education: number;
  projects: number;
  blogPosts: number;
  skillCategories: number;
  engineeringNotes: number;
  adminCreated: boolean;
}

/**
 * Seeds Supabase PostgreSQL cleanly from static TS data.
 * When overwrite=false, skips rows that already exist so edits are preserved.
 */
export async function seedDatabaseFromStatic(
  options: { overwrite?: boolean; initialPassword?: string } = {}
): Promise<SeedReport> {
  const pool = getPgPool();
  if (!pool) {
    throw new Error("DATABASE_URL is not configured");
  }

  await ensureSchema(pool);
  const adminCreated = await ensureAdminUser(pool, options.initialPassword);
  const overwrite = Boolean(options.overwrite);

  const report: SeedReport = {
    profile: 0,
    experiences: 0,
    education: 0,
    projects: 0,
    blogPosts: 0,
    skillCategories: 0,
    engineeringNotes: 0,
    adminCreated,
  };

  // 1. Site Profile
  const profileSql = overwrite
    ? `INSERT INTO site_profile (id, name, title, short_bio, long_about, location, email, phone, resume_path, resume_filename, photo_path, github, linkedin, leetcode, codechef, years_exp, dsa_solved, codechef_rating, updated_at)
       VALUES (1,$1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,now())
       ON CONFLICT (id) DO UPDATE SET
         name=EXCLUDED.name, title=EXCLUDED.title, short_bio=EXCLUDED.short_bio, long_about=EXCLUDED.long_about,
         location=EXCLUDED.location, email=EXCLUDED.email, phone=EXCLUDED.phone, resume_path=EXCLUDED.resume_path,
         resume_filename=EXCLUDED.resume_filename, photo_path=EXCLUDED.photo_path, github=EXCLUDED.github,
         linkedin=EXCLUDED.linkedin, leetcode=EXCLUDED.leetcode, codechef=EXCLUDED.codechef,
         years_exp=EXCLUDED.years_exp, dsa_solved=EXCLUDED.dsa_solved, codechef_rating=EXCLUDED.codechef_rating,
         updated_at=now()`
    : `INSERT INTO site_profile (id, name, title, short_bio, long_about, location, email, phone, resume_path, resume_filename, photo_path, github, linkedin, leetcode, codechef, years_exp, dsa_solved, codechef_rating)
       VALUES (1,$1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
       ON CONFLICT (id) DO NOTHING`;

  const profRes = await pool.query(profileSql, [
    DEFAULT_PROFILE.name,
    DEFAULT_PROFILE.title,
    DEFAULT_PROFILE.shortBio,
    DEFAULT_PROFILE.longAbout,
    DEFAULT_PROFILE.location,
    DEFAULT_PROFILE.email,
    DEFAULT_PROFILE.phone,
    DEFAULT_PROFILE.resumePath,
    DEFAULT_PROFILE.resumeFilename,
    DEFAULT_PROFILE.photoPath,
    DEFAULT_PROFILE.github,
    DEFAULT_PROFILE.linkedin,
    DEFAULT_PROFILE.leetcode,
    DEFAULT_PROFILE.codechef,
    DEFAULT_PROFILE.yearsExp,
    DEFAULT_PROFILE.dsaSolved,
    DEFAULT_PROFILE.codechefRating,
  ]);
  report.profile = profRes.rowCount ?? 0;

  // 2. Experiences
  for (let i = 0; i < DEFAULT_EXPERIENCES.length; i++) {
    const exp = DEFAULT_EXPERIENCES[i];
    const sql = overwrite
      ? `INSERT INTO experiences (id, role, company, location, period, description, skills, sort_order, is_visible, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb,$8,true,now())
         ON CONFLICT (id) DO UPDATE SET
           role=EXCLUDED.role, company=EXCLUDED.company, location=EXCLUDED.location, period=EXCLUDED.period,
           description=EXCLUDED.description, skills=EXCLUDED.skills, sort_order=EXCLUDED.sort_order, is_visible=true, updated_at=now()`
      : `INSERT INTO experiences (id, role, company, location, period, description, skills, sort_order, is_visible)
         VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb,$8,true)
         ON CONFLICT (id) DO NOTHING`;
    const r = await pool.query(sql, [
      exp.id,
      exp.role,
      exp.company,
      exp.location,
      exp.period,
      JSON.stringify(exp.description),
      JSON.stringify(exp.skills),
      i,
    ]);
    report.experiences += r.rowCount ?? 0;
  }

  // 3. Education
  for (let i = 0; i < DEFAULT_EDUCATION.length; i++) {
    const edu = DEFAULT_EDUCATION[i];
    const eduId = edu.degree.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const sql = overwrite
      ? `INSERT INTO education (id, degree, institution, university, period, grade, rank, details, sort_order, is_visible, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,true,now())
         ON CONFLICT (id) DO UPDATE SET
           degree=EXCLUDED.degree, institution=EXCLUDED.institution, university=EXCLUDED.university,
           period=EXCLUDED.period, grade=EXCLUDED.grade, rank=EXCLUDED.rank, details=EXCLUDED.details,
           sort_order=EXCLUDED.sort_order, is_visible=true, updated_at=now()`
      : `INSERT INTO education (id, degree, institution, university, period, grade, rank, details, sort_order, is_visible)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,true)
         ON CONFLICT (id) DO NOTHING`;
    const r = await pool.query(sql, [
      eduId,
      edu.degree,
      edu.institution,
      edu.university,
      edu.period,
      edu.grade,
      edu.rank ?? null,
      JSON.stringify(edu.details ?? []),
      i,
    ]);
    report.education += r.rowCount ?? 0;
  }

  // 4. Projects
  for (const proj of DEFAULT_PROJECTS) {
    const sql = overwrite
      ? `INSERT INTO projects (id, title, subtitle, tagline, category, stack, description, highlights, github, live, featured, image_src, hover_src, preview_caption, preview_badge, case_study, sort_order, published, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8::jsonb,$9,$10,$11,$12,$13,$14,$15,$16::jsonb,$17,$18,now())
         ON CONFLICT (id) DO UPDATE SET
           title=EXCLUDED.title, subtitle=EXCLUDED.subtitle, tagline=EXCLUDED.tagline, category=EXCLUDED.category,
           stack=EXCLUDED.stack, description=EXCLUDED.description, highlights=EXCLUDED.highlights,
           github=EXCLUDED.github, live=EXCLUDED.live, featured=EXCLUDED.featured,
           image_src=EXCLUDED.image_src, hover_src=EXCLUDED.hover_src, preview_caption=EXCLUDED.preview_caption,
           preview_badge=EXCLUDED.preview_badge, case_study=EXCLUDED.case_study,
           sort_order=EXCLUDED.sort_order, published=EXCLUDED.published, updated_at=now()`
      : `INSERT INTO projects (id, title, subtitle, tagline, category, stack, description, highlights, github, live, featured, image_src, hover_src, preview_caption, preview_badge, case_study, sort_order, published)
         VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8::jsonb,$9,$10,$11,$12,$13,$14,$15,$16::jsonb,$17,$18)
         ON CONFLICT (id) DO NOTHING`;
    const r = await pool.query(sql, [
      proj.id,
      proj.title,
      proj.subtitle,
      proj.tagline,
      proj.category,
      JSON.stringify(proj.stack),
      proj.description,
      JSON.stringify(proj.highlights),
      proj.github ?? null,
      proj.live ?? null,
      proj.featured,
      proj.preview.imageSrc,
      proj.preview.hoverSrc,
      proj.preview.caption,
      proj.preview.badge,
      proj.caseStudy ? JSON.stringify(proj.caseStudy) : null,
      proj.sortOrder,
      proj.published,
    ]);
    report.projects += r.rowCount ?? 0;
  }

  // 5. Blog Posts
  for (const post of DEFAULT_BLOG_POSTS) {
    const sql = overwrite
      ? `INSERT INTO blog_posts (slug, title, excerpt, category, read_time, published_at, author, tags, content, status, sort_order, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11,now())
         ON CONFLICT (slug) DO UPDATE SET
           title=EXCLUDED.title, excerpt=EXCLUDED.excerpt, category=EXCLUDED.category, read_time=EXCLUDED.read_time,
           published_at=EXCLUDED.published_at, author=EXCLUDED.author, tags=EXCLUDED.tags, content=EXCLUDED.content,
           status=EXCLUDED.status, sort_order=EXCLUDED.sort_order, updated_at=now()`
      : `INSERT INTO blog_posts (slug, title, excerpt, category, read_time, published_at, author, tags, content, status, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11)
         ON CONFLICT (slug) DO NOTHING`;
    const r = await pool.query(sql, [
      post.slug,
      post.title,
      post.excerpt,
      post.category,
      post.readTime,
      post.publishedAt,
      post.author,
      JSON.stringify(post.tags),
      post.content,
      post.status,
      post.sortOrder,
    ]);
    report.blogPosts += r.rowCount ?? 0;
  }

  // 6. Skill Categories
  for (const cat of DEFAULT_SKILL_CATEGORIES) {
    const sql = overwrite
      ? `INSERT INTO skill_categories (id, category, theme, skills, sort_order, updated_at)
         VALUES ($1,$2,$3::jsonb,$4::jsonb,$5,now())
         ON CONFLICT (id) DO UPDATE SET
           category=EXCLUDED.category, theme=EXCLUDED.theme, skills=EXCLUDED.skills, sort_order=EXCLUDED.sort_order, updated_at=now()`
      : `INSERT INTO skill_categories (id, category, theme, skills, sort_order)
         VALUES ($1,$2,$3::jsonb,$4::jsonb,$5)
         ON CONFLICT (id) DO NOTHING`;
    const r = await pool.query(sql, [
      cat.id,
      cat.category,
      JSON.stringify(cat.theme),
      JSON.stringify(cat.skills),
      cat.sortOrder,
    ]);
    report.skillCategories += r.rowCount ?? 0;
  }

  // 7. Engineering Notes
  for (const note of DEFAULT_ENGINEERING_NOTES) {
    const sql = overwrite
      ? `INSERT INTO engineering_notes (id, tag, summary, title, meta, href, bg_class, rotate_deg, offset_y_class, sort_order, is_visible, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,now())
         ON CONFLICT (id) DO UPDATE SET
           tag=EXCLUDED.tag, summary=EXCLUDED.summary, title=EXCLUDED.title, meta=EXCLUDED.meta, href=EXCLUDED.href,
           bg_class=EXCLUDED.bg_class, rotate_deg=EXCLUDED.rotate_deg, offset_y_class=EXCLUDED.offset_y_class,
           sort_order=EXCLUDED.sort_order, is_visible=EXCLUDED.is_visible, updated_at=now()`
      : `INSERT INTO engineering_notes (id, tag, summary, title, meta, href, bg_class, rotate_deg, offset_y_class, sort_order, is_visible)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
         ON CONFLICT (id) DO NOTHING`;
    const r = await pool.query(sql, [
      note.id,
      note.tag,
      note.summary,
      note.title,
      note.meta,
      note.href,
      note.bgClass,
      note.rotateDeg,
      note.offsetYClass,
      note.sortOrder,
      note.isVisible,
    ]);
    report.engineeringNotes += r.rowCount ?? 0;
  }

  return report;
}
