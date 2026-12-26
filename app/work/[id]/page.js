import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import Demo from "../../components/demos"
import JsonLd from "../../components/site/JsonLd"
import River from "../../components/site/River"
import Questions from "../../components/site/Questions"
import { questions } from "../../data/questions"
import { project, work } from "../../data/work"
import { byPerson, email, faqNode, pageGraph, pageMeta } from "@/lib/site"

const stories = work.filter((w) => w.href.startsWith("/work/"))

export const dynamicParams = false
export const generateStaticParams = () => stories.map(({ id }) => ({ id }))

export async function generateMetadata({ params }) {
  const w = project((await params).id)
  return w ? pageMeta({ title: w.title, description: w.desc, path: w.href }) : {}
}

function Text({ part }) {
  if (!part) return null
  const [head, ...paragraphs] = part
  return <div className="text"><h2>{head}</h2><div className="body">{paragraphs.map((p) => <p key={p}>{p}</p>)}</div></div>
}

export default async function WorkPage({ params }) {
  const { id } = await params
  const w = stories.find((x) => x.id === id)
  if (!w) notFound()
  const dark = w.color === "neel" || w.color === "leaf"
  const next = work[(work.indexOf(w) + 1) % work.length]
  const [whatHead, ...points] = w.what

  return (
    <div className="mx">
    <article className="case">
      <JsonLd
        data={pageGraph({
          title: w.title, description: w.desc, path: w.href, name: w.name,
          extra: [{ "@type": w.os === "Web" ? "WebApplication" : "SoftwareApplication", name: w.name, description: w.line, applicationCategory: w.category, operatingSystem: w.os, creator: byPerson, ...(w.url ? { url: w.url } : {}) }, ...(questions[id] ? [faqNode(w.href, questions[id])] : [])],
        })}
      />
      <section className={`page ${w.color === "white" ? "lotus" : w.color} ${dark ? "on-dark" : ""}`} style={{ paddingBottom: 0 }}>
        <div className="wrap split">
          <h1>{w.name}</h1>
          <div className="copy">
            <p className="lead">{w.line}</p>
            <div className="acts">
              {w.url
                ? <a className="btn" href={w.url} target="_blank" rel="noopener">Visit {w.name}</a>
                : <a className="btn" href={`mailto:${email}?subject=${w.name}`}>Ask me about {w.name}</a>}
            </div>
          </div>
        </div>
        <River className="pool" fish={[w.id]} water={dark ? "rgba(255,255,255,.22)" : "rgba(34,26,107,.2)"} />
      </section>
      <div className="edge" aria-hidden="true" />

      <section className="band white" style={{ paddingBlock: "clamp(36px,4vw,56px)" }}>
        <div className="wrap"><dl className="meta">{Object.entries(w.meta).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
      </section>

      {w.shot && (
        <div className="wrap">
          <figure>
            <div className="shot"><Image src={w.shot.src} alt={w.shot.alt} width={w.shot.width} height={w.shot.height} sizes="(max-width: 1400px) 92vw, 1280px" quality={75} /></div>
            <figcaption>{w.shot.alt}</figcaption>
          </figure>
        </div>
      )}

      <section className="band white">
        <div className="wrap">
          <Text part={w.why} />
          <div className="text"><h2>{whatHead}</h2><div className="body"><ul className="ticks">{points.map((p) => <li key={p}>{p}</li>)}</ul></div></div>
          <Text part={w.how} />
        </div>
      </section>

      {w.demo && (
        <section className="band haldi">
          <div className="wrap split"><div className="copy"><h2>{w.demoHead}</h2></div><Demo name={w.demo} /></div>
        </section>
      )}

    </article>
      <Questions list={questions[id]} />
      <section className={`band next ${next.color === "white" || (next.color === "haldi" && w.demo) ? "lotus" : next.color} ${next.color === "neel" || next.color === "leaf" ? "on-dark" : ""}`} style={{ paddingBlock: "clamp(40px,5vw,72px)" }}>
        <div className="wrap"><Link href={next.href}><span><span className="lead">Next project</span><br /><span className="big">{next.name}</span></span></Link></div>
      </section>
    </div>
  )
}
