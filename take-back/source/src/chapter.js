// CHAPTER 1: the story mission. A squad of three is sent to rescue a kidnapped scientist and recover the intel.
// Spotted at the checkpoint, they fight through the courtyard into the main house and climb three floors to the
// room where the hostage should be. It is a trap: a helicopter rises outside the window and opens fire, the team
// mates fall, the officer is hit, realises they were sold out, and the lights go out. He comes round on a trolley
// being rushed down a hospital corridor into surgery, then passes out again.
// This file holds the chapter flow, the two scripted scenes, the helicopter and the opening alarm.
import * as T from 'three'
import * as A from './audio.js'
import { glow, cone, glowTex } from './kit.js'
import { halberdCrate, crowTag, surveillanceBoard, halberdMark } from './storykit.js'
import * as CH2 from './ch2.js'
import * as CH3 from './ch3.js'
import * as CH4 from './ch4.js'
import * as CH5 from './ch5.js'
const MODS = { 2: CH2, 3: CH3, 4: CH4, 5: CH5 }

const V = (x, y, z) => new T.Vector3(x, y, z)
const $ = id => document.getElementById(id)
const ease = k => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k)
const lerpAng = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k
// call signs for the two team mates (placeholders until Philip names them)
export const SQUAD = ['RICHARDS', 'OWENS']   // Carl Richards and Rick Owens; the player is Officer Matthews

// ------------------------------------------------------------------------------------------- the helicopter
// A twin-skid utility gunship of our own: a dark grey pod with a tinted canopy, a tapered tail boom and fin,
// stub wings with rocket pods, a chin turret and a searchlight. Round 4: the cabin door on its left side slides
// open on a red-lit cabin with a door gunner behind a pintle-mounted rotary gun (that is what fires into the
// room), strobes and nav lights that glow, a hot exhaust, and a rotor disc you can actually see.
function rotorTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')
  x.translate(128, 128)
  // a soft blur that thickens toward the tips, with four smeared blade sweeps (not rings: rings read as a target)
  const rg = x.createRadialGradient(0, 0, 14, 0, 0, 127); rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(.6, 'rgba(255,255,255,.05)'); rg.addColorStop(.94, 'rgba(255,255,255,.13)'); rg.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = rg; x.beginPath(); x.arc(0, 0, 127, 0, Math.PI * 2); x.fill()
  for (let b = 0; b < 4; b++) for (let k = 0; k < 26; k++) { const a0 = b * Math.PI / 2 - k * .035; x.strokeStyle = `rgba(255,255,255,${.09 * (1 - k / 26)})`; x.lineWidth = 3
    x.beginPath(); for (let r = 16; r <= 124; r += 6) { const a = a0 - (r / 124) * .05; r === 16 ? x.moveTo(Math.cos(a) * r, Math.sin(a) * r) : x.lineTo(Math.cos(a) * r, Math.sin(a) * r) } x.stroke() }
  const t = new T.CanvasTexture(c); return t
}
// the airframe's paint: matte charcoal with panel lines, rivet rows, scuffs and exhaust soot
let _skin, _dec
function heliSkin() {
  if (_skin) return _skin
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d')
  x.fillStyle = '#2a2c2c'; x.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '80,84,82'},${Math.random() * .08})`; x.fillRect(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 40, 1 + Math.random() * 3) }
  x.strokeStyle = 'rgba(8,8,8,.75)'; x.lineWidth = 2
  for (let i = 0; i < 9; i++) { const y = 20 + i * 58 + Math.random() * 10; x.beginPath(); x.moveTo(0, y); x.lineTo(512, y); x.stroke() }
  for (let i = 0; i < 12; i++) { const px = Math.random() * 512, y = Math.floor(Math.random() * 9) * 58 + 20; x.beginPath(); x.moveTo(px, y); x.lineTo(px, y + 58); x.stroke() }
  x.fillStyle = 'rgba(120,124,120,.35)'; for (let i = 0; i < 9; i++) for (let k = 0; k < 64; k++) x.fillRect(k * 8 + 2, 26 + i * 58, 1.5, 1.5)
  x.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 18; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 30); x.beginPath(); x.ellipse(Math.random() * 512, Math.random() * 512, 30 + Math.random() * 40, 8, 0, 0, 7); x.fill() }
  x.globalCompositeOperation = 'lighter'; x.fillStyle = 'rgba(60,60,58,.25)'; for (let i = 0; i < 90; i++) x.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 14, 1)
  _skin = new T.CanvasTexture(c); _skin.colorSpace = T.SRGBColorSpace; _skin.wrapS = _skin.wrapT = T.RepeatWrapping; return _skin
}
function heliDecals() {
  if (_dec) return _dec
  const mk = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t }
  _dec = {
    mark: mk(256, 256, g => halberdMark(g, 128, 136, 1.7, 'rgba(150,152,146,.75)')),
    num: mk(512, 128, g => { g.fillStyle = 'rgba(150,152,146,.75)'; g.font = 'bold 74px "Arial Narrow", Arial'; g.textAlign = 'center'; g.fillText('HLG  -  07', 256, 92) }),
  }
  return _dec
}
export function makeHeli() {
  const g = new T.Group()
  // matte charcoal with Halberd's mark and a tail number on the boom (no national markings: it belongs to nobody)
  const body = new T.MeshStandardMaterial({ map: heliSkin(), roughness: .68, metalness: .35 })
  const dark = new T.MeshStandardMaterial({ color: 0x161717, roughness: .55, metalness: .55 })
  const glass = new T.MeshStandardMaterial({ color: 0x0a0f12, roughness: .06, metalness: .95, emissive: 0x0c1a20, emissiveIntensity: 1 })
  const cabin = new T.MeshStandardMaterial({ color: 0x0a0505, roughness: .9, emissive: 0x7a0c06, emissiveIntensity: 1.6 })
  const suit = new T.MeshStandardMaterial({ color: 0x1a1c18, roughness: .85 })
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, par = g) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; par.add(m); return m }
  // the nose points along +z; the left side (+x) carries the open door
  const pod = add(new T.CapsuleGeometry(1.05, 2.6, 8, 20), body, 0, 0, 0, Math.PI / 2); pod.scale.set(1, 1, .92)
  add(new T.SphereGeometry(1.0, 20, 14, 0, Math.PI * 2, 0, Math.PI * .55), glass, 0, .15, 1.55, Math.PI / 2 + .35).scale.set(.95, 1, .85)
  add(new T.BoxGeometry(1.5, .5, 2.4), body, 0, 1.05, -.2)                              // engine deck
  for (const sd of [-1, 1]) add(new T.CylinderGeometry(.22, .26, 1.2, 12), dark, sd * .55, 1.25, -.5, Math.PI / 2) // intakes
  // exhausts glow from the engines' heat
  for (const sd of [-1, 1]) { add(new T.CylinderGeometry(.17, .2, .4, 12), dark, sd * .5, 1.15, -1.55, Math.PI / 2 - .3); add(new T.CircleGeometry(.15, 14), new T.MeshBasicMaterial({ color: new T.Color(3.2, 1.2, .35) }), sd * .5, 1.08, -1.76, Math.PI - .3) }
  add(new T.CylinderGeometry(.2, .42, 5.4, 12), body, 0, .45, -4.2, Math.PI / 2)
  add(new T.BoxGeometry(.12, 1.5, 1.0), body, 0, 1.1, -6.7, -.35)                       // fin
  add(new T.BoxGeometry(1.8, .08, .5), body, 0, .6, -6.4)                               // tail plane
  // the open cabin: a red-lit hole in the left flank, the slid-back door, side windows
  add(new T.BoxGeometry(.06, 1.25, 1.55), cabin, 1.02, -.05, -.05)
  add(new T.BoxGeometry(.08, 1.32, 1.62), body, 1.12, -.02, -1.55)                       // door, slid back
  add(new T.BoxGeometry(.04, .38, .5), glass, 1.17, .3, -1.55)
  add(new T.BoxGeometry(.04, .42, .55), glass, -1.03, .3, -.05)                          // right side window
  for (const z of [-.85, .75]) add(new T.BoxGeometry(.1, 1.35, .06), dark, 1.05, -.05, z) // door frame
  add(new T.BoxGeometry(.1, .06, 1.6), dark, 1.05, .62, -.05)
  // the door gunner: helmet with a visor, shoulders, arms on the spade grips
  const gun = new T.Group(); gun.position.set(1.05, -.1, -.05); g.add(gun)
  add(new T.BoxGeometry(.42, .55, .36), suit, -.22, .1, 0, 0, 0, 0, gun)
  add(new T.SphereGeometry(.15, 12, 10), dark, -.2, .52, 0, 0, 0, 0, gun)
  add(new T.BoxGeometry(.05, .1, .24), glass, -.07, .5, 0, 0, 0, 0, gun)
  for (const sd of [-1, 1]) add(new T.BoxGeometry(.32, .09, .09), suit, -.02, .2, sd * .15, 0, 0, -.25, gun)
  // a rotary gun on a pintle, pointing out of the door (+x)
  add(new T.CylinderGeometry(.03, .03, .55, 8), dark, .05, -.18, 0, 0, 0, 0, gun)       // pintle post
  const rot = new T.Group(); rot.position.set(.32, .14, 0); gun.add(rot)
  add(new T.BoxGeometry(.38, .16, .16), dark, -.05, 0, 0, 0, 0, 0, rot)
  const drum = new T.Group(); drum.position.x = .36; rot.add(drum)
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(new T.CylinderGeometry(.014, .014, .62, 6), dark, .28, Math.cos(a) * .045, Math.sin(a) * .045, 0, 0, Math.PI / 2, drum) }
  add(new T.TorusGeometry(.05, .012, 6, 12), dark, .5, 0, 0, 0, Math.PI / 2, 0, drum)
  add(new T.BoxGeometry(.22, .2, .14), new T.MeshStandardMaterial({ color: 0x3e4430, roughness: .7 }), -.12, -.14, .16, 0, 0, 0, rot) // ammo can
  const muzzle = new T.Object3D(); muzzle.position.set(.95, 0, 0); rot.add(muzzle)
  const flash = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: new T.Color(9, 5, 1.6), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); flash.position.copy(muzzle.position); flash.scale.setScalar(0); rot.add(flash)
  // stub wings, rocket pods and skids
  for (const sd of [-1, 1]) {
    add(new T.BoxGeometry(1.4, .1, .7), body, sd * 1.4, .05, -.1 + (sd > 0 ? -1.05 : 0), 0, 0, sd * -.08)
    add(new T.CylinderGeometry(.2, .2, 1.1, 10), dark, sd * 1.95, -.2, -.05 + (sd > 0 ? -1.05 : 0), Math.PI / 2)
    add(new T.CylinderGeometry(.05, .05, 3.6, 8), dark, sd * .95, -1.35, .1, Math.PI / 2)
    for (const z of [-.8, .9]) add(new T.CylinderGeometry(.04, .04, .7, 6), dark, sd * .82, -1.0, z, 0, 0, sd * .35)
  }
  add(new T.SphereGeometry(.28, 12, 10), dark, 0, -.75, 1.9)
  // the thermal camera ball under the chin, its lens glinting, and a wire cutter over the canopy
  add(new T.SphereGeometry(.2, 14, 10), dark, -.45, -.9, 1.35)
  add(new T.CircleGeometry(.08, 12), new T.MeshStandardMaterial({ color: 0x101820, roughness: .05, metalness: 1, emissive: 0x203040, emissiveIntensity: .6 }), -.45, -.9, 1.555)
  add(new T.BoxGeometry(.05, .5, .06), dark, 0, 1.0, 1.8, -.5)
  // antennas: two blades on the spine, a whip on the tail, a dome on the engine deck
  for (const z of [-1.9, -3.2]) add(new T.BoxGeometry(.03, .38, .16), dark, 0, .82 + (z < -2 ? -.05 : .1), z, -.25)
  add(new T.CylinderGeometry(.008, .012, 1.3, 5), dark, .12, 1.3, -5.6, -.5)
  add(new T.SphereGeometry(.16, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), dark, 0, 1.3, .6)
  // the mark on each side of the cabin, the tail number on the boom
  const decal = (tex, w, h, x, y, z, ry) => { const p = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: tex, transparent: true, roughness: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); p.position.set(x, y, z); p.rotation.y = ry; g.add(p) }
  const mk = heliDecals()
  decal(mk.mark, .7, .7, -1.06, .2, .6, -Math.PI / 2); decal(mk.mark, .7, .7, 1.09, .25, -2.25, Math.PI / 2)
  decal(mk.num, 1.3, .32, .3, .55, -4.3, Math.PI / 2 - .06); decal(mk.num, 1.3, .32, -.3, .55, -4.3, -Math.PI / 2 + .06)
  // searchlight under the nose
  add(new T.CylinderGeometry(.16, .2, .25, 12), dark, .62, -.85, 1.5, Math.PI / 2)
  const lens = new T.Mesh(new T.CircleGeometry(.15, 16), new T.MeshBasicMaterial({ color: new T.Color(4, 4, 4) })); lens.position.set(.62, -.85, 1.63); g.add(lens)
  // navigation lights and strobes, each with a glow
  const glowAt = (c, x, y, z, s) => { const sp = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: c, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); sp.position.set(x, y, z); sp.scale.setScalar(s); g.add(sp); return sp }
  const nav = (c, x, y, z) => { const s = new T.Mesh(new T.SphereGeometry(.06, 8, 6), new T.MeshBasicMaterial({ color: c })); s.position.set(x, y, z); g.add(s); return s }
  const beacon = nav(0xff2010, 0, 1.4, -1.2); nav(0xff2010, -2.05, .1, -.1); nav(0x20ff40, 2.05, .1, -1)
  const bGlow = glowAt(new T.Color(3, .3, .2), 0, 1.4, -1.2, 1)
  glowAt(new T.Color(3, .3, .2), -2.05, .1, -.1, .7); glowAt(new T.Color(.3, 3, .6), 2.05, .1, -1, .7)
  const strobe = glowAt(new T.Color(9, 9, 9), 0, 1.15, -6.9, 0)
  // rotors: a lit disc with blur rings and four thin blades
  const mast = new T.Group(); mast.position.set(0, 1.55, -.1); g.add(mast)
  const discMat = new T.MeshBasicMaterial({ map: rotorTex(), color: 0x8a8c88, transparent: true, opacity: .45, depthWrite: false, side: T.DoubleSide })
  const disc = new T.Mesh(new T.CircleGeometry(5.6, 48), discMat); disc.rotation.x = -Math.PI / 2; mast.add(disc)
  const blades = new T.Group(); mast.add(blades)
  for (let i = 0; i < 4; i++) { const b = new T.Mesh(new T.BoxGeometry(.28, .04, 5.5), dark); b.position.z = 2.75; const p = new T.Group(); p.rotation.y = i * Math.PI / 2; p.add(b); blades.add(p) }
  const tail = new T.Group(); tail.position.set(.15, 1.15, -6.75); g.add(tail)
  const td = new T.Mesh(new T.CircleGeometry(.9, 24), discMat); td.rotation.y = Math.PI / 2; tail.add(td)
  for (let i = 0; i < 2; i++) { const b = new T.Mesh(new T.BoxGeometry(.03, 1.7, .14), dark); b.rotation.x = i * Math.PI / 2; tail.add(b) }
  g.traverse(o => { if (o.isMesh || o.isSprite) o.frustumCulled = false })
  return {
    g, muzzle, lens, beacon,
    spin(dt, t) {
      blades.rotation.y += dt * 28; tail.rotation.x += dt * 40; drum.rotation.x += dt * (this.firing ? 60 : 0)
      const on = (t * 1.4 % 1) < .15; beacon.visible = on; bGlow.scale.setScalar(on ? 1 : 0)
      strobe.scale.setScalar((t * .9 % 1) < .05 ? 3 : 0)
      flash.scale.setScalar(this.firing && Math.random() < .7 ? .9 + Math.random() * .8 : 0)
    },
    // where the gunner is aiming (a world point)
    aim(p) { const l = rot.parent.worldToLocal(p.clone()); rot.rotation.set(0, -Math.atan2(l.z, l.x) * .9, Math.atan2(l.y - .14, Math.hypot(l.x, l.z)) * .9) },
    muzzleWorld() { return muzzle.getWorldPosition(V()) },
    lampWorld() { return lens.getWorldPosition(V()) },
  }
}
// the city burning on the horizon behind the window, so the helicopter stands out against it at night
export function skyCard() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const x = c.getContext('2d')
  const gr = x.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#05060a'); gr.addColorStop(.45, '#1a1218'); gr.addColorStop(.7, '#6a2c14'); gr.addColorStop(.82, '#b05a20'); gr.addColorStop(1, '#2a140a')
  x.fillStyle = gr; x.fillRect(0, 0, 1024, 256)
  // smoke columns lit from below
  for (let i = 0; i < 7; i++) { const cx = 60 + Math.random() * 900, w = 40 + Math.random() * 70; const sg = x.createLinearGradient(0, 200, 0, 20); sg.addColorStop(0, 'rgba(120,60,30,.55)'); sg.addColorStop(1, 'rgba(20,14,14,0)'); x.fillStyle = sg; x.beginPath(); x.moveTo(cx - w * .3, 205); x.quadraticCurveTo(cx - w, 100, cx - w * .2 + Math.random() * 60, 10); x.lineTo(cx + w * .6 + Math.random() * 60, 10); x.quadraticCurveTo(cx + w, 110, cx + w * .3, 205); x.fill() }
  // rooftops, masts and a few lit windows
  x.fillStyle = '#07070a'; let px = 0
  while (px < 1024) { const w = 20 + Math.random() * 60, h = 14 + Math.random() * 46; x.fillRect(px, 230 - h, w, 40 + h); if (Math.random() < .2) x.fillRect(px + w / 2, 230 - h - 22, 2, 22); for (let k = 0; k < 4; k++) if (Math.random() < .5) { x.fillStyle = Math.random() < .5 ? '#d89040' : '#e8c070'; x.fillRect(px + 3 + Math.random() * (w - 6), 236 - h + Math.random() * h, 2, 2); x.fillStyle = '#07070a' } px += w }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace
  const m = new T.Mesh(new T.PlaneGeometry(220, 55), new T.MeshBasicMaterial({ map: t, fog: false, depthWrite: false }))
  m.material.color.setScalar(1.15); return m
}

// ------------------------------------------------------------------------------------------- the chapter
export class Chapter {
  constructor(G, h) {
    this.G = G; this.h = h   // h: startMap, toMenu, ui, camera, pipe, W
    this.active = false
  }
  // the Chapter 1 card on the menu sends us here
  begin(diff, time = 'night', n = 1) {
    this.active = true; this.diff = diff; this.time = time === 'day' ? 'day' : 'night'; this.n = n
    if (MODS[n]) return MODS[n].begin(this, diff)
    this.card('CHAPTER 1', 'Take Back',
      `A scientist has been taken from a research site, together with the intel he was carrying. Team TB-07 is sent in ${this.time === 'day' ? 'by day' : 'at night'} to bring both back, with OVERWATCH running the operation from the other end of the radio.<br><br>OVERWATCH puts him in the main house of a compound held by the Vrana Brigade, a militia that sells to whoever pays. Get past the checkpoint, through the courtyard and into the house, then find him.<br><br><small>You are Officer Matthews. With you: Carl Richards and Rick Owens.</small>`,
      'Begin', () => this.h.startMap({ map: 'checkpoint', time: this.time, squad: 2, diff, chapter: 1 }))
  }
  // after Chapter 1 there is no squad to pick you up: going down is the end
  get noRevive() { return this.active && (this.G.last?.chapter || 1) > 1 }
  // a chapter map is built but not sealed yet: lay the chapter's own props, enemies and objectives into it
  prep(w, map, opts) {
    if (MODS[opts.chapter]) return MODS[opts.chapter].prep(this, w, map, opts)
    if (opts.map === 'checkpoint') {
      // who supplies the Brigade: Halberd crates stacked by the garages, and the crow sprayed on the walls
      halberdCrate(w, -16.5, 0, -63.5, .1); halberdCrate(w, -16.4, .7, -63.6, .16); halberdCrate(w, -14.8, 0, -64.2, -.2)
      halberdCrate(w, 19.3, 0, -85.2, 1.5)
      crowTag(w, -19.8, 1.9, -86.6, Math.PI / 2, 1.4)
      crowTag(w, 31.78, 1.8, -90, -Math.PI / 2, 1.6, true); crowTag(w, -31.78, 1.9, -93, Math.PI / 2, 1.5)
    }
    if (opts.map === 'house') {
      const Y3 = map.trap.y
      // the board on the trap room wall: photographs of the three of you, taken before you ever left base
      surveillanceBoard(w, map.trap.x1 - .17, Y3 + 1.6, -83.2, -Math.PI / 2)
      w.lamp(V(map.trap.x1 - 1.4, Y3 + 2.4, -83.2), 0xffd8b0, 3, 4.5)   // just enough light to read it by
    }
  }
  // a full-screen story card with one button
  card(kicker, title, body, btn, go, alt) {
    $('stK').textContent = kicker; $('stT').textContent = title; $('stB').innerHTML = body
    const b = $('stGo'); b.textContent = btn; b.onclick = () => { A.menuGo(); go() }
    const a = $('stAlt'); a.hidden = !alt; if (alt) { a.textContent = alt[0]; a.onclick = () => { A.menuGo(); alt[1]() } }
    this.h.ui.show('story')
    if (document.pointerLockElement) document.exitPointerLock()
  }
  // called by startMap once a chapter map is built
  onStart(map, opts) {
    const G = this.G
    if (MODS[opts.chapter]) return MODS[opts.chapter].onStart(this, map, opts)
    if (opts.map === 'checkpoint') {
      map.objectives[0].text = 'You have been spotted: fight through the checkpoint'
      map.objectives[map.objectives.length - 1].text = 'Get to the main house door'
      this.spotted(map)
    }
    if (opts.map === 'house') {
      this.house = map
      setTimeout(() => this.active && this.G.state === 'play' && this.line(`${SQUAD[0]}: We're in. Stairs at the back. Keep moving up.`, 'vo-inside'), 1600)
      setTimeout(() => this.active && this.G.state === 'play' && this.line('OVERWATCH: Overwatch copies. The package is on the top floor. Go and get him.', 'vo-ow-house', 4, { vol: 1.1 }), 5600)
    }
  }
  // an objective was just completed on a chapter map
  objective(key, i) {
    if (this.n > 1) return MODS[this.n].objective(this, key, i)
    if (key !== 'house') return
    if (i === 2) this.line(`${SQUAD[1]}: Offices are clear. Keep going, next floor.`, 'vo-offices', 4.2)
    if (i === 4) this.line(`${SQUAD[0]}: Top floor. He should be through that door.`, 'vo-topfloor', 3)
  }
  // a subtitle with its recorded line (the subtitle still shows if the sound has not loaded)
  // a spoken line: the subtitle stays up at least as long as the recording (plus a beat), so a slower take never loses its words early
  line(text, vo, dur, o) {
    let d = dur ?? 3
    const src = vo ? A.say(vo, o) : null
    if (src) d = Math.max(d, src.buffer.duration + (o?.delay || 0) + .4)
    this.sub(text, d); this.G.commsT = Math.max(this.G.commsT || 0, d + .6)
  }
  // the opening: a searchlight on the hut roof swings round onto the team, the siren starts, the post opens fire
  spotted(map) {
    const G = this.G, w = G.world
    const p = V(-8.2, 3.6, 3.2)
    const L = w.lamp(p, 0xf2f4ff, 0, 60, { spot: true, shadow: true }); L.angle = .16; L.target = V(-20, 0, 10)
    const s = glow(w, p, 0xe8eeff, 0); const head = new T.Mesh(new T.CylinderGeometry(.22, .28, .5, 12), new T.MeshStandardMaterial({ color: 0x222222, metalness: .6, roughness: .5 }))
    head.position.copy(p); head.rotation.z = Math.PI / 2; w.add(head)
    let t = 0, lit = false, stopSiren = null; this.pushed = false
    const day = this.time === 'day'
    w.update.push(dt => {
      t += dt
      // a slow sweep across the road, then it finds you
      const P = G.player.pos
      if (t < 2.4) { const a = -1.1 + t * .55; L.target.set(p.x + Math.sin(a) * 30, 0, p.z + Math.cos(a) * 30) }
      else L.target.lerp(P.clone().add(V(0, .8, 0)), Math.min(1, dt * (t < 3.2 ? 3 : 6)))
      L.power = Math.min(day ? 60 : 260, t * 400); s.scale.setScalar(Math.min(day ? 1.2 : 3, t * 4))
      head.lookAt(L.target); head.rotateX(Math.PI / 2)
      if (t > 2.9 && !lit) {
        lit = true; stopSiren = A.siren(16, .045); A.voice('shout', V(-5, 0, 4))
        G.contact = true
        for (const e of G.enemies) if (e.group === 1) { e.alert = 1; e.react = .6 + Math.random() * .8; e.lastSeen = P.clone() }
        this.h.ui.objective(map.objectives[0].text)
        if (this.time === 'day') this.line(`${SQUAD[0]}: Contact! The tower's seen us, they're opening up!`, 'vo-spotted-day', 3)
        else this.line(`${SQUAD[0]}: Searchlight! They've made us!`, 'vo-spotted', 2.6)
      }
      if (t > 6.5 && !this.pushed) { this.pushed = true; this.line(`${SQUAD[1]}: Push through! Get to the courtyard!`, 'vo-push', 2.6) }
    })
    this.stopSiren = () => stopSiren && stopSiren()
  }
  // a map's last objective is done
  done(key) {
    if (this.n > 1) return MODS[this.n].done(this, key)
    if (key === 'checkpoint') { this.stopSiren?.(); this.h.startMap({ ...this.G.last, map: 'house', loadTitle: 'Chapter 1 · The main house' }); return true }
    return false
  }
  sub(text, dur = 3.5) {
    const s = $('sub'); s.textContent = text; s.classList.add('on'); clearTimeout(this.subT); this.G.subLeft = dur; this.subT = setTimeout(() => { if (!['play', 'scene', 'dead', 'pause'].includes(this.G.state)) s.classList.remove('on') }, dur * 1000)
  }
  fade(k) { $('fade').style.opacity = k }
  quit() { for (const k in MODS) MODS[k].quit?.(this); this.active = false; A.hush(); this.stopSiren?.(); this.rotor?.stop(); this.rotor = null; this.wash?.stop(.2); this.wash = null; this.G.slowT = 0; A.muffle(false); this.fade(0); $('sub').classList.remove('on') }

  // ----------------------------------------------------------------------------------------- the trap
  trap() {
    const G = this.G, P = G.player, cam = this.h.camera, W = this.h.W, map = this.house, TR = map.trap
    G.state = 'scene'; this.h.ui.show('scene')
    if (document.pointerLockElement) document.exitPointerLock()
    const Y = TR.y, night = this.time !== 'day'
    // the team mates come in behind you and stop
    const spots = [V(-1.3, Y, -79.4), V(2.2, Y, -78.4)]
    G.allies.forEach((a, i) => {
      if (a.g.position.distanceTo(spots[i]) > 3) a.g.position.copy(spots[i]).add(V(0, 0, 2.2))
      a.script = (dt, s) => {
        if (s.scriptDead) return
        const to = spots[i].clone().sub(s.g.position); to.y = 0
        if (to.length() > .3) { s.move(to.normalize(), 1.4, dt); s.play('aimWalk') } else s.play(i ? 'aim' : 'ready', .4)
        s.face(this.hp ? this.hp.clone() : V(spots[i].x, 0, TR.z1 - 5), dt, 4)
      }
    })
    for (const e of G.enemies) e.dead = true
    // the city burning behind the window (by day the grey sky does the same job)
    let sky = null
    if (night) { sky = skyCard(); sky.position.set(0, Y + 4, TR.z1 - 75); G.scene.add(sky) }
    // the helicopter waits below the window, side on, so the open door and its gunner face the room
    const H = makeHeli(); H.g.scale.setScalar(1.3); H.g.position.set(-6, Y - 16, TR.z1 - 12); G.scene.add(H.g); this.heli = H
    const spot = G.world.lamp(V(0, Y, TR.z1 - 8), 0xf6f8ff, 0, 70, { spot: true, shadow: true }); spot.angle = .3
    spot.target = V(0, Y + 3, TR.z0)
    const flare = glow(G.world, V(), 0xffffff, 0)
    const beam = cone(G.world, V(), 16, 2.6, 0xe8eeff, 0, V(0, 0, 1))
    this.rotor = A.rotor(); this.wash = A.hum('heli-close', 1.2, .8)
    const start = { yaw: P.yaw, pitch: P.pitch, pos: cam.position.clone() }
    const yaw0 = 0   // looking at the window (-z)
    let t = 0, fireT = 0, downed = [false, false], hitMe = false, blown = false, lines = {}, dustT = 0, shake = 0
    const say = (at, text, dur, vo, o) => { if (t >= at && !lines[at]) { lines[at] = 1; this.line(text, vo, dur, o) } }
    // the team searches the room first (chair, tray, camera, table), then the rotors come: D shifts everything after
    const D = 8.6
    const aim = (x, y, z) => { const c = start.pos, dx = x - c.x, dz = z - c.z; return { yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(y - c.y, Math.hypot(dx, dz)) } }
    const looks = [[0, aim(0, Y + .5, -80.5)], [3.4, aim(1, Y + .1, -80.2)], [6.2, aim(-4.7, Y + .85, -83.4)], [9.4, aim(-2.4, Y + 1.3, -78.3)], [D + 3.6, { yaw: yaw0 + .05, pitch: .06 }]]
    const room = () => V((Math.random() - .5) * 12, Y + .3 + Math.random() * 2.6, TR.z0 - .5 - Math.random() * 9)
    const winC = V(0, Y + (TR.win.y0 + TR.win.y1) / 2, TR.z1 + .1)
    // plaster and splinters knocked out of the walls and ceiling, and dust that fills the room
    const chunks = (p, n, up = 1) => { const B = G.nades, mats = [0x8a847a, 0x5a4a3a, 0x9a968c]; for (let i = 0; i < n; i++) { const m = new T.Mesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ color: mats[i % 3], roughness: .95 })), sz = .02 + Math.random() * .06; m.scale.set(sz, sz * .6, sz * 1.2); m.position.copy(p); G.scene.add(m); B.bits.push({ m, t: 0, v: V((Math.random() - .5) * 4, Math.random() * 3 * up, (Math.random() - .5) * 4 + 1), spin: V(Math.random() * 12, Math.random() * 12, 0), floor: Y + .02, rest: false }) } }
    const dust = (p, big) => G.nades.cloud(p, { emit: .3, life: big ? 16 : 9, tail: 5, rMax: big ? 2.6 : 1.2, max: big ? 6 : 2, color: night ? 0x9a948a : 0xb8b2a6, emissive: 0x0a0908, o: big ? .5 : .4, size: big ? [1.4, 4] : [.6, 2], rise: .05 })
    G.scn = {
      sat: 1, dark: 0, ko: 0, lid: 0, heart: 0, breath: 0, glare: 0,
      update: dt => {
        t += dt
        const u = this.h.pipe.u
        // camera: turn to face the window, then (once hit) drop to the floor and tip over
        let yaw = start.yaw, pitch = start.pitch
        for (const [at, L] of looks) if (t > at) { const k = ease((t - at) / 1.6); yaw = lerpAng(yaw, L.yaw, k); pitch += (L.pitch - pitch) * k }
        let px = start.pos.x, py = start.pos.y, pz = start.pos.z, roll = 0
        if (t > D + 9.2) { const f = ease((t - D - 9.2) / 1.1); py -= f * 1.15; roll = f * .85; pitch += (.2 - pitch) * f; yaw += f * .12 }
        // the building shakes with the rotors, then the gun hammers it
        const wash = Math.max(0, Math.min(1, (t - D - 2) / 5)) * (t < D + 14 ? 1 : Math.max(0, 1 - (t - D - 14) / 3))
        shake = Math.max(shake * Math.exp(-dt * 5), wash * .25)
        const j = shake * .02
        cam.position.set(px + (Math.random() - .5) * j, py + (Math.random() - .5) * j, pz)
        cam.rotation.set(pitch + (Math.random() - .5) * j * 1.5, yaw + (Math.random() - .5) * j * 1.5, roll, 'YXZ')
        P.pos.set(px, Y, pz)
        // dialogue
        say(.6, `${SQUAD[0]}: Room's empty. Where's the package?`, 2.6, 'vo-empty')
        say(3.4, `${SQUAD[1]}: Chair, cut ropes, food... like someone was kept here.`, 4.6, 'vo-signs')
        say(8.6, 'MATTHEWS: No. It\'s staged. There was never anyone here.', 4.6, 'vo-staged')
        say(D + 4.4, `${SQUAD[0]}: Rotors! Helicopter, outside the window!`, 2.6, 'vo-heli')
        // rotor noise rises from below; dust trickles off the ceiling and the panes buzz in their frames
        this.rotor.set(Math.min(1, Math.max(0, (t - D - 2.2) / 4)) * (t > D + 14 ? Math.max(.25, 1 - (t - D - 14) / 4) : 1))
        this.wash.set(wash)
        dustT -= dt
        if (wash > .2 && dustT <= 0) { dustT = .25 / wash; G.nades.sprite(G.nades.dustMat, V((Math.random() - .5) * 10, Y + 3.2, TR.z0 - 1 - Math.random() * 8), .15, 2.2, { v: V(0, -1.2, 0), g: 1.5, grow: 1.2, fade: .35, drag: .4 }) }
        if (!blown) for (const pn of map.panes) pn.position.z = TR.z1 + .02 + Math.sin(t * 60 + pn.position.x) * .004 * wash
        // the helicopter climbs into the window, turning its open door to the room
        const rise = ease((t - D - 4.4) / 3.2)
        const leave = ease((t - D - 13.5) / 4)
        H.g.position.set(-6 + rise * 6.4 - leave * 14, Y - 16 + rise * 18.3 - leave * 3, TR.z1 - 12 + rise * 2.4 - leave * 6)
        H.g.rotation.set(Math.sin(t * .7) * .03 + leave * .1, -Math.PI / 2 + .62 - rise * .32 + leave * .9, -.12 + rise * .1 + Math.sin(t * .9) * .035 - leave * .3)
        H.spin(dt, t)
        // its searchlight: up across the ceiling as it rises, then hunting through the room
        const lp = H.lampWorld(), on = rise > .15 ? Math.min(1, (rise - .15) * 3) * (1 - leave) : 0
        spot.p.copy(lp).addScaledVector(spot.target.clone().sub(lp).normalize(), .6); spot.power = on * 1400; flare.position.copy(lp); flare.scale.setScalar(on * (.45 + G.scn.glare * 1.1 + Math.random() * .1))
        beam.position.copy(lp); beam.quaternion.setFromUnitVectors(V(0, -1, 0), spot.target.clone().sub(lp).normalize()); 
        const hunt = t < D + 7.4 ? V(Math.sin(t * .8) * 4, Y + 3 - rise * 1.5, TR.z0 - 2) : t < D + 9 ? cam.position.clone().add(V(Math.sin(t * 1.3) * 2.5, -.5, 0)) : cam.position.clone().add(V(0, -.6, 0))
        spot.target.lerp(hunt, Math.min(1, dt * 2.5))
        const toCam = cam.position.clone().sub(lp).normalize(), bd = spot.target.clone().sub(lp).normalize()
        G.scn.glare = on * Math.pow(Math.max(0, toCam.dot(bd)), 12) * .9
        // the fake light shaft reads as a white disc when you look straight down it, so it fades out there (the glare takes over)
        beam.material.uniforms.k.value = on * .12 * Math.max(0, 1 - Math.pow(Math.max(0, toCam.dot(bd)), 3))
        this.hp = H.g.position.clone()
        // the gun opens up: the window blows in, then the room, then the team, then you
        H.firing = t > D + 7.6 && t < D + 11.8
        const tgt = t < D + 8.2 ? winC.clone().add(V((Math.random() - .5) * 6, 0, 2)) : t < D + 9.3 ? (G.allies[t < D + 8.9 ? 0 : 1]?.chestP || cam.position).clone() : room()
        H.aim(tgt)
        if (t > D + 7.6 && !blown) {
          blown = true; shake = 2.2
          A.play('blowout', { vol: 1.8 }); A.play('debris', { vol: 1, delay: .5 })
          G.shockAt?.(winC, .7)
          for (const pn of map.panes) if (pn.visible) { pn.visible = false; G.fx.shatter(pn, V(0, .25, 1), G.world, { n: 46, speed: 3.6 }) }
          // a spray of glittering glass dust caught in the searchlight
          const gm = G.nades.whiteMat
          for (let i = 0; i < 60; i++) G.nades.sprite(gm, winC.clone().add(V((Math.random() - .5) * 9, (Math.random() - .5) * 2, 0)), .035, .6 + Math.random() * .9, { v: V((Math.random() - .5) * 3, Math.random() * 2, 3 + Math.random() * 6), g: 9, drag: .6, fade: 1 }).material.color.setRGB(1.4, 1.6, 1.8)
          for (let i = 0; i < 4; i++) { chunks(winC.clone().add(V((Math.random() - .5) * 8, (Math.random() - .5) * 2, .2)), 6); }
          dust(winC.clone().add(V(-2.5, -1.2, 1.5)), true); dust(winC.clone().add(V(2.5, -1.2, 1.5)), true)
        }
        if (H.firing) {
          fireT -= dt
          if (fireT <= 0) {
            fireT = .055 + Math.random() * .03
            const from = H.muzzleWorld(), to = t < D + 9.3 ? tgt.clone().add(V((Math.random() - .5) * .8, (Math.random() - .5) * .8, 0)) : room()
            G.fx.tracer(from, to, true); A.heavyGun(from); G.boom?.(from, 420, 0xffb060)
            const d = to.clone().sub(from).normalize(), hh = G.world.ray(from, d, 40)
            if (hh) { const hp = from.clone().addScaledVector(d, hh.t); G.fx.impact(hp, hh.n); if (Math.random() < .35) chunks(hp.clone().addScaledVector(hh.n, .05), 3); if (Math.random() < .12) dust(hp.clone().setY(Y), false) }
            if (Math.random() < .3) G.fx.blood(to, d, G.world)
            shake = Math.max(shake, .9)
          }
        }
        G.allies.forEach((a, i) => {
          const at = D + 8.3 + i * .65
          if (t > at && !downed[i]) { downed[i] = true; a.scriptDead = true; a.die(false); G.fx.blood(a.chestP, V(0, 0, 1), G.world) }
        })
        // you are hit: the world slows, goes white for a heartbeat, and you drop
        if (t > D + 9.15 && !hitMe) {
          hitMe = true; P.hurt = 1; shake = 3; A.voice('hurt'); A.play('hit-me', { vol: 1.1 }); W.rig.visible = false
          G.fx.blood(cam.position.clone().add(V(0, -.3, -.4)), V(0, -.2, 1), G.world); G.slowT = 1.3; u.flash.value = 3
          P.deaf = 6; A.ear('ring', .55)
        }
        if (hitMe) {
          const s = t - D - 9.15
          P.hurt = Math.max(P.hurt, .35 + Math.sin(t * 2.2) * .12); A.muffle(true)
          // slipping in and out: the eyes roll shut and drag back open, each time a little heavier
          const lidCycle = s < 1.6 ? 0 : Math.pow(Math.max(0, Math.sin((s - 1.6) * .85)), 3) * Math.min(1, .55 + (s - 1.6) * .06)
          G.scn.lid = Math.min(1, Math.max(lidCycle, ease((t - D - 17.8) / 1.6)))
          G.scn.ko = Math.min(1, .45 + Math.min(.4, s * .08) + Math.sin(t * .7) * .12)
          G.scn.heart = Math.min(1, s * .5); G.scn.breath = s > 2 ? Math.min(.8, (s - 2) * .3) : 0
        }
        // the colour drains, the radio speaks, the lights go out
        G.scn.sat = 1 - ease((t - D - 9.5) / 3) * .8
        G.scn.dark = ease((t - D - 10) / 4) * .45
        say(D + 12, 'OVERWATCH: Package delivered. Nobody walks out of there.', 3.4, 'vo-radio', { vol: 1.1, low: 3200 })
        say(D + 15.4, 'MATTHEWS: That voice... that was Overwatch. Our own people sold us out.', 4.2, 'vo-sold2', { low: 2600 })
        this.fade(ease((t - D - 19.6) / 1.8))
        if (t > D + 21.8) {
          G.scene.remove(H.g); if (sky) G.scene.remove(sky); this.rotor.stop(); this.rotor = null; this.wash.stop(.3); this.wash = null; G.slowT = 0
          this.hospital()
        }
      },
    }
  }

  // ----------------------------------------------------------------------------------------- the hospital
  async hospital() {
    const G = this.G, cam = this.h.camera, W = this.h.W
    $('sub').classList.remove('on')
    await this.h.startMap({ map: 'hospital', time: 'night', diff: this.diff, chapter: 1, scene: true, squad: 0, loadTitle: '', keepFade: true })
    W.rig.visible = false
    G.state = 'scene'; this.h.ui.show('scene')
    if (document.pointerLockElement) document.exitPointerLock()
    G.player.hurt = .5
    // the back corridor runs along -z; the trolley rolls down it with you on your back
    const z0 = -14, z1 = -40, x = -.7
    let t = 0, lines = {}
    const say = (at, text, dur, vo, o) => { if (t >= at && !lines[at]) { lines[at] = 1; this.line(text, vo, dur, o) } }
    // the medics walking alongside: two of the squad models, blurred like every face
    const { Soldier, staffReady } = await import('./actors.js')
    await staffReady()
    // a nurse at the head of the trolley and Dr Varga, the surgeon, beside it: the same faces you wake up to in Chapter 2
    const medics = [new Soldier(G, { p: V(x - .85, 0, z0 + .3), yaw: Math.PI, team: 'ally', look: 'okoro', faction: 'doctor' }), new Soldier(G, { p: V(x + .85, 0, z0 - .6), yaw: Math.PI, team: 'ally', look: 'voss', faction: 'doctor' })]
    medics.forEach((m, i) => { m.script = (dt, s) => { s.play('jog', .3, false, .8); if (i && lines[6.8] && t < 15) s.talk = .1 }; G.allies.push(m) })
    // tube lights along the ceiling, sliding past overhead (one in three dead)
    const tubeM = new T.MeshBasicMaterial({ color: new T.Color(2.2, 2.3, 2.4) })
    for (let zz = -15; zz > -45; zz -= 3.4) {
      const dead = Math.abs(zz + 25.2) < .1
      const tb = new T.Mesh(new T.BoxGeometry(.18, .04, 1.3), dead ? new T.MeshStandardMaterial({ color: 0x777777 }) : tubeM); tb.position.set(x, 2.97, zz); G.world.add(tb)
      if (!dead) G.world.lamp(V(x, 2.7, zz), 0xe4ecef, 2.6, 6, { flicker: zz < -38 ? .5 : 0 })
    }
    A.muffle(true)
    G.scn = {
      sat: .45, dark: .2, ko: .7, lid: 1, heart: .8, breath: .5, glare: 0,
      update: dt => {
        t += dt
        const k = Math.min(1, t / 17), z = z0 + (z1 - z0) * k
        G.player.pos.set(x, 0, z)
        // lying flat: looking up at the ceiling lights sliding past, head rolling a little
        cam.position.set(x + Math.sin(t * 1.7) * .03, 1.05 + Math.sin(t * 7) * .01, z)
        cam.rotation.set(1.02 + Math.sin(t * .6) * .08, Math.PI + Math.sin(t * .4) * .15, Math.sin(t * .8) * .06, 'YXZ')
        medics.forEach((m, i) => { m.g.position.set(x + (i ? .85 : -.85), 0, z + (i ? -.5 : .4)); m.yaw = Math.PI; m.g.rotation.y = Math.PI + (i ? .4 : -.4) })
        // the eyes drag open, roll shut, open again: each time the world is further away
        const blink = t < 2 ? 1 - ease(t / 2) * .85 : (t > 5.2 && t < 7) ? Math.max(.15, Math.sin((t - 5.2) / 1.8 * Math.PI)) : (t > 10.5 && t < 12.6) ? Math.max(.12, Math.sin((t - 10.5) / 2.1 * Math.PI) * .95) : t > 15 ? .1 + ease((t - 15) / 2) * .9 : .12 + Math.sin(t * 1.9) * .05
        G.scn.lid = blink
        G.scn.ko = Math.min(1, .36 + Math.sin(t * .55) * .12 + blink * .25 + Math.max(0, t - 14) * .06)
        G.scn.glare = .12 + Math.sin(t * 2.4) * .05
        this.fade(Math.max(0, 1 - t / .5) + ease((t - 16.6) / 1.4))
        say(1.4, 'MEDIC: Stay with us. Can you hear me? Stay with me!', 3.2, 'vo-medic', { low: 1800 })
        say(6.8, 'SURGEON: Two gunshot wounds. He\'s lost a lot of blood.', 3.2, 'vo-doctor1', { low: 2200 })
        say(12.4, 'SURGEON: Theatre two. Now. Move!', 2.6, 'vo-doctor2', { low: 2200 })
        G.player.hurt = .35 + Math.sin(t * 1.3) * .15
        if (t > 18.2 && !this.ended) { this.ended = true; this.end() }
      },
    }
  }
  end() {
    const G = this.G
    A.muffle(false); this.fade(0); clearTimeout(this.subT); $('sub').classList.remove('on'); $('sub').textContent = ''
    G.state = 'menu'
    for (const a of G.allies) a.script = null
    this.card('CHAPTER 1 COMPLETE', 'Sold out',
      `There was no scientist. There never had been: the chair, the ropes, the tray of food were set dressing, the photographs on the wall were of you, and the intel was the bait. OVERWATCH sold the mission, and the three of you with it, and the helicopter that came for you carried no flag at all.<br><br>Carl Richards and Rick Owens did not make it out. Officer Matthews did, just. His bodycam kept recording the whole time.<br><br><small>Chapter 2: Critical Condition. He wakes in a hospital held by the militia who were paid to be there.</small>`,
      'Continue to Chapter 2', () => { this.ended = false; this.begin(this.diff, 'night', 2) }, ['Back to menu', () => { this.active = false; this.h.toMenu() }])
    this.ended = false
  }
}
