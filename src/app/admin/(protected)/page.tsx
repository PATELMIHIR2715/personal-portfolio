import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/adminSession";
import { checkDbHealth } from "@/lib/db/pool";
import {
  getAdminAllBlogs,
  getAdminAllProjects,
  getPortfolioSnapshot,
  getUploadedAssets,
} from "@/lib/cms/repository";
import OverviewClient from "@/components/admin/OverviewClient";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  const [health, snapshot, blogState, projectState, assets] = await Promise.all([
    checkDbHealth(),
    getPortfolioSnapshot(),
    getAdminAllBlogs(),
    getAdminAllProjects(),
    getUploadedAssets(),
  ]);

  const publishedBlogs = blogState.posts.filter((p) => p.status === "published").length;
  const draftBlogs = blogState.posts.filter((p) => p.status === "draft").length;

  return (
    <OverviewClient
      health={health}
      snapshotSource={snapshot.source}
      counts={{
        publishedBlogs,
        draftBlogs,
        projects: projectState.projects.length,
        experiences: snapshot.experiences.length,
        education: snapshot.education.length,
        skills: snapshot.skillCategories.reduce((sum, c) => sum + c.skills.length, 0),
        notes: snapshot.notes.length,
        assets: assets.length,
      }}
      activeResume={{
        path: snapshot.profile.resumePath,
        filename: snapshot.profile.resumeFilename,
      }}
    />
  );
}
