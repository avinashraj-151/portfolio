import { services } from "@/app/data/services"

/** The services as one painted wall, a picture for each. `brief` leaves out the list of tools. */
export default function Wall({ brief = false }) {
  return (
    <ul className={`wall ${brief ? "brief" : ""}`}>
      {services.map((s) => (
        <li key={s.name} className={`${s.color} ${s.color === "neel" || s.color === "leaf" ? "on-dark" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/art/${s.art}.svg`} alt="" width={480} height={340} loading="lazy" />
          <h3>{s.name}</h3>
          <p>{s.line}</p>
          {!brief && <p className="with">{s.tools}</p>}
        </li>
      ))}
    </ul>
  )
}
