import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const aiAndSearchAgents = [
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "PerplexityBot",
    "Google-Extended",
    "Googlebot",
    "Bingbot",
  ];

  return {
    rules: [
      ...aiAndSearchAgents.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/admin", "/api/admin"],
      })),
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/offline.html", "/admin", "/api/admin"],
      },
    ],
    sitemap: "https://patelmihir.vercel.app/sitemap.xml",
    host: "https://patelmihir.vercel.app",
  };
}
