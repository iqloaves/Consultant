// Click-to-visit: the nurse walks there on their own. A grid path (A*) is
// planned around walls and furniture on the current floor (doors count as
// open), smoothed into straight runs, and followed by the player controller.
// Lifts are taken automatically between floors.

const CELL = 0.25, PAD = 0.2;

/** Plan a walkable path on one floor. Returns [{x,z}…] or null. */
export function findPath(reg, doorSet, y, from, to) {
  const minX = Math.min(from.x, to.x) - 14, maxX = Math.max(from.x, to.x) + 14;
  const minZ = Math.min(from.z, to.z) - 14, maxZ = Math.max(from.z, to.z) + 14;
  const W = Math.ceil((maxX - minX) / CELL), H = Math.ceil((maxZ - minZ) / CELL);
  if (W * H > 1200000) return null;
  const blocked = new Uint8Array(W * H);
  for (const c of reg.colliders) {
    if (doorSet.has(c) || !(c.y0 < y + 1.6 && c.y1 > y + 0.2)) continue;
    if (!c.on && !doorSet.has(c)) continue;
    const x0 = Math.max(0, Math.floor((c.minX - PAD - minX) / CELL)), x1 = Math.min(W - 1, Math.floor((c.maxX + PAD - minX) / CELL));
    const z0 = Math.max(0, Math.floor((c.minZ - PAD - minZ) / CELL)), z1 = Math.min(H - 1, Math.floor((c.maxZ + PAD - minZ) / CELL));
    if (x0 > x1 || z0 > z1) continue; // wholly outside the search area
    for (let j = z0; j <= z1; j++) blocked.fill(1, j * W + x0, j * W + x1 + 1);
  }
  const cellOf = (p) => [Math.min(W - 1, Math.max(0, Math.floor((p.x - minX) / CELL))), Math.min(H - 1, Math.max(0, Math.floor((p.z - minZ) / CELL)))];
  const free = ([i, j]) => { // nearest open cell (the bedside spot may touch the bed)
    if (!blocked[j * W + i]) return [i, j];
    for (let r = 1; r < 14; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
      const a = i + di, b = j + dj; if (a >= 0 && b >= 0 && a < W && b < H && !blocked[b * W + a]) return [a, b];
    }
    return null;
  };
  const s = free(cellOf(from)), g = free(cellOf(to));
  if (!s || !g) return null;
  // A* with a binary heap, 8 neighbours, no corner cutting
  const N = W * H, gS = new Float32Array(N).fill(Infinity), came = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
  const heap = []; const fS = new Float32Array(N);
  const push = (n) => { heap.push(n); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (fS[heap[p]] <= fS[n]) break; heap[i] = heap[p]; i = p; } heap[i] = n; };
  const pop = () => { const top = heap[0]; const last = heap.pop(); const n = heap.length; if (n) { let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i, mv = fS[last]; if (l < n && fS[heap[l]] < mv) { m = l; mv = fS[heap[l]]; } if (r < n && fS[heap[r]] < mv) m = r; if (m === i) break; heap[i] = heap[m]; i = m; } heap[i] = last; } return top; };
  const hx = (i, j) => { const dx = Math.abs(i - g[0]), dz = Math.abs(j - g[1]); return Math.max(dx, dz) + 0.414 * Math.min(dx, dz); };
  const start = s[1] * W + s[0], goal = g[1] * W + g[0];
  gS[start] = 0; fS[start] = hx(s[0], s[1]); push(start);
  let found = false;
  while (heap.length) {
    const n = pop(); if (closed[n]) continue; closed[n] = 1;
    if (n === goal) { found = true; break; }
    const i = n % W, j = (n / W) | 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue;
      const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= W || b >= H) continue;
      const m = b * W + a; if (blocked[m] || closed[m]) continue;
      if (di && dj && (blocked[j * W + a] || blocked[b * W + i])) continue;
      const ng = gS[n] + (di && dj ? 1.414 : 1);
      if (ng < gS[m]) { gS[m] = ng; came[m] = n; fS[m] = ng + hx(a, b); push(m); }
    }
  }
  if (!found) return null;
  const cells = []; for (let n = goal; n !== -1; n = came[n]) cells.push(n); cells.reverse();
  const pt = (n) => ({ x: minX + ((n % W) + 0.5) * CELL, z: minZ + (((n / W) | 0) + 0.5) * CELL });
  // string-pulling: keep a point only when the straight line to the next one is blocked
  const clear = (a, b) => {
    const A = pt(a), B = pt(b); const d = Math.hypot(B.x - A.x, B.z - A.z); const n = Math.ceil(d / (CELL * 0.5));
    for (let k = 1; k < n; k++) { const x = A.x + ((B.x - A.x) * k) / n, z = A.z + ((B.z - A.z) * k) / n; const [i, j] = cellOf({ x, z }); if (blocked[j * W + i]) return false; }
    return true;
  };
  const out = [pt(cells[0])]; let a = 0;
  while (a < cells.length - 1) { let b = cells.length - 1; while (b > a + 1 && !clear(cells[a], cells[b])) b--; out.push(pt(cells[b])); a = b; }
  out.push({ x: to.x, z: to.z });
  return out;
}
