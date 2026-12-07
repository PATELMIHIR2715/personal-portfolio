import React from "react";
import { getEducation, getExperiences } from "@/lib/cms/repository";
import ExperienceEditorClient from "@/components/admin/ExperienceEditorClient";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  const [experiences, education] = await Promise.all([
    getExperiences(),
    getEducation(),
  ]);

  return (
    <ExperienceEditorClient
      initialExperiences={experiences}
      initialEducation={education}
    />
  );
}
