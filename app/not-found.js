import Link from "next/link"

export const metadata = {
  title: "Page not found",
  description: "The page you were looking for has moved or was removed.",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <div className="mx">
      <section className="page lotus">
        <div className="wrap split even">
          <div className="copy">
            <h1>This page swam off</h1>
            <p className="lead">The address may have changed. Everything is linked from the home page.</p>
            <div className="acts"><Link className="btn" href="/">Go to the home page</Link><Link className="btn alt" href="/blog">Read the blog</Link></div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="sun" src="/art/sun.svg" alt="" width={400} height={400} loading="lazy" />
        </div>
      </section>
    </div>
  )
}
