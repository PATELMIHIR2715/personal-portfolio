"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Target, Flame } from "lucide-react";
import { CodechefIcon, LeetcodeIcon } from "@/components/Icons";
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

export default function CompetitiveCoding() {
  const [info] = useState<PersonalInfo>(getSavedInfo);

  const topics = [
    "Dynamic Programming",
    "Divide & Conquer",
    "Hash Tables & Sets",
    "Binary Search",
    "Arrays & Two Pointers",
    "Strings & Pattern Matching",
    "Math & Number Theory",
    "Graph & Tree Traversal"
  ];

  return (
    <section id="cp" className="py-24 relative border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 uppercase tracking-widest mb-3">PROBLEM SOLVING</div>
        <h2 className="text-4xl sm:text-5xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
          Competitive Programming & DSA
        </h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* CodeChef Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 p-7 sm:p-8 rounded-2xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-50 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <CodechefIcon className="w-6 h-6 text-slate-300" />
                  <div>
                    <h3 className="text-lg font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900">CodeChef</h3>
                    <p className="text-xs font-mono text-orange-500">Rating {info.codechefRating} · Max 1542</p>
                  </div>
                </div>

                <a
                  href={info.codechef}
                  target="_blank"
                  rel="noreferrer me"
                  className="text-slate-400 hover:text-orange-500 transition-colors"
                  title="View CodeChef Profile"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
                Active competitive coder on CodeChef. Competed in 19 official rated contests with 180+ problems solved, achieving a peak rating of 1542.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200">
                  <div className="text-xl font-extrabold text-orange-500 font-display">2★</div>
                  <div className="text-[10px] text-slate-400 font-mono">Current Star</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200">
                  <div className="text-xl font-extrabold text-orange-500 font-display">1542</div>
                  <div className="text-[10px] text-slate-400 font-mono">Max Rating</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200">
                  <div className="text-xl font-extrabold text-orange-500 font-display">19</div>
                  <div className="text-[10px] text-slate-400 font-mono">Contests</div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Handle: <strong className="text-slate-200 dark:text-slate-200 light:text-slate-800">patelmihir2715</strong></span>
              <span className="text-orange-500 font-bold">Division 3 / 2 Competitor</span>
            </div>
          </motion.div>

          {/* LeetCode Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-6 p-7 sm:p-8 rounded-2xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-50 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <LeetcodeIcon className="w-6 h-6 text-slate-300" />
                  <div>
                    <h3 className="text-lg font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900">LeetCode & DSA</h3>
                    <p className="text-xs font-mono text-slate-400">{info.dsaSolved} Solved Across Platforms</p>
                  </div>
                </div>

                <a
                  href={info.leetcode}
                  target="_blank"
                  rel="noreferrer me"
                  className="text-slate-400 hover:text-orange-500 transition-colors"
                  title="View LeetCode Profile"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
                200+ solved on LeetCode with strong focus on time & space complexity, recursion, dynamic programming, and data structures.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {topics.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-100 text-slate-300 dark:text-slate-300 light:text-slate-800 border border-slate-800 dark:border-slate-800 light:border-slate-300 flex items-center gap-1.5"
                  >
                    <Target className="w-3.5 h-3.5 text-orange-500" />
                    <span>{t}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>LeetCode Handle: <strong className="text-slate-200 dark:text-slate-200 light:text-slate-800">patelmihir</strong></span>
              <span className="text-emerald-400 flex items-center gap-1.5 font-bold">
                <Flame className="w-4 h-4" />
                600+ Solved Total
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
