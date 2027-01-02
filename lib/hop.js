/*
 * The rules of Hop to 13, the same as in the game (scripts/solver.gd), for the puzzles on its page.
 * A board is 5 by 5, squares 0 to 24. "nums" is square -> number.
 */
export const SIDE = 5
export const GOAL = 13
const HOPS = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]
const WAYS = [[0, -1], [0, 1], [-1, 0], [1, 0]]
const inside = (x, y) => x >= 0 && y >= 0 && x < SIDE && y < SIDE

/* Three boards of the game: levels 3, 1 and 34. */
export const PUZZLES = [
  { limit: 4, start: 1, n: 6, star: 22, nums: { 3: 5, 18: 3, 7: 8, 2: 4, 11: 7 } },
  { limit: 5, start: 15, n: 2, star: 0, nums: { 18: 5, 7: 6, 4: 4, 21: 3, 24: 8, 14: 9 } },
  { limit: 5, start: 17, n: 2, star: 9, nums: { 18: 2, 21: 7, 13: 1, 15: 6, 14: 2, 12: 1, 5: 3 } },
]

/** Where he can go: an L with an odd total, straight up to the next number with an even one. */
export function moves({ here, total, nums }) {
  const x = here % SIDE, y = Math.floor(here / SIDE), found = []
  if (total % 2) {
    for (const [a, b] of HOPS) if (inside(x + a, y + b)) found.push((y + b) * SIDE + x + a)
  } else {
    for (const [a, b] of WAYS) {
      for (let i = x + a, j = y + b; inside(i, j); i += a, j += b) {
        found.push(j * SIDE + i)
        if (nums[j * SIDE + i] !== undefined) break
      }
    }
  }
  return found
}

/** One move, without looking at how many are left. */
function step(at, square) {
  const nums = { ...at.nums }, take = nums[square] ?? 0
  delete nums[square]
  return { here: square, total: at.total + take, nums }
}

/** The squares of the shortest way to win in so many moves, or null. */
export function solve(at, star, left) {
  let edge = [{ at, way: [] }]
  const seen = new Set()
  for (let n = 0; n < left; n++) {
    const next = []
    for (const one of edge) {
      for (const square of moves(one.at)) {
        const to = step(one.at, square), way = [...one.way, square]
        if (to.total > GOAL) continue
        if (square === star && to.total === GOAL) return way
        const key = `${square}|${Object.keys(to.nums).join()}`
        if (seen.has(key)) continue
        seen.add(key)
        next.push({ at: to, way })
      }
    }
    edge = next
  }
  return null
}

export function begin(index) {
  const p = PUZZLES[index]
  return { index, here: p.start, total: p.n, nums: p.nums, left: p.limit, end: null, before: null, hint: null }
}

export function go(game, square) {
  if (game.end || !moves(game).includes(square)) return game
  const to = { ...game, ...step(game, square), left: game.left - 1, before: game, hint: null }
  if (square === PUZZLES[game.index].star && to.total === GOAL) to.end = "won"
  else if (to.total > GOAL) to.end = "over"
  else if (to.left === 0) to.end = "out"
  return to
}

/** Shows the next square. If he can not win any more, it says so. */
export function help(game) {
  if (game.end) return game
  const way = solve(game, PUZZLES[game.index].star, game.left)
  return { ...game, hint: way ? way[0] : "back" }
}
