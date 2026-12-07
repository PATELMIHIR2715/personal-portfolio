"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, FileText } from "lucide-react";
import { INITIAL_PERSONAL_INFO } from "@/data/portfolioData";
import { StickerTrail } from "@/components/ui/sticker-trail";
import { FlowButton } from "@/components/ui/flow-button";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(INITIAL_PERSONAL_INFO.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#111111] text-[#EFE5D3] overflow-hidden border-t border-[#202020]"
    >
      <StickerTrail
        size={0.78}
        life={1.0}
        density={0.85}
        autopilot={true}
        className="pt-28 pb-12"
      >
        <div className="relative max-w-[1280px] mx-auto px-6 md:px-12">
          {/* Interactive hint pill */}
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181818]/90 border border-[#262626] font-mono text-[11px] uppercase tracking-[0.06em] text-[#A3A3A3]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F6E37A]" />
              <span>Move or click anywhere to drop stickers</span>
            </span>
          </div>

          {/* Centered Contact Hero */}
          <div
            data-trail-ignore="true"
            className="relative z-20 max-w-[780px] mx-auto text-center flex flex-col items-center gap-6 pb-20"
          >
            <h2 className="font-display text-[38px] sm:text-[56px] md:text-[72px] leading-[1.04] font-medium tracking-[-0.04em] text-[#EFE5D3] text-balance">
              Let’s build something memorable.
            </h2>
            <p className="font-sans text-[17px] md:text-[19px] leading-[1.55] text-[#A3A3A3] max-w-xl text-pretty">
              Open to full-time Full Stack &amp; Backend engineering roles (India / Remote) and ambitious web products.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <FlowButton
                text="Get in Touch"
                href={`mailto:${INITIAL_PERSONAL_INFO.email}`}
                variant="dark-accent"
                className="py-4 px-10 text-[15px] bg-[#111111]"
              />

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full border border-[#2E2E2E] bg-[#181818] text-[#EFE5D3] font-mono text-[13px] transition-colors hover:border-[#EFE5D3]"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-[#A3A3A3]" />
                )}
                <span>
                  {copied ? "Copied to clipboard" : INITIAL_PERSONAL_INFO.email}
                </span>
              </button>

              <a
                href={INITIAL_PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full border border-[#2E2E2E] bg-[#181818] text-[#EFE5D3] font-mono text-[13px] transition-colors hover:border-[#EFE5D3]"
              >
                <FileText className="w-4 h-4 text-[#D4430C]" aria-hidden="true" />
                <span>Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Clean Bottom Bar */}
          <div className="border-t border-[#262626] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-mono text-[12px] text-[#A3A3A3]">
              © 2026 MIHIR PATEL · GANDHINAGAR / AHMEDABAD
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={INITIAL_PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center py-2 -my-2 font-mono text-[12px] text-[#A3A3A3] hover:text-[#EFE5D3] transition-colors"
              >
                GitHub
              </a>
              <a
                href={INITIAL_PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center py-2 -my-2 font-mono text-[12px] text-[#A3A3A3] hover:text-[#EFE5D3] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={INITIAL_PERSONAL_INFO.codechef}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center py-2 -my-2 font-mono text-[12px] text-[#A3A3A3] hover:text-[#EFE5D3] transition-colors"
              >
                CodeChef
              </a>
              <a
                href={INITIAL_PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center py-2 -my-2 font-mono text-[12px] text-[#A3A3A3] hover:text-[#EFE5D3] transition-colors"
              >
                LeetCode
              </a>
              <a
                href={INITIAL_PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center py-2 -my-2 font-mono text-[12px] text-[#EFE5D3] hover:text-[#D4430C] transition-colors"
              >
                Resume
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center py-2 -my-2 font-mono text-[12px] text-[#A3A3A3] hover:text-[#EFE5D3] transition-colors"
              >
                Blog
              </Link>
            </div>
          </div>
        </div>
      </StickerTrail>
    </footer>
  );
}
