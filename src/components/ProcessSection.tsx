"use client";

import React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  INITIAL_EXPERIENCES,
  INITIAL_EDUCATION,
  INITIAL_PERSONAL_INFO,
  INITIAL_SKILL_CATEGORIES,
} from "@/data/portfolioData";
import { FileText } from "lucide-react";
import { LinkPreview } from "@/components/ui/link-preview";

type Capability = {
  sticker: string;
  stickerBg: string;
  glowRgb: string;
  borderHover: string;
  stickerRotateClass: string;
  stickerBaseRotate: number;
  align: string;
  title: string;
  description: string;
};

const CAPABILITIES: Capability[] = [
  {
    sticker: "Motion with intent",
    stickerBg: "bg-[#F4A3EF]",
    glowRgb: "244, 163, 239",
    borderHover: "hover:border-[#F4A3EF]/40",
    stickerRotateClass: "-rotate-3",
    stickerBaseRotate: -3,
    align: "self-start",
    title: "Frontend & Motion",
    description:
      "React.js, Next.js, TypeScript, Framer Motion & Lenis — config-driven UI systems built for 60fps clarity and accessibility.",
  },
  {
    sticker: "Every frame counts",
    stickerBg: "bg-[#F8D08F]",
    glowRgb: "248, 208, 143",
    borderHover: "hover:border-[#F8D08F]/40",
    stickerRotateClass: "rotate-3",
    stickerBaseRotate: 3,
    align: "self-end",
    title: "Full-Stack Systems",
    description:
      "Node.js, PostgreSQL, Prisma, Redis, BullMQ & Socket.io — fine-grained RBAC engines, background queues, and resilient APIs.",
  },
  {
    sticker: "Built to ship",
    stickerBg: "bg-[#A6CDF8]",
    glowRgb: "166, 205, 248",
    borderHover: "hover:border-[#A6CDF8]/40",
    stickerRotateClass: "-rotate-2",
    stickerBaseRotate: -2,
    align: "self-start",
    title: "Competitive Craft",
    description:
      "600+ DSA problems solved, CodeChef 2★ (1410), and GTU Rank 531 state-wide — bringing algorithmic rigor to production code.",
  },
];

function useCardPointer(maxTilt = 4) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);

  const rotateX = useSpring(rawTiltX, { stiffness: 260, damping: 22 });
  const rotateY = useSpring(rawTiltY, { stiffness: 260, damping: 22 });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseX.set(px);
    mouseY.set(py);

    if (!prefersReduced && maxTilt > 0) {
      const nx = (px / rect.width - 0.5) * 2;
      const ny = (py / rect.height - 0.5) * 2;
      rawTiltX.set(-ny * maxTilt);
      rawTiltY.set(nx * maxTilt);
    }
  };

  const onMouseLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  return { mouseX, mouseY, rotateX, rotateY, onMouseMove, onMouseLeave };
}

function CapabilityCard({ cap, idx }: { cap: Capability; idx: number }) {
  const [hovered, setHovered] = React.useState(false);
  const { mouseX, mouseY, rotateX, rotateY, onMouseMove, onMouseLeave } =
    useCardPointer(3.5);
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(${cap.glowRgb}, 0.13), transparent 72%)`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      whileHover={{ y: -4 }}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        onMouseLeave();
      }}
      className={`group relative h-full rounded-2xl bg-[#181818] border border-[#262626] p-8 flex flex-col justify-between gap-8 ${cap.borderHover} transition-colors duration-300 shadow-sm hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)]`}
    >
      {/* Mouse-tracking spotlight layer */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          background: spotlight,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Interactive pastel sticker */}
      <motion.span
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        animate={
          hovered
            ? { y: -4, scale: 1.06, rotate: 0 }
            : { y: 0, scale: 1, rotate: cap.stickerBaseRotate }
        }
        transition={{
          type: "spring",
          stiffness: 320,
          damping: 18,
          delay: hovered ? 0 : 0.15 + idx * 0.1,
        }}
        className={`relative z-10 inline-flex ${cap.align} items-center px-3.5 py-1.5 rounded-full ${cap.stickerBg} text-[#141414] font-mono text-[12px] font-medium shadow-sticker ${cap.stickerRotateClass} -mt-12 border-2 border-[#111111]`}
      >
        {cap.sticker}
      </motion.span>

      <div className="relative z-10">
        <h3 className="font-display text-[22px] font-medium tracking-[-0.02em] text-[#EFE5D3] mb-2.5 group-hover:text-white transition-colors">
          {cap.title}
        </h3>
        <p className="font-sans text-[15.5px] leading-[1.6] text-[#A3A3A3] group-hover:text-[#C8C8C8] transition-colors">
          {cap.description}
        </p>
      </div>
    </motion.article>
  );
}

function EducationCard({
  edu,
}: {
  edu: (typeof INITIAL_EDUCATION)[number];
}) {
  const [hovered, setHovered] = React.useState(false);
  const { mouseX, mouseY, rotateX, rotateY, onMouseMove, onMouseLeave } =
    useCardPointer(2.5);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(248, 208, 143, 0.11), transparent 72%)`;

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        onMouseLeave();
      }}
      className="group relative p-5 rounded-2xl bg-[#181818] border border-[#262626] hover:border-[#F8D08F]/35 transition-colors duration-300 space-y-2 overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
      />
      <div className="relative z-10 font-mono text-[11px] text-[#7A7A7A]">
        {edu.period}
      </div>
      <div className="relative z-10 font-display text-[17px] font-medium text-[#EFE5D3] group-hover:text-white transition-colors">
        {edu.degree}
      </div>
      <div className="relative z-10 font-sans text-[13.5px] text-[#A3A3A3]">
        {edu.institution}
      </div>
      <div className="relative z-10 pt-1 font-mono text-[12px] text-[#F8D08F]">
        {edu.grade}
        {edu.rank ? ` · ${edu.rank}` : ""}
      </div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const prefersReduced = useReducedMotion();
  const pxRaw = useMotionValue(0);
  const pyRaw = useMotionValue(0);
  const px2Raw = useMotionValue(0);
  const py2Raw = useMotionValue(0);

  const ring1X = useSpring(pxRaw, { stiffness: 90, damping: 24 });
  const ring1Y = useSpring(pyRaw, { stiffness: 90, damping: 24 });
  const ring2X = useSpring(px2Raw, { stiffness: 70, damping: 26 });
  const ring2Y = useSpring(py2Raw, { stiffness: 70, damping: 26 });

  const handleSectionMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pxRaw.set(nx * 24);
    pyRaw.set(ny * 24);
    px2Raw.set(nx * -38);
    py2Raw.set(ny * -38);
  };

  const handleSectionLeave = () => {
    pxRaw.set(0);
    pyRaw.set(0);
    px2Raw.set(0);
    py2Raw.set(0);
  };

  return (
    <section
      id="process"
      onMouseMove={handleSectionMove}
      onMouseLeave={handleSectionLeave}
      className="scroll-mt-20 sm:scroll-mt-24 relative bg-[#111111] text-[#EFE5D3] py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle concentric hairline rings with mouse-driven depth parallax */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          style={{ x: ring1X, y: ring1Y }}
          animate={{ scale: [1, 1.03, 1], opacity: [0.06, 0.1, 0.06] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="w-[520px] h-[520px] rounded-full border border-white/10"
        />
        <motion.div
          style={{ x: ring2X, y: ring2Y }}
          animate={{ scale: [1.02, 0.99, 1.02], opacity: [0.05, 0.09, 0.05] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-[840px] h-[840px] rounded-full border border-white/10"
        />
        <motion.div
          style={{ x: ring1X, y: ring1Y }}
          className="absolute w-[1160px] h-[1160px] rounded-full border border-white/[0.05]"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-12">
        {/* Large expressive two-tone statement */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[960px] mb-16 md:mb-20"
        >
          <h2 className="font-display text-[34px] sm:text-[48px] md:text-[56px] leading-[1.08] font-medium tracking-[-0.035em] text-[#EFE5D3] text-balance">
            Crafting systems <span className="text-[#7A7A7A]">that feel</span>{" "}
            effortless —
          </h2>
        </motion.div>

        {/* 3-Column Architectural Breakdown with Popping Pastel Studio Stickers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch pt-4">
          {CAPABILITIES.map((cap, idx) => (
            <CapabilityCard key={cap.title} cap={cap} idx={idx} />
          ))}
        </div>

        {/* Scannable Technical Stack Matrix */}
        <div className="mt-10 pt-8 border-t border-[#202020]">
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A] mb-4">
            TECHNICAL STACK &amp; SYSTEMS TOOLING
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INITIAL_SKILL_CATEGORIES.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl bg-[#161616] border border-[#242424] p-4 space-y-2.5"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#EFE5D3]/80">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-2 py-0.5 rounded-full bg-[#1E1E1E] border border-[#2B2B2B] font-mono text-[11px] text-[#B5B5B5]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-16 border-t border-[#262626]" />

        {/* About, Experience & Education Editorial Block */}
        <div id="about" className="scroll-mt-24 sm:scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
          {/* Left Narrative + Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#7A7A7A]">
              ABOUT & BACKGROUND
            </span>
            <h3 className="font-display text-[28px] sm:text-[34px] leading-[1.15] font-medium tracking-[-0.03em] text-[#EFE5D3]">
              Building production web apps at{" "}
              <LinkPreview
                url="https://www.openxcell.com"
                isExternal
                isStatic
                aspect="landscape"
                imageSrc="/previews/openxcell.svg"
                caption="openxcell.com"
                badge="Full Stack Role"
                className="underline decoration-[#D4430C] decoration-2 underline-offset-4 hover:text-white"
              >
                OpenXcell
              </LinkPreview>{" "}
              with clean systems design.
            </h3>
            <p className="font-sans text-[15.5px] leading-[1.65] text-[#A3A3A3]">
              {INITIAL_PERSONAL_INFO.longAbout}
            </p>

            {/* Clean Metric Trio */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#262626]">
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="cursor-default"
              >
                <div className="font-display text-[28px] font-medium text-[#EFE5D3] tabular-nums">
                  {INITIAL_PERSONAL_INFO.yearsExp}
                </div>
                <div className="font-mono text-[11px] text-[#7A7A7A] uppercase mt-1">
                  Years Hands-On
                </div>
              </motion.div>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="cursor-default"
              >
                <div className="font-display text-[28px] font-medium text-[#EFE5D3] tabular-nums">
                  {INITIAL_PERSONAL_INFO.dsaSolved}
                </div>
                <div className="font-mono text-[11px] text-[#7A7A7A] uppercase mt-1">
                  DSA Solved
                </div>
              </motion.div>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="cursor-default"
              >
                <div className="font-display text-[28px] font-medium text-[#F6E37A] tabular-nums">
                  1410
                </div>
                <div className="font-mono text-[11px] text-[#7A7A7A] uppercase mt-1">
                  CodeChef 2★
                </div>
              </motion.div>
            </div>

            <div className="pt-2">
              <a
                href={INITIAL_PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EFE5D3] text-[#141414] font-sans text-[13.5px] font-medium hover:bg-white transition-colors"
              >
                <FileText className="w-4 h-4 text-[#D4430C]" aria-hidden="true" />
                <span>View Resume (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Right Experience & Education Timeline */}
          <div className="lg:col-span-7 space-y-10">
            {/* Experience */}
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#7A7A7A] mb-5">
                EXPERIENCE
              </div>
              <div className="border-t border-[#262626]">
                {INITIAL_EXPERIENCES.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group relative py-5 px-3 -mx-3 rounded-xl border-b border-[#262626] flex flex-col sm:flex-row sm:items-start justify-between gap-3 hover:bg-[#171717]/90 transition-colors duration-200"
                  >
                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute left-0 top-5 bottom-5 w-[2px] rounded-full bg-[#D4430C] scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-250"
                    />
                    <div className="space-y-2 max-w-xl sm:pl-2 transition-transform duration-200 group-hover:translate-x-1">
                      <div className="font-display text-[18px] font-medium text-[#EFE5D3] group-hover:text-white transition-colors">
                        {exp.role}{" "}
                        <span className="text-[#7A7A7A] group-hover:text-[#A3A3A3] transition-colors">
                          · {exp.company}
                        </span>
                      </div>
                      <ul className="space-y-1.5">
                        {exp.description.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 font-sans text-[13.5px] leading-[1.55] text-[#A3A3A3] group-hover:text-[#C8C8C8] transition-colors"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1 h-1 rounded-full bg-[#D4430C] shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-full bg-[#1C1C1C] border border-[#2B2B2B] font-mono text-[10.5px] text-[#9E9E9E]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="font-mono text-[12px] text-[#7A7A7A] group-hover:text-[#A3A3A3] shrink-0 sm:text-right transition-colors">
                      <div>{exp.period}</div>
                      <div className="text-[11px] text-[#5C5C5C] mt-0.5">
                        {exp.location}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="font-mono text-[12px] uppercase tracking-[0.08em] text-[#7A7A7A] mb-5">
                EDUCATION
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {INITIAL_EDUCATION.map((edu) => (
                  <EducationCard key={edu.degree} edu={edu} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
