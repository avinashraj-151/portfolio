import { work } from "./data/work"
import { changed, guideHref, guideOrder } from "./snapfold/facts"
import { siteUrl, updated } from "@/lib/site"
import { allCards } from "@/lib/posts"

export const revalidate = 3600

export default async function sitemap() {
  const pages = ["", "/services", "/about", "/blog", ...work.map((w) => w.href).filter((h) => h !== "/snapfold"), "/cricdeck/privacy", "/clearfocus/privacy"]
  const posts = await allCards()
  const snapfold = ["/snapfold", "/snapfold/guides", ...guideOrder.map((g) => guideHref(g.slug)), "/snapfold/privacy"]
  const hop = ["/hopto13", "/hopto13/privacy", "/hopto13/terms"]
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date(path === "" ? changed : updated) })),
    ...snapfold.map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date(changed) })),
    ...hop.map((path) => ({ url: `${siteUrl}${path}`, lastModified: new Date("2027-01-02") })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, ...(p.updatedAt || p.publishedAt ? { lastModified: new Date(p.updatedAt || p.publishedAt) } : {}) })),
  ]
}
