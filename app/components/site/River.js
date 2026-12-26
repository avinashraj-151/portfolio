"use client"

import { useEffect, useRef } from "react"
import { startRiver } from "@/lib/river"

/** A strip of water with fish in it. One id draws a single large fish. pond="water" adds makhana leaves and feeding, pond="full" a garland too. */
export default function River({ as: Tag = "div", fish, water, pond, children, ...rest }) {
  const box = useRef(null)
  const ids = fish.join(" ")
  useEffect(() => startRiver(box.current), [ids])
  return (
    <Tag ref={box} data-river={ids} data-water={water} data-pond={pond} {...rest}>
      <canvas aria-hidden="true" />
      {children}
    </Tag>
  )
}
