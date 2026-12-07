"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { DEFAULT_PROJECTS } from "@/lib/cms/defaults";
import type { ProjectRecord } from "@/lib/cms/types";
import { LinkPreview } from "@/components/ui/link-preview";

export default function SelectedWork({
  projects = DEFAULT_PROJECTS,
}: {
  projects?: ProjectRecord[];
}) {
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
              ({String(projects.length).padStart(2, "0")})
            </span>
          </div>
          <span className="hidden lg:inline font-mono text-[11px] uppercase tracking-[0.06em] text-[#5C5C5C]">
            HOVER ANY PROJECT TITLE TO PREVIEW
          </span>
        </div>

        {/* Editorial Project Rows */}
        <div className="border-t border-[#EAEAEA]">
          {projects.map((project, idx) => {
            const preview = project.preview || {
              imageSrc: "/previews/systems.png",
              hoverSrc: "/previews/hover-systems.png",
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
                  {/* Compact Touch Preview Thumbnail (< lg screens where hover is unavailable) */}
                  <Link
                    href={`/projects/${project.id}`}
                    className="lg:hidden relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#EAEAEA] bg-[#141414]"
                    aria-label={`Preview ${project.title}`}
                  >
                    <Image
                      src={preview.hoverSrc || preview.imageSrc}
                      alt={`${project.title} preview`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </Link>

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
                      aspect="landscape"
                      imageSrc={preview.hoverSrc}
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

                  {/* Stack Pills + Direct Proof Links + Case Study CTA */}
                  <div className="lg:col-span-4 flex flex-wrap lg:flex-nowrap items-center lg:justify-end gap-2">
                    {project.stack.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full border border-[#EAEAEA] bg-white font-mono text-[11px] text-[#5C5C5C] whitespace-nowrap shrink-0"
                      >
                        {tech}
                      </span>
                    ))}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit live deployment for ${project.title}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#D4430C]/30 bg-white font-mono text-[11px] font-medium text-[#D4430C] hover:bg-[#D4430C] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View source repository for ${project.title}`}
                        title="GitHub Repository"
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[#EAEAEA] bg-white text-[#5C5C5C] hover:border-[#141414] hover:text-[#141414] transition-colors shrink-0"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 py-2 -my-2 px-1 font-sans text-[13.5px] font-medium text-[#141414] ml-1.5 group-hover:text-[#D4430C] transition-colors whitespace-nowrap shrink-0"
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
