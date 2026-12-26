import Garland from "../components/site/Garland"
import JsonLd from "../components/site/JsonLd"
import Portrait from "../components/site/Portrait"
import Questions from "../components/site/Questions"
import { questions } from "../data/questions"
import { codingProfiles } from "../data/codingProfiles"
import { email, faqNode, links, pageGraph, pageMeta } from "@/lib/site"

const page = {
  title: "About Avinash Raj, full-stack developer from Bihar",
  description:
    "Avinash Raj is a full-stack developer from Bihar, India. LPU computer science graduate, GATE 2025 qualified, 600+ DSA problems solved, creator of GateExam.",
  path: "/about",
}
export const metadata = pageMeta({ ...page, type: "profile" })

const facts = [
  ["GATE", "qualified in 2025, in computer science"],
  ["600+", "algorithm problems solved on LeetCode, CodeChef and GeeksforGeeks"],
  ["3 star", "rating on CodeChef"],
  ["5 star", "on HackerRank, in C++, Python and SQL"],
]

/* from, to, what, and a line about it. The first two are written on the leaf. */
const timeline = [
  ["2025", "to now", "Creator of GateExam", "I design, build and run a preparation platform for GATE Computer Science."],
  ["June 2025", "to June 2026", "Software development intern, TechNova Solutions, Noida", "React and Next.js features, Node.js APIs, and PostgreSQL and MongoDB databases in an Agile team."],
  ["2020", "to 2024", "B.Tech in computer science, Lovely Professional University", "Data structures, databases, operating systems, networks and object-oriented programming."],
  ["2017", "to 2019", "Class XII, science, Marigold Public School, Delhi", "Physics, chemistry and maths, with computer science basics."],
  ["Certificates", "", "DSA, C++ and Oracle SQL", "DSA Specialization from GeeksforGeeks. C++ and Oracle SQL from Udemy."],
]

const tools = [
  ["Front end", "React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML"],
  ["Back end", "Node.js, Express, REST APIs, JWT sign-in, server rendering"],
  ["Data", "PostgreSQL, MongoDB, Supabase, Mongoose, query tuning"],
  ["Foundations", "Data structures and algorithms, C++, Python, Git, Agile teams"],
]

/* one turn of the vine, in a box that stretches to the height of its entry. CSS mirrors every second one. */
const turn = "M50 -1C50 12 67 16 68 38C69 62 50 74 50 101"
const lastTurn = "M50 -1C50 12 67 16 68 38C69 56 57 62 59 76C61 90 75 90 75 78C75 69 66 69 66 77"
const stem = "M50 1C46 -2 33 -1 28 14"

export default function About() {
  return (
    <div className="mx">
      <JsonLd data={pageGraph({ ...page, name: "About", type: "ProfilePage", about: true, extra: [faqNode("/about", questions.about)] })} />
      <section className="page lotus">
        <Garland />
        <div className="wrap split even">
          <div className="copy">
            <h1>I like making things that hold up</h1>
            <p className="lead">I’m Avinash, a full-stack developer from Bihar, India, born in 2001. I enjoy hard algorithm problems and shipping products that people keep using.</p>
            <div className="acts">
              <a className="btn" href={`mailto:${email}`}>Email me</a>
              <a className="btn alt" href={links.LinkedIn} target="_blank" rel="me noopener">LinkedIn</a>
            </div>
          </div>
          <Portrait priority />
        </div>
      </section>
      <div className="edge" aria-hidden="true" />

      <section className="band white">
        <div className="wrap"><dl className="facts">{facts.map(([n, text]) => <div key={n}><dt>{text}</dt><dd>{n}</dd></div>)}</dl></div>
      </section>

      <section className="band white" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head"><h2>Work and study</h2></div>
          <ol className="vine">
            {timeline.map(([from, to, what, text], i) => (
              <li key={what}>
                <div className="stalk">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{[0, 1].map((k) => <path key={k} d={`${i === timeline.length - 1 ? lastTurn : turn}${stem}`} />)}</svg>
                  <i />
                  <p className={/^\d+$/.test(from) ? "year-leaf" : "year-leaf words"}><b>{from}</b> {to}</p>
                </div>
                <div><h3>{what}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band neel on-dark">
        <div className="wrap">
          <div className="head"><h2>Tools I work with</h2></div>
          <div className="stack">{tools.map(([name, list]) => <div key={name}><h3>{name}</h3><p>{list}</p></div>)}</div>
        </div>
      </section>

      <section className="band lotus ponds">
        <div className="wrap">
          <h2>Find me solving problems</h2>
          <ul>
            {codingProfiles.map((p) => (
              <li key={p.label}>
                <a href={p.href} target="_blank" rel="me noopener">
                  <span className="lily">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/art/pad.svg" alt="" width={320} height={320} />
                    <b>{p.label}</b>
                  </span>
                  <span className="best"><strong>{p.best[0]}</strong> {p.best[1]}</span>
                  <span className="handle">{p.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Questions list={questions.about} />
    </div>
  )
}
