/*
 * A Super Over of CricDeck, by the game's own rules: six cards each, one point a round, ties go in the pot,
 * and if it is level after six rounds the next point wins. Made-up practice cards, no real players.
 */
export const STATS = [
  ["matches", "Matches"], ["runs", "Career runs"], ["average", "Batting average"], ["strike", "Strike rate"], ["hundreds", "Centuries"], ["wickets", "Wickets"],
]
const make = (name, role, art, rating, ...n) => ({ name, role, art, rating, stats: Object.fromEntries(STATS.map(([k], i) => [k, n[i]])) })
export const CARDS = [
  make("The Opener", "Batter", "batter", 91, 214, 8940, 44.2, 88.4, 21, 3),
  make("The Anchor", "Batter", "batter", 94, 268, 10120, 49.8, 71.5, 28, 1),
  make("The Finisher", "Batter", "batter", 90, 190, 5230, 41.6, 134.2, 4, 0),
  make("The Big Hitter", "Batter", "batter", 87, 122, 3180, 29.5, 158.7, 3, 12),
  make("The Captain", "All-rounder", "allrounder", 95, 305, 7460, 36.1, 90.3, 9, 214),
  make("The All-rounder", "All-rounder", "allrounder", 92, 241, 5980, 33.7, 104.8, 6, 268),
  make("The Keeper", "Keeper", "keeper", 89, 226, 6110, 37.9, 92.6, 7, 0),
  make("The Quick", "Fast bowler", "quick", 92, 171, 940, 11.2, 84.5, 0, 402),
  make("The Swing Bowler", "Fast bowler", "quick", 93, 198, 1260, 13.8, 66.1, 0, 455),
  make("The Leg Spinner", "Spinner", "spinner", 95, 184, 1120, 12.4, 97.3, 0, 511),
  make("The Off Spinner", "Spinner", "spinner", 92, 233, 2890, 22.6, 69.9, 1, 478),
  make("The Nightwatchman", "Fast bowler", "quick", 85, 88, 610, 14.9, 42, 0, 176),
]
export const ROUNDS = 6
export const show = (key, n) => (key === "average" || key === "strike" ? n.toFixed(1) : n.toLocaleString("en-IN"))
export const label = Object.fromEntries(STATS)
/** How strong a number is among all the cards, from 0 to 1. This is all the computer knows. */
export const strength = (key, n) => CARDS.filter((c) => c.stats[key] < n).length / (CARDS.length - 1)

const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
/* the first match is always the same, so that the page looks the same before and after it wakes up */
const FIRST = [0, 7, 4, 3, 9, 1, 8, 6, 11, 5, 2, 10]

export function newMatch(first = false) {
  const deck = first ? FIRST : shuffle(CARDS.map((_, i) => i))
  return { mine: deck.slice(0, 6), theirs: deck.slice(6), round: 1, pot: 0, me: 0, cpu: 0, caller: "me", phase: "call", stat: null, winner: null }
}

export const cards = (m) => [CARDS[m.mine[0]], CARDS[m.theirs[0]]]

export function call(m, stat) {
  if (m.phase !== "call") return m
  const [a, b] = cards(m), x = a.stats[stat], y = b.stats[stat], worth = 1 + m.pot
  const winner = x > y ? "me" : y > x ? "cpu" : null
  return { ...m, phase: "shown", stat, winner, worth, me: m.me + (winner === "me" ? worth : 0), cpu: m.cpu + (winner === "cpu" ? worth : 0), pot: winner ? 0 : m.pot + 1 }
}

export const isOver = (m) => m.phase === "shown" && m.round >= ROUNDS && m.me !== m.cpu

export function next(m) {
  if (m.phase !== "shown") return m
  if (isOver(m)) return { ...m, phase: "over" }
  let mine = m.mine.slice(1), theirs = m.theirs.slice(1)
  if (!mine.length) { const used = [m.mine[0], m.theirs[0]], fresh = shuffle(CARDS.map((_, i) => i).filter((i) => !used.includes(i))); mine = [fresh[0]]; theirs = [fresh[1]] }
  return { ...m, mine, theirs, round: m.round + 1, caller: m.winner || m.caller, phase: "call", stat: null, winner: null }
}

/** The computer calls its strongest number, and now and then its second. It never looks at your card. */
export function cpuCall(m) {
  const mine = cards(m)[1].stats, best = STATS.map(([k]) => k).sort((a, b) => strength(b, mine[b]) - strength(a, mine[a]))
  return best[Math.random() < 0.78 ? 0 : 1]
}
