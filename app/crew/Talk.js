"use client"

import { useEffect, useState } from "react"
import { asks } from "./facts"
import s from "./crew.module.css"

/** Say one of five things to Buddy and hear, in writing, what it says back. */
export default function Talk() {
  const [i, setI] = useState(0)
  const [heard, setHeard] = useState(true)
  const { say, pose, reply } = asks[i]

  useEffect(() => {
    if (heard) return
    const t = setTimeout(() => setHeard(true), 900)
    return () => clearTimeout(t)
  }, [heard, i])

  return (
    <div className={s.talk}>
      <div className={s.buddy} data-talking={heard || undefined}>
        {["smile", "talk", "happy", "calm"].map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p} src={`/crew/buddy-${p}.webp`} alt={p === "smile" ? "Buddy, Crew’s voice assistant: a soft cream character with an orange star" : ""} width={500} height={604} loading="lazy" data-on={(heard ? pose : "calm") === p || undefined} />
        ))}
      </div>
      <div>
        <p className={s.reply} aria-live="polite" key={`${i}${heard}`}>{heard ? reply : <span className={s.dots} aria-label="Buddy is listening"><i /><i /><i /></span>}</p>
        <p className={s.sayHead} id="say">Say this to Buddy</p>
        <div className={s.says} role="group" aria-labelledby="say">
          {asks.map((a, k) => <button key={a.say} type="button" aria-pressed={i === k} onClick={() => { setI(k); setHeard(false) }}>{a.say}</button>)}
        </div>
        <p className={s.srOnly}>You said: {say}</p>
      </div>
    </div>
  )
}
