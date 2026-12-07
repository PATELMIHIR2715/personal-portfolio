import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: {
    default: "Admin Studio | Mihir Patel",
    template: "%s | Admin Studio",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
