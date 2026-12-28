"use client"

import { useState } from "react"
import Stage from "./Stage"
import s from "./clearfocus.module.css"

const scenes = [
  ["article", "Reading", "The story stays where it was. The banners, the side ads and the pop-up do not.", "A news story about a ferry, with only its headline, picture and text"],
  ["video", "Watching", "The ad break is muted, covered and skipped as soon as the player allows it.", "A video page playing a film about a slow mountain train"],
  ["feed", "Scrolling", "Posts from people stay. Posts marked as sponsored are hidden.", "A social feed with posts from friends about a mango tree and a tea stall"],
]

const pages = scenes.map(([id, , , alt]) => [id, alt])

/** One page, both ways. */
export default function Compare() {
  const [at, setAt] = useState(0)
  return (
    <>
      <div className={s.cHead}>
        <h2>Same page, both ways</h2>
        <div className={s.tabs} role="group" aria-label="Choose a page">{scenes.map(([k, n], i) => <button key={k} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{n}</button>)}</div>
      </div>
      <Stage scenes={pages} at={at} sizes="(max-width: 1320px) 94vw, 1240px" />
      <p className={s.cNote} aria-live="polite">{scenes[at][2]}</p>
    </>
  )
}
