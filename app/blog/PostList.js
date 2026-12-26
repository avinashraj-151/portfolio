"use client"

import { useState } from "react"
import Palm from "@/app/components/site/Palm"

const PER_PAGE = 8

/** Every post, newest first. Search and topics only turn up once there are enough posts to need them. */
export default function PostList({ posts }) {
  const [query, setQuery] = useState("")
  const [topic, setTopic] = useState(null)
  const [page, setPage] = useState(1)

  const topics = [...new Set(posts.flatMap((p) => p.tags))]
  const q = query.trim().toLowerCase()
  const found = posts.filter((p) => (!topic || p.tags.includes(topic)) && (!q || [p.title, p.summary, ...p.tags].some((t) => t.toLowerCase().includes(q))))
  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE))
  const shown = found.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const search = (value) => { setQuery(value); setPage(1) }
  const choose = (value) => { setTopic(topic === value ? null : value); setPage(1) }
  const turn = (n) => { setPage(n); document.getElementById("posts")?.scrollIntoView() }

  return (
    <div id="posts">
      {posts.length > 3 && (
        <div className="tools">
          <input type="search" aria-label="Search posts" placeholder="Search posts" value={query} onChange={(e) => search(e.target.value)} />
          {topics.length > 1 && topics.map((t) => <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => choose(t)}>{t}</button>)}
        </div>
      )}
      {shown.length > 0 ? (
        <ol className="pothi">{shown.map((p, i) => <Palm key={p.id} post={p} first={i === 0 && page === 1 && !q && !topic} />)}</ol>
      ) : (
        <>
          <p className="lead">Nothing matches “{query || topic}”.</p>
          <div className="acts" style={{ marginTop: 20 }}><button type="button" className="btn alt" onClick={() => { search(""); setTopic(null) }}>Show all posts</button></div>
        </>
      )}
      {pages > 1 && (
        <nav className="pages" aria-label="Pages">
          <button type="button" disabled={page === 1} onClick={() => turn(page - 1)}>Back</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => <button key={n} type="button" aria-current={n === page ? "page" : undefined} onClick={() => turn(n)}>{n}</button>)}
          <button type="button" disabled={page === pages} onClick={() => turn(page + 1)}>Next</button>
        </nav>
      )}
    </div>
  )
}
