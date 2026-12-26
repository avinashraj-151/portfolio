import Link from "next/link"
import { redirect } from "next/navigation"
import { auth, signIn, signOut } from "@/auth"
import { listDrafts, getPublishedPosts } from "@/lib/supabase"
import StoriesClient from "./StoriesClient"

export const metadata = {
  title: "Your Stories | Avinash Raj",
  description: "Manage drafts, edit, and delete published blog posts.",
  robots: { index: false, follow: false },
}

async function enter() {
  "use server"
  await signIn("google", { redirectTo: "/blog/stories" })
}

async function leave() {
  "use server"
  await signOut({ redirectTo: "/blog" })
}

function Door() {
  return (
    <div className="mx">
      <section className="page haldi">
        <div className="wrap">
          <h1>Writing desk</h1>
          <p className="lead">This part is for Avinash, to write and edit posts. To read, you do not need to sign in.</p>
          <form className="acts" style={{ marginTop: 28 }} action={enter}>
            <button type="submit" className="btn">Sign in with Google</button>
            <Link className="btn alt" href="/blog">Read the blog</Link>
          </form>
        </div>
      </section>
      <div className="edge" aria-hidden="true" />
    </div>
  )
}

export default async function StoriesPage() {
  const session = await auth()

  // The one door for the owner. Nothing on the site links here.
  if (!session?.user) return <Door />
  if (session.user.role !== "admin") redirect("/blog")

  // 1. Fetch unpublished drafts
  const allDrafts = await listDrafts(session.user.email)
  const drafts = (allDrafts || [])
    .filter((d) => d.status === "draft")
    .map((draft) => {
      // Find first paragraph text for snippet
      const firstP = Array.isArray(draft.blocks)
        ? draft.blocks.find((b) => b && b.type === "paragraph" && b.content)
        : null
      const snippet = firstP?.content
        ? firstP.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 140)
        : ""

      const dateStr = draft.updated_at
        ? new Date(draft.updated_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "Recently"

      return {
        id: draft.id,
        title: draft.title || "Untitled Draft",
        snippet: snippet || "No content written yet.",
        tags: Array.isArray(draft.tags) ? draft.tags : [],
        updated_at: draft.updated_at,
        date: dateStr,
        status: draft.status,
      }
    })

  // 2. Fetch published posts
  const rawPosts = await getPublishedPosts()
  const posts = (rawPosts || []).map((post) => {
    const meta = Array.isArray(post.blocks) ? post.blocks.find((b) => b.type === "meta") : null
    const coverImage =
      post.cover_image ||
      meta?.cover_image ||
      post.blocks?.find((b) => b && b.type === "image")?.url ||
      ""
    const subtitle =
      post.subtitle ||
      meta?.subtitle ||
      post.blocks
        ?.find((b) => b && b.type === "paragraph" && b.content)
        ?.content?.replace(/<[^>]+>/g, " ")
        .trim()
        .slice(0, 160) ||
      ""
    const dateStr = post.published_at
      ? new Date(post.published_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Recently"

    return {
      id: post.id,
      draft_id: post.draft_id,
      title: post.title || "Untitled Story",
      subtitle,
      coverImage,
      tags: Array.isArray(post.tags) ? post.tags : [],
      date: dateStr,
      published_at: post.published_at,
      status: post.status,
    }
  })

  return (
    <>
      <StoriesClient initialDrafts={drafts} initialPosts={posts} user={session.user} />
      <div className="mx">
        <form className="wrap leave" action={leave}><button type="submit" className="btn alt">Sign out</button></form>
      </div>
    </>
  )
}
