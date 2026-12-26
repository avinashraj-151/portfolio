import { INK } from "./ink"

/*
 * Paan, makhan and maach: what Mithila is known for.
 * The betel leaf, the makhana plant and its popped nuts, drawn the same way as the fish:
 * two outlines, fine hatching and flat colour. Each function takes a canvas context, a place and a size.
 */
const G1 = '#29A968', G2 = '#17834E', VIO = '#6D3BB0', PINK = '#E4285B', SUN = '#FFC22E';
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const pen = (c, w, col = INK) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; };

/* a popped fox nut */
export function puff(c, x, y, r, seed = 1) {
  c.save(); c.translate(x, y); c.rotate(rnd(seed) * 6.3);
  const n = 8, P = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283, k = r * (0.84 + 0.2 * rnd(seed + i)); P.push([Math.cos(a) * k, Math.sin(a) * k]); }
  c.beginPath(); P.forEach((p, i) => { const q = P[(i + 1) % n], a = Math.atan2(p[1] + q[1], p[0] + q[0]); i || c.moveTo(p[0], p[1]); c.quadraticCurveTo(Math.cos(a) * r * 1.28, Math.sin(a) * r * 1.28, q[0], q[1]); }); c.closePath();
  c.fillStyle = '#fff'; c.fill(); pen(c, Math.max(1.4, r * 0.13)); c.stroke();
  if (r > 7) {
    pen(c, Math.max(1, r * 0.07)); c.beginPath();
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + rnd(seed + 20 + i), d = r * 0.42; c.moveTo(Math.cos(a) * d + r * 0.2, Math.sin(a) * d); c.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.2, 0, 2.6); } c.stroke();
    c.fillStyle = '#A8552C'; for (let i = 0; i < 6; i++) { const a = rnd(seed + 40 + i) * 6.28, d = r * (0.25 + 0.6 * rnd(seed + 50 + i)); c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.07, 0, 7); c.fill(); }
  }
  c.restore();
}

/* a betel leaf: stem at 0,0, tip at 0,L */
const EDGE = [[0, 0], [-0.10, -0.15], [-0.40, -0.17], [-0.455, 0.10], [-0.50, 0.40], [-0.17, 0.66], [0, 1]];
const bez = (a, b, d, e, t) => { const u = 1 - t; return a * u * u * u + 3 * b * u * u * t + 3 * d * u * t * t + e * t * t * t; };
const side = (n, k = 1) => { const o = []; for (let s = 0; s < 2; s++) for (let i = s ? 1 : 0; i <= n; i++) { const q = EDGE.slice(s * 3, s * 3 + 4), t = i / n; o.push([bez(q[0][0], q[1][0], q[2][0], q[3][0], t) * k, 0.40 + (bez(q[0][1], q[1][1], q[2][1], q[3][1], t) - 0.40) * (k < 1 ? k - 0.01 : 1)]); } return o; };
export function paan(c, x, y, L, rot = 0, o = {}) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(o.flat || 1, 1);
  const big = L > 120, w = Math.max(1.5, Math.min(5, L * 0.013)), f = Math.max(0.9, Math.min(1.9, L * 0.0055));
  const path = (pts, m = 1) => pts.forEach((p, i) => i ? c.lineTo(p[0] * L * m, p[1] * L) : c.moveTo(p[0] * L * m, p[1] * L));
  pen(c, w * 1.7); c.beginPath(); c.moveTo(0, 0.02 * L); c.quadraticCurveTo(0.03 * L, -0.14 * L, -0.02 * L, -(o.stem ?? 0.24) * L); c.stroke();
  const out = side(18), inn = side(18, big ? 0.88 : 0.84);
  for (const m of [1, -1]) { c.beginPath(); path(out, m); c.closePath(); c.fillStyle = m > 0 ? (o.a || G1) : (o.b || G2); c.fill(); }
  /* hatching between the ribs */
  for (const m of [1, -1]) {
    c.save(); c.beginPath(); path(inn, m); c.closePath(); c.clip();
    pen(c, f); c.beginPath(); const step = big ? 0.026 : 0.075;
    for (let v = -0.25; v < 1.05; v += step) { c.moveTo(0, v * L); c.quadraticCurveTo(-0.22 * L * m, (v + 0.03) * L, -0.52 * L * m, (v - 0.20) * L); } c.stroke();
    /* the curved ribs that leave the base together */
    for (const [bx, by, ex, ey] of [[-0.30, 0.10, -0.12, 0.80], [-0.52, 0.02, -0.34, 0.60], [-0.44, -0.20, -0.50, 0.16]]) {
      pen(c, w * 2.1, m > 0 ? (o.a || G1) : (o.b || G2)); c.beginPath(); c.moveTo(0, 0.05 * L); c.quadraticCurveTo(bx * L * m, by * L, ex * L * m, ey * L); c.stroke();
      pen(c, w * 0.75); c.stroke();
    }
    c.restore();
  }
  pen(c, f); c.beginPath(); for (const m of [1, -1]) { path(inn, m); if (big) out.forEach((p, i) => { if (i) { c.moveTo(p[0] * L * m, p[1] * L); c.lineTo(inn[i][0] * L * m, inn[i][1] * L); } }); } c.stroke();
  pen(c, w * 1.2); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 0.97 * L); c.stroke();
  pen(c, w); c.beginPath(); path(out, 1); path(out.slice().reverse(), -1); c.stroke();
  c.restore();
}

/* a folded paan, pinned with a clove */
export function beeda(c, x, y, s, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); const w = Math.max(1.8, s * 0.035);
  c.beginPath(); c.moveTo(0, -s * 0.62); c.quadraticCurveTo(s * 0.5, -s * 0.2, s * 0.72, s * 0.42); c.quadraticCurveTo(0, s * 0.62, -s * 0.72, s * 0.42); c.quadraticCurveTo(-s * 0.5, -s * 0.2, 0, -s * 0.62); c.closePath(); c.fillStyle = G1; c.fill(); c.save(); c.clip();
  pen(c, w * 0.45); c.beginPath(); for (let i = -9; i < 10; i++) { c.moveTo(0, -s * 0.62); c.lineTo(i * s * 0.1, s * 0.7); } c.stroke();
  c.beginPath(); c.moveTo(-s, s * 0.1); c.quadraticCurveTo(0, s * 0.18, s * 0.42, -s * 0.5); c.lineTo(-s, -s); c.closePath(); c.fillStyle = G2; c.fill(); pen(c, w); c.stroke(); c.restore();
  pen(c, w); c.beginPath(); c.moveTo(0, -s * 0.62); c.quadraticCurveTo(s * 0.5, -s * 0.2, s * 0.72, s * 0.42); c.quadraticCurveTo(0, s * 0.62, -s * 0.72, s * 0.42); c.quadraticCurveTo(-s * 0.5, -s * 0.2, 0, -s * 0.62); c.closePath(); c.stroke();
  c.fillStyle = PINK; c.beginPath(); c.arc(-s * 0.02, s * 0.06, s * 0.115, 0, 7); c.fill(); pen(c, w * 0.8); c.stroke(); c.fillStyle = SUN; c.beginPath(); c.arc(-s * 0.02, s * 0.06, s * 0.045, 0, 7); c.fill();
  c.restore();
}

/* the violet makhana flower */
export function flower(c, x, y, r, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); const w = Math.max(1.4, r * 0.045);
  const ring = (n, len, wid, col, off, lines) => { for (let i = 0; i < n; i++) { c.save(); c.rotate(off + i / n * 6.283); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-wid, -len * 0.35, -wid * 0.8, -len * 0.75, 0, -len); c.bezierCurveTo(wid * 0.8, -len * 0.75, wid, -len * 0.35, 0, 0); c.fillStyle = col; c.fill(); pen(c, w); c.stroke(); if (lines) { pen(c, w * 0.5); c.beginPath(); for (const k of [-0.35, 0, 0.35]) { c.moveTo(wid * k * 0.6, -len * 0.4); c.lineTo(wid * k * 0.5, -len * (0.84 - Math.abs(k) * 0.3)); } c.stroke(); } c.restore(); } };
  ring(10, r, r * 0.25, VIO, 0, 1); ring(10, r * 0.76, r * 0.2, '#B98AE8', 0.314, 1); ring(8, r * 0.5, r * 0.17, '#fff', 0.1, 0);
  c.beginPath(); c.arc(0, 0, r * 0.17, 0, 7); c.fillStyle = SUN; c.fill(); pen(c, w); c.stroke(); c.restore();
}

/* a makhana leaf from above: turned-up violet rim, forking ribs, thorns, puckered skin */
export function pad(c, x, y, R, rot = 0, bloom = 0) {
  c.save(); c.translate(x, y); c.rotate(rot);
  const w = Math.max(1.6, R * 0.02), f = Math.max(0.9, R * 0.0085), N = 14;
  const blob = k => { c.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832, q = R * k * (1 + 0.012 * Math.sin(a * N)); c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); };
  blob(1); c.fillStyle = '#B98AE8'; c.fill(); pen(c, w * 1.25); c.stroke();
  pen(c, f); c.beginPath(); for (let i = 0; i < 110; i++) { const a = i / 110 * 6.2832; c.moveTo(Math.cos(a) * R * 0.9, Math.sin(a) * R * 0.9); c.lineTo(Math.cos(a + 0.02) * R * 0.985, Math.sin(a + 0.02) * R * 0.985); } c.stroke();
  blob(0.89); c.fillStyle = G1; c.fill(); pen(c, w); c.stroke();
  for (let i = 0; i < N; i++) {
    const a = i / N * 6.2832, d = 6.2832 / N, at = (r, t) => [Math.cos(a + t) * R * r, Math.sin(a + t) * R * r];
    if (i % 2) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R * 0.88, a, a + d); c.closePath(); c.fillStyle = G2; c.fill(); }
    /* puckers */
    pen(c, f); c.beginPath(); for (let r = 0.24; r < 0.86; r += 0.062) { const p = at(r, d * 0.14), q = at(r + 0.05, d * 0.5), s = at(r, d * 0.86); c.moveTo(...p); c.quadraticCurveTo(q[0] * 1.03, q[1] * 1.03, ...s); } c.stroke();
  }
  for (let i = 0; i < N; i++) {
    const a = i / N * 6.2832, d = 6.2832 / N, at = (r, t) => [Math.cos(a + t) * R * r, Math.sin(a + t) * R * r];
    pen(c, w * 1.15, VIO); c.beginPath(); c.moveTo(0, 0); c.lineTo(...at(0.5, 0)); c.lineTo(...at(0.88, d * 0.2)); c.moveTo(...at(0.5, 0)); c.lineTo(...at(0.88, -d * 0.2)); c.stroke();
    c.fillStyle = '#fff'; for (const [r, t] of [[0.3, 0], [0.5, 0], [0.69, d * 0.1], [0.69, -d * 0.1]]) { const p = at(r, t); c.beginPath(); c.arc(p[0], p[1], Math.max(1.4, R * 0.017), 0, 7); c.fill(); pen(c, f); c.stroke(); }
  }
  c.beginPath(); c.arc(0, 0, R * 0.11, 0, 7); c.fillStyle = VIO; c.fill(); pen(c, w); c.stroke();
  if (bloom) flower(c, 0, 0, R * bloom, 0.2);
  c.restore();
}

/** Draws once off screen, so that a detailed drawing can move every frame at no cost. */
export function sprite(size, scale, paint, high = 0) { /* high: shifts the pivot towards the top edge, 0 to 1 */
  const cv = document.createElement('canvas'); cv.width = cv.height = Math.ceil(size * 2 * scale);
  const c = cv.getContext('2d'); c.scale(scale, scale); c.translate(size, size * (1 - high)); paint(c);
  return (to, x, y, turn = 0, grow = 1) => { to.save(); to.translate(x, y); to.rotate(turn); to.scale(grow, grow); to.drawImage(cv, -size, -size * (1 - high), size * 2, size * 2); to.restore(); };
}

/** A doorway garland: paan leaves with makhana strung between them. `drop` is how far down it may hang. */
export function makeGarland(W, drop, scale) {
  const L = drop / 1.72, n = Math.max(3, Math.round(W / (L * 3.9))), gap = W / n, sag = L * 0.62;
  const a = sprite(L * 1.2, scale, c => paan(c, 0, 0, L, 0, { stem: 0.02, a: '#1E9A58', b: '#14794A' }));
  const b = sprite(L * 1.1, scale, c => paan(c, 0, 0, L * 0.88, 0, { stem: 0.02 }));
  const nuts = [1, 2, 3].map(k => sprite(L * 0.24, scale, c => puff(c, 0, 0, L * 0.145, k * 7)));
  const leaves = []; for (let i = 0; i <= n * 2; i++) leaves.push({ x: i * gap / 2, low: i % 2, turn: 0, v: 0 });
  return {
    /* a passing mouse sets the leaves swinging */
    brush(x, y, push) { if (y < drop + 20) for (const l of leaves) if (Math.abs(l.x - x) < L * 0.7) l.v = Math.max(-3, Math.min(3, l.v - push * 0.05)); },
    draw(c, T, dt) {
      for (let i = 0; i < n; i++) {
        const x0 = i * gap, s = sag * (1 + 0.05 * Math.sin(T * 0.9 + i)), at = t => [x0 + gap * t, L * 0.2 + s * 4 * t * (1 - t)];
        c.strokeStyle = INK; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); for (let k = 0; k <= 16; k++) { const p = at(k / 16); c[k ? 'lineTo' : 'moveTo'](p[0], p[1]); } c.stroke();
        [0.14, 0.255, 0.37, 0.63, 0.745, 0.86].forEach((t, k) => { const p = at(t); nuts[(i + k) % 3](c, p[0], p[1], (i + k) * 1.3); });
        leaves[i * 2 + 1].y = at(0.5)[1];
      }
      for (const [i, l] of leaves.entries()) {
        l.v += (-l.turn * 16 - l.v * 1.6) * dt; l.turn += l.v * dt;
        (l.low ? b : a)(c, l.x, l.low ? l.y : L * 0.2, l.turn + Math.sin(T * 1.1 + i * 1.7) * 0.045);
      }
    }
  };
}

/** The leaves that float in the hero. Sizes follow the depth of the water. */
export function makePads(W, area, scale) {
  const k = Math.min(1.1, area.h / 340) * (W < 700 ? 0.62 : 1), bottom = area.y + area.h, list = [];
  const add = (x, y, R, turn, bloom) => list.push({ x, y, turn, show: sprite(R * 1.06, scale, c => pad(c, 0, 0, R, 0, bloom)) });
  add(W - 22 * k, bottom - 40 * k, 118 * k, 0.3, 0.34);
  if (W >= 700) { add(W * 0.505, bottom + 6 * k, 80 * k, 0.2, 0.4); }
  add(22 * k, bottom - 150 * k, 86 * k, 0.8, 0);
  return (c, T) => list.forEach((p, i) => p.show(c, p.x + Math.sin(T * 0.4 + i * 2) * 3, p.y + Math.cos(T * 0.5 + i) * 2, p.turn + Math.sin(T * 0.22 + i) * 0.06));
}

/** A garland by itself, for the top of a page. Returns a function that stops it. */
export function startGarland(cv) {
  const c = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)'), page = cv.parentElement;
  let g = null, W = 0, H = 0, D = 1, T = 0, on = false, raf = 0, last = 0;
  const draw = dt => { c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H); g.draw(c, T, dt); };
  const size = () => { const b = cv.getBoundingClientRect(); if (!b.width) return; D = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height; cv.width = W * D; cv.height = H * D; g = makeGarland(W, H, D); draw(0); cv.dataset.ready = ''; };
  const tick = now => { if (!on) { raf = 0; return; } raf = requestAnimationFrame(tick); if (!g || now - last < 30) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt; draw(dt); };
  const ro = new ResizeObserver(size); ro.observe(cv);
  const io = new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting && !still.matches; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } }); io.observe(cv);
  const brush = e => { const b = cv.getBoundingClientRect(); g?.brush(e.clientX - b.left, e.clientY - b.top, e.movementX); };
  page.addEventListener('pointermove', brush);
  return () => { on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); page.removeEventListener('pointermove', brush); };
}
