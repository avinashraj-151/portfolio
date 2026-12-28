import Image from "next/image"
import Link from "next/link"
import JsonLd from "../components/site/JsonLd"
import { byPerson, email, faqNode, pageGraph, pageMeta, siteUrl } from "@/lib/site"
import Compare from "./Compare"
import { clears, faqs, guide, layers, levels, lists, source, steps, version, zip, zipSize } from "./facts"
import Get from "./Get"
import Hero from "./Hero"
import Install from "./Install"
import Shell from "./Shell"
import s from "./clearfocus.module.css"

const page = {
  title: "ClearFocus: free ad blocker for Chrome, open source",
  description: "ClearFocus is a free, open-source ad blocker for Chrome. It blocks ads, trackers and pop-ups, helps skip YouTube video ads and hides sponsored posts.",
  path: "/clearfocus",
}
export const metadata = {
  ...pageMeta({ ...page, image: "/clearfocus/share.jpg" }),
  keywords: ["ClearFocus", "ad blocker for Chrome", "free ad blocker", "open source ad blocker", "block YouTube ads Chrome", "tracker blocker", "Chrome ad blocker extension"],
  icons: { icon: "/clearfocus/icon.png", apple: "/clearfocus/icon.png" },
}
export const viewport = { themeColor: "#ff9a62" }

const url = `${siteUrl}/clearfocus`
const total = lists.reduce((n, l) => n + l[1], 0)
const graph = pageGraph({
  ...page,
  name: "ClearFocus",
  extra: [
    {
      "@type": "SoftwareApplication",
      "@id": `${url}#app`,
      name: "ClearFocus",
      description: page.description,
      url,
      image: `${siteUrl}/clearfocus/icon.png`,
      screenshot: `${siteUrl}/clearfocus/popup.webp`,
      softwareVersion: version,
      downloadUrl: `${siteUrl}${zip}`,
      operatingSystem: "Windows, macOS, Linux",
      softwareRequirements: "Google Chrome 128 or later",
      applicationCategory: "BrowserApplication",
      applicationSubCategory: "Ad blocker",
      license: "https://www.gnu.org/licenses/gpl-3.0.html",
      featureList: clears.map(([n]) => `Blocks or hides: ${n}`),
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      author: byPerson,
    },
    { "@type": "HowTo", "@id": `${url}#howto`, name: "How to install ClearFocus in Chrome", step: steps.map(([name, text], i) => ({ "@type": "HowToStep", position: i + 1, name, text, image: `${siteUrl}/clearfocus/step-${i + 1}.webp` })) },
    faqNode("/clearfocus", faqs),
  ],
})

export default function ClearFocusPage() {
  return (
    <Shell over>
      <JsonLd data={graph} />
      <Hero />

      <section id="compare" className={s.compare}><div className={s.wrap}><Compare /></div></section>

      <section id="clears" className={s.clears}>
        <div className={s.wrap}>
          <div className={s.pile}>
            <h2>What it takes off the page</h2>
            <Image src="/clearfocus/pile.webp" alt="A pile of joke ads: a dusty laptop warning, a goat coin and a newsletter pop-up" width={1080} height={1240} sizes="(max-width: 860px) 92vw, 500px" />
          </div>
          <dl>{clears.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
        </div>
      </section>

      <section id="control" className={s.control}>
        <div className={`${s.wrap} ${s.cGrid}`}>
          <div className={s.cSay}>
            <h2>One switch for every site</h2>
            <p className={s.lead}>ClearFocus starts on Complete, so there is nothing to set up. If a site needs something gentler, change it for that site only.</p>
            <table>
              <thead><tr><td />{levels.map((l) => <th key={l} scope="col">{l}</th>)}</tr></thead>
              <tbody>{layers.map(([n, from]) => <tr key={n}><th scope="row">{n}</th>{levels.map((l, i) => <td key={l} data-yes={i + 1 >= from || undefined}><span>{i + 1 >= from ? "Yes" : "No"}</span></td>)}</tr>)}</tbody>
            </table>
          </div>
          <figure className={s.pop}><Image src="/clearfocus/popup.webp" alt="The ClearFocus window in Chrome: protection is on, with 3,253 ad rules and 8,498 privacy rules, and the strength is set to Complete" width={915} height={1270} sizes="(max-width: 900px) 80vw, 400px" /></figure>
          <figure className={s.act}>
            <Image src="/clearfocus/activity.webp" alt="The Protection activity screen: a bar chart of items hidden on each of the last seven days, and three optional page cleanup settings" width={1500} height={668} sizes="(max-width: 900px) 94vw, 760px" />
            <figcaption>
              <h3>Site not working? Pause it.</h3>
              <p>Choose 5, 15 or 30 minutes. ClearFocus turns itself back on when the time is up.</p>
              <h3>See what it hid</h3>
              <p>A count for each of the last seven days. The numbers in this picture are examples.</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="private" className={s.rules}>
        <div className={s.wrap}>
          <h2>{total.toLocaleString("en-IN")} blocking rules, all kept on your computer</h2>
          <p className={s.lead}>Chrome checks each request against four public lists that come with ClearFocus. No page you visit is sent anywhere to be checked.</p>
          <ul className={s.bar}>{lists.map(([n, c, what]) => <li key={n} style={{ "--n": c }}><i aria-hidden="true" /><strong>{c.toLocaleString("en-IN")}</strong><span>{n}</span><small>{what}</small></li>)}</ul>
          <div className={s.facts}>
            <div><h3>No account</h3><p>There is nothing to sign up for, and it is free.</p></div>
            <div><h3>No tracking</h3><p>It counts what it hides, on your computer only. Private windows are not counted. <Link href="/clearfocus/privacy">Read the privacy page</Link>.</p></div>
            <div><h3>Open source</h3><p>Released under the GPLv3 licence. <Link href="/clearfocus/privacy">See licence and notices</Link>.{source && <> <a href={source} target="_blank" rel="noopener">Get the source code</a>.</>}</p></div>
          </div>
        </div>
      </section>

      <section id="install" className={s.install}>
        <div className={s.wrap}>
          <div className={s.iHead}>
            <h2>Install it in six steps</h2>
            <div><p className={s.lead}>ClearFocus is an early version and is not in the Chrome Web Store yet, so you add it to Chrome yourself.</p><div className={s.acts}><Get /><a className={s.link} href={guide} target="_blank" rel="noopener">Steps as a PDF</a></div><p className={s.small}>Version {version}, {zipSize}, for Chrome 128 or later on a computer.</p></div>
          </div>
          <Install />
        </div>
      </section>

      <section id="questions" className={s.faq}>
        <div className={s.wrap}>
          <div><h2>Questions</h2><p>Something missing, or an ad that got through? Write to <a href={`mailto:${email}?subject=ClearFocus`}>{email}</a>.</p></div>
          <div>{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className={s.end}>
        <picture>
          <source media="(max-width: 760px)" srcSet="/clearfocus/quiet-tall.webp" width={1080} height={1190} />
          <img src="/clearfocus/quiet.webp" alt="The same black bar on a clean, empty orange floor" width={2200} height={1100} loading="lazy" />
        </picture>
        <div className={s.wrap}><h2>Enjoy the quiet</h2><p className={s.lead}>Free, open source, and yours in six steps.</p><Get /></div>
      </section>
    </Shell>
  )
}
