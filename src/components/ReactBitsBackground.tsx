"use client";

import React, { useEffect, useRef } from "react";

export default function ReactBitsBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let isLight = document.documentElement.classList.contains("light");

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Deep space floating dust particles
    const numParticles = Math.min(Math.floor(width / 15), 90);
    const particles: { x: number; y: number; vx: number; vy: number; radius: number; alpha: number }[] = [];

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.7 + 0.2,
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const observer = new MutationObserver(() => {
      isLight = document.documentElement.classList.contains("light");
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const nebula = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 500);
      nebula.addColorStop(0, isLight ? "rgba(216, 85, 16, 0.12)" : "rgba(249, 115, 22, 0.08)");
      nebula.addColorStop(0.5, isLight ? "rgba(20, 184, 166, 0.06)" : "rgba(20, 184, 166, 0.035)");
      nebula.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(15, 23, 42, ${p.alpha * 0.22})`
          : `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-75"
    />
  );
}
