// Cover points, found once per map from the solid boxes: waist-high things (desks, crates, sofas, barricades)
// give points along each side to crouch behind and shoot over; tall narrow things (pillars, lockers, wall ends)
// give corner points to hide behind and lean out from. Enemies ask for the best point against a threat.
import * as T from 'three'
const V = (x, y, z) => new T.Vector3(x, y, z)

export function buildCover(w) {
  const pts = []
  const free = (x, y, z) => {
    const p = V(x, y, z); w.collide(p, .3, 1.6, .3)
    if (Math.hypot(p.x - x, p.z - z) > .04) return false
    if (Math.abs(w.ground(x, z, y + .3, .6) - y) > .2) return false
    for (const b of w.boxes) if (x >= b.min.x && x <= b.max.x && z >= b.min.z && z <= b.max.z && Math.abs(b.max.y - y) < .2) return true
    return false
  }
  for (const b of w.boxes) {
    const h = b.max.y - b.min.y, sx = b.max.x - b.min.x, sz = b.max.z - b.min.z, y = b.min.y
    if (sx < .25 && sz < .25) continue
    const low = h > .68 && h < 1.4 && Math.max(sx, sz) < 9, tall = h > 1.65 && Math.min(sx, sz) < 1.6 && Math.max(sx, sz) < 9
    if (!low && !tall) continue
    const c = V((b.min.x + b.max.x) / 2, y, (b.min.z + b.max.z) / 2)
    // the four faces: normal, the face's centre line, its half length and the axis along it
    for (const [nx, nz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const half = nx ? sz / 2 : sx / 2, off = (nx ? sx / 2 : sz / 2) + .5
      const along = nx ? V(0, 0, 1) : V(1, 0, 0)
      const n = V(nx, 0, nz)
      if (low) {
        const k = Math.max(1, Math.round(half * 2 / 1.1))
        for (let i = 0; i < k; i++) {
          const s = -half + (i + .5) * half * 2 / k
          const p = c.clone().addScaledVector(n, off).addScaledVector(along, s)
          if (free(p.x, y, p.z)) pts.push({ p, n, low: true, h, y })
        }
      } else {
        for (const sd of [-1, 1]) {
          const p = c.clone().addScaledVector(n, off - .1).addScaledVector(along, sd * Math.max(0, half - .25))
          const lean = along.clone().multiplyScalar(sd)
          const lp = p.clone().addScaledVector(lean, half > .3 ? .75 : .7)
          if (free(p.x, y, p.z) && free(lp.x, y, lp.z)) pts.push({ p, n, low: false, lean: lp, h, y })
        }
      }
    }
  }
  return pts
}

const tmpA = V(), tmpB = V()
// is cover point c good against a threat at eye position t? (the box is between, hidden low, can shoot from it)
export function protects(w, c, t) {
  const dx = t.x - c.p.x, dz = t.z - c.p.z, d = Math.hypot(dx, dz)
  if (d < 3.5) return false
  if ((c.n.x * dx + c.n.z * dz) / d > -.25) return false
  if (c.low) {
    if (w.clear(tmpA.copy(c.p).setY(c.y + .95), t)) return false
    return w.clear(tmpB.copy(c.p).setY(c.y + 1.5), t)
  }
  if (w.clear(tmpA.copy(c.p).setY(c.y + 1.4), t)) return false
  return w.clear(tmpB.copy(c.lean).setY(c.y + 1.45), t)
}

// best free cover for soldier s against threat t, reached by walking (nav). o: { flank: point the soldier came
// from (flankers swing away from that line), max: walking distance, closer: must end nearer than this, range }
export function pick(w, nav, pts, s, t, o = {}) {
  const sp = s.g.position, max = o.max ?? 13
  const fl = nav.flood(sp, max)
  let best = null, bs = 1e9
  for (const c of pts) {
    if (c.taken && c.taken !== s && !c.taken.dead) continue
    if (Math.abs(c.y - sp.y) > .5 || c.bad === s) continue
    const n = fl.get(nav.cellOf(c.p)); if (!n) continue
    const dm = n.d; if (dm > max) continue
    const dt = Math.hypot(c.p.x - t.x, c.p.z - t.z); if (dt > 32) continue
    let score = dm + Math.abs(dt - (o.range ?? 11)) * .35 + (c.low ? 0 : .6)
    if (o.flank) {
      const a = Math.atan2(c.p.x - t.x, c.p.z - t.z), b = Math.atan2(o.flank.x - t.x, o.flank.z - t.z)
      const da = Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))
      if (da < .7 || dt > 16) continue
      score -= da * 6
    }
    if (o.closer && dt > o.closer - 1.5) continue
    if (score >= bs) continue
    if (!protects(w, c, t)) continue
    best = c; bs = score
  }
  if (best) best.path = nav.path(fl, best.p, sp.y)
  return best
}
