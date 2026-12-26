import Image from "next/image"
import Link from "next/link"
import JsonLd from "../components/site/JsonLd"
import { byPerson, email, faqNode, pageGraph, pageMeta, siteUrl } from "@/lib/site"
import { app, faqs, features, steps, uses } from "./facts"
import Scanner from "./Scanner"
import Shell, { Play } from "./Shell"
import s from "./snapfold.module.css"

const page = {
  title: "SnapFold: photo to PDF scanner for Android (free, offline)",
  description: "The official page of SnapFold, a free offline PDF scanner for Android. Scan with your camera or pick photos, straighten and arrange the pages, and share one PDF.",
  path: "/snapfold",
}
export const metadata = {
  ...pageMeta({ ...page, image: "/snapfold/feature-graphic.png" }),
  keywords: ["SnapFold", "photo to PDF", "image to PDF", "JPG to PDF", "PDF scanner", "document scanner", "offline PDF scanner", "Android PDF scanner app"],
  icons: { icon: "/snapfold/icon.png", apple: "/snapfold/icon.png" },
}
export const viewport = { themeColor: "#45dff8" }

const url = `${siteUrl}/snapfold`
const graph = pageGraph({
  ...page,
  name: "SnapFold",
  extra: [
    {
      "@type": "MobileApplication", "@id": `${url}#app`, name: "SnapFold", alternateName: "SnapFold: Photo to PDF", description: page.description, url, downloadUrl: app, installUrl: app, sameAs: [app],
      image: `${siteUrl}/snapfold/icon.png`, screenshot: ["home", "camera", "crop", "arrange", "convert"].map((n) => `${siteUrl}/snapfold/phone-${n}.webp`),
      operatingSystem: "Android", applicationCategory: "UtilitiesApplication", applicationSubCategory: "PDF scanner",
      featureList: ["Scan documents with the camera", "Turn gallery photos into PDF", "Four-corner crop", "Rotate and filter pages", "Drag to reorder pages", "Best, medium or low quality", "Works offline", "Share to WhatsApp, email and Drive"],
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, author: byPerson, publisher: byPerson,
    },
    faqNode("/snapfold", faqs),
  ],
})

export default function SnapFoldPage() {
  return (
    <Shell>
      <JsonLd data={graph} />

      <section id="main" className={s.hero}>
        <div className={`${s.wrap} ${s.heroIn}`}>
          <div className={s.heroText}>
            <h1>Photo to PDF in one tap.</h1>
            <p className={s.lead}>SnapFold turns photos of notes, bills and forms into one clean PDF, right on your phone.</p>
            <Play />
            <p className={s.terms}>Free, with no ads and no account. Works offline.</p>
          </div>
          <Scanner />
        </div>
      </section>

      <section id="how" className={s.how} aria-labelledby="how-title">
        <div className={s.wrap}>
          <h2 id="how-title">How to make a PDF from photos</h2>
          <ol className={s.steps}>
            {steps.map((st, i) => (
              <li key={st.shot}>
                <Image src={`/snapfold/phone-${st.shot}.webp`} alt={st.alt} width={st.w} height={1132} sizes="(max-width: 760px) 40vw, 320px" />
                <div><h3>{i + 1}. {st.title}</h3><p>{st.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.papers} aria-labelledby="papers-title">
        <div className={s.wrap}>
          <h2 id="papers-title">Made for the papers you keep losing</h2>
          <ul>
            {uses.map(([id, who, alt, what]) => (
              <li key={id}><Image src={`/snapfold/papers-${id}.webp`} alt={alt} width={840} height={750} sizes="(max-width: 760px) 90vw, 400px" /><h3>{who}</h3><p>{what}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="features" className={s.dark} aria-labelledby="features-title">
        <div className={`${s.wrap} ${s.split}`}>
          <div>
            <h2 id="features-title">A scanner that keeps your files in order</h2>
            <dl className={s.features}>{features.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          </div>
          <Image src="/snapfold/phone-home.webp" alt="SnapFold's home screen: a list of saved PDFs with their pages and sizes, and buttons to take a photo or choose one" width={644} height={1132} sizes="(max-width: 860px) 80vw, 460px" />
        </div>
      </section>

      <section id="privacy" className={s.safe} aria-labelledby="privacy-title">
        <div className={s.wrap}>
          <div className={s.sheet}>
            <h2 id="privacy-title">Your papers stay on your phone.</h2>
            <p className={s.lead}>Every scan, crop and PDF is made on the phone itself. Nothing is uploaded, so there is no server that holds your documents.</p>
            <ul>
              <li>No account to make</li>
              <li>No ads and no tracking</li>
              <li>Works with the internet off</li>
              <li>Delete the app and its files go too</li>
            </ul>
            <Link href="/snapfold/privacy">Read the privacy policy</Link>
          </div>
        </div>
      </section>

      <section id="questions" className={s.ask} aria-labelledby="faq-title">
        <div className={s.wrap}>
          <div className={s.faq}>
            <div>
              <h2 id="faq-title">Questions</h2>
              <p>Something else, or something broken? Write to <a href={`mailto:${email}?subject=SnapFold`}>{email}</a>.</p>
            </div>
            <div>{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
          </div>
        </div>
      </section>

      <section className={s.last} aria-labelledby="last-title">
        <div className={`${s.wrap} ${s.lastIn}`}>
          <div><h2 id="last-title">Scan your first page today.</h2><Play /></div>
          <div className={s.pair} aria-hidden="true">
            <Image src="/snapfold/phone-camera.webp" alt="" width={644} height={1132} sizes="300px" />
            <Image src="/snapfold/phone-arrange.webp" alt="" width={559} height={1132} sizes="280px" />
          </div>
        </div>
      </section>
    </Shell>
  )
}
