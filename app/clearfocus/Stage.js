"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import s from "./clearfocus.module.css"

/** The same page twice, with the bar from the logo between them. It moves by itself, and follows the mouse or a finger. */
export default function Stage({ scenes, at = 0, sizes }) {
  const box = useRef(null)
  const range = useRef(null)

  useEffect(() => {
    const el = box.current
    const set = (p) => { el.style.setProperty("--p", p.toFixed(4)); if (range.current && document.activeElement !== range.current) range.current.value = Math.round(p * 100) }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { set(0.5); return }
    let p = 0.08, aim = null, clock = 0, last = 0, raf = 0, back = 0
    const step = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      if (aim === null) { clock += dt; p += (0.5 - 0.44 * Math.cos(clock * 0.75) - p) * Math.min(1, dt * 3) }
      else p += (aim - p) * Math.min(1, dt * 11)
      set(p)
      raf = requestAnimationFrame(step)
    }
    const at = (e) => { const r = el.getBoundingClientRect(); return Math.min(1.02, Math.max(-0.02, (e.clientX - r.left) / r.width + ((e.clientY - r.top) / r.height - 0.5) * 0.5 * (r.height / r.width))) }
    const free = () => { clearTimeout(back); back = setTimeout(() => { aim = null; clock = Math.acos(Math.max(-1, Math.min(1, (0.5 - p) / 0.44))) / 0.75 }, 900) }
    const move = (e) => { clearTimeout(back); aim = at(e) }
    const key = (e) => { clearTimeout(back); aim = e.target.value / 100 }
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); last = 0; if (e.isIntersecting) raf = requestAnimationFrame(step) })
    const input = range.current
    io.observe(el)
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerdown", move)
    el.addEventListener("pointerleave", free)
    el.addEventListener("pointercancel", free)
    input.addEventListener("input", key)
    input.addEventListener("blur", free)
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(back); el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", move); el.removeEventListener("pointerleave", free); el.removeEventListener("pointercancel", free); input.removeEventListener("input", key); input.removeEventListener("blur", free) }
  }, [])

  /* Every page stays loaded, so changing between them never shows an empty box. */
  const pictures = (kind) => scenes.map(([scene, alt], i) => <Image key={scene} src={`/clearfocus/${scene}-${kind}.webp`} alt={kind === "clean" && i === at ? alt : ""} width={1800} height={1025} sizes={sizes} data-on={i === at || undefined} data-scene={scene} />)
  return (
    <div className={s.stage} ref={box}>
      {pictures("clean")}
      <div className={s.cut} aria-hidden="true"><div>{pictures("dirty")}</div></div>
      <div className={s.edge} aria-hidden="true" />
      <input ref={range} type="range" min="0" max="100" defaultValue="8" aria-label="How much of the page ClearFocus has cleaned" />
    </div>
  )
}
