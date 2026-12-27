// A walking grid made on demand: half-metre cells tested against the solid boxes the first time anyone asks,
// a Dijkstra flood out from a soldier to find every cell he can reach on his floor (and how far it is), and
// a path back that is pulled straight wherever a clear line allows. Used to get to cover round furniture.
import * as T from 'three'
const V = (x, y, z) => new T.Vector3(x, y, z)
const C = .5
const tA = V(), tB = V()

export class Nav {
  constructor(w) { this.w = w; this.cells = new Map() }
  key(ix, iz, iy) { return ix + ':' + iz + ':' + iy }
  // can a soldier stand in this cell on the floor at height y?
  walk(ix, iz, y) {
    const iy = Math.round(y * 2), k = this.key(ix, iz, iy)
    let v = this.cells.get(k)
    if (v === undefined) {
      const x = (ix + .5) * C, z = (iz + .5) * C, w = this.w
      const g = w.ground(x, z, y + .4, .7)
      let ok = Math.abs(g - y) < .45 && this.floorUnder(x, z, g)
      if (ok) { const p = V(x, g, z); w.noDoors = true; w.collide(p, .3, 1.6, .45); w.noDoors = false; ok = Math.hypot(p.x - x, p.z - z) < .06 }
      v = ok; this.cells.set(k, v)
    }
    return v
  }
  floorUnder(x, z, y) {
    for (const b of this.w.boxes) if (x >= b.min.x && x <= b.max.x && z >= b.min.z && z <= b.max.z && Math.abs(b.max.y - y) < .3) return true
    for (const r of this.w.ramps) if (x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) return true
    return false
  }
  // every reachable cell within max metres of p: Map key -> {d, prev, ix, iz}
  flood(p, max = 18) {
    const y = p.y, sx = Math.floor(p.x / C), sz = Math.floor(p.z / C)
    const out = new Map(), open = [[0, sx, sz, null]]
    const S2 = Math.SQRT2 * C
    while (open.length) {
      // small open lists: pick the nearest by a linear scan
      let bi = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[bi][0]) bi = i
      const [d, ix, iz, prev] = open[bi]; open[bi] = open[open.length - 1]; open.pop()
      const k = ix + ':' + iz
      if (out.has(k)) continue
      out.set(k, { d, prev, ix, iz })
      if (d > max || out.size > 2600) continue
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const nx = ix + dx, nz = iz + dz, nk = nx + ':' + nz
        if (out.has(nk) || !this.walk(nx, nz, y)) continue
        if (dx && dz && (!this.walk(ix + dx, iz, y) || !this.walk(ix, iz + dz, y))) continue
        open.push([d + (dx && dz ? S2 : C), nx, nz, k])
      }
    }
    return out
  }
  cellOf(p) { return Math.floor(p.x / C) + ':' + Math.floor(p.z / C) }
  // the path from the flood's start to point q, as world points, pulled straight
  path(fl, q, y) {
    let k = this.cellOf(q), n = fl.get(k); if (!n) return null
    const raw = []
    while (n) { raw.push(V((n.ix + .5) * C, y, (n.iz + .5) * C)); n = n.prev ? fl.get(n.prev) : null }
    raw.reverse(); raw[raw.length - 1] = q.clone()
    // string pulling: from each kept point jump to the furthest one still in clear sight at knee and chest height
    const out = [raw[0]]
    let i = 0
    while (i < raw.length - 1) {
      let j = raw.length - 1
      for (; j > i + 1; j--) if (this.clear(raw[i], raw[j])) break
      out.push(raw[j]); i = j
    }
    return out.slice(1)
  }
  clear(a, b) {
    const w = this.w
    // a corridor as wide as a body: test the centre line and both shoulders
    const d = V(b.x - a.x, 0, b.z - a.z).normalize(), s = V(-d.z, 0, d.x).multiplyScalar(.28)
    for (const o of [0, 1, -1]) for (const h of [.5, 1.3]) {
      tA.set(a.x + s.x * o, a.y + h, a.z + s.z * o); tB.set(b.x + s.x * o, b.y + h, b.z + s.z * o)
      w.noDoors = true; const ok = w.clear(tA, tB); w.noDoors = false
      if (!ok) return false
    }
    return true
  }
}
