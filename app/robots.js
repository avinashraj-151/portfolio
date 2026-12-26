import { siteUrl } from "@/lib/site"

const disallow = ["/api/", "/blog/write", "/blog/stories", "/blog/manage"]

/* Search engines and AI assistants are both welcome. The assistants are named so there is no doubt. */
const assistants = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot"]

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow }, { userAgent: assistants, allow: "/", disallow }],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
