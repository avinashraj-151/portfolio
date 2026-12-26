"use client"

import { useEffect, useState } from "react"
import { crew, goals } from "./facts"
import s from "./crew.module.css"

const STAGES = ["Goal", "Plan", "Working", "Review", "Shipped"]
const POSE = ["smile", "talk", "calm", "talk", "happy"]
const SAYS = ["What should we build today?", "Here is my plan. Start when you like it.", "They are on it. The first two work at the same time.", "Checks passed. Shall I merge it?", "Merged. Good work, crew!"]
const LINES = 3

/** One mission from goal to merge, in the same five stages as the app. */
export default function Mission() {
  const [goal, setGoal] = useState(0)
  const [stage, setStage] = useState(0)
  const [at, setAt] = useState([0, 0, 0]) /* how many lines each agent has done */
  const { steps } = goals[goal]

  useEffect(() => {
    if (stage !== 2) return
    const over = at.every((n) => n >= LINES)
    const t = setTimeout(() => {
      if (over) setStage(3)
      else setAt(at[0] < LINES || at[1] < LINES ? [Math.min(LINES, at[0] + 1), at[0] ? Math.min(LINES, at[1] + 1) : 0, 0] : [LINES, LINES, at[2] + 1])
    }, over ? 700 : 950)
    return () => clearTimeout(t)
  }, [stage, at])

  const pick = (i) => { setGoal(i); setStage(0); setAt([0, 0, 0]) }
  const act = [["Plan it", () => setStage(1)], ["Start mission", () => setStage(2)], null, ["Merge", () => setStage(4)], ["New goal", () => pick((goal + 1) % goals.length)]][stage]

  return (
    <div className={s.mission} data-stage={stage}>
      <div className={s.lead2}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={POSE[stage]} src={`/crew/buddy-${POSE[stage]}.webp`} alt="Buddy" width={500} height={604} loading="lazy" />
        <p aria-live="polite">{SAYS[stage]}</p>
      </div>

      <div className={s.window} role="group" aria-label="A Crew mission">
        <div className={s.goalBar}>
          <div role="group" aria-label="Choose a goal">
            {goals.map((g, i) => <button key={g.name} type="button" aria-pressed={goal === i} onClick={() => pick(i)}>{g.name}</button>)}
          </div>
        </div>
        <ol className={s.stages}>{STAGES.map((n, i) => <li key={n} data-on={i <= stage || undefined} aria-current={i === stage ? "step" : undefined}>{n}</li>)}</ol>

        <ul className={s.agents}>
          {crew.map((a, i) => {
            const [task, lines, file, plus, minus] = steps[i], n = at[i]
            const busy = stage === 2 && n < LINES && (i < 2 || at[0] + at[1] >= LINES * 2)
            const state = stage < 1 ? "Resting" : stage === 1 ? "Ready" : stage === 2 ? (n >= LINES ? "Done" : busy ? "Working" : "Next") : stage === 3 ? "Checks passed" : "Merged"
            return (
              <li key={a.name} data-busy={busy || undefined} data-out={stage > 0 || undefined} style={{ "--i": i }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/crew/${a.bug}.webp`} alt="" width={96} height={96} loading="lazy" />
                <div className={s.who}><strong>{a.name}</strong><span>{a.on}</span><em>{state}</em></div>
                <p className={s.task}>{stage ? task : "Waiting for a goal"}</p>
                <p className={s.log}>{stage === 2 ? (busy ? lines[n] : n >= LINES ? lines[LINES - 1] : "Waits for the others") : stage > 2 ? <><code>{file}</code> {plus > 0 && <ins>+{plus}</ins>}{minus > 0 && <del>-{minus}</del>}</> : stage === 1 ? "Will work in its own copy" : ""}</p>
                <i className={s.meter}><i style={{ width: `${stage > 2 ? 100 : stage === 2 ? (n / LINES) * 100 : 0}%` }} /></i>
              </li>
            )
          })}
        </ul>

        <div className={s.act}>
          <p>{["Pick a goal, then plan it.", "Three steps. Nothing has started yet.", "You can watch every agent here.", "Look at the changes before you merge.", "The change is in your project now."][stage]}</p>
          {act ? <button type="button" className={s.go} onClick={act[1]}>{act[0]}</button> : <button type="button" className={s.go} disabled>Working</button>}
        </div>
      </div>
      <p className={s.note}>A small version made for this page. No real agents are running.</p>
    </div>
  )
}
