"use client";

import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export interface CodeTerminalTab {
  label: string;
  filename: string;
  code: string;
  note?: string;
}

interface CodeTerminalProps {
  title?: string;
  tabs: CodeTerminalTab[];
  statusText?: string;
  className?: string;
}

/**
 * Reusable portfolio-themed code terminal with optional file tabs and clipboard copy.
 */
export function CodeTerminal({
  title = "patelmihir@dev",
  tabs,
  statusText = "TypeScript · Production",
  className = "",
}: CodeTerminalProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = tabs[activeIdx] || tabs[0];
  if (!current) return null;

  const lines = current.code.split("\n");

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(current.code).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`rounded-2xl border border-[#262626] bg-[#111111] text-[#EFE5D3] overflow-hidden shadow-[0_20px_50px_-16px_rgba(0,0,0,0.55)] ${className}`}
    >
      {/* Window Header */}
      <div className="px-4 py-3 bg-[#181818] border-b border-[#262626] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-[#A3A3A3] truncate">
            <Terminal className="w-3.5 h-3.5 text-[#D4430C] shrink-0" />
            <span className="truncate">{title}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {tabs.length > 1 ? (
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#111111] border border-[#262626]">
              {tabs.map((tab, i) => (
                <button
                  key={tab.filename}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`px-2.5 py-1.5 rounded-md font-mono text-[11px] transition-colors ${
                    activeIdx === i
                      ? "bg-[#D4430C] text-white font-medium"
                      : "text-[#A3A3A3] hover:text-[#EFE5D3]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          ) : (
            <span className="px-2.5 py-0.5 rounded-md bg-[#111111] border border-[#262626] font-mono text-[11px] text-[#F8D08F]">
              {current.filename}
            </span>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#262626] bg-[#111111] hover:border-[#3E3E3E] font-mono text-[11px] text-[#A3A3A3] hover:text-[#EFE5D3] transition-colors"
            aria-label="Copy snippet"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#3FB950]" />
                <span className="text-[#7EE787]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Body with Line Numbers */}
      <div className="terminal-scroll p-4 sm:p-5 overflow-x-auto font-mono text-[12.5px] sm:text-[13px] leading-[1.65]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/[0.03]">
                <td className="select-none pr-4 text-right text-[#5C5C5C] w-8 align-top tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </td>
                <td className="text-[#EFE5D3] whitespace-pre">{line || " "}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Status Strip */}
      <div className="px-4 py-2.5 bg-[#161616] border-t border-[#262626] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#7A7A7A]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3FB950]" />
          <span>{current.note || statusText}</span>
        </div>
        <span className="text-[#A3A3A3]">{current.filename}</span>
      </div>
    </div>
  );
}
