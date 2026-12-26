"use client"

import { useEffect, useRef, useState } from "react"
import { PAPER, photograph, SHOT } from "@/lib/notes"
import { flatten } from "@/lib/scan"
import s from "./snapfold.module.css"

const loose = [[62, 30], [500, 24], [518, 606], [28, 612]]
const names = ["Top left corner", "Top right corner", "Bottom right corner", "Bottom left corner"]
const limit = (n, max) => Math.max(8, Math.min(max - 8, n))
const near = (p, i) => Math.hypot(p[0] - PAPER[i][0], p[1] - PAPER[i][1]) < 24
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

/** The app's crop screen, working. Drag the corners onto the paper, then Apply. */
export default function Scanner() {
  const photo = useRef(null), page = useRef(null), desk = useRef(null)
  const [corners, setCorners] = useState(loose)
  const [held, setHeld] = useState(-1)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let live = true
    const hand = getComputedStyle(photo.current).getPropertyValue("--sf-hand").split(",")[0] || "cursive"
    document.fonts.load(`20px ${hand}`).catch(() => {}).then(() => live && photo.current && photograph(photo.current, hand))
    return () => { live = false }
  }, [])

  /* a corner dropped close to the paper's corner snaps onto it */
  const place = (i, p) => setCorners((old) => old.map((q, k) => (k === i ? (near(p, i) ? PAPER[i] : p) : q)))
  const drag = (i) => (e) => {
    if (held !== i) return
    const b = desk.current.getBoundingClientRect()
    place(i, [limit(((e.clientX - b.left) / b.width) * SHOT.w, SHOT.w), limit(((e.clientY - b.top) / b.height) * SHOT.h, SHOT.h)])
  }
  const nudge = (i) => (e) => {
    const step = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]
    if (!step) return
    e.preventDefault()
    setCorners((old) => old.map((q, k) => (k === i ? [limit(q[0] + step[0], SHOT.w), limit(q[1] + step[1], SHOT.h)] : q)))
  }
  const fits = corners.filter(near).length
  const apply = () => { flatten(photo.current, page.current, corners); setDone(true) }
  const again = () => { setCorners(loose); setDone(false) }

  return (
    <div className={s.scanner}>
      <div className={s.phone} role="group" aria-label="Try SnapFold's crop screen">
        <div className={s.phoneTop}>
          <strong>{done ? "Physics notes.pdf" : "Straighten this page"}</strong>
          <span aria-live="polite">{done ? (fits === 4 ? "Flat, straight and ready to share" : "Set all four corners for a cleaner page") : fits === 4 ? "All four corners set. Tap Apply" : "Drag the four corners onto the paper"}</span>
        </div>
        <div className={s.desk} ref={desk} data-done={done || undefined}>
          <canvas ref={photo} width={SHOT.w} height={SHOT.h} role="img" aria-label="A photo of handwritten physics notes, lying at an angle on a wooden desk" />
          {!done && (
            <>
              <svg viewBox={`0 0 ${SHOT.w} ${SHOT.h}`} aria-hidden="true">
                <path className={s.shade} fillRule="evenodd" d={`M0 0H${SHOT.w}V${SHOT.h}H0ZM${corners.map((p) => p.join(" ")).join("L")}Z`} />
                <polygon points={corners.map((p) => p.join(",")).join(" ")} />
                {corners.map((p, i) => { const a = mid(p, corners[(i + 1) % 4]), b = mid(corners[(i + 3) % 4], corners[(i + 2) % 4]); return i < 2 && <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} /> })}
              </svg>
              {corners.map((p, i) => (
                <button
                  key={names[i]} type="button" aria-label={`${names[i]}. Drag, or use the arrow keys.`} data-set={near(p, i) || undefined}
                  style={{ left: `${(p[0] / SHOT.w) * 100}%`, top: `${(p[1] / SHOT.h) * 100}%` }}
                  onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setHeld(i) }}
                  onPointerMove={drag(i)} onPointerUp={() => setHeld(-1)} onPointerCancel={() => setHeld(-1)} onKeyDown={nudge(i)}
                />
              ))}
            </>
          )}
          <canvas ref={page} className={s.flat} hidden={!done} role="img" aria-label="The same page of notes, now flat and straight" />
        </div>
        <div className={s.phoneBar}>
          {done
            ? <button type="button" className={s.apply} onClick={again}>Scan it again</button>
            : <><button type="button" className={s.auto} onClick={() => setCorners(PAPER)}>Set corners for me</button><button type="button" className={s.apply} onClick={apply}>Apply</button></>}
        </div>
      </div>
    </div>
  )
}
