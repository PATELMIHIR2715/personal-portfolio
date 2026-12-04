"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Notes", href: "/#notes" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  const isRouteActive = (href: string) => {
    if (href === "/blog") return pathname === "/blog" || pathname.startsWith("/blog/");
    if (href === "/#work") return pathname.startsWith("/projects/");
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#EAEAEA]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 min-h-[64px] flex items-center justify-between gap-6">
        {/* Left: Bold geometric monogram "M." */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-0.5 text-[#141414] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-xs"
            aria-label="Mihir Patel Home"
          >
            <span className="font-display text-[26px] font-semibold tracking-[-0.04em] leading-none">
              M
            </span>
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#D4430C] translate-y-1.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        {/* Center: Clean links with shared sliding pill & M. orange dot indicator */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden sm:flex items-center gap-1.5"
        >
          {NAV_LINKS.map((item, idx) => {
            const active = isRouteActive(item.href);
            const isHighlighted = hoveredHref ? hoveredHref === item.href : active;

            return (
              <motion.div
                key={item.label}
                initial={prefersReduced ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 * (idx + 1) }}
              >
                <Link
                  href={item.href}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  onFocus={() => setHoveredHref(item.href)}
                  onBlur={() => setHoveredHref(null)}
                  className={`relative inline-flex items-center px-3.5 py-1.5 rounded-full font-sans text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] ${
                    isHighlighted ? "text-[#141414]" : "text-[#5C5C5C] hover:text-[#141414]"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      aria-hidden="true"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#F3F3F3] border border-[#EAEAEA]/80 -z-10"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 -bottom-[1px] w-1 h-1 rounded-full bg-[#D4430C] transition-all duration-200 ${
                      isHighlighted ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    }`}
                  />
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Right: Rounded pill CTA + mobile trigger */}
        <div className="flex items-center gap-3">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Link
              href="/#contact"
              className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#141414] text-white font-sans text-[13.5px] font-medium transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Say hello</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="sm:hidden p-2 rounded-full border border-[#EAEAEA] text-[#141414] hover:bg-[#FAFAFA]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="sm:hidden overflow-hidden border-t border-[#EAEAEA] bg-white"
          >
            <nav className="px-6 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 font-sans text-[16px] font-medium text-[#141414] border-b border-[#F2F2F2] last:border-none"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
