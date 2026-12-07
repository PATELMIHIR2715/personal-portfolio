import React from "react";
import { getAdminAllBlogs } from "@/lib/cms/repository";
import AdminBlogsClient from "@/components/admin/AdminBlogsClient";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  const { posts, fromDb } = await getAdminAllBlogs();
  return <AdminBlogsClient initialPosts={posts} fromDb={fromDb} />;
}
