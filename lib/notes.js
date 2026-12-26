import { layOn, PAGE } from "./scan"

/* The photo in the SnapFold page's scanner: a page of handwritten notes on a study desk. */

export const SHOT = { w: 540, h: 640 }
/** Where the paper's corners sit in the photo: top left, top right, bottom right, bottom left. */
export const PAPER = [[150, 92], [438, 62], [494, 540], [70, 578]]

const PEN = "#1d2f8f"

function notes(hand) {
  const cv = document.createElement("canvas"), c = cv.getContext("2d")
  cv.width = PAGE.w * 2; cv.height = PAGE.h * 2; c.scale(2, 2)
  c.fillStyle = "#fffef8"; c.fillRect(0, 0, PAGE.w, PAGE.h)
  c.lineWidth = 0.8; c.strokeStyle = "#a9cfe8"
  for (let y = 58; y < PAGE.h; y += 19) { c.beginPath(); c.moveTo(0, y); c.lineTo(PAGE.w, y); c.stroke() }
  c.strokeStyle = "#ec8f98"; c.lineWidth = 1; c.beginPath(); c.moveTo(46, 0); c.lineTo(46, PAGE.h); c.stroke()
  const write = (t, x, y, size = 15) => { c.font = `400 ${size}px ${hand}`; c.fillText(t, x, y) }
  c.fillStyle = PEN; c.strokeStyle = PEN; c.lineCap = "round"; c.lineWidth = 1.4
  write("Physics notes", 58, 37, 25)
  c.beginPath(); c.moveTo(58, 45); c.quadraticCurveTo(120, 42, 206, 46); c.stroke()
  ;["Simple pendulum", "1. Tie the bob, measure length L", "2. Pull it aside a little, let go", "3. Time 20 swings, divide by 20"].forEach((t, i) => write(t, 58, 72 + i * 19))
  write("T = 2\u03c0", 62, 171, 20); write("L", 143, 159, 15); write("g", 143, 178, 15)
  c.beginPath(); c.moveTo(125, 166); c.lineTo(130, 178); c.lineTo(136, 145); c.lineTo(159, 144); c.moveTo(139, 163.5); c.lineTo(157, 163); c.stroke()
  c.strokeStyle = "#c3322f"; c.lineWidth = 1.6; c.strokeRect(54, 139, 114, 45); c.strokeStyle = PEN; c.lineWidth = 1.5
  // the pendulum
  c.beginPath(); c.moveTo(130, 212); c.lineTo(236, 211); for (let x = 134; x < 234; x += 10) { c.moveTo(x, 211); c.lineTo(x + 7, 203) } c.stroke()
  c.beginPath(); c.moveTo(183, 212); c.lineTo(228, 318); c.stroke()
  c.setLineDash([4, 4]); c.beginPath(); c.moveTo(183, 212); c.lineTo(183, 328); c.moveTo(183, 212); c.lineTo(138, 318); c.moveTo(138, 326); c.quadraticCurveTo(183, 350, 228, 326); c.stroke(); c.setLineDash([])
  c.beginPath(); c.arc(231, 326, 9, 0, 7); c.fill(); c.beginPath(); c.arc(183, 212, 34, 1.18, Math.PI / 2); c.stroke()
  write("L", 216, 268, 17); write("bob", 246, 333); write("mean", 166, 362, 13)
  write("g = 9.8", 60, 262, 17); write("m/s", 118, 262, 13); write("2", 137, 255, 9)
  write("Test on Friday!", 58, 388, 16)
  return c.getImageData(0, 0, cv.width, cv.height)
}

/** Paints the photo: a wooden desk, a pencil, a shadow, and the page lying across it. */
export function photograph(cv, hand) {
  const c = cv.getContext("2d", { willReadFrequently: true }), { w, h } = SHOT
  cv.width = w; cv.height = h
  const wood = c.createLinearGradient(0, 0, w, h); wood.addColorStop(0, "#8d5b38"); wood.addColorStop(1, "#5c361f")
  c.fillStyle = wood; c.fillRect(0, 0, w, h)
  for (let i = 0; i < 90; i++) {
    const y = (i * 37.7) % h, a = 0.05 + ((i * 13) % 7) / 60
    c.strokeStyle = i % 3 ? `rgba(48,24,10,${a})` : `rgba(255,214,170,${a * 0.6})`; c.lineWidth = 0.6 + (i % 4) * 0.7
    c.beginPath(); for (let x = 0; x <= w; x += 18) c.lineTo(x, y + Math.sin(x * 0.009 + i) * 7 + Math.sin(x * 0.03 + i * 2) * 1.6); c.stroke()
  }
  c.fillStyle = "rgba(30,14,4,.6)"; for (const y of [212, 431]) c.fillRect(0, y, w, 2.5)
  const path = () => { c.beginPath(); PAPER.forEach(([x, y]) => c.lineTo(x, y)); c.closePath() }
  c.save(); c.shadowColor = "rgba(20,8,0,.75)"; c.shadowBlur = 26; c.shadowOffsetX = 12; c.shadowOffsetY = 16; c.fillStyle = "#e9e4d6"; path(); c.fill(); c.restore()
  layOn(cv, notes(hand), PAPER)
  const light = c.createLinearGradient(80, 60, 500, 600); light.addColorStop(0, "rgba(255,244,214,.05)"); light.addColorStop(1, "rgba(38,26,24,.26)")
  c.fillStyle = light; path(); c.fill()
  // a pencil, so the desk is somebody's
  c.save(); c.translate(34, 180); c.rotate(1.43); c.shadowColor = "rgba(20,8,0,.6)"; c.shadowBlur = 9; c.shadowOffsetY = 6
  c.fillStyle = "#e8b21f"; c.fillRect(0, -7, 230, 14); c.shadowColor = "transparent"; c.fillStyle = "#c78e0c"; c.fillRect(0, 2, 230, 5); c.fillStyle = "#f3cb55"; c.fillRect(0, -7, 230, 4)
  c.fillStyle = "#e7c79c"; c.beginPath(); c.moveTo(230, -7); c.lineTo(256, 0); c.lineTo(230, 7); c.fill(); c.fillStyle = "#26282e"; c.beginPath(); c.moveTo(248, -2.2); c.lineTo(256, 0); c.lineTo(248, 2.2); c.fill()
  c.fillStyle = "#b9bfc9"; c.fillRect(-12, -7, 13, 14); c.fillStyle = "#e07a80"; c.beginPath(); c.roundRect(-28, -7, 17, 14, 5); c.fill(); c.restore()
}
