"use client"

import { useState } from "react"

export default function CopyLink({ url }) {
  const [label, setLabel] = useState("Copy link")
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setLabel("Copied") } catch { setLabel("Copy it from the address bar") }
    setTimeout(() => setLabel("Copy link"), 1800)
  }
  return <button type="button" className="btn alt" onClick={copy}>{label}</button>
}
