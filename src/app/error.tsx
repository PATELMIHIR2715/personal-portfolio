"use client";

import React, { useEffect } from "react";
import EditorialStatusView from "@/components/EditorialStatusView";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error boundary caught:", error);
  }, [error]);

  return (
    <EditorialStatusView
      code="500"
      badge="UNEXPECTED ERROR"
      headline="Something threw an unexpected exception."
      description="A runtime error interrupted rendering this view. You can retry the route immediately or head back to the main portfolio."
      primaryLabel="Back to home"
      primaryHref="/"
      onRetry={reset}
      digest={error?.digest}
    />
  );
}
