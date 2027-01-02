import Image from "next/image"
import { SIDE } from "@/lib/hop"
import s from "./hopto13.module.css"

/* The places on the picture of the board, in percent: the same numbers as in the game's board.gd. */
export const at = (square) => ({ left: `${15.51 + (square % SIDE) * 17.13}%`, top: `${15.16 + Math.floor(square / SIDE) * 16.742}%` })
const ink = (n) => (n % 2 ? s.odd : s.even)

export function Tile({ square, n, star, gone }) {
  return (
    <span className={`${s.tile} ${star ? s.starTile : ""}`} style={at(square)} data-gone={gone || undefined} aria-hidden="true">
      {star ? <i /> : <b className={ink(n)}>{n}</b>}
    </span>
  )
}

/** Hoppy on his tile, with his total under him. */
export function Hoppy({ square, total, way, turn = 0 }) {
  return (
    <span className={s.hoppy} style={at(square)} aria-hidden="true">
      <b className={ink(total)}>{total}</b>
      <span key={turn} data-way={way}><Image src="/hopto13/hoppy-small.webp" alt="" width={240} height={234} sizes="90px" /></span>
    </span>
  )
}

/** A small board that only shows something. */
export function Show({ hoppy, total, nums = {}, star, to = [], text }) {
  return (
    <div className={`${s.board} ${s.mini}`} role="img" aria-label={text}>
      {star !== undefined && <Tile square={star} star />}
      {Object.entries(nums).map(([q, n]) => <Tile key={q} square={+q} n={n} />)}
      {to.map((q) => <span key={q} className={nums[q] !== undefined || q === star ? s.ring : s.dot} style={at(q)} />)}
      <Hoppy square={hoppy} total={total} />
    </div>
  )
}
