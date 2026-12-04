"use client";

import React from "react";
import { motion } from "framer-motion";

const STICKY_NOTES = [
  {
    bg: "bg-[#F6E37A]",
    rotate: -3,
    offsetY: "",
    quote:
      "“Engineered a 50+ endpoint ride-sharing backend with Redis OTP boarding, BullMQ queues, and real-time Socket.io sync.”",
    initials: "CA",
    title: "CarpoolApp Architecture",
    meta: "PostgreSQL · Prisma · Redis · BullMQ",
  },
  {
    bg: "bg-[#8FC3F2]",
    rotate: 2,
    offsetY: "md:translate-y-4",
    quote:
      "“Digitized Gujarat State Library award scoring across 9 evaluation categories with 7-role RBAC and automated PDF reports.”",
    initials: "MA",
    title: "Motibhai Amin Portal",
    meta: "Live Production · dol-gialib.com",
  },
  {
    bg: "bg-[#F29AD8]",
    rotate: -2,
    offsetY: "",
    quote:
      "“Built config-driven React UI forms, RBAC permission matrices, and an internal API mock proxy platform for engineering teams.”",
    initials: "OX",
    title: "OpenXcell Production UI",
    meta: "React · TypeScript · Node.js",
  },
];

export default function StickyNotesSection() {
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
            The work{" "}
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
            speaks. <span className="text-[#7A7A7A]">Systems scale.</span>
          </h2>
        </motion.div>

        {/* 3 Tactile Square-ish Sticky-Note Cards in Relaxed Tilted Cluster */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1060px] mx-auto items-center">
          {STICKY_NOTES.map((note, idx) => (
            <motion.article
              key={note.title}
              initial={{ opacity: 0, y: 60, rotate: note.rotate * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: note.rotate }}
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
              className={`min-h-[290px] flex flex-col justify-between p-8 rounded-sm ${note.bg} sticky-paper-grain text-[#161616] shadow-sticky ${note.offsetY} cursor-default`}
            >
              <p className="font-sans text-[18px] leading-[1.38] font-medium text-[#161616] text-pretty">
                {note.quote}
              </p>

              <footer className="flex items-center gap-3.5 pt-8">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#161616] text-[#EFE5D3] font-mono text-[12px] font-semibold shrink-0">
                  {note.initials}
                </span>
                <div>
                  <p className="font-sans text-[14px] font-semibold text-[#161616]">
                    {note.title}
                  </p>
                  <p className="font-mono text-[12px] text-[#161616]/75">
                    {note.meta}
                  </p>
                </div>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
