import React from "react";
import { getAdminAllProjects } from "@/lib/cms/repository";
import ProjectsEditorClient from "@/components/admin/ProjectsEditorClient";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const { projects } = await getAdminAllProjects();
  return <ProjectsEditorClient initialProjects={projects} />;
}
