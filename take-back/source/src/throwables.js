// Grenades and flashbangs: thrown from the hand with a lob, bounce off walls and floors, roll to a stop and go
// off. Frags hurt everyone in sight of the blast (your own team excepted), flashbangs blind and deafen anyone
// looking at them for a few seconds, you included if you are careless with them.
import * as T from 'three'
import * as A from './audio.js'
import { glowTex } from './kit.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
const GRAV = 13

let geo
function models() {
  if (geo) return geo
  const olive = new T.MeshStandardMaterial({ color: 0x3c4430, roughness: .6, metalness: .3 })
  const steel = new T.MeshStandardMaterial({ color: 0x8a8c88, roughness: .35, metalness: .9 })
  const grey = new T.MeshStandardMaterial({ color: 0x55595a, roughness: .5, metalness: .5 })
  const frag = new T.Group()
  const body = new T.Mesh(new T.SphereGeometry(.034, 14, 10), olive); body.scale.set(1, 1.15, 1); frag.add(body)
  const top = new T.Mesh(new T.CylinderGeometry(.012, .014, .02, 10), steel); top.position.y = .042; frag.add(top)
  const spoon = new T.Mesh(new T.BoxGeometry(.012, .07, .006), steel); spoon.position.set(.022, .02, 0); spoon.rotation.z = -.25; frag.add(spoon)
  const bang = new T.Group()
  const can = new T.Mesh(new T.CylinderGeometry(.026, .026, .12, 14), grey); bang.add(can)
  for (const y of [-.035, 0, .035]) { const r = new T.Mesh(new T.TorusGeometry(.0265, .003, 4, 14), steel); r.rotation.x = Math.PI / 2; r.position.y = y; bang.add(r) }
  const cap = new T.Mesh(new T.CylinderGeometry(.014, .016, .02, 10), steel); cap.position.y = .07; bang.add(cap)
  for (const g of [frag, bang]) g.traverse(o => { if (o.isMesh) o.castShadow = true })
  return (geo = { frag, bang })
}

export class Throwables {
  constructor(G, scene) {
    this.G = G; this.scene = scene; this.live = []; this.fx = []
    this.glowMat = new T.SpriteMaterial({ map: glowTex(), color: new T.Color(8, 5, 2.4), blending: T.AdditiveBlending, transparent: true, depthWrite: false })
    this.whiteMat = new T.SpriteMaterial({ map: glowTex(), color: new T.Color(12, 12, 12), blending: T.AdditiveBlending, transparent: true, depthWrite: false })
  }
  reset() { for (const n of this.live) this.scene.remove(n.m); this.live = []; for (const f of this.fx) this.scene.remove(f.m); this.fx = [] }
  // throw one from the camera along the look direction, with the player's own movement added
  toss(kind, from, dir, vel) {
    const m = models()[kind === 'frag' ? 'frag' : 'bang'].clone()
    m.position.copy(from); this.scene.add(m)
    const v = dir.clone().multiplyScalar(13).add(V(0, 3.4, 0)).add(vel || V())
    this.live.push({ kind, m, v, t: 0, fuse: kind === 'frag' ? 2.4 : 1.5, spin: V(Math.random() * 9, Math.random() * 9, Math.random() * 9), bounced: 0, rest: false })
  }
  update(dt) {
    const w = this.G.world
    for (let i = this.live.length; i--;) {
      const n = this.live[i]; n.t += dt
      if (!n.rest) {
        n.v.y -= GRAV * dt
        let step = n.v.length() * dt
        if (step > 1e-4) {
          const d = n.v.clone().normalize(), h = w.ray(n.m.position, d, step + .04)
          if (h) {
            n.m.position.addScaledVector(d, Math.max(0, h.t - .04))
            const nn = h.n, vn = nn.clone().multiplyScalar(n.v.dot(nn))
            n.v.sub(vn.multiplyScalar(1.45)).multiplyScalar(.55)
            if (n.v.length() > 1.2 && n.bounced < 4) { A.play('bounce', { pos: n.m.position, vol: Math.min(.9, n.v.length() * .12), rate: 1.1 + Math.random() * .2 }); n.bounced++ }
            if (nn.y > .7 && n.v.length() < .8) { n.rest = true; n.v.set(0, 0, 0) }
          } else n.m.position.addScaledVector(n.v, dt)
          // never fall through a floor
          const gy = w.ground(n.m.position.x, n.m.position.z, n.m.position.y + .05, .2) + .035
          if (n.m.position.y < gy) { n.m.position.y = gy; n.v.y = Math.abs(n.v.y) * .3; n.v.x *= .7; n.v.z *= .7; if (n.v.length() < .6) n.rest = true }
        }
        n.m.rotation.x += n.spin.x * dt * Math.min(1, n.v.length()); n.m.rotation.z += n.spin.z * dt * Math.min(1, n.v.length())
      }
      if (n.t >= n.fuse) { this.scene.remove(n.m); this.live.splice(i, 1); n.kind === 'frag' ? this.frag(n.m.position.clone()) : this.flash(n.m.position.clone()) }
    }
    for (let i = this.fx.length; i--;) {
      const f = this.fx[i]; f.t += dt
      if (f.t >= f.life) { this.scene.remove(f.m); this.fx.splice(i, 1); continue }
      const k = f.t / f.life
      if (f.v) { f.v.y -= (f.g || 0) * dt; f.m.position.addScaledVector(f.v, dt); f.v.multiplyScalar(Math.exp(-dt * (f.drag || 2))) }
      if (f.grow) f.m.scale.setScalar(f.s0 + f.grow * Math.sqrt(k))
      if (f.fade) f.m.material.opacity = f.fade * (1 - k) * (1 - k)
    }
  }
  sprite(mat, p, s, life, o = {}) { const m = new T.Sprite(mat.clone()); m.position.copy(p); m.scale.setScalar(s); this.scene.add(m); this.fx.push({ m, t: 0, life, s0: s, ...o }); return m }
  frag(p) {
    const G = this.G, w = G.world, P = G.player
    p.y += .1
    A.play('frag', { pos: p, vol: 2.2, vary: .05 })
    G.boom?.(p, 900, 0xffb060)
    // fireball, smoke, sparks and grit
    this.sprite(this.glowMat, p, 1.2, .22, { grow: 3.5, fade: 1 })
    const smoke = G.fx.puffMat
    for (let i = 0; i < 14; i++) { const s = this.sprite(smoke, p.clone().add(V((Math.random() - .5) * .6, Math.random() * .4, (Math.random() - .5) * .6)), .8, 2.5 + Math.random() * 2, { v: V((Math.random() - .5) * 4, 1 + Math.random() * 2.5, (Math.random() - .5) * 4), grow: 3 + Math.random() * 2, fade: .75, drag: 2.2 }); s.material.color.set(0x6a655c) }
    for (let i = 0; i < 26; i++) this.sprite(G.fx.sparkMat, p, .05, .3 + Math.random() * .4, { v: V((Math.random() - .5) * 18, Math.random() * 9, (Math.random() - .5) * 18), g: 12, drag: .8 })
    // scorch and shrapnel marks round the blast
    for (let i = 0; i < 10; i++) { const d = V(Math.random() - .5, -Math.random() * .6, Math.random() - .5).normalize(), h = w.ray(p, d, 4); if (h) G.fx.decal(p.clone().addScaledVector(d, h.t), h.n, i ? 0 : 1, i ? .07 : .9) }
    // damage: anyone with a clear line to the blast
    // checked from a little above the grenade so floor clutter does not soak the blast; chest or pelvis in sight counts
    const o = p.clone(); o.y += .3
    const hurt = (target, r) => w.clear(o, target) ? Math.max(0, 1 - o.distanceTo(target) / r) : 0
    for (const e of G.enemies) { if (e.dead) continue; const k = Math.max(hurt(e.chestP, 8), hurt(e.pelvisP, 8)); if (k > 0) { e.damage(330 * Math.pow(k, 1.5), false, p); e.suppress = 3 } }
    const kp = hurt(P.eye, 6.5)
    if (kp > 0) G.hurtPlayer(85 * kp * kp, p)
    const near = Math.max(0, 1 - p.distanceTo(P.eye) / 16)
    P.jolt = (P.jolt || 0) + near * 3; P.hurt = Math.min(1, P.hurt + near * .4)
    if (near > .45) { A.muffle(true); setTimeout(() => A.muffle(false), 2200) }
    for (const g of w.windows) if (g.visible && g.position.distanceTo(p) < 5) { g.visible = false; A.play('glass', { pos: g.position, vol: .8 }) }
    G.alertNear(p, 30)
  }
  flash(p) {
    const G = this.G, w = G.world, P = G.player
    p.y += .1
    A.play('flashbang', { pos: p, vol: 2.4, vary: .04 })
    G.boom?.(p, 2200, 0xffffff)
    this.sprite(this.whiteMat, p, 2, .18, { grow: 6, fade: 1 })
    for (let i = 0; i < 6; i++) { const s = this.sprite(G.fx.puffMat, p.clone(), .4, 2 + Math.random(), { v: V((Math.random() - .5) * 2, .6 + Math.random(), (Math.random() - .5) * 2), grow: 2, fade: .5 }); s.material.color.set(0xb8b4aa) }
    // enemies: stunned if they could see it, longer the nearer and the more they faced it
    for (const e of G.enemies) {
      if (e.dead) continue
      const d = e.headP.distanceTo(p); if (d > 15 || !w.clear(e.headP, p)) continue
      const to = p.clone().sub(e.headP).normalize(), face = (Math.sin(e.yaw) * to.x + Math.cos(e.yaw) * to.z)
      const k = (1 - d / 15) * (face > -.2 ? 1 : .45)
      e.stun = Math.max(e.stun || 0, 1.2 + 5 * k); e.alert = 1; e.react = Math.max(e.react, .4)
    }
    // you: white out and a ringing in the ears if you were looking
    const d = P.eye.distanceTo(p)
    if (d < 20 && w.clear(P.eye, p)) {
      const to = p.clone().sub(P.eye).normalize(), face = P.fwd.dot(to)
      const k = Math.max(0, 1 - d / 20) * (face > .3 ? 1 : face > -.2 ? .55 : .25)
      P.blind = Math.max(P.blind || 0, 1 + 3.5 * k)
      if (k > .2) { A.ear('ring', .7 * k); A.muffle(true); setTimeout(() => A.muffle(false), 900 + 3000 * k) }
    }
    G.alertNear(p, 25)
  }
}
