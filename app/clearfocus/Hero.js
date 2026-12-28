"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import Get from "./Get"
import s from "./clearfocus.module.css"

const ads = ["visitor", "mattress", "goat", "spoon", "dust", "wheel", "sock", "wait", "dl"]

/** The page opens the way the web usually looks. Then the bar from the logo sweeps it clean, and the switch brings it back. */
export default function Hero() {
  const [on, setOn] = useState(false)
  const [state, setState] = useState("first")
  const layer = useRef(null)

  /* The first sweep is plain CSS, so it runs before this code loads. The switch turns on when the sweep really starts, also in a tab opened in the background. */
  useEffect(() => {
    const sweep = layer.current?.getAnimations?.()[0]
    let id = requestAnimationFrame(function follow() {
      if (sweep && (Number(sweep.currentTime) || 0) < 1500) id = requestAnimationFrame(follow)
      else setOn(true)
    })
    return () => cancelAnimationFrame(id)
  }, [])

  function flip() {
    setState(on ? "off" : "on")
    setOn(!on)
  }

  return (
    <section id="main" className={s.hero} data-state={state}>
      <picture className={s.scene}>
        <source media="(max-width: 860px), (max-aspect-ratio: 11/10)" srcSet="/clearfocus/hero-tall.webp" width={1080} height={740} />
        <img src="/clearfocus/hero.webp" alt="A long black bar with the ClearFocus logo has pushed a heap of joke ads to one side, leaving a clean orange floor" width={2300} height={1294} fetchPriority="high" />
      </picture>
      <div className={`${s.wipe} ${s.paper}`} ref={layer} aria-hidden="true" />
      <div className={`${s.wrap} ${s.heroIn}`}>
        <h1>See the page, not the ads.</h1>
        <p className={s.lead}>A free ad blocker for Chrome. It clears away ads, trackers and pop-ups, helps skip YouTube video ads, and hides sponsored posts.</p>
        <div className={s.acts}><Get /><a className={s.link} href="#install">How to install it</a></div>
        <div className={s.tray}>
          <Image src="/clearfocus/icon.png" alt="" width={40} height={40} loading="eager" />
          <p aria-live="polite"><strong>{on ? "Protected" : "Paused"}</strong>{on ? `${ads.length} ads hidden on this page` : `${ads.length} ads on this page`}</p>
          <button type="button" role="switch" aria-checked={on} aria-label="ClearFocus on this page" onClick={flip} />
        </div>
      </div>
      <div className={`${s.wipe} ${s.noise}`} aria-hidden="true">
        <div className={s.still}>{ads.map((a) => <i key={a} className={s[a]} />)}</div>
      </div>
      <div className={s.beam} aria-hidden="true" />
    </section>
  )
}
