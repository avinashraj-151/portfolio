import Easel from "../components/site/Easel"
import Garland from "../components/site/Garland"
import JsonLd from "../components/site/JsonLd"
import Shoal from "../components/site/Shoal"
import Wall from "../components/site/Wall"
import Questions from "../components/site/Questions"
import { questions } from "../data/questions"
import { services } from "../data/services"
import { byPerson, email, faqNode, pageGraph, pageMeta } from "@/lib/site"

const page = {
  title: "Services: web apps, APIs and AI tools | Avinash Raj",
  description:
    "Hire Avinash Raj to build web apps, front ends, APIs, databases and AI tools, or to speed up a slow site. React, Next.js, Node.js and PostgreSQL.",
  path: "/services",
}
export const metadata = pageMeta(page)

const steps = [
  ["Plan", "We agree on the goal, who it is for and what comes first."],
  ["Prototype", "You click through a working draft early and tell me what is off."],
  ["Build and ship", "Production code, tested and tuned, then released."],
  ["Look after it", "Fixes, monitoring and new features once people are using it."],
]

export default function Services() {
  return (
    <div className="mx">
      <JsonLd data={pageGraph({ ...page, name: "Services", extra: [...services.map((s) => ({ "@type": "Service", name: s.name, description: s.line, provider: byPerson })), faqNode("/services", questions.services)] })} />
      <section className="page haldi">
        <Garland />
        <div className="wrap studio">
          <div>
            <h1>One developer, from sketch to launch</h1>
            <p className="lead">I help founders, startups and businesses build products that load fast and hold up as they grow. I am available for projects now.</p>
            <div className="acts" style={{ marginTop: 28 }}><a className="btn" href={`mailto:${email}?subject=Project%20enquiry`}>Email me about a project</a></div>
          </div>
          <Easel />
        </div>
      </section>
      <div className="edge" aria-hidden="true" />

      <section className="band white mural">
        <div className="wrap"><h2>Services</h2></div>
        <Wall />
      </section>

      <section className="band neel on-dark">
        <div className="wrap">
          <div className="head"><h2>How a project runs</h2></div>
          <ol className="steps">{steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className="band white mural">
        <div className="wrap"><div className="head"><h2>See it working</h2><p className="lead">Products I built, each with something small to try.</p></div></div>
        <Shoal />
      </section>

      <Questions list={questions.services} className="lotus" />
    </div>
  )
}
