import Image from "next/image"
import localFont from "next/font/local"
import Link from "next/link"
import { email } from "@/lib/site"
import { download } from "./facts"
import s from "./crew.module.css"

/* Parkinsans: soft, round corners like Buddy's (SIL Open Font License). */
const sans = localFont({ src: "./fonts/Parkinsans.woff2", weight: "300 800", variable: "--cr-sans", display: "swap" })

/** The main button: the download once there is one, an email until then. */
export function Get({ small = false }) {
  const look = `${s.btn} ${small ? s.small : ""}`
  return download
    ? <a className={look} href={download}>{small ? "Download" : "Download for Mac"}</a>
    : <a className={look} href={`mailto:${email}?subject=${encodeURIComponent("Tell me when Crew is ready")}`}>{small ? "Notify me" : "Tell me when it is ready"}</a>
}

/** The Crew page's own header and footer. */
export default function Shell({ children }) {
  return (
    <div className={`${s.root} ${sans.variable}`}>
      <a className={s.skip} href="#main">Skip to content</a>
      <header className={s.top}>
        <div className={s.wrap}>
          <Link href="/crew" className={s.brand}><Image src="/crew/icon.png" alt="" width={42} height={42} loading="eager" />Crew</Link>
          <nav aria-label="Crew">
            <Link href="/crew#try">Try it</Link>
            <Link href="/crew#how">How it works</Link>
            <Link href="/crew#buddy">Buddy</Link>
            <Link href="/crew#studio">Studio</Link>
            <Link href="/crew#questions">Questions</Link>
          </nav>
          <Get small />
        </div>
      </header>
      {children}
      <footer className={s.foot}>
        <div className={s.wrap}>
          <p>Crew is made in Bihar, India, by <Link href="/">Avinash Raj</Link>.</p>
          <nav aria-label="More"><Link href="/services">Work with Avinash</Link><Link href="/blog">Blog</Link><a href={`mailto:${email}?subject=Crew`}>Contact</a></nav>
          <p className={s.fine}>Claude Code, Codex, Cursor, Gemini, Antigravity and OpenCode belong to their owners. Crew is not made or endorsed by them.</p>
        </div>
      </footer>
    </div>
  )
}
