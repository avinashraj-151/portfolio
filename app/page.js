import { Suspense } from "react"
import Link from "next/link"
import Demo from "./components/demos"
import JsonLd from "./components/site/JsonLd"
import Portrait from "./components/site/Portrait"
import PostTeaser from "./components/site/PostTeaser"
import River from "./components/site/River"
import Wall from "./components/site/Wall"
import { earlier, lead, project } from "./data/work"
import { email, pageGraph, pageMeta, siteUrl } from "@/lib/site"
import { latestCard } from "@/lib/posts"

const page = {
  title: "Avinash Raj, full-stack developer: apps, games and AI tools",
  description:
    "Avinash Raj is a full-stack developer in Bihar, India. He builds web apps, Android apps and AI tools, including GateExam and SnapFold. Available for projects.",
  path: "/",
}
export const metadata = pageMeta(page)

/* checked for a newer post once a minute */
export const revalidate = 60

/** One project across the full width: its story on one side, something to try on the other. */
function Band({ id, flip = false, children }) {
  const w = project(id)
  const dark = w.color === "neel" || w.color === "leaf"
  return (
    <section className={`band ${w.color} ${dark ? "on-dark" : ""}`}>
      <div className={`wrap split ${flip ? "flip" : ""}`}>
        <div className="copy">
          <h2>{w.name}</h2>
          <p className="lead">{w.line}</p>
          <p>{children}</p>
          <div className="acts">
            <Link className="btn" href={w.href}>{w.href.startsWith("/work/") ? `Read the ${w.name} story` : `See ${w.name}`}</Link>
            {w.url && <a className="btn alt" href={w.url} target="_blank" rel="noopener">{w.visit || `Visit ${w.name}`}</a>}
          </div>
        </div>
        <Demo name={w.demo} />
      </div>
    </section>
  )
}

async function LatestPost() {
  const post = await latestCard()
  if (!post) return null
  return <section className="band white"><div className="wrap"><PostTeaser post={post} /></div></section>
}

export default function Home() {
  return (
    <div className="mx">
      <JsonLd data={pageGraph({ ...page, about: true, extra: [{ "@type": "ItemList", name: "Projects by Avinash Raj", itemListElement: [...lead, "clearfocus", ...earlier].map((id, i) => ({ "@type": "ListItem", position: i + 1, name: project(id).name, url: `${siteUrl}${project(id).href}` })) }] })} />

      <River as="section" className="hero" fish={lead} pond="full">
        <div className="wrap" data-shore>
          <h1>Avinash Raj builds apps, games and AI tools.</h1>
          <div>
            <p className="lead">Full-stack developer in Bihar, India. Catch a fish to see a project, or throw makhana to feed them.</p>
            <div className="acts">
              <a className="btn" href={`mailto:${email}`}>Email me</a>
              <a className="btn alt" href="#work">See the work</a>
            </div>
          </div>
        </div>
        {lead.map((id) => <Link key={id} className="tag" data-tag={id} href={project(id).href}>{project(id).name}</Link>)}
      </River>
      <div className="edge" aria-hidden="true" />

      <div id="work">
        <Band id="gateexam">More than 660 students are using it to prepare for GATE CS 2027. It has a syllabus roadmap, fifteen years of questions, timed mocks and an AI tutor.</Band>
        <Band id="realcalculators" flip>Every page shows its formula, runs in the browser and asks for no account.</Band>
        <Band id="snapfold">Compress a photo to 50 KB for a form, turn photos into one PDF, and edit, sign or shrink any PDF. Your files stay on your phone.</Band>
        <Band id="cricdeck" flip>Call one number on your card, and the higher number wins the round. It is getting ready to launch, starting in India.</Band>
        <Band id="crew">Each agent has a role, and Buddy, its voice assistant, lets you talk to it while you work. I use it on my own projects.</Band>
        <Band id="clearfocus" flip>Move across the page to see it with and without ClearFocus. Everything it does stays on your computer, with no account and no tracking.</Band>
      </div>

      <section className="band white">
        <div className="wrap">
          <h2>Earlier work</h2>
          <ul className="plates">
            {earlier.map(project).map((w) => (
              <li key={w.id}>
                <Link href={w.href}>
                  <span className={`plate ${w.plate[1]}`}>
                    {/* eslint-disable @next/next/no-img-element */}
                    <img src="/art/ring.svg" alt="" width={400} height={400} loading="lazy" />
                    <img src={`/art/${w.plate[0]}.svg`} alt="" width={400} height={400} loading="lazy" />
                    {/* eslint-enable @next/next/no-img-element */}
                  </span>
                  <strong>{w.name}</strong>
                </Link>
                <p>{w.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="edge" aria-hidden="true" />

      <section className="band white mural">
        <div className="wrap">
          <div className="head">
            <h2>What I can build for you</h2>
            <p className="lead">For founders, startups and businesses, from the first idea to a product that is live and looked after.</p>
          </div>
        </div>
        <Wall brief />
        <div className="wrap"><div className="acts"><Link className="btn" href="/services">See services and how I work</Link></div></div>
      </section>

      <section className="band lotus">
        <div className="wrap split">
          <Portrait />
          <div className="copy">
            <h2>Born in Bihar, building for everywhere</h2>
            <p className="lead">I studied computer science at Lovely Professional University and qualified GATE in 2025. Since then I have been building GateExam for the students who take it next.</p>
            <p>The drawings on this site follow Mithila painting, the folk art of my home state: two outlines, fine hatching and no empty space.</p>
            <div className="acts"><Link className="btn" href="/about">More about me</Link></div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}><LatestPost /></Suspense>
    </div>
  )
}
