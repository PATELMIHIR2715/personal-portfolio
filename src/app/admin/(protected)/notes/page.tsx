import React from "react";
import { getEngineeringNotes } from "@/lib/cms/repository";
import NotesEditorClient from "@/components/admin/NotesEditorClient";

export const dynamic = "force-dynamic";

export default async function AdminNotesPage() {
  const notes = await getEngineeringNotes();
  return <NotesEditorClient initialNotes={notes} />;
}
