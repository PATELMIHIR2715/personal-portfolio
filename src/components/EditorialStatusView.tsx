import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArrowFillButton from "@/components/ui/arrow-fill-button";

export interface EditorialStatusViewProps {
  code: string;
  badge: string;
  headline: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  onRetry?: () => void;
  digest?: string;
}

const QUICK_ROUTES = [
  { label: "01 / Home & Motion", href: "/" },
  { label: "02 / Selected Work", href: "/#work" },
  { label: "03 / CarpoolApp Study", href: "/projects/carpool-app" },
  { label: "04 / Engineering Blog", href: "/blog" },
];

export default function EditorialStatusView({
  code,
  badge,
  headline,
  description,
  primaryLabel = "Back to home",
  primaryHref = "/",
  secondaryLabel = "Browse Selected Work",
  secondaryHref = "/#work",
  onRetry,
  digest,
}: EditorialStatusViewProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Navbar />

      <main className="flex-1 flex flex-col justify-center px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-[1280px] w-full mx-auto">
          {/* Status badge row */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] mb-8">
            <span
              className="w-2 h-2 rounded-full bg-[#D4430C]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5C5C5C]">
              {code} · {badge}
            </span>
          </div>

          {/* Display headline */}
          <h1 className="font-display text-[40px] sm:text-[60px] md:text-[78px] font-medium tracking-[-0.04em] leading-[1.02] text-[#141414] max-w-4xl text-balance mb-6">
            {headline}
          </h1>

          <p className="font-sans text-[16px] sm:text-[18px] leading-[1.6] text-[#5C5C5C] max-w-xl text-pretty mb-10">
            {description}
          </p>

          {digest && (
            <p className="font-mono text-[12px] text-[#757575] bg-[#FAFAFA] border border-[#EAEAEA] rounded-lg px-3.5 py-2 w-fit mb-8">
              digest: {digest}
            </p>
          )}

          {/* Action row */}
          <div className="flex flex-wrap items-center gap-4 pb-16 border-b border-[#EAEAEA]">
            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center justify-center gap-2 h-[40px] px-6 rounded-full bg-[#141414] border border-[#141414] text-white font-sans text-[13.5px] font-medium transition-colors duration-200 hover:bg-white hover:text-[#141414] cursor-pointer"
              >
                <span>Try again</span>
                <span aria-hidden="true">↻</span>
              </button>
            ) : null}

            <ArrowFillButton btnText={primaryLabel} href={primaryHref} />

            {!onRetry && secondaryHref && secondaryLabel ? (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center gap-2 h-[40px] px-5 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] text-[#141414] font-sans text-[13.5px] font-medium transition-colors duration-150 hover:border-[#141414]"
              >
                <span>{secondaryLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>

          {/* Editorial index links */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_ROUTES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between px-4 py-3.5 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] hover:bg-white hover:border-[#141414] transition-colors duration-150"
              >
                <span className="font-mono text-[12px] text-[#5C5C5C] group-hover:text-[#141414]">
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[#8E8E8E] group-hover:text-[#D4430C] transition-transform duration-150 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
