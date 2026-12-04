"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface FlowButtonProps {
  text?: string;
  href?: string;
  variant?: "light" | "dark-accent";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  ariaLabel?: string;
}

export function FlowButton({
  text = "Modern Button",
  href,
  variant = "light",
  className = "",
  onClick,
  ariaLabel,
}: FlowButtonProps) {
  const [pressed, setPressed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPressed(true);
  };

  const clearPress = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setPressed(false);
      timerRef.current = null;
    }, 550);
  };

  const isDarkAccent = variant === "dark-accent";

  const themeClasses = isDarkAccent
    ? "border-[#D4430C]/75 text-[#EFE5D3] hover:border-transparent hover:text-white data-[pressed=true]:border-transparent data-[pressed=true]:text-white focus-visible:ring-[#D4430C]"
    : "border-[#333333]/40 text-[#141414] hover:border-transparent hover:text-white data-[pressed=true]:border-transparent data-[pressed=true]:text-white focus-visible:ring-[#141414]";

  const circleBg = isDarkAccent ? "bg-[#D4430C]" : "bg-[#141414]";
  const arrowRestStroke = isDarkAccent ? "stroke-[#D4430C]" : "stroke-[#141414]";

  const baseClass = `group relative inline-flex items-center justify-center gap-1 overflow-hidden rounded-[100px] border-[1.5px] bg-transparent px-9 py-3.5 text-[14px] font-semibold leading-none whitespace-nowrap cursor-pointer transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:rounded-[12px] data-[pressed=true]:rounded-[12px] active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none ${themeClasses} ${className}`;

  const inner = (
    <>
      {/* Left arrow (arr-2) */}
      <ArrowRight
        aria-hidden="true"
        className={`pointer-events-none absolute w-4 h-4 left-[-25%] fill-none z-[9] ${arrowRestStroke} group-hover:left-4 group-hover:stroke-white group-data-[pressed=true]:left-4 group-data-[pressed=true]:stroke-white transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none`}
      />

      {/* Text */}
      <span className="relative z-[2] -translate-x-3 group-hover:translate-x-3 group-data-[pressed=true]:translate-x-3 transition-all duration-[800ms] ease-out motion-reduce:transition-none">
        {text}
      </span>

      {/* Expanding circle */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 ${circleBg} rounded-full opacity-0 group-hover:w-[260px] group-hover:h-[260px] group-hover:opacity-100 group-data-[pressed=true]:w-[260px] group-data-[pressed=true]:h-[260px] group-data-[pressed=true]:opacity-100 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] motion-reduce:transition-none`}
      />

      {/* Right arrow (arr-1) */}
      <ArrowRight
        aria-hidden="true"
        className={`pointer-events-none absolute w-4 h-4 right-4 fill-none z-[9] ${arrowRestStroke} group-hover:right-[-25%] group-hover:stroke-white group-data-[pressed=true]:right-[-25%] group-data-[pressed=true]:stroke-white transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none`}
      />
    </>
  );

  if (href) {
    const isExternalProtocol =
      href.startsWith("mailto:") || href.startsWith("http://") || href.startsWith("https://");

    if (isExternalProtocol || href.startsWith("#")) {
      return (
        <a
          href={href}
          aria-label={ariaLabel}
          onClick={onClick}
          data-pressed={pressed ? "true" : "false"}
          onPointerDown={handlePointerDown}
          onPointerUp={clearPress}
          onPointerCancel={clearPress}
          className={baseClass}
        >
          {inner}
        </a>
      );
    }

    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        onClick={onClick}
        data-pressed={pressed ? "true" : "false"}
        onPointerDown={handlePointerDown}
        onPointerUp={clearPress}
        onPointerCancel={clearPress}
        className={baseClass}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      data-pressed={pressed ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onPointerUp={clearPress}
      onPointerCancel={clearPress}
      className={baseClass}
    >
      {inner}
    </button>
  );
}
