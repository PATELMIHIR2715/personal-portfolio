import React from "react";
import { getSiteProfile, getUploadedAssets } from "@/lib/cms/repository";
import ResumeProfileClient from "@/components/admin/ResumeProfileClient";

export const dynamic = "force-dynamic";

export default async function AdminResumePage() {
  const [profile, assets] = await Promise.all([
    getSiteProfile(),
    getUploadedAssets("resume"),
  ]);

  return <ResumeProfileClient initialProfile={profile} initialAssets={assets} />;
}
