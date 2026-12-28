"use client"

import { siteUrl } from "@/lib/site"
import { zip, zipFile } from "./facts"
import s from "./clearfocus.module.css"

const url = `${siteUrl}/clearfocus`

/** The main button. On a phone, where the extension cannot run, it sends the page to a computer. */
export default function Get({ small = false }) {
  const look = `${s.btn} ${small ? s.small : ""}`
  function send(e) {
    if (!navigator.share) return
    e.preventDefault()
    navigator.share({ title: "ClearFocus", text: "ClearFocus, an ad blocker for Chrome", url }).catch(() => {})
  }
  return (
    <>
      <a className={`${look} ${s.onDesk}`} href={zip} download={zipFile}>{small ? "Download" : "Download for Chrome"}</a>
      <a className={`${look} ${s.onPhone}`} href={`mailto:?subject=ClearFocus%20for%20Chrome&body=${encodeURIComponent(url)}`} onClick={send}>{small ? "Send link" : "Send it to my computer"}</a>
    </>
  )
}
