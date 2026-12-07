"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Save, Trash2 } from "lucide-react";
import type { Education, Experience } from "@/data/portfolioData";

export default function ExperienceEditorClient({
  initialExperiences,
  initialEducation,
}: {
  initialExperiences: Experience[];
  initialEducation: Education[];
}) {
  const router = useRouter();
  const [experiences, setExperiences] = useState(initialExperiences);
  const [education, setEducation] = useState(initialEducation);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const saveBoth = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const [r1, r2] = await Promise.all([
        fetch("/api/admin/sections", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section: "experiences", items: experiences }),
        }),
        fetch("/api/admin/sections", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section: "education", items: education }),
        }),
      ]);
      if (!r1.ok || !r2.ok) {
        setMsg({ ok: false, text: "Failed to save experience or education." });
        return;
      }
      setMsg({ ok: true, text: "Experience & Education saved cleanly!" });
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A]">
            ABOUT SECTION TIMELINE
          </span>
          <h1 className="font-display text-[30px] font-medium tracking-[-0.03em] mt-1">
            Experience &amp; Education
          </h1>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={saveBoth}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white hover:bg-[#D4430C] font-sans text-[13.5px] font-medium disabled:opacity-50 cursor-pointer w-fit"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Save Timeline Changes"}</span>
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

      {/* Experience Roles */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#5C5C5C]">
            WORK EXPERIENCE ({experiences.length})
          </h2>
          <button
            type="button"
            onClick={() =>
              setExperiences((prev) => [
                {
                  id: `exp-${Date.now().toString().slice(-4)}`,
                  role: "Full Stack Engineer",
                  company: "Company Name",
                  location: "Remote",
                  period: "2026 – Present",
                  description: ["Shipped quantified production impact..."],
                  skills: ["React.js", "TypeScript", "Node.js"],
                },
                ...prev,
              ])
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#EAEAEA] bg-white font-mono text-[11.5px] hover:border-[#141414] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#D4430C]" />
            <span>Add Role</span>
          </button>
        </div>

        <div className="space-y-4">
          {experiences.map((exp, idx) => (
            <div
              key={`${exp.id}-${idx}`}
              className="bg-white rounded-3xl border border-[#EAEAEA] p-6 space-y-4"
            >
              <div className="flex justify-between items-center">
                <span className="font-mono text-[11px] text-[#7A7A7A]">
                  ROLE #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setExperiences((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="text-red-700 hover:underline font-mono text-[11px] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  Remove
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  value={exp.role}
                  onChange={(e) =>
                    setExperiences((p) =>
                      p.map((x, i) => (i === idx ? { ...x, role: e.target.value } : x))
                    )
                  }
                  placeholder="Role"
                  className="h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
                />
                <input
                  value={exp.company}
                  onChange={(e) =>
                    setExperiences((p) =>
                      p.map((x, i) => (i === idx ? { ...x, company: e.target.value } : x))
                    )
                  }
                  placeholder="Company"
                  className="h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
                />
                <input
                  value={exp.period}
                  onChange={(e) =>
                    setExperiences((p) =>
                      p.map((x, i) => (i === idx ? { ...x, period: e.target.value } : x))
                    )
                  }
                  placeholder="Period"
                  className="h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
                <input
                  value={exp.location}
                  onChange={(e) =>
                    setExperiences((p) =>
                      p.map((x, i) => (i === idx ? { ...x, location: e.target.value } : x))
                    )
                  }
                  placeholder="Location"
                  className="h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[10.5px] uppercase text-[#5C5C5C]">
                  Achievements (one bullet per line)
                </label>
                <textarea
                  rows={4}
                  value={exp.description.join("\n")}
                  onChange={(e) =>
                    setExperiences((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? { ...x, description: e.target.value.split("\n") }
                          : x
                      )
                    )
                  }
                  className="w-full p-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[10.5px] uppercase text-[#5C5C5C]">
                  Skills Used (comma-separated)
                </label>
                <input
                  value={exp.skills.join(", ")}
                  onChange={(e) =>
                    setExperiences((p) =>
                      p.map((x, i) =>
                        i === idx
                          ? {
                              ...x,
                              skills: e.target.value
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            }
                          : x
                      )
                    )
                  }
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#5C5C5C]">
            EDUCATION ({education.length})
          </h2>
          <button
            type="button"
            onClick={() =>
              setEducation((prev) => [
                ...prev,
                {
                  degree: "New Certification / Degree",
                  institution: "Institution Name",
                  university: "University",
                  period: "2026",
                  grade: "Grade",
                  rank: "",
                },
              ])
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#EAEAEA] bg-white font-mono text-[11.5px] hover:border-[#141414] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#D4430C]" />
            <span>Add Education</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {education.map((edu, idx) => (
            <div
              key={`${edu.degree}-${idx}`}
              className="bg-white rounded-3xl border border-[#EAEAEA] p-5 space-y-3"
            >
              <div className="flex justify-between items-center">
                <span className="font-mono text-[11px] text-[#7A7A7A]">
                  DEGREE #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setEducation((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="text-red-700 font-mono text-[11px] cursor-pointer"
                >
                  Remove
                </button>
              </div>
              <input
                value={edu.degree}
                onChange={(e) =>
                  setEducation((p) =>
                    p.map((x, i) => (i === idx ? { ...x, degree: e.target.value } : x))
                  )
                }
                placeholder="Degree"
                className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
              />
              <input
                value={edu.institution}
                onChange={(e) =>
                  setEducation((p) =>
                    p.map((x, i) =>
                      i === idx ? { ...x, institution: e.target.value } : x
                    )
                  )
                }
                placeholder="Institution"
                className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  value={edu.period}
                  onChange={(e) =>
                    setEducation((p) =>
                      p.map((x, i) => (i === idx ? { ...x, period: e.target.value } : x))
                    )
                  }
                  placeholder="Period"
                  className="h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
                <input
                  value={edu.grade}
                  onChange={(e) =>
                    setEducation((p) =>
                      p.map((x, i) => (i === idx ? { ...x, grade: e.target.value } : x))
                    )
                  }
                  placeholder="CGPA / SPI"
                  className="h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
                <input
                  value={edu.rank || ""}
                  onChange={(e) =>
                    setEducation((p) =>
                      p.map((x, i) => (i === idx ? { ...x, rank: e.target.value } : x))
                    )
                  }
                  placeholder="Rank (optional)"
                  className="h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
