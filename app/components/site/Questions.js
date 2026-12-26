/** Questions and answers at the foot of a page. The same text goes to search engines through faqNode in lib/site. */
export default function Questions({ list, className = "white", title = "Questions people ask" }) {
  if (!list?.length) return null
  return (
    <section className={`band ${className} queries`}>
      <div className="wrap">
        <h2>{title}</h2>
        <div>{list.map(([q, a], i) => <details key={q} open={i === 0}><summary><h3>{q}</h3></summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  )
}
