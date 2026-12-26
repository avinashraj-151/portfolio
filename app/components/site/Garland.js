"use client"

import { useEffect, useRef } from "react"
import { startGarland } from "@/lib/pond"

/** Paan leaves and makhana strung along the top of a page. Put it first inside a `.page` section. */
export default function Garland() {
  const canvas = useRef(null)
  useEffect(() => startGarland(canvas.current), [])
  return <canvas ref={canvas} className="garland" aria-hidden="true" />
}
