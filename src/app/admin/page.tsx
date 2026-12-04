"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Settings, Save, Plus, Trash2, User, Briefcase, FolderGit2, Layers } from "lucide-react";
import { 
  INITIAL_PERSONAL_INFO, 
  INITIAL_EXPERIENCES, 
  INITIAL_PROJECTS, 
  PersonalInfo, 
  Experience, 
  Project 
} from "@/data/portfolioData";
import { INITIAL_SERVICES, ServiceItem } from "@/data/servicesData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

function readStoredValue<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const saved = localStorage.getItem(key);
  if (!saved) return fallback;
  try {
    return JSON.parse(saved) as T;
  } catch (error) {
    console.error(error);
    return fallback;
  }
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"info" | "experience" | "projects" | "services">("info");
  const [saved, setSaved] = useState(false);

  const [info, setInfo] = useState<PersonalInfo>(() => readStoredValue("portfolio_info", INITIAL_PERSONAL_INFO));
  const [experiences, setExperiences] = useState<Experience[]>(() => readStoredValue("portfolio_experiences", INITIAL_EXPERIENCES));
  const [projects, setProjects] = useState<Project[]>(() => readStoredValue("portfolio_projects", INITIAL_PROJECTS));
  const [services, setServices] = useState<ServiceItem[]>(() => readStoredValue("portfolio_services", INITIAL_SERVICES));

  // Save all states to localStorage
  const handleSaveAll = () => {
    localStorage.setItem("portfolio_info", JSON.stringify(info));
    localStorage.setItem("portfolio_experiences", JSON.stringify(experiences));
    localStorage.setItem("portfolio_projects", JSON.stringify(projects));
    localStorage.setItem("portfolio_services", JSON.stringify(services));

    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  // Add Experience
  const handleAddExperience = () => {
    const newExp: Experience = {
      id: `exp-${Date.now()}`,
      role: "Software Engineer",
      company: "Company Name",
      location: "City, Country",
      period: "2025 – Present",
      description: ["Key accomplishment or feature built."],
      skills: ["React", "TypeScript", "Node.js"]
    };
    setExperiences([newExp, ...experiences]);
  };

  const handleDeleteExperience = (id: string) => {
    setExperiences(experiences.filter(e => e.id !== id));
  };

  // Add Project
  const handleAddProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      title: "New Project",
      subtitle: "Short Subtitle",
      tagline: "High level project tagline",
      category: "Full Stack",
      stack: ["React.js", "Node.js", "PostgreSQL"],
      description: "Detailed description of the project.",
      highlights: ["Key technical achievement"],
      featured: false
    };
    setProjects([newProj, ...projects]);
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  // Add Service
  const handleAddService = () => {
    const newServ: ServiceItem = {
      id: `serv-${Date.now()}`,
      title: "New Engineering Service",
      category: "Full Stack",
      description: "Service offering description.",
      deliverables: ["Deliverable 1", "Deliverable 2"],
      active: true
    };
    setServices([...services, newServ]);
  };

  const handleDeleteService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white">
        <Navbar />

        <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 w-full">
          
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-purple-400 hover:text-purple-300 transition-colors mb-6 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Live Portfolio</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-purple-500/20">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-wider">
                <Settings className="w-4 h-4" />
                <span>Content Management System</span>
              </div>
              <h1 className="text-3xl font-extrabold font-display text-slate-100 mt-1">
                Portfolio Admin Panel
              </h1>
            </div>

            <button
              onClick={handleSaveAll}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 rounded-xl shadow-lg shadow-emerald-500/20 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{saved ? "All Saved to Local Storage!" : "Save All Changes"}</span>
            </button>
          </div>

          {/* Nav Tabs */}
          <div className="flex flex-wrap items-center gap-2 mt-8">
            <button
              onClick={() => setActiveTab("info")}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 transition-all ${
                activeTab === "info" ? "bg-gradient-to-r from-purple-600 to-sky-500 text-white shadow-md" : "glass-card-rich text-slate-300 border-purple-500/20"
              }`}
            >
              <User className="w-4 h-4" />
              <span>Personal Bio & Info</span>
            </button>

            <button
              onClick={() => setActiveTab("experience")}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 transition-all ${
                activeTab === "experience" ? "bg-gradient-to-r from-purple-600 to-sky-500 text-white shadow-md" : "glass-card-rich text-slate-300 border-purple-500/20"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Work Experience ({experiences.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("projects")}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 transition-all ${
                activeTab === "projects" ? "bg-gradient-to-r from-purple-600 to-sky-500 text-white shadow-md" : "glass-card-rich text-slate-300 border-purple-500/20"
              }`}
            >
              <FolderGit2 className="w-4 h-4" />
              <span>Projects ({projects.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("services")}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 transition-all ${
                activeTab === "services" ? "bg-gradient-to-r from-purple-600 to-sky-500 text-white shadow-md" : "glass-card-rich text-slate-300 border-purple-500/20"
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Services ({services.length})</span>
            </button>
          </div>

          {/* TAB 1: PERSONAL INFO */}
          {activeTab === "info" && (
            <div className="mt-8 p-7 sm:p-8 rounded-2xl glass-card-rich border-purple-500/20 space-y-6">
              <h2 className="text-lg font-bold font-display text-slate-100">Edit Personal Details</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-purple-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={info.name}
                    onChange={(e) => setInfo({ ...info, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-purple-400 mb-1">Primary Job Title</label>
                  <input
                    type="text"
                    value={info.title}
                    onChange={(e) => setInfo({ ...info, title: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-purple-400 mb-1">Email</label>
                  <input
                    type="email"
                    value={info.email}
                    onChange={(e) => setInfo({ ...info, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100 focus:outline-none focus:border-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-purple-400 mb-1">Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={info.phone}
                    onChange={(e) => setInfo({ ...info, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100 focus:outline-none focus:border-purple-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-purple-400 mb-1">Short Bio (Hero section)</label>
                <textarea
                  rows={2}
                  value={info.shortBio}
                  onChange={(e) => setInfo({ ...info, shortBio: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100 focus:outline-none focus:border-purple-400 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-purple-400 mb-1">Long About Paragraph</label>
                <textarea
                  rows={4}
                  value={info.longAbout}
                  onChange={(e) => setInfo({ ...info, longAbout: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100 focus:outline-none focus:border-purple-400 resize-none"
                />
              </div>
            </div>
          )}

          {/* TAB 2: WORK EXPERIENCE */}
          {activeTab === "experience" && (
            <div className="mt-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-display text-slate-100">Manage Experience</h2>
                <button
                  onClick={handleAddExperience}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-sky-500 rounded-xl transition-all shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Work Experience</span>
                </button>
              </div>

              {experiences.map((exp, idx) => (
                <div key={exp.id} className="p-7 rounded-2xl glass-card-rich border-purple-500/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-purple-400 font-bold">Role #{idx + 1}</span>
                    <button
                      onClick={() => handleDeleteExperience(exp.id)}
                      className="p-2 rounded-xl bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 border border-rose-500/30 transition-colors"
                      title="Delete role"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-purple-400 mb-1">Role Title</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => {
                          const updated = [...experiences];
                          updated[idx].role = e.target.value;
                          setExperiences(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-purple-400 mb-1">Company</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => {
                          const updated = [...experiences];
                          updated[idx].company = e.target.value;
                          setExperiences(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-purple-400 mb-1">Period (e.g. Aug 2025 – Present)</label>
                      <input
                        type="text"
                        value={exp.period}
                        onChange={(e) => {
                          const updated = [...experiences];
                          updated[idx].period = e.target.value;
                          setExperiences(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-purple-400 mb-1">Bullet Points (one per line)</label>
                    <textarea
                      rows={3}
                      value={exp.description.join("\n")}
                      onChange={(e) => {
                        const updated = [...experiences];
                        updated[idx].description = e.target.value.split("\n");
                        setExperiences(updated);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-purple-400 mb-1">Tech Stack (comma-separated)</label>
                    <input
                      type="text"
                      value={exp.skills.join(", ")}
                      onChange={(e) => {
                        const updated = [...experiences];
                        updated[idx].skills = e.target.value.split(",").map(s => s.trim());
                        setExperiences(updated);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: PROJECTS */}
          {activeTab === "projects" && (
            <div className="mt-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-display text-slate-100">Manage Projects</h2>
                <button
                  onClick={handleAddProject}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-sky-500 rounded-xl transition-all shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </button>
              </div>

              {projects.map((proj, idx) => (
                <div key={proj.id} className="p-7 rounded-2xl glass-card-rich border-purple-500/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-purple-400 font-bold">Project #{idx + 1}</span>
                    <button
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-2 rounded-xl bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 border border-rose-500/30 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-purple-400 mb-1">Project Title</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => {
                          const updated = [...projects];
                          updated[idx].title = e.target.value;
                          setProjects(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-purple-400 mb-1">Subtitle</label>
                      <input
                        type="text"
                        value={proj.subtitle}
                        onChange={(e) => {
                          const updated = [...projects];
                          updated[idx].subtitle = e.target.value;
                          setProjects(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-purple-400 mb-1">GitHub Repo URL</label>
                      <input
                        type="text"
                        value={proj.github || ""}
                        onChange={(e) => {
                          const updated = [...projects];
                          updated[idx].github = e.target.value;
                          setProjects(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-purple-400 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) => {
                        const updated = [...projects];
                        updated[idx].description = e.target.value;
                        setProjects(updated);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100 resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-purple-400 mb-1">Tech Stack (comma-separated)</label>
                    <input
                      type="text"
                      value={proj.stack.join(", ")}
                      onChange={(e) => {
                        const updated = [...projects];
                        updated[idx].stack = e.target.value.split(",").map(s => s.trim());
                        setProjects(updated);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: SERVICES */}
          {activeTab === "services" && (
            <div className="mt-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-display text-slate-100">Manage Services</h2>
                <button
                  onClick={handleAddService}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-sky-500 rounded-xl transition-all shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Service</span>
                </button>
              </div>

              {services.map((serv, idx) => (
                <div key={serv.id} className="p-7 rounded-2xl glass-card-rich border-purple-500/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-purple-400 font-bold">Service #{idx + 1}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const updated = [...services];
                          updated[idx].active = !updated[idx].active;
                          setServices(updated);
                        }}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold ${
                          serv.active ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {serv.active ? 'Active' : 'Hidden'}
                      </button>
                      <button
                        onClick={() => handleDeleteService(serv.id)}
                        className="p-2 rounded-xl bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 border border-rose-500/30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono text-purple-400 mb-1">Service Title</label>
                      <input
                        type="text"
                        value={serv.title}
                        onChange={(e) => {
                          const updated = [...services];
                          updated[idx].title = e.target.value;
                          setServices(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-purple-400 mb-1">Category</label>
                      <input
                        type="text"
                        value={serv.category}
                        onChange={(e) => {
                          const updated = [...services];
                          updated[idx].category = e.target.value;
                          setServices(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-purple-400 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={serv.description}
                      onChange={(e) => {
                        const updated = [...services];
                        updated[idx].description = e.target.value;
                        setServices(updated);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl glass-card-rich border-purple-500/20 text-xs text-slate-100 resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}
