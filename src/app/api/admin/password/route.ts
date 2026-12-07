import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth/apiGuard";
import { hashPassword, verifyPassword } from "@/lib/auth/adminSession";
import { getPgPool } from "@/lib/db/pool";

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const pool = getPgPool();
  if (!pool) {
    return NextResponse.json(
      { error: "Database unavailable." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as {
      currentPassword?: string;
      newPassword?: string;
    };
    const current = body.currentPassword || "";
    const next = (body.newPassword || "").trim();

    if (next.length < 8) {
      return NextResponse.json(
        { error: "New password must be at least 8 characters." },
        { status: 400 }
      );
    }

    const { rows } = await pool.query(
      "SELECT password_hash FROM admin_users WHERE email = $1 LIMIT 1",
      [auth.session.email]
    );
    if (rows.length === 0 || !verifyPassword(current, rows[0].password_hash)) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 400 }
      );
    }

    await pool.query(
      "UPDATE admin_users SET password_hash = $1, updated_at = now() WHERE email = $2",
      [hashPassword(next), auth.session.email]
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/admin/password] error:", err);
    return NextResponse.json(
      { error: "Failed to update password." },
      { status: 500 }
    );
  }
}
