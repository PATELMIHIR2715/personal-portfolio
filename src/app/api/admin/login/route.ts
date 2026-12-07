import { NextResponse } from "next/server";
import { dbQuery, getPgPool } from "@/lib/db/pool";
import {
  getAdminSession,
  getAllowedAdminEmail,
  setAdminSessionCookie,
  verifyPassword,
} from "@/lib/auth/adminSession";
import { ensureAdminUser, ensureSchema } from "@/lib/cms/seed";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
  return NextResponse.json({ authenticated: true, email: session.email });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";

    if (email !== getAllowedAdminEmail()) {
      return NextResponse.json(
        { error: "Access denied for this email address." },
        { status: 403 }
      );
    }

    const pool = getPgPool();
    if (!pool) {
      return NextResponse.json(
        { error: "Database is not configured (missing DATABASE_URL)." },
        { status: 503 }
      );
    }

    const tableCheck = await dbQuery(
      pool,
      "SELECT to_regclass('public.admin_users') AS tbl"
    );
    if (!tableCheck.rows[0]?.tbl) {
      await ensureSchema(pool);
    }
    await ensureAdminUser(pool);

    const { rows } = await dbQuery<{ email: string; password_hash: string }>(
      pool,
      "SELECT email, password_hash FROM admin_users WHERE email = $1 LIMIT 1",
      [email]
    );
    const user = rows[0];
    if (!user || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await setAdminSessionCookie(email);
    return NextResponse.json({ ok: true, email });
  } catch (err) {
    console.error("[api/admin/login] error:", err);
    return NextResponse.json(
      { error: "Unable to sign in right now. Check database connection." },
      { status: 500 }
    );
  }
}
