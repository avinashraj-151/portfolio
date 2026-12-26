"use client"

import { useState } from "react"

const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN")

function Slider({ label, shown, value, min, max, step, onChange }) {
  return (
    <label>
      <span>{label}</span>
      <output>{shown}</output>
      <input type="range" aria-label={label} aria-valuetext={shown} min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} style={{ "--p": `${((value - min) / (max - min)) * 100}%` }} />
    </label>
  )
}

export default function LoanDemo() {
  const [amount, setAmount] = useState(2500000)
  const [rate, setRate] = useState(8.5)
  const [years, setYears] = useState(20)
  const r = rate / 1200, n = years * 12
  const emi = (amount * r * (1 + r) ** n) / ((1 + r) ** n - 1)

  /* share of each year's payments that is interest */
  const shares = []
  for (let y = 0, balance = amount; y < years; y++) {
    let interest = 0
    for (let m = 0; m < 12; m++) { const i = balance * r; interest += i; balance -= emi - i }
    shares.push((interest / (emi * 12)) * 100)
  }

  return (
    <div>
      <div className="demo loan">
        <div className="bar"><span>Loan calculator</span></div>
        <div className="in">
          <Slider label="Amount" shown={inr(amount)} min={50000} max={10000000} step={50000} value={amount} onChange={setAmount} />
          <Slider label="Interest per year" shown={`${rate.toFixed(1)}%`} min={6} max={20} step={0.1} value={rate} onChange={setRate} />
          <Slider label="Paid back over" shown={`${years} ${years === 1 ? "year" : "years"}`} min={1} max={30} step={1} value={years} onChange={setYears} />
          <dl className="sum">
            <div><dt>Each month</dt><dd className="emi">{inr(emi)}</dd></div>
            <div><dt>Total interest</dt><dd>{inr(emi * n - amount)}</dd></div>
            <div><dt>Total paid</dt><dd>{inr(emi * n)}</dd></div>
          </dl>
          <div>
            <div className="bars" aria-hidden="true">{shares.map((s, i) => <i key={i} style={{ "--i": `${s.toFixed(1)}%` }} />)}</div>
            <p className="note">Each bar is one year of payments. The pink part is interest.</p>
          </div>
        </div>
      </div>
      <p className="note">A small version made for this page. It runs in your browser.</p>
    </div>
  )
}
