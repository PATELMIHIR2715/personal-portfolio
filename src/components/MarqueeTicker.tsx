"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function MarqueeTicker() {
  const items = [
    "FULL STACK DEVELOPER",
    "REACT.JS & NODE.JS",
    "ROLE-BASED ACCESS CONTROL",
    "REDIS & BULLMQ QUEUES",
    "POSTGRESQL & PRISMA",
    "CODECHEF 2★ (RATING 1410)",
    "600+ DSA PROBLEMS",
    "DIPLOMA GTU RANK 531"
  ];

  return (
    <div className="w-full py-4 bg-orange-500 text-slate-950 dark:text-slate-950 light:text-white font-mono text-xs font-bold uppercase tracking-widest overflow-hidden relative shadow-lg">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
        className="flex items-center gap-8 whitespace-nowrap w-max"
      >
        {items.concat(items).map((item, idx) => (
          <div key={idx} className="flex items-center gap-6">
            <span>{item}</span>
            <Sparkles className="w-4 h-4 fill-slate-950 dark:fill-slate-950 light:fill-white" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
