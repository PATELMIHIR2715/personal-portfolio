import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth/apiGuard";
import { seedDatabaseFromStatic } from "@/lib/cms/seed";
import { CMS_TAGS, revalidateCms } from "@/lib/cms/repository";

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = (await request.json().catch(() => ({}))) as {
      overwrite?: boolean;
    };
    const report = await seedDatabaseFromStatic({
      overwrite: Boolean(body.overwrite),
    });
    revalidateCms([CMS_TAGS.all]);
    return NextResponse.json({ ok: true, report });
  } catch (err) {
    console.error("[api/admin/seed] error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to seed database.",
      },
      { status: 500 }
    );
  }
}
