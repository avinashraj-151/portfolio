"use client"

import localFont from "next/font/local"
import { useRef, useState } from "react"

/* the reader's words appear in handwriting (Kalam, SIL Open Font License) */
const hand = localFont({ src: "../../snapfold/fonts/Kalam.woff2", weight: "400", variable: "--khat-hand", display: "swap", preload: false })

const starts = ["I agree, because ", "I see it differently: ", "Please write about "]

/** A postcard to the writer. Sending it puts a postmark on the stamp and opens the reader's own email app with the words in it. */
export default function Postcard({ to, subject }) {
  const words = useRef(null)
  const [text, setText] = useState("")
  const [name, setName] = useState("")
  const [state, setState] = useState("open") /* open, empty, sent, copied */

  const begin = (line) => {
    setText((old) => (starts.includes(old) || !old.trim() ? line : old)); setState("open")
    const el = words.current; el.focus(); requestAnimationFrame(() => el.setSelectionRange(el.value.length, el.value.length))
  }
  const send = (e) => {
    e.preventDefault()
    if (!text.trim()) { setState("empty"); words.current.focus(); return }
    setState("sent")
    const body = `${text.trim()}${name.trim() ? `\n\n${name.trim()}` : ""}`
    setTimeout(() => { window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` }, 620)
  }
  const copy = async () => { try { await navigator.clipboard.writeText(to); setState("copied") } catch { /* the address is on the screen */ } }
  const sent = state === "sent" || state === "copied"

  return (
    <div className={`khat ${hand.variable}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="khat-bird" src="/art/parrot.svg" alt="" width={300} height={300} loading="lazy" />
      <form className="khat-card" onSubmit={send} data-sent={sent || undefined} noValidate>
        <div className="khat-words">
          <label htmlFor="khat-text">Your message</label>
          <textarea id="khat-text" ref={words} rows={6} maxLength={1200} value={text} placeholder="Write here…" onChange={(e) => { setText(e.target.value); setState("open") }} aria-describedby="khat-say" />
          <div className="khat-name"><label htmlFor="khat-name">From</label><input id="khat-name" type="text" autoComplete="name" maxLength={60} value={name} placeholder="Your name" onChange={(e) => setName(e.target.value)} /></div>
        </div>
        <div className="khat-side">
          <div className="khat-stamp" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span><img src="/art/fish-gateexam.svg" alt="" width={460} height={240} loading="lazy" /></span>
            <svg viewBox="0 0 170 100"><circle cx="50" cy="50" r="44" /><circle cx="50" cy="50" r="31" /><path d="M36 42h28M36 50h28M36 58h28M92 28q9-9 18 0t18 0 18 0 18 0M95 43q9-9 18 0t18 0 18 0 18 0M95 58q9-9 18 0t18 0 18 0 18 0M92 73q9-9 18 0t18 0 18 0 18 0" /></svg>
          </div>
          <address><span>To</span><b>Avinash Raj</b><b>Bihar, India</b></address>
          <button type="submit" className="btn">{sent ? "Open it again" : "Send it"}</button>
        </div>
      </form>
      <div className="khat-foot">
        <p id="khat-say" aria-live="polite">
          {state === "empty" ? "Write a few words first, then send it." : sent ? <>Your email app should be open now. Press send there. {state === "copied" ? <strong>Address copied.</strong> : <button type="button" onClick={copy}>Nothing opened? Copy my address</button>}</> : "Not sure how to begin?"}
        </p>
        {!sent && <div>{starts.map((l) => <button key={l} type="button" onClick={() => begin(l)}>{l.trim().replace(/[,:]$/, "")}…</button>)}</div>}
      </div>
    </div>
  )
}
