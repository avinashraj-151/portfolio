import Image from "next/image"
import Link from "next/link"
import JsonLd from "../../components/site/JsonLd"
import { pageGraph, siteUrl } from "@/lib/site"
import { changed, guideHref, guideIcon, guideOrder, shots, snapMeta, tie } from "../facts"
import Icon from "../Icon"
import Shell, { Play } from "../Shell"
import s from "../snapfold.module.css"

const page = {
  title: "SnapFold guides: PDFs and photos on Android, step by step",
  description: "21 short guides for Android: compress a photo to 50 KB, make a signature photo for a form, turn photos into a PDF, and sign, merge or shrink a PDF.",
  path: "/snapfold/guides",
}
export const metadata = snapMeta(page)
export const viewport = { themeColor: "#4b2be0" }

const graph = pageGraph({
  ...page, name: "Guides", trail: [["SnapFold", "/snapfold"]], modified: changed,
  extra: [{ "@type": "ItemList", name: "SnapFold guides", itemListElement: guideOrder.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.title, url: `${siteUrl}${guideHref(g.slug)}` })) }],
})

const pitch = { "compress-photo-to-50kb": "For exam, job and admission forms with a size limit.", "signature-for-online-form": "Sign on paper, take a photo, and fit it to the form." }
const [one, two, ...rest] = guideOrder
const groups = [["With a PDF", rest.filter((g) => g.kind === "pdf")], ["With a photo or picture", rest.filter((g) => g.kind === "image")]]

export default function GuidesPage() {
  return (
    <Shell>
      <JsonLd data={graph} />
      <div id="main" className={s.wrap}>
        <header className={s.head}>
          <nav className={s.crumbs} aria-label="Breadcrumb"><Link href="/snapfold">SnapFold</Link><span aria-current="page">Guides</span></nav>
          <h1>What do you need to do?</h1>
          <p className={s.lead}>Short steps for your phone, with the same button names you see in the app.</p>
        </header>
        <div className={s.pick}>
          {[one, two].map((g, i) => <article key={g.slug} className={`${s.job} ${i ? "" : s.deep}`}><div><h2><Link href={guideHref(g.slug)}>{tie(g.title)}</Link></h2><p>{pitch[g.slug]}</p></div><Image src={shots[i ? "sign" : "photo"].src} alt="" width={1080} height={1548} sizes="(max-width: 760px) 70vw, 340px" /></article>)}
        </div>
        {groups.map(([name, list]) => (
          <section key={name} className={s.rows}>
            <h2>{name}</h2>
            <ul className={s.index}>{list.map((g) => <li key={g.slug}><Link href={guideHref(g.slug)}><Icon name={guideIcon(g.slug)} />{tie(g.title)}</Link></li>)}</ul>
          </section>
        ))}
      </div>
      <section className={s.safe}><div className={`${s.wrap} ${s.getIn}`}><h2>38 PDF and photo tools in one app.</h2><div className={s.acts}><Play /><Link href="/snapfold">See what SnapFold does</Link></div></div></section>
    </Shell>
  )
}
