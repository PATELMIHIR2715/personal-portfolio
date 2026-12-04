"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, ShieldCheck, Zap } from "lucide-react";

export default function ServicesShowcase() {
  const capabilities = [
    {
      icon: Cpu,
      title: "Full-Stack Systems Architecture",
      description: "Engineering robust web applications end-to-end — connecting responsive React.js & TypeScript frontends to high-throughput Node.js & PostgreSQL APIs."
    },
    {
      icon: ShieldCheck,
      title: "Backend Reliability & Security",
      description: "Architecting fine-grained Role-Based Access Control (RBAC) permission matrices, JWT authorization pipelines, Redis OTP verification, and BullMQ background workers."
    },
    {
      icon: Zap,
      title: "High-Performance UI & Tooling",
      description: "Building reusable React component libraries, config-driven form engines cutting dev cycles by 40%, and custom API proxy tooling for team productivity."
    }
  ];

  return (
    <section id="services" className="py-24 relative border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 uppercase tracking-widest mb-3">ENGINEERING VALUE</div>
        <h2 className="text-4xl sm:text-5xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
          What I Bring to a Team
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {capabilities.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-900/40 dark:bg-slate-900/40 light:bg-slate-50 space-y-3"
            >
              <item.icon className="w-6 h-6 text-orange-500" />
              <h3 className="text-lg font-bold font-display text-slate-100 dark:text-slate-100 light:text-slate-900">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 leading-relaxed font-normal">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
