"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, ExternalLink, Plus, Save, Trash2 } from "lucide-react";
import type { ProjectRecord } from "@/lib/cms/types";
import type { Project } from "@/data/portfolioData";
import { slugifyTitle } from "@/lib/cms/seo";

const CATEGORIES: Project["category"][] = [
  "Flagship",
  "Full Stack",
  "Developer Tooling",
  "Freelance",
  "Plugin",
];

export default function ProjectsEditorClient({
  initialProjects,
}: {
  initialProjects: ProjectRecord[];
}) {
  const router = useRouter();
  const [items, setItems] = useState<ProjectRecord[]>(initialProjects);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const current = items[selectedIdx];

  const updateCurrent = (patch: Partial<ProjectRecord>) => {
    setItems((prev) =>
      prev.map((item, idx) => (idx === selectedIdx ? { ...item, ...patch } : item))
    );
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    setItems(copy);
    setSelectedIdx(target);
  };

  const addNewProject = () => {
    const blank: ProjectRecord = {
      id: `project-${Date.now().toString().slice(-4)}`,
      title: "New Engineering Project",
      subtitle: "System Architecture",
      tagline: "Concise 1-line outcome statement.",
      category: "Full Stack",
      stack: ["React.js", "TypeScript", "Node.js", "PostgreSQL"],
      description: "Detailed overview of the architecture and business problem solved.",
      highlights: ["Scalable REST API design", "Automated testing and CI/CD"],
      github: "",
      live: "",
      featured: true,
      preview: {
        imageSrc: "/previews/systems.png",
        hoverSrc: "/previews/hover-systems.png",
        caption: "System Preview",
        badge: "Full Stack",
      },
      caseStudy: {
        badgeBg: "bg-[#F4A3EF]",
        roleScope: "Full Stack Engineer",
        metrics: [
          { value: "99.9%", label: "Uptime" },
          { value: "TS", label: "Type Safe" },
          { value: "Live", label: "Production" },
        ],
        problem: "Describe the core engineering problem.",
        architecture: "Describe how the database, queues, and APIs solve it cleanly.",
        decisions: [],
        terminalTitle: "app · src/index.ts",
        terminalStatus: "TypeScript · Node.js",
        tabs: [],
        relatedPostSlugs: [],
      },
      sortOrder: items.length,
      published: true,
    };
    setItems((prev) => [...prev, blank]);
    setSelectedIdx(items.length);
  };

  const removeCurrent = () => {
    if (items.length <= 1) return;
    if (!window.confirm(`Remove "${current.title}"?`)) return;
    const next = items.filter((_, i) => i !== selectedIdx);
    setItems(next);
    setSelectedIdx(Math.max(0, selectedIdx - 1));
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projects: items }),
      });
      const j = (await res.json()) as { error?: string };
      if (!res.ok) {
        setMsg({ ok: false, text: j.error || "Failed to save projects." });
        return;
      }
      setMsg({ ok: true, text: "All projects & case studies saved to Supabase!" });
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
            SELECTED WORK &amp; CASE STUDIES ({items.length})
          </span>
          <h1 className="font-display text-[30px] font-medium tracking-[-0.03em] mt-1">
            Projects &amp; Case Study Studio
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={addNewProject}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#EAEAEA] bg-white hover:border-[#141414] font-sans text-[13.5px] font-medium cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#D4430C]" />
            <span>Add Project</span>
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSaveAll}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white hover:bg-[#D4430C] font-sans text-[13.5px] font-medium disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save All Projects"}</span>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Project Order Sidebar */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-[#EAEAEA] divide-y divide-[#EAEAEA]">
          {items.map((proj, idx) => (
            <div
              key={`${proj.id}-${idx}`}
              className={`p-3.5 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                idx === selectedIdx ? "bg-[#141414] text-white" : "hover:bg-[#FAFAFA]"
              }`}
              onClick={() => setSelectedIdx(idx)}
            >
              <div className="min-w-0">
                <div className="font-mono text-[10px] opacity-70 uppercase">
                  {String(idx + 1).padStart(2, "0")} · {proj.category}{" "}
                  {!proj.published ? "(Hidden)" : ""}
                </div>
                <div className="font-sans text-[14px] font-medium truncate">
                  {proj.title}
                </div>
              </div>
              <div
                className="flex items-center gap-1 shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="p-1 rounded hover:bg-black/10 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === items.length - 1}
                  aria-label="Move down"
                  className="p-1 rounded hover:bg-black/10 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Active Project Form */}
        {current && (
          <div className="lg:col-span-8 bg-white rounded-3xl border border-[#EAEAEA] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EAEAEA]">
              <div className="font-mono text-[12px] text-[#5C5C5C]">
                Editing: <strong className="text-[#141414]">/projects/{current.id}</strong>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/projects/${current.id}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#EAEAEA] font-mono text-[11px] hover:border-[#141414]"
                >
                  <span>View</span>
                  <ExternalLink className="w-3 h-3 text-[#D4430C]" />
                </Link>
                <button
                  type="button"
                  onClick={removeCurrent}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#EAEAEA] text-red-700 font-mono text-[11px] hover:border-red-400 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Title</label>
                <input
                  value={current.title}
                  onChange={(e) => updateCurrent({ title: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[14px]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Slug ID</label>
                <input
                  value={current.id}
                  onChange={(e) => updateCurrent({ id: slugifyTitle(e.target.value) })}
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12.5px]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Subtitle</label>
                <input
                  value={current.subtitle}
                  onChange={(e) => updateCurrent({ subtitle: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[14px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Category</label>
                  <select
                    value={current.category}
                    onChange={(e) =>
                      updateCurrent({ category: e.target.value as Project["category"] })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Visibility</label>
                  <select
                    value={current.published ? "published" : "hidden"}
                    onChange={(e) =>
                      updateCurrent({ published: e.target.value === "published" })
                    }
                    className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                  >
                    <option value="published">Published</option>
                    <option value="hidden">Hidden</option>
                  </select>
                </div>
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Tagline (Row Summary)</label>
                <input
                  value={current.tagline}
                  onChange={(e) => updateCurrent({ tagline: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[14px]"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Overview Description</label>
                <textarea
                  rows={3}
                  value={current.description}
                  onChange={(e) => updateCurrent({ description: e.target.value })}
                  className="w-full p-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[14px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Live URL</label>
                <input
                  value={current.live || ""}
                  onChange={(e) => updateCurrent({ live: e.target.value })}
                  placeholder="https://..."
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">GitHub URL</label>
                <input
                  value={current.github || ""}
                  onChange={(e) => updateCurrent({ github: e.target.value })}
                  placeholder="https://github.com/..."
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
                  Tech Stack (comma-separated)
                </label>
                <input
                  value={current.stack.join(", ")}
                  onChange={(e) =>
                    updateCurrent({
                      stack: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
              </div>

              <div className="md:col-span-2 space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
                  Key Engineering Highlights (one per line)
                </label>
                <textarea
                  rows={4}
                  value={current.highlights.join("\n")}
                  onChange={(e) =>
                    updateCurrent({
                      highlights: e.target.value.split("\n").filter((l) => l.trim()),
                    })
                  }
                  className="w-full p-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Preview Card Image</label>
                <input
                  value={current.preview.imageSrc}
                  onChange={(e) =>
                    updateCurrent({
                      preview: { ...current.preview, imageSrc: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">Hover Landscape Image</label>
                <input
                  value={current.preview.hoverSrc}
                  onChange={(e) =>
                    updateCurrent({
                      preview: { ...current.preview, hoverSrc: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] font-mono text-[12px]"
                />
              </div>

              {current.caseStudy && (
                <>
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
                      Case Study: Challenge
                    </label>
                    <textarea
                      rows={3}
                      value={current.caseStudy.problem}
                      onChange={(e) =>
                        updateCurrent({
                          caseStudy: { ...current.caseStudy!, problem: e.target.value },
                        })
                      }
                      className="w-full p-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-mono text-[11px] uppercase text-[#5C5C5C]">
                      Case Study: System Design
                    </label>
                    <textarea
                      rows={3}
                      value={current.caseStudy.architecture}
                      onChange={(e) =>
                        updateCurrent({
                          caseStudy: { ...current.caseStudy!, architecture: e.target.value },
                        })
                      }
                      className="w-full p-3 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] text-[13.5px]"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
