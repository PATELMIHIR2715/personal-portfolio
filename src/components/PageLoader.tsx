"use client";

import React, { useEffect, useState } from "react";

const RING_TEXT = "MIHIR PATEL • FULL STACK • SYSTEMS • ";

export default function PageLoader() {
  const [exiting, setExiting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const isActive = html.classList.contains("mp-loading");

    if (!isActive) {
      const rafId = window.requestAnimationFrame(() => setDismissed(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    let cancelled = false;
    const startedAt = performance.now();
    const MIN_DURATION = 240;
    const MAX_WAIT = 950;

    const finish = () => {
      if (cancelled) return;
      cancelled = true;
      try {
        sessionStorage.setItem("mp_seen_loader", "1");
      } catch {
        // Ignore restricted storage
      }
      setExiting(true);
      html.classList.remove("mp-loading");
      html.classList.add("mp-loader-exiting");
      window.dispatchEvent(new CustomEvent("mp:loader-done"));

      window.setTimeout(() => {
        html.classList.remove("mp-loader-exiting");
        setDismissed(true);
      }, 580);
    };

    const waitAssets = async () => {
      const fontsReady = (document as unknown as { fonts?: { ready?: Promise<unknown> } }).fonts?.ready
        ? (document as unknown as { fonts: { ready: Promise<unknown> } }).fonts.ready.catch(() => {})
        : Promise.resolve();

      const imgs = Array.from(document.querySelectorAll<HTMLImageElement>(".gf-card img")).slice(0, 6);
      const imgsReady = Promise.all(
        imgs.map((img) => {
          if (img.complete && img.naturalWidth > 0) return Promise.resolve();
          return new Promise<void>((resolve) => {
            const done = () => resolve();
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", done, { once: true });
          });
        })
      );

      await Promise.race([
        Promise.all([fontsReady, imgsReady]),
        new Promise<void>((resolve) => window.setTimeout(resolve, MAX_WAIT)),
      ]);

      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, MIN_DURATION - elapsed);
      window.setTimeout(finish, remaining);
    };

    const hardStop = window.setTimeout(finish, MAX_WAIT + 200);
    waitAssets();

    return () => {
      cancelled = true;
      window.clearTimeout(hardStop);
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      id="mp-preloader"
      aria-hidden="true"
      className={exiting ? "mp-preloader mp-exiting" : "mp-preloader"}
    >
      <div className="mp-loader-lens">
        <svg
          className="mp-loader-ring"
          viewBox="0 0 200 200"
          width="220"
          height="220"
          role="presentation"
        >
          <defs>
            <path
              id="mp-ring-path"
              d="M 100, 100 m -74, 0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
            />
          </defs>
          <circle
            cx="100"
            cy="100"
            r="52"
            fill="none"
            stroke="#EAEAEA"
            strokeWidth="1"
          />
          <text
            fill="#141414"
            fontSize="11.4"
            fontWeight="600"
            letterSpacing="2.35"
            textLength="452"
            lengthAdjust="spacing"
            className="font-mono uppercase"
          >
            <textPath href="#mp-ring-path" startOffset="0%">
              {RING_TEXT}
            </textPath>
          </text>
        </svg>

        <div className="mp-loader-core">
          <span className="mp-loader-m">
            M<span className="mp-loader-dot">.</span>
          </span>
        </div>
      </div>
    </div>
  );
}
