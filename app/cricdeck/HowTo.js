"use client"

import { useState } from "react"
import { stepArt, steps } from "./facts"
import s from "./cricdeck.module.css"

/** The five steps, in English or in Hindi, worded as they are in the game. */
export default function HowTo() {
  const [lang, setLang] = useState("en")
  return (
    <>
      <div className={s.howHead}>
        <h2 id="how-title">{lang === "hi" ? "कैसे खेलें" : "How to play"}</h2>
        <div className={s.langs} role="group" aria-label="Language">
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
          <button type="button" aria-pressed={lang === "hi"} onClick={() => setLang("hi")} lang="hi">हिंदी</button>
        </div>
      </div>
      <ol className={s.steps} lang={lang}>
        {steps[lang].map(([head, text], i) => (
          <li key={stepArt[i][0]}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span className={s.stepArt}><img src={`/cricdeck/${stepArt[i][0]}.webp`} alt="" width={stepArt[i][1]} height={stepArt[i][2]} loading="lazy" /></span>
            <h3><b>{i + 1}</b>{head}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </>
  )
}
