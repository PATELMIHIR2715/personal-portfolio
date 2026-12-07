import React from "react";
import { getSkillCategories } from "@/lib/cms/repository";
import SkillsEditorClient from "@/components/admin/SkillsEditorClient";

export const dynamic = "force-dynamic";

export default async function AdminSkillsPage() {
  const categories = await getSkillCategories();
  return <SkillsEditorClient initialCategories={categories} />;
}
