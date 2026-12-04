"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  const educationTimeline = [
    {
      degree: "Diploma in Information Technology",
      institution: "Government Polytechnic Gandhinagar",
      university: "Gujarat Technological University (GTU)",
      period: "2020 – 2023",
      grade: "SPI: 9.39 / 10",
      rank: "ACPC State Rank: 531 in Gujarat",
      details: [
        "Completed 3-year IT Diploma with top academic distinction across all 6 semesters.",
        "Secured state-wide ACPC Rank 531 for direct second-year B.E. admission."
      ]
    },
    {
      degree: "B.E. in Computer Engineering",
      institution: "LDRP Institute of Technology & Research (LDRP-ITR)",
      university: "Kadi Sarva Vishwavidyalaya (KSV University)",
      period: "2023 – 2026",
      grade: "Overall CGPA: 7.9",
      details: [
        "Specializing in Software Systems Architecture, Operating Systems, Data Structures, and Database Management.",
        "Engineered full-stack personal systems and competitive programming problem suites alongside coursework."
      ]
    }
  ];

  return (
    <section id="education" className="py-24 relative border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 uppercase tracking-widest mb-3">ACADEMIC BACKGROUND</div>
        <h2 className="text-4xl sm:text-5xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
          Education & Academic Honors
        </h2>

        {/* Chronological Vertical Timeline */}
        <div className="mt-12 relative border-l border-slate-800 dark:border-slate-800 light:border-slate-300 ml-4 sm:ml-6 pl-6 sm:pl-10 space-y-12">
          {educationTimeline.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-orange-500 border-2 border-slate-950 dark:border-slate-950 light:border-white shadow-md" />

              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-slate-400 shrink-0" />
                    <span>{edu.degree}</span>
                  </h3>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 font-bold">{edu.period}</span>
                </div>

                <div className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 font-mono">
                  {edu.institution} · <span className="text-slate-400">{edu.university}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono pt-1">
                  <span className="px-3 py-1 rounded-md bg-slate-900 dark:bg-slate-900 light:bg-slate-100 text-orange-400 dark:text-orange-400 light:text-slate-800 border border-slate-800 dark:border-slate-800 light:border-slate-300 font-bold">
                    {edu.grade}
                  </span>
                  {edu.rank && (
                    <span className="px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                      {edu.rank}
                    </span>
                  )}
                </div>

                <ul className="space-y-2 text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed pt-2">
                  {edu.details?.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-orange-500 font-bold">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
