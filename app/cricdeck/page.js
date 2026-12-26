import Image from "next/image"
import Link from "next/link"
import JsonLd from "../components/site/JsonLd"
import { byPerson, email, faqNode, pageGraph, pageMeta, siteUrl } from "@/lib/site"
import Duel from "./Duel"
import { faqs, formats, live, opponents, screens, store } from "./facts"
import Ground from "./Ground"
import HowTo from "./HowTo"
import Rules from "./Rules"
import Shell, { Get } from "./Shell"
import s from "./cricdeck.module.css"

const page = {
  title: "CricDeck: cricket trump card game for Android",
  description: "The official page of CricDeck, a free cricket trump card game for Android. How to play, the full rules, all four formats, and a Super Over you can play right here.",
  path: "/cricdeck",
}
export const metadata = { ...pageMeta({ ...page, image: "/cricdeck/share.jpg" }), icons: { icon: "/cricdeck/icon.png", apple: "/cricdeck/icon.png" } }
export const viewport = { themeColor: "#0b1329" }

const graph = pageGraph({
  ...page,
  name: "CricDeck",
  extra: [
    {
      "@type": ["VideoGame", "MobileApplication"], "@id": `${siteUrl}/cricdeck#game`, name: "CricDeck", alternateName: "CricDeck: Cricket Card Game", url: `${siteUrl}/cricdeck`,
      description: "A cricket trump card game. Pick a number on your card, and the higher number wins the round.",
      image: `${siteUrl}/cricdeck/icon.png`, screenshot: screens.map(([n]) => `${siteUrl}/cricdeck/screen-${n}.webp`),
      genre: "Card game", gamePlatform: "Android", operatingSystem: "Android", applicationCategory: "GameApplication", playMode: ["SinglePlayer", "MultiPlayer"], inLanguage: ["en", "hi"],
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, author: byPerson, ...(live ? { installUrl: store } : {}),
    },
    faqNode("/cricdeck", faqs),
  ],
})

export default function CricDeckPage() {
  return (
    <Shell>
      <JsonLd data={graph} />

      <section id="main" className={s.hero}>
        <Image src="/cricdeck/stadium.webp" alt="" fill priority fetchPriority="high" sizes="100vw" className={s.stadium} />
        <div className={`${s.wrap} ${s.heroIn}`}>
          <div className={s.heroText}>
            <h1><span>Pick a number.</span> <span>Beat their card.</span></h1>
            <p className={s.lead}>CricDeck is the cricket trump card game you played at school, now on your phone.</p>
            <div className={s.acts}>
              <Get />
              <a className={s.line} href="#play">Play a Super Over here</a>
            </div>
            <p className={s.status}>{live ? "Free on Google Play, with ads." : "Coming soon to Google Play, in India first. Free, with ads."}</p>
          </div>
          <div className={s.players} aria-hidden="true">
            <Image src="/cricdeck/card-back.webp" alt="" width={420} height={584} loading="eager" sizes="260px" className={s.heroCard} />
            <Image src="/cricdeck/card-back.webp" alt="" width={420} height={584} loading="eager" sizes="260px" className={s.heroCard2} />
            <Image src="/cricdeck/quick.webp" alt="" width={640} height={947} loading="eager" sizes="(max-width: 860px) 50vw, 440px" className={s.quick} />
            <Image src="/cricdeck/batter.webp" alt="" width={652} height={963} loading="eager" sizes="(max-width: 860px) 60vw, 520px" className={s.batter} />
          </div>
        </div>
      </section>

      <section id="play" className={s.pitch} aria-labelledby="play-title">
        <div className={s.wrap}>
          <h2 id="play-title">Play a Super Over</h2>
          <p className={s.lead}>Six rounds against the computer, by the real rules. These are practice cards with made-up numbers.</p>
          <Duel />
        </div>
      </section>

      <section id="how" className={s.paper} aria-labelledby="how-title">
        <div className={s.wrap}><HowTo /></div>
      </section>

      <section id="formats" className={s.night} aria-labelledby="formats-title">
        <div className={s.wrap}>
          <h2 id="formats-title">Four kinds of match</h2>
          <ul className={s.formats}>
            {formats.map((f) => (
              <li key={f.id}>
                <Image src={`/cricdeck/format-${f.id}.webp`} alt="" width={170} height={170} sizes="110px" />
                <div>
                  <h3>{f.name}</h3>
                  <p><strong>{f.cards}.</strong> {f.win}</p>
                  <p>{f.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <h3 className={s.who}>And four kinds of opponent</h3>
          <dl className={s.opponents}>{opponents.map(([who, how]) => <div key={who}><dt>{who}</dt><dd>{how}</dd></div>)}</dl>
        </div>
      </section>

      <section id="rules" className={s.paper} aria-labelledby="rules-title">
        <div className={s.wrap}><Rules /></div>
      </section>

      <section className={s.inside} aria-labelledby="inside-title">
        <h2 id="inside-title">Inside the game</h2>
        <Ground />
      </section>

      <section id="questions" className={s.night} aria-labelledby="faq-title">
        <div className={`${s.wrap} ${s.faq}`}>
          <div>
            <h2 id="faq-title">Questions</h2>
            <p>Something else? Write to <a href={`mailto:${email}?subject=CricDeck`}>{email}</a>.</p>
          </div>
          <div>{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className={s.last} aria-labelledby="last-title">
        <Image src="/cricdeck/turf.webp" alt="" fill sizes="100vw" className={s.stadium} />
        <div className={`${s.wrap} ${s.lastIn}`}>
          <Image src="/cricdeck/keeper.webp" alt="" width={560} height={625} sizes="(max-width: 860px) 60vw, 420px" />
          <div>
            <h2 id="last-title">{live ? "Your call, captain." : "Be there for the first over."}</h2>
            <div className={s.acts}><Get /><Link className={s.line} href="#rules">Read the rules</Link></div>
          </div>
        </div>
      </section>
    </Shell>
  )
}
