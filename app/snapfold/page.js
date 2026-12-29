import Image from "next/image"
import Link from "next/link"
import JsonLd from "../components/site/JsonLd"
import { email, faqNode, pageGraph, person, siteUrl } from "@/lib/site"
import { app, changed, guide, guideHref, GUIDE_COUNT, jobs, names, shots, snapMeta, tie } from "./facts"
import { HOME_QA, LIMITS } from "./guides/data"
import Icon from "./Icon"
import Shell, { Play } from "./Shell"
import s from "./snapfold.module.css"

const page = {
  title: "SnapFold: PDF editor, image to PDF and photo compressor",
  description: "SnapFold is an Android app with 38 tools to convert, edit, sign and compress PDFs and photos on your phone. No account and no uploads.",
  path: "/snapfold",
}
export const metadata = snapMeta(page)
export const viewport = { themeColor: "#4b2be0" }

const url = `${siteUrl}/snapfold`
const maker = { "@type": "Person", "@id": person["@id"], name: person.name, url: person.url }
const graph = pageGraph({
  ...page,
  name: "SnapFold",
  modified: changed,
  extra: [
    {
      "@type": "MobileApplication", "@id": `${url}#app`, name: "SnapFold", description: page.description, url, downloadUrl: app, installUrl: app, sameAs: [app],
      image: `${siteUrl}/snapfold/app-icon.png`, screenshot: Object.values(shots).map((x) => `${siteUrl}${x.src}`),
      operatingSystem: "Android 7.0 or later", applicationCategory: "UtilitiesApplication", featureList: names.flatMap(([, list]) => list.map(([n]) => n)),
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, author: maker, publisher: maker, inLanguage: "en",
    },
    faqNode("/snapfold", HOME_QA),
  ],
})

/* a tool to stand for each limit, in grey */
const off = ["Word to PDF", "Add Text to Image", "PowerPoint to PDF", "Sign PDF", "Remove Solid Background", "Crop PDF", "Compress PDF", "Images to PDF"]

function Shot({ id, sizes, eager }) {
  const { src, w, alt } = shots[id]
  return <Image src={src} alt={alt} width={w} height={1548} sizes={sizes} {...(eager ? { loading: "eager", fetchPriority: "high" } : {})} />
}

/** The folded S of the app icon, large and flat behind the phone. */
function Fold() {
  return (
    <svg className={s.mark} viewBox="143 94 226 324" aria-hidden="true">
      <path fill="#6a4df2" d="M167 94h133l69 69v44H243a13 13 0 0 0 0 26h126v161a24 24 0 0 1-24 24H212l-69-69v-44h126a13 13 0 0 0 0-26H143V118a24 24 0 0 1 24-24z" />
      <path fill="#8f78fb" d="M300 94v45a24 24 0 0 0 24 24h45zM212 418v-45a24 24 0 0 0-24-24h-45z" />
    </svg>
  )
}

export default function SnapFoldPage() {
  return (
    <Shell>
      <JsonLd data={graph} />

      <section id="main" className={s.hero}>
        <div className={`${s.wrap} ${s.heroIn}`}>
          <div className={s.heroText}>
            <h1>Get your photos and PDFs ready to send</h1>
            <p className={s.lead}>Compress a photo to 50 KB for a form, turn photos into one PDF, and edit, sign or shrink any PDF. 38 tools in one Android app. Your files stay on your phone.</p>
            <Play />
            <p className={s.terms}>Free, for Android 7 or later. Ads pay for the app.</p>
          </div>
          <div className={s.stage}><Fold /><Shot id="home" sizes="(max-width: 860px) 70vw, 420px" eager /></div>
        </div>
      </section>

      <section id="features" className={s.form} aria-labelledby="form-title">
        <div className={`${s.wrap} ${s.formIn}`}>
          <div>
            <h2 id="form-title">Compress a photo to 50 KB or 100 KB</h2>
            <p className={s.lead}>For exam, job and admission forms. Pick 50 KB, 100 KB, 200 KB, 500 KB or 1 MB, or type the limit on your form.</p>
            <figure className={s.scale}>
              <div><p><b>755 KB</b> before</p><span /></div>
              <div><p><b>49 KB</b> after</p><span style={{ "--w": "6.5%" }} /></div>
              <figcaption>Our test: one photo of a mark sheet, with a limit of 50 KB. The bars are drawn to scale.</figcaption>
            </figure>
            <p className={s.links}><Link href={guideHref("compress-photo-to-50kb")}>How to compress a photo to 50 KB</Link><Link href={guideHref("signature-for-online-form")}>How to make a signature photo for a form</Link></p>
          </div>
          <Shot id="photo" sizes="(max-width: 860px) 88vw, 560px" />
        </div>
      </section>

      <section className={s.jobs} aria-label="More that SnapFold does">
        <div className={`${s.wrap} ${s.jobGrid}`}>
          {jobs.map((j) => (
            <article key={j.shot} className={`${s.job} ${j.wide ? s.wide : ""} ${j.dark ? s.deep : ""}`} data-shot={j.shot}>
              <div>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
                <p className={s.links}>{j.more.map((m) => <Link key={m} href={guideHref(m)}>{j.more.length > 1 ? guide(m).short : "See the steps"}<span className={s.sr}>{j.more.length > 1 ? ": the steps" : `: ${guide(m).title}`}</span></Link>)}</p>
              </div>
              <Shot id={j.shot} sizes="(max-width: 860px) 84vw, 460px" />
            </article>
          ))}
        </div>
      </section>

      <section id="tools" className={s.tools} aria-labelledby="tools-title">
        <div className={s.wrap}>
          <h2 id="tools-title">All 38 tools</h2>
          {names.map(([kind, list]) => (
            <div key={kind} className={s.kind}>
              <h3>{kind}</h3>
              <ul>{list.map(([n, g]) => <li key={n}>{g ? <Link href={guideHref(g)}><span className={s.tile}><Icon name={n} /></span>{n}</Link> : <><span className={s.tile}><Icon name={n} /></span>{n}</>}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section id="limits" className={s.limits} aria-labelledby="limits-title">
        <div className={s.wrap}>
          <h2 id="limits-title">What SnapFold cannot do</h2>
          <ul>{LIMITS.map((l, i) => <li key={l}><Icon name={off[i]} />{tie(l)}</li>)}</ul>
        </div>
      </section>

      <section id="questions" className={s.ask} aria-labelledby="faq-title">
        <div className={`${s.wrap} ${s.faq}`}>
          <div>
            <h2 id="faq-title">Questions and answers</h2>
            <p>Something else, or something broken? Write to <a href={`mailto:${email}?subject=SnapFold`}>{email}</a>.</p>
          </div>
          <div>{HOME_QA.map(([q, a], i) => <details key={q} open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section id="guides" className={s.how} aria-labelledby="guides-title">
        <div className={s.wrap}>
          <h2 id="guides-title">See how it is done</h2>
          <ul className={s.cards}>
            {["resize-image", "heic-to-jpg", "remove-photo-metadata", "stitch-screenshots"].map(guide).map((g) => (
              <li key={g.slug}><Link href={guideHref(g.slug)}><span><Image src={`/snapfold/guides/${g.image}.webp`} alt={g.alt} width={600} height={1040} sizes="(max-width: 760px) 40vw, 240px" /></span><strong>{g.short}</strong></Link></li>
            ))}
          </ul>
          <Link className={s.all} href="/snapfold/guides">See all {GUIDE_COUNT} guides</Link>
        </div>
      </section>

      <section id="privacy" className={s.safe} aria-labelledby="privacy-title">
        <div className={s.wrap}>
          <div className={s.sheet}>
            <div>
            <h2 id="privacy-title">Your files stay on your phone.</h2>
            <p className={s.lead}>The tools work without internet, only the ads need a connection. The ads come from Google, which never receives your files or what you type.</p>
            <div className={s.acts}><Play /><Link href="/snapfold/privacy">Read the privacy policy</Link></div>
            </div>
            <Shot id="images" sizes="(max-width: 860px) 60vw, 300px" />
          </div>
        </div>
      </section>
    </Shell>
  )
}
