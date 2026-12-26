"use client"

import { useEffect, useRef } from "react"
import { startSwarm } from "@/lib/swarm"
import s from "./crew.module.css"

/** The flying crew. Decoration only. */
export default function Swarm({ at }) {
  const box = useRef(null)
  useEffect(() => startSwarm(box.current), [])
  return (
    <div className={s.swarm} ref={box} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {at.map(([bug, x, y, size]) => <img key={bug} data-fly src={`/crew/${bug}.webp`} alt="" width={96} height={96} style={{ "--hx": x, "--hy": y, "--s": `${size}px` }} />)}
    </div>
  )
}
