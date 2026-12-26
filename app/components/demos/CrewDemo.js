"use client"

import { useEffect, useRef, useState } from "react"

const agents = ["Planner", "Builder", "Reviewer"]
const jobs = [
  ["Fix the sign-in bug", ["Finds where the session is lost", "Changes the refresh code and adds a test", "Runs the tests and reads the change"]],
  ["Add a dark theme", ["Lists every screen and colour", "Adds a second palette and a switch", "Checks contrast on each screen"]],
  ["Write the release notes", ["Collects what changed since last time", "Writes it in plain words", "Checks each line against the code"]],
]

export default function CrewDemo() {
  const box = useRef(null)
  const [job, setJob] = useState(0)
  const [at, setAt] = useState(-1) /* -1 waiting, 0 to 2 working, 3 finished */

  useEffect(() => {
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setAt((a) => (a === -1 ? 0 : a)); io.disconnect() } }, { threshold: 0.4 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (at < 0 || at >= agents.length) return
    const id = setTimeout(() => setAt(at + 1), 1700)
    return () => clearTimeout(id)
  }, [at, job])

  const start = (i) => { setJob(i); setAt(-1); setTimeout(() => setAt(0), 60) }

  return (
    <div>
      <div className="demo crewd" ref={box}>
        <div className="bar"><span>Give the crew a job</span></div>
        <div className="in">
          <div className="jobs" role="group" aria-label="Jobs">
            {jobs.map(([name], i) => <button key={name} type="button" aria-pressed={job === i} onClick={() => start(i)}>{name}</button>)}
          </div>
          {agents.map((name, i) => {
            const state = at > i ? "done" : at === i ? "on" : ""
            return (
              <div key={name} className={`agent ${state}`}>
                <h3>{name}</h3><em>{state === "done" ? "Done" : state === "on" ? "Working" : "Waiting"}</em>
                <p>{jobs[job][1][i]}</p><i />
              </div>
            )
          })}
          <p className="say" aria-live="polite">{at >= agents.length ? "Ready for you to look over." : "The crew is on it."}</p>
        </div>
      </div>
      <p className="note">An illustration made for this page. No real agents are running.</p>
    </div>
  )
}
