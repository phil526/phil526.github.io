// People: the enemy in tan field uniforms and your squad in black, on rigged soldier bodies driven by motion
// capture (the rig, clips and painted maps come from Nightfall's tools/make_troops.py, CC0 MakeHuman bodies
// and CMU mocap). Here they are recoloured, given the compound's habits and a simple squad mind.
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { clone as skClone } from 'three/addons/utils/SkeletonUtils.js'

const files = import.meta.glob('../models/*', { query: '?url', import: 'default', eager: true })
const file = n => files['../models/' + n]
const V = (x, y, z) => new T.Vector3(x, y, z)
const LOOKS = ['rifleman', 'scout', 'officer']
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder)
const tl = new T.TextureLoader()
const src = {}
export const ready = Promise.all(LOOKS.map(n => loader.loadAsync(file(n + '.glb')).then(g => { src[n] = g }))).catch(e => console.warn('soldiers', e))

const mats = {}
function skin(look, team) {
  const k = look + team
  if (mats[k]) return mats[k]
  const load = (n, srgb) => { const t = tl.load(file(`${look}_${n}.webp`)); t.flipY = false; t.channel = 1; t.anisotropy = 4; if (srgb) t.colorSpace = T.SRGBColorSpace; return t }
  const m = new T.MeshStandardMaterial({ map: load('base', true), normalMap: load('normal'), roughness: .86, metalness: 0 })
  const cloth = team === 'enemy' ? 'vec3(.46,.37,.25)' : 'vec3(.11,.115,.13)'
  const hard = team === 'enemy' ? 'vec3(.24,.23,.18)' : 'vec3(.07,.07,.08)'
  m.onBeforeCompile = s => {
    s.vertexShader = 'varying vec2 vFlag;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvFlag=uv;')
    s.fragmentShader = 'varying vec2 vFlag;\n' + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      {vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float l=dot(c,vec3(.3,.59,.11));
       float skinK=smoothstep(.08,.16,mx-mn)*step(c.b,c.g)*step(c.g,c.r);
       vec3 re=mix(${cloth}*(.45+l*2.6),${hard}*(.6+l*1.8),step(.45,vFlag.y));
       re*=1.+(fract(sin(dot(floor(vFlag*40.),vec2(12.9,78.2)))*437.5)-.5)*.05;
       diffuseColor.rgb=mix(re,c,skinK);}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vFlag.x*.0;')
  }
  return (mats[k] = m)
}
const bone = (root, n) => { let f; root.traverse(o => { if (!f && o.isBone && (o.name === n || new RegExp('^' + n + '_\\d+$').test(o.name))) f = o }); return f }
const node = (root, n) => { let f; root.traverse(o => { if (!f && (o.name === n || new RegExp('^' + n + '_\\d+$').test(o.name))) f = o }); return f }

let flashTex
function muzzleSprite() {
  if (!flashTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 1, 32, 32, 31); gr.addColorStop(0, 'rgba(255,250,230,1)'); gr.addColorStop(.25, 'rgba(255,190,90,.85)'); gr.addColorStop(1, 'rgba(255,90,20,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); flashTex = new T.CanvasTexture(c) }
  const s = new T.Sprite(new T.SpriteMaterial({ map: flashTex, color: new T.Color(3, 2.4, 1.6), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.setScalar(.4); s.visible = false; return s
}
let shadowTex
function blob() {
  if (!shadowTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); shadowTex = new T.CanvasTexture(c) }
  const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .015; return m
}

export class Soldier {
  constructor(game, o) {
    this.game = game; this.team = o.team; this.look = o.look || 'rifleman'
    this.g = new T.Group(); this.g.position.copy(o.p); this.yaw = o.yaw || 0; this.g.rotation.y = this.yaw
    this.hp = o.hp || 100; this.dead = false; this.alert = 0; this.state = o.state || 'idle'
    this.post = o.p.clone(); this.home = o.yaw || 0; this.crouch = !!o.crouch; this.rusher = !!o.rush; this.group = o.group || 0
    this.patrol = o.patrol || null; this.pi = 0; this.wait = Math.random() * 3
    this.fireT = 1 + Math.random(); this.burst = 0; this.seen = 0; this.lastSeen = null; this.react = 0; this.flinch = 0
    this.vel = V(0, 0, 0); this.anim = ''; this.think = Math.random() * .2; this.idleClip = o.idle || (Math.random() < .3 ? 'rest' : 'idle')
    this.headP = V(); this.chestP = V(); this.pelvisP = V(); this.muzzleP = V()
    const root = skClone(src[this.look].scene.getObjectByName(this.look) || src[this.look].scene)
    const mat = skin(this.look, this.team)
    root.traverse(m => { if (m.isMesh) { m.material = mat; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false } })
    this.root = root; this.g.add(root); this.g.add(this.shadow = blob())
    this.mixer = new T.AnimationMixer(root); this.actions = {}
    for (const c of src[this.look].animations) if (c.name.startsWith(this.look + '|')) { const k = c.name.split('|')[1]; this.actions[k] = this.mixer.clipAction(c) }
    this.head = bone(root, 'head'); this.neck = bone(root, 'neck_01'); this.spine = bone(root, 'spine_03'); this.pelvis = bone(root, 'pelvis')
    this.muzzle = node(root, this.look + '_muzzle')
    this.flash = muzzleSprite(); game.scene.add(this.flash)
    game.scene.add(this.g)
    this.play(this.crouch ? 'crouchIdle' : this.idleClip, 0)
    this.mixer.update(Math.random() * 3)
  }
  play(n, fade = .25, once = false, rate = 1) {
    const a = this.actions[n]; if (!a) return
    if (this.anim === n && !once) { a.setEffectiveTimeScale(rate); return }
    const prev = this.actions[this.anim]
    a.reset(); a.setLoop(once ? T.LoopOnce : T.LoopRepeat, once ? 1 : Infinity); a.clampWhenFinished = once; a.setEffectiveTimeScale(rate); a.setEffectiveWeight(1); a.play()
    if (prev && prev !== a) a.crossFadeFrom(prev, fade, false)
    this.anim = n
  }
  // Hit test against a ray: head sphere, then body capsule. Returns {t, head} or null.
  hit(o, d) {
    if (this.dead) return null
    let best = null
    const hs = this.headP, toC = hs.clone().sub(o), tc = toC.dot(d)
    if (tc > 0) { const dd = toC.lengthSq() - tc * tc; if (dd < .13 * .13) best = { t: tc - Math.sqrt(.13 * .13 - dd), head: true } }
    const segHit = (a, b, r) => {
      // closest approach between the ray and segment ab
      const u = b.clone().sub(a), w0 = o.clone().sub(a), A = d.dot(d), B = d.dot(u), C = u.dot(u), D = d.dot(w0), E = u.dot(w0)
      const den = A * C - B * B; let sc = den > 1e-6 ? (B * E - C * D) / den : 0, tcc = den > 1e-6 ? (A * E - B * D) / den : 0
      tcc = Math.max(0, Math.min(1, tcc)); sc = Math.max(0, (B * tcc - D) / A)
      const p = o.clone().addScaledVector(d, sc), q = a.clone().addScaledVector(u, tcc)
      if (p.distanceTo(q) < r && (!best || sc < best.t)) best = { t: sc, head: false }
    }
    segHit(this.pelvisP, this.chestP, .25)
    segHit(this.g.position.clone().add(V(0, .3, 0)), this.pelvisP, .2)
    return best
  }
  damage(n, head, from) {
    if (this.dead) return
    this.hp -= head ? 999 : n
    this.flinch = .35
    if (this.team === 'enemy') { this.alert = Math.max(this.alert, 1); this.react = Math.min(this.react, .15); if (from) this.lastSeen = from.clone() }
    if (this.hp <= 0) this.die(head, from)
    else { if (!head) this.play('hit', .08, true, 1.3); if (Math.random() < .45) this.game.audio.voice('hurt', this.g.position) }
  }
  // the first one to spot you calls it out (one shout every few seconds across the map)
  shout(G) { const now = performance.now(); if (this.team !== 'enemy' || now - (G.lastShout || 0) < 4000) return; G.lastShout = now; G.audio.voice('shout', this.g.position) }
  die(head, from) {
    this.dead = true; this.hp = 0
    this.play(['die1', 'die2', 'die3'][Math.random() * 3 | 0], .12, true)
    if (!head || Math.random() < .3) this.game.audio.voice('die', this.g.position)
    this.game.onKill(this, head)
  }
  updateBones() {
    this.g.updateMatrixWorld(true)
    this.head.getWorldPosition(this.headP); this.headP.y += .06
    this.spine.getWorldPosition(this.chestP); this.pelvis.getWorldPosition(this.pelvisP)
    if (this.muzzle) this.muzzle.getWorldPosition(this.muzzleP); else this.muzzleP.copy(this.chestP)
  }
  face(target, dt, rate = 6) {
    const want = Math.atan2(target.x - this.g.position.x, target.z - this.g.position.z)
    let d = want - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d))
    this.yaw += d * Math.min(1, dt * rate); this.g.rotation.y = this.yaw
    return Math.abs(d)
  }
  move(dir, speed, dt) {
    const w = this.game.world, p = this.g.position
    p.addScaledVector(dir, speed * dt); w.collide(p, .32, 1.7, .45)
    const gy = w.ground(p.x, p.z, p.y + .1, .5); p.y += (gy - p.y) * Math.min(1, dt * 12)
  }
  update(dt, G) {
    this.mixer.update(dt)
    this.flash.visible = this.flashT > 0; this.flashT -= dt
    if (this.dead) { this.updateBones(); return }
    this.flinch = Math.max(0, this.flinch - dt)
    if (this.script) this.script(dt, this)   // a story scene drives this soldier
    else if (this.team === 'enemy') this.enemyMind(dt, G); else this.allyMind(dt, G)
    this.updateBones()
    if (this.flash.visible) this.flash.position.copy(this.muzzleP)
  }
  sees(target, range) {
    const eye = this.g.position.clone().add(V(0, this.crouch ? 1.1 : 1.6, 0))
    if (eye.distanceTo(target) > range) return false
    return this.game.world.clear(eye, target)
  }
  enemyMind(dt, G) {
    const P = G.player, pe = P.eye
    this.think -= dt
    if (this.think <= 0) {
      this.think = .18
      const d = this.g.position.distanceTo(P.pos)
      const range = (G.map.night ? 26 : 42) + (P.torch ? 22 : 0) + (this.alert ? 25 : 0)
      const ang = Math.atan2(P.pos.x - this.g.position.x, P.pos.z - this.g.position.z) - this.yaw
      const inFov = this.alert || Math.abs(Math.atan2(Math.sin(ang), Math.cos(ang))) < 1.15 || d < 4
      this.canSee = !P.dead && inFov && this.sees(pe.clone().add(V(0, -.2, 0)), range)
      if (this.canSee) {
        if (!this.alert) { this.react = G.diff.react * (.7 + Math.random() * .6); G.alertNear(this.g.position, 14, this); this.shout(G) }
        this.alert = 1; this.seen += .18; this.lastSeen = P.pos.clone()
      } else this.seen = Math.max(0, this.seen - .09)
      // allies are targets too, but only when the player is not in view
      this.target = this.canSee ? 'player' : null
      if (!this.canSee && this.alert) {
        for (const a of G.allies) if (!a.dead && this.g.position.distanceTo(a.g.position) < 30 && this.sees(a.headP, 30)) { this.target = a; break }
      }
    }
    if (!this.alert) {
      // patrol or stand at the post
      if (this.patrol) {
        const t = this.patrol[this.pi], dir = t.clone().sub(this.g.position); dir.y = 0
        if (dir.length() < .4) { this.wait -= dt; this.play('idle'); if (this.wait <= 0) { this.pi = (this.pi + 1) % this.patrol.length; this.wait = 2 + Math.random() * 3 } }
        else { this.face(t, dt, 3); this.move(dir.normalize(), 1.2, dt); this.play('patrol', .3, false, .95) }
      } else this.play(this.crouch ? 'crouchIdle' : this.idleClip)
      return
    }
    this.react -= dt
    const tgtPos = this.target === 'player' ? P.pos : this.target ? this.target.g.position : this.lastSeen
    if (tgtPos) this.face(tgtPos, dt, 7)
    // rushers close in; everyone else holds, stepping out of the line of fire now and then
    let moving = false
    if (this.react <= 0 && tgtPos) {
      const d = this.g.position.distanceTo(tgtPos)
      if ((this.rusher && d > 6) || (!this.target && this.lastSeen && d > 3)) {
        const dir = tgtPos.clone().sub(this.g.position); dir.y = 0; dir.normalize()
        this.move(dir, this.rusher ? 2.6 : 1.6, dt); moving = true
        this.play(this.rusher && !this.target ? 'jog' : 'aimWalk', .25, false, 1)
      }
    }
    if (!moving) {
      if (this.flinch > 0) { }
      else this.play(this.crouch ? 'crouchAim' : 'aim', .2)
    }
    // shooting in bursts
    this.fireT -= dt
    if (this.target && this.react <= 0 && this.fireT <= 0 && this.flinch <= 0) {
      if (this.burst <= 0) this.burst = 2 + (Math.random() * 3 | 0)
      this.burst--; this.fireT = this.burst > 0 ? .11 + Math.random() * .05 : G.diff.pause * (.7 + Math.random() * .8)
      this.shoot(G)
    }
  }
  shoot(G) {
    this.flashT = .05; this.flash.material.rotation = Math.random() * 6
    G.audio.gunshot('enemy', G.map.inside, this.g.position)
    const from = this.muzzleP.clone()
    if (this.target === 'player') {
      const P = G.player, d = from.distanceTo(P.eye)
      // hit chance: worse far away, against a moving or crouched target, in the first second of contact
      let ch = G.diff.acc * Math.min(1, 9 / (d + 3)) * (P.moving ? .65 : 1) * (P.crouched ? .75 : 1) * Math.min(1, .35 + this.seen * .5)
      const hitIt = Math.random() < ch
      const aim = P.eye.clone().add(V(0, -.35, 0))
      if (!hitIt) aim.add(V((Math.random() - .5) * 1.6, (Math.random() - .5) * 1.0, (Math.random() - .5) * 1.6))
      G.fx.tracer(from, aim, true)
      if (hitIt) G.hurtPlayer(G.diff.dmg * (.8 + Math.random() * .4), from)
      else { G.fx.whiz(from, aim); const dir = aim.clone().sub(from).normalize(), h = G.world.ray(from, dir, 80); if (h) G.fx.impact(from.clone().addScaledVector(dir, h.t), h.n, false) }
    } else if (this.target) {
      const aim = this.target.chestP.clone().add(V((Math.random() - .5) * .8, (Math.random() - .5) * .6, (Math.random() - .5) * .8))
      G.fx.tracer(from, aim, true)
      const dir = aim.clone().sub(from).normalize(), h = G.world.ray(from, dir, 80)
      if (h) G.fx.impact(from.clone().addScaledVector(dir, h.t), h.n, false)
    }
  }
  allyMind(dt, G) {
    const P = G.player
    this.think -= dt
    if (this.think <= 0) {
      this.think = .25
      let best = null, bd = 36
      for (const e of G.enemies) { if (e.dead || !e.alert && !G.contact) continue; const d = e.g.position.distanceTo(this.g.position); if (d < bd && this.sees(e.chestP, 36)) { bd = d; best = e } }
      this.target = best
    }
    // follow the player's own path, a few metres behind
    const want = G.trailPoint(2.6 + this.slot * 1.9)
    const dir = want.clone().sub(this.g.position); dir.y = 0
    const dist = dir.length()
    let moving = false
    if (dist > .6) {
      dir.normalize()
      const sp = dist > 6 ? 4.6 : dist > 2 ? 3.2 : 1.6
      this.move(dir, sp, dt); moving = true
      if (!this.target) this.face(want, dt, 6)
      this.play(sp > 4 ? 'jog' : this.target ? 'aimWalk' : 'march', .25, false, sp > 4 ? 1.1 : 1)
    }
    if (dist > 14) { this.g.position.copy(want) }
    if (this.target) {
      this.face(this.target.g.position, dt, 8)
      if (!moving) this.play('aim', .2)
      this.fireT -= dt
      if (this.fireT <= 0 && this.target && !this.target.dead) {
        this.fireT = .55 + Math.random() * .5
        this.flashT = .05
        G.audio.gunshot('enemy', G.map.inside, this.g.position)
        const hitIt = Math.random() < G.diff.ally
        const aim = this.target.chestP.clone(); if (!hitIt) aim.add(V((Math.random() - .5) * 1.2, (Math.random() - .5) * .8, (Math.random() - .5) * 1.2))
        G.fx.tracer(this.muzzleP.clone(), aim, false)
        if (hitIt) { this.target.damage(34, false, this.g.position); G.fx.blood(aim, aim.clone().sub(this.muzzleP).normalize()) }
      }
    } else if (!moving) {
      this.play('ready', .4)
      this.face(P.pos.clone().add(P.fwd.clone().multiplyScalar(8)), dt, 2)
    }
  }
  dispose() { this.game.scene.remove(this.g); this.game.scene.remove(this.flash) }
}
