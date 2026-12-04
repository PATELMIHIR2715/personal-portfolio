"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface ArrowFillButtonProps {
  btnText?: string;
  href?: string;
  className?: string;
  bgColor?: string;
  textColor?: string;
  fillBgColor?: string;
  fillTextColor?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function ArrowFillButton({
  btnText = "Say hello",
  href = "/#contact",
  className = "",
  bgColor = "#141414",
  textColor = "#FFFFFF",
  fillBgColor = "#FFFFFF",
  fillTextColor = "#141414",
  onClick,
}: ArrowFillButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const releaseTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (releaseTimeoutRef.current) {
        window.clearTimeout(releaseTimeoutRef.current);
      }
    };
  }, []);

  const clearPressedState = () => {
    if (releaseTimeoutRef.current) {
      window.clearTimeout(releaseTimeoutRef.current);
    }
    releaseTimeoutRef.current = window.setTimeout(() => {
      setIsPressed(false);
      releaseTimeoutRef.current = null;
    }, 420);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === "mouse") return;
    if (releaseTimeoutRef.current) {
      window.clearTimeout(releaseTimeoutRef.current);
      releaseTimeoutRef.current = null;
    }
    setIsPressed(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === "mouse") return;
    clearPressedState();
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      data-pressed={isPressed ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`group relative inline-flex h-[38px] sm:h-[40px] w-fit min-w-fit cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#141414] bg-[var(--btn-bg)] pl-4 pr-[44px] sm:pl-4.5 sm:pr-[48px] whitespace-nowrap font-sans text-[13px] sm:text-[13.5px] font-medium leading-none text-[var(--btn-text)] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2 [--icon-circle:28px] sm:[--icon-circle:30px] [--icon-inset:4px] ${className}`}
      style={
        {
          "--btn-bg": bgColor,
          "--btn-text": textColor,
          "--btn-fill-bg": fillBgColor,
          "--btn-fill-text": fillTextColor,
        } as React.CSSProperties
      }
    >
      <span className="relative z-1 pb-px">{btnText}</span>

      {/* Expanding circle sweep (Look A: White fills across Black pill on hover/tap) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-2 rounded-full bg-[var(--btn-fill-bg)] inset-[var(--icon-inset)_var(--icon-inset)_var(--icon-inset)_calc(100%-var(--icon-inset)-var(--icon-circle))] transition-[inset,background-color] duration-[420ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:inset-0 group-data-[pressed=true]:inset-0"
      />

      {/* Clipped inverted label revealed synchronously with the sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-2 flex items-center pl-4 pr-[44px] sm:pl-4.5 sm:pr-[48px] text-[var(--btn-fill-text)] [clip-path:inset(var(--icon-inset)_var(--icon-inset)_var(--icon-inset)_calc(100%-var(--icon-inset)-var(--icon-circle)))] transition-[clip-path,color] duration-[420ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:[clip-path:inset(0_0_0_0)] group-data-[pressed=true]:[clip-path:inset(0_0_0_0)]"
      >
        <span className="relative z-1 pb-px whitespace-nowrap">{btnText}</span>
      </div>

      {/* Right circular icon badge with sliding dual arrows */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[var(--icon-inset)] top-1/2 z-3 inline-flex h-[var(--icon-circle)] w-[var(--icon-circle)] shrink-0 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-[var(--btn-fill-bg)] text-[var(--btn-fill-text)]"
      >
        <ArrowRight
          className="absolute left-1/2 top-1/2 size-3.5 -translate-x-[170%] -translate-y-1/2 scale-0 text-current transition-transform duration-[420ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:-translate-x-1/2 group-hover:scale-100 group-data-[pressed=true]:-translate-x-1/2 group-data-[pressed=true]:scale-100"
          strokeWidth={2}
        />
        <ArrowRight
          className="absolute left-1/2 top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 scale-100 text-current transition-transform duration-[420ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:translate-x-[70%] group-hover:scale-0 group-data-[pressed=true]:translate-x-[70%] group-data-[pressed=true]:scale-0"
          strokeWidth={2}
        />
      </span>
    </Link>
  );
}
