/* Rules and the piece dealer. No drawing here, so the difficulty can be simulated (see tools/simulate.mjs). */
const N = 8;
const parse = rows => { const cells = []; rows.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === "#") cells.push([r, c]); })); return { cells, h: rows.length, w: rows[0].length }; };
const TIERS = {
  easy: [["#"], ["##"], ["#", "#"], ["###"], ["#", "#", "#"], ["##", "##"], ["##", "#."], ["##", ".#"], ["#.", "##"], [".#", "##"]],
  medium: [["####"], ["#", "#", "#", "#"], ["###", "###"], ["##", "##", "##"], ["###", ".#."], [".#.", "###"], ["#.", "##", "#."], [".#", "##", ".#"],
    ["#.", "#.", "##"], [".#", ".#", "##"], ["##", "#.", "#."], ["##", ".#", ".#"], ["#..", "###"], ["..#", "###"], ["###", "#.."], ["###", "..#"]],
  hard: [["#####"], ["#", "#", "#", "#", "#"], ["###", "###", "###"], ["#..", "#..", "###"], ["..#", "..#", "###"], ["###", "#..", "#.."], ["###", "..#", "..#"],
    [".##", "##."], ["##.", ".##"], ["#.", "##", ".#"], [".#", "##", "#."]],
};
const SHAPES = [];
for (const tier in TIERS) TIERS[tier].forEach(rows => SHAPES.push({ id: SHAPES.length, tier, ...parse(rows) }));
const BY_TIER = { easy: SHAPES.filter(s => s.tier === "easy"), medium: SHAPES.filter(s => s.tier === "medium"), hard: SHAPES.filter(s => s.tier === "hard") };

const fits = (g, s, r, c) => r >= 0 && c >= 0 && r + s.h <= N && c + s.w <= N && s.cells.every(([y, x]) => g[(r + y) * N + c + x] == null);
const fitsAnywhere = (g, s) => { for (let r = 0; r <= N - s.h; r++) for (let c = 0; c <= N - s.w; c++) if (fits(g, s, r, c)) return true; return false; };
function fullLines(g) {
  const rows = [], cols = [];
  for (let i = 0; i < N; i++) {
    let a = true, b = true;
    for (let j = 0; j < N; j++) { if (g[i * N + j] == null) a = false; if (g[j * N + i] == null) b = false; }
    if (a) rows.push(i); if (b) cols.push(i);
  }
  return { rows, cols, count: rows.length + cols.length };
}
/* Returns a new grid with the piece in it and any full lines removed. */
function drop(g, s, r, c, fruit) {
  const grid = g.slice(); s.cells.forEach(([y, x]) => { grid[(r + y) * N + c + x] = fruit; });
  const lines = fullLines(grid), cleared = new Map();
  lines.rows.forEach(y => { for (let x = 0; x < N; x++) cleared.set(y * N + x, grid[y * N + x]); });
  lines.cols.forEach(x => { for (let y = 0; y < N; y++) cleared.set(y * N + x, grid[y * N + x]); });
  cleared.forEach((_, i) => { grid[i] = null; });
  return { grid, lines, cleared };
}
const canClear = (g, s) => { for (let r = 0; r <= N - s.h; r++) for (let c = 0; c <= N - s.w; c++) if (fits(g, s, r, c) && drop(g, s, r, c, 0).lines.count) return true; return false; };

/* Is there some order and placement that uses every piece? */
function solvable(g, shapes) {
  let budget = 2500;
  const go = (grid, left) => {
    if (!left.length) return true;
    for (let i = 0; i < left.length; i++) {
      if (left.findIndex(s => s.id === left[i].id) !== i) continue;
      const s = left[i], rest = left.filter((_, k) => k !== i);
      for (let r = 0; r <= N - s.h; r++) for (let c = 0; c <= N - s.w; c++) {
        if (!fits(grid, s, r, c)) continue;
        if (--budget < 0) return false;
        if (go(drop(grid, s, r, c, 0).grid, rest)) return true;
      }
    }
    return false;
  };
  return go(g, shapes);
}

/* Difficulty: harder shapes creep in one glass at a time and level off at glass 12. */
function mix(level, fill) {
  const k = Math.min(1, (level - 1) / 11);
  let hard = 0.52 * k, medium = 0.30 + 0.14 * k;
  if (fill > 0.55) { hard *= 0.35 + 0.55 * k; medium *= 0.7 + 0.3 * k; }          // crowded crate: be kind
  return { hard, medium, easy: 1 - hard - medium };
}
function dealHand(g, level, rnd = Math.random) {
  const fill = g.filter(v => v != null).length / (N * N), m = mix(level, fill);
  const pick = a => a[Math.floor(rnd() * a.length)];
  const one = () => { const x = rnd(); return pick(x < m.hard ? BY_TIER.hard : x < m.hard + m.medium ? BY_TIER.medium : BY_TIER.easy); };
  const wantHelp = rnd() < Math.max(0.1, 0.9 - 0.08 * (level - 1));   // often include a piece that finishes a line now
  let backup = null;
  for (let t = 0; t < 40; t++) {
    const hand = [one(), one(), one()];
    if (hand[0].id === hand[1].id && hand[1].id === hand[2].id) continue;
    if (!solvable(g, hand)) continue;
    if (!wantHelp || hand.some(s => canClear(g, s))) return hand;
    backup = backup || hand;
  }
  if (backup) return backup;
  for (let t = 0; t < 60; t++) { const hand = [pick(BY_TIER.easy), pick(BY_TIER.easy), pick(BY_TIER.easy)]; if (solvable(g, hand)) return hand; }
  return [SHAPES[0], SHAPES[0], SHAPES[1]];
}
const glassSize = level => Math.min(136, 48 + 11 * (level - 1));      // pieces of fruit needed to fill a glass
if (typeof module !== "undefined") module.exports = { N, SHAPES, fits, fitsAnywhere, drop, dealHand, solvable, glassSize, mix };
