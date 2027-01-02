"use client"

import { usePathname } from "next/navigation"
import TopProgressBar from "./TopProgressBar"
import { ToastProvider } from "./ToastProvider"
import Header from "./site/Header"
import Footer from "./site/Footer"

export default function SiteShell({ children }) {
  const pathname = usePathname()
  const isWritePage = pathname?.startsWith("/blog/write")

  /* SnapFold, CricDeck, Hop to 13, Crew and ClearFocus have sites of their own here, with their own header, footer and look. */
  if (/^\/(snapfold|cricdeck|hopto13|crew|clearfocus)(\/|$)/.test(pathname || "")) return <><TopProgressBar /><main>{children}</main></>

  /* The editor brings its own header and scrolls inside a full-height frame. */
  if (isWritePage) {
    return (
      <ToastProvider>
        <div className="site-shell relative flex h-dvh flex-col overflow-hidden bg-white">
          <TopProgressBar />
          <main className="site-main relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden overscroll-contain bg-transparent">
            {children}
          </main>
        </div>
      </ToastProvider>
    )
  }

  return (
    <ToastProvider>
      <div className="site">
        <TopProgressBar />
        <div className="mx contents"><Header /></div>
        <main id="main">{children}</main>
        <div className="mx"><Footer /></div>
      </div>
    </ToastProvider>
  )
}
