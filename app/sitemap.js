import { work } from "./data/work"
import { siteUrl, updated } from "@/lib/site"
import { allCards } from "@/lib/posts"

export const revalidate = 3600

export default async function sitemap() {
  const pages = ["", "/services", "/about", "/blog", ...work.map((w) => w.href), "/snapfold/privacy", "/cricdeck/privacy", "/clearfocus/privacy"]
  const posts = await allCards()
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date(updated) })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, ...(p.updatedAt || p.publishedAt ? { lastModified: new Date(p.updatedAt || p.publishedAt) } : {}) })),
  ]
}
