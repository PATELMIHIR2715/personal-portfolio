"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { INITIAL_PERSONAL_INFO } from "@/data/portfolioData";
import ArrowFillButton from "@/components/ui/arrow-fill-button";

const NAV_LINKS = [
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Process", href: "/#process", sectionId: "process" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Notes", href: "/#notes", sectionId: "notes" },
  { label: "Blog", href: "/blog", sectionId: null },
];

const SECTION_ORDER = ["contact", "notes", "about", "process", "work"] as const;

function getSectionTargetY(sectionId: string): number | null {
  const el = document.getElementById(sectionId);
  if (!el) return null;
  const scrollMt = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  return Math.min(
    maxScroll,
    Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - scrollMt))
  );
}

function scrollToSection(sectionId: string, immediate: boolean): boolean {
  const lenis = typeof window !== "undefined" ? window.__lenis : undefined;
  if (lenis) {
    lenis.resize();
  }
  const targetY = getSectionTargetY(sectionId);
  if (targetY === null) return false;
  if (lenis) {
    lenis.scrollTo(
      targetY,
      immediate ? { immediate: true, force: true } : { duration: 0.9 }
    );
  } else {
    window.scrollTo({
      top: targetY,
      behavior: immediate ? "instant" : "smooth",
    });
  }
  return true;
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrollHref, setScrollHref] = useState<string>("");
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (pathname !== "/") return;

    let rafId = 0;
    const updateActiveSection = () => {
      rafId = 0;
      const triggerY = Math.round(window.innerHeight * 0.44);
      let nextHref = "";

      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          nextHref = `/#${id}`;
          break;
        }
      }

      setScrollHref((prev) => (prev === nextHref ? prev : nextHref));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Re-align cross-page hash jumps (e.g., /blog -> /#about) once sticky/hero layout settles
    let hashTimer: number | undefined;
    const rawHash = window.location.hash.replace(/^#/, "");
    if (rawHash) {
      hashTimer = window.setTimeout(() => {
        if (scrollToSection(rawHash, true)) {
          updateActiveSection();
        }
      }, 90);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (hashTimer) window.clearTimeout(hashTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    sectionId: string | null
  ) => {
    if (pathname !== "/" || !sectionId) return;
    if (!scrollToSection(sectionId, Boolean(prefersReduced))) return;
    e.preventDefault();
    window.history.pushState(null, "", href);
    setScrollHref(href);
  };

  const activeHref = (() => {
    if (pathname === "/blog" || pathname.startsWith("/blog/")) return "/blog";
    if (pathname.startsWith("/projects/")) return "/#work";
    if (pathname === "/") return scrollHref;
    return "";
  })();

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
            className="inline-flex items-center gap-0.5 py-2 -my-2 text-[#141414] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-xs"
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

        {/* Center: Clean text links with scroll-spy & sliding bottom border */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden sm:flex items-center gap-8"
        >
          {NAV_LINKS.map((item, idx) => {
            const isHighlighted = (hoveredHref ?? activeHref) === item.href;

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
                  onClick={(e) => handleHashClick(e, item.href, item.sectionId)}
                  aria-current={activeHref === item.href ? "page" : undefined}
                  data-label={item.label}
                  className={`relative inline-flex flex-col items-center py-1 font-sans text-[14px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] rounded-xs after:content-[attr(data-label)] after:h-0 after:font-semibold after:invisible after:overflow-hidden after:select-none after:pointer-events-none ${
                    isHighlighted
                      ? "text-[#141414] font-semibold"
                      : "text-[#5C5C5C] font-medium hover:text-[#141414]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-bottom-border"
                      aria-hidden="true"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 460, damping: 34 }
                      }
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#D4430C]"
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Right: Resume link + Rounded pill CTA + mobile trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={INITIAL_PERSONAL_INFO.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 h-[38px] sm:h-[40px] px-4 rounded-full border border-[#EAEAEA] bg-white text-[13px] font-medium text-[#5C5C5C] hover:border-[#141414] hover:text-[#141414] transition-colors whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 text-[#D4430C]" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <ArrowFillButton
              btnText="Say hello"
              href="/#contact"
              onClick={(e) => handleHashClick(e, "/#contact", "contact")}
            />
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
                  onClick={(e) => {
                    setMobileOpen(false);
                    handleHashClick(e, item.href, item.sectionId);
                  }}
                  className={`py-2 font-sans text-[16px] border-b border-[#F2F2F2] last:border-none ${
                    activeHref === item.href
                      ? "font-semibold text-[#D4430C]"
                      : "font-medium text-[#141414]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={INITIAL_PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-2 py-2 font-sans text-[16px] font-medium text-[#141414]"
              >
                <FileText className="w-4 h-4 text-[#D4430C]" aria-hidden="true" />
                <span>Resume (PDF)</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
