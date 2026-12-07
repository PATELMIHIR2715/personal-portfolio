import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth/apiGuard";
import { getPgPool } from "@/lib/db/pool";
import { CMS_TAGS, getUploadedAssets, revalidateCms } from "@/lib/cms/repository";
import { seedDatabaseFromStatic } from "@/lib/cms/seed";

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB
const ALLOWED_MIME = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
]);

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const kind = searchParams.get("kind");
  const filter =
    kind === "resume" || kind === "image" ? kind : undefined;
  const assets = await getUploadedAssets(filter);
  return NextResponse.json({ assets });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    const kind = form.get("kind") === "image" ? "image" : "resume";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing file upload." }, { status: 400 });
    }
    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File must be between 1 byte and 8 MB." },
        { status: 400 }
      );
    }
    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json(
        { error: `Unsupported file type (${file.type}). Upload PDF, PNG, JPG, or WEBP.` },
        { status: 400 }
      );
    }
    if (kind === "resume" && file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Resume uploads must be PDF files." },
        { status: 400 }
      );
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]+/g, "_");
    const id = `${kind}-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    await pool.query(
      `INSERT INTO uploaded_assets (id, filename, mime_type, size_bytes, kind, data)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [id, safeName, file.type, bytes.byteLength, kind, bytes]
    );

    const url = `/api/assets/${encodeURIComponent(id)}/${encodeURIComponent(safeName)}`;

    if (kind === "resume") {
      const { rows } = await pool.query("SELECT id FROM site_profile WHERE id = 1");
      if (rows.length === 0) {
        await seedDatabaseFromStatic({ overwrite: false });
      }
      await pool.query(
        "UPDATE site_profile SET resume_path = $1, resume_filename = $2, updated_at = now() WHERE id = 1",
        [url, safeName]
      );
      revalidateCms([CMS_TAGS.profile]);
    }

    return NextResponse.json(
      {
        ok: true,
        asset: {
          id,
          filename: safeName,
          mimeType: file.type,
          sizeBytes: bytes.byteLength,
          kind,
          url,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/admin/upload POST] error:", err);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Asset id is required." }, { status: 400 });
  }

  await pool.query("DELETE FROM uploaded_assets WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
