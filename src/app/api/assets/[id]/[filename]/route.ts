import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/db/pool";

export const dynamic = "force-dynamic";

interface Params {
  params: Promise<{ id: string; filename: string }>;
}

/**
 * Serves uploaded binary assets (PDF resumes, cover images) directly from Supabase PostgreSQL,
 * falling back to /MihirPatel_Resume.pdf when requesting a PDF and the database is unavailable.
 */
export async function GET(request: Request, { params }: Params) {
  const { id, filename } = await params;
  const pool = getPgPool();

  if (pool) {
    try {
      const { rows } = await pool.query(
        "SELECT filename, mime_type, data FROM uploaded_assets WHERE id = $1 LIMIT 1",
        [id]
      );
      if (rows.length > 0) {
        const asset = rows[0];
        const buf = Buffer.isBuffer(asset.data)
          ? asset.data
          : Buffer.from(asset.data);
        const safeName = (asset.filename || filename).replace(/["\r\n]/g, "");

        return new NextResponse(new Uint8Array(buf), {
          status: 200,
          headers: {
            "Content-Type": asset.mime_type || "application/octet-stream",
            "Content-Length": String(buf.byteLength),
            "Content-Disposition": `inline; filename="${safeName}"`,
            "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
          },
        });
      }
    } catch (err) {
      console.warn("[api/assets] DB asset lookup failed:", err);
    }
  }

  if (filename.toLowerCase().endsWith(".pdf")) {
    return NextResponse.redirect(new URL("/MihirPatel_Resume.pdf", request.url), 307);
  }

  return NextResponse.json({ error: "Asset not found" }, { status: 404 });
}
