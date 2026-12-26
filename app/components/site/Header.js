"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { email } from "@/lib/site"

const items = [
  ["Work", "/#work"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Blog", "/blog"],
]

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const bar = useRef(null)

  useEffect(() => {
    const away = (e) => { if (!bar.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === "Escape") setOpen(false) }
    document.addEventListener("pointerdown", away)
    document.addEventListener("keydown", esc)
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc) }
  }, [])

  const current = (href) => (href === "/#work" ? pathname.startsWith("/work") : pathname.startsWith(href))
  const close = () => setOpen(false)

  return (
    <header className="top" ref={bar}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap">
        <Link className="name" href="/" onClick={close}>Avinash Raj</Link>
        <button className="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
        <nav id="nav" aria-label="Main" className={open ? "open" : undefined}>
          {items.map(([label, href]) => (
            <Link key={href} href={href} aria-current={current(href) ? "page" : undefined} onClick={close}>{label}</Link>
          ))}
          <a className="mail" href={`mailto:${email}`}>Email me</a>
        </nav>
      </div>
    </header>
  )
}
