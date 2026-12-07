-- Portfolio CMS Schema for Supabase PostgreSQL
-- Idempotent: safe to re-run without dropping existing data.

CREATE TABLE IF NOT EXISTS admin_users (
  email TEXT PRIMARY KEY,
  password_hash TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS uploaded_assets (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('resume', 'image')),
  data BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_profile (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  short_bio TEXT NOT NULL,
  long_about TEXT NOT NULL,
  location TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  resume_path TEXT NOT NULL,
  resume_filename TEXT NOT NULL DEFAULT 'MihirPatel_Resume.pdf',
  photo_path TEXT NOT NULL,
  github TEXT NOT NULL,
  linkedin TEXT NOT NULL,
  leetcode TEXT NOT NULL,
  codechef TEXT NOT NULL,
  years_exp TEXT NOT NULL,
  dsa_solved TEXT NOT NULL,
  codechef_rating TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS experiences (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL,
  period TEXT NOT NULL,
  description JSONB NOT NULL DEFAULT '[]'::jsonb,
  skills JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS education (
  id TEXT PRIMARY KEY,
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  university TEXT NOT NULL,
  period TEXT NOT NULL,
  grade TEXT NOT NULL,
  rank TEXT,
  details JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  tagline TEXT NOT NULL,
  category TEXT NOT NULL,
  stack JSONB NOT NULL DEFAULT '[]'::jsonb,
  description TEXT NOT NULL,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  github TEXT,
  live TEXT,
  featured BOOLEAN NOT NULL DEFAULT true,
  image_src TEXT NOT NULL DEFAULT '/previews/systems.png',
  hover_src TEXT NOT NULL DEFAULT '/previews/hover-systems.png',
  preview_caption TEXT NOT NULL DEFAULT '',
  preview_badge TEXT NOT NULL DEFAULT '',
  case_study JSONB,
  sort_order INTEGER NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS blog_posts (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  category TEXT NOT NULL,
  read_time TEXT NOT NULL,
  published_at TEXT NOT NULL,
  author TEXT NOT NULL DEFAULT 'Mihir Patel',
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  content TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  seo_title TEXT,
  seo_description TEXT,
  cover_image_url TEXT,
  youtube_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skill_categories (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  theme JSONB NOT NULL DEFAULT '{}'::jsonb,
  skills JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS engineering_notes (
  id TEXT PRIMARY KEY,
  tag TEXT NOT NULL,
  summary TEXT NOT NULL,
  title TEXT NOT NULL,
  meta TEXT NOT NULL,
  href TEXT NOT NULL,
  bg_class TEXT NOT NULL DEFAULT 'bg-[#F6E37A]',
  rotate_deg INTEGER NOT NULL DEFAULT 0,
  offset_y_class TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS across all tables so sb_publishable anon key cannot read/mutate sensitive tables directly.
-- Server routes connect using DATABASE_URL directly with strict session checks.
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE uploaded_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE engineering_notes ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_blog_posts_status_sort ON blog_posts (status, sort_order, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_published_sort ON projects (published, sort_order);
CREATE INDEX IF NOT EXISTS idx_experiences_sort ON experiences (sort_order);
CREATE INDEX IF NOT EXISTS idx_education_sort ON education (sort_order);
CREATE INDEX IF NOT EXISTS idx_skills_sort ON skill_categories (sort_order);
CREATE INDEX IF NOT EXISTS idx_notes_sort ON engineering_notes (sort_order);
