"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 uppercase tracking-widest mb-3">TECHNICAL STACK</div>
        <h2 className="text-4xl sm:text-5xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
          Skills & Technologies
        </h2>

        {/* Plain Grouped Text Columns (No self-rating badges, no icon-in-box wrappers) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          {SKILL_CATEGORIES.map((catGroup, idx) => (
            <motion.div
              key={catGroup.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 pb-2 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
                {catGroup.category}
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {catGroup.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 text-slate-200 dark:text-slate-200 light:text-slate-800 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-xs font-mono"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
