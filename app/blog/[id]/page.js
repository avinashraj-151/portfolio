import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { allCards, describe, toBody, toCard } from "@/lib/posts"
import { byPerson, email, pageGraph, pageMeta, siteUrl } from "@/lib/site"
import { getPost } from "@/lib/supabase"
import JsonLd from "../../components/site/JsonLd"
import Palm, { PostPicture } from "../../components/site/Palm"
import Postcard from "../../components/site/Postcard"
import Share from "../../components/site/Share"

export const revalidate = 60
export async function generateStaticParams() {
  return (await allCards()).map(({ slug }) => ({ id: slug }))
}

export async function generateMetadata({ params }) {
  const post = await getPost((await params).id)
  if (!post) return { title: "Post not found" }
  const card = toCard(post)
  const base = pageMeta({
    title: `${card.title} | Avinash Raj`,
    description: describe(post),
    path: `/blog/${card.slug}`,
    type: "article",
    ...(card.cover ? { image: card.cover } : {}),
  })
  return {
    ...base,
    openGraph: { ...base.openGraph, title: card.title, authors: ["Avinash Raj"], tags: card.tags, ...(card.publishedAt ? { publishedTime: card.publishedAt } : {}) },
  }
}

function Part({ part }) {
  switch (part.type) {
    case "html": return <div dangerouslySetInnerHTML={{ __html: part.html }} />
    case "quote": return <blockquote>{part.text}</blockquote>
    case "code": return <pre><code>{part.text}</code></pre>
    case "divider": return <hr />
    default: return (
      <figure>
        <Image src={part.src} alt={part.caption} width={1200} height={675} sizes="(max-width: 760px) 92vw, 680px" />
        {part.caption && <figcaption>{part.caption}</figcaption>}
      </figure>
    )
  }
}

export default async function BlogPostPage({ params }) {
  const post = await getPost((await params).id)
  if (!post) notFound()

  const card = toCard(post)
  const { parts, headings } = toBody(post)
  const others = (await allCards()).filter((p) => p.id !== card.id).slice(0, 2)
  const url = `${siteUrl}/blog/${card.slug}`
  const dark = !card.cover && (card.color === "neel" || card.color === "leaf")
  const graph = pageGraph({
    title: card.title,
    description: card.summary,
    path: `/blog/${card.slug}`,
    name: card.title,
    extra: [{
      "@type": "BlogPosting",
      headline: card.title,
      description: card.summary,
      url,
      mainEntityOfPage: url,
      author: byPerson,
      publisher: byPerson,
      keywords: card.tags.join(", "),
      wordCount: card.words,
      ...(card.cover ? { image: card.cover } : {}),
      ...(card.publishedAt ? { datePublished: card.publishedAt, dateModified: card.updatedAt || card.publishedAt } : {}),
    }],
  })

  return (
    <div className="mx">
      <JsonLd data={graph} />
      {/* how far through the post you are: a fish swims along the line under the menu */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="wake" aria-hidden="true"><i /><img src="/art/fish-gateexam.svg" alt="" width={460} height={240} /></div>

      <article>
        <div className={`page opening ${card.cover ? "lotus" : card.color} ${dark ? "on-dark" : ""}`}>
          <div className="wrap studio">
            <div>
              <Link href="/blog">All posts</Link>
              <h1>{card.title}</h1>
              {card.summary && <p className="lead">{card.summary}</p>}
              <p className="dated">{card.date && `${card.date}, `}{card.minutes} minute read</p>
            </div>
            <PostPicture post={card} priority sizes="(max-width: 900px) 92vw, 600px" />
          </div>
        </div>
        <div className="edge" aria-hidden="true" />

        <div className="band white">
          <div className={`wrap reading ${headings.length > 2 ? "with-toc" : ""}`}>
            {headings.length > 2 && (
              <nav className="toc" aria-label="In this post">
                <p>In this post</p>
                <ol>{headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.name}</a></li>)}</ol>
              </nav>
            )}
            <div className="prose">
              {parts.length > 0 ? parts.map((p) => <Part key={p.key} part={p} />) : <p>{card.summary}</p>}
            </div>
          </div>
        </div>
      </article>

      <section className="band lotus afterword">
        <div className="wrap khat-wrap">
          <div className="khat-lead">
            <h2>What do you think?</h2>
            <p className="lead">Send me a postcard. It comes straight to my inbox, and you do not need an account.</p>
            <h3>Or pass the post on</h3>
            <Share title={card.title} url={url} />
          </div>
          <Postcard to={email} subject={`About “${card.title}”`} />
        </div>
      </section>

      {others.length > 0 && (
        <section className="band white">
          <div className="wrap">
            <h2 className="more">Read next</h2>
            <ol className="pothi">{others.map((p) => <Palm key={p.id} post={p} as="h3" />)}</ol>
          </div>
        </section>
      )}
    </div>
  )
}
