/* eslint-disable @next/next/no-img-element */
"use client";

import * as React from "react";
import Link from "next/link";
import { FlowButton } from "@/components/ui/flow-button";
import { INITIAL_PERSONAL_INFO } from "@/data/portfolioData";

type CardItem = {
  id: string;
  title: string;
  href: string;
  src: string;
  alt: string;
};

const CARDS: CardItem[] = [
  { id: "carpool", title: "CarpoolApp", href: "/projects/carpool-app", src: "/previews/carpool.png", alt: "CarpoolApp ride-sharing engine preview" },
  { id: "motibhai", title: "Motibhai Portal", href: "/projects/motibhai-amin", src: "/previews/motibhai.png", alt: "Motibhai Amin Award Portal preview" },
  { id: "devtool", title: "DevTool API", href: "/projects/custom-api-tooling", src: "/previews/devtool.png", alt: "DevTool API Proxy & Mock Engine preview" },
  { id: "tournament", title: "Tournament App", href: "/projects/tournament-app", src: "/previews/tournament.png", alt: "Tournament bracket system preview" },
  { id: "systems", title: "Config UI", href: "/projects/wordpress-todo-plugin", src: "/previews/systems.png", alt: "Config-driven React UI & RBAC preview" },
  { id: "redis", title: "Redis Queues", href: "/blog/redis-bullmq-background-queues", src: "/previews/redis.png", alt: "Redis & BullMQ engineering note" },
  { id: "rbac", title: "RBAC Engine", href: "/blog/rbac-permission-architecture", src: "/previews/rbac.png", alt: "RBAC security matrix preview" },
  { id: "algo", title: "600+ DSA", href: "/#about", src: "/previews/algo.png", alt: "Competitive programming & algorithms preview" },
];

const PILE = [
  [-1.62, 0.99, -22],
  [-0.82, 0.93, -12],
  [0.0, 0.885, 6],
  [0.62, 0.955, 9],
  [1.3, 0.925, 18],
  [1.06, 1.0, 24],
  [0.3, 1.75, 0],
  [-0.3, 1.75, 0],
];

const SCATTER_WIDE = [
  [0.095, 0.585, -16],
  [0.29, 0.86, 13],
  [0.79, 0.25, -14],
  [0.69, 0.92, -9],
  [1.22, 0.85, 20],
  [0.2, 0.235, 12],
  [0.9, 0.58, 15],
  [-0.24, 0.9, -10],
];

const SCATTER_NARROW = [
  [0.17, 0.235, -12],
  [0.2, 0.83, 10],
  [0.83, 0.235, 12],
  [0.55, 1.0, 6],
  [1.4, 0.85, 20],
  [-0.4, 0.5, 12],
  [0.82, 0.84, -12],
  [-0.4, 0.9, -10],
];

const FAN_SLOT = [1, -1, -2, 3, -3, 2, 0, 4];

type Px = "." | "k" | "b" | "w";
const PIX: Record<string, string[]> = {
  plane: ["..........", "........kk", "......kkbk", "....kkbbk.", "..kkbbbbk.", "kkbbbbbk..", "..kkkbbk..", "....kbk...", ".....kk...", ".........."],
  folder: ["..........", ".kkkk.....", "kbbbbkkkkk", "kbbbbbbbbk", "kkkkkkkkkk", "kbbbbbbbbk", "kbbwbbbbbk", "kbbbbbbbbk", "kkkkkkkkkk", ".........."],
  bunny: [".k.....k..", "kbk...kbk.", "kbk...kbk.", "kbk...kbk.", ".kkkkkkk..", "kwwwwwwwk.", "kwkwwwkwk.", "kwwwbwwwk.", ".kwwwwwk..", "..kkkkk..."],
  floppy: ["kkkkkkkkk.", "kbbkkkkbbk", "kbbkwwkbbk", "kbbkkkkbbk", "kbbbbbbbbk", "kbwwwwwwbk", "kbwkkkkwbk", "kbwwwwwwbk", "kbwwwwwwbk", "kkkkkkkkkk"],
  lock: ["...kkkk...", "..k....k..", "..k....k..", "..k....k..", ".kkkkkkkk.", ".kbbbbbbk.", ".kbbkkbbk.", ".kbbkkbbk.", ".kbbbbbbk.", ".kkkkkkkk."],
  monitor: ["kkkkkkkkkk", "kbbbbbbbbk", "kbwbbbbbbk", "kbbbbbbbbk", "kbbbbbbbbk", "kbbbbbbbbk", "kkkkkkkkkk", "....kk....", "..kkkkkk..", ".........."],
  radio: ["......k...", ".....k....", "kkkkkkkkkk", "kwwwwwwwwk", "kwkkwwkkwk", "kkbbkkbbkk", "kkbbkkbbkk", "kwkkwwkkwk", "kwwwwwwwwk", "kkkkkkkkkk"],
  crown: ["..........", "k...k...k.", "kk.kkk.kk.", "kbkbbbkbk.", "kbbbbbbbk.", "kbbwbwbbk.", "kbbbbbbbk.", "kkkkkkkkk.", "kbbbbbbbk.", "kkkkkkkkk."],
  diamond: ["..........", "..kkkkkk..", ".kbwbbwbk.", "kkkkkkkkkk", ".kbbbbbbk.", "..kbbbbk..", "...kbbk...", "....kk....", "..........", ".........."],
  eye: ["..........", "...kkkk...", ".kkwwwwkk.", "kwwbbbbwwk", "kwbbkkbbwk", "kwbbkkbbwk", "kwwbbbbwwk", ".kkwwwwkk.", "...kkkk...", ".........."],
  cloud: ["..........", "...kkk....", "..kwwwk...", ".kwwwwwkk.", ".kwwwwwwwk", "kwwwwwwwwk", "kwwbwwwbwk", ".kkkkkkkk.", "..........", ".........."],
  tv: ["..k...k...", "...k.k....", "kkkkkkkkkk", "kbbbbbbbkk", "kbwbbbbbkk", "kbbbbbbbkw", "kbbbbbbbkk", "kkkkkkkkkk", ".k......k.", ".........."],
  heart: ["..........", ".kk...kk..", "kbbk.kbbk.", "kbwbkbbbk.", "kbbbbbbbk.", ".kbbbbbk..", "..kbbbk...", "...kbk....", "....k.....", ".........."],
};
const ICON_ORDER = [
  "plane",
  "folder",
  "bunny",
  "floppy",
  "lock",
  "monitor",
  "radio",
  "crown",
  "diamond",
  "eye",
  "cloud",
  "tv",
  "heart",
];

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const ease = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const easeBack = (t: number) => {
  const c = 1.4;
  const x = clamp(t) - 1;
  return 1 + (c + 1) * x * x * x + c * x * x;
};

function PixelIcon({ name }: { name: string }) {
  const rows = PIX[name] || PIX.plane;
  const rects: React.ReactNode[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x] as Px;
      let e = x;
      while (e < row.length && row[e] === c) e++;
      if (c !== ".") {
        const fill = c === "k" ? "currentColor" : c === "b" ? "#2f8cff" : "#ffffff";
        rects.push(
          <rect key={`${y}-${x}`} x={x} y={y} width={e - x} height={1} fill={fill} />
        );
      }
      x = e;
    }
  });
  return (
    <svg viewBox="0 0 10 10" shapeRendering="crispEdges" aria-hidden="true">
      {rects}
    </svg>
  );
}

// Fast snappy intro schedule (~3.3s total morph)
const SCHEDULE = { pop0: 550, popStep: 42, morph0: 1150, morphStep: 115, lead: 8 };

function buildSchedule(chars: string[]) {
  const S = SCHEDULE;
  const nonSpace = chars.map((c, i) => (c === " " ? -1 : i)).filter((i) => i >= 0);
  const popAt: number[] = [];
  const morphAt: number[] = [];
  nonSpace.forEach((ci, k) => {
    morphAt[ci] = S.morph0 + k * S.morphStep;
    popAt[ci] =
      k < S.lead ? S.pop0 + k * S.popStep : morphAt[ci] - S.lead * S.morphStep + 220;
  });
  chars.forEach((c, i) => {
    if (c === " ") {
      const prev = nonSpace.filter((j) => j < i).pop();
      popAt[i] = prev !== undefined ? morphAt[prev] + 40 : 0;
      morphAt[i] = popAt[i];
    }
  });
  return { popAt, morphAt, introEnd: Math.max(0, ...morphAt) + 400 };
}

function fanSlot(start: number, off: number) {
  return ((((start - off + 4) % 8) + 8) % 8) - 4;
}

type Cache = Record<string, string>;
const put = (el: HTMLElement | null, prop: string, v: string) => {
  if (!el) return;
  const holder = el as HTMLElement & { __gf?: Cache };
  const m = holder.__gf || (holder.__gf = {});
  if (m[prop] === v) return;
  m[prop] = v;
  el.style.setProperty(prop, v);
};

export default function HeroScrollStory() {
  const headline = "Mihir in Motion";
  const rootRef = React.useRef<HTMLDivElement>(null);
  const chars = React.useMemo(() => Array.from(headline), [headline]);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const q = (s: string) => root.querySelector(s) as HTMLElement;
    const qa = (s: string) => Array.from(root.querySelectorAll(s)) as HTMLElement[];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const intro = !reduce;

    const trackA = q(".gf-trackA");
    const stageA = q(".gf-stageA");
    const cards = qa(".gf-card");
    const h1 = q(".gf-h1");
    const slots = qa(".gf-slot");
    const plane = q(".gf-plane");
    const heroMeta = q(".gf-hero-meta");
    const scrollHint = q(".gf-scroll-hint");
    const h2 = q(".gf-h2wrap");
    const chip = q(".gf-chip");
    const panel = q(".gf-panel");
    const dev = q(".gf-dev");
    const devScreen = q(".gf-devscreen");
    const skyText = q(".gf-skytext");
    const blackout = q(".gf-blackout");

    let W = 0;
    let H = 0;
    let cw = 0;
    let ch = 0;
    let narrow = false;
    let ctaBottom = 0;
    const scat: number[][] = [];

    const computeScatter = () => {
      const SC = narrow ? SCATTER_NARROW : SCATTER_WIDE;
      const sr = stageA.getBoundingClientRect();
      const lift = parseFloat(h2.style.marginTop) || 0;
      const T = { l: 1e9, t: 1e9, r: -1e9, b: -1e9 };
      const add = (r: DOMRect) => {
        if (r.width < 1) return;
        T.l = Math.min(T.l, r.left - sr.left);
        T.r = Math.max(T.r, r.right - sr.left);
        T.t = Math.min(T.t, r.top - sr.top - lift);
        T.b = Math.max(T.b, r.bottom - sr.top - lift);
      };
      qa(".gf-h2 .gf-l > span, .gf-h2wrap .gf-cta").forEach((e) =>
        add(e.getBoundingClientRect())
      );
      const sub = q(".gf-sub");
      if (sub) {
        const rg = document.createRange();
        rg.selectNodeContents(sub);
        add(rg.getBoundingClientRect());
      }
      const pad = 20;
      T.l -= pad;
      T.r += pad;
      T.t -= pad;
      T.b += pad;
      const navB = 78;
      const sc = 1 / 1.08;
      const cwm = cw * 1.15 * sc;
      const chm = ch * 1.15 * sc;
      SC.forEach((p, i) => {
        let x = p[0] * W;
        let y = p[1] * H;
        const a = (Math.abs(p[2]) * Math.PI) / 180;
        const hw = (cwm * Math.cos(a) + chm * Math.sin(a)) / 2;
        const hh = (cwm * Math.sin(a) + chm * Math.cos(a)) / 2;
        const onX = x + hw > 0 && x - hw < W;
        if (onX && y - hh < navB) y = navB + hh;
        if (x + hw > T.l && x - hw < T.r && y + hh > T.t && y - hh < T.b) {
          const dx = x < W / 2 ? T.l - hw - x : T.r + hw - x;
          const dy = y < (T.t + T.b) / 2 ? T.t - hh - y : T.b + hh - y;
          const upOk = y + dy - hh >= navB;
          if (Math.abs(dy) < Math.abs(dx) && (dy > 0 || upOk)) y += dy;
          else x += dx;
        }
        scat[i] = [x, y, p[2]];
      });
    };

    const measure = () => {
      const cta = q(".gf-h2wrap .gf-cta");
      const sr = stageA.getBoundingClientRect();
      ctaBottom = cta?.offsetHeight
        ? cta.getBoundingClientRect().bottom -
          sr.top -
          parseFloat(getComputedStyle(cta).transform.split(",")[5] || "0") -
          (parseFloat(h2.style.marginTop) || 0)
        : 0;
      W = stageA.clientWidth;
      H = stageA.clientHeight;
      narrow = W < 700;
      cw = narrow ? Math.min(W * 0.3, H * 0.2) : Math.min(W * 0.15, H * 0.255, 248);
      ch = cw * (4 / 3);
      root.style.setProperty("--gf-cw", (cw * 1.15).toFixed(1) + "px");
      computeScatter();
    };

    const meas = q(".gf-h1meas");
    let letterEm: number[] = [];
    const measureLetters = () => {
      const fs = parseFloat(getComputedStyle(meas).fontSize) || 1;
      letterEm = Array.from(meas.children).map(
        (c) => (c as HTMLElement).getBoundingClientRect().width / fs
      );
    };

    const ICON_EM = 0.88;
    const slotState: number[] = chars.map(() => -1);
    const setSlot = (i: number, s: number, instant = false) => {
      if (slotState[i] === s) return;
      slotState[i] = s;
      const el = slots[i];
      if (!el) return;
      const space = chars[i] === " ";
      el.classList.toggle("gf-now", instant);
      el.dataset.s = String(s);
      const w = space
        ? s >= 1
          ? letterEm[i]
          : 0
        : s === 0
          ? 0
          : s === 1
            ? ICON_EM
            : letterEm[i];
      el.style.width = (w || 0).toFixed(3) + "em";
    };

    const { popAt, morphAt, introEnd } = buildSchedule(chars);
    const POP0 = SCHEDULE.pop0;

    let sA = 0;
    let first = true;
    const UA = 6.2;

    const prog = (track: HTMLElement, units: number) => {
      const r = track.getBoundingClientRect();
      const span = Math.max(1, r.height - H);
      return clamp(-r.top / span) * units;
    };

    const hasLoader = document.documentElement.classList.contains("mp-loading");
    let started = !hasLoader;
    let t0 = performance.now();
    let raf = 0;
    let running = true;
    let last = t0;

    const onLoaderDone = () => {
      if (started) return;
      started = true;
      t0 = performance.now();
      last = t0;
    };
    window.addEventListener("mp:loader-done", onLoaderDone);
    const safetyTimer = hasLoader ? window.setTimeout(onLoaderDone, 2600) : 0;

    const renderFrame = (now: number) => {
      if (!started) {
        t0 = now;
        last = now;
      }
      const dt = Math.min(64, now - last);
      last = now;
      const t = intro ? (started ? now - t0 : 0) : 1e9;
      const k = reduce || first ? 1 : 1 - Math.pow(1 - 0.13, dt / 16.7);
      first = false;

      const ta = prog(trackA, UA);
      sA += (ta - sA) * k;
      if (Math.abs(ta - sA) < 1e-4) sA = ta;
      const u = sA;

      /* Scene 1: Plane + pixel icon-to-letter morph */
      if (t < introEnd + 100 || slotState.some((s) => s < 2)) {
        chars.forEach((c, i) => {
          const s = t >= morphAt[i] ? 2 : t >= popAt[i] ? 1 : 0;
          setSlot(
            i,
            c === " " ? (s >= 1 ? 2 : 0) : s,
            i === 0 && s === 1 && t < POP0 + 200
          );
        });
      }

      const pt = (t - 150) / 550;
      if (intro && pt > 0 && pt < 1 && slots[0]) {
        const fs = parseFloat(getComputedStyle(h1).fontSize);
        const sr0 = stageA.getBoundingClientRect();
        const s0 = slots[0].getBoundingClientRect();
        const ex = s0.left - sr0.left + (ICON_EM * fs) / 2;
        const ey = s0.top - sr0.top + s0.height / 2;
        const e = ease(pt);
        const p0 = [-0.08 * W, 0.64 * H];
        const p1 = [0.42 * W, 0.14 * H];
        const p2 = [0.05 * W, 0.6 * H];
        const p3 = [ex, ey];
        const bz = (a: number, b: number, c: number, d: number, s: number) =>
          (1 - s) ** 3 * a +
          3 * (1 - s) ** 2 * s * b +
          3 * (1 - s) * s * s * c +
          s ** 3 * d;
        const x = bz(p0[0], p1[0], p2[0], p3[0], e);
        const y = bz(p0[1], p1[1], p2[1], p3[1], e);
        const e2 = Math.min(1, e + 0.01);
        const x2 = bz(p0[0], p1[0], p2[0], p3[0], e2);
        const y2 = bz(p0[1], p1[1], p2[1], p3[1], e2);
        const ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
        const sz = fs * 0.78;
        put(plane, "width", sz.toFixed(1) + "px");
        put(plane, "height", sz.toFixed(1) + "px");
        put(
          plane,
          "transform",
          `translate3d(${(x - sz / 2).toFixed(1)}px,${(y - sz / 2 + fs * 0.03).toFixed(1)}px,0) rotate(${(ang * (1 - smooth(0.8, 1, e))).toFixed(1)}deg)`
        );
        put(plane, "opacity", "1");
      } else {
        put(plane, "opacity", "0");
      }

      /* Headline 1 lifts away on scroll; Headline 2 blurs in */
      const out = Math.min(u, 0.9);
      put(h1, "transform", `translate3d(0,${(-out * H * 0.95).toFixed(1)}px,0)`);
      put(h1, "opacity", (1 - smooth(0.1, 0.34, u)).toFixed(3));
      put(
        heroMeta,
        "transform",
        `translate3d(-50%,${(-out * H * 0.45).toFixed(1)}px,0)`
      );
      put(heroMeta, "opacity", (1 - smooth(0.06, 0.26, u)).toFixed(3));
      put(scrollHint, "opacity", (1 - smooth(0.02, 0.16, u)).toFixed(3));
      h2.classList.toggle("gf-on", u > 0.42 && u < 5.8);

      /* Cards: Pile -> Scatter -> Rotating Curved Fan Arc */
      const e1 = ease(smooth(0.04, 0.95, u));
      const e2 = smooth(1.3, 2.05, u);
      const off = smooth(2.05, 3.45, u) * 3;
      const R = narrow
        ? Math.max(W * 0.8, (cw * 1.15 * 1.12) / 0.36)
        : Math.max(W * 0.64, cw * 3.8);
      const dA = (cw * 1.15 * 1.08) / R;
      const rise = H * (narrow ? 0.12 : 0.16) * e2;
      put(h2, "margin-top", (-rise).toFixed(1) + "px");
      const arcTop = Math.max(
        H * (narrow ? 0.57 : 0.535) + ch * 0.48,
        ctaBottom - H * (narrow ? 0.12 : 0.16) + 20 + ch * 0.54
      );
      const cwm = cw * 1.15;
      const chm = ch * 1.15;

      cards.forEach((el, i) => {
        const st = PILE[i];
        const it = intro ? easeBack((t - (360 + i * 65)) / 720) : 1;
        const px = W / 2 + st[0] * cw;
        const pyRatio = narrow && st[1] < 1.2 ? mix(0.72, st[1], 0.45) : st[1];
        const py = pyRatio * H + (1 - it) * H * 0.55;
        const pr = st[2];
        const ps = 1 / 1.15;
        const sc = scat[i] || [px, py, pr];
        let x = mix(px, sc[0], e1);
        let y = mix(py, sc[1], e1);
        let r = mix(pr, sc[2], e1);
        let s = mix(ps, 1 / 1.08, e1);

        const slot = fanSlot(FAN_SLOT[i], off);
        const th = slot * dA;
        const fx = W / 2 + R * Math.sin(th);
        const fy = arcTop + R * (1 - Math.cos(th));
        x = mix(x, fx, e2);
        y = mix(y, fy, e2);
        r = mix(r, (th * 180) / Math.PI, e2);
        s = mix(s, 1, e2);

        put(el, "z-index", String(e2 > 0.5 ? 10 + Math.round((slot + 4) * 2) : 10 + i));
        put(
          el,
          "transform",
          `translate3d(${(x - cwm / 2).toFixed(1)}px,${(y - chm / 2).toFixed(1)}px,0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`
        );
      });

      /* Scene 4: Sky-Blue Chip expands to full-screen sky + 3D Device Dive into Black */
      const e3 = ease(smooth(3.45, 4.15, u));
      if (e3 > 0.0005 && chip) {
        const sr = stageA.getBoundingClientRect();
        const cr = chip.getBoundingClientRect();
        const L = mix(cr.left - sr.left, 0, e3);
        const T = mix(cr.top - sr.top, 0, e3);
        const PW = mix(cr.width, W, e3);
        const PH = mix(cr.height, H, e3);
        put(panel, "left", L.toFixed(1) + "px");
        put(panel, "top", T.toFixed(1) + "px");
        put(panel, "width", PW.toFixed(1) + "px");
        put(panel, "height", PH.toFixed(1) + "px");
        put(
          panel,
          "border-radius",
          mix(cr.height * 0.2, 0, smooth(0.6, 1, e3)).toFixed(1) + "px"
        );
        put(panel, "opacity", "1");
        chip.classList.add("gf-gone");

        const A = 715 / 986;
        const SX = 0.134;
        const SY = 0.073;
        const SW = 0.778;
        const SH = 0.424;
        const e4 = smooth(5.15, 5.95, u);
        const dh0 = PH * mix(0.8, 0.62, e3);
        const dw0 = dh0 * A;
        const dw1 = Math.max((W * 1.12) / SW, ((H * 1.12) / SH) * A);
        const dw = dw0 * Math.pow(dw1 / dw0, e4);
        const dh = dw / A;
        const ax = mix(0.5, SX + SW / 2, e4);
        const ay = mix(0.5, SY + SH / 2, e4);
        const sway = reduce ? 0 : Math.sin(now / 1400) * 3;
        const ry = (mix(-14, 14, smooth(3.9, 5.2, u)) + sway) * (1 - e4) * e3;
        put(dev, "width", dw.toFixed(1) + "px");
        put(dev, "height", dh.toFixed(1) + "px");
        put(
          dev,
          "transform",
          `translate3d(${(PW / 2 - ax * dw).toFixed(1)}px,${(PH / 2 - ay * dh).toFixed(1)}px,0) rotateY(${ry.toFixed(2)}deg)`
        );
        put(devScreen, "opacity", smooth(0.58, 0.96, e4).toFixed(3));
        skyText.classList.toggle("gf-on", u > 4.15 && u < 5.3);
        put(blackout, "opacity", smooth(5.78, 6.0, u).toFixed(3));
      } else {
        put(panel, "opacity", "0");
        chip?.classList.remove("gf-gone");
        skyText.classList.remove("gf-on");
        put(blackout, "opacity", "0");
      }
    };

    const onResize = () => {
      measure();
      measureLetters();
      chars.forEach((_, i) => {
        const s = slotState[i];
        slotState[i] = -1;
        setSlot(i, s < 0 ? 0 : s, true);
      });
    };

    measure();
    measureLetters();
    if (!intro) {
      chars.forEach((_, i) => setSlot(i, 2, true));
    } else {
      chars.forEach((_, i) => setSlot(i, 0, true));
    }
    renderFrame(t0);
    stageA.classList.add("gf-ready");
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!running) return;
      renderFrame(now);
    };
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(onResize);
    ro.observe(stageA);
    const io = new IntersectionObserver((es) => {
      running = es.some((e) => e.isIntersecting);
      last = performance.now();
    });
    io.observe(root);
    const fonts = (document as unknown as { fonts?: { ready?: Promise<unknown> } }).fonts;
    if (fonts?.ready) fonts.ready.then(onResize);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("mp:loader-done", onLoaderDone);
      if (safetyTimer) window.clearTimeout(safetyTimer);
    };
  }, [chars]);

  const D = (d: number) => ({ ["--d" as string]: d }) as React.CSSProperties;

  return (
    <div ref={rootRef} className="gf-root">
      <style>{HERO_CSS}</style>

      <section className="gf-trackA" id="gf-top">
        <div className="gf-stageA">
          {/* Scene 1 Headline: Pixel Icons Morphing Into Letters */}
          <h1 className="gf-h1">
            <span className="sr-only">
              Mihir in Motion — Mihir Patel, Full Stack Developer building React, TypeScript, Node.js and PostgreSQL systems
            </span>
            <span className="gf-h1row" aria-hidden="true">
              {chars.map((c, i) => {
                const ni = chars.slice(0, i).filter((x) => x !== " ").length;
                return (
                  <span key={i} className="gf-slot" data-s="0">
                    {c !== " " && (
                      <span className="gf-ic">
                        <PixelIcon name={ICON_ORDER[ni % ICON_ORDER.length]} />
                      </span>
                    )}
                    <span className="gf-ch">{c === " " ? "\u00A0" : c}</span>
                  </span>
                );
              })}
            </span>
            <span className="gf-h1meas" aria-hidden="true">
              {chars.map((c, i) => (
                <span key={i}>{c === " " ? "\u00A0" : c}</span>
              ))}
            </span>
          </h1>

          {/* Flying Pixel Paper Plane */}
          <span className="gf-plane" aria-hidden="true">
            <PixelIcon name="plane" />
          </span>

          {/* Focused Role, Quick Recruiter Actions & Scroll Indicator */}
          <div className="gf-hero-meta">
            <p className="font-sans text-[14px] sm:text-[16px] leading-[1.45] text-[#5C5C5C] text-balance">
              Full Stack Developer @ OpenXcell · React, TypeScript, Node.js &amp; PostgreSQL
            </p>
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <a
                href="#work"
                onClick={(e) => {
                  const target = document.getElementById("work");
                  if (!target) return;
                  e.preventDefault();
                  const lenis = (window as unknown as { __lenis?: { resize: () => void; scrollTo: (t: number, opts?: object) => void } }).__lenis;
                  const mt = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
                  const y = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - mt));
                  if (lenis) {
                    lenis.resize();
                    lenis.scrollTo(y, { duration: 0.9 });
                  } else {
                    window.scrollTo({ top: y, behavior: "smooth" });
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141414] text-white font-sans text-[12.5px] font-medium hover:bg-[#D4430C] transition-colors"
              >
                <span>View Work</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={INITIAL_PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D4D4D4] bg-white/95 text-[#141414] font-sans text-[12.5px] font-medium hover:border-[#141414] transition-colors"
              >
                <span>Resume (PDF)</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="gf-scroll-hint font-mono text-[11px] uppercase tracking-[0.08em] text-[#8E8E8E] pt-0.5">
              Scroll to explore ↓
            </div>
          </div>

          {/* 8 Tactile Artwork/Project Cards: Pile -> Scatter -> Turning Fan */}
          {CARDS.map((c) => (
            <Link key={c.id} href={c.href} className="gf-card group" aria-label={c.title}>
              <img src={c.src} alt={c.alt} draggable={false} />
              <span className="gf-card-tag font-mono text-[11px] font-medium">
                {c.title} →
              </span>
            </Link>
          ))}

          {/* Scene 2 Second Headline with Inline Sky-Blue Device Chip */}
          <div className="gf-h2wrap">
            <h2 className="gf-h2">
              <span className="gf-l">
                <span className="gf-g" style={D(0)}>
                  From
                </span>{" "}
                <span style={D(1)}>sketch</span>{" "}
                <span className="gf-chip" style={D(2)} aria-hidden="true">
                  <span className="gf-sky" />
                  <img src="/previews/device.svg" alt="" />
                </span>{" "}
                <span className="gf-g" style={D(3)}>
                  to
                </span>{" "}
                <span style={D(4)}>product</span>
              </span>
              <span className="gf-l">
                <span style={D(5)}>shipped</span>{" "}
                <span className="gf-g" style={D(6)}>
                  through
                </span>{" "}
                <span style={D(7)}>real code</span>
              </span>
            </h2>
            <p className="gf-sub" style={D(8)}>
              <strong className="font-semibold text-[#141414] underline decoration-[#D4430C]/85 decoration-2 underline-offset-4">
                Mihir Patel
              </strong>{" "}
              engineers fast, expressive React interfaces and scalable
              Node/PostgreSQL systems.
            </p>
            <span className="gf-cta" style={D(9)}>
              <FlowButton
                text="View all work"
                href="#work"
                variant="light"
                onClick={(e) => {
                  const target = document.getElementById("work");
                  if (!target) return;
                  e.preventDefault();
                  const lenis = (window as unknown as { __lenis?: { resize: () => void; scrollTo: (t: number, opts?: object) => void } }).__lenis;
                  const mt = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
                  const y = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - mt));
                  if (lenis) {
                    lenis.resize();
                    lenis.scrollTo(y, { duration: 0.9 });
                  } else {
                    window.scrollTo({ top: y, behavior: "smooth" });
                  }
                }}
              />
            </span>
          </div>

          {/* Scene 4 Full-Screen Sky Panel & 3D Device Dive */}
          <div className="gf-panel" aria-hidden="true">
            <span className="gf-sky" />
            <div className="gf-devwrap">
              <div className="gf-dev">
                <img src="/previews/device.svg" alt="" />
                <span className="gf-devscreen" />
              </div>
            </div>
          </div>

          <div className="gf-skytext">
            <p className="gf-st1">
              <span className="gf-g2">Not just</span> <span>mockups</span>
            </p>
            <p className="gf-st2">
              <span className="gf-g2">Real</span> <span>systems</span>{" "}
              <span className="gf-g2">that</span> <span>run</span>
            </p>
          </div>

          <div className="gf-blackout" />
        </div>
      </section>
    </div>
  );
}

const HERO_CSS = `
.gf-root {
  --gf-h: calc(100svh - 64px);
  --gf-h: calc(100dvh - 64px);
  --gut: clamp(16px, 2.8vw, 40px);
  position: relative;
  width: 100%;
  color: #141414;
  background: #ffffff;
  overflow-x: clip;
}
.gf-root img {
  max-width: none;
  display: block;
}
.gf-trackA {
  position: relative;
  height: calc(var(--gf-h) * 4.4);
}
.gf-stageA {
  position: sticky;
  top: 64px;
  height: var(--gf-h);
  overflow: hidden;
  background: #ffffff;
}
.gf-h1 {
  position: absolute;
  z-index: 20;
  left: 0;
  right: 0;
  top: calc(var(--gf-h) * 0.27);
  text-align: center;
  font-size: clamp(28px, 7.6vw, 136px);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.1;
  white-space: nowrap;
  will-change: transform;
}
.gf-h1row {
  display: inline-block;
}
.gf-h1meas {
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  white-space: pre;
}
.gf-h1meas span {
  display: inline-block;
}
.gf-slot {
  position: relative;
  display: inline-block;
  text-align: left;
  height: 1.1em;
  vertical-align: top;
  transition: width 0.42s cubic-bezier(0.25, 0.9, 0.25, 1);
}
.gf-slot.gf-now, .gf-slot.gf-now * {
  transition: none !important;
}
.gf-ic {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0.78em;
  height: 0.78em;
  transform: translate(-50%, -46%) scale(0) rotate(-25deg);
  opacity: 0;
  transition: transform 0.34s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.16s;
}
.gf-ic svg {
  width: 100%;
  height: 100%;
  display: block;
}
.gf-slot[data-s='1'] .gf-ic {
  transform: translate(-50%, -46%) scale(1) rotate(0deg);
  opacity: 1;
}
.gf-slot[data-s='2'] .gf-ic {
  transform: translate(-50%, -46%) scale(0.15) rotate(35deg);
  opacity: 0;
  transition: transform 0.26s ease-in, opacity 0.2s ease-in;
}
.gf-ch {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.12em) scaleY(0.4) rotate(10deg);
  transform-origin: 50% 80%;
  transition: opacity 0.22s ease 0.08s, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.08s;
}
.gf-slot[data-s='2'] .gf-ch {
  opacity: 1;
  transform: translateY(0) scaleY(1) rotate(0deg);
}
.gf-plane {
  position: absolute;
  z-index: 21;
  left: 0;
  top: 0;
  opacity: 0;
  pointer-events: none;
  color: #141414;
}
.gf-plane svg {
  width: 100%;
  height: 100%;
  display: block;
}
.gf-hero-meta {
  position: absolute;
  left: 50%;
  top: calc(var(--gf-h) * 0.27 + clamp(28px, 7.6vw, 136px) * 1.1 + 20px);
  transform: translate3d(-50%, 0, 0);
  width: min(90%, 620px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
  z-index: 19;
  pointer-events: none;
  will-change: transform, opacity;
}
.gf-card {
  position: absolute;
  z-index: 10;
  left: 0;
  top: 0;
  width: var(--gf-cw, 240px);
  aspect-ratio: 3 / 4;
  border-radius: calc(var(--gf-cw, 240px) * 0.065);
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #eaeaea;
  box-shadow: 0 1px 1px rgba(0,0,0,0.08), 0 18px 36px -14px rgba(0,0,0,0.28);
  will-change: transform;
  backface-visibility: hidden;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.18s ease-out;
}
.gf-stageA.gf-ready .gf-card {
  opacity: 1;
  visibility: visible;
}
.gf-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  user-select: none;
}
.gf-card-tag {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid #eaeaea;
  color: #141414;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.2s ease, transform 0.2s ease;
  text-align: center;
}
.gf-card:hover .gf-card-tag {
  opacity: 1;
  transform: translateY(0);
}
.gf-h2wrap {
  position: absolute;
  z-index: 30;
  left: 50%;
  top: calc(var(--gf-h) * 0.47);
  transform: translate(-50%, -50%);
  width: min(92%, 900px);
  text-align: center;
  pointer-events: none;
}
.gf-h2wrap a {
  pointer-events: auto;
}
.gf-h2 {
  font-size: clamp(26px, 3.8vw, 64px);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.08;
}
.gf-l {
  display: block;
}
.gf-h2 [style], .gf-sub, .gf-cta {
  display: inline-block;
  opacity: 0;
  filter: blur(6px);
  transform: translateY(0.25em);
  transition: opacity 0.5s ease, filter 0.5s ease, transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  transition-delay: 0s;
}
.gf-h2wrap.gf-on [style], .gf-h2wrap.gf-on .gf-sub, .gf-h2wrap.gf-on .gf-cta {
  opacity: 1;
  filter: blur(0);
  transform: translateY(0);
  transition-delay: calc(var(--d) * 70ms);
}
.gf-g {
  color: #8e8e8e;
}
.gf-chip {
  position: relative;
  display: inline-block !important;
  width: 1.24em;
  height: 0.92em;
  vertical-align: -0.14em;
  border-radius: 0.22em;
  overflow: hidden;
  border: 1px solid #d5e2f5;
}
.gf-chip.gf-gone {
  visibility: hidden;
}
.gf-chip img {
  position: absolute;
  left: 50%;
  top: 50%;
  height: 80%;
  width: auto;
  transform: translate(-50%, -50%);
}
.gf-sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(40% 55% at 72% 45%, rgba(255,255,255,0.55), rgba(255,255,255,0) 70%),
    radial-gradient(30% 40% at 20% 85%, rgba(255,255,255,0.28), rgba(255,255,255,0) 70%),
    linear-gradient(180deg, #5b7fc0 0%, #7a9dd4 55%, #9bb8e2 100%);
}
.gf-h2wrap .gf-sub {
  display: block;
  width: fit-content;
  max-width: 100%;
  margin-left: auto;
  margin-right: auto;
}
.gf-sub {
  margin-top: 16px;
  font-size: clamp(13px, 1.05vw, 16px);
  color: #5c5c5c;
  letter-spacing: 0;
}
.gf-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 20px;
  border-radius: 9999px;
  background: #141414;
  color: #ffffff !important;
  font-size: 13.5px;
  font-weight: 500;
  white-space: nowrap;
}
.gf-pill b {
  font-weight: 500;
  transition: transform 0.25s;
}
.gf-pill:hover b {
  transform: translateX(3px);
}
.gf-h2wrap .gf-cta {
  display: inline-flex;
  margin-top: 20px;
  pointer-events: auto;
}
.gf-panel {
  position: absolute;
  z-index: 35;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  opacity: 0;
  overflow: hidden;
  pointer-events: none;
}
.gf-devwrap {
  position: absolute;
  inset: 0;
  perspective: 1400px;
}
.gf-dev {
  position: absolute;
  left: 0;
  top: 0;
  filter: drop-shadow(0 30px 40px rgba(20, 40, 90, 0.35));
}
.gf-dev img {
  width: 100%;
  height: 100%;
}
.gf-devscreen {
  position: absolute;
  left: 13.4%;
  top: 7.3%;
  width: 77.8%;
  height: 42.4%;
  border-radius: 3.2%;
  background: linear-gradient(160deg, #1b1b1b, #000000 60%);
  opacity: 0;
}
.gf-skytext {
  position: absolute;
  z-index: 38;
  inset: 0;
  pointer-events: none;
  color: #ffffff;
  font-size: clamp(22px, 3.3vw, 54px);
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.1;
}
.gf-skytext p {
  position: absolute;
}
.gf-st1 {
  left: var(--gut);
  top: var(--gut);
}
.gf-st2 {
  right: var(--gut);
  bottom: var(--gut);
  text-align: right;
}
.gf-skytext span {
  display: inline-block;
  opacity: 0;
  filter: blur(8px);
  transform: translateY(0.3em);
  transition: opacity 0.55s ease, filter 0.55s ease, transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.gf-skytext.gf-on span {
  opacity: 1;
  filter: blur(0);
  transform: translateY(0);
}
.gf-skytext.gf-on .gf-st2 span {
  transition-delay: 0.25s;
}
.gf-skytext .gf-g2 {
  color: rgba(255, 255, 255, 0.65);
}
.gf-blackout {
  position: absolute;
  z-index: 40;
  inset: 0;
  background: #000000;
  opacity: 0;
  pointer-events: none;
}
@media (max-width: 639px) {
  .gf-h1 {
    top: calc(var(--gf-h) * 0.2);
  }
  .gf-hero-meta {
    top: calc(var(--gf-h) * 0.2 + clamp(28px, 7.6vw, 136px) * 1.1 + 16px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .gf-root * {
    transition: none !important;
  }
}
`;
