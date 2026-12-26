// Doors, glass and supply: the parts of a level you can use or break.
// Doors: every leaf hung in a real doorway opens with E (X on the pad, USE on touch) and can be kicked in with
// V (right stick click, KICK on touch): two kicks for a solid metal door, one for a weak wooden one. A door kicked
// in swings hard against the wall and stuns anyone close behind it. Soldiers push doors open as they walk through.
// Glass: every pane breaks when a round, a blast or a rifle butt goes through it, and falls as shards.
// Ammo crates: placed near the start and along the objectives; walk up to one to refill magazines and grenades.
import * as T from 'three'
import * as A from './audio.js'
import { SPECS } from './weapons.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
const inside = (p, b) => p.x > b.min.x && p.x < b.max.x && p.y > b.min.y && p.y < b.max.y && p.z > b.min.z && p.z < b.max.z
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)

export class Breach {
  constructor(G) { this.G = G; this.doors = []; this.crates = []; this.t = 0 }

  // ------------------------------------------------------------------------------------- set up for a new map
  setup(w, map) {
    this.w = w; this.doors = []; this.crates = []
    for (const d of w.doorList || []) {
      const ctr = d.dir === 'x' ? V(d.at, d.y0 + 1, d.c) : V(d.c, d.y0 + 1, d.at)
      // a leaf fixed on a solid wall is only dressing: leave it shut and still
      if (w.boxes.some(b => !b.thin && inside(ctr, b))) continue
      const shut = Math.abs(d.open) < .35
      const D = { ...d, ctr, ang: shut ? 0 : d.open, target: shut ? 0 : d.open, hp: d.weak ? 1 : 2, open: !shut, box: null, base: d.base ?? (d.dir === 'x' ? 0 : -Math.PI / 2), sg: d.sg ?? 1, shake: 0, rate: 4 }
      if (shut) this.shut(D)
      this.pose(D)
      this.doors.push(D)
    }
    for (const D of this.doors) if (D.pair) D.mate = this.doors.find(E => E !== D && E.pair === D.pair) || null
    this.placeCrates(w, map)
  }
  pose(D) { D.mesh.rotation.y = D.base - (D.ang + Math.sin(this.t * 70) * .035 * D.shake) * D.sg }
  shut(D) {
    const t = .07, w = this.w
    D.box = D.dir === 'x' ? w.solid(D.at - D.wd / 2, D.y0, D.c - t, D.at + D.wd / 2, D.y0 + D.ht, D.c + t) : w.solid(D.c - t, D.y0, D.at - D.wd / 2, D.c + t, D.y0 + D.ht, D.at + D.wd / 2)
    D.box.door = D; D.open = false; D.target = 0; D.rate = 4
  }
  // swing it away from whoever opened it; kicked doors slam open
  swing(D, from, kick) {
    if (D.box) { const i = this.w.boxes.indexOf(D.box); if (i >= 0) this.w.boxes.splice(i, 1); D.box = null }
    const s = D.dir === 'x' ? (from.z < D.c ? 1 : -1) : (from.x > D.c ? 1 : -1)
    D.target = s * (kick ? 1.9 : 1.55); D.open = true; D.rate = kick ? 16 : 4
  }

  // ------------------------------------------------------------------------------------- the player's actions
  // the door in front of you, within reach
  near(P, reach = 1.7) {
    let best = null, bs = 1e9
    for (const D of this.doors) {
      if (Math.abs(P.pos.y - D.y0) > 1) continue
      const d = flat(P.pos, D.ctr); if (d > reach) continue
      const to = V(D.ctr.x - P.pos.x, 0, D.ctr.z - P.pos.z).normalize(), f = V(P.fwd.x, 0, P.fwd.z).normalize()
      if (d > .7 && to.dot(f) < .45) continue
      const s = d - to.dot(f); if (s < bs) { bs = s; best = D }
    }
    return best
  }
  // E / X: open a shut door, or close an open one if nobody is standing in it
  use(P) {
    const D = this.near(P); if (!D) return false
    if (!D.open) { this.swing(D, P.pos); if (D.mate && !D.mate.open) this.swing(D.mate, P.pos); A.play('door-open', { pos: D.ctr, vol: .9, vary: .08 }) }
    else {
      const G = this.G, busy = [...G.enemies, ...G.allies].some(s => !s.dead && flat(s.g.position, D.ctr) < 1.1) || flat(P.pos, D.ctr) < .75
      if (busy) return true
      this.shut(D); if (D.mate && D.mate.open) this.shut(D.mate); A.play('door-open', { pos: D.ctr, vol: .7, rate: 1.25, vary: .05 })
    }
    return true
  }
  // V / right stick: kick the door in front of you. Returns true if there was a door to kick.
  kick(P) {
    const D = this.near(P, 1.6); if (!D || D.open) return false
    const G = this.G
    P.jolt = (P.jolt || 0) + .8
    D.hp--; if (D.mate) D.mate.hp = D.hp
    G.alertNear(D.ctr, 14)
    if (D.hp > 0) { D.shake = 1; if (D.mate) D.mate.shake = 1; A.play('kick', { pos: D.ctr, vol: 1.2, vary: .08 }); return true }
    this.swing(D, P.pos, true); if (D.mate && !D.mate.open) this.swing(D.mate, P.pos, true)
    A.play('door-burst', { pos: D.ctr, vol: 1.3, vary: .05 })
    // splinters, and anyone just behind it is knocked off balance for a moment
    const n = D.dir === 'x' ? V(0, 0, P.pos.z < D.c ? 1 : -1) : V(P.pos.x < D.c ? 1 : -1, 0, 0)
    for (let i = 0; i < 3; i++) G.fx.impact(D.ctr.clone().add(V((Math.random() - .5) * .6, (Math.random() - .3) * .8, (Math.random() - .5) * .6)), n, false)
    for (const e of G.enemies) if (!e.dead && Math.abs(e.g.position.y - D.y0) < 1 && flat(e.g.position, D.ctr) < 4.5) { e.stun = Math.max(e.stun || 0, 1.4); e.alert = 1; e.react = Math.max(e.react || 0, .9) }
    return true
  }

  // ------------------------------------------------------------------------------------- glass
  // every pane a ray passes through before maxT; returns how many broke
  shootGlass(o, d, maxT) {
    let n = 0
    for (const g of this.w.windows) {
      if (!g.visible) continue
      const nn = V(0, 0, 1).applyQuaternion(g.quaternion), den = d.dot(nn)
      if (Math.abs(den) < 1e-4) continue
      const t = g.position.clone().sub(o).dot(nn) / den
      if (t < 0 || t > maxT) continue
      const q = o.clone().addScaledVector(d, t).sub(g.position), u = V(1, 0, 0).applyQuaternion(g.quaternion)
      const pw = g.geometry.parameters
      if (Math.abs(q.dot(u)) > pw.width / 2 + .02 || Math.abs(q.y) > pw.height / 2 + .02) continue
      this.breakPane(g, d); n++
    }
    return n
  }
  breakPane(g, dir) {
    if (!g.visible) return
    g.visible = false
    A.play(Math.random() < .5 ? 'glass' : 'glass2', { pos: g.position, vol: .9, vary: .12 })
    this.G.fx.shatter(g, dir || V(0, 0, 0), this.w)
  }
  // a blast takes out every pane within r
  blast(p, r) { for (const g of this.w.windows) if (g.visible && g.position.distanceTo(p) < r) this.breakPane(g, g.position.clone().sub(p).normalize()) }

  // ------------------------------------------------------------------------------------- ammo crates
  placeCrates(w, map) {
    const G = this.G, want = []
    const sp = map.spawn.p, f = V(-Math.sin(map.spawn.yaw), 0, -Math.cos(map.spawn.yaw))
    want.push(sp.clone().addScaledVector(f, 3.5))
    for (const ob of map.objectives) {
      if (ob.reach && !ob.trap) { const r = ob.reach; want.push(V((r[0] + r[2]) / 2, ob.y ?? 0, (r[1] + r[3]) / 2)) }
      if (ob.clear && ob.clear !== true) {
        const es = map.enemies.filter(e => ob.clear.includes(e.group)); if (!es.length) continue
        const c = V(); for (const e of es) c.add(e.p); c.divideScalar(es.length)
        // the crate sits on the near side of the fight, towards where you come from
        const y = es[0].p.y; c.y = y; want.push(c.lerp(sp.clone().setY(y), .25))
      }
    }
    const free = (x, y, z) => {
      const p = V(x, y, z); w.collide(p, .6, 1.2, .3)
      if (flat(p, V(x, 0, z)) > .03) return false
      if (Math.abs(w.ground(x, z, y + .3, .6) - y) > .15) return false
      return w.boxes.some(b => x >= b.min.x && x <= b.max.x && z >= b.min.z && z <= b.max.z && Math.abs(b.max.y - y) < .2)
    }
    // the rough line the player walks (spawn, then each place to reach): crates stay clear of it
    const route = [sp.clone()]
    for (const ob of map.objectives) if (ob.reach) { const r = ob.reach; route.push(V((r[0] + r[2]) / 2, ob.y ?? 0, (r[1] + r[3]) / 2)) }
    const onRoute = (x, y, z) => {
      for (let i = 0; i < route.length - 1; i++) {
        const a = route[i], b = route[i + 1]; if (Math.abs(y - a.y) > 1.5 && Math.abs(y - b.y) > 1.5) continue
        const abx = b.x - a.x, abz = b.z - a.z, L2 = abx * abx + abz * abz || 1, t = Math.max(0, Math.min(1, ((x - a.x) * abx + (z - a.z) * abz) / L2))
        if (Math.hypot(a.x + abx * t - x, a.z + abz * t - z) < 1.6) return true
      }
      return false
    }
    for (const c of want) {
      if (this.crates.some(k => k.p.distanceTo(c) < 12)) continue
      // the best free spot within 4.5 m: up against a wall or cover, never in the middle of the way
      let spot = null, bs = 1e9
      for (const r of [1.4, 2, 2.7, 3.5, 4.5, 5.5]) for (let k = 0; k < 16; k++) {
        const a = k / 16 * Math.PI * 2 + r, x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r
        const y = w.ground(x, z, c.y + .4, .7)
        if (Math.abs(y - c.y) > .3 || !free(x, y, z)) continue
        if (onRoute(x, y, z)) continue
        // never in or by a doorway
        if (w.doorways.some(d => Math.abs(d.y - y) < 1 && Math.hypot((d.dir === 'x' ? d.at : d.c) - x, (d.dir === 'x' ? d.c : d.at) - z) < d.w / 2 + 1.3)) continue
        const wall = w.boxes.some(b => b.max.y > y + 1 && b.min.y < y + .5 && x > b.min.x - .75 && x < b.max.x + .75 && z > b.min.z - .75 && z < b.max.z + .75)
        const sc = (wall ? 0 : 4) + r * .3
        if (sc < bs) { bs = sc; spot = V(x, y, z) }
      }
      if (!spot) continue
      const m = crateMesh(); m.position.copy(spot); m.rotation.y = Math.random() * Math.PI; w.add(m)
      const b = w.solid(spot.x - .42, spot.y, spot.z - .42, spot.x + .42, spot.y + .5, spot.z + .42)
      this.crates.push({ p: spot, m, b, cool: 0 })
      if (this.crates.length >= 5) break
    }
  }
  // stand by a crate to top up: full reserves for both guns, frags and flashbangs back to three
  resupply(P, W, ui) {
    for (const c of this.crates) {
      c.cool -= 1 / 60
      if (flat(P.pos, c.p) > 1.35 || Math.abs(P.pos.y - c.p.y) > 1 || c.cool > 0) continue
      const st = W.state, need = st.carbine.reserve < SPECS.carbine.reserve || st.pistol.reserve < SPECS.pistol.reserve || P.kit.frag < 3 || P.kit.flash < 3 || (P.kit.smoke ?? 2) < 2
      if (!need) continue
      st.carbine.reserve = SPECS.carbine.reserve; st.pistol.reserve = SPECS.pistol.reserve; P.kit.frag = 3; P.kit.flash = 3; P.kit.smoke = 2
      c.cool = 2
      A.play('ammo', { pos: c.p, vol: 1.1, vary: .05 })
      ui.toast?.('Ammo and grenades topped up')
      return true
    }
    return false
  }

  // ------------------------------------------------------------------------------------- per frame
  update(dt) {
    this.t += dt
    const G = this.G
    for (const D of this.doors) {
      D.ang += (D.target - D.ang) * Math.min(1, dt * D.rate)
      D.shake = Math.max(0, D.shake - dt * 3)
      this.pose(D)
      // soldiers push doors open as they come through
      if (!D.open) for (const s of [...G.enemies, ...G.allies]) {
        if (s.dead || Math.abs(s.g.position.y - D.y0) > 1 || flat(s.g.position, D.ctr) > 1.05) continue
        this.swing(D, s.g.position); if (D.mate && !D.mate.open) this.swing(D.mate, s.g.position); A.play('door-open', { pos: D.ctr, vol: .8, vary: .08 }); break
      }
    }
  }
}

// a green wooden ammunition crate with rope handles and a stencil
let crateParts = null
function crateMesh() {
  if (!crateParts) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d')
    x.fillStyle = '#2a301c'; x.fillRect(0, 0, 256, 128)
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '120,130,90'},${Math.random() * .08})`; x.fillRect(Math.random() * 256, Math.random() * 128, 1 + Math.random() * 6, 1) }
    for (let y = 0; y < 128; y += 32) { x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, y, 256, 2) }
    x.fillStyle = 'rgba(226,214,170,.9)'; x.font = 'bold 34px monospace'; x.textAlign = 'center'; x.fillText('7.62 MM', 128, 54); x.font = 'bold 18px monospace'; x.fillText('CTG BALL  M80  480', 128, 84); x.fillText('LOT TB-17', 128, 106)
    const side = new T.CanvasTexture(c); side.colorSpace = T.SRGBColorSpace; side.anisotropy = 4
    const wood = new T.MeshStandardMaterial({ map: side, roughness: .82 }), plain = new T.MeshStandardMaterial({ color: 0x1f2414, roughness: .85 })
    const metal = new T.MeshStandardMaterial({ color: 0x4a4a44, roughness: .45, metalness: .8 }), rope = new T.MeshStandardMaterial({ color: 0x6b5f48, roughness: 1 })
    crateParts = { wood, plain, metal, rope }
  }
  const P = crateParts, g = new T.Group()
  const body = new T.Mesh(new T.BoxGeometry(.84, .42, .5), [P.plain, P.plain, P.plain, P.plain, P.wood, P.wood]); body.position.y = .21; g.add(body)
  const lid = new T.Mesh(new T.BoxGeometry(.88, .07, .54), P.plain); lid.position.y = .455; g.add(lid)
  for (const sx of [-1, 1]) {
    const band = new T.Mesh(new T.BoxGeometry(.04, .44, .52), P.metal); band.position.set(sx * .3, .22, 0); g.add(band)
    const h = new T.Mesh(new T.TorusGeometry(.06, .012, 6, 12, Math.PI), P.rope); h.position.set(sx * .43, .3, 0); h.rotation.set(0, Math.PI / 2, Math.PI); g.add(h)
    const latch = new T.Mesh(new T.BoxGeometry(.06, .08, .02), P.metal); latch.position.set(sx * .18, .4, .26); g.add(latch)
  }
  // a second, opened box on top, with magazines showing
  const top = new T.Mesh(new T.BoxGeometry(.4, .16, .3), P.plain); top.position.set(-.12, .57, 0); top.rotation.y = .3; g.add(top)
  for (let i = 0; i < 4; i++) { const mg = new T.Mesh(new T.BoxGeometry(.03, .14, .09), P.metal); mg.position.set(-.24 + i * .06, .66, .02); mg.rotation.y = .3; g.add(mg) }
  g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true } })
  return g
}
