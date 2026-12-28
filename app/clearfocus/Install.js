"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { steps } from "./facts"
import s from "./clearfocus.module.css"

/** Six steps and a picture of each. It plays by itself until someone picks a step. */
export default function Install() {
  const [at, setAt] = useState(0)
  const [play, setPlay] = useState(false)
  const [copied, setCopied] = useState(false)
  const box = useRef(null)

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(([e]) => { setPlay(e.isIntersecting && !box.current?.dataset.held) }, { threshold: 0.35 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!play) return
    const id = setTimeout(() => setAt((at + 1) % steps.length), 4200)
    return () => clearTimeout(id)
  }, [play, at])

  const pick = (i) => { box.current.dataset.held = "1"; setPlay(false); setAt(i) }
  async function copy() {
    pick(1)
    try { await navigator.clipboard.writeText("chrome://extensions/"); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {}
  }

  return (
    <div className={s.inst} ref={box}>
      <div className={s.shots}>
        {steps.map(([n], i) => <Image key={n} src={`/clearfocus/step-${i + 1}.webp`} alt={i === at ? `Step ${i + 1}: ${n}` : ""} width={1300} height={936} sizes="(max-width: 900px) 94vw, 640px" data-on={i === at || undefined} />)}
      </div>
      <ol className={s.steps}>
        {steps.map(([n, t], i) => (
          <li key={n} data-on={i === at || undefined}>
            <button type="button" aria-current={i === at ? "step" : undefined} onClick={() => pick(i)}>{n}</button>
            <p>{t}{i === 1 && <> <button type="button" className={s.copy} onClick={copy}>{copied ? "Copied" : "Copy the address"}</button></>}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
