"use client";

import React, { useEffect, useRef, useState } from "react";

export default function ScrollProgressRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    const fill = fillRef.current;
    if (!rail || !fill) return;

    let rafId = 0;

    const syncProgress = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(0, docHeight - vh);

      if (maxScroll <= 4) {
        rail.style.opacity = "0";
        rail.style.pointerEvents = "none";
        return;
      }

      rail.style.opacity = "";
      rail.style.pointerEvents = "";

      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      fill.style.height = `${(ratio * 100).toFixed(3)}%`;
    };

    const scheduleSync = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncProgress);
      }
    };

    syncProgress();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    const ro = new ResizeObserver(scheduleSync);
    ro.observe(document.documentElement);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      ro.disconnect();
    };
  }, []);

  const scrubToClientY = (clientY: number) => {
    const rail = railRef.current;
    if (!rail) return;

    const vh = window.innerHeight || 1;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    if (maxScroll <= 0) return;

    const rect = rail.getBoundingClientRect();
    const height = Math.max(1, rect.height);
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / height));
    const targetY = Math.round(ratio * maxScroll);
    const lenis = window.__lenis;

    if (lenis) {
      lenis.resize();
      lenis.scrollTo(targetY, { immediate: true, force: true });
    } else {
      window.scrollTo({ top: targetY, behavior: "instant" });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    document.documentElement.style.userSelect = "none";
    scrubToClientY(e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    scrubToClientY(e.clientY);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
    document.documentElement.style.userSelect = "";
  };

  return (
    <div
      ref={railRef}
      data-dragging={dragging ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      aria-hidden="true"
      className="mp-scroll-rail"
    >
      <div className="mp-scroll-track" />
      <div ref={fillRef} className="mp-scroll-fill" />
    </div>
  );
}
