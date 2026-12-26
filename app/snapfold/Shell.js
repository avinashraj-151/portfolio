import Image from "next/image"
import localFont from "next/font/local"
import Link from "next/link"
import { email } from "@/lib/site"
import { app, store } from "./facts"
import s from "./snapfold.module.css"

/* Gabarito, for its round heavy letters like the ones on the app icon; Kalam is the handwriting on the scanned page. Both SIL Open Font License. */
const sans = localFont({ src: "./fonts/Gabarito.woff2", weight: "400 900", variable: "--sf-sans", display: "swap" })
const hand = localFont({ src: "./fonts/Kalam.woff2", weight: "400", variable: "--sf-hand", display: "swap", preload: false })

export function Play({ small = false }) {
  if (small) return <a href={store} target="_blank" rel="noopener" className={`${s.play} ${s.small}`}>Get the app</a>
  return (
    <a href={store} target="_blank" rel="noopener" className={s.play}>
      <svg viewBox="0 0 28 30" width="26" height="28" aria-hidden="true">
        <path fill="#EA4335" d="M13.1 14.3.6 27.6c.4 1.4 1.7 2.4 3.2 2.4.6 0 1.2-.2 1.7-.5l14.1-8.1-6.5-7.1z" /><path fill="#FBBC04" d="m25.8 12-6.1-3.5-6.9 6.1 6.9 6.9 6-3.5c1.1-.6 1.8-1.7 1.8-3s-.6-2.4-1.7-3z" />
        <path fill="#4285F4" d="M.6 2.4C.5 2.7.5 3 .5 3.3v23.4c0 .3 0 .6.1.9l12.9-12.9L.6 2.4z" /><path fill="#34A853" d="m13.2 15 6.5-6.5L5.6.5C5 .2 4.4 0 3.8 0 2.3 0 1 1 .6 2.4L13.2 15z" />
      </svg>
      Get it on Google Play
    </a>
  )
}

/** The SnapFold pages' own header and footer. */
export default function Shell({ children }) {
  return (
    <div className={`${s.root} ${sans.variable} ${hand.variable}`}>
      <a className={s.skip} href="#main">Skip to content</a>
      <header className={s.top}>
        <div className={s.wrap}>
          <Link href="/snapfold" className={s.brand}><Image src="/snapfold/icon.png" alt="" width={40} height={40} loading="eager" />SnapFold</Link>
          <nav aria-label="SnapFold">
            <Link href="/snapfold#how">How it works</Link>
            <Link href="/snapfold#features">Features</Link>
            <Link href="/snapfold#privacy">Privacy</Link>
            <Link href="/snapfold#questions">Questions</Link>
          </nav>
          <Play small />
        </div>
      </header>
      {children}
      <footer className={s.foot}>
        <div className={s.wrap}>
          <p>SnapFold is made in Bihar, India, by <Link href="/">Avinash Raj</Link>.</p>
          <nav aria-label="More"><a href={app} target="_blank" rel="noopener">Google Play</a><Link href="/snapfold/privacy">Privacy policy</Link><a href={`mailto:${email}?subject=SnapFold`}>Contact</a></nav>
          <p className={s.fine}>Google Play and the Google Play logo are trademarks of Google LLC.</p>
        </div>
      </footer>
    </div>
  )
}
