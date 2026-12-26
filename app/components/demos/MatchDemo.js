"use client"

import { useRef, useState } from "react"

const people = [
  { name: "Meera", age: 26, job: "Architect", line: "Will redraw a floor plan on a napkin.", skin: "#8A3B1C", shirt: "#1E9A58", long: true },
  { name: "Kabir", age: 28, job: "Sound engineer", line: "Collects recordings of railway platforms.", skin: "#A85B32", shirt: "#FF8A1F" },
  { name: "Tara", age: 25, job: "Botanist", line: "Has named all eleven of her plants.", skin: "#6E2F17", shirt: "#E4285B", long: true },
  { name: "Rohan", age: 27, job: "Chef", line: "Thinks litti chokha fixes most things.", skin: "#9A4A26", shirt: "#5DBBE6" },
]

function Face({ skin, shirt, long }) {
  return (
    <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect width="300" height="250" fill="#FFCB3D" /><circle cx="232" cy="62" r="34" fill="#fff" opacity=".7" />
      <path fill="#1d1440" d={long ? "M88 118c0-56 28-84 63-84s64 28 64 84c0 42 10 74 22 100H66c12-26 22-58 22-100z" : "M96 106c-6-46 22-72 56-72s60 24 54 70l-10 14h-90z"} />
      <path d="M130 150h42v46h-42z" fill={skin} /><path d="M48 250c4-44 40-62 80-66 8 14 38 14 46 0 40 4 76 22 80 66z" fill={shirt} />
      <ellipse cx="151" cy="112" rx="42" ry="52" fill={skin} /><path d="M107 100c10-28 30-38 48-38s34 12 40 36c-24-4-40-12-50-22-8 12-20 20-38 24z" fill="#1d1440" />
      <path d="M126 110q8-7 16 0M160 110q8-7 16 0" stroke="#1d1440" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M136 136q15 13 30 0" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export default function MatchDemo() {
  const [top, setTop] = useState(0)
  const [going, setGoing] = useState("") /* "", seen, left, right */
  const [say, setSay] = useState("Drag a card, or use the buttons.")
  const [dx, setDx] = useState(null)
  const from = useRef(0)

  const send = (yes) => {
    if (going) return
    const { name } = people[top % people.length]
    const away = () => { setGoing(yes ? "right" : "left"); setTimeout(() => { setTop((t) => t + 1); setGoing("") }, 420) }
    setSay(yes ? `You said hello to ${name}. The photo is clear now.` : `Passed on ${name}.`)
    if (yes) { setGoing("seen"); setTimeout(away, 1000) } else away()
  }
  const drop = () => { if (dx == null) return; const d = dx; setDx(null); if (Math.abs(d) > 80) send(d > 0) }

  return (
    <div>
      <div className="demo match">
        <div className="deck">
          {[2, 1, 0].map((n) => {
            const p = people[(top + n) % people.length], first = n === 0
            return (
              <article
                key={top + n}
                className={`card ${first ? (going === "right" ? "seen right" : going) : ""}`}
                style={{ "--n": n, ...(first && dx != null ? { transform: `translateX(${dx}px) rotate(${dx / 18}deg)`, transition: "none" } : {}) }}
                onPointerDown={first ? (e) => { if (going) return; from.current = e.clientX; setDx(0); e.currentTarget.setPointerCapture(e.pointerId) } : undefined}
                onPointerMove={first && dx != null ? (e) => setDx(e.clientX - from.current) : undefined}
                onPointerUp={first ? drop : undefined}
                onPointerCancel={first ? drop : undefined}
              >
                <div className="pic"><Face {...p} /></div>
                <h3>{p.name}, {p.age}</h3>
                <p>{p.job}. {p.line}</p>
              </article>
            )
          })}
        </div>
        <p className="say" aria-live="polite">{say}</p>
        <div className="row"><button type="button" onClick={() => send(false)}>Pass</button><button type="button" className="go" onClick={() => send(true)}>Say hello</button></div>
      </div>
      <p className="note" style={{ textAlign: "center" }}>A small version made for this page. The people are invented.</p>
    </div>
  )
}
