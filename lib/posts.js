import { getPublishedPosts, slugify } from "@/lib/supabase"
import { tidy } from "@/lib/tidy"

/* A post without a cover photo gets one of the site's own paintings: by subject if one fits, otherwise by its title. */
const paintings = [
  ["parrot", "lotus", /\bAI\b|artificial|\bLLM|chatbot|machine learning/i],
  ["kingfisher", "haldi", /speed|performance|faster|optimi[sz]/i],
  ["pots", "leaf", /database|\bSQL|postgres|storage/i],
  ["roots", "neel", /back.?end|\bAPI|server|infrastructure/i],
  ["peacock", "haldi", /front.?end|design|\bCSS|\bUI\b/i],
  ["house", "lotus", /./],
]
function paintingFor(title) {
  const fit = paintings.slice(0, -1).find(([, , words]) => words.test(title))
  const [art, color] = fit || paintings[[...title].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % paintings.length]
  return { art, color }
}

const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim()
const day = (value, month) => (value ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month, year: "numeric", timeZone: "Asia/Kolkata" }) : "")

/** Only what a page shows. Nothing else that is stored with a post, such as old likes and comments, leaves the server. */
export function toCard(post) {
  const blocks = Array.isArray(post.blocks) ? post.blocks : []
  const meta = blocks.find((b) => b?.type === "meta")
  const title = post.title || "Untitled"
  const summary = post.subtitle || meta?.subtitle || text(blocks.find((b) => b?.type === "paragraph" && b.content?.trim())?.content || "").slice(0, 160)
  const words = text(blocks.map((b) => (["paragraph", "heading", "h2", "quote"].includes(b?.type) && b.content) || "").join(" ")).split(" ").length
  return {
    id: post.id,
    slug: slugify(post.title || post.id),
    title,
    summary,
    cover: post.cover_image || meta?.cover_image || blocks.find((b) => b?.type === "image")?.url || "",
    ...paintingFor(title),
    tags: Array.isArray(post.tags) && post.tags.length > 0 ? post.tags : ["Engineering"],
    date: day(post.published_at, "long"),
    publishedAt: post.published_at || null,
    updatedAt: post.updated_at || null,
    words,
    minutes: Math.max(1, Math.ceil(words / 200)),
  }
}

/** One or two sentences for search results: the summary, and the start of the essay when the summary is short. */
export function describe(post) {
  const { summary, title } = toCard(post)
  if (summary.length >= 100) return summary.slice(0, 160)
  const body = text((Array.isArray(post.blocks) ? post.blocks : []).map((b) => (b?.type === "paragraph" && b.content) || "").join(" "))
  const full = [summary && (/[.!?]$/.test(summary) ? summary : `${summary}.`), body.startsWith(summary) ? body.slice(summary.length).replace(/^[\s.]+/, "") : body].filter(Boolean).join(" ")
  return full.length > 158 ? `${full.slice(0, 157).replace(/\s+\S*$/, "")}\u2026` : full || `${title}, an essay by Avinash Raj`
}

export async function allCards() {
  return ((await getPublishedPosts()) || []).map(toCard)
}

export async function latestCard() {
  return (await allCards())[0] || null
}

/** The body of a post, ready to show, with an id on every heading so that the contents list can point at it. */
export function toBody(post) {
  const used = new Set(), headings = [], parts = []
  const heading = (inner) => {
    const name = text(inner), base = slugify(name) || "part"
    if (!name) return ""
    let id = base, n = 2
    while (used.has(id)) id = `${base}-${n++}`
    used.add(id)
    headings.push({ id, name })
    return `<h2 id="${id}">${inner.replace(/&nbsp;/g, " ").trim()}</h2>`
  }
  /* text that follows text is one piece, so that the spacing between any two paragraphs is the same */
  const write = (html, key) => {
    if (!html) return
    const last = parts.at(-1)
    if (last?.type === "html") last.html += html
    else parts.push({ key, type: "html", html })
  }
  for (const [i, b] of (Array.isArray(post.blocks) ? post.blocks : []).entries()) {
    const key = b?.id || `part-${i}`
    if (b?.type === "paragraph" && b.content) write(tidy(b.content).replace(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi, (_, inner) => heading(inner)), key)
    else if ((b?.type === "heading" || b?.type === "h2") && b.content) write(heading(text(b.content)), key)
    else if (b?.type === "image" && (b.url || b.src)) parts.push({ key, type: "image", src: b.url || b.src, caption: b.caption || "" })
    else if ((b?.type === "quote" || b?.type === "code") && b.content?.trim()) parts.push({ key, type: b.type, text: b.content.trim() })
    else if (b?.type === "divider") parts.push({ key, type: "divider" })
  }
  return { parts, headings }
}
