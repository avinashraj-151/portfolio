"use client"

import Image from "next/image"
import { useState } from "react"
import { shots } from "../../snapfold/facts"

const jobs = [["photo", "Photo to 50 KB"], ["sign", "Sign a PDF"], ["office", "Word to PDF"], ["clear", "Hide details"]]

/** Real screens of SnapFold, one job at a time. */
export default function SnapDemo() {
  const [on, setOn] = useState(0)
  return (
    <div className="demo snap">
      <div className="bar"><span><Image src="/snapfold/app-icon.png" alt="" width={34} height={34} />SnapFold</span></div>
      <div className="opts" role="group" aria-label="Choose a job">{jobs.map(([id, name], i) => <button key={id} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{name}</button>)}</div>
      <div className="screen">{jobs.map(([id], i) => <Image key={id} src={shots[id].src} alt={shots[id].alt} width={1080} height={1548} sizes="(max-width: 860px) 80vw, 400px" hidden={i !== on} />)}</div>
    </div>
  )
}
