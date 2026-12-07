"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DEFAULT_ENGINEERING_NOTES } from "@/lib/cms/defaults";
import type { EngineeringNoteRecord } from "@/lib/cms/types";

export default function StickyNotesSection({
  notes = DEFAULT_ENGINEERING_NOTES,
}: {
  notes?: EngineeringNoteRecord[];
}) {
  return (
    <section
      id="notes"
      className="bg-black text-white py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        {/* Centered two-tone headline with overlapping circular badges */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-[820px] mx-auto text-center mb-16 md:mb-20"
        >
          <h2 className="font-display text-[32px] sm:text-[46px] md:text-[56px] leading-[1.08] font-medium tracking-[-0.035em] text-white text-balance">
            Engineering{" "}
            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.15 }}
              className="inline-flex items-center align-middle mx-1.5 -space-x-2"
              aria-hidden="true"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F8D08F] text-[#141414] font-mono text-[12px] font-bold border-2 border-black">
                ✦
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#A6CDF8] text-[#141414] font-mono text-[11px] font-bold border-2 border-black -rotate-6">
                UI
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F4A3EF] text-[#141414] font-mono text-[11px] font-bold border-2 border-black rotate-6">
                API
              </span>
            </motion.span>{" "}
            notes. <span className="text-[#7A7A7A]">Built for scale.</span>
          </h2>
        </motion.div>

        {/* 3 Tactile Architecture Field Notes in Relaxed Tilted Cluster */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1060px] mx-auto items-center">
          {notes.map((note, idx) => (
            <motion.article
              key={note.id || note.title}
              initial={{ opacity: 0, y: 60, rotate: note.rotateDeg * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: note.rotateDeg }}
              whileHover={{
                rotate: 0,
                y: -8,
                scale: 1.02,
                transition: { type: "spring", stiffness: 280, damping: 18 },
              }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`min-h-[290px] flex flex-col justify-between p-8 rounded-sm ${note.bgClass} sticky-paper-grain text-[#161616] shadow-sticky ${note.offsetYClass}`}
            >
              <div className="space-y-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#161616]/10 border border-[#161616]/15 font-mono text-[10.5px] uppercase tracking-[0.06em] font-semibold text-[#161616]">
                  {note.tag}
                </span>
                <p className="font-sans text-[17px] leading-[1.42] font-medium text-[#161616] text-pretty">
                  {note.summary}
                </p>
              </div>

              <footer className="flex items-end justify-between gap-3 pt-8 border-t border-[#161616]/10 mt-6">
                <div className="min-w-0">
                  <p className="font-sans text-[14.5px] font-semibold text-[#161616]">
                    {note.title}
                  </p>
                  <p className="font-mono text-[11.5px] text-[#161616]/75 whitespace-nowrap truncate">
                    {note.meta}
                  </p>
                </div>
                <Link
                  href={note.href}
                  aria-label={`Read more about ${note.title}`}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#161616] text-[#EFE5D3] hover:scale-105 transition-transform shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
