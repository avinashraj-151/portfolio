import Image from "next/image"
import localFont from "next/font/local"
import Link from "next/link"
import { email } from "@/lib/site"
import { live, store } from "./facts"
import s from "./cricdeck.module.css"

/* The game's own typefaces: Barlow and Barlow Condensed (SIL Open Font License). */
const display = localFont({ src: [{ path: "./fonts/BarlowCondensed-Bold.woff2", weight: "700" }, { path: "./fonts/BarlowCondensed-ExtraBold.woff2", weight: "800" }], variable: "--cd-display", display: "swap" })
const body = localFont({ src: [{ path: "./fonts/Barlow-Medium.woff2", weight: "500" }, { path: "./fonts/Barlow-Bold.woff2", weight: "700" }], variable: "--cd-body", display: "swap" })

/** The main button: the store once the game is out, an email until then. */
export function Get({ small = false }) {
  const look = `${s.btn} ${small ? s.small : ""}`
  return live
    ? <a className={look} href={store} target="_blank" rel="noopener">{small ? "Get the game" : "Get it on Google Play"}</a>
    : <a className={look} href={`mailto:${email}?subject=${encodeURIComponent("Tell me when CricDeck is out")}`}>{small ? "Notify me" : "Notify me when it is out"}</a>
}

/** The CricDeck pages' own header and footer. */
export default function Shell({ children }) {
  return (
    <div className={`${s.root} ${display.variable} ${body.variable}`}>
      <a className={s.skip} href="#main">Skip to content</a>
      <header className={s.top}>
        <div className={s.wrap}>
          <Link href="/cricdeck" className={s.brand}><Image src="/cricdeck/icon.png" alt="" width={40} height={40} loading="eager" />CricDeck</Link>
          <nav aria-label="CricDeck">
            <Link href="/cricdeck#how">How to play</Link>
            <Link href="/cricdeck#formats">Formats</Link>
            <Link href="/cricdeck#rules">Rules</Link>
            <Link href="/cricdeck#questions">Questions</Link>
          </nav>
          <Get small />
        </div>
      </header>
      {children}
      <footer className={s.foot}>
        <div className={s.wrap}>
          <p>CricDeck is made in Bihar, India, by <Link href="/">Avinash Raj</Link>.</p>
          <nav aria-label="More"><Link href="/cricdeck/privacy">Privacy policy</Link><Link href="/cricdeck/privacy#delete">Delete your account</Link><a href={`mailto:${email}?subject=CricDeck`}>Contact</a></nav>
          <p className={s.fine}>Coins and cards have no cash value and cannot be exchanged for money. Card numbers are approximate and for play only. CricDeck is not affiliated with or endorsed by any player, board, league or team.</p>
        </div>
      </footer>
    </div>
  )
}
