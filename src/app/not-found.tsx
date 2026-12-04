import React from "react";
import type { Metadata } from "next";
import EditorialStatusView from "@/components/EditorialStatusView";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The requested route could not be found on Mihir Patel's portfolio.",
};

export default function NotFound() {
  return (
    <EditorialStatusView
      code="404"
      badge="PAGE NOT FOUND"
      headline="This page drifted off the map."
      description="The route you requested doesn’t exist or may have moved during the v2 redesign. Jump back home or explore the shipped case studies below."
      primaryLabel="Back to home"
      primaryHref="/"
      secondaryLabel="View Selected Work"
      secondaryHref="/#work"
    />
  );
}
