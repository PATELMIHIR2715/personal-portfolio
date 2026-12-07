"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Save, Trash2 } from "lucide-react";
import type { SkillCategoryRecord, SkillItemWithProof } from "@/lib/cms/types";

export default function SkillsEditorClient({
  initialCategories,
}: {
  initialCategories: SkillCategoryRecord[];
}) {
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const updateSkill = (
    catIdx: number,
    skillIdx: number,
    patch: Partial<SkillItemWithProof>
  ) => {
    setCategories((prev) =>
      prev.map((cat, cIdx) =>
        cIdx !== catIdx
          ? cat
          : {
              ...cat,
              skills: cat.skills.map((s, sIdx) =>
                sIdx === skillIdx ? { ...s, ...patch } : s
              ),
            }
      )
    );
  };

  const addSkill = (catIdx: number) => {
    setCategories((prev) =>
      prev.map((cat, cIdx) =>
        cIdx !== catIdx
          ? cat
          : {
              ...cat,
              skills: [
                ...cat.skills,
                {
                  name: "New Skill",
                  level: "Proficient",
                  proofLabel: "Production System",
                  proofHref: "/#work",
                },
              ],
            }
      )
    );
  };

  const removeSkill = (catIdx: number, skillIdx: number) => {
    setCategories((prev) =>
      prev.map((cat, cIdx) =>
        cIdx !== catIdx
          ? cat
          : { ...cat, skills: cat.skills.filter((_, i) => i !== skillIdx) }
      )
    );
  };

  const handleSave = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/sections", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "skills", items: categories }),
      });
      if (!res.ok) {
        setMsg({ ok: false, text: "Failed to save skills matrix." });
        return;
      }
      setMsg({
        ok: true,
        text: "Interactive Skills, Tiers & Proof Links saved cleanly!",
      });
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
            INTERACTIVE TECH STACK CARDS
          </span>
          <h1 className="font-display text-[30px] font-medium tracking-[-0.03em] mt-1">
            Skills, Proficiency &amp; Proof Links
          </h1>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white hover:bg-[#D4430C] font-sans text-[13.5px] font-medium disabled:opacity-50 cursor-pointer w-fit"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Skills Matrix"}</span>
        </button>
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

      <div className="grid grid-cols-1 gap-6">
        {categories.map((cat, catIdx) => (
          <div
            key={cat.id || cat.category}
            className="bg-white rounded-3xl border border-[#EAEAEA] p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#EAEAEA]">
              <input
                value={cat.category}
                onChange={(e) =>
                  setCategories((prev) =>
                    prev.map((c, idx) =>
                      idx === catIdx ? { ...c, category: e.target.value } : c
                    )
                  )
                }
                className="font-display text-[20px] font-medium bg-transparent focus:outline-none border-b border-transparent focus:border-[#D4430C]"
              />
              <button
                type="button"
                onClick={() => addSkill(catIdx)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#EAEAEA] font-mono text-[11px] hover:border-[#141414] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#D4430C]" />
                <span>Add Skill</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {cat.skills.map((skill, sIdx) => (
                <div
                  key={`${skill.name}-${sIdx}`}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#FAFAFA] border border-[#EAEAEA]"
                >
                  <input
                    value={skill.name}
                    onChange={(e) =>
                      updateSkill(catIdx, sIdx, { name: e.target.value })
                    }
                    placeholder="Skill Name"
                    className="md:col-span-3 h-9 px-3 rounded-lg border border-[#EAEAEA] bg-white font-mono text-[12px]"
                  />
                  <select
                    value={skill.level || "Proficient"}
                    onChange={(e) =>
                      updateSkill(catIdx, sIdx, {
                        level: e.target.value as SkillItemWithProof["level"],
                      })
                    }
                    className="md:col-span-2 h-9 px-2.5 rounded-lg border border-[#EAEAEA] bg-white font-mono text-[11.5px]"
                  >
                    <option value="Advanced">Advanced</option>
                    <option value="Proficient">Proficient</option>
                    <option value="Familiar">Familiar</option>
                  </select>
                  <input
                    value={skill.proofLabel || ""}
                    onChange={(e) =>
                      updateSkill(catIdx, sIdx, { proofLabel: e.target.value })
                    }
                    placeholder="Shipped Proof Label"
                    className="md:col-span-3 h-9 px-3 rounded-lg border border-[#EAEAEA] bg-white font-mono text-[11.5px]"
                  />
                  <input
                    value={skill.proofHref || ""}
                    onChange={(e) =>
                      updateSkill(catIdx, sIdx, {
                        proofHref: e.target.value,
                        proofExternal: e.target.value.startsWith("http"),
                      })
                    }
                    placeholder="/projects/... or https://..."
                    className="md:col-span-3 h-9 px-3 rounded-lg border border-[#EAEAEA] bg-white font-mono text-[11.5px]"
                  />
                  <div className="md:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => removeSkill(catIdx, sIdx)}
                      aria-label={`Remove ${skill.name}`}
                      className="p-1.5 text-[#7A7A7A] hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
