"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { INITIAL_EXPERIENCES, Experience as ExperienceType } from "@/data/portfolioData";

function getSavedExperiences() {
  if (typeof window === "undefined") return INITIAL_EXPERIENCES;
  const saved = localStorage.getItem("portfolio_experiences");
  if (!saved) return INITIAL_EXPERIENCES;
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed as ExperienceType[] : INITIAL_EXPERIENCES;
  } catch (e) {
    console.error(e);
    return INITIAL_EXPERIENCES;
  }
}

export default function Experience() {
  const [experiences] = useState<ExperienceType[]>(getSavedExperiences);

  return (
    <section id="experience" className="py-24 relative border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 uppercase tracking-widest mb-3">CAREER</div>
        <h2 className="text-4xl sm:text-5xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
          Work Experience
        </h2>

        <div className="mt-12 relative border-l border-slate-800 dark:border-slate-800 light:border-slate-300 ml-4 sm:ml-6 pl-6 sm:pl-10 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-orange-500 border-2 border-slate-950 dark:border-slate-950 light:border-white shadow-md" />

              {/* Clean Experience Row */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{exp.role}</span>
                    <span className="text-orange-500 font-normal">@ {exp.company}</span>
                  </h3>
                  <div className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600">
                    {exp.period} · {exp.location}
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
                  {exp.description.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-orange-500 font-bold">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-800 border border-slate-800 dark:border-slate-800 light:border-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
