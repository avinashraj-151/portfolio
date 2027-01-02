import Image from "next/image"
import JsonLd from "../components/site/JsonLd"
import { byPerson, email, faqNode, pageGraph, pageMeta, siteUrl } from "@/lib/site"
import { Show } from "./Board"
import Dress from "./Dress"
import { faqs, leagues, live, store, worlds } from "./facts"
import Puzzle from "./Puzzle"
import Shell, { Get } from "./Shell"
import s from "./hopto13.module.css"

const page = {
  title: "Hop to 13: a quick number puzzle game for Android",
  description: "The official page of Hop to 13. Move Hoppy the rabbit over the numbers and reach the star with exactly 13. Play three puzzles here. Coming to Android.",
  path: "/hopto13",
}
export const metadata = { ...pageMeta({ ...page, image: "/hopto13/share.jpg" }), icons: { icon: "/hopto13/icon.png", apple: "/hopto13/icon.png" } }
export const viewport = { themeColor: "#0072e5" }

const graph = pageGraph({
  ...page,
  name: "Hop to 13",
  modified: "2027-01-02",
  extra: [
    {
      "@type": ["VideoGame", "MobileApplication"], "@id": `${siteUrl}/hopto13#game`, name: "Hop to 13", url: `${siteUrl}/hopto13`,
      description: "A number puzzle. Move a rabbit over the board, add up the numbers he lands on, and reach the star with exactly 13.",
      image: `${siteUrl}/hopto13/icon.png`, screenshot: ["map", "daily"].map((n) => `${siteUrl}/hopto13/screen-${n}.webp`),
      genre: "Puzzle", gamePlatform: "Android", operatingSystem: "Android", applicationCategory: "GameApplication", playMode: "SinglePlayer", inLanguage: "en",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, author: byPerson, ...(live ? { installUrl: store } : {}),
    },
    faqNode("/hopto13", faqs),
  ],
})

export default function HopTo13Page() {
  return (
    <Shell>
      <JsonLd data={graph} />

      <section id="main" className={s.hero}>
        <Image src="/hopto13/sky.webp" alt="" fill priority fetchPriority="high" sizes="100vw" className={s.cover} />
        <div className={`${s.wrap} ${s.heroIn}`}>
          <div className={s.heroText}>
            <Image src="/hopto13/title.webp" alt="" width={820} height={665} loading="eager" sizes="(max-width: 860px) 60vw, 430px" className={s.logo} />
            <h1>Land on exactly 13.</h1>
            <p className={s.lead}>Hop to 13 is the number puzzle you can finish in a minute or two. Every number Hoppy lands on counts, so choose the right ones.</p>
            <div className={s.acts}>
              <Get />
              <a className={s.line} href="#play">Play a puzzle now</a>
            </div>
            <p className={s.status}>{live ? "Free on Google Play." : "Coming soon to Google Play."}</p>
          </div>
          <div className={s.leap} aria-hidden="true">
            <Image src="/hopto13/hoppy.webp" alt="" width={1000} height={975} loading="eager" sizes="(max-width: 860px) 74vw, 600px" />
            <span className={s.steps}><b className={s.odd}>5</b><b className={s.even}>8</b><b><i /></b></span>
          </div>
        </div>
      </section>

      <section id="play" className={s.meadow} aria-labelledby="play-title">
        <div className={s.wrap}>
          <h2 id="play-title">Your move</h2>
          <p className={s.lead}>Three real puzzles from the game. Tap a marked square, and bring Hoppy to the star with a total of 13.</p>
          <Puzzle />
        </div>
      </section>

      <section id="how" className={s.cream} aria-labelledby="how-title">
        <div className={s.wrap}>
          <h2 id="how-title">Two ways to move. One number to hit.</h2>
          <p className={s.lead}>Hoppy adds up every number he lands on. His total decides how he moves next.</p>
          <ul className={s.rules}>
            <li>
              <Show hoppy={12} total={5} nums={{ 1: 4, 15: 3, 23: 1, 11: 6 }} to={[1, 3, 5, 9, 15, 19, 21, 23]} text="Hoppy has 5. He can hop to eight squares, each an L away." />
              <h3 className={s.odd}>Odd total? Hop.</h3>
              <p>He jumps in an L, like the knight in chess, and nothing stands in his way.</p>
            </li>
            <li>
              <Show hoppy={12} total={4} nums={{ 2: 7, 14: 2, 6: 5, 20: 3 }} to={[7, 2, 11, 10, 13, 14, 17, 22]} text="Hoppy has 4. He can slide up, down, left or right, as far as the next number." />
              <h3 className={s.even}>Even total? Slide.</h3>
              <p>He goes straight, as far as you like, up to the next number.</p>
            </li>
            <li>
              <Show hoppy={17} total={13} nums={{ 3: 6, 15: 8 }} star={6} to={[6]} text="Hoppy has 13, and the star is one hop away." />
              <h3 className={s.gold}>At 13? Star.</h3>
              <p>Reach the star with exactly 13. One more is too many, and your moves are counted.</p>
            </li>
          </ul>
        </div>
      </section>

      <section id="worlds" className={s.worlds} aria-labelledby="worlds-title">
        <div className={s.wrap}>
          <h2 id="worlds-title">300 levels. 15 worlds.</h2>
          <p className={s.lead}>Every world looks different and brings a new idea: rocks to jump, burrows to dive into, numbers that take away and tiles that double your total.</p>
        </div>
        <ol className={s.strip} tabIndex={0} aria-label="The fifteen worlds, scroll sideways">
          {worlds.map(([id, name, fresh, color]) => (
            <li key={id} style={{ "--plate": color }}>
              <Image src={`/hopto13/worlds/${id}.webp`} alt="" width={600} height={769} sizes="280px" />
              <div><h3>{name}</h3><p>{fresh}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section id="everyday" className={s.sky} aria-labelledby="every-title">
        <div className={`${s.wrap} ${s.every}`}>
          <div className={s.phones}>
            <Image src="/hopto13/screen-map.webp" alt="The map in Hop to 13, with the levels that are won" width={540} height={1170} sizes="(max-width: 860px) 44vw, 300px" />
            <Image src="/hopto13/screen-daily.webp" alt="The events page in Hop to 13, with the daily puzzle and the weekly challenges" width={540} height={1170} sizes="(max-width: 860px) 44vw, 300px" />
          </div>
          <div>
            <h2 id="every-title">A reason to hop in every day</h2>
            <dl>
              <div><dt>The daily puzzle</dt><dd>One new board each morning. Win it, keep your streak, and share your result without giving the answer away.</dd></div>
              <div><dt>Golden Hop</dt><dd>Win five puzzles in a row and Hoppy&rsquo;s ears turn to gold. You get one more move in every puzzle until you lose.</dd></div>
              <div><dt>Sky Hop</dt><dd>From Friday to Sunday, your next five levels are five clouds. Cross them all and share the 2,000-coin chest.</dd></div>
              <div>
                <dt>The weekly league</dt><dd>Collect stars, finish near the top, and move up from Bronze to Hoppy Master.</dd>
                <dd className={s.shields}>{leagues.map(([id, name]) => <Image key={id} src={`/hopto13/league-${id}.webp`} alt={name} title={name} width={200} height={200} sizes="64px" />)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className={s.cream} aria-labelledby="hoppy-title">
        <div className={`${s.wrap} ${s.meet}`}>
          <div>
            <h2 id="hoppy-title">Meet Hoppy</h2>
            <p className={s.lead}>He has big ears, big feet and a big wardrobe. Win coins, and dress him the way you like. Go on, try something on him.</p>
          </div>
          <Dress />
        </div>
      </section>

      <section id="questions" className={s.questions} aria-labelledby="faq-title">
        <div className={`${s.wrap} ${s.faq}`}>
          <div>
            <h2 id="faq-title">Questions</h2>
            <p>Something else? Write to <a href={`mailto:${email}?subject=Hop%20to%2013`}>{email}</a>.</p>
          </div>
          <div>{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className={s.last} aria-labelledby="last-title">
        <Image src="/hopto13/sky.webp" alt="" fill sizes="100vw" className={s.cover} />
        <div className={s.wrap}>
          <h2 id="last-title">{live ? "Hoppy is waiting for you." : "Be there for the first hop."}</h2>
          <Get />
          <Image src="/hopto13/looks/plain.webp" alt="" width={480} height={368} sizes="420px" className={s.peek} />
        </div>
      </section>
    </Shell>
  )
}
