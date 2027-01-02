import Image from "next/image"
import localFont from "next/font/local"
import Link from "next/link"
import { email } from "@/lib/site"
import { live, store } from "./facts"
import s from "./hopto13.module.css"

/* The game's own typeface: Baloo 2 (SIL Open Font License). */
const baloo = localFont({ src: "./fonts/Baloo2.woff2", weight: "400 800", variable: "--hop-font", display: "swap" })

/** The main button: the store once the game is out, an email until then. */
export function Get({ small = false }) {
  const look = `${s.btn} ${small ? s.small : ""}`
  return live
    ? <a className={look} href={store} target="_blank" rel="noopener">{small ? "Get the game" : "Get it on Google Play"}</a>
    : <a className={look} href={`mailto:${email}?subject=${encodeURIComponent("Tell me when Hop to 13 is out")}`}>{small ? "Notify me" : "Notify me when it is out"}</a>
}

/** The Hop to 13 pages' own header and footer. */
export default function Shell({ children }) {
  return (
    <div className={`${s.root} ${baloo.variable}`}>
      <a className={s.skip} href="#main">Skip to content</a>
      <header className={s.top}>
        <div className={s.wrap}>
          <Link href="/hopto13" className={s.brand}><Image src="/hopto13/icon.png" alt="" width={44} height={44} loading="eager" />Hop to 13</Link>
          <nav aria-label="Hop to 13">
            <Link href="/hopto13#play">Play</Link>
            <Link href="/hopto13#how">How it works</Link>
            <Link href="/hopto13#worlds">Worlds</Link>
            <Link href="/hopto13#questions">Questions</Link>
          </nav>
          <Get small />
        </div>
      </header>
      {children}
      <footer className={s.foot}>
        <div className={s.wrap}>
          <p>Hop to 13 is made in India by <Link href="/">Avinash Raj</Link>.</p>
          <nav aria-label="More">
            <Link href="/hopto13/privacy">Privacy policy</Link>
            <Link href="/hopto13/terms">Terms of service</Link>
            <Link href="/hopto13/privacy#delete">Delete your data</Link>
            <a href={`mailto:${email}?subject=Hop%20to%2013`}>Contact</a>
          </nav>
          <p className={s.fine}>Coins only work inside the game. They have no cash value and cannot be exchanged for money.</p>
        </div>
      </footer>
    </div>
  )
}
