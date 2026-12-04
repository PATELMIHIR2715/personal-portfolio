"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon, CodechefIcon, LeetcodeIcon } from "@/components/Icons";
import { INITIAL_PERSONAL_INFO, PersonalInfo } from "@/data/portfolioData";

function getSavedInfo() {
  if (typeof window === "undefined") return INITIAL_PERSONAL_INFO;
  const saved = localStorage.getItem("portfolio_info");
  if (!saved) return INITIAL_PERSONAL_INFO;
  try {
    return JSON.parse(saved) as PersonalInfo;
  } catch (e) {
    console.error(e);
    return INITIAL_PERSONAL_INFO;
  }
}

export default function Contact() {
  const [info] = useState<PersonalInfo>(getSavedInfo);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormState({ name: "", email: "", message: "" });
      }, 4000);
    }
  };

  return (
    <section id="contact" className="py-24 relative border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-xs font-mono text-slate-400 dark:text-slate-400 light:text-slate-600 uppercase tracking-widest mb-3">GET IN TOUCH</div>
        <h2 className="text-4xl sm:text-5xl font-extrabold font-display text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
          Let&apos;s Connect
        </h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details & Direct Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed font-normal">
              Whether you are looking to hire a Full Stack Developer, discuss backend architecture, or collaborate on open-source projects — feel free to send a message!
            </p>

            <div className="space-y-4 pt-2">
              <a
                href={`mailto:${info.email}`}
                className="flex items-center gap-3 text-sm text-slate-200 dark:text-slate-200 light:text-slate-800 hover:text-orange-500 transition-colors font-mono"
              >
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{info.email}</span>
              </a>

              <a
                href={`tel:${info.phone}`}
                className="flex items-center gap-3 text-sm text-slate-200 dark:text-slate-200 light:text-slate-800 hover:text-orange-500 transition-colors font-mono"
              >
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{info.phone}</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 font-mono">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                <span>{info.location}</span>
              </div>
            </div>

            {/* Authentic Linework Brand Links (No colored box wrappers!) */}
            <div className="pt-6 border-t border-slate-800 dark:border-slate-800 light:border-slate-200 space-y-3">
              <div className="text-xs font-mono uppercase text-slate-400">PROFILES & RESUME</div>
              
              <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-300 dark:text-slate-300 light:text-slate-700">
                <a href={info.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                  <GithubIcon className="w-4 h-4 text-slate-400" />
                  <span>GitHub</span>
                </a>
                <a href={info.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                  <LinkedinIcon className="w-4 h-4 text-slate-400" />
                  <span>LinkedIn</span>
                </a>
                <a href={info.codechef} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                  <CodechefIcon className="w-4 h-4 text-slate-400" />
                  <span>CodeChef</span>
                </a>
                <a href={info.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                  <LeetcodeIcon className="w-4 h-4 text-slate-400" />
                  <span>LeetCode</span>
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={info.resumePath}
                  download="MihirPatel_Resume.docx"
                  className="inline-flex items-center gap-2 text-xs font-mono text-orange-500 font-bold hover:underline uppercase"
                >
                  <FileText className="w-4 h-4" />
                  <span>Download Resume (CV)</span>
                </a>
              </div>
            </div>

          </motion.div>

          {/* Clean Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-7"
          >
            {submitted ? (
              <div className="p-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 space-y-2 text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-bold font-display">Message Sent Successfully!</h3>
                <p className="text-xs font-mono text-slate-300">Thank you for reaching out. Mihir will respond shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-sm text-slate-100 dark:text-slate-100 light:text-slate-900 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-sm text-slate-100 dark:text-slate-100 light:text-slate-900 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-sm text-slate-100 dark:text-slate-100 light:text-slate-900 focus:outline-none focus:border-orange-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-950 dark:text-slate-950 light:text-white bg-orange-500 hover:bg-orange-400 rounded-full shadow-lg shadow-orange-500/20 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
