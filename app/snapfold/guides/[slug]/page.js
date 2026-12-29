import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import JsonLd from "../../../components/site/JsonLd"
import { faqNode, pageGraph } from "@/lib/site"
import { changed, guide, guideHref, guideIcon, snapMeta, tie } from "../../facts"
import Icon from "../../Icon"
import Shell, { Play } from "../../Shell"
import s from "../../snapfold.module.css"
import { GUIDES } from "../data"

export const dynamicParams = false
export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }))
export const viewport = { themeColor: "#4b2be0" }

/* as many whole sentences of the answer as a search result shows */
function brief(answer) {
  const parts = answer.match(/[^.]+(?:\.(?!\s|$)[^.]*)*\.(?:\s|$)/g) || [answer]
  let out = parts[0].trim()
  for (const p of parts.slice(1)) { if (`${out} ${p.trim()}`.length > 165) break; out = `${out} ${p.trim()}` }
  return out
}
const short = {
  "signature-for-online-form": "Sign on white paper, take a photo, crop it close and set the size limit to 20 KB. The steps for an online form, on your Android phone.",
  "remove-background": "Take the plain background off a logo or signature and save it as a see-through PNG. The steps on your Android phone, with nothing uploaded.",
}
const pageOf = (g) => ({ title: g.title.length > 50 ? g.title : `${g.title} | SnapFold`, description: short[g.slug] || brief(g.answer), path: guideHref(g.slug) })

export async function generateMetadata({ params }) {
  const g = guide((await params).slug)
  return g ? { ...snapMeta({ ...pageOf(g), type: "article" }) } : {}
}

/** **Bold** button names, as they are written in the app. */
const rich = (text) => tie(text).split("**").map((t, i) => (i % 2 ? <b key={i}>{t}</b> : t))

export default async function GuidePage({ params }) {
  const g = guide((await params).slug)
  if (!g) notFound()
  const page = pageOf(g)
  return (
    <Shell>
      <JsonLd data={pageGraph({ ...page, name: g.short, trail: [["SnapFold", "/snapfold"], ["Guides", "/snapfold/guides"]], modified: changed, extra: [faqNode(page.path, g.qa)] })} />
      <article id="main" className={s.wrap}>
        <header className={s.head}>
          <nav className={s.crumbs} aria-label="Breadcrumb"><Link href="/snapfold">SnapFold</Link><Link href="/snapfold/guides">Guides</Link><span aria-current="page">{g.short}</span></nav>
          <h1>{tie(g.title)}</h1>
          <p className={s.lead}>{tie(g.answer)}</p>
        </header>
        <div className={s.guide}>
          <section className={s.steps}>
            <h2>Steps</h2>
            <ol>{g.steps.map((t) => <li key={t}><p>{rich(t)}</p></li>)}</ol>
          </section>
          <div className={s.shot}><Image src={`/snapfold/guides/${g.image}.webp`} alt={g.alt} width={600} height={1040} sizes="(max-width: 860px) 70vw, 340px" /></div>
          <div className={s.after}>
            {g.table && (
              <table>
                <caption>{g.table.caption}</caption>
                <thead><tr>{g.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{g.table.rows.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
              </table>
            )}
            <section><h2>Good to know</h2><ul className={s.tips}>{g.know.map((k) => <li key={k}>{tie(k)}</li>)}</ul></section>
            <section><h2>Questions</h2>{g.qa.map(([q, a]) => <div key={q} className={s.qa}><h3>{tie(q)}</h3><p>{tie(a)}</p></div>)}</section>
            <section><h2>Related guides</h2><ul className={s.index}>{g.more.map((m) => <li key={m}><Link href={guideHref(m)}><Icon name={guideIcon(m)} />{tie(guide(m).title)}</Link></li>)}</ul></section>
          </div>
        </div>
      </article>
      <section className={s.safe}><div className={`${s.wrap} ${s.getIn}`}><h2>Do it on your phone.</h2><div className={s.acts}><Play /><Link href="/snapfold">See all 38 tools</Link></div></div></section>
    </Shell>
  )
}
