import React from "react";
import { notFound } from "next/navigation";
import { getAdminAllBlogs } from "@/lib/cms/repository";
import BlogEditorClient from "@/components/admin/BlogEditorClient";

export const dynamic = "force-dynamic";

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { posts } = await getAdminAllBlogs();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogEditorClient initialPost={post} isNew={false} />;
}
