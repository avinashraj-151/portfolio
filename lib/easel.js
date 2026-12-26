import { drawFish } from './river';

/*
 * The picture on the Services page: a fish that is a pencil sketch at one end and finished at the other.
 * The brush follows the pointer, so moving across the picture paints more of it or less.
 * Drawn on a 640 x 560 sheet and scaled to fit. Returns a function that stops it.
 */
const W = 640, H = 560, INK = '#221A6B', PENCIL = '#7A72C6';
const ALTA = '#E4285B', LEAF = '#29A968', SUN = '#FFC22E';
const REST = 0.42, TILT = -0.33;
const DONE = { body: ALTA, head: '#FFFFFF', fin: LEAF, pat: 'scales' };
const DRAFT = { body: '#FFFFFF', head: '#FFFFFF', fin: '#FFFFFF', pat: 'scales', ink: PENCIL, sun: '#FFFFFF' };
const FISH = { x: 360, y: 266, len: 508, dir: TILT, turn: 0, roll: 1, face: 1, beat: 1.15, phase: 0.6, sway: 0.42 };
const ax = [Math.cos(TILT), Math.sin(TILT)];
/* a point on the fish: u from 0 at the tail to 1 at the nose, v across it */
const on = (u, v) => { const d = (u - 0.62) * 548; return [FISH.x + ax[0] * d - ax[1] * v, FISH.y + ax[1] * d + ax[0] * v]; };

export function startEasel(cv) {
  const c = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)');
  let k = 1, T = 1.2, u = still.matches ? REST : 1.04, goal = REST, push = 0, on_ = false, raf = 0, last = 0;
  const pen = (w, col = INK) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; };
  const path = (p, close) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); if (close) c.closePath(); };

  function paper() {
    c.save(); c.translate(272, 278); c.rotate(-0.045);
    const w = 222, h = 198, box = (a, b) => path([[-a, -b], [a, -b], [a, b], [-a, b]], true);
    c.fillStyle = INK; path([[-w + 10, -h + 12], [w + 10, -h + 12], [w + 10, h + 12], [-w + 10, h + 12]], true); c.fill();
    box(w, h); c.fillStyle = '#fff'; c.fill(); pen(4); c.stroke();
    /* the triangle border, along all four sides */
    const side = (len, off, turn) => { c.save(); c.rotate(turn); const n = Math.round(len / 26), s = len / n; for (let i = 0; i < n; i++) { const x = -len / 2 + i * s; path([[x, off], [x + s / 2, off + 17], [x + s, off]], true); c.fillStyle = i % 2 ? ALTA : SUN; c.fill(); pen(1.8); c.stroke(); path([[x + s * .3, off], [x + s / 2, off + 9], [x + s * .7, off]]); pen(1.2); c.stroke(); } c.restore(); };
    side(2 * w - 44, -h + 4, 0); side(2 * w - 44, -h + 4, Math.PI); side(2 * h - 44, -w + 4, Math.PI / 2); side(2 * h - 44, -w + 4, -Math.PI / 2);
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.arc(x * (w - 13), y * (h - 13), 6, 0, 7); c.fillStyle = LEAF; c.fill(); pen(1.8); c.stroke(); }
    box(w - 26, h - 26); pen(2); c.stroke();
    c.restore();
  }

  /* the lines a plan starts from */
  function plan() {
    pen(1.6, PENCIL); c.setLineDash([2, 7]);
    path([on(-0.02, 0), on(0.86, 0)]); c.stroke();
    path([on(0.06, -104), on(0.6, -104)]); c.stroke(); path([on(0.06, 104), on(0.6, 104)]); c.stroke();
    for (const [q, r] of [[0.15, 66], [0.5, 90]]) { const p = on(q, 0); c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.stroke(); }
    c.setLineDash([]); c.beginPath();
    for (let i = 0; i <= 10; i++) { const a = on(0.06 + i * 0.054, 104), b = on(0.06 + i * 0.054, i % 5 ? 111 : 118); c.moveTo(...a); c.lineTo(...b); } c.stroke();
  }

  function bowl(x, y, r, col) {
    c.beginPath(); c.moveTo(x - r, y); c.quadraticCurveTo(x - r * .8, y + r * .86, x, y + r * .86); c.quadraticCurveTo(x + r * .8, y + r * .86, x + r, y); c.closePath(); c.fillStyle = '#FF8A1F'; c.fill(); pen(3.6); c.stroke();
    pen(1.5); c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(x + i * r * .2, y + r * .34); c.lineTo(x + i * r * .15, y + r * .72); } c.stroke();
    c.beginPath(); c.ellipse(x, y, r, r * .3, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); pen(3.6); c.stroke();
    c.beginPath(); c.ellipse(x, y + 1, r * .76, r * .18, 0, 0, 7); c.fillStyle = col; c.fill(); pen(2); c.stroke();
  }

  /* a bamboo stick with cotton tied to the end, which is what Mithila painters use */
  function brush(p) {
    c.save(); c.translate(p[0], p[1]); c.rotate(0.62 + push * 0.12);
    path([[-8, 34], [8, 34], [10.5, 246], [-10.5, 246]], true); c.fillStyle = '#FFE08A'; c.fill(); pen(3.8); c.stroke();
    for (const y of [88, 150, 212]) { path([[-10.5, y - 4], [10.5, y - 4], [10.5, y + 4], [-10.5, y + 4]], true); c.fillStyle = LEAF; c.fill(); pen(2.2); c.stroke(); }
    pen(1.3); c.beginPath(); for (const [x, y, l] of [[-3, 100, 36], [4, 108, 26], [-2, 164, 34], [4, 170, 24], [0, 222, 16]]) { c.moveTo(x, y); c.lineTo(x, y + l); } c.stroke();
    c.beginPath(); c.moveTo(0, -4); c.bezierCurveTo(20, 6, 19, 32, 9, 42); c.lineTo(-9, 42); c.bezierCurveTo(-19, 32, -20, 6, 0, -4); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.save(); c.clip(); c.fillStyle = ALTA; c.fillRect(-24, -8, 48, 25); c.restore(); pen(3.4); c.stroke();
    pen(2); c.beginPath(); for (const y of [36, 41, 46]) { c.moveTo(-10, y); c.lineTo(10, y - 2); } c.stroke();
    c.restore();
  }

  function draw() {
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H);
    paper(); plan();
    /* a brushed edge between the two halves */
    const edge = []; for (let v = -190; v <= 190; v += 9.5) { const i = Math.round(v / 9.5), p = on(u, v), j = (Math.sin(i * 12.9) * 0.6 + Math.sin(i * 4.1)) * 11; edge.push([p[0] + ax[0] * j, p[1] + ax[1] * j]); }
    const part = far => { path([...edge, on(far, 260), on(far, -260)], true); c.clip(); };
    c.save(); part(-1); drawFish(c, { ...FISH, look: DRAFT }, T); c.restore();
    c.save(); part(2.2); drawFish(c, { ...FISH, look: DONE }, T); c.restore();
    /* off the page and away */
    pen(4); c.beginPath(); for (const [a, b, v, w] of [[1.05, 1.105, -52, -68], [1.065, 1.125, 0, 0], [1.05, 1.105, 52, 68]]) { c.moveTo(...on(a, v)); c.lineTo(...on(b, w)); } c.stroke();
    bowl(78, 486, 42, LEAF); bowl(172, 508, 42, ALTA);
    brush(on(Math.max(0.04, Math.min(0.97, u)) - 0.012, 22 + Math.sin(T * 9) * Math.min(1, Math.abs(push)) * 62));
  }

  const size = () => { const b = cv.getBoundingClientRect(); if (!b.width) return; const D = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(b.width * D); cv.height = Math.round(b.width * D * H / W); k = cv.width / W; draw(); cv.dataset.ready = ''; };
  const tick = now => {
    if (!on_) { raf = 0; return; }
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); if (dt < 0.014) return; last = now;
    T += dt; const v = (goal - u) * Math.min(1, dt * (goal === REST ? 1.7 : 6)); u += v; push += (Math.max(-1, Math.min(1, v / dt * 2.4)) - push) * Math.min(1, dt * 8); draw();
  };
  const aim = e => { const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W, y = (e.clientY - b.top) / b.height * H; goal = Math.max(0, Math.min(1.04, 0.62 + ((x - FISH.x) * ax[0] + (y - FISH.y) * ax[1]) / 548)); if (still.matches) { u = goal; draw(); } };
  const rest = () => { goal = REST; if (still.matches) { u = goal; draw(); } };
  const ro = new ResizeObserver(size); ro.observe(cv);
  const io = new IntersectionObserver(e => { on_ = e[e.length - 1].isIntersecting && !still.matches; if (on_ && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }); io.observe(cv);
  cv.addEventListener('pointermove', aim); cv.addEventListener('pointerdown', aim); cv.addEventListener('pointerleave', rest); cv.addEventListener('pointercancel', rest);
  return () => { on_ = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); cv.removeEventListener('pointermove', aim); cv.removeEventListener('pointerdown', aim); cv.removeEventListener('pointerleave', rest); cv.removeEventListener('pointercancel', rest); };
}
