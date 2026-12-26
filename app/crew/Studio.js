"use client"

import Image from "next/image"
import { useState } from "react"
import { studio } from "./facts"
import s from "./crew.module.css"

/** The six kinds of file Crew can make, each with its real editor. */
export default function Studio() {
  const [i, setI] = useState(0)
  const keys = (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return
    e.preventDefault(); const n = (i + d + studio.length) % studio.length; setI(n); document.getElementById(`studio-${studio[n][0]}`)?.focus()
  }
  return (
    <div className={s.studio}>
      <div className={s.tabs} role="tablist" aria-label="Studio editors" aria-orientation="vertical" onKeyDown={keys}>
        {studio.map(([id, name, text], k) => (
          <button key={id} id={`studio-${id}`} type="button" role="tab" aria-selected={i === k} aria-controls="studio-screen" tabIndex={i === k ? 0 : -1} onClick={() => setI(k)}><strong>{name}</strong><span>{text}</span></button>
        ))}
      </div>
      <div className={s.screen} id="studio-screen" role="tabpanel" aria-labelledby={`studio-${studio[i][0]}`}>
        {studio.map(([id, name], k) => <Image key={id} src={`/crew/studio-${id}.webp`} alt={`The ${name} editor in Crew`} width={1500} height={1000} sizes="(max-width: 900px) 100vw, 900px" data-on={i === k || undefined} aria-hidden={i !== k} />)}
      </div>
    </div>
  )
}
