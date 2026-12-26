"use client"

import { useEffect, useState } from "react"
import { call, cards, cpuCall, isOver, label, newMatch, next, ROUNDS, show, STATS } from "@/lib/duel"

/** A Super Over of CricDeck in one small table: tap one of your numbers, then see the hidden card. */
export default function TrumpDemo() {
  const [m, setM] = useState(() => newMatch(true))
  const [mine, theirs] = cards(m)
  const open = m.phase !== "call"
  const yours = m.phase === "call" && m.caller === "me"

  useEffect(() => {
    if (m.phase !== "call" || m.caller !== "cpu") return
    const t = setTimeout(() => setM((x) => call(x, cpuCall(x))), 1300)
    return () => clearTimeout(t)
  }, [m])

  const say = m.phase === "over" ? (m.me > m.cpu ? "You win the match!" : "The computer wins this one.")
    : m.phase === "shown" ? (m.winner === "me" ? "Your number is higher. You win the round." : m.winner === "cpu" ? "The computer wins the round." : "A tie. The next round is worth more.")
    : m.caller === "me" ? "Your call. Tap the number you think will win." : "The computer is calling."

  return (
    <div>
      <div className="demo game trump">
        <div className="bar"><span>{m.round > ROUNDS ? "Sudden death" : `Round ${m.round} of ${ROUNDS}`}</span><span>You {m.me}, computer {m.cpu}</span></div>
        <div className="names"><span /><b>{mine.name}</b><b>{open ? theirs.name : "Hidden card"}</b></div>
        <ul>
          {STATS.map(([key]) => (
            <li key={key}>
              <button type="button" disabled={!yours} data-won={open && m.stat === key ? (m.winner === "me" ? "yes" : m.winner ? "no" : "tie") : undefined} onClick={() => setM((x) => call(x, key))}>
                <span>{label[key]}</span><b>{show(key, mine.stats[key])}</b><b>{open ? show(key, theirs.stats[key]) : "?"}</b>
              </button>
            </li>
          ))}
        </ul>
        <div className="foot">
          <p className="say" aria-live="polite">{say}</p>
          {open && <button type="button" className="go" onClick={() => setM(m.phase === "over" ? newMatch() : next)}>{m.phase === "over" ? "Play again" : isOver(m) ? "Result" : "Next round"}</button>}
        </div>
      </div>
      <p className="note">Practice cards with made-up numbers, played by the rules of the real game.</p>
    </div>
  )
}
