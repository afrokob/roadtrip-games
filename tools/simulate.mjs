// node tools/simulate.mjs : plays Juicy Crate many times with a careful, an average and a careless player.
import { createRequire } from "module";
import { readFileSync } from "fs";
const mod = { exports: {} }; new Function("module", readFileSync(new URL("../juicy-crate/logic.js", import.meta.url), "utf8"))(mod);
const { N, fits, fitsAnywhere, drop, dealHand, solvable, glassSize } = mod.exports;
const holes = g => { let h = 0; for (let i = 0; i < 64; i++) if (g[i] == null) { const r = i >> 3, c = i & 7; let b = 0; if (r == 0 || g[i - 8] != null) b++; if (r == 7 || g[i + 8] != null) b++; if (c == 0 || g[i - 1] != null) b++; if (c == 7 || g[i + 1] != null) b++; h += b * b; } return h; };
function play(slip, max = 1500) {
  let g = Array(64).fill(null), level = 1, juice = 0, moves = 0, blend = 1, unsolv = 0; const at = {};
  for (;;) {
    let hand = dealHand(g, level); if (!solvable(g, hand)) unsolv++;
    while (hand.length) {
      const opts = [];
      hand.forEach((s, i) => { for (let r = 0; r <= N - s.h; r++) for (let c = 0; c <= N - s.w; c++) if (fits(g, s, r, c)) { const d = drop(g, s, r, c, 1); opts.push([d.lines.count * 14 - holes(d.grid) * .5 - d.grid.filter(v => v != null).length + Math.random() * slip, i, d]); } });
      if (!opts.length) {
        if (!blend) return { moves, level, at, unsolv };
        blend--; let b = null; for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const q = g.slice(); let k = 0; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { const i = (r + y) * 8 + c + x; if (q[i] != null) k++; q[i] = null; } const v = (hand.some(s => fitsAnywhere(q, s)) ? 50 : 0) + k; if (!b || v > b[0]) b = [v, q]; } g = b[1]; continue;
      }
      opts.sort((a, b) => b[0] - a[0]); const [, i, d] = opts[0]; hand.splice(i, 1); g = d.grid; moves++; juice += d.cleared.size;
      while (juice >= glassSize(level)) { juice -= glassSize(level); level++; blend = Math.min(3, blend + 1); at[level] = moves; }
      if (moves > max) return { moves, level, at, unsolv, capped: 1 };
    }
  }
}
for (const [name, slip] of [["careful", 2], ["average", 22], ["careless", 45], ["random", 400]]) {
  const t = Date.now(), R = Array.from({ length: 60 }, () => play(slip)), q = (k, p) => R.map(r => r[k]).sort((a, b) => a - b)[Math.floor(59 * p)];
  console.log(name.padEnd(9), "moves 10/50/90%:", q("moves", .1), q("moves", .5), q("moves", .9), " glass:", q("level", .1), q("level", .5), q("level", .9), " unsolvable hands:", R.reduce((a, r) => a + r.unsolv, 0), " capped", R.filter(r => r.capped).length, " ms/move", ((Date.now() - t) / R.reduce((a, r) => a + r.moves, 0)).toFixed(2));
}
