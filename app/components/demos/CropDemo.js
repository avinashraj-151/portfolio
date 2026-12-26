"use client"

import { useEffect, useRef, useState } from "react"
import { flatten, PHOTO, SHEET, takePhoto } from "@/lib/scan"

const loose = [[120, 34], [520, 40], [566, 474], [44, 466]]
const names = ["Top left corner", "Top right corner", "Bottom right corner", "Bottom left corner"]
const limit = (n, max) => Math.max(6, Math.min(max - 6, n))
const near = (p, i) => Math.hypot(p[0] - SHEET[i][0], p[1] - SHEET[i][1]) < 20

export default function CropDemo() {
  const photo = useRef(null)
  const page = useRef(null)
  const desk = useRef(null)
  const [corners, setCorners] = useState(loose)
  const [held, setHeld] = useState(-1)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let live = true
    document.fonts.ready.then(() => live && takePhoto(photo.current, getComputedStyle(photo.current).fontFamily))
    return () => { live = false }
  }, [])

  /* a corner dropped close to the sheet's corner snaps onto it */
  const move = (i, p) => setCorners((old) => old.map((q, k) => (k === i ? (near(p, i) ? SHEET[i] : p) : q)))
  const drag = (i) => (e) => {
    if (held !== i) return
    const b = desk.current.getBoundingClientRect()
    move(i, [limit(((e.clientX - b.left) / b.width) * PHOTO.w, PHOTO.w), limit(((e.clientY - b.top) / b.height) * PHOTO.h, PHOTO.h)])
  }
  const nudge = (i) => (e) => {
    const step = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key]
    if (!step) return
    e.preventDefault()
    const [x, y] = corners[i]
    setCorners((old) => old.map((q, k) => (k === i ? [limit(x + step[0], PHOTO.w), limit(y + step[1], PHOTO.h)] : q)))
  }
  const convert = () => { flatten(photo.current, page.current, corners); setDone(true) }
  const again = () => { setCorners(loose); setDone(false) }
  const fits = corners.filter(near).length

  return (
    <div>
      <div className="demo crop">
        <div className="bar"><span>Straighten this page</span><span>{done ? "Class notes.pdf" : `${fits} of 4 set`}</span></div>
        <div className="desk" ref={desk} data-done={done}>
          <canvas ref={photo} role="img" aria-label="A photo of a page of notes lying at an angle on a desk" />
          {!done && (
            <>
              <svg viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} aria-hidden="true"><polygon points={corners.map((p) => p.join(",")).join(" ")} /></svg>
              {corners.map((p, i) => (
                <button
                  key={names[i]} type="button" aria-label={`${names[i]}. Drag, or use the arrow keys.`} className={near(p, i) ? "set" : undefined}
                  style={{ left: `${(p[0] / PHOTO.w) * 100}%`, top: `${(p[1] / PHOTO.h) * 100}%` }}
                  onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setHeld(i) }}
                  onPointerMove={drag(i)} onPointerUp={() => setHeld(-1)} onPointerCancel={() => setHeld(-1)} onKeyDown={nudge(i)}
                />
              ))}
            </>
          )}
          <canvas ref={page} className="sheet" hidden={!done} role="img" aria-label="The same page, flat and straight" />
        </div>
        <div className="foot">
          <p className="say" aria-live="polite">{done ? (fits === 4 ? "Flat, straight and ready to share." : "Almost. Set all four corners for a cleaner page.") : "Drag each dot to a corner of the page."}</p>
          <button type="button" className="go" onClick={done ? again : convert}>{done ? "Scan again" : "Convert to PDF"}</button>
        </div>
      </div>
      <p className="note">A small version made for this page. The real app does this with your camera, offline.</p>
    </div>
  )
}
