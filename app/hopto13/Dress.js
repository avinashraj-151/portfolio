"use client"

import Image from "next/image"
import { useState } from "react"
import { looks } from "./facts"
import s from "./hopto13.module.css"

/** Try the outfits on. */
export default function Dress() {
  const [now, setNow] = useState(9)
  const [id, name, color] = looks[now]
  return (
    <div className={s.dress}>
      <div className={s.mirror} style={{ "--behind": color }}>
        <Image key={id} src={`/hopto13/looks/${id}.webp`} alt={`Hoppy as: ${name}`} width={480} height={368} sizes="(max-width: 860px) 80vw, 480px" />
        <p aria-live="polite">{name}</p>
      </div>
      <div className={s.rail} role="group" aria-label="Outfits">
        {looks.map(([file, title, behind], i) => (
          <button key={file} type="button" aria-pressed={i === now} aria-label={title} onClick={() => setNow(i)} style={{ "--behind": behind }}>
            <Image src={`/hopto13/looks/${file}.webp`} alt="" width={480} height={368} sizes="120px" />
          </button>
        ))}
      </div>
    </div>
  )
}
