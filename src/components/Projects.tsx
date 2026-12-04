"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { INITIAL_PROJECTS, Project } from "@/data/portfolioData";

function getSavedProjects() {
  if (typeof window === "undefined") return INITIAL_PROJECTS;
  const saved = localStorage.getItem("portfolio_projects");
  if (!saved) return INITIAL_PROJECTS;
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed as Project[] : INITIAL_PROJECTS;
  } catch (e) {
    console.error(e);
    return INITIAL_PROJECTS;
  }
}

export default function Projects() {
  const [projects] = useState<Project[]>(getSavedProjects);

  return (
    <section id="projects" className="py-24 relative border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 uppercase tracking-widest mb-3">SELECTED WORKS</div>
            <h2 className="text-4xl sm:text-5xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
              Featured Projects
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500">CLICK ROW FOR FULL CASE STUDY</span>
        </div>

        {/* Clean Vertical Project List Format (No card borders, just simple dividers) */}
        <div className="divide-y divide-slate-800/80 dark:divide-slate-800/80 light:divide-slate-200 border-t border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <Link
                href={`/projects/${project.id}`}
                className="group block py-7 hover:px-4 transition-all duration-300 rounded-xl hover:bg-slate-900/40 dark:hover:bg-slate-900/40 light:hover:bg-slate-50"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  
                  {/* Left Title & Subtitle */}
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-slate-500">{project.category}</span>
                      {project.featured && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-orange-500/15 text-orange-400 border border-orange-500/30 flex items-center gap-1">
                          <Star className="w-3 h-3 fill-orange-400" />
                          <span>FLAGSHIP</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 group-hover:text-orange-500 transition-colors flex items-center gap-3">
                      <span>{project.title}</span>
                      <span className="text-sm font-normal text-slate-400 font-mono hidden sm:inline">— {project.subtitle}</span>
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed font-normal">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Right Tech Pills & Arrow */}
                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                    <div className="flex flex-wrap gap-1.5 max-w-xs">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-800 border border-slate-800 dark:border-slate-800 light:border-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-orange-500 group-hover:translate-x-1 transition-all shrink-0" />
                  </div>

                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
