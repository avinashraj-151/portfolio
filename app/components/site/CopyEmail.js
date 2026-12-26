"use client"

import { useState } from "react"
import { email } from "@/lib/site"

export default function CopyEmail() {
  const [label, setLabel] = useState("Copy address")
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setLabel("Copied") } catch { setLabel("Select the address to copy it") }
    setTimeout(() => setLabel("Copy address"), 1800)
  }
  return <button type="button" className="btn alt" onClick={copy}>{label}</button>
}
