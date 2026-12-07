import { ImageResponse } from "next/og";
import { getBlogBySlug } from "@/lib/cms/repository";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function BlogPostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  const title = post?.title || "Engineering Note — Mihir Patel";
  const category = post?.category || "Engineering Blog";
  const readTime = post?.readTime || "Technical Deep Dive";
  const publishedAt = post?.publishedAt || "2026";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAFAFA",
          color: "#141414",
          padding: "58px 68px",
          fontFamily: "sans-serif",
          border: "1px solid #EAEAEA",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                background: "#D4430C",
              }}
            />
            <span
              style={{
                fontSize: "20px",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#5C5C5C",
                fontWeight: 600,
              }}
            >
              {category}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: "24px",
              fontWeight: 700,
              color: "#141414",
            }}
          >
            <span>M</span>
            <span style={{ color: "#D4430C" }}>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: title.length > 68 ? "46px" : "56px",
            lineHeight: 1.12,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "#141414",
            maxWidth: "1020px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "28px",
            borderTop: "2px solid #EAEAEA",
            fontSize: "20px",
            color: "#5C5C5C",
          }}
        >
          <span>Mihir Patel (patelmihir2715) · {publishedAt} · {readTime}</span>
          <span style={{ color: "#141414", fontWeight: 600 }}>
            patelmihir.vercel.app/blog/{slug}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
