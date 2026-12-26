/*
 * The river of fish, drawn on a canvas in the style of Mithila painting from Bihar:
 * two outlines, fine hatching and flat colour. No libraries.
 *
 * startRiver(box) looks for:
 *   data-river="id id ..."  which fish swim here (one id means one large, still-ish fish)
 *   a <canvas> inside the box
 *   [data-shore]            fish stay below this element
 *   [data-tag="id"]         a link that follows that fish; clicking the fish clicks the link
 *   data-pond="water"       makhana leaves float here, and visitors can feed the fish
 *   data-pond="full"        the same, with a garland of paan and makhana along the top
 * It returns a function that stops everything.
 */

import { INK } from './ink';
import { makeGarland, makePads, puff, sprite } from './pond';

export { INK };
const FISH = {
  gateexam:        { body: '#E4285B', head: '#FFFFFF', fin: '#FF8A1F', pat: 'scales' },
  realcalculators: { body: '#FFFFFF', head: '#E4285B', fin: '#1E9A58', pat: 'grid' },
  cricdeck:        { body: '#29A968', head: '#FFE08A', fin: '#FFFFFF', pat: 'bands' },
  crew:            { body: '#5DBBE6', head: '#FFFFFF', fin: '#FF8A1F', pat: 'dots' },
  snapfold:        { body: '#FF9DB4', head: '#FFFFFF', fin: '#E4285B', pat: 'petals' },
  /* these three wear their project: hearts, answer bubbles, contribution squares */
  nextmatch:       { body: '#FFFFFF', head: '#FF9DB4', fin: '#E4285B', pat: 'hearts' },
  testseries:      { body: '#FFFFFF', head: '#FFC22E', fin: '#FF8A1F', pat: 'bubbles' },
  'github-finder': { body: '#FFFFFF', head: '#B98AE8', fin: '#29A968', pat: 'squares' }
};

const N = 26;
const BODY = 0.78;
const half = s => {
  const u = Math.min(1, Math.max(0, s / BODY));
  return 0.165 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.6)), 0.8) + 0.034 * u;
};

function spine(f, t) {
  const px = new Float32Array(N + 1), py = new Float32Array(N + 1), nx = new Float32Array(N + 1), ny = new Float32Array(N + 1);
  const step = f.len * 1.06 / N;
  let x = f.x + Math.cos(f.dir) * f.len * 0.4, y = f.y + Math.sin(f.dir) * f.len * 0.4;
  for (let i = 0; i <= N; i++) {
    const s = i / N;
    const a = f.dir + Math.PI + Math.sin(s * 5.2 - t * f.beat + f.phase) * (0.05 + 0.44 * s * s) * (f.sway ?? 1) - f.turn * s * 1.5;
    px[i] = x; py[i] = y;
    nx[i] = Math.sin(a); ny[i] = -Math.cos(a);
    x += Math.cos(a) * step; y += Math.sin(a) * step;
  }
  /* s along the body, v across it, both in body lengths */
  return (s, v) => {
    const q = Math.min(N - 0.001, Math.max(0, s / 1.06 * N)), i = q | 0, k = q - i, j = i + 1;
    const X = px[i] + (px[j] - px[i]) * k, Y = py[i] + (py[j] - py[i]) * k;
    const A = nx[i] + (nx[j] - nx[i]) * k, B = ny[i] + (ny[j] - ny[i]) * k;
    return [f.x + (X + A * v * f.len - f.x) * f.face, Y + B * v * f.len];
  };
}

export function drawFish(c, f, t) {
  const m = spine(f, t), L = f.len, k = f.look || FISH[f.id], r = f.roll, ink = k.ink || INK, sun = k.sun || '#FFCB3D';
  const fine = Math.max(0.8, L * 0.0042), bold = Math.max(1.3, L * 0.0088);
  const line = (pts, close) => { c.beginPath(); add(pts, close); };
  const add = (pts, close) => { pts.forEach((p, i) => { const q = m(p[0], p[1]); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); if (close) c.closePath(); };
  c.lineJoin = c.lineCap = 'round';
  c.strokeStyle = ink;

  const fan = (edge, root, n, sharp) => { /* a hatched fin: outer edge points, matching root points */
    const E = edge.map(p => m(p[0], p[1])), z = E.length - 1;
    c.beginPath(); c.moveTo(...m(root[0][0], root[0][1])); c.lineTo(...E[0]);
    for (let i = 1; i < z; i++) sharp && i === sharp ? c.lineTo(...E[i]) : c.quadraticCurveTo(E[i][0], E[i][1], (E[i][0] + E[i + 1][0]) / 2, (E[i][1] + E[i + 1][1]) / 2);
    c.lineTo(...E[z]); root.slice().reverse().forEach(p => c.lineTo(...m(p[0], p[1]))); c.closePath();
    c.fillStyle = k.fin; c.fill(); c.lineWidth = bold; c.stroke();
    c.beginPath();
    for (let i = 1; i < n; i++) {
      const u = i / n, at = (a) => { const z = u * (a.length - 1), j = Math.min(a.length - 2, z | 0), w = z - j; return [a[j][0] + (a[j + 1][0] - a[j][0]) * w, a[j][1] + (a[j + 1][1] - a[j][1]) * w]; };
      const e = at(edge), o = at(root);
      add([[o[0] + (e[0] - o[0]) * 0.08, o[1] + (e[1] - o[1]) * 0.08], [o[0] + (e[0] - o[0]) * 0.84, o[1] + (e[1] - o[1]) * 0.84]]);
    }
    c.lineWidth = fine; c.stroke();
  };

  /* tail */
  for (const d of [-1, 1]) fan(
    [[0.80, d * 0.03], [0.88, d * 0.105], [0.97, d * 0.17], [1.045, d * 0.185], [1.0, d * 0.10], [0.955, d * 0.045], [0.93, 0]],
    [[0.75, d * 0.03], [0.755, d * 0.028], [0.76, d * 0.022], [0.765, d * 0.016], [0.77, d * 0.01], [0.775, d * 0.005], [0.78, 0]], 13, 3);
  /* back fin and belly fins: they swap sides as the fish rolls */
  const up = -r;
  const fin = (a, b, h, lean, side, n) => {
    const edge = [], root = [];
    for (let i = 0; i <= 14; i++) {
      const u = i / 14, s = a + (b - a) * u;
      root.push([s, side * half(s) * 0.9]);
      edge.push([s + lean * Math.sin(u * Math.PI * 0.62), side * (half(s) * 0.9 + h * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.8) + 0.004)]);
    }
    fan(edge, root, n);
  };
  fin(0.27, 0.6, 0.085 * Math.abs(r) + 0.012, 0.05, up || 1, 17);
  fin(0.3, 0.42, 0.075 * Math.abs(r) + 0.01, 0.07, -(up || 1), 8);
  fin(0.56, 0.68, 0.05 * Math.abs(r) + 0.008, 0.05, -(up || 1), 7);

  /* body */
  const rim = (g, a = 0, b = BODY, n = 34) => {
    const A = [], B = [];
    for (let i = 0; i <= n; i++) { const s = a + (b - a) * (i / n) ** 1.4; A.push([s, half(s) * g]); B.push([s, -half(s) * g]); }
    return [...A, ...B.reverse()];
  };
  line(rim(1), true); c.fillStyle = k.body; c.fill();

  /* pattern */
  const G = 0.235, inner = 0.8;
  c.lineWidth = fine; c.beginPath();
  if (k.pat === 'scales' || k.pat === 'petals') {
    const ds = k.pat === 'scales' ? 0.036 : 0.056, rows = k.pat === 'scales' ? 7 : 5;
    for (let i = 0, s = G + 0.045; s < BODY - ds * 1.3; s += ds, i++) {
      const w = half(s) * inner, dv = 2 / rows;
      for (let j = 0; j < rows + (i % 2); j++) {
        const v = -1 + dv * (j + (i % 2 ? 0 : 0.5));
        if (Math.abs(v) > 0.99) continue;
        const a = m(s, (v - dv / 2) * w), b = m(s, (v + dv / 2) * w), p = m(s + ds * 1.9, v * w), q = m(s + ds * 0.72, v * w), o = m(s + 0.004, v * w);
        c.moveTo(a[0], a[1]); c.quadraticCurveTo(p[0], p[1], b[0], b[1]);
        c.moveTo(o[0], o[1]); c.lineTo(q[0], q[1]);
      }
    }
    c.stroke();
  } else if (k.pat === 'grid') {
    for (let s = G + 0.04; s < BODY - 0.05; s += 0.034) { const w = half(s) * inner; add([[s, -w], [s + 0.022, 0], [s, w]]); }
    for (let j = -3; j <= 3; j++) { const p = []; for (let s = G + 0.04; s <= BODY - 0.04; s += 0.05) p.push([s + 0.022 * (1 - Math.abs(j) / 3.6), half(s) * inner * j / 3.6]); add(p); }
    c.stroke();
    c.fillStyle = '#FF8A1F'; c.beginPath();
    let q = 0; for (let s = G + 0.057; s < BODY - 0.09; s += 0.068, q++) for (const v of [-0.55, 0, 0.55]) { const p = m(s + 0.012, half(s) * inner * v); c.moveTo(p[0] + L * 0.0085, p[1]); c.arc(p[0], p[1], L * 0.0085, 0, 7); }
    c.fill(); c.stroke();
  } else if (k.pat === 'bands') {
    let i = 0;
    for (let s = G + 0.05; s < BODY - 0.05; s += 0.062, i++) {
      const w = half(s) * inner, w2 = half(s + 0.034) * inner, b = [];
      for (let u = -1; u <= 1.01; u += 0.25) b.push([s + 0.03 * (1 - u * u), w * u]);
      for (let u = 1; u >= -1.01; u -= 0.25) b.push([s + 0.034 + 0.03 * (1 - u * u), w2 * u]);
      line(b, true); c.fillStyle = i % 2 ? '#FFFFFF' : '#FFCB3D'; c.fill(); c.stroke();
      c.beginPath(); for (let u = -0.84; u < 0.9; u += 0.21) { const z = 0.03 * (1 - u * u); add([[s + z + 0.006, w * u], [s + z + 0.028, w2 * u]]); } c.stroke();
    }
  } else if (k.pat === 'hearts' || k.pat === 'bubbles' || k.pat === 'squares') {
    const kind = k.pat, ds = kind === 'squares' ? 0.041 : kind === 'bubbles' ? 0.046 : 0.066, rows = kind === 'squares' ? 3 : 2;
    for (let i = 0, s = G + 0.07; s < BODY - 0.045; s += ds, i++) for (let j = -rows; j <= rows; j++) {
      const v = (j + (kind === 'hearts' && i % 2 ? 0.5 : 0)) / (rows + 0.55); if (Math.abs(v) > 0.86) continue;
      const w = half(s) * inner, p = m(s, w * v), q = m(s + 0.02, half(s + 0.02) * inner * v), a = Math.atan2(q[1] - p[1], q[0] - p[0]), n = (i * 7 + j * 13 + i * j * 5 + 90) % 5;
      const R = Math.min(L * (kind === 'hearts' ? 0.019 : 0.0145), w * L * 0.8 / (rows * 2 + 1)), at = (x, y) => [p[0] + (Math.cos(a) * x - Math.sin(a) * y) * R, p[1] + (Math.sin(a) * x + Math.cos(a) * y) * R];
      c.beginPath();
      if (kind === 'bubbles') c.arc(p[0], p[1], R, 0, 7);
      else if (kind === 'squares') { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((z, h) => c[h ? 'lineTo' : 'moveTo'](...at(...z))); c.closePath(); }
      else { c.moveTo(...at(1, 0)); c.bezierCurveTo(...at(0.1, -1.5), ...at(-1.5, -1.1), ...at(-0.55, 0)); c.bezierCurveTo(...at(-1.5, 1.1), ...at(0.1, 1.5), ...at(1, 0)); c.closePath(); }
      c.fillStyle = kind === 'bubbles' ? (j === ((i * 3) % 5) - 2 ? INK : '#FFFFFF') : kind === 'squares' ? ['#FFFFFF', '#BFE8CF', '#7CCB9A', '#29A968', '#14794A'][n] : (i + j) % 2 ? '#FFC22E' : '#E4285B';
      c.fill(); c.stroke();
    }
  } else {
    for (let i = 0, s = G + 0.06; s < BODY - 0.05; s += 0.05, i++) for (let j = -2; j <= 2; j++) {
      const v = (j + (i % 2) / 2) / 2.6; if (Math.abs(v) > 0.82) continue;
      const p = m(s, half(s) * inner * v), R = L * 0.0125; c.moveTo(p[0] + R, p[1]); c.arc(p[0], p[1], R, 0, 7);
      c.moveTo(p[0] + R * 0.35, p[1]); c.arc(p[0], p[1], R * 0.35, 0, 7);
    }
    c.fillStyle = '#FFFFFF'; c.fill('evenodd'); c.stroke();
  }

  /* head */
  const cheek = []; for (let u = -1; u <= 1.01; u += 0.125) cheek.push([G + 0.045 * (1 - u * u), half(G) * u]);
  const face = []; for (let i = 0; i <= 14; i++) { const s = G * (i / 14) ** 1.6; face.push([s, half(s)]); }
  const mouthSide = face.map(p => [p[0], -p[1]]).reverse();
  line([...mouthSide.slice(0, -1).reverse().reverse(), ...face, ...cheek.slice().reverse()], true);
  c.fillStyle = k.head; c.fill();
  c.lineWidth = bold; line(cheek); c.stroke();
  c.lineWidth = fine; line(cheek.map(p => [p[0] - 0.022, p[1] * 0.95])); c.stroke();
  c.beginPath(); cheek.forEach((p, i) => { if (i % 2) add([[p[0] - 0.02, p[1] * 0.95], [p[0] - 0.002, p[1] * 0.97]]); }); c.stroke();

  const g = m(0.158, -up * 0.052), Q = L * 0.021;
  c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.moveTo(g[0] + Math.cos(a) * Q * 0.5, g[1] + Math.sin(a) * Q * 0.5); c.arc(g[0] + Math.cos(a) * Q * 0.9, g[1] + Math.sin(a) * Q * 0.9, Q * 0.36, 0, 7); }
  c.fillStyle = k.fin; c.fill(); c.stroke();
  c.beginPath(); c.arc(g[0], g[1], Q * 0.42, 0, 7); c.fillStyle = sun; c.fill(); c.stroke();

  /* double contour with ticks between the two lines */
  c.beginPath();
  for (const d of [-1, 1]) {
    const p = []; for (let i = 1; i <= 30; i++) { const s = G + 0.02 + (BODY - G - 0.02) * i / 30; p.push([s, d * half(s) * 0.84]); add([[s - 0.006, d * half(s) * 0.84], [s, d * half(s) * 0.98]]); }
    add(p);
  }
  c.stroke();
  c.lineWidth = bold; line(rim(1), true); c.stroke();

  /* eye and mouth */
  const e = m(0.112, up * 0.034), E = L * 0.038;
  const disc = (R, col) => { c.beginPath(); c.arc(e[0], e[1], R, 0, 7); c.fillStyle = col; c.fill(); };
  disc(E, '#FFFFFF'); c.lineWidth = bold * 0.9; c.stroke();
  disc(E * 0.66, sun); c.lineWidth = fine; c.stroke();
  disc(E * 0.36, ink);
  line([[0.006, -up * 0.02], [0.035, -up * 0.036], [0.062, -up * 0.034]]); c.lineWidth = bold * 0.8; c.stroke();
}

export function startRiver(box) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const stop = new AbortController(), opt = { signal: stop.signal };
  const cv = box.querySelector('canvas'), c = cv.getContext('2d');
  const tags = [...box.querySelectorAll('[data-tag]')];
  const ids = box.dataset.river.split(' ');
  const solo = ids.length === 1;
  let W = 0, H = 0, D = 1, on = false, raf = 0, last = 0, T = 3, rings = [], ptr = null, area = null;
  let bankWas = -1;
  const pond = 'pond' in box.dataset;
  let food = [], garland = null, pads = null, nuts = [];
  const start = [[0.6, 0.45], [0.16, 0.2], [0.88, 0.14], [0.14, 0.82], [0.88, 0.86]];
  const size = [1, 0.56, 0.5, 0.46, 0.42];
  const home = [[0, 1, 0.34, 0.66], [0, 0.47, 0, 0.26], [0.53, 1, 0, 0.26], [0, 0.47, 0.74, 1], [0.53, 1, 0.74, 1]];
  const fish = ids.map((id, i) => ({ id, dir: 0, turn: 0, roll: 1, face: i % 2 ? 1 : -1, side: i % 2 ? 1 : -1, beat: 2.1 + i * 0.35, phase: i * 1.9, hold: 0, x: 0, y: 0, len: 0, goal: null }));

  let small = false;
  function resize() {
    const b = cv.getBoundingClientRect(); if (!b.width) return;
    const first = !W, bankNow = box.querySelector('[data-shore]')?.offsetHeight || 0;
    if (b.width === W && b.height === H && bankNow === bankWas) return;
    bankWas = bankNow;
    W = b.width; H = b.height; small = W < 700; D = Math.min(small ? 1.5 : 2, devicePixelRatio || 1);
    cv.width = W * D; cv.height = H * D;
    const bank = box.querySelector('[data-shore]');
    const top = bank ? bank.getBoundingClientRect().bottom - b.top + 26 : 0;
    area = { x: 0, y: Math.min(top, H * 0.75), w: W, h: H - Math.min(top, H * 0.75) };
    if (pond) {
      if (box.dataset.pond === 'full') garland = makeGarland(W, parseFloat(getComputedStyle(bank).paddingTop) * 0.86, D);
      pads = makePads(W, area, D);
      nuts = [1, 2, 3, 4].map(k => sprite(20, D, q => puff(q, 0, 0, 12, k * 5)));
    }
    fish.forEach((f, i) => {
      const old = f.len;
      f.len = solo ? Math.min(W * 0.86, H * 1.75) : Math.min(W * (W < 700 ? 0.62 : 0.4), area.h * (W < 700 ? 0.8 : pond ? 1.16 : 0.98)) * size[i];
      if (first || Math.abs(old - f.len) > 40) {
        f.x = solo ? W / 2 - f.len * 0.13 : area.x + area.w * start[i][0];
        f.y = solo ? H / 2 : area.y + area.h * (ids.length < 4 ? [0.55, 0.4, 0.45][i] : start[i][1]);
        if (!solo) f.y = Math.min(f.y, floor(f));
      }
    });
    draw();
  }

  /* the lowest a fish may swim: its name tag has to fit underneath */
  const floor = f => area.y + area.h - Math.max(f.len * 0.24, tags.length ? f.len * 0.17 + 50 : 0);

  function pick(f, i) {
    /* cross its own stretch of water, so a fish mostly swims level */
    const z = home[i], x0 = area.x + area.w * z[0], x1 = area.x + area.w * z[1], y0 = area.y + area.h * z[2], y1 = area.y + area.h * z[3];
    const mx = Math.min((x1 - x0) * 0.32, f.len * 0.5), left = f.x > (x0 + x1) / 2;
    f.goal = { x: left ? x0 + mx : x1 - mx, y: y0 + Math.random() * (y1 - y0) };
  }

  /* a handful of makhana, thrown where the visitor clicked */
  function scatter(x, y) {
    for (let i = 0; i < 5; i++) { const a = i * 1.257 + Math.random(), d = 14 + Math.random() * 20; food.push({ x: Math.max(16, Math.min(W - 16, x + Math.cos(a) * d * 1.3)), y: Math.max(area.y + 16, Math.min(H - 20, y + Math.sin(a) * d)), t: T + i * 0.05, k: i % 4, turn: a, gone: 0 }); }
    food = food.slice(-40);
  }

  function step(dt) {
    T += dt;
    food = food.filter(n => T - n.t < 15 && (!n.gone || T - n.gone < 0.25));
    if (solo) { const f = fish[0]; f.y = H / 2 + Math.sin(T * 0.7) * H * 0.02; f.dir = Math.sin(T * 0.5) * 0.05; return; }
    /* each piece goes to one fish, the nearest that is not already busy, so they never all pile in */
    for (const n of food) if (!n.owner && !n.gone) { let best = 1e9; for (const f of fish) { const d = Math.hypot(n.x - f.x, (n.y - f.y) * 1.3) + 240 * food.filter(q => q.owner === f && !q.gone).length; if (d < best) { best = d; n.owner = f; } } }
    fish.forEach((f, i) => {
      f.age = (f.age || 0) + dt;
      if (!f.goal || f.age > 16 || Math.hypot(f.goal.x - f.x, (f.goal.y - f.y) * 0.25) < f.len * 0.16) { pick(f, i); f.age = 0; }
      let gx = f.goal.x - f.x, gy = (f.goal.y - f.y) * 0.5;
      /* hungry: head for the nearest makhana, mouth first */
      const mx = f.x + f.face * f.len * 0.4; let bite = null, far = 1e9;
      if (!f.hold) for (const n of food) if (n.owner === f && !n.gone) { const d = Math.hypot(n.x - mx, (n.y - f.y) * 1.3); if (d < far) { far = d; bite = n; } }
      f.rush = (f.rush || 0) + ((bite ? 1 : 0) - (f.rush || 0)) * Math.min(1, dt * 2);
      if (bite) {
        const want = bite.x - (bite.x > f.x ? 1 : -1) * f.len * 0.36;
        gx = want - f.x; gy = (bite.y - f.y) * 1.2; if (Math.abs(gx) < f.len * 0.1) gx = (bite.x - f.x) * 0.3;
        f.y += Math.max(-1, Math.min(1, (bite.y - f.y) / 40)) * f.len * 0.16 * dt;
        if (Math.abs(bite.x - mx) < f.len * 0.09 + 10 && Math.abs(bite.y - f.y) < f.len * 0.13 + 26) { bite.gone = T; rings.push({ x: bite.x, y: bite.y, t: T, small: 1 }); }
      }
      for (const o of fish) if (o !== f) { /* give each other room */
        const dx = f.x - o.x, dy = f.y - o.y, R = (f.len + o.len) * 0.36, d = Math.hypot(dx, dy * 1.7) || 1;
        if (d < R) { const p = (1 - d / R) * W * (bite ? 0.22 : 0.5); gx += dx / d * p * 0.25; gy += (dy || i - 2) / d * p * 0.6; }
      }
      if (ptr && !bite) { const dx = ptr.x - f.x, dy = ptr.y - f.y, d = Math.hypot(dx, dy); if (d < f.len * 1.1) { gx += dx * 1.1; gy += dy * 1.1; } }
      /* seen from the side: it tilts a little to climb or dive, and swings round in depth to turn back */
      if (gx * f.side < -f.len * 0.12) f.side = -f.side;
      const was = f.face; f.face += Math.sign(f.side - f.face) * Math.min(Math.abs(f.side - f.face), dt * (0.7 + 1.9 * (1 - Math.abs(f.face))));
      if (Math.abs(f.face) < 0.1) f.face = 0.1 * f.side;
      f.turn += ((f.face - was) / dt * f.side * 0.22 - f.turn) * Math.min(1, dt * 3);
      const steep = bite ? 0.45 : 0.3, tilt = Math.max(-steep, Math.min(steep, Math.atan2(gy, Math.abs(gx) + f.len * 0.4)));
      f.dir += (tilt - f.dir) * Math.min(1, dt * (bite ? 2 : 0.9));
      const v = f.hold ? 0 : f.len * (0.085 + 0.012 * i) * (1 + f.rush * (i ? 3.2 : 1.8));
      f.x += Math.cos(f.dir) * f.face * v * dt; f.y += Math.sin(f.dir) * v * dt;
      const e = f.len * 0.24;
      f.y = Math.max(area.y + e, Math.min(floor(f), f.y));
      f.x = Math.max(f.len * 0.42, Math.min(W - f.len * 0.42, f.x));
    });
  }

  function draw(dt = 0) {
    c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
    /* water: rows of combed lines */
    c.strokeStyle = box.dataset.water || 'rgba(214,128,0,.5)'; c.lineWidth = 1.4; c.beginPath();
    const gap = 46;
    for (let r = 0, y = area && area.y > 20 ? area.y + 10 : 22; y < H + 20; y += gap, r++) for (let l = 0; l < 3; l++) {
      const o = l * 6;
      for (let x = -10; x <= W + 12; x += 12) {
        const yy = y + o + Math.sin(x * 0.019 + r * 1.3 + T * (r % 2 ? 0.35 : -0.3)) * 7;
        x < 0 ? c.moveTo(x, yy) : c.lineTo(x, yy);
      }
    }
    c.stroke();
    pads?.(c, T);
    rings = rings.filter(g => T - g.t < (g.small ? 0.7 : 2.4));
    for (const g of rings) for (let i = 0; i < (g.small ? 1 : 3); i++) { const a = (T - g.t) - i * 0.22; if (a <= 0) continue; c.beginPath(); c.ellipse(g.x, g.y, a * 78, a * 46, 0, 0, 7); c.strokeStyle = `rgba(34,26,107,${Math.max(0, 0.55 - a * 0.25)})`; c.lineWidth = 2; c.stroke(); }
    for (const n of food) { const a = T - n.t; if (a > 0) nuts[n.k](c, n.x, n.y + Math.sin(T * 1.6 + n.turn) * 2 - Math.max(0, 1 - a * 3) ** 2 * 46, n.turn + T * 0.12, Math.min(1, a * 6, 15 - a) * (n.gone ? Math.max(0, 1 - (T - n.gone) * 4) : 1)); }
    fish.slice().sort((a, b) => a.len - b.len).forEach(f => drawFish(c, f, T));
    garland?.draw(c, T, dt);
    tags.forEach(el => {
      const f = fish.find(q => q.id === el.dataset.tag); if (!f) return;
      const w = el.offsetWidth, x = Math.max(8, Math.min(W - w - 8, f.x - w / 2)), y = Math.min(H - 48, f.y + f.len * 0.19);
      el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
  }

  const tick = now => {
    if (!on || !W) { raf = 0; if (on) raf = requestAnimationFrame(tick); return; }
    if (small && now - last < 30) { raf = requestAnimationFrame(tick); return; } /* 30 frames a second is plenty on a phone, and saves its battery */
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    step(dt); draw(dt); raf = requestAnimationFrame(tick);
  };
  /* the first picture is there at once; the swimming waits until the page has finished loading */
  let calm = false;
  const rest = () => (window.requestIdleCallback ? requestIdleCallback(() => { calm = true; go(); }, { timeout: 3000 }) : setTimeout(() => { calm = true; go(); }, 600));
  if (document.readyState === 'complete') rest(); else addEventListener('load', rest, { once: true, ...opt });
  const go = () => { if (calm && on && !raf && !still.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  /* start only when the lettering has loaded, because the words decide where the water begins */
  const ro = new ResizeObserver(resize); let ended = false;
  document.fonts.ready.then(() => {
    if (ended) return;
    resize(); ro.observe(box); const shore = box.querySelector('[data-shore]'); if (shore) ro.observe(shore);
    box.dataset.ready = '';
  });
  const io = new IntersectionObserver(e => { on = e[e.length - 1].isIntersecting && !still.matches; go(); }); io.observe(cv);
  still.addEventListener?.('change', () => { on = !still.matches; go(); }, opt);
  const end = () => { ended = true; on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); stop.abort(); };
  if (solo) return end;
  box.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = cv.getBoundingClientRect(); ptr = { x: e.clientX - b.left, y: e.clientY - b.top }; garland?.brush(ptr.x, ptr.y, e.movementX); if (area && ptr.y < area.y) ptr = null; }, opt);
  box.addEventListener('pointerleave', () => { ptr = null; }, opt);
  /* the fish are links too: catch one and it opens */
  const caught = e => { const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; return !e.target.closest('a,button') && tags.length ? fish.find(f => Math.hypot(x - f.x, (y - f.y) * 1.9) < f.len * 0.42) : null; };
  box.addEventListener('mousemove', e => { box.style.cursor = caught(e) ? 'pointer' : ''; }, opt);
  box.addEventListener('click', e => {
    const f = caught(e); if (f) { tags.find(t => t.dataset.tag === f.id)?.click(); return; }
    const b = cv.getBoundingClientRect(), y = e.clientY - b.top;
    if (pond && y > area.y - 10 && !e.target.closest('a,button')) { scatter(e.clientX - b.left, y); if (still.matches) { T += 0.5; draw(); } }
  }, opt);
  box.addEventListener('pointerdown', e => { const b = cv.getBoundingClientRect(); rings.push({ x: e.clientX - b.left, y: e.clientY - b.top, t: T }); }, opt);
  tags.forEach(el => { const f = fish.find(q => q.id === el.dataset.tag); for (const [a, v] of [['pointerenter', 1], ['focus', 1], ['pointerleave', 0], ['blur', 0]]) el.addEventListener(a, () => { f.hold = v; }, opt); });
  return end;
}
