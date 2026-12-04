"use client";

import * as React from "react";

type Tone = "w" | "g";
type Tok =
  | { k: "w"; s: string; t: Tone }
  | { k: "two"; a: [string, Tone][]; b: [string, Tone][] }
  | { k: "svg"; id: "aster" | "pixel" | "spark" | "pill"; h: number; dy?: number }
  | { k: "stk"; w: number; items: { s: string; c: string; x: number; y: number; r: number }[] };

const PINK = "#F4A3EF";
const PEACH = "#F8D08F";
const SKY = "#A6CDF8";
const ORANGE = "#F7AD6E";
const VIOLET = "#E49CF4";

const TWO_STK = [
  { s: "Motion with intent", c: PINK, x: 0.05, y: -0.66, r: 4 },
  { s: "Every frame counts", c: PEACH, x: 3.9, y: -0.78, r: -9 },
  { s: "Built to ship", c: SKY, x: 0.35, y: 2.15, r: 5 },
];

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Cache = Record<string, string>;
const put = (el: HTMLElement | null, prop: string, v: string) => {
  if (!el) return;
  const holder = el as HTMLElement & { __ks?: Cache };
  const m = holder.__ks || (holder.__ks = {});
  if (m[prop] === v) return;
  m[prop] = v;
  el.style.setProperty(prop, v);
};

function InlineMark({ id, h }: { id: "aster" | "pixel" | "spark" | "pill"; h: number }) {
  if (id === "aster") {
    return (
      <svg viewBox="0 0 24 24" style={{ height: h + "em", width: h + "em" }} aria-hidden="true">
        {[0, 30, 60, 90, 120, 150].map((a) => (
          <rect
            key={a}
            x="11"
            y="1.5"
            width="2"
            height="21"
            rx="1"
            fill="#F4A3EF"
            transform={`rotate(${a} 12 12)`}
          />
        ))}
      </svg>
    );
  }
  if (id === "pixel") {
    return (
      <svg
        viewBox="0 0 6 6"
        shapeRendering="crispEdges"
        style={{ height: h + "em", width: h + "em" }}
        aria-hidden="true"
      >
        <rect x="4" y="0" width="2" height="2" fill="#D4430C" />
        <rect x="2" y="2" width="2" height="2" fill="#D4430C" />
        <rect x="0" y="4" width="2" height="2" fill="#D4430C" />
        <rect x="2" y="4" width="2" height="2" fill="#F8D08F" />
      </svg>
    );
  }
  if (id === "spark") {
    return (
      <svg viewBox="0 0 48 48" style={{ height: h + "em", width: h + "em" }} aria-hidden="true">
        <path
          d="M24 2 L29 19 L46 24 L29 29 L24 46 L19 29 L2 24 L19 19 Z"
          fill="#F6E37A"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" style={{ height: h + "em", width: h + "em" }} aria-hidden="true">
      <circle cx="24" cy="24" r="20" fill="#8FC3F2" />
      <circle cx="17" cy="20" r="2.5" fill="#141414" />
      <circle cx="31" cy="20" r="2.5" fill="#141414" />
      <path
        d="M16 29 C19 34, 29 34, 32 29"
        fill="none"
        stroke="#141414"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function KineticSentence() {
  const rootRef = React.useRef<HTMLDivElement>(null);

  const SENTENCE: Tok[] = React.useMemo(
    () => [
      { k: "two", a: [["Designing", "g"], ["motion", "w"]], b: [["that guides", "w"], ["people.", "g"]] },
      { k: "svg", id: "spark", h: 0.72, dy: -0.05 },
      { k: "svg", id: "aster", h: 0.58, dy: 0.45 },
      { k: "w", s: "Crafting", t: "g" },
      {
        k: "stk",
        w: 4.4,
        items: [
          { s: "precise", c: ORANGE, x: 0, y: -0.52, r: -5 },
          { s: "and resilient", c: VIOLET, x: 0.55, y: 0.32, r: 7 },
        ],
      },
      { k: "w", s: "full-stack", t: "g" },
      { k: "w", s: "systems.", t: "w" },
      { k: "w", s: "Mihir Patel", t: "w" },
      { k: "w", s: "– builds", t: "g" },
      { k: "stk", w: 3.9, items: [{ s: "scalable", c: PINK, x: 0.1, y: 0.05, r: -7 }] },
      { k: "svg", id: "pill", h: 0.72, dy: 0.05 },
      { k: "w", s: "Node,", t: "w" },
      { k: "w", s: "Postgres", t: "w" },
      { k: "w", s: "& React", t: "g" },
      { k: "w", s: "products", t: "w" },
      { k: "w", s: "that ship", t: "g" },
      { k: "w", s: "fast", t: "w" },
      { k: "w", s: "through", t: "g" },
      { k: "w", s: "clean", t: "w" },
      { k: "svg", id: "pixel", h: 0.62, dy: 0.05 },
      { k: "w", s: "code.", t: "w" },
    ],
    []
  );

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const q = (s: string) => root.querySelector(s) as HTMLElement;
    const qa = (s: string) => Array.from(root.querySelectorAll(s)) as HTMLElement[];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const trackB = q(".ks-track");
    const stageB = q(".ks-stage");
    const line = q(".ks-line");
    const rings = qa(".ks-ring");
    const lchars = qa(".ks-line .ks-c");
    const pops = qa(".ks-line [data-pop]");

    let W = 0;
    let H = 0;
    let startX = 0;
    let distB = 1;
    const cx: number[] = [];
    const pw: number[] = [];

    const measure = () => {
      W = stageB.clientWidth;
      H = stageB.clientHeight;
      const prev = line.style.transform;
      line.style.transform = "none";
      const lr = line.getBoundingClientRect();
      lchars.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        cx[i] = r.left - lr.left + r.width / 2;
      });
      pops.forEach((p, i) => {
        const r = p.getBoundingClientRect();
        pw[i] = r.left - lr.left + r.width * 0.3;
      });
      const lineW = Math.max(
        lr.width,
        ...lchars.map((c) => c.getBoundingClientRect().right - lr.left)
      );
      line.style.transform = prev;
      startX = W * 0.06;
      distB = Math.max(1, lineW + startX - W * 0.92);
      trackB.style.height = Math.round(H + distB * 0.95) + "px";
    };

    const prog = () => {
      const r = trackB.getBoundingClientRect();
      const span = Math.max(1, r.height - H);
      return clamp(-r.top / span);
    };

    let sB = 0;
    let first = true;
    let raf = 0;
    let running = true;
    let last = performance.now();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!running) return;
      const dt = Math.min(64, now - last);
      last = now;
      const k = reduce || first ? 1 : 1 - Math.pow(1 - 0.13, dt / 16.7);
      first = false;

      const tb = prog();
      sB += (tb - sB) * k;
      if (Math.abs(tb - sB) < 1e-5) sB = tb;

      const tx = startX - sB * distB;
      put(line, "transform", `translate3d(${tx.toFixed(1)}px,-50%,0)`);
      rings.forEach((rg, i) =>
        put(rg, "transform", `translate3d(${(tx * (0.16 + i * 0.07)).toFixed(1)}px,0,0)`)
      );

      const bTop = trackB.getBoundingClientRect().top;
      stageB.classList.toggle("ks-in", bTop < H * 0.25);

      if (bTop < H * 1.2 && bTop > -(H + distB) - H) {
        const tail = smooth(0.82, 1, sB) * W * 0.45;
        lchars.forEach((c, i) => {
          const xs = cx[i] + tx - tail;
          const j = reduce ? 0 : smooth(W * 0.64, W * 0.94, xs);
          const o = reduce ? 1 : 1 - smooth(W * 0.82, W * 0.97, xs);
          const dy = (rnd(i) - 0.5) * 0.9 * j;
          const rr = (rnd(i + 99) - 0.5) * 60 * j;
          put(
            c,
            "transform",
            j < 0.002
              ? "none"
              : `translate3d(0,${dy.toFixed(3)}em,0) rotate(${rr.toFixed(1)}deg)`
          );
          put(c, "opacity", o.toFixed(3));
        });
        pops.forEach((p, i) =>
          p.classList.toggle("ks-on", pw[i] + tx - tail < W * 0.88)
        );
      }
    };

    measure();
    raf = requestAnimationFrame(frame);

    const ro = new ResizeObserver(measure);
    ro.observe(stageB);
    const io = new IntersectionObserver((es) => {
      running = es.some((e) => e.isIntersecting);
      last = performance.now();
    });
    io.observe(root);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [SENTENCE]);

  const word = (s: string, t: Tone, key: string) => (
    <span key={key} className={`ks-w ks-${t}`}>
      {Array.from(s).map((c, i) => (
        <span key={i} className="ks-c">
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </span>
  );

  return (
    <div ref={rootRef} className="ks-root">
      <style>{KS_CSS}</style>
      <section className="ks-track" aria-label="Kinetic engineering statement">
        <div className="ks-stage">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="ks-ring"
              style={{ ["--i" as string]: i } as React.CSSProperties}
            />
          ))}
          <p className="ks-line">
            {SENTENCE.map((tk, i) => {
              if (tk.k === "w") return [word(tk.s, tk.t, "w" + i), " "];
              if (tk.k === "two") {
                return [
                  <span key={"t" + i} className="ks-two">
                    <span className="ks-tl">
                      {tk.a.map((p, j) => [
                        word(p[0], p[1], "a" + j),
                        j < tk.a.length - 1 ? " " : null,
                      ])}
                    </span>
                    <span className="ks-tl">
                      {tk.b.map((p, j) => [
                        word(p[0], p[1], "b" + j),
                        j < tk.b.length - 1 ? " " : null,
                      ])}
                    </span>
                    {TWO_STK.map((st, j) => (
                      <span
                        key={j}
                        className="ks-stkpos"
                        style={{ left: st.x + "em", top: st.y + "em" }}
                      >
                        <span
                          className="ks-stk"
                          data-pop=""
                          style={
                            {
                              ["--r" as string]: st.r + "deg",
                              background: st.c,
                            } as React.CSSProperties
                          }
                        >
                          {st.s}
                        </span>
                      </span>
                    ))}
                  </span>,
                  " ",
                ];
              }
              if (tk.k === "svg") {
                return [
                  <span
                    key={"s" + i}
                    className="ks-pop ks-icon"
                    data-pop=""
                    style={
                      {
                        height: tk.h + "em",
                        ["--dy" as string]: (tk.dy || 0) + "em",
                      } as React.CSSProperties
                    }
                  >
                    <InlineMark id={tk.id} h={tk.h} />
                  </span>,
                  " ",
                ];
              }
              return [
                <span
                  key={"k" + i}
                  className="ks-stkgroup"
                  style={{ width: tk.w + "em" }}
                >
                  {tk.items.map((it, j) => (
                    <span
                      key={j}
                      className="ks-stkpos"
                      style={{ left: it.x + "em", top: `calc(50% + ${it.y}em)` }}
                    >
                      <span
                        className="ks-stk"
                        data-pop=""
                        style={
                          {
                            ["--r" as string]: it.r + "deg",
                            background: it.c,
                          } as React.CSSProperties
                        }
                      >
                        {it.s}
                      </span>
                    </span>
                  ))}
                </span>,
                " ",
              ];
            })}
          </p>
        </div>
      </section>
    </div>
  );
}

const KS_CSS = `
.ks-root {
  --ks-h: calc(100svh - 64px);
  --ks-h: calc(100dvh - 64px);
  position: relative;
  width: 100%;
  background: #000000;
  color: #ffffff;
  overflow-x: clip;
}
.ks-track {
  position: relative;
  height: calc(var(--ks-h) * 4.5);
  background: #000000;
}
.ks-stage {
  position: sticky;
  top: 64px;
  height: var(--ks-h);
  overflow: hidden;
  background: #000000;
  color: #ffffff;
}
.ks-ring {
  position: absolute;
  width: calc(var(--ks-h) * (0.6 + var(--i) * 0.18));
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.07);
  top: calc(var(--ks-h) * (0.08 + var(--i) * 0.17));
  left: calc(30% + var(--i) * 26%);
  pointer-events: none;
}
.ks-line {
  position: absolute;
  left: 0;
  top: 50%;
  white-space: nowrap;
  font-size: clamp(32px, 5.2vw, 86px);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.08;
  will-change: transform;
}
.ks-w {
  display: inline-block;
  white-space: nowrap;
}
.ks-stage .ks-line > * {
  opacity: 0;
  transition: opacity 0.6s ease;
}
.ks-stage.ks-in .ks-line > * {
  opacity: 1;
}
.ks-c {
  display: inline-block;
}
.ks-w.ks-g {
  color: #7a7a7a;
}
.ks-w.ks-w {
  color: #ffffff;
}
.ks-two {
  position: relative;
  display: inline-block;
  vertical-align: middle;
  line-height: 1.02;
  margin-right: 0.35em;
}
.ks-tl {
  display: block;
}
.ks-pop {
  display: inline-block;
  vertical-align: middle;
  transform: translateY(var(--dy, 0)) scale(0) rotate(-30deg);
  opacity: 0;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.2s;
}
.ks-pop.ks-on {
  transform: translateY(var(--dy, 0)) scale(1) rotate(0deg);
  opacity: 1;
}
.ks-icon svg {
  display: block;
}
.ks-stkgroup {
  position: relative;
  display: inline-block;
  height: 1em;
  vertical-align: middle;
}
.ks-stkpos {
  position: absolute;
  width: 0;
  height: 0;
}
.ks-stk {
  position: absolute;
  left: 0;
  top: 0;
  display: inline-block;
  padding: 0.34em 0.72em;
  border-radius: 0.35em;
  font-size: 0.3em;
  line-height: 1;
  font-weight: 600;
  letter-spacing: 0;
  color: #141414;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  transform: rotate(var(--r)) scale(0);
  opacity: 0;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.2s;
}
.ks-stk.ks-on {
  transform: rotate(var(--r)) scale(1);
  opacity: 1;
}
.ks-stkgroup .ks-stk {
  font-size: 0.38em;
  transform: translateY(-50%) rotate(var(--r)) scale(0);
}
.ks-stkgroup .ks-stk.ks-on {
  transform: translateY(-50%) rotate(var(--r)) scale(1);
}
`;
