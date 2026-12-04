"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { INITIAL_PROJECTS } from "@/data/portfolioData";
import { LinkPreview } from "@/components/ui/link-preview";

const PREVIEW_MAP: Record<string, { imageSrc: string; caption: string; badge: string }> = {
  "carpool-app": {
    imageSrc: "/previews/carpool.svg",
    caption: "carpool-app · Redis + BullMQ",
    badge: "50+ Endpoints",
  },
  "motibhai-amin": {
    imageSrc: "/previews/motibhai.svg",
    caption: "dol-gialib.com",
    badge: "7-Role RBAC",
  },
  "custom-api-tooling": {
    imageSrc: "/previews/devtool.svg",
    caption: "devtool-api-proxy",
    badge: "Mock + Notion Sync",
  },
  "tournament-app": {
    imageSrc: "/previews/tournament.svg",
    caption: "tournament-orchestrator",
    badge: "Live Brackets",
  },
  "wordpress-todo-plugin": {
    imageSrc: "/previews/systems.svg",
    caption: "simple-todo-plugin",
    badge: "WP AJAX API",
  },
};

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="bg-[#FAFAFA] border-t border-[#EAEAEA] py-24 md:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4 pb-10">
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-[28px] md:text-[40px] font-medium tracking-[-0.03em] text-[#141414]">
              Selected Work
            </h2>
            <span className="font-mono text-[13px] text-[#5C5C5C] tabular-nums">
              (0{INITIAL_PROJECTS.length})
            </span>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C5C]">
            HOVER ANY PROJECT TITLE TO PREVIEW
          </span>
        </div>

        {/* Editorial Project Rows */}
        <div className="border-t border-[#EAEAEA]">
          {INITIAL_PROJECTS.map((project, idx) => {
            const preview = PREVIEW_MAP[project.id] || {
              imageSrc: "/previews/systems.svg",
              caption: project.title,
              badge: project.category,
            };

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group relative border-b border-[#EAEAEA] hover:bg-white transition-colors duration-150"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6 py-7 px-3 md:px-5">
                  {/* Category */}
                  <div className="lg:col-span-2">
                    <span className="font-mono text-[12.5px] text-[#5C5C5C] tabular-nums">
                      {project.category}
                    </span>
                  </div>

                  {/* Interactive Hover LinkPreview Title */}
                  <div className="lg:col-span-3">
                    <LinkPreview
                      url={`/projects/${project.id}`}
                      isStatic
                      imageSrc={preview.imageSrc}
                      caption={preview.caption}
                      badge={preview.badge}
                      className="font-display text-[24px] md:text-[28px] font-medium tracking-[-0.025em] text-[#141414] underline decoration-[#D4D4D4] group-hover:decoration-[#141414] decoration-2 underline-offset-4 transition-all"
                    >
                      {project.title}
                    </LinkPreview>
                  </div>

                  {/* 1-Line Outcome */}
                  <div className="lg:col-span-3">
                    <p className="font-sans text-[15px] leading-[1.5] text-[#5C5C5C] group-hover:text-[#141414] transition-colors">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Stack Pills + Case Study CTA */}
                  <div className="lg:col-span-4 flex flex-wrap lg:flex-nowrap items-center lg:justify-end gap-2">
                    {project.stack.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full border border-[#EAEAEA] bg-white font-mono text-[11px] text-[#5C5C5C] whitespace-nowrap shrink-0"
                      >
                        {tech}
                      </span>
                    ))}
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-medium text-[#141414] ml-2 group-hover:text-[#D4430C] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Case Study</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
