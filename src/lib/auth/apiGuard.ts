import { NextResponse } from "next/server";
import { getAdminSession, type AdminSessionPayload } from "./adminSession";

export async function requireAdminApi(): Promise<
  | { ok: true; session: AdminSessionPayload }
  | { ok: false; response: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unauthorized — please sign in at /admin/login" },
        { status: 401 }
      ),
    };
  }
  return { ok: true, session };
}
