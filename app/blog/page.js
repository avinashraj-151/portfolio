import { allCards } from "@/lib/posts"
import { pageGraph, pageMeta } from "@/lib/site"
import JsonLd from "../components/site/JsonLd"
import PostList from "./PostList"

/* The page is ready-made for everyone and checked for new posts once a minute. Publishing refreshes it at once. */
export const revalidate = 60

const page = {
  title: "Blog: software, AI and careers | Avinash Raj",
  description:
    "Essays by Avinash Raj on software engineering, AI, building GateExam and what is changing about the job of a developer.",
  path: "/blog",
}
export const metadata = pageMeta(page)

export default async function BlogPage() {
  const posts = await allCards()

  return (
    <div className="mx">
      <JsonLd data={pageGraph({ ...page, name: "Blog", type: "CollectionPage" })} />
      <section className="page neel on-dark night">
        <div className="wrap studio">
          <div>
            <h1>Blog</h1>
            <p className="lead">Notes on building software, and on what AI is changing about the job.</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/desk.svg" alt="A painting of a palm-leaf book on a stand, with an oil lamp, a bowl of makhana and a peacock feather pen, under the moon" width={700} height={540} />
        </div>
      </section>
      <div className="edge" aria-hidden="true" />
      <section className="band white">
        <div className="wrap">
          {posts.length > 0 ? <PostList posts={posts} /> : <p className="lead">The first essay is being written. Come back soon.</p>}
        </div>
      </section>
    </div>
  )
}
