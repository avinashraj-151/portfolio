import { drawFish, INK } from "./river"

/* Drawing and perspective maths for the SnapFold demo. */

export const PHOTO = { w: 600, h: 500 }
export const PAGE = { w: 300, h: 400 }
/** Where the sheet's corners sit in the photo: top left, top right, bottom right, bottom left. */
export const SHEET = [[196, 62], [462, 104], [512, 452], [104, 414]]

/** The 3x3 matrix (as 8 numbers) that takes a w by h rectangle to four points. */
function toQuad(w, h, [a, b, c, d]) {
  const src = [[0, 0], [w, 0], [w, h], [0, h]], m = []
  ;[a, b, c, d].forEach(([X, Y], i) => {
    const [x, y] = src[i]
    m.push([x, y, 1, 0, 0, 0, -x * X, -y * X, X], [0, 0, 0, x, y, 1, -x * Y, -y * Y, Y])
  })
  for (let i = 0; i < 8; i++) {
    let p = i
    for (let r = i + 1; r < 8; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r
    ;[m[i], m[p]] = [m[p], m[i]]
    if (Math.abs(m[i][i]) < 1e-9) return null
    for (let r = 0; r < 8; r++) if (r !== i) { const f = m[r][i] / m[i][i]; for (let k = i; k < 9; k++) m[r][k] -= f * m[i][k] }
  }
  return m.map((row, i) => row[8] / row[i])
}

function invert([a, b, c, d, e, f, g, h]) {
  const A = e - f * h, B = c * h - b, C = b * f - c * e, D = f * g - d, E = a - c * g, F = c * d - a * f, G = d * h - e * g, H = b * g - a * h, I = a * e - b * d
  return [A / I, B / I, C / I, D / I, E / I, F / I, G / I, H / I]
}

/** Copies pixels: for each point of `to`, m says which point of `from` to read. */
function warp(from, to, m) {
  const s = from.data, o = to.data
  for (let y = 0, k = 0; y < to.height; y++) for (let x = 0; x < to.width; x++, k += 4) {
    const w = m[6] * x + m[7] * y + 1, u = (m[0] * x + m[1] * y + m[2]) / w, v = (m[3] * x + m[4] * y + m[5]) / w
    if (u < 0 || v < 0 || u >= from.width - 1 || v >= from.height - 1) continue
    const i = u | 0, j = v | 0, p = u - i, q = v - j, n = (j * from.width + i) * 4, d = from.width * 4
    for (let c = 0; c < 4; c++) o[k + c] = (s[n + c] * (1 - p) + s[n + 4 + c] * p) * (1 - q) + (s[n + d + c] * (1 - p) + s[n + d + 4 + c] * p) * q
  }
}

function sheet(font) {
  const cv = document.createElement("canvas"), c = cv.getContext("2d")
  cv.width = PAGE.w * 2; cv.height = PAGE.h * 2; c.scale(2, 2)
  c.fillStyle = "#fff"; c.fillRect(0, 0, PAGE.w, PAGE.h)
  c.fillStyle = INK; c.font = `800 27px ${font}`; c.fillText("Class notes", 28, 54)
  c.font = `500 14px ${font}`
  ;["Mithila painting, week one", "Two outlines for every shape", "Fill the gap with fine lines", "Leave no empty space", "Fish bring good luck"].forEach((t, i) => c.fillText(t, 28, 90 + i * 27))
  c.strokeStyle = "#B9D9F2"; c.lineWidth = 1; for (let y = 97; y < 215; y += 27) { c.beginPath(); c.moveTo(28, y); c.lineTo(272, y); c.stroke() }
  drawFish(c, { id: "snapfold", x: 128, y: 296, len: 226, dir: 0, turn: 0, roll: 1, face: -1, beat: 2, phase: 1 }, 1)
  return c.getImageData(0, 0, cv.width, cv.height)
}

/** Lays a flat page (ImageData) into a picture, seen at the angle its four corners give. */
export function layOn(cv, page, corners) {
  const c = cv.getContext("2d", { willReadFrequently: true }), image = c.getImageData(0, 0, cv.width, cv.height)
  warp(page, image, invert(toQuad(page.width, page.height, corners)))
  c.putImageData(image, 0, 0)
}

/** Paints a photo of the sheet lying at an angle on a desk. */
export function takePhoto(cv, font) {
  const c = cv.getContext("2d", { willReadFrequently: true }); cv.width = PHOTO.w; cv.height = PHOTO.h
  c.fillStyle = "#A85B32"; c.fillRect(0, 0, PHOTO.w, PHOTO.h)
  c.strokeStyle = "#8A4522"; c.lineWidth = 2
  for (let y = 12; y < PHOTO.h; y += 24) { c.beginPath(); for (let x = 0; x <= PHOTO.w; x += 20) c.lineTo(x, y + Math.sin(x * 0.012 + y) * 5); c.stroke() }
  const path = (dx, dy) => { c.beginPath(); SHEET.forEach(([x, y]) => c.lineTo(x + dx, y + dy)); c.closePath() }
  path(9, 12); c.fillStyle = "rgba(34,26,107,.35)"; c.fill()
  layOn(cv, sheet(font), SHEET)
  path(0, 0); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke()
}

/** Flattens the area inside the four corners into a page. */
export function flatten(photo, cv, corners) {
  const m = toQuad(PAGE.w * 2, PAGE.h * 2, corners); if (!m) return
  cv.width = PAGE.w * 2; cv.height = PAGE.h * 2
  const c = cv.getContext("2d"), out = c.createImageData(cv.width, cv.height)
  warp(photo.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, photo.width, photo.height), out, m)
  c.putImageData(out, 0, 0)
}
