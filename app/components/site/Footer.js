import Link from "next/link"
import { lead, project } from "@/app/data/work"
import { links } from "@/lib/site"
import Brief from "./Brief"
import River from "./River"

/** The end of every page: a house by the river, a sentence to finish, and the way to everything else. */
export default function Footer({ fish = lead }) {
  return (
    <>
      <div className="edge trio" aria-hidden="true" />
      <River as="section" className="end" id="contact" fish={fish} pond="water">
        <div className="bank" data-shore>
          <div className="wrap">
            <div>
              <h2>Tell me what you want built.</h2>
              <Brief />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/art/house.svg" alt="" width={560} height={360} loading="lazy" />
          </div>
        </div>
      </River>
      <footer>
        <div className="wrap ends">
          <div className="ends-me">
            <Link href="/">Avinash Raj</Link>
            <p>Full-stack developer in Bihar, India. I design, build and release apps, games and AI tools.</p>
          </div>
          <nav aria-label="Projects"><h2>Projects</h2><ul>{lead.map((id) => <li key={id}><Link href={project(id).href}>{project(id).name}</Link></li>)}</ul></nav>
          <nav aria-label="Pages"><h2>Pages</h2><ul><li><Link href="/services">Services</Link></li><li><Link href="/about">About</Link></li><li><Link href="/blog">Blog</Link></li></ul></nav>
          <nav aria-label="Elsewhere"><h2>Find me on</h2><ul>{Object.entries(links).map(([name, href]) => <li key={name}><a href={href} target="_blank" rel="me noopener">{name}</a></li>)}</ul></nav>
        </div>
      </footer>
    </>
  )
}
