"use client"

import { useState } from "react"
import { begin, go, GOAL, help, moves, PUZZLES, SIDE } from "@/lib/hop"
import { at, Hoppy, Tile } from "./Board"
import s from "./hopto13.module.css"

const place = (q) => `row ${Math.floor(q / SIDE) + 1}, column ${(q % SIDE) + 1}`

export default function Puzzle() {
  const [g, setG] = useState(() => begin(0))
  const [turn, setTurn] = useState(0)
  const [solved, setSolved] = useState([])
  const { star, limit } = PUZZLES[g.index]
  const can = g.end ? [] : moves(g)
  const odd = g.total % 2 === 1
  const last = g.index === PUZZLES.length - 1

  const change = (next) => { setG(next); setTurn((n) => n + 1) }
  const tap = (q) => {
    const next = go(g, q)
    if (next === g) return
    change(next)
    if (next.end === "won") setSolved((was) => [...new Set([...was, g.index])])
  }

  let head, say
  if (g.end === "won") { head = "Exactly 13!"; say = last ? "That was the last one here. The game has 300 levels." : `Solved in ${limit - g.left} moves.` }
  else if (g.end === "over") { head = `${g.total} is too much`; say = "Hoppy may not go over 13. Take a move back, or start again." }
  else if (g.end === "out") { head = "No moves left"; say = "Take a move back, or start again." }
  else if (g.hint === "back") { head = "Not from here"; say = "There is no way to 13 from this square any more. Take a move back." }
  else { head = odd ? `${g.total} is odd: hop` : `${g.total} is even: slide`; say = odd ? "Hoppy jumps in an L, like a chess knight." : "Hoppy goes in a straight line, up to the next number." }
  if (!g.end && g.total === GOAL) say = `That is 13. Now reach the star. ${say}`

  return (
    <div className={s.game}>
      <div className={s.board} data-end={g.end || undefined}>
        {g.here !== star && <Tile square={star} star />}
        {Object.entries(PUZZLES[g.index].nums).map(([q, n]) => <Tile key={`${g.index}-${q}`} square={+q} n={n} gone={g.nums[q] === undefined} />)}
        {can.map((q) => (
          <button key={`${turn}-${q}`} type="button" onClick={() => tap(q)} style={at(q)} data-hint={g.hint === q || undefined}
            className={`${s.go} ${g.nums[q] !== undefined || q === star ? s.ring : s.dot}`}
            aria-label={`${odd ? "Hop" : "Slide"} to ${place(q)}${q === star ? ", the star" : g.nums[q] !== undefined ? `, number ${g.nums[q]}` : ", empty"}`} />
        ))}
        <Hoppy square={g.here} total={g.total} turn={turn} way={turn && g.before ? (g.before.total % 2 ? "hop" : "slide") : undefined} />
      </div>

      <div className={s.panel}>
        <div className={s.pick} role="group" aria-label="Choose a puzzle">
          {PUZZLES.map((_, i) => <button key={i} type="button" aria-pressed={g.index === i} onClick={() => change(begin(i))}>{solved.includes(i) ? <><i aria-hidden="true" />Puzzle {i + 1}<span className={s.hidden}>, solved</span></> : `Puzzle ${i + 1}`}</button>)}
        </div>
        <div className={s.meter} aria-hidden="true">
          <b className={odd ? s.badgeOdd : s.badgeEven}>{g.total}</b>
          <span><i style={{ width: `${Math.min(100, (g.total / GOAL) * 100)}%` }} data-over={g.total > GOAL || undefined} /></span>
          <b className={s.badgeGoal}>{GOAL}</b>
        </div>
        <div className={s.say} aria-live="polite">
          <h3>{head}</h3>
          <p>{say}</p>
        </div>
        <p className={s.left}>{g.left} {g.left === 1 ? "move" : "moves"} left</p>
        {g.end === "won"
          ? <button type="button" className={s.btn} onClick={() => change(begin(last ? 0 : g.index + 1))}>{last ? "Play from the start" : "Next puzzle"}</button>
          : (
            <div className={s.tools}>
              <button type="button" className={s.undo} disabled={!g.before} onClick={() => change({ ...g.before, hint: null })}><i />Move back</button>
              <button type="button" className={s.again} disabled={!g.before} onClick={() => change(begin(g.index))}><i />Start again</button>
              <button type="button" className={s.hint} disabled={!!g.end} onClick={() => setG(help(g))}><i />Hint</button>
            </div>
          )}
      </div>
    </div>
  )
}
