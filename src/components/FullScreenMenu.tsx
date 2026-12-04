"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, FileText, Sun, Moon, Home, BriefcaseBusiness, UserRound, Layers3, Trophy, GraduationCap, Cpu, MessageCircle } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { INITIAL_PERSONAL_INFO } from "@/data/portfolioData";

export default function FullScreenMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  // Close on ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "/", icon: Home, meta: "Start" },
    { name: "Projects", href: "projects", icon: BriefcaseBusiness, meta: "Case studies" },
    { name: "About", href: "about", icon: UserRound, meta: "Background" },
    { name: "Skills", href: "skills", icon: Layers3, meta: "Stack" },
    { name: "Coding", href: "cp", icon: Trophy, meta: "DSA" },
    { name: "Education", href: "education", icon: GraduationCap, meta: "Academics" },
    { name: "Services", href: "services", icon: Cpu, meta: "Value" },
    { name: "Blog", href: "/blog", icon: FileText, meta: "Writing" },
    { name: "Contact", href: "contact", icon: MessageCircle, meta: "Hire me" },
  ];

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    setIsOpen(false);
    if (href.startsWith("/")) {
      return; // Standard page navigation
    }

    e.preventDefault();
    if (pathname !== "/") {
      router.push(`/#${href}`);
    } else {
      const el = document.getElementById(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <div className="fixed right-4 top-4 z-[100] flex items-center gap-2 sm:right-6">
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-slate-950/80 text-slate-100 shadow-2xl backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:text-orange-400 light:border-slate-900/10 light:bg-white/85 light:text-slate-900"
        >
          {theme === "dark" ? <Sun className="h-5 w-5 text-orange-300" /> : <Moon className="h-5 w-5 text-teal-700" />}
        </button>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close Menu" : "Open Menu"}
          className="group flex h-12 items-center gap-2.5 rounded-2xl border border-white/10 bg-slate-950/80 px-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-100 shadow-2xl backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:text-orange-400 light:border-slate-900/10 light:bg-white/85 light:text-slate-900 sm:px-4"
        >
          <span className="hidden sm:inline">{isOpen ? "Close" : "Menu"}</span>
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-orange-500 text-slate-950">
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </div>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at calc(100% - 48px) 48px)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at calc(100% - 48px) 48px)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at calc(100% - 48px) 48px)" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-slate-950/96 p-5 pt-24 backdrop-blur-2xl light:bg-[#fffaf0]/96 sm:p-8 sm:pt-28"
          >
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6">
              <div className="flex items-center gap-3 font-display text-lg font-extrabold text-slate-100 light:text-slate-950">
                <span className="h-3 w-3 rounded-full bg-orange-500 shadow-[0_0_24px_rgba(249,115,22,0.8)]" />
                <span>MIHIR PATEL</span>
              </div>
              <span className="hidden font-mono text-xs uppercase tracking-[0.28em] text-slate-400 light:text-slate-600 sm:inline">Navigation</span>
            </div>

            <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 py-10 lg:grid-cols-[1fr_0.7fr]">
              <nav className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {navLinks.map((link, idx) => {
                  const isPageLink = link.href.startsWith("/");
                  const Icon = link.icon;
                  const classes = "group flex min-h-24 items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-orange-400/50 hover:bg-orange-500/10 light:border-slate-900/10 light:bg-white/70 light:hover:bg-orange-50";
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, y: 25 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.34, delay: idx * 0.035 }}
                    >
                      {isPageLink ? (
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={classes}
                        >
                          <span className="flex items-center gap-4">
                            <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-900 text-orange-300 light:bg-slate-950 light:text-orange-300">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span>
                              <span className="block font-display text-2xl font-extrabold text-slate-100 light:text-slate-950">{link.name}</span>
                              <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">{link.meta}</span>
                            </span>
                          </span>
                          <ArrowUpRight className="h-5 w-5 text-slate-500 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orange-400" />
                        </Link>
                      ) : (
                        <a
                          href={`#${link.href}`}
                          onClick={(e) => handleNavClick(e, link.href)}
                          className={classes}
                        >
                          <span className="flex items-center gap-4">
                            <span className="grid h-11 w-11 place-items-center rounded-xl bg-slate-900 text-orange-300 light:bg-slate-950 light:text-orange-300">
                              <Icon className="h-5 w-5" />
                            </span>
                            <span>
                              <span className="block font-display text-2xl font-extrabold text-slate-100 light:text-slate-950">{link.name}</span>
                              <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">{link.meta}</span>
                            </span>
                          </span>
                          <ArrowUpRight className="h-5 w-5 text-slate-500 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orange-400" />
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              <aside className="reveal-card rounded-3xl p-6 sm:p-8">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-orange-400">Available for</div>
                <div className="mt-4 font-display text-4xl font-extrabold leading-tight text-slate-100 light:text-slate-950">
                  React, Node, Postgres and serious product work.
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-400 light:text-slate-600">
                  Clean interfaces, secure APIs, RBAC systems, real-time features, and developer tooling.
                </p>
              </aside>
            </div>

            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6 font-mono text-xs text-slate-400 light:border-slate-900/10 light:text-slate-600">
              <div className="flex flex-wrap items-center gap-6">
                <a href={INITIAL_PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:text-orange-500 transition-colors">GitHub</a>
                <a href={INITIAL_PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:text-orange-500 transition-colors">LinkedIn</a>
                <a href={INITIAL_PERSONAL_INFO.codechef} target="_blank" rel="noreferrer" className="hover:text-orange-500 transition-colors">CodeChef 2★</a>
                <a href={INITIAL_PERSONAL_INFO.leetcode} target="_blank" rel="noreferrer" className="hover:text-orange-500 transition-colors">LeetCode</a>
              </div>

              <a
                href={INITIAL_PERSONAL_INFO.resumePath}
                download="MihirPatel_Resume.docx"
                className="inline-flex items-center gap-2 text-orange-500 font-bold hover:underline"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
