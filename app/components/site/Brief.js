"use client"

import { useState } from "react"
import { email } from "@/lib/site"

const blanks = [
  ["I want", "What you want", ["a website", "a web app", "an AI tool", "an API", "a database", "a faster website", "something else"]],
  ["for", "Who it is for", ["my shop", "my startup", "my company", "my college", "myself"]],
  ["I need it", "When you need it", ["this month", "as soon as possible", "in two or three months", "whenever it is ready"]],
]

/** One sentence with three blanks. The visitor picks the words, and the button turns it into an email. */
export default function Brief() {
  const [picked, setPicked] = useState([0, 0, 0])
  const [copied, setCopied] = useState(false)
  const said = blanks.map(([, , list], i) => list[picked[i]])
  const body = `Hi Avinash,\n\nI want ${said[0]} for ${said[1]}. I need it ${said[2]}.\n\nMore about it:\n`
  const copy = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* the address is on the screen */ } }

  return (
    <div className="brief">
      <p className="brief-line">
        {blanks.map(([before, name, list], i) => (
          <span key={name} className="brief-part">
            {before}{" "}
            <span className="brief-pick">
              <span aria-hidden="true">{list[picked[i]]}</span>
              <select aria-label={name} value={picked[i]} onChange={(e) => setPicked((old) => old.map((v, k) => (k === i ? Number(e.target.value) : v)))}>
                {list.map((t, k) => <option key={t} value={k}>{t}</option>)}
              </select>
            </span>
            {i ? "." : " "}
          </span>
        ))}
      </p>
      <div className="acts">
        <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent(`Project: ${said[0]} for ${said[1]}`)}&body=${encodeURIComponent(body)}`}>Email this to me</a>
        <button type="button" className="btn alt" onClick={copy}><span aria-live="polite">{copied ? "Address copied" : "Copy my address"}</span></button>
      </div>
      <p className="brief-or">Or write to <a href={`mailto:${email}`}>{email}</a></p>
    </div>
  )
}
