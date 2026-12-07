"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Save, Trash2 } from "lucide-react";
import type { EngineeringNoteRecord } from "@/lib/cms/types";

const BG_SWATCHES = [
  { label: "Warm Yellow", value: "bg-[#F6E37A]" },
  { label: "Sky Blue", value: "bg-[#8FC3F2]" },
  { label: "Studio Pink", value: "bg-[#F29AD8]" },
  { label: "Mint", value: "bg-[#9DE57C]" },
  { label: "Peach", value: "bg-[#F8D08F]" },
];

export default function NotesEditorClient({
  initialNotes,
}: {
  initialNotes: EngineeringNoteRecord[];
}) {
  const router = useRouter();
  const [notes, setNotes] = useState(initialNotes);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const updateNote = (idx: number, patch: Partial<EngineeringNoteRecord>) => {
    setNotes((prev) => prev.map((n, i) => (i === idx ? { ...n, ...patch } : n)));
  };

  const handleSave = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/sections", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "notes", items: notes }),
      });
      if (!res.ok) {
        setMsg({ ok: false, text: "Failed to save sticky notes." });
        return;
      }
      setMsg({ ok: true, text: "Engineering Sticky Notes updated live!" });
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A]">
            STICKY NOTES SECTION (#notes)
          </span>
          <h1 className="font-display text-[30px] font-medium tracking-[-0.03em] mt-1">
            Engineering Field Notes
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              setNotes((prev) => [
                ...prev,
                {
                  id: `note-${Date.now().toString().slice(-4)}`,
                  tag: "Architecture Note",
                  summary: "Key engineering insight or architectural decision.",
                  title: "New System Highlight",
                  meta: "React · Node.js · Postgres",
                  href: "/#work",
                  bgClass: "bg-[#F6E37A]",
                  rotateDeg: 0,
                  offsetYClass: "",
                  sortOrder: prev.length,
                  isVisible: true,
                },
              ])
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#EAEAEA] bg-white hover:border-[#141414] font-sans text-[13.5px] font-medium cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#D4430C]" />
            <span>Add Note</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white hover:bg-[#D4430C] font-sans text-[13.5px] font-medium disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save Notes"}</span>
          </button>
        </div>
      </div>

      {msg && (
        <div
          className={`p-3.5 rounded-2xl border font-mono text-[12.5px] ${
            msg.ok
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {msg.text}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {notes.map((note, idx) => (
          <div
            key={`${note.id}-${idx}`}
            className="bg-white rounded-3xl border border-[#EAEAEA] p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#7A7A7A]">
                CARD #{idx + 1}
              </span>
              {notes.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setNotes((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="text-red-700 p-1 cursor-pointer"
                  aria-label="Delete note"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <input
              value={note.tag}
              onChange={(e) => updateNote(idx, { tag: e.target.value })}
              placeholder="Badge Tag"
              className="w-full h-9 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[11.5px]"
            />
            <textarea
              rows={4}
              value={note.summary}
              onChange={(e) => updateNote(idx, { summary: e.target.value })}
              placeholder="Summary"
              className="w-full p-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
            />
            <input
              value={note.title}
              onChange={(e) => updateNote(idx, { title: e.target.value })}
              placeholder="Title"
              className="w-full h-9 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px] font-medium"
            />
            <input
              value={note.meta}
              onChange={(e) => updateNote(idx, { meta: e.target.value })}
              placeholder="Meta stack / URL"
              className="w-full h-9 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[11.5px]"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                value={note.href}
                onChange={(e) => updateNote(idx, { href: e.target.value })}
                placeholder="/projects/..."
                className="col-span-2 h-9 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[11.5px]"
              />
              <input
                type="number"
                value={note.rotateDeg}
                onChange={(e) =>
                  updateNote(idx, { rotateDeg: Number(e.target.value) || 0 })
                }
                placeholder="Deg"
                className="h-9 px-2.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[11.5px]"
              />
            </div>
            <select
              value={note.bgClass}
              onChange={(e) => updateNote(idx, { bgClass: e.target.value })}
              className="w-full h-9 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[11.5px]"
            >
              {BG_SWATCHES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
