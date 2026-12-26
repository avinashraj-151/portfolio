/*
 * Turns a ring of items like a carousel seen from the side. startRing(stage, onFront) moves every
 * [data-spot] inside the stage and calls onFront(index) when another item reaches the front.
 * Each item gets --x and --z (its place on the circle, -1 to 1); CSS does the rest.
 */

const HOLD = 2600 // how long a screen stays in front
const AFTER = 5000 // the same, after someone has turned it

export const spot = (i, turn, n) => {
  const a = ((i - turn) / n) * Math.PI * 2
  return [Math.sin(a), Math.cos(a)]
}

export function startRing(stage, onFront) {
  const items = [...stage.querySelectorAll("[data-spot]")], n = items.length
  const still = matchMedia("(prefers-reduced-motion: reduce)")
  let turn = 0, speed = 0, goal = 0, front = 0, raf = 0, last = 0, timer = 0
  let seen = false, resting = false, met = false, touched = false, drag = null
  const lean = { x: 0, y: 0, tx: 0, ty: 0 }

  const wrap = (k) => ((k % n) + n) % n
  function draw() {
    stage.style.setProperty("--turn", turn.toFixed(4))
    items.forEach((el, i) => {
      const [x, z] = spot(i, turn, n)
      el.style.setProperty("--x", x.toFixed(4)); el.style.setProperty("--z", z.toFixed(4))
    })
    const now = wrap(Math.round(turn))
    if (now !== front) { front = now; onFront(now) }
  }
  function tick(time) {
    const dt = Math.min(0.05, (time - last) / 1000); last = time
    /* a held ring follows the hand; a free one swings to its place and settles, like something heavy */
    if (drag) { turn += (goal - turn) * (1 - Math.exp(-dt * 22)); speed = 0 }
    else for (let k = 0; k < 4; k++) { speed += ((goal - turn) * 26 - speed * 7.6) * (dt / 4); turn += speed * (dt / 4) }
    lean.x += (lean.tx - lean.x) * (1 - Math.exp(-dt * 5)); lean.y += (lean.ty - lean.y) * (1 - Math.exp(-dt * 5))
    stage.style.setProperty("--mx", lean.x.toFixed(3)); stage.style.setProperty("--my", lean.y.toFixed(3))
    const there = Math.abs(goal - turn) < 0.0008 && Math.abs(speed) < 0.004
    if (there && !drag) { turn = goal; speed = 0 }
    if (there && !drag && Math.abs(lean.tx - lean.x) + Math.abs(lean.ty - lean.y) < 0.004) { raf = 0; draw(); return }
    draw(); raf = requestAnimationFrame(tick)
  }
  function move() {
    if (still.matches && !drag) { turn = goal; draw(); return }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) }
  }
  /* the next one comes by itself, unless someone is looking closely */
  function wait() {
    clearTimeout(timer)
    if (still.matches || !seen || resting || drag) return
    timer = setTimeout(() => { touched = false; goal = Math.round(goal) + 1; move(); wait() }, (touched ? AFTER : HOLD) + 1300)
  }
  /** Brings item i to the front by the shorter way round. */
  function show(i) {
    const from = Math.round(goal); let d = wrap(i - from)
    if (d > n / 2) d -= n
    goal = from + d; touched = true; move(); wait()
  }
  const step = (d) => { goal = Math.round(goal) + d; touched = true; move(); wait() }

  const reach = () => Math.max(90, items[0].offsetWidth * 0.9)
  const down = (e) => { if (e.button) return; drag = { id: e.pointerId, x: e.clientX, from: turn, moved: 0, v: 0, t: e.timeStamp, lx: e.clientX }; clearTimeout(timer) }
  const slide = (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const dx = e.clientX - drag.x
    if (!drag.moved && Math.abs(dx) < 6) return
    if (!drag.moved) { drag.moved = 1; stage.setPointerCapture(e.pointerId); stage.dataset.held = "" }
    const dt = Math.max(1, e.timeStamp - drag.t); drag.v = 0.7 * ((e.clientX - drag.lx) / dt) + 0.3 * drag.v; drag.t = e.timeStamp; drag.lx = e.clientX
    goal = drag.from - dx / reach(); move()
  }
  const up = (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const d = drag; drag = null; delete stage.dataset.held
    if (d.moved) { goal = Math.round(goal - Math.max(-1.4, Math.min(1.4, (d.v * 190) / reach()))); touched = true; move(); wait(); return }
    if (e.type === "pointerup") { const hit = e.target.closest?.("[data-spot]"); if (hit) show(items.indexOf(hit)); else wait() } else wait()
  }
  /* the ground tips a little towards the mouse; a mouse resting on the front screen, or the keyboard, holds it still */
  const hover = (e) => {
    if (e.pointerType !== "mouse" || still.matches) return
    const b = stage.getBoundingClientRect(); lean.tx = ((e.clientX - b.left) / b.width) * 2 - 1; lean.ty = ((e.clientY - b.top) / b.height) * 2 - 1
    const on = !!e.target.closest?.("[data-front]"); if (on !== resting) { resting = on; wait() }
    move()
  }
  const out = () => { lean.tx = lean.ty = 0; resting = false; move(); wait() }
  const keys = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); step(d) } }
  const focus = () => { if (stage.matches(":focus-visible")) { resting = true; wait() } }
  stage.addEventListener("pointerdown", down); stage.addEventListener("pointermove", slide); stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up)
  stage.addEventListener("pointermove", hover); stage.addEventListener("pointerleave", out); stage.addEventListener("keydown", keys); stage.addEventListener("focus", focus); stage.addEventListener("blur", out)

  /* the first time it comes into view the ground swings round into place */
  const eye = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting
    if (seen && !met) { met = true; if (!still.matches) { turn = -2.4; goal = 0; move() } }
    if (seen) wait(); else clearTimeout(timer)
  }, { threshold: 0.3 })
  eye.observe(stage)

  return {
    stop() {
      cancelAnimationFrame(raf); clearTimeout(timer); eye.disconnect()
      stage.removeEventListener("pointerdown", down); stage.removeEventListener("pointermove", slide); stage.removeEventListener("pointerup", up); stage.removeEventListener("pointercancel", up)
      stage.removeEventListener("pointermove", hover); stage.removeEventListener("pointerleave", out); stage.removeEventListener("keydown", keys); stage.removeEventListener("focus", focus); stage.removeEventListener("blur", out)
    },
  }
}
