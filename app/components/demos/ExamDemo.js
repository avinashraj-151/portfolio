"use client"

import { useEffect, useState } from "react"

const questions = [
  { topic: "Algorithms", text: "T(n) = 2T(n/2) + n, with T(1) = 1. Which bound is tight?", options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"], right: 1, why: "Each of the log n levels of the recursion does n work." },
  { topic: "Operating systems", text: "Which page replacement policy can show Belady’s anomaly?", options: ["LRU", "Optimal", "FIFO", "None of these"], right: 2, why: "LRU and Optimal are stack algorithms, so more frames never hurt them. FIFO is not." },
  { topic: "Computer networks", text: "How many usable host addresses does a /26 IPv4 subnet have?", options: ["30", "62", "64", "126"], right: 1, why: "Six host bits give 64 addresses, less the network and broadcast addresses." },
  { topic: "Databases", text: "Every non-trivial functional dependency has a superkey on its left side. The relation is in", options: ["1NF only", "2NF only", "3NF only", "BCNF"], right: 3, why: "That condition is the definition of Boyce-Codd normal form." },
  { topic: "Theory of computation", text: "A minimal DFA accepts binary strings that end in 01. How many states does it have?", options: ["2", "3", "4", "5"], right: 1, why: "One state each for: nothing useful yet, just read 0, just read 01." },
]
const LIMIT = 300
const fresh = { at: 0, answers: {}, marked: {}, seen: { 0: true }, left: LIMIT, started: false, done: false }
const states = { marked: "marked for review", answered: "answered", seen: "not answered", new: "not visited" }

export default function ExamDemo() {
  const [t, setT] = useState(fresh)
  const { at, answers, marked, seen, left, started, done } = t
  const running = started && !done
  const set = (change) => setT((old) => ({ ...old, started: true, ...change }))
  const go = (i) => set({ at: i, seen: { ...seen, [i]: true } })

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setT((old) => (old.left <= 1 ? { ...old, left: 0, done: true } : { ...old, left: old.left - 1 })), 1000)
    return () => clearInterval(id)
  }, [running])

  const stateOf = (i) => (marked[i] ? "marked" : answers[i] != null ? "answered" : seen[i] ? "seen" : "new")
  const q = questions[at]
  const score = questions.reduce((sum, x, i) => sum + (answers[i] == null ? 0 : answers[i] === x.right ? 1 : -1 / 3), 0)
  const weak = questions.find((x, i) => answers[i] !== x.right)

  return (
    <div>
      <div className="demo exam">
        <div className="bar"><span>Mini mock test</span><span className="clock">{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")} left</span></div>
        {done ? (
          <div className="in whole">
            <div className="q">
              <p className="ask" aria-live="polite">{score.toFixed(2).replace(/\.00$/, "").replace("-", "−")} out of 5 marks. {weak ? `Revise ${weak.topic.toLowerCase()} first.` : "Nothing to revise here."}</p>
              <ul className="rep">
                {questions.map((x, i) => {
                  const ok = answers[i] === x.right, skipped = answers[i] == null
                  return <li key={x.topic} className={ok ? "ok" : skipped ? "skip-q" : "no"}><b>{x.topic}</b><span>{ok ? "Correct" : skipped ? "Skipped" : "Wrong"}. {ok ? "" : `Answer: ${x.options[x.right]}. `}{x.why}</span></li>
                })}
              </ul>
              <div className="row"><button type="button" className="go" onClick={() => setT(fresh)}>Take it again</button></div>
            </div>
          </div>
        ) : (
          <div className="in">
            <div className="q">
              <p className="topic">{q.topic}, question {at + 1} of {questions.length}</p>
              <p className="ask">{q.text}</p>
              <div className="opts" role="group" aria-label="Answers">
                {q.options.map((o, i) => <button key={o} type="button" aria-pressed={answers[at] === i} onClick={() => set({ answers: { ...answers, [at]: i } })}>{o}</button>)}
              </div>
              <div className="row">
                <button type="button" className="go" onClick={() => (at === questions.length - 1 ? set({ done: true }) : go(at + 1))}>{at === questions.length - 1 ? "Submit test" : "Save and next"}</button>
                <button type="button" onClick={() => set({ marked: { ...marked, [at]: !marked[at] } })}>{marked[at] ? "Remove mark" : "Mark for review"}</button>
              </div>
            </div>
            <div className="pal" role="group" aria-label="Question palette">
              {questions.map((x, i) => <button key={x.topic} type="button" className={stateOf(i)} aria-current={i === at} aria-label={`Question ${i + 1}, ${states[stateOf(i)]}`} onClick={() => go(i)}>{i + 1}</button>)}
            </div>
          </div>
        )}
      </div>
      <p className="note">A small version made for this page. Correct answers score 1, wrong ones lose a third.</p>
    </div>
  )
}
