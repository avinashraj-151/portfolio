import Image from "next/image"
import localFont from "next/font/local"
import Link from "next/link"
import { email } from "@/lib/site"
import { guide, source, version, zip, zipFile } from "./facts"
import Get from "./Get"
import s from "./clearfocus.module.css"

/* Schibsted Grotesk was drawn for a newspaper's website (SIL Open Font License). */
const sans = localFont({ src: "./fonts/Schibsted.woff2", weight: "400 900", variable: "--cf-sans", display: "swap" })

/** The ClearFocus page's own header and footer. */
export default function Shell({ children, over = false }) {
  return (
    <div className={`${s.root} ${sans.variable}`}>
      <a className={s.skip} href="#main">Skip to content</a>
      <header className={`${s.top} ${over ? s.over : ""}`}>
        <div className={s.wrap}>
          <Link href="/clearfocus" className={s.brand}><Image src="/clearfocus/icon.png" alt="" width={40} height={40} loading="eager" />ClearFocus</Link>
          <nav aria-label="ClearFocus">
            <Link href="/clearfocus#compare">Compare</Link>
            <Link href="/clearfocus#clears">What it blocks</Link>
            <Link href="/clearfocus#control">Control</Link>
            <Link href="/clearfocus#install">Install</Link>
            <Link href="/clearfocus#questions">Questions</Link>
          </nav>
          <Get small />
        </div>
      </header>
      {children}
      <footer className={s.foot}>
        <div className={s.wrap}>
          <p>ClearFocus is made in Bihar, India, by <Link href="/">Avinash Raj</Link>.</p>
          <nav aria-label="More">
            <a href={zip} download={zipFile}>Download v{version}</a>
            <Link href="/clearfocus/privacy">Privacy and licence</Link>
            {source && <a href={source} target="_blank" rel="noopener">Source code</a>}
            <a href={guide} target="_blank" rel="noopener">Install guide (PDF)</a>
            <a href={`mailto:${email}?subject=ClearFocus`}>Contact</a>
          </nav>
          <p className={s.fine}>ClearFocus is an independent, open-source GPLv3 extension for Chrome. How well it works varies by website, and it cannot promise to remove every ad. Open-source and third-party notices are listed on the Privacy and licence page. Chrome, YouTube, Facebook, Instagram and X belong to their owners, who have not made or endorsed ClearFocus. The ads on this page are jokes.</p>
        </div>
      </footer>
    </div>
  )
}
