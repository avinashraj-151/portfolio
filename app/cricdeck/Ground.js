"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { spot, startRing } from "@/lib/ring"
import { screens } from "./facts"
import s from "./cricdeck.module.css"

/** The six screens of the game standing round a cricket ground. It turns by itself. Drag it, click a screen, or use the arrow keys. */
export default function Ground() {
  const stage = useRef(null)
  const [front, setFront] = useState(0)

  useEffect(() => {
    const ring = startRing(stage.current, setFront)
    return () => ring.stop()
  }, [])

  return (
    <div className={s.oval} role="group" aria-roledescription="carousel" aria-label="Screens from CricDeck">
      <div className={s.stage} ref={stage} tabIndex={0} role="group" aria-label={`${screens[front][1]}. Screen ${front + 1} of ${screens.length}. Use the left and right arrow keys.`}>
        <div className={s.world}>
          <div className={s.field} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/cricdeck/ground.webp" alt="" width={1400} height={1400} loading="lazy" draggable={false} />
          </div>
        </div>
        <div className={s.world}>
          <ul>
            {screens.map(([n, , alt], i) => {
              const [x, z] = spot(i, 0, screens.length)
              return (
                <li key={n} data-spot data-front={front === i || undefined} aria-hidden={front !== i} style={{ "--x": x.toFixed(4), "--z": z.toFixed(4) }}>
                  <Image src={`/cricdeck/screen-${n}.webp`} alt={alt} width={560} height={989} sizes="300px" draggable={false} />
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <p className={s.caption} key={front}>{screens[front][1]}</p>
    </div>
  )
}
