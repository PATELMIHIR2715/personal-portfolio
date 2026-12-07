import React from "react";
import BlogEditorClient from "@/components/admin/BlogEditorClient";

export const dynamic = "force-dynamic";

export default function NewBlogPage() {
  return <BlogEditorClient isNew={true} />;
}
