"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { call, cards, cpuCall, isOver, label, newMatch, next, ROUNDS, show, STATS, strength } from "@/lib/duel"
import s from "./cricdeck.module.css"

const SIZES = { batter: [652, 963], quick: [640, 947], allrounder: [420, 713], keeper: [560, 625], spinner: [460, 738] }

export function Card({ card, picked, result, onCall, mine }) {
  const [w, h] = SIZES[card.art]
  return (
    <div className={s.card} data-result={result || undefined}>
      <div className={s.face}>
        <span className={s.rating}><b>{card.rating}</b>{card.role}</span>
        <Image src={`/cricdeck/${card.art}.webp`} alt="" width={w} height={h} sizes="200px" />
      </div>
      <p className={s.cardName}>{card.name}</p>
      <ul>
        {STATS.map(([key, name]) => {
          const inside = <><span>{name}</span><i aria-hidden="true"><em style={{ width: `${Math.round(8 + strength(key, card.stats[key]) * 92)}%` }} /></i><b>{show(key, card.stats[key])}</b></>
          return (
            <li key={key} data-picked={picked === key || undefined}>
              {mine ? <button type="button" disabled={!onCall} onClick={() => onCall(key)}>{inside}</button> : <div>{inside}</div>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function Duel() {
  const [m, setM] = useState(() => newMatch(true))
  const [mine, theirs] = cards(m)
  const shown = m.phase !== "call"

  useEffect(() => {
    if (m.phase !== "call" || m.caller !== "cpu") return
    const t = setTimeout(() => setM((x) => call(x, cpuCall(x))), 1300)
    return () => clearTimeout(t)
  }, [m])

  const extra = m.round > ROUNDS
  let head, say
  if (m.phase === "over") { head = m.me > m.cpu ? "You win the match" : "The computer wins"; say = `${m.me} to ${m.cpu}. ${m.me > m.cpu ? "Well played." : "Another one?"}` }
  else if (m.phase === "shown") {
    const numbers = `${label[m.stat]}: ${show(m.stat, mine.stats[m.stat])} against ${show(m.stat, theirs.stats[m.stat])}.`
    head = m.winner === "me" ? "You win the round" : m.winner === "cpu" ? "Round lost" : "A tie. Into the pot"
    say = m.winner ? `${numbers} ${m.worth > 1 ? `Worth ${m.worth} points with the pot.` : ""}` : `${numbers} The next round is worth ${m.pot + 1} points.`
  } else if (m.caller === "me") { head = "Your call"; say = "Tap the number you think will beat the hidden card." }
  else { head = "The computer calls"; say = "It can see only its own card." }

  return (
    <div className={s.duel}>
      <div className={s.side}>
        <h3>Your card</h3>
        <Card key={`me${m.round}`} card={mine} mine picked={m.stat} result={shown && (m.winner === "me" ? "win" : m.winner ? "loss" : "tie")} onCall={m.phase === "call" && m.caller === "me" ? (key) => setM((x) => call(x, key)) : null} />
      </div>

      <div className={s.board}>
        <div className={s.score}>
          <p><span>You</span><b>{m.me}</b></p>
          <p className={s.roundNo}><span>{extra ? "Sudden death" : "Round"}</span><b>{extra ? "Next point" : `${m.round}/${ROUNDS}`}</b></p>
          <p><span>Computer</span><b>{m.cpu}</b></p>
        </div>
        <div className={s.say} aria-live="polite">
          <h3>{head}</h3>
          <p>{say}</p>
        </div>
        {m.pot > 0 && m.phase === "call" && <p className={s.pot}>In the pot: {m.pot} {m.pot === 1 ? "point" : "points"}</p>}
        <div className={s.boardAct}>
          {m.phase === "shown" && <button type="button" className={s.btn} onClick={() => setM(next)}>{isOver(m) ? "See the result" : "Next round"}</button>}
          {m.phase === "over" && <button type="button" className={s.btn} onClick={() => setM(newMatch())}>Play again</button>}
        </div>
      </div>

      <div className={s.side}>
        <h3>Computer</h3>
        <div className={s.flip} data-open={shown || undefined}>
          <div className={s.back}>
            <Image src="/cricdeck/card-back.webp" alt={shown ? "" : "A face-down card"} width={420} height={584} sizes="320px" />
          </div>
          <div className={s.front}>{shown && <Card card={theirs} picked={m.stat} result={m.winner === "cpu" ? "win" : m.winner ? "loss" : "tie"} />}</div>
        </div>
      </div>
    </div>
  )
}
