"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { INITIAL_PERSONAL_INFO, PersonalInfo } from "@/data/portfolioData";

function getSavedInfo() {
  if (typeof window === "undefined") return INITIAL_PERSONAL_INFO;
  const saved = localStorage.getItem("portfolio_info");
  if (!saved) return INITIAL_PERSONAL_INFO;
  try {
    return JSON.parse(saved) as PersonalInfo;
  } catch (e) {
    console.error(e);
    return INITIAL_PERSONAL_INFO;
  }
}

export default function About() {
  const [info] = useState<PersonalInfo>(getSavedInfo);

  const highlights = [
    {
      title: "RBAC & Security Infrastructure",
      detail: "Role-Based Access Control permission engines, JWT authorization, and status state-machines."
    },
    {
      title: "Full-Stack Systems Engineering",
      detail: "50+ REST endpoints, Prisma 9-table PostgreSQL schema, Redis OTP, BullMQ workers."
    },
    {
      title: "Competitive Problem Solving",
      detail: "CodeChef 2★ (Rating 1410, Max 1542) with 600+ solved DSA problems."
    },
    {
      title: "Internal Developer Tooling",
      detail: "Custom Hoppscotch API platform fork with mock engine and Notion sync."
    }
  ];

  return (
    <section id="about" className="py-24 relative border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 uppercase tracking-widest mb-3">BACKGROUND</div>
        <h2 className="text-4xl sm:text-5xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
          About Me
        </h2>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-5 text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed text-base sm:text-lg"
          >
            <p className="text-slate-200 dark:text-slate-200 light:text-slate-800 font-medium">
              {info.longAbout}
            </p>

            <p>
              At <strong className="text-slate-100 dark:text-slate-100 light:text-slate-900">OpenXcell</strong>, I engineer full-stack features for scalable web applications handling real-time data using React.js, TypeScript, Node.js, and PostgreSQL. My recent work includes architecting fine-grained Role-Based Access Control (RBAC) permission matrices, security state-machines, and config-driven form engines that cut form development time by 40%.
            </p>

            <p>
              I take pride in owning features end-to-end. My flagship personal project, <strong className="text-slate-100 dark:text-slate-100 light:text-slate-900">CarpoolApp</strong>, demonstrates production systems engineering — combining TypeScript, PostgreSQL, Prisma, Redis rate limiting, Socket.io real-time chat, and BullMQ background queue workers.
            </p>

            <div className="pt-4 flex items-center gap-6 text-xs font-mono">
              <a
                href="#experience"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-orange-400 transition-colors uppercase font-bold"
              >
                <span>View Career Experience</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span className="text-slate-600">•</span>
              <a
                href="#projects"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-orange-400 transition-colors uppercase font-bold"
              >
                <span>View Selected Works</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Clean Row Highlights (No icon-in-colored-box, no bracket tags) */}
          <div className="lg:col-span-5 space-y-4">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-50 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 font-display">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed font-normal">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
