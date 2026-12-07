import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/adminSession";
import { checkDbHealth } from "@/lib/db/pool";
import AdminShell from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const health = await checkDbHealth();

  return (
    <AdminShell email={session.email} health={health}>
      {children}
    </AdminShell>
  );
}
