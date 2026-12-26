/*
 * A few small flying characters that wander inside a box and come to look at the mouse.
 * startSwarm(box) moves every [data-fly] inside it. Each keeps near its own home (--hx, --hy, in %).
 */
export function startSwarm(box) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {}
  const flies = [...box.querySelectorAll("[data-fly]")].map((el, i) => {
    const st = getComputedStyle(el)
    return { el, hx: parseFloat(st.getPropertyValue("--hx")) / 100, hy: parseFloat(st.getPropertyValue("--hy")) / 100, x: 0, y: 0, vx: 0, vy: 0, side: 1, face: 1, p: i * 2.4, pull: 0.32 + (i % 4) * 0.13 }
  })
  let raf = 0, last = 0, w = 1, h = 1, seen = false, mouse = null
  const size = () => { w = box.clientWidth; h = box.clientHeight }
  const look = new ResizeObserver(size); look.observe(box); size()

  function tick(now) {
    const dt = Math.min(0.04, (now - last) / 1000), t = now / 1000; last = now
    flies.forEach((f, i) => {
      const bx = f.hx * w, by = f.hy * h
      let gx = Math.sin(t * 0.55 + f.p) * 46 + Math.sin(t * 1.3 + f.p * 2) * 14, gy = Math.cos(t * 0.72 + f.p) * 24 + Math.sin(t * 2.6 + f.p) * 7
      if (mouse) {
        /* they gather in a loose ring round the mouse, and never on top of it */
        const a = (i / flies.length) * Math.PI * 2 + t * 0.35, r = 86 + (i % 3) * 30
        gx += (mouse.x + Math.cos(a) * r - bx - gx) * f.pull; gy += (mouse.y + Math.sin(a) * r * 0.72 - by - gy) * f.pull
      }
      f.vx += ((gx - f.x) * 9 - f.vx * 4.4) * dt; f.vy += ((gy - f.y) * 9 - f.vy * 4.4) * dt
      f.x += f.vx * dt; f.y += f.vy * dt
      if (Math.abs(f.vx) > 14) f.face = f.vx > 0 ? -1 : 1 /* a turn, once begun, is always finished */
      f.side += (f.face - f.side) * Math.min(1, dt * 9)
      f.el.style.transform = `translate(${f.x.toFixed(1)}px,${f.y.toFixed(1)}px) rotate(${Math.max(-16, Math.min(16, f.vx * 0.07)).toFixed(1)}deg) scaleX(${f.side.toFixed(2)})`
    })
    raf = seen ? requestAnimationFrame(tick) : 0
  }
  const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(tick) } })
  eye.observe(box)
  const move = (e) => { if (e.pointerType === "mouse") { const b = box.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top } } }
  const leave = () => { mouse = null }
  const home = box.parentElement
  home.addEventListener("pointermove", move); home.addEventListener("pointerleave", leave)
  return () => { cancelAnimationFrame(raf); raf = 0; seen = false; eye.disconnect(); look.disconnect(); home.removeEventListener("pointermove", move); home.removeEventListener("pointerleave", leave) }
}
