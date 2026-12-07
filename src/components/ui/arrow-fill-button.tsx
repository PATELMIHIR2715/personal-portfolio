"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export interface ArrowFillButtonProps {
  btnText?: string;
  href?: string;
  className?: string;
  bgColor?: string;
  textColor?: string;
  fillBgColor?: string;
  fillTextColor?: string;
  borderColor?: string;
  external?: boolean;
  icon?: "arrow-right" | "arrow-up-right";
  size?: "md" | "lg";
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
  borderColor = "#141414",
  external = false,
  icon = "arrow-right",
  size = "md",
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

  const IconComponent = icon === "arrow-up-right" ? ArrowUpRight : ArrowRight;
  const enterArrowClass =
    icon === "arrow-up-right"
      ? "-translate-x-[160%] translate-y-[60%]"
      : "-translate-x-[170%] -translate-y-1/2";
  const exitArrowClass =
    icon === "arrow-up-right"
      ? "group-hover:translate-x-[60%] group-hover:-translate-y-[160%] group-data-[pressed=true]:translate-x-[60%] group-data-[pressed=true]:-translate-y-[160%]"
      : "group-hover:translate-x-[70%] group-data-[pressed=true]:translate-x-[70%]";

  const sizeVars =
    size === "lg"
      ? "h-[42px] sm:h-[44px] [--icon-circle:32px] sm:[--icon-circle:34px] [--icon-inset:4px]"
      : "h-[38px] sm:h-[40px] [--icon-circle:28px] sm:[--icon-circle:30px] [--icon-inset:4px]";

  const paddingClasses =
    size === "lg"
      ? "pl-5 pr-[48px] sm:pl-5 sm:pr-[52px]"
      : "pl-4 pr-[44px] sm:pl-4.5 sm:pr-[48px]";

  const sharedClassName = `group relative inline-flex ${sizeVars} w-fit min-w-fit cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[var(--btn-border)] bg-[var(--btn-bg)] ${paddingClasses} whitespace-nowrap font-sans text-[13px] sm:text-[13.5px] font-medium leading-none text-[var(--btn-text)] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--btn-fill-bg)] focus-visible:ring-offset-2 ${className}`;

  const sharedStyle = {
    "--btn-bg": bgColor,
    "--btn-text": textColor,
    "--btn-fill-bg": fillBgColor,
    "--btn-fill-text": fillTextColor,
    "--btn-border": borderColor,
  } as React.CSSProperties;

  const content = (
    <>
      <span className="relative z-1 pb-px">{btnText}</span>

      {/* Expanding circle sweep on hover/tap */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-2 rounded-full bg-[var(--btn-fill-bg)] inset-[var(--icon-inset)_var(--icon-inset)_var(--icon-inset)_calc(100%-var(--icon-inset)-var(--icon-circle))] transition-[inset,background-color] duration-[420ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:inset-0 group-data-[pressed=true]:inset-0"
      />

      {/* Clipped inverted label revealed synchronously with the sweep */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-2 flex items-center justify-center ${paddingClasses} text-[var(--btn-fill-text)] [clip-path:inset(var(--icon-inset)_var(--icon-inset)_var(--icon-inset)_calc(100%-var(--icon-inset)-var(--icon-circle)))] transition-[clip-path,color] duration-[420ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:[clip-path:inset(0_0_0_0)] group-data-[pressed=true]:[clip-path:inset(0_0_0_0)]`}
      >
        <span className="relative z-1 pb-px whitespace-nowrap">{btnText}</span>
      </div>

      {/* Right circular icon badge with sliding dual arrows */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[var(--icon-inset)] top-1/2 z-3 inline-flex h-[var(--icon-circle)] w-[var(--icon-circle)] shrink-0 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-[var(--btn-fill-bg)] text-[var(--btn-fill-text)]"
      >
        <IconComponent
          className={`absolute left-1/2 top-1/2 size-3.5 ${enterArrowClass} scale-0 text-current transition-transform duration-[420ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:-translate-x-1/2 group-hover:-translate-y-1/2 group-hover:scale-100 group-data-[pressed=true]:-translate-x-1/2 group-data-[pressed=true]:-translate-y-1/2 group-data-[pressed=true]:scale-100`}
          strokeWidth={2}
        />
        <IconComponent
          className={`absolute left-1/2 top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 scale-100 text-current transition-transform duration-[420ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none ${exitArrowClass} group-hover:scale-0 group-data-[pressed=true]:scale-0`}
          strokeWidth={2}
        />
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        data-pressed={isPressed ? "true" : "false"}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={sharedClassName}
        style={sharedStyle}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      data-pressed={isPressed ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={sharedClassName}
      style={sharedStyle}
    >
      {content}
    </Link>
  );
}
