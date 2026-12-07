import { ImageResponse } from "next/og";

export const alt = "Mihir Patel (patelmihir2715) — Full Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: "#111111",
          color: "#EFE5D3",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          border: "1px solid #262626",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
            <span
              style={{
                fontSize: "48px",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                color: "#FFFFFF",
              }}
            >
              M
            </span>
            <span
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                background: "#D4430C",
                display: "flex",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid #2E2E2E",
              background: "#181818",
              fontSize: "18px",
              color: "#A3A3A3",
              letterSpacing: "0.06em",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                background: "#D4430C",
                display: "flex",
              }}
            />
            <span>PATELMIHIR2715 · PORTFOLIO</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 1.04,
              color: "#FFFFFF",
            }}
          >
            Mihir Patel
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: "#A3A3A3",
            }}
          >
            Full Stack Engineer · React, TypeScript, Node.js, PostgreSQL &amp; Redis
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #262626",
            paddingTop: "28px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "14px" }}>
            <span
              style={{
                padding: "10px 18px",
                borderRadius: "9999px",
                background: "#F4A3EF",
                color: "#141414",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              CarpoolApp · 50+ APIs
            </span>
            <span
              style={{
                padding: "10px 18px",
                borderRadius: "9999px",
                background: "#8FC3F2",
                color: "#141414",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              Motibhai Amin Portal
            </span>
            <span
              style={{
                padding: "10px 18px",
                borderRadius: "9999px",
                background: "#F8D08F",
                color: "#141414",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              600+ DSA · CodeChef 2-Star
            </span>
          </div>

          <span style={{ fontSize: "20px", color: "#D4430C", fontWeight: 600 }}>
            patelmihir.vercel.app
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
