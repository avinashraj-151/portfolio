import Image from "next/image"
import Link from "next/link"
import JsonLd from "../components/site/JsonLd"
import { byPerson, email, faqNode, pageGraph, pageMeta, siteUrl } from "@/lib/site"
import { abilities, crew, download, faqs, needs, studio } from "./facts"
import Mission from "./Mission"
import Shell, { Get } from "./Shell"
import Studio from "./Studio"
import Swarm from "./Swarm"
import Talk from "./Talk"
import s from "./crew.module.css"

const page = {
  title: "Crew: a Mac app that runs a team of AI coding agents",
  description: "The official page of Crew, a Mac app where Claude Code, Codex, Gemini and other AI agents build one project together. Say a goal, approve the plan, review, merge.",
  path: "/crew",
}
export const metadata = { ...pageMeta({ ...page, image: "/crew/share.jpg" }), icons: { icon: "/crew/icon.png", apple: "/crew/icon.png" } }
export const viewport = { themeColor: "#ff7a1f" }

const url = `${siteUrl}/crew`
const how = [
  ["Say the goal", "Type it, or tell Buddy. Crew splits it into steps and shows you the plan."],
  ["Everyone gets a copy", "Each agent works in its own copy of the project, so they never step on each other."],
  ["You bring it together", "Checks run by themselves. You look at the changes and merge the ones you like."],
]
const graph = pageGraph({
  ...page,
  name: "Crew",
  extra: [
    {
      "@type": "SoftwareApplication", "@id": `${url}#app`, name: "Crew", url, description: faqs[0][1], image: `${siteUrl}/crew/icon.png`, screenshot: studio.map(([id]) => `${siteUrl}/crew/studio-${id}.webp`),
      operatingSystem: "macOS 14 or later", applicationCategory: "DeveloperApplication", applicationSubCategory: "AI coding agent manager", featureList: abilities.map(([n, t]) => `${n}: ${t}`),
      author: byPerson, creator: byPerson, ...(download ? { downloadUrl: download } : { creativeWorkStatus: "In development" }),
    },
    { "@type": "HowTo", "@id": `${url}#howto`, name: "How to build a project with several AI agents in Crew", step: how.map(([name, text], i) => ({ "@type": "HowToStep", position: i + 1, name, text })) },
    faqNode("/crew", faqs),
  ],
})

const TRACKS = ["M150 210C250 210 250 60 360 60H840C950 60 950 210 1050 210", "M150 210H1050", "M150 210C250 210 250 360 360 360H840C950 360 950 210 1050 210"]

export default function CrewPage() {
  return (
    <Shell>
      <JsonLd data={graph} />

      <section id="main" className={s.hero}>
        <Image src="/crew/meadow.webp" alt="" fill priority fetchPriority="high" sizes="100vw" className={s.scene} />
        <Swarm at={[["aviator", "47%", "20%", 92], ["builder", "58%", "44%", 82], ["detective", "92%", "24%", 78], ["dreamer", "72%", "13%", 62], ["gardener", "50%", "66%", 66], ["racer", "87%", "56%", 58], ["rainy", "61%", "76%", 60], ["sweetheart", "51%", "8%", 54]]} />
        <div className={`${s.wrap} ${s.heroIn}`}>
          <div className={s.heroText}>
            <h1>Say the goal. Your crew builds it.</h1>
            <p className={s.lead}>Crew is a Mac app that runs a whole team of AI coding agents on your project. Buddy, its voice assistant, leads them.</p>
            <div className={s.acts}><Get /><a className={s.line} href="#try">Give them a goal</a></div>
            <p className={s.status}>{download ? `For Mac, ${needs}.` : `In development, for Mac (${needs}).`}</p>
          </div>
          <Image className={s.wave} src="/crew/buddy-wave.webp" alt="Buddy, a soft cream character with an orange star, waving hello" width={882} height={1000} loading="eager" sizes="(max-width: 860px) 70vw, 560px" />
        </div>
      </section>

      <section id="try" className={s.try} aria-labelledby="try-title">
        <div className={s.wrap}>
          <h2 id="try-title">Give the crew a goal</h2>
          <Mission />
        </div>
      </section>

      <section id="how" className={s.how} aria-labelledby="how-title">
        <div className={s.wrap}>
          <h2 id="how-title">Many agents, one project, no mess</h2>
          <svg className={s.tree} viewBox="0 0 1200 420" role="img" aria-label="Your project splits into three copies, one for each agent. The three copies join again when you merge.">
            {TRACKS.map((d) => <path key={d} d={d} className={s.track} />)}
            {TRACKS.map((d, i) => <path key={d} d={d} pathLength="1" className={s.lit} style={{ "--k": i }} />)}
            <circle cx="120" cy="210" r="46" className={s.stop} /><circle cx="1080" cy="210" r="46" className={s.stop} />
            <path d="M97 228V190h16l8 9h23v29Z" className={s.sign} /><path d="m1060 211 14 14 27-30" className={s.sign} />
            <text x="120" y="292">Your project</text><text x="1080" y="292">Merged</text>
            {crew.map((a, i) => <image key={a.name} href={`/crew/${a.bug}.webp`} width="104" height="104" x="-52" y="-52" className={s.rider} style={{ offsetPath: `path("${TRACKS[i]}")`, "--k": i }} />)}
          </svg>
          <ol className={s.howSteps}>{how.map(([n, t], i) => <li key={n}><h3>{i + 1}. {n}</h3><p>{t}</p></li>)}</ol>
        </div>
      </section>

      <section id="buddy" className={s.orange} aria-labelledby="buddy-title">
        <div className={s.wrap}>
          <h2 id="buddy-title">Talk to Buddy while you work</h2>
          <Talk />
        </div>
      </section>

      <section className={s.white} aria-labelledby="control-title">
        <div className={s.wrap}>
          <h2 id="control-title">You stay in charge</h2>
          <dl className={s.abilities}>{abilities.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
          <p className={s.works}>Works with <strong>Claude Code</strong>, <strong>Codex</strong>, <strong>Gemini</strong>, <strong>Cursor</strong>, <strong>Antigravity</strong> and <strong>OpenCode</strong>, through your own accounts.</p>
        </div>
      </section>

      <section id="studio" className={s.dark} aria-labelledby="studio-title">
        <div className={s.wrap}>
          <h2 id="studio-title">Studio, for everything that is not code</h2>
          <Studio />
        </div>
      </section>

      <section id="questions" className={s.white} aria-labelledby="faq-title">
        <div className={`${s.wrap} ${s.faq}`}>
          <div><h2 id="faq-title">Questions</h2><p>Something else? Write to <a href={`mailto:${email}?subject=Crew`}>{email}</a>.</p></div>
          <div>{faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className={s.night} aria-labelledby="night-title">
        <Image src="/crew/night.webp" alt="" fill sizes="100vw" className={s.scene} />
        <Swarm at={[["stargazer", "58%", "34%", 86], ["cozy", "74%", "58%", 74], ["dreamer", "88%", "30%", 66]]} />
        <div className={s.wrap}>
          <h2 id="night-title">Leave them a job for tonight</h2>
          <p className={s.lead}>Schedule a task for later, every day or every week. Keep Crew open on your Mac, and the work is waiting for your review in the morning.</p>
          <div className={s.acts}><Get /><Link className={s.line} href="/services">Or work with me</Link></div>
        </div>
      </section>
    </Shell>
  )
}
