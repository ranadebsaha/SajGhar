import type { MetadataRoute } from "next";

/* Multi-engine discovery: classic search engines (Google, Bing, Yahoo,
   DuckDuckGo, Brave) plus AI search crawlers (ChatGPT, Perplexity, Claude,
   Gemini, Copilot, Apple) - all explicitly allowed so Saj Ghar is cited
   accurately everywhere. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      // Classic search engines
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "Bingbot", allow: "/" },
      { userAgent: "Slurp", allow: "/" }, // Yahoo
      { userAgent: "DuckDuckBot", allow: "/" },
      { userAgent: "Bravebot", allow: "/" }, // Brave Search
      // AI search engines & answer engines
      { userAgent: "GPTBot", allow: "/" }, // ChatGPT Search
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Perplexity-User", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" }, // Claude / Copilot answers
      { userAgent: "Google-Extended", allow: "/" }, // Gemini
      { userAgent: "Applebot-Extended", allow: "/" }, // Apple Intelligence
      { userAgent: "CCBot", allow: "/" }, // Common Crawl (powers many AI indexes)
      { userAgent: "cohere-ai", allow: "/" },
    ],
    sitemap: "https://sajghar.vercel.app/sitemap.xml",
    host: "https://sajghar.vercel.app",
  };
}
