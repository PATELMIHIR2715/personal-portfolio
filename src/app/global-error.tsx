"use client";

import React from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#141414] font-sans antialiased">
        <header className="border-b border-[#EAEAEA] px-6 md:px-12 h-[64px] flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-0.5 text-[#141414]">
            <span className="text-[26px] font-semibold tracking-[-0.04em] leading-none">
              M
            </span>
            <span className="inline-block w-2 h-2 rounded-full bg-[#D4430C] translate-y-1.5" />
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5C5C5C]">
            SYSTEM RECOVERY
          </span>
        </header>

        <main className="flex-1 flex flex-col justify-center px-6 md:px-12 py-20 max-w-[1280px] w-full mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] w-fit mb-8">
            <span className="w-2 h-2 rounded-full bg-[#D4430C]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5C5C5C]">
              CRITICAL ERROR
            </span>
          </div>

          <h1 className="text-[38px] sm:text-[58px] font-medium tracking-[-0.04em] leading-[1.04] max-w-3xl mb-6">
            The application hit an unexpected state.
          </h1>
          <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#5C5C5C] max-w-xl mb-8">
            A top-level shell error occurred. Retry below to restore the view or return to the homepage.
          </p>

          {error?.digest ? (
            <p className="font-mono text-[12px] text-[#757575] bg-[#FAFAFA] border border-[#EAEAEA] rounded-lg px-3.5 py-2 w-fit mb-8">
              digest: {error.digest}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={reset}
              className="h-[40px] px-6 rounded-full bg-[#141414] text-white text-[13.5px] font-medium cursor-pointer hover:bg-[#2a2a2a]"
            >
              Try again ↻
            </button>
            <Link
              href="/"
              className="inline-flex items-center h-[40px] px-5 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] text-[#141414] text-[13.5px] font-medium hover:border-[#141414]"
            >
              Back to home →
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
