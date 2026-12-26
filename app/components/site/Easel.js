"use client"

import { useEffect, useRef } from "react"
import { startEasel } from "@/lib/easel"

/** A fish that starts as a sketch and ends as a finished painting. Move across it to paint. */
export default function Easel() {
  const canvas = useRef(null)
  useEffect(() => startEasel(canvas.current), [])
  return <canvas ref={canvas} className="easel" width={640} height={560} role="img" aria-label="A Mithila painting of a fish. The tail is still a pencil sketch, the rest is painted, and the head is swimming off the paper." />
}
