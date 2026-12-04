"use client";

import React from "react";
import { CodeTerminal } from "@/components/ui/code-terminal";

interface Props {
  content: string;
}

type Block =
  | { kind: "code"; lang: string; code: string }
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "hr" }
  | { kind: "ol"; items: string[] }
  | { kind: "ul"; items: string[] }
  | { kind: "p"; text: string };

/**
 * Parse markdown line-by-line so blank lines inside ``` fenced code blocks
 * never split a code snippet across paragraphs.
 */
function parseMarkdownBlocks(content: string): Block[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block (preserves internal blank lines)
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim().startsWith("```")) {
        i++;
      }
      blocks.push({
        kind: "code",
        lang,
        code: codeLines.join("\n").replace(/^\n+|\n+$/g, ""),
      });
      continue;
    }

    if (trimmed === "---") {
      blocks.push({ kind: "hr" });
      i++;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      blocks.push({ kind: "h3", text: trimmed.slice(4).trim() });
      i++;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push({ kind: "h2", text: trimmed.slice(3).trim() });
      i++;
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({ kind: "ol", items });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push({ kind: "ul", items });
      continue;
    }

    // Paragraph lines until blank line or structural block
    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur.startsWith("```") ||
        cur === "---" ||
        cur.startsWith("### ") ||
        cur.startsWith("## ") ||
        /^\d+\.\s+/.test(cur) ||
        /^[-*]\s+/.test(cur)
      ) {
        break;
      }
      paraLines.push(cur);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ kind: "p", text: paraLines.join(" ") });
    }
  }

  return blocks;
}

export default function MarkdownRenderer({ content }: Props) {
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className="space-y-6 text-[#3A3A3A] leading-[1.72] text-[15.5px] sm:text-[16.5px]">
      {blocks.map((block, idx) => {
        if (block.kind === "code") {
          const label = block.lang ? block.lang.toUpperCase() : "ARCHITECTURE";
          const ext =
            block.lang === "typescript"
              ? "ts"
              : block.lang === "javascript"
                ? "js"
                : block.lang || "txt";
          const filename =
            block.lang === "" ? "architecture.txt" : `snippet.${ext}`;

          return (
            <CodeTerminal
              key={idx}
              className="my-7"
              title={`mihir@blog · ${label}`}
              statusText={`${label} · Engineering Note`}
              tabs={[{ label, filename, code: block.code }]}
            />
          );
        }

        if (block.kind === "h3") {
          return (
            <h3
              key={idx}
              className="text-[21px] sm:text-[24px] font-semibold font-display tracking-[-0.02em] text-[#141414] pt-4 pb-2 border-b border-[#EAEAEA]"
            >
              {block.text}
            </h3>
          );
        }

        if (block.kind === "h2") {
          return (
            <h2
              key={idx}
              className="text-[24px] sm:text-[28px] font-semibold font-display tracking-[-0.025em] text-[#141414] pt-6 pb-2 border-b border-[#EAEAEA]"
            >
              {block.text}
            </h2>
          );
        }

        if (block.kind === "hr") {
          return <hr key={idx} className="my-8 border-[#EAEAEA]" />;
        }

        if (block.kind === "ol") {
          return (
            <ol
              key={idx}
              className="space-y-3 pl-5 list-decimal marker:font-mono marker:text-[#D4430C] marker:font-semibold"
            >
              {block.items.map((item, i) => (
                <li key={i} className="pl-1.5 text-[#3A3A3A] leading-[1.68]">
                  {parseInlineFormatting(item)}
                </li>
              ))}
            </ol>
          );
        }

        if (block.kind === "ul") {
          return (
            <ul
              key={idx}
              className="space-y-2.5 pl-5 list-disc marker:text-[#D4430C]"
            >
              {block.items.map((item, i) => (
                <li key={i} className="pl-1.5 text-[#3A3A3A] leading-[1.68]">
                  {parseInlineFormatting(item)}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-[#3A3A3A] leading-[1.72]">
            {parseInlineFormatting(block.text)}
          </p>
        );
      })}
    </div>
  );
}

function parseInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#141414]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded text-[12.5px] font-mono bg-[#FAFAFA] text-[#D4430C] border border-[#EAEAEA]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
