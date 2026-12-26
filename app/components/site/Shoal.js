import Link from "next/link"
import { lead, project } from "@/app/data/work"

/** Every main project as a strip of its own water, with its own fish swimming in. */
export default function Shoal() {
  return (
    <ul className="shoal">
      {lead.map(project).map((w) => (
        <li key={w.id} className={`${w.color} ${w.color === "neel" || w.color === "leaf" ? "on-dark" : ""}`}>
          <div className="wrap">
            <h3><Link href={w.href}>{w.name}</Link></h3>
            <p>{w.line}</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/art/fish-${w.id}.svg`} alt="" width={460} height={240} loading="lazy" />
        </li>
      ))}
    </ul>
  )
}
