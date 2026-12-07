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
      })),
      {
        userAgent: "*",
        allow: "/",
        disallow: "/offline.html",
      },
    ],
    sitemap: "https://patelmihir.vercel.app/sitemap.xml",
    host: "https://patelmihir.vercel.app",
  };
}
