import Image from "next/image"

/** Avinash's photo in the middle of a painted sun. */
export default function Portrait({ priority = false }) {
  return (
    <div className="halo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/sun-rays.svg" alt="" width={400} height={400} />
      <div><Image src="/myimage.png" alt="Avinash Raj" width={1062} height={877} sizes="(max-width: 760px) 60vw, 330px" priority={priority} /></div>
    </div>
  )
}
