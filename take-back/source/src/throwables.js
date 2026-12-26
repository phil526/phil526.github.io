// Grenades, flashbangs and smoke: thrown from the hand with a lob, bounce off walls and floors, roll to a stop
// and go off. Frags hurt everyone in sight of the blast (your own team excepted) and leave you deaf and rattled;
// flashbangs blind and deafen anyone looking at them, you included if you are careless, and burn the moment into
// your eyes; smoke pours out of its canister for a quarter of a minute and blocks sight both ways.
// Lingering smoke is drawn as lit billboards (Lambert planes turned to the camera), so your torch, lamps and the
// blast light all shine into it.
import * as T from 'three'
import * as A from './audio.js'
import { glowTex } from './kit.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
const GRAV = 13
const rnd = (a, b) => a + Math.random() * (b - a)

let geo
function models() {
  if (geo) return geo
  const olive = new T.MeshStandardMaterial({ color: 0x3c4430, roughness: .6, metalness: .3 })
  const steel = new T.MeshStandardMaterial({ color: 0x8a8c88, roughness: .35, metalness: .9 })
  const grey = new T.MeshStandardMaterial({ color: 0x55595a, roughness: .5, metalness: .5 })
  const green = new T.MeshStandardMaterial({ color: 0x4a5236, roughness: .7, metalness: .2 })
  const frag = new T.Group()
  const body = new T.Mesh(new T.SphereGeometry(.034, 14, 10), olive); body.scale.set(1, 1.15, 1); frag.add(body)
  const top = new T.Mesh(new T.CylinderGeometry(.012, .014, .02, 10), steel); top.position.y = .042; frag.add(top)
  const spoon = new T.Mesh(new T.BoxGeometry(.012, .07, .006), steel); spoon.position.set(.022, .02, 0); spoon.rotation.z = -.25; frag.add(spoon)
  const bang = new T.Group()
  const can = new T.Mesh(new T.CylinderGeometry(.026, .026, .12, 14), grey); bang.add(can)
  for (const y of [-.035, 0, .035]) { const r = new T.Mesh(new T.TorusGeometry(.0265, .003, 4, 14), steel); r.rotation.x = Math.PI / 2; r.position.y = y; bang.add(r) }
  const cap = new T.Mesh(new T.CylinderGeometry(.014, .016, .02, 10), steel); cap.position.y = .07; bang.add(cap)
  // smoke canister: a fat olive tin with a pale band and vent holes in the lid
  const smoke = new T.Group()
  const tin = new T.Mesh(new T.CylinderGeometry(.032, .032, .14, 16), green); smoke.add(tin)
  const band = new T.Mesh(new T.CylinderGeometry(.0325, .0325, .018, 16), new T.MeshStandardMaterial({ color: 0xc8c2a8, roughness: .8 })); band.position.y = .035; smoke.add(band)
  const lid = new T.Mesh(new T.CylinderGeometry(.016, .02, .022, 10), steel); lid.position.y = .08; smoke.add(lid)
  const sspoon = new T.Mesh(new T.BoxGeometry(.012, .08, .006), steel); sspoon.position.set(.035, .03, 0); smoke.add(sspoon)
  for (const g of [frag, bang, smoke]) g.traverse(o => { if (o.isMesh) o.castShadow = true })
  return (geo = { frag, bang, smoke })
}

// a soft, lumpy smoke puff with a ragged edge (128 px so it holds up when a puff fills the screen)
let _puff
function puffTex() {
  if (_puff) return _puff
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')
  for (let i = 0; i < 46; i++) {
    const a = Math.random() * 6.283, d = Math.pow(Math.random(), .7) * 34, gx = 64 + Math.cos(a) * d, gy = 64 + Math.sin(a) * d, r = 10 + Math.random() * 26
    const gr = x.createRadialGradient(gx, gy, 0, gx, gy, r); gr.addColorStop(0, `rgba(255,255,255,${.1 + Math.random() * .16})`); gr.addColorStop(1, 'rgba(255,255,255,0)')
    x.fillStyle = gr; x.fillRect(0, 0, 128, 128)
  }
  // fade the corners out so no square edge ever shows
  const img = x.getImageData(0, 0, 128, 128), D = img.data
  for (let y = 0; y < 128; y++) for (let q = 0; q < 128; q++) { const r = Math.hypot(q - 63.5, y - 63.5) / 64, k = Math.max(0, 1 - r * r); D[(y * 128 + q) * 4 + 3] *= k }
  x.putImageData(img, 0, 0)
  _puff = new T.CanvasTexture(c); _puff.colorSpace = T.SRGBColorSpace
  return _puff
}
const puffGeo = new T.PlaneGeometry(1, 1)
const bitGeo = new T.BoxGeometry(1, 1, 1)
let bitMats
function debrisMats() { return bitMats ||= [new T.MeshStandardMaterial({ color: 0x6a655c, roughness: .95 }), new T.MeshStandardMaterial({ color: 0x3e3329, roughness: .9 }), new T.MeshStandardMaterial({ color: 0x2a2826, roughness: .8, metalness: .4 })] }

export class Throwables {
  constructor(G, scene) {
    this.G = G; this.scene = scene; this.live = []; this.fx = []; this.clouds = []; this.bits = []
    this.glowMat = new T.SpriteMaterial({ map: glowTex(), color: new T.Color(8, 5, 2.4), blending: T.AdditiveBlending, transparent: true, depthWrite: false })
    this.fireMat = new T.SpriteMaterial({ map: puffTex(), color: new T.Color(6, 2.6, .7), blending: T.AdditiveBlending, transparent: true, depthWrite: false })
    this.whiteMat = new T.SpriteMaterial({ map: glowTex(), color: new T.Color(12, 12, 12), blending: T.AdditiveBlending, transparent: true, depthWrite: false })
    this.dustMat = new T.SpriteMaterial({ map: puffTex(), color: 0x8a8070, transparent: true, depthWrite: false, opacity: .6 })
  }
  reset() {
    for (const n of this.live) this.scene.remove(n.m); this.live = []
    for (const f of this.fx) this.scene.remove(f.m); this.fx = []
    for (const c of this.clouds) { for (const p of c.puffs) this.scene.remove(p.m); c.hiss?.stop(.2) } this.clouds = []
    for (const b of this.bits) this.scene.remove(b.m); this.bits = []
  }
  // throw one from the camera along the look direction, with the player's own movement added
  toss(kind, from, dir, vel) {
    const m = models()[kind === 'frag' ? 'frag' : kind === 'smoke' ? 'smoke' : 'bang'].clone()
    m.position.copy(from); this.scene.add(m)
    const v = dir.clone().multiplyScalar(kind === 'smoke' ? 11 : 13).add(V(0, 3.4, 0)).add(vel || V())
    this.live.push({ kind, m, v, t: 0, fuse: kind === 'frag' ? 2.4 : kind === 'smoke' ? 1.4 : 1.5, spin: V(Math.random() * 9, Math.random() * 9, Math.random() * 9), bounced: 0, rest: false })
  }
  update(dt) {
    const w = this.G.world, cam = this.G.camera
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
      // a frag rolling in at their feet: someone shouts it and everyone near it runs
      if (n.kind === 'frag' && !n.warned && n.t > .5 && n.t < n.fuse - .5) {
        let near = null, nd = 5.5
        for (const e of this.G.enemies) { if (e.dead || e.team !== 'enemy') continue; const d = e.g.position.distanceTo(n.m.position); if (d < nd) { nd = d; near = e } }
        if (near && Math.random() < .8) {
          n.warned = true; this.G.bark?.(near, 'grenade', true)
          for (const e of this.G.enemies) if (!e.dead && e.team === 'enemy' && e.g.position.distanceTo(n.m.position) < 6.5) { e.evade = { from: n.m.position.clone(), t: .9 + Math.random() * .6, wait: .25 + Math.random() * .35 } }
        } else if (near) n.warned = true
      }
      if (n.t >= n.fuse) {
        this.live.splice(i, 1)
        if (n.kind === 'smoke') { this.smoke(n.m.position.clone(), n.m); continue }
        this.scene.remove(n.m); n.kind === 'frag' ? this.frag(n.m.position.clone()) : this.flash(n.m.position.clone())
      }
    }
    for (let i = this.fx.length; i--;) {
      const f = this.fx[i]; f.t += dt
      if (f.t >= f.life) { this.scene.remove(f.m); this.fx.splice(i, 1); continue }
      const k = f.t / f.life
      if (f.v) { f.v.y -= (f.g || 0) * dt; f.m.position.addScaledVector(f.v, dt); f.v.multiplyScalar(Math.exp(-dt * (f.drag || 2))) }
      if (f.grow) f.m.scale.setScalar(f.s0 + f.grow * Math.sqrt(k))
      if (f.fade) f.m.material.opacity = f.fade * (1 - k) * (1 - k)
      if (f.cool) f.m.material.color.copy(f.c0).multiplyScalar(Math.max(0, 1 - k * 1.6))
    }
    // debris chunks: fly, bounce once or twice, then lie where they land
    for (let i = this.bits.length; i--;) {
      const b = this.bits[i]; b.t += dt
      if (b.t > 30) { this.scene.remove(b.m); this.bits.splice(i, 1); continue }
      if (b.rest) continue
      b.v.y -= 14 * dt; b.m.position.addScaledVector(b.v, dt)
      b.m.rotation.x += b.spin.x * dt; b.m.rotation.y += b.spin.y * dt
      if (b.m.position.y < b.floor) { b.m.position.y = b.floor; b.v.y = -b.v.y * .3; b.v.x *= .5; b.v.z *= .5; b.spin.multiplyScalar(.5); if (Math.abs(b.v.y) < .8) b.rest = true }
    }
    // lingering smoke
    for (let i = this.clouds.length; i--;) {
      const c = this.clouds[i]; c.t += dt
      if (c.t >= c.life) { for (const p of c.puffs) this.scene.remove(p.m); this.clouds.splice(i, 1); continue }
      c.r = c.rMax * Math.min(1, .3 + c.t / c.emit * .8)
      c.next -= dt
      if (c.t < c.emit && c.next <= 0 && c.puffs.length < c.max) { c.next = c.emit / c.max; this.puff(c) }
      const fadeOut = Math.min(1, (c.life - c.t) / c.tail)
      for (const p of c.puffs) {
        p.age += dt
        p.v.multiplyScalar(Math.exp(-dt * .9)); p.m.position.addScaledVector(p.v, dt); p.m.position.y += c.rise * dt
        const s = p.s0 + (p.s1 - p.s0) * (1 - Math.exp(-p.age * .5)); p.m.scale.setScalar(s)
        p.rot += p.spin * dt
        p.m.quaternion.copy(cam.quaternion); p.m.rotateZ(p.rot)
        const d = p.m.position.distanceTo(cam.position), near = Math.min(1, Math.max(0, (d - s * .25) / (s * .5)))
        p.m.material.opacity = p.o * Math.min(1, p.age / .7) * fadeOut * near
      }
    }
  }
  sprite(mat, p, s, life, o = {}) { const m = new T.Sprite(mat.clone()); m.position.copy(p); m.scale.setScalar(s); this.scene.add(m); const f = { m, t: 0, life, s0: s, ...o }; if (o.cool) f.c0 = m.material.color.clone(); this.fx.push(f); return m }
  // a cloud of lit smoke: o.emit seconds of output, o.life in all, o.rMax radius, o.max puffs, o.color, o.block sight
  cloud(p, o) {
    const gy = this.G.world.ground(p.x, p.z, p.y + .3, .5)
    const c = { p: V(p.x, gy, p.z), t: 0, next: 0, puffs: [], r: .5, rise: .05, tail: 5, emit: 1, life: 10, rMax: 2, max: 10, color: 0x9a968e, o: .75, size: [1.4, 3.4], ...o }
    this.clouds.push(c); return c
  }
  puff(c) {
    const mat = new T.MeshLambertMaterial({ map: puffTex(), color: c.color, emissive: c.emissive || 0x000000, transparent: true, depthWrite: false, opacity: 0, side: T.DoubleSide })
    const m = new T.Mesh(puffGeo, mat), a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * c.r * .55
    m.position.set(c.p.x + Math.cos(a) * d, c.p.y + .35 + Math.random() * c.r * .55, c.p.z + Math.sin(a) * d)
    m.renderOrder = 3; this.scene.add(m)
    const out = rnd(.25, .7)
    c.puffs.push({ m, age: 0, v: V(Math.cos(a) * out, rnd(.02, .18), Math.sin(a) * out), s0: c.size[0] * rnd(.7, 1.1), s1: c.size[1] * rnd(.8, 1.25), rot: Math.random() * 6.283, spin: rnd(-.15, .15), o: c.o * rnd(.75, 1) })
  }
  // does smoke stand between a and b? (only a thick, settled smoke screen, and not at arm's length)
  blocks(a, b) {
    if (!this.clouds.length) return false
    const ab = b.clone().sub(a), L = ab.length(); if (L < 2.2) return false
    ab.divideScalar(L)
    for (const c of this.clouds) {
      if (!c.block || c.t < 1.3 || c.t > c.life - 3) continue
      const ctr = V(c.p.x, c.p.y + 1.3, c.p.z), t = Math.max(0, Math.min(L, ctr.clone().sub(a).dot(ab)))
      if (a.clone().addScaledVector(ab, t).distanceTo(ctr) < c.r * .85) return true
    }
    return false
  }
  // how deep in a smoke screen a point is (0 outside, 1 in the thick of it)
  hazeAt(p) {
    let k = 0
    for (const c of this.clouds) {
      if (!c.block) continue
      const d = Math.hypot(p.x - c.p.x, (p.y - c.p.y - 1.1) * 1.4, p.z - c.p.z), fade = Math.min(1, c.t / 1.5, (c.life - c.t) / c.tail)
      k = Math.max(k, Math.min(1, Math.max(0, (c.r * .95 - d) / (c.r * .45))) * fade)
    }
    return k
  }
  smoke(p, can) {
    p.y += .05
    A.play('smoke', { pos: p, vol: 1.5, vary: .04 }); A.play('smoke', { pos: p, vol: .9, vary: .04, delay: 5.6, rate: .94 }); A.play('smoke', { pos: p, vol: .6, vary: .04, delay: 11.2, rate: .9 })
    const night = this.G.map?.night
    const c = this.cloud(p, { emit: 13, life: 32, tail: 8, rMax: 4.6, max: 26, block: true, color: night ? 0xb4b4b0 : 0xd2d0ca, emissive: night ? 0x0c0c0c : 0x2a2a28, o: .82, size: [1.2, 4.2], rise: .03 })
    c.can = can
    // the canister keeps puffing a jet from its vents
    for (let i = 0; i < 8; i++) setTimeout(() => { if (!this.clouds.includes(c)) return; this.sprite(this.dustMat, p.clone().add(V(0, .1, 0)), .25, 1.6, { v: V(rnd(-.5, .5), rnd(1, 1.8), rnd(-.5, .5)), grow: 1.6, fade: .55, drag: 1.4 }).material.color.set(night ? 0x6a6a66 : 0xc4c2bc) }, i * 1400)
    setTimeout(() => this.scene.remove(can), 34000)
    this.G.alertNear(p, 12)
  }
  frag(p) {
    const G = this.G, w = G.world, P = G.player
    p.y += .1
    A.play('frag', { pos: p, vol: 2.2, vary: .05 }); A.play('debris', { pos: p, vol: 1.1, delay: .25, vary: .1 })
    G.boom?.(p, 1400, 0xffa850)
    // fireball: a white-hot core, then rolling orange fire that cools to soot
    // (pulled towards the camera by its own size, so the floor does not cut a straight edge through the flash)
    { const cam = G.camera, gp = p.clone(); if (cam) { const tc = cam.position.clone().sub(p), dl = tc.length(); gp.addScaledVector(tc.normalize(), Math.min(1.6, dl * .5)) } this.sprite(this.glowMat, gp, 1.2, .12, { grow: 3, fade: 1 }) }
    for (let i = 0; i < 7; i++) this.sprite(this.fireMat, p.clone().add(V(rnd(-.4, .4), rnd(0, .5), rnd(-.4, .4))), .7, rnd(.35, .6), { v: V(rnd(-3, 3), rnd(1, 3.5), rnd(-3, 3)), grow: rnd(2, 3.2), fade: 1, drag: 4, cool: true })
    // a dust ring thrown out along the floor
    const gy = w.ground(p.x, p.z, p.y + .3, .5)
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + Math.random() * .4, s = rnd(5, 8); this.sprite(this.dustMat, V(p.x, gy + .25, p.z), .6, rnd(1.4, 2.2), { v: V(Math.cos(a) * s, rnd(.2, .8), Math.sin(a) * s), grow: rnd(2.2, 3.4), fade: .55, drag: 3.2 }).material.color.set(G.map?.night ? 0x4a463e : 0x8e8574) }
    // a dirty column of smoke that hangs about
    this.cloud(p, { emit: .6, life: 12, tail: 6, rMax: 2.6, max: 11, color: G.map?.night ? 0x6a645a : 0x9b9384, emissive: 0x15130f, o: G.map?.night ? .85 : .7, size: [1.2, 3.4], rise: .16 })
    for (let i = 0; i < 26; i++) this.sprite(G.fx.sparkMat, p, .05, .3 + Math.random() * .4, { v: V((Math.random() - .5) * 18, Math.random() * 9, (Math.random() - .5) * 18), g: 12, drag: .8 })
    // chunks of floor, plaster and casing
    const mats = debrisMats()
    for (let i = 0; i < 16; i++) {
      const m = new T.Mesh(bitGeo, mats[i % 3]), s = rnd(.025, .08); m.scale.set(s, s * rnd(.4, 1), s * rnd(.6, 1.3)); m.position.copy(p); m.castShadow = i < 4
      this.scene.add(m); this.bits.push({ m, t: 0, v: V(rnd(-7, 7), rnd(2, 5.5), rnd(-7, 7)), spin: V(rnd(-14, 14), rnd(-14, 14), 0), floor: gy + s * .3, rest: false })
    }
    while (this.bits.length > 70) this.scene.remove(this.bits.shift().m)
    // scorch and shrapnel marks round the blast
    for (let i = 0; i < 10; i++) { const d = V(Math.random() - .5, -Math.random() * .6, Math.random() - .5).normalize(), h = w.ray(p, d, 4); if (h) G.fx.decal(p.clone().addScaledVector(d, h.t), h.n, i ? 0 : 1, i ? .07 : .9) }
    // damage: anyone with a clear line to the blast
    // checked from a little above the grenade so floor clutter does not soak the blast; chest or pelvis in sight counts
    const o = p.clone(); o.y += .3
    const hurt = (target, r) => w.clear(o, target) ? Math.max(0, 1 - o.distanceTo(target) / r) : 0
    for (const e of G.enemies) { if (e.dead) continue; const k = Math.max(hurt(e.chestP, 8), hurt(e.pelvisP, 8)); if (k > 0) { e.damage(330 * Math.pow(k, 1.5), false, p, { frag: true, k, p: p.clone() }); e.suppress = 3 } }
    const kp = hurt(P.eye, 6.5)
    if (kp > 0) G.hurtPlayer(85 * kp * kp, p)
    // you feel it: the shock ring, the jolt, and your ears go
    const near = Math.max(0, 1 - p.distanceTo(P.eye) / 18)
    P.jolt = (P.jolt || 0) + near * 3.4; P.hurt = Math.min(1, P.hurt + near * .4)
    if (near > .05) G.shockAt?.(p, .4 + near)
    P.deaf = Math.max(P.deaf || 0, near * near * 6)
    if (near > .45) A.ear('ring', .7 * near)
    G.breach.blast(p, 5.5)
    G.alertNear(p, 30)
  }
  flash(p) {
    const G = this.G, w = G.world, P = G.player
    p.y += .1
    A.play('flashbang', { pos: p, vol: 2.4, vary: .04 })
    G.boom?.(p, 3200, 0xffffff)
    this.sprite(this.whiteMat, p, 2.4, .2, { grow: 8, fade: 1 })
    for (let i = 0; i < 14; i++) this.sprite(this.whiteMat, p, .04, rnd(.2, .5), { v: V(rnd(-9, 9), rnd(1, 7), rnd(-9, 9)), g: 10, drag: 1.2 })
    this.cloud(p, { emit: .3, life: 6, tail: 4, rMax: 1.3, max: 5, color: 0xbab6ae, o: .55, size: [.8, 2], rise: .15 })
    // enemies: stunned if they could see it, longer the nearer and the more they faced it
    for (const e of G.enemies) {
      if (e.dead) continue
      const d = e.headP.distanceTo(p); if (d > 15 || !w.clear(e.headP, p)) continue
      const to = p.clone().sub(e.headP).normalize(), face = (Math.sin(e.yaw) * to.x + Math.cos(e.yaw) * to.z)
      const k = (1 - d / 15) * (face > -.2 ? 1 : .45)
      e.stun = Math.max(e.stun || 0, 1.2 + 5 * k); e.alert = 1; e.react = Math.max(e.react, .4)
    }
    // you: white out, the moment burnt into your eyes, and a ringing in the ears if you were looking
    const d = P.eye.distanceTo(p)
    const near = Math.max(0, 1 - d / 14)
    P.deaf = Math.max(P.deaf || 0, near * 3)
    if (near > .1) G.shockAt?.(p, near * .6)
    if (d < 20 && w.clear(P.eye, p)) {
      const to = p.clone().sub(P.eye).normalize(), face = P.fwd.dot(to)
      const k = Math.max(0, 1 - d / 20) * (face > .3 ? 1 : face > -.2 ? .55 : .25)
      P.blind = Math.max(P.blind || 0, .9 + 1.7 * k)
      if (k > .15) { G.grabGhost?.(); P.ghost = Math.max(P.ghost || 0, .6 + k * 1.4) }
      if (k > .2) { A.ear('ring', .8 * k); P.deaf = Math.max(P.deaf, 2 + 5 * k) }
    }
    G.alertNear(p, 25)
  }
}
