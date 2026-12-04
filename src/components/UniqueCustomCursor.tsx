"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function UniqueCustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovered(Boolean(target.closest("button, a, input, textarea, select, [role='button'], .interactive")));
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  const spring = isReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, damping: 28, stiffness: 360, mass: 0.24 };

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full border border-orange-300/80 mix-blend-difference"
        animate={{
          x: mousePosition.x - (isHovered ? 26 : 18),
          y: mousePosition.y - (isHovered ? 26 : 18),
          scale: isClicking ? 0.72 : 1,
          width: isHovered ? 52 : 36,
          height: isHovered ? 52 : 36,
          backgroundColor: isHovered ? "rgba(255, 122, 26, 0.18)" : "rgba(255, 255, 255, 0.02)",
        }}
        transition={spring}
      >
        {isHovered && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="h-1.5 w-1.5 rounded-full bg-orange-300 shadow-lg shadow-orange-500/50"
          />
        )}
      </motion.div>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-orange-300 shadow-[0_0_18px_rgba(255,122,26,0.8)]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovered ? 0 : isClicking ? 2 : 1,
        }}
        transition={isReducedMotion ? { duration: 0 } : { type: "spring", damping: 35, stiffness: 450, mass: 0.1 }}
      />
    </>
  );
}
