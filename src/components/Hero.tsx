"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { INITIAL_PERSONAL_INFO } from "@/data/portfolioData";

const HERO_CARDS = [
  {
    slug: "tournament-app",
    title: "Tournament System",
    tag: "Brackets · Node.js",
    src: "/previews/tournament.svg",
    baseRotate: -12,
    baseY: 28,
    hoverRotate: -3,
    z: "z-10",
    visibility: "hidden sm:block w-[180px] md:w-[216px]",
    overlap: "-mr-8 md:-mr-10",
  },
  {
    slug: "motibhai-amin",
    title: "Motibhai Amin Portal",
    tag: "State Library · RBAC",
    src: "/previews/motibhai.svg",
    baseRotate: -6,
    baseY: 12,
    hoverRotate: -1,
    z: "z-20",
    visibility: "w-[156px] sm:w-[190px] md:w-[228px]",
    overlap: "-mr-6 md:-mr-8",
  },
  {
    slug: "carpool-app",
    title: "CarpoolApp",
    tag: "Redis · BullMQ · WS",
    src: "/previews/carpool.svg",
    baseRotate: 0,
    baseY: 0,
    hoverRotate: 0,
    z: "z-30",
    visibility: "w-[186px] sm:w-[220px] md:w-[254px]",
    overlap: "",
    isCenter: true,
  },
  {
    slug: "custom-api-tooling",
    title: "DevTool API Platform",
    tag: "Proxy · Mock Engine",
    src: "/previews/devtool.svg",
    baseRotate: 6,
    baseY: 12,
    hoverRotate: 1,
    z: "z-20",
    visibility: "w-[156px] sm:w-[190px] md:w-[228px]",
    overlap: "-ml-6 md:-ml-8",
  },
  {
    slug: "wordpress-todo-plugin",
    title: "Config & Plugin Systems",
    tag: "RBAC · Zod · WP",
    src: "/previews/systems.svg",
    baseRotate: 12,
    baseY: 28,
    hoverRotate: 3,
    z: "z-10",
    visibility: "hidden sm:block w-[180px] md:w-[216px]",
    overlap: "-ml-8 md:-ml-10",
    isRightEdge: true,
  },
];

function PixelPlaneBadge() {
  return (
    <motion.div
      initial={{ x: -120, y: 24, opacity: 0, rotate: -18, scale: 0.6 }}
      animate={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] text-[#5C5C5C] font-mono text-[11px] sm:text-[12px] tracking-[0.06em] uppercase"
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4430C] opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4430C]" />
      </span>
      <span>GANDHINAGAR · FULL STACK ENGINEER @ OPENXCELL</span>
    </motion.div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Gentle scroll-linked card fan spread & parallax lift
  const fanSpread = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const fanSpreadNeg = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const fanSpreadMid = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const fanSpreadMidNeg = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const scrollXByIndex = [fanSpreadNeg, fanSpreadMidNeg, undefined, fanSpreadMid, fanSpread];

  return (
    <section
      ref={heroRef}
      className="bg-white pt-14 pb-20 md:pt-20 md:pb-28 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-12">
        <motion.div
          style={{ y: headlineY }}
          className="max-w-[980px] mx-auto text-center flex flex-col items-center gap-6"
        >
          {/* Status Micro-Label */}
          <PixelPlaneBadge />

          {/* Two-Tone Editorial Headline with Inline Sky-Blue Device Chip */}
          <motion.h1
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[36px] leading-[1.08] sm:text-[54px] md:text-[72px] md:leading-[1.05] font-medium tracking-[-0.04em] text-[#141414] text-balance"
          >
            <span className="text-[#8E8E8E]">From</span> sketch{" "}
            <motion.span
              whileHover={{ scale: 1.08, rotate: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className="inline-flex items-center justify-center align-middle mx-1.5 px-3 py-1.5 rounded-2xl bg-[#A6CDF8] border border-[#EAEAEA] shadow-sm -translate-y-1 cursor-default"
              aria-hidden="true"
            >
              <span className="inline-flex items-center gap-1.5 bg-[#141414] rounded-lg px-2.5 py-1.5">
                <span className="w-1.5 h-4 rounded-xs bg-[#F8D08F]" />
                <span className="flex flex-col gap-0.5">
                  <span className="w-6 h-1 rounded-full bg-white/90" />
                  <span className="w-4 h-1 rounded-full bg-white/50" />
                </span>
              </span>
            </motion.span>{" "}
            <span className="text-[#8E8E8E]">to</span> product
            <br className="hidden md:inline" /> shipped{" "}
            <span className="text-[#8E8E8E]">through</span> real code
          </motion.h1>

          {/* Concise Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="font-sans text-[17px] md:text-[19px] leading-[1.55] text-[#5C5C5C] max-w-2xl text-pretty"
          >
            <span className="text-[#141414] font-medium">Mihir Patel</span> designs and
            engineers fast, expressive web interfaces and scalable Node/PostgreSQL
            systems.
          </motion.p>

          {/* Primary & Secondary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-1"
          >
            <Link
              href="/#work"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] text-white font-sans text-[14px] font-medium transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>View Selected Work</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>

            <Link
              href="/blog"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#141414] border border-[#EAEAEA] font-sans text-[14px] font-medium transition-colors duration-150 hover:border-[#141414]"
            >
              <span>Read Engineering Blog</span>
            </Link>

            <a
              href={INITIAL_PERSONAL_INFO.resumePath}
              download="MihirPatel_Resume.docx"
              className="inline-flex items-center justify-center px-5 py-3.5 rounded-full text-[#5C5C5C] hover:text-[#141414] font-mono text-[12px] tracking-wide transition-colors"
            >
              CV.DOCX ↓
            </a>
          </motion.div>
        </motion.div>

        {/* Fanned Arc of 5 Tactile 3:4 Project Preview Cards + Playful Stickers */}
        <div className="relative mt-16 md:mt-24 pt-6 pb-8 flex items-center justify-center">
          <div className="relative flex items-end justify-center w-full max-w-[1140px]">
            {/* Die-cut Sticker 1: Sparkle (top-left) */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -28 }}
              animate={{ opacity: 1, scale: 1, rotate: -12, y: [0, -6, 0] }}
              transition={{
                opacity: { duration: 0.4, delay: 0.6 },
                scale: { type: "spring", stiffness: 260, damping: 16, delay: 0.6 },
                y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="hidden md:flex absolute left-6 -top-4 z-40 w-14 h-14 items-center justify-center pointer-events-none"
              aria-hidden="true"
            >
              <svg viewBox="0 0 64 64" className="w-14 h-14 drop-shadow-md">
                <path
                  d="M32 4 L38 24 L58 32 L38 40 L32 60 L26 40 L6 32 L26 24 Z"
                  fill="#F8D08F"
                  stroke="#FFFFFF"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path
                  d="M32 4 L38 24 L58 32 L38 40 L32 60 L26 40 L6 32 L26 24 Z"
                  fill="#F8D08F"
                  stroke="#141414"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            {HERO_CARDS.map((card, index) => (
              <motion.div
                key={card.slug}
                style={{ x: scrollXByIndex[index] }}
                initial={{ opacity: 0, y: 70, rotate: 0, scale: 0.92 }}
                animate={{
                  opacity: 1,
                  y: card.baseY,
                  rotate: card.baseRotate,
                  scale: 1,
                }}
                whileHover={{
                  y: card.baseY - 20,
                  rotate: 0,
                  scale: 1.04,
                  transition: { type: "spring", stiffness: 280, damping: 20 },
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.12 + index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative ${card.visibility} ${card.overlap} ${card.z} hover:z-40 aspect-[3/4] rounded-3xl bg-white p-2 border border-[#EAEAEA] shadow-card-fan group cursor-pointer`}
              >
                <Link href={`/projects/${card.slug}`} className="block w-full h-full relative rounded-2xl overflow-hidden">
                  <Image
                    src={card.src}
                    alt={`${card.title} preview`}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  {/* Subtle hover caption pill */}
                  <div className="absolute inset-x-2.5 bottom-2.5 px-3 py-2 rounded-xl bg-white/95 backdrop-blur-sm border border-[#EAEAEA] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-between gap-2">
                    <span className="font-sans text-[12px] font-semibold text-[#141414] truncate">
                      {card.title}
                    </span>
                    <span className="font-mono text-[10px] text-[#5C5C5C] shrink-0">
                      ↗
                    </span>
                  </div>
                </Link>

                {/* Die-cut Sticker 2: Lightning Bolt (Center Card) */}
                {card.isCenter && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0, rotate: 20 }}
                    animate={{ opacity: 1, scale: 1, rotate: -6, y: [0, -5, 0] }}
                    transition={{
                      opacity: { duration: 0.4, delay: 0.7 },
                      scale: { type: "spring", stiffness: 260, damping: 16, delay: 0.7 },
                      y: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className="absolute -right-5 -top-5 w-12 h-12 pointer-events-none"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 64 64" className="w-12 h-12 drop-shadow-md">
                      <path
                        d="M36 6 L14 36 H30 L26 58 L50 28 H34 Z"
                        fill="#F4A3EF"
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M36 6 L14 36 H30 L26 58 L50 28 H34 Z"
                        fill="#F4A3EF"
                        stroke="#141414"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                )}

                {/* Die-cut Sticker 3: Smiley (Right Card) */}
                {card.isRightEdge && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, rotate: 12, y: [0, 5, 0] }}
                    transition={{
                      opacity: { duration: 0.4, delay: 0.8 },
                      scale: { type: "spring", stiffness: 260, damping: 16, delay: 0.8 },
                      y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className="hidden md:flex absolute -right-4 -bottom-4 w-12 h-12 pointer-events-none"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 64 64" className="w-12 h-12 drop-shadow-md">
                      <circle
                        cx="32"
                        cy="32"
                        r="24"
                        fill="#A6CDF8"
                        stroke="#FFFFFF"
                        strokeWidth="5"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="24"
                        fill="#A6CDF8"
                        stroke="#141414"
                        strokeWidth="1.8"
                      />
                      <circle cx="24" cy="27" r="2.5" fill="#141414" />
                      <circle cx="40" cy="27" r="2.5" fill="#141414" />
                      <path
                        d="M22 37 C25 43, 39 43, 42 37"
                        fill="none"
                        stroke="#141414"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
