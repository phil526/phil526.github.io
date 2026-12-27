// VAREK AIRFIELD (Chapter 5 only, hidden from the map cards): a regional airport at night in the rain. The route runs
// straight ahead along -z and never turns back:
//   a wet field below the perimeter embankment -> the drainage culvert under it -> the airside grass and the
//   service road, airport security on patrol -> Hangar Three (a cargo plane, and a film set where a fake team in
//   TB-07's uniform is getting ready to start a war on camera) -> across the apron to the control tower -> up the
//   stairwell, floor by floor, to the glass cab at the top -> the roof, in the rain.
import * as T from 'three'
import { V, glowTex, kitMats, crate, pallet, drum, sandbags, barrier, debris, fence, flood, table, chair, pendant, glow, sign, grass, rnd, rr } from '../kit.js'
import { prop, emissive } from '../mats.js'
import { LOOK, sky, slab, stairs, rail, ground, mats } from './common.js'
import { halberdCrate } from '../storykit.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { sr } from '../simready.js'
const MODELS = import.meta.glob('../../models/cargo_plane.glb', { query: '?url', import: 'default', eager: true })
const planeLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)

// wet ground catching a lamp: a soft broken sheen with ripples in it, laid flat on the surface (it's raining)
let sheenTex
function sheen(w, x, y, z, r, color, k = .2) {
  if (!sheenTex) { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256)
    g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(0,0,0,${.2 + Math.random() * .6})`; g.beginPath(); g.ellipse(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 26, 2 + Math.random() * 9, Math.random() * 3, 0, 7); g.fill() }
    sheenTex = new T.CanvasTexture(c) }
  const ms = new T.Mesh(new T.PlaneGeometry(r * 2, r * 2), new T.MeshBasicMaterial({ map: sheenTex, color, transparent: true, opacity: k, blending: T.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }))
  ms.rotation.x = -Math.PI / 2; ms.rotation.z = Math.random() * 6; ms.position.set(x, y + .015, z); ms.renderOrder = 2; w.add(ms) }

// the hangar, the tower shaft and its floors, the cab and the roof
export const HZ0 = -44, HZ1 = -104, TOWER = { x0: -3, x1: 3, z0: -121, z1: -129 }, FLOOR = 3.2, CAB = 12.8, ROOF = 16.4

export function build(w, opts) {
  rnd.seed(5505)
  const m = kitMats()
  const turf = mats.dirt({ tint: 0x4a4e3e }), tarmac = mats.asphalt({ tint: 0x4e5052, dirt: .9 }), conc = m.concrete
  ground(w, turf, 440)
  const stone = prop(0x8a8478, { base: 'wall.concrete', rough: .95, scale: .5, stain: .7 })

  // ------------------------------------------------------------------------------------- the field (z 18..-6)
  grass(w, [-30, -6, -2.4, 18], 360, { color: 0x4e5640, size: 1.2 }); grass(w, [2.4, -6, 30, 18], 360, { color: 0x4e5640, size: 1.2 })
  w.box(mats.dirt({ tint: 0x4a4436 }), 0, .004, 6, 3.2, .008, 26, { collide: false })   // the track worn to the culvert
  for (const sd of [-1, 1]) w.solid(sd * 30, 0, 20, sd * 31, 4, -6)
  w.solid(-31, 0, 20, 31, 4, 21)
  // ------------------------------------------------------------- the embankment (z -6..-22) and the culvert
  { const s = new T.Shape(); s.moveTo(6, 0); s.lineTo(11, 3.4); s.lineTo(17, 3.4); s.lineTo(22, 0); s.lineTo(6, 0)
    for (const [x0, x1] of [[-80, -1.7], [1.7, 80]]) { const g = new T.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false }); g.rotateY(Math.PI / 2); g.translate(x0, 0, 0); w.batch(turf, g) }
    w.solid(-80, 0, -22, -1.6, 4, -6); w.solid(1.6, 0, -22, 80, 4, -6)
    grass(w, [-30, -20, -2, -8], 200, { color: 0x4e5640, size: .9, y: 1.4 }); grass(w, [2, -20, 30, -8], 200, { color: 0x4e5640, size: .9, y: 1.4 }) }
  // the culvert: a concrete box tunnel, a trickle of water down the middle, the grate at the far end bent open
  { const cz0 = -5.6, cz1 = -22.4, cw = 1.35, ch = 2.3
    const head = prop(0x5e5a52, { rough: .95, stain: 1 })
    for (const sd of [-1, 1]) { w.box(conc, sd * (cw + .15), 0, (cz0 + cz1) / 2, .3, ch + .3, cz0 - cz1); w.box(head, sd * 2.4, 0, cz0 + .2, 2, 3.4, .4) ; w.box(conc, sd * 2.4, 0, cz1 - .2, 2, 3.4, .4) }
    w.box(conc, 0, ch, (cz0 + cz1) / 2, cw * 2 + .6, .3, cz0 - cz1)
    w.box(head, 0, ch + .3, cz0 + .2, 3.4, 1.1, .4, { collide: false }); for (let x = -1.4; x < 1.5; x += .35) w.box(prop(0x2a2a24, { rough: 1 }), x + Math.random() * .1, .2 + Math.random() * 1.2, cz0 + .41, .08 + Math.random() * .08, 1.2 + Math.random(), .005, { collide: false }); w.box(conc, 0, ch + .3, cz1 - .2, 3.4, 1.1, .4, { collide: false })
    w.box(new T.MeshStandardMaterial({ color: 0x0a0c0d, roughness: .05, metalness: .8 }), 0, .01, (cz0 + cz1) / 2, .7, .01, cz0 - cz1, { collide: false })
    debris(w, m, [-1.2, cz1, 1.2, cz0], 40)
    for (let x = -1.2; x <= 1.2; x += .2) { const bent = Math.abs(x) < .5; w.box(m.rust, x + (bent ? Math.sign(x || 1) * .25 : 0), bent ? 1.3 : 0, cz1 - .05, .04, bent ? 1 : ch, .04, { collide: false }) }
    w.box(m.rust, 0, ch - .1, cz1 - .05, 2.6, .06, .06, { collide: false }) }
  // lamp posts along the embankment top light the field and the culvert mouth
  for (const x of [-36, -14, 9, 32]) {
    w.box(m.metal, x, 3.4, -12.2, .14, 6, .14, { collide: false }); w.box(m.metal, x, 9.2, -11.6, .2, .12, 1.2, { collide: false })
    const hp = V(x, 9.1, -11); glow(w, hp, 0xffb070, .9); w.lamp(hp.clone().add(V(0, -.2, 0)), 0xffa860, 140, 36, { spot: true, target: V(x * .8, 0, 6), shadow: x === 9 })
  }
  // the grate end of the culvert: light from the airside spills in
  w.lamp(V(0, 1.8, -24.5), 0xffc080, 8, 9)
  // the perimeter fence along the top of the embankment
  fence(w, m, -80, -14, 80, -14, 2.6, 3.4)
  for (let x = -78; x < 80; x += .34) { const t = new T.TorusGeometry(.2, .008, 3, 10); t.rotateY(Math.PI / 2 + .3); t.translate(x, 3.4 + 2.8, -14); w.batch(m.metal, t) }
  // ---------------------------------------------------------------------- airside (z -22..-44): grass and road
  w.box(tarmac, 0, .006, -32, 120, .012, 7, { collide: false })
  for (let x = -56; x < 60; x += 6) w.box(m.white, x, .014, -32, 3, .004, .12, { collide: false })
  grass(w, [-60, -28, 60, -23], 260, { color: 0x4e5640, size: .7 })
  for (let x = -54; x <= 54; x += 9) { glow(w, V(x, .2, -26.5), 0x3a6aff, .22); w.box(m.metal, x, 0, -26.5, .1, .2, .1, { collide: false }) }
  // the security post: a hut with its light on, a barrier arm across the road, a car
  { const hx = 12, hz = -38
    w.box(mats.render({ color: 0xd0ccc0, peel: .1, brick: 0 }), hx, 0, hz, 3, 2.6, 2.4); w.box(m.metal, hx, 2.6, hz, 3.4, .14, 2.8, { collide: false })
    w.box(emissive(0xffe8c0, 1.6), hx - 1.52, 1, hz, .02, .9, 1.6, { collide: false }); w.lamp(V(hx - 2.2, 2, hz), 0xffe0b0, 10, 9)
    w.box(m.white, hx - 6, .9, -32, 8, .1, .1, { collide: false }); w.box(m.paintMetal, hx - 1.8, 0, -34, .3, 1, .3)
    sign(w, 'AIRSIDE · AUTHORISED ONLY', hx - 1.52, 2.1, hz, -Math.PI / 2, { w: 1.6, h: .3, size: 26, bg: '#d8c020' })
    const car = prop(0xe8e6e0, { metal: .4, rough: .4, stain: .5 }); w.box(car, 22, .3, -38, 1.8, .8, 4.4, { rot: .1 }); w.box(car, 22, 1.1, -38.2, 1.6, .55, 2.4, { rot: .1 })
    w.box(m.black, 22, 0, -38, 1.9, .3, 3.6, { rot: .1, collide: false }); w.box(new T.MeshBasicMaterial({ color: 0xffb020 }), 22, 1.4, -38.2, .8, .1, .2, { rot: .1, collide: false }) }
  for (const sd of [-1, 1]) w.solid(sd * 26, 0, -22, sd * 60, 4, HZ0)   // the airside strip is closed off either side of the hangar

  // --------------------------------------------------------------------------------- Hangar Three (z -44..-104)
  const skin = prop(0x6a6e6c, { base: 'wall.concrete', rough: .6, metal: .5, stain: 1, scale: .7 }), Hh = 13
  w.wall(skin, 'x', -26, 26, HZ0, 0, Hh, .3, [{ at: 0, w: 1.6, y0: 0, y1: 2.3 }])
  w.wall(skin, 'z', HZ1, HZ0, -26, 0, Hh, .3); w.wall(skin, 'z', HZ1, HZ0, 26, 0, Hh, .3)
  // the big doors at the back stand open onto the apron: two leaves slid to the sides
  w.box(skin, -18, 0, HZ1, 16, Hh, .3); w.box(skin, 18, 0, HZ1, 16, Hh, .3); w.box(skin, 0, 9, HZ1, 20, Hh - 9, .3, { collide: false })
  const RC = Hh - 40 * Math.cos(.71)   // the curved roof: a slice of a 40 m cylinder meeting the walls at the eaves
  { const roofM = prop(0x6a6e6c, { base: 'wall.concrete', rough: .6, metal: .5, stain: 1, scale: .7 }); roofM.side = T.DoubleSide
    const roof = new T.CylinderGeometry(40, 40, HZ0 - HZ1, 32, 1, true, -.71, 1.42); roof.rotateX(-Math.PI / 2); roof.translate(0, RC, (HZ0 + HZ1) / 2); w.batch(roofM, roof)
    // the gable ends above the walls
    for (const z of [HZ0, HZ1]) { const sh = new T.Shape(); sh.moveTo(-26, Hh); for (let a = -.71; a <= .711; a += .071) sh.lineTo(40 * Math.sin(a), RC + 40 * Math.cos(a)); sh.lineTo(26, Hh); const g = new T.ShapeGeometry(sh); g.translate(0, 0, z); w.batch(roofM, g) } }
  for (let z = HZ0 - 6; z > HZ1; z -= 10) { const g = new T.TorusGeometry(39.8, .18, 4, 40, 1.42); g.rotateZ(Math.PI / 2 - .71); g.translate(0, RC, z); w.batch(m.metal, g) }
  slab(w, mats.floor({ tint: 0x8a8880, scale: 3, dry: .8 }), -26, HZ0, 26, HZ1, .02, .02, { collide: false })
  for (let z = HZ0 - 4; z > HZ1; z -= 8) for (const x of [-12, 12]) pendant(w, m, x, 11.5, z, 0xf2f0e8, 2)
  // the high-bay lamps: big pools of cold light down onto the floor
  for (const [x, z] of [[-12, -52], [12, -56], [-12, -74], [12, -78], [-12, -96], [12, -96]]) { w.lamp(V(x, 10.5, z), 0xe8eef8, 130, 26); glow(w, V(x, 11.2, z), 0xe8eef8, 1.4) }
  // sodium wall packs down both long walls light the cladding and the floor along it, so the shed has edges
  for (const sd of [-1, 1]) for (const z of [-50, -66, -82, -98]) {
    const x = sd * 25.7; w.box(m.black, x, 6.2, z, .3, .35, .5, { collide: false }); w.box(emissive(0xffb060, 5), x - sd * .16, 6.2, z, .02, .25, .4, { collide: false })
    glow(w, V(x - sd * .3, 6.35, z), 0xffb060, .5); w.lamp(V(x - sd * .8, 6, z), 0xffb468, 26, 15) }
  // a band of wired-glass windows high in both long walls: the night sky through them gives the shed its edges
  { const wm = new T.MeshBasicMaterial({ color: 0x0f1722 }), fr = new T.MeshBasicMaterial({ color: 0x07090c })
    for (const sd of [-1, 1]) { w.box(wm, sd * 25.84, 8.4, (HZ0 + HZ1) / 2, .02, 1.4, HZ0 - HZ1 - 4, { collide: false })
      for (let z = HZ0 - 2; z >= HZ1 + 2; z -= 2.4) w.box(fr, sd * 25.82, 8.4, z, .03, 1.4, .1, { collide: false }) } }
  // the cargo plane, nose towards the doors
  { const px = -6, pz = -76, white = prop(0xd8d8d2, { metal: .3, rough: .4, stain: .4 }), white2 = (() => { const x = prop(0xd8d8d0, { metal: .3, rough: .4, stain: .4 }); x.side = T.DoubleSide; return x })(), grey = prop(0x7a7e80, { metal: .5, rough: .5, stain: .6 })
    // the airframe is a Blender model (tools/make_plane.py): shaped nose and glazing, tapered wings, four turboprops,
    // the cargo bay open under the tail. The fuselage carries a painted livery drawn here on a canvas.
    w.lamp(V(px, 3.2, pz + 12.6), 0xffd8a0, 6, 6)
    planeLoader.loadAsync(MODELS['../../models/cargo_plane.glb']).then(gl => {
      const livery = (() => { const c = document.createElement('canvas'); c.width = 2048; c.height = 2048; const g = c.getContext('2d'), Wd = 2048, Hd = 2048, L = 35.3, vy = y => (15.3 - y) / L * Hd
        g.fillStyle = '#d6d6d0'; g.fillRect(0, 0, Wd, Hd); g.fillStyle = '#8e908c'; g.fillRect(Wd * .36, 0, Wd * .28, Hd)   // grey belly
        for (const [u0, u1] of [[.245, .262], [.738, .755]]) { g.fillStyle = '#2a3a5e'; g.fillRect(Wd * u0, vy(14.2), Wd * (u1 - u0), vy(-16) - vy(14.2)); g.fillStyle = '#b8902e'; g.fillRect(Wd * (u1 + .002), vy(14), Wd * .004, vy(-15) - vy(14)) }
        // panel seams round the body every frame, a few lengthwise stringer lines, rivet rows, an access door
        g.strokeStyle = 'rgba(70,72,72,.55)'; g.lineWidth = 2
        for (let y = 13; y > -19; y -= 1.3) { g.beginPath(); g.moveTo(0, vy(y)); g.lineTo(Wd, vy(y)); g.globalAlpha = Math.abs(y % 2.6) < .1 ? 1 : .4; g.stroke() } g.globalAlpha = 1
        for (const u of [.1, .18, .32, .68, .82, .9]) { g.beginPath(); g.moveTo(Wd * u, vy(13)); g.lineTo(Wd * u, vy(-18)); g.stroke() }
        g.fillStyle = 'rgba(60,60,60,.35)'; for (let y = 13; y > -19; y -= 1.3) for (let u = 0; u < 1; u += .006) g.fillRect(Wd * u, vy(y) + 4, 2, 2)
        g.strokeStyle = 'rgba(50,50,50,.8)'; g.lineWidth = 3; g.strokeRect(Wd * .79, vy(9.2), Wd * .045, vy(7.4) - vy(9.2)); g.strokeRect(Wd * .165, vy(-6), Wd * .04, vy(-7.6) - vy(-6))
        // grime: exhaust soot streaks behind the wing, oil under the belly, rain runs
        for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(40,38,34,${Math.random() * .08})`; const u = Math.random(), y0 = Math.random() * Hd; g.fillRect(Wd * u, y0, 2 + Math.random() * 5, 40 + Math.random() * 220) }
        g.fillStyle = 'rgba(30,28,24,.18)'; for (const u of [.1, .9]) g.fillRect(Wd * (u - .05), vy(0), Wd * .1, vy(-12) - vy(0))
        // the name along both sides above the windows, and the registration on the tail
        const name = (u, flip) => { g.save(); g.translate(Wd * u, vy(2)); g.rotate(flip ? Math.PI / 2 : -Math.PI / 2); g.fillStyle = '#2a3a5e'; g.font = 'bold 62px Arial'; g.textAlign = 'center'; g.fillText('VAREK CARGO', 0, 22); g.restore() }
        name(.19, false); name(.81, true)
        const reg = (u, flip) => { g.save(); g.translate(Wd * u, vy(-14)); g.rotate(flip ? Math.PI / 2 : -Math.PI / 2); g.fillStyle = '#2a2a2a'; g.font = 'bold 44px Arial'; g.textAlign = 'center'; g.fillText('VK-207', 0, 16); g.restore() }
        reg(.2, false); reg(.8, true)
        const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t })()
      const MAT = {
        fuselage: new T.MeshStandardMaterial({ map: livery, metalness: .25, roughness: .42 }),
        paint: prop(0xd4d4ce, { metal: .3, rough: .42, stain: .5 }), glass: new T.MeshStandardMaterial({ color: 0x0a0e12, roughness: .06, metalness: .9, side: T.DoubleSide }),
        metal: prop(0x6a6e70, { metal: .6, rough: .45 }), black: new T.MeshStandardMaterial({ color: 0x0e0f10, roughness: .85 }), prop: new T.MeshStandardMaterial({ color: 0x161718, roughness: .5, metalness: .3 }) }
      MAT.paint.side = T.DoubleSide; MAT.fuselage.side = T.DoubleSide
      const root = gl.scene; root.position.set(px, 0, pz)
      root.traverse(o => { if (!o.isMesh) return; const n = (o.name.startsWith('mesh_') ? o.parent.name : o.name).split('_'); o.material = n[0] === 'paint' && n[1] === 'fuselage' ? MAT.fuselage : n[0] === 'paint' && n[1].startsWith('sponson') ? MAT.metal : MAT[n[0]] || MAT.paint; o.castShadow = o.receiveShadow = true })
      w.add(root)
    }).catch(e => console.warn('plane', e))
    for (const [dx, dz, n] of [[0, -9, 1], [-2.2, 1, 2], [2.2, 1, 2]]) { w.box(m.metal, px + dx, .45, pz + dz, .22, 2.4, .22); w.box(m.metal, px + dx, 1.4, pz + dz + .5, .12, .12, 1.4, { rot: 0, collide: false })
      for (let j = 0; j < n; j++) for (const sx of [-.38, .38]) { const wz = pz + dz + (n > 1 ? (j - .5) * 1.1 : 0), wh = new T.CylinderGeometry(.46, .46, .3, 18); wh.rotateZ(Math.PI / 2); wh.translate(px + dx + sx, .46, wz); w.batch(m.rubber, wh); const hb = new T.CylinderGeometry(.2, .2, .32, 10); hb.rotateZ(Math.PI / 2); hb.translate(px + dx + sx, .46, wz); w.batch(m.metal, hb) } }
    w.solid(px - 2.3, 1.8, pz - 14, px + 2.3, 6.6, pz + 12)
    // the rear ramp is down, a pallet of crates half loaded
    { const rp = new T.Mesh(new T.BoxGeometry(3.4, .15, 4.6), grey); rp.position.set(px, 1.05, pz + 14.1); rp.rotation.x = Math.atan2(1.9, 4.2); w.add(rp) } crate(w, m, px + .6, 0, pz + 17.2, 1, .1)
  }
  // steel tie beams across the shed under the arched roof, with hangers up into the dark: the roof has structure
  { const st = prop(0x6e7274, { metal: .6, rough: .5, stain: .6 })
    for (let z = HZ0 - 6; z > HZ1; z -= 9) { w.box(st, 0, 12.2, z, 51, .35, .25, { collide: false }); w.box(st, 0, 11.5, z, 51, .12, .12, { collide: false })
      for (let x = -24; x <= 24; x += 4) w.box(st, x, 11.5, z, .08, .75, .08, { collide: false })
      for (const x of [-16, -8, 0, 8, 16]) w.box(st, x, 12.5, z, .12, 6, .12, { collide: false }) } }
  // the film set on the right: lights on stands, a camera on its tripod, a monitor cart, TB-07's flag on a board
  const SX = 14, SZ_ = -86
  flood(w, m, SX - 6, SZ_ + 6, V(SX, 1.8, SZ_ - 3.6), 0xf4f0ff, 200, { h: 2.8, coneLen: 7, shadow: true })
  flood(w, m, SX + 7, SZ_ + 4, V(SX, 1.6, SZ_ - 3.6), 0xffe8c8, 140, { h: 3, coneLen: 7, shadow: false })
  { const tri = new T.Group(); for (let i = 0; i < 3; i++) { const l = new T.Mesh(new T.CylinderGeometry(.015, .015, 1.5, 5), m.metal); l.position.set(Math.cos(i * 2.1) * .3, .7, Math.sin(i * 2.1) * .3); l.rotation.set(Math.sin(i * 2.1) * .2, 0, -Math.cos(i * 2.1) * .2); tri.add(l) }
    const cam = new T.Mesh(new T.BoxGeometry(.25, .22, .45), m.black); cam.position.y = 1.5; tri.add(cam); const lens = new T.Mesh(new T.CylinderGeometry(.07, .07, .2, 12), m.black); lens.rotation.x = Math.PI / 2; lens.position.set(0, 1.5, -.3); tri.add(lens)
    const rec = new T.Mesh(new T.SphereGeometry(.015, 6, 4), new T.MeshBasicMaterial({ color: new T.Color(5, .2, .1) })); rec.position.set(.1, 1.63, -.1); tri.add(rec)
    tri.position.set(SX - 1, 0, SZ_ + 7); tri.rotation.y = 0; w.add(tri); w.solid(SX - 1.4, 0, SZ_ + 6.6, SX - .6, 1.7, SZ_ + 7.4) }
  w.box(m.metal, SX + 3.5, 0, SZ_ + 9, 1, 1, .6); w.box(emissive(0x6a8ab0, 1.4), SX + 3.5, 1.05, SZ_ + 9.29, .7, .45, .02, { collide: false })
  { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#16181a'; g.fillRect(0, 0, 512, 256)
    g.strokeStyle = '#c8c4b4'; g.lineWidth = 8; g.beginPath(); g.arc(256, 128, 90, 0, Math.PI * 2); g.stroke(); g.fillStyle = '#c8c4b4'; g.font = 'bold 72px Arial'; g.textAlign = 'center'; g.fillText('TB-07', 256, 152)
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const ms = new T.Mesh(new T.PlaneGeometry(4.6, 2.3), new T.MeshStandardMaterial({ map: t, roughness: .9 })); ms.position.set(SX, 2.2, SZ_ - 3.95); w.add(ms) }
  w.box(m.darkwood, SX, 0, SZ_ - 4.1, 7, 4.4, .2)
  // a big softbox on a C-stand beside the set and a backlight behind it: from the hangar floor it reads as a shoot
  { const sx = SX - 3.6, sz = SZ_ + 1.2, ry = 1.1
    const panel = new T.Mesh(new T.PlaneGeometry(1.6, 1.6), emissive(0xf6f2ea, 1.2)); panel.position.set(sx, 2.3, sz); panel.rotation.y = ry; w.add(panel)
    const back = new T.Mesh(new T.BoxGeometry(1.7, 1.7, .12), m.black); back.position.set(sx - Math.sin(ry) * .07, 2.3, sz - Math.cos(ry) * .07); back.rotation.y = ry; w.add(back)
    w.box(m.metal, sx, 0, sz, .05, 1.5, .05, { collide: false }); for (let i = 0; i < 3; i++) { const a = i * 2.09; w.box(m.metal, sx + Math.cos(a) * .35, 0, sz + Math.sin(a) * .35, .04, .04, .7, { rot: -a, collide: false }) }
    w.lamp(V(sx + Math.sin(ry) * .8, 2.2, sz + Math.cos(ry) * .8), 0xf6f2ea, 22, 8) }
  flood(w, m, SX + 4.8, SZ_ - 5.6, V(SX - 1, 1.6, SZ_ + 1), 0xd8e4ff, 60, { h: 3.4, coneLen: 6, shadow: false })
  // the fake 'terminal' they mean to shoot up: a departures board and a check-in desk, lit by the set floods
  sign(w, 'DEPARTURES', SX - 5.2, 3.3, SZ_ - 2.4, .5, { w: 2.6, h: .5, size: 64, bg: '#101418', fg: '#f2c040' })
  w.box(m.black, SX - 5.2, 3.0, SZ_ - 2.45, 2.7, .1, .1, { rot: .5, collide: false })
  w.box(prop(0x8a8e92, { metal: .3, rough: .5 }), SX - 4.4, 0, SZ_ - 1.4, 2.4, 1.05, .7, { rot: .5 }); w.box(prop(0x2a4a7a, { rough: .6 }), SX - 4.4, 1.05, SZ_ - 1.4, 2.5, .05, .8, { rot: .5, collide: false })
  w.lamp(V(SX, 3.6, SZ_ - .5), 0xf4f0ff, 18, 7)
  // a working shoot's clutter: cable reels feeding the lights, kit cases, a hand truck of boxes, a ladder at the backdrop
  sr(w, [['cable_reel', SX - 2.6, 0, SZ_ + 4.4, .5], ['cable_reel', SX + 2.8, 0, SZ_ + 5.6, -.7], ['plastic_tote', SX + 5.6, 0, SZ_ - 2.2, .1], ['plastic_tote', SX + 5.55, .25, SZ_ - 2.25, -.15, 1, false],
    ['plastic_tote', SX + 6.3, 0, SZ_ - 1.6, .6], ['hand_truck', SX + 6.4, 0, SZ_ + 1.6, -1.2], ['cardboard_box', SX + 6.9, 0, SZ_ + 1.9, -1.1, .7], ['step_ladder', SX + 4.3, 0, SZ_ - 3.2, 0],
    ['traffic_cone', SX - 3.2, 0, SZ_ + 8.4, 0], ['traffic_cone', SX + 1.2, 0, SZ_ + 9.2, 1], ['fire_extinguisher', SX - 6.6, 0, SZ_ + 3, 1, 1.4]])
  // the staged "checkpoint" they're about to shoot up: sandbags, a barrier, a lorry's worth of crates
  sandbags(w, m, SX - 2, SZ_ - 1, 0, 4, 2); barrier(w, m, SX + 3, SZ_ + 1, .3, 3)
  table(w, m, SX + 6, SZ_ - 8, 0); chair(w, m, SX + 5, SZ_ - 7.2, 2.4)
  // crates, pallets and drums round the floor for cover
  for (const [x, z, s, r] of [[-20, -52, 1.2, .1], [-19, -53.4, 1, .5], [8, -56, 1.1, .3], [18, -60, 1.2, 0], [-16, -70, 1, .2], [12, -70, 1.1, -.2], [-20, -92, 1.2, .4], [4, -96, 1, .1], [20, -96, 1.2, .6]]) crate(w, m, x, 0, z, s, r)
  for (const [x, z] of [[-14, -60], [-22, -80], [6, -64], [22, -76]]) halberdCrate(w, x, 0, z, rr(0, 1))
  pallet(w, m, 22, 0, -50, .2, 3); pallet(w, m, -22, 0, -100, 1.4, 2)
  for (const [x, z] of [[2, -50], [2.6, -50.6], [-10, -98], [24, -86]]) drum(w, m, x, 0, z)
  // a tug and a baggage cart by the doors
  w.box(prop(0xd8a020, { metal: .3, rough: .5 }), 10, .3, -100, 1.6, 1.2, 2.6); w.box(m.rubber, 10, 0, -100, 1.7, .4, 2, { collide: false })

  // ------------------------------------------------------------------------------ the apron and the tower
  w.box(tarmac, 0, .006, -127, 120, .012, 46, { collide: false })
  for (let x = -40; x <= 40; x += 10) w.box(new T.MeshStandardMaterial({ color: 0x8a6c1c, roughness: .55 }), x, .014, -112, .2, .004, 12, { collide: false })
  for (const sd of [-1, 1]) { w.solid(sd * 26, 0, HZ1, sd * 60, 4, -150); for (let z = HZ1 - 2; z > -150; z -= 1.6) w.box(prop(0x9a968a, { rough: .95, stain: 1 }), sd * 26.5, 0, z, .6, 3.4, 1.5) }
  w.solid(-60, 0, -151, 60, 4, -150)
  fence(w, m, -26, -150, 26, -150, 3)
  // flood towers lighting the apron, sodium lamps, the terminal across the way
  for (const [x, z, tx, tz] of [[-22, -108, -4, -124], [22, -140, 4, -124]]) {
    w.box(m.metal, x, 0, z, .3, 12, .3); const hp = V(x, 12, z), dir = V(tx, 0, tz).sub(hp).normalize()
    const f = new T.Mesh(new T.PlaneGeometry(1, .4), emissive(0xffe8c8, 22)); f.position.copy(hp).addScaledVector(dir, .1); f.lookAt(hp.clone().addScaledVector(dir, 2)); w.add(f); glow(w, hp.clone().addScaledVector(dir, .2), 0xffe0b0, 2)
    w.lamp(hp.clone().addScaledVector(dir, .3), 0xffe0b8, 90, 40, { spot: true, target: V(tx, 0, tz), shadow: true })
    sheen(w, tx + (x - tx) * .25, 0, tz + (z - tz) * .25, 7, 0xffd8a0, .16)
  }
  for (let x = -120; x < 120; x += rr(14, 24)) { const h = rr(5, 12); w.box(m.black, x, 0, -190 - rr(0, 20), rr(10, 20), h, 8, { collide: false }); for (let i = 0; i < 4; i++) if (rnd() < .5) glow(w, V(x + rr(-4, 4), rr(1, h - 1), -185.9 - rr(0, 2)), 0xffc070, .35) }
  for (let x = -100; x <= 100; x += 8) glow(w, V(x, .3, -168), 0xffe8c0, .3)
  // the airfield at night past the fog: runway edge lights, blue taxiway lights, the terminal's windows and red
  // obstruction lamps, the road and the town to the north. Points that ignore the fog so they read from the cab
  { const P = [], C = [], add = (x, y, z, c) => { P.push(x, y, z); const k = new T.Color(c); C.push(k.r, k.g, k.b) }
    for (let x = -260; x <= 260; x += 12) { add(x, .4, -212, 0xfff0d0); add(x, .4, -246, 0xfff0d0) }
    for (let x = -200; x <= 200; x += 7) add(x, .3, -176, 0x3a6aff)
    for (let z = -176; z > -212; z -= 7) for (const x of [-60, 60]) add(x, .3, z, 0x3a6aff)
    for (let i = 0; i < 160; i++) add(rr(-140, 140), rr(1.5, 10), -186 - rr(0, 4), rnd() < .8 ? 0xffc878 : 0xd8e8ff)
    for (let x = -120; x < 120; x += 30) add(x + rr(-5, 5), rr(12, 14), -192, 0xff2010)
    for (let x = -240; x <= 240; x += 16) add(x, 7, 70, 0xffa850)
    for (let i = 0; i < 260; i++) add(rr(-300, 300), rr(0, 18), rr(160, 260), rnd() < .85 ? 0xffb868 : 0xe8f0ff)
    // nearer, north of the cab: the hangar's door lamps and roof obstruction lights, the embankment lamp posts, the fence lights
    for (const x of [-20, -8, 8, 20]) add(x, 9, -104.6, 0xffc070)
    for (const x of [-25, 25]) for (const z of [-44, -104]) add(x, 14.6, z, 0xff2010)
    for (const x of [-36, -14, 9, 32]) add(x, 9.1, -11, 0xffb070)
    for (let x = -78; x <= 78; x += 13) add(x, 3.6, -14, 0xffd8a0)
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3))
    const pm = new T.PointsMaterial({ size: 2.6, map: glowTex(), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false, sizeAttenuation: true })
    const pts = new T.Points(g, pm); pts.frustumCulled = false; pts.renderOrder = 5; w.add(pts) }
  // the tower: a concrete shaft with the stairwell inside, the glass cab on top, the roof above that
  const T0 = TOWER, shaftM = mats.render({ color: 0xb8b4aa, peel: .15, brick: 0 }), stairM = mats.floor({ tint: 0x77736a, dry: 1 })
  const H = CAB
  // shaft walls: the door on the north face at the bottom (west half, onto the first flight), slit windows
  w.wall(shaftM, 'x', T0.x0 - .3, T0.x1 + .3, T0.z0, 0, H, .3, [{ at: -1.7, w: 1.2, y0: 0, y1: 2.2 }])
  w.wall(shaftM, 'x', T0.x0 - .3, T0.x1 + .3, T0.z1, 0, H, .3)
  w.wall(shaftM, 'z', T0.z1, T0.z0, T0.x0 - .15, 0, H, .3); w.wall(shaftM, 'z', T0.z1, T0.z0, T0.x1 + .15, 0, H, .3)
  for (let y = 2; y < H; y += FLOOR) for (const x of [T0.x0 - .32, T0.x1 + .32]) w.box(emissive(0xffd8a0, 1.4), x, y, -125, .02, .9, .3, { collide: false })
  // a window on each landing over the door, wired glass in a steel frame; a few lit, the rest dark
  { const dark = new T.MeshStandardMaterial({ color: 0x10161c, roughness: .1, metalness: .6 }), lit = emissive(0xffd49a, .7), fr = prop(0x4a4c4c, { metal: .5, rough: .5 })
    let i = 0; for (let y = FLOOR * .5 + 1; y < H - 1; y += FLOOR, i++) { const on = [1, 0, 0, 1, 0, 1][i % 6]
      w.box(fr, 1.35, y - .08, T0.z0 + .16, 1.25, 1.2, .04, { collide: false }); w.box(on ? lit : dark, 1.35, y, T0.z0 + .19, 1.05, 1.0, .02, { collide: false })
      w.box(fr, 1.35, y, T0.z0 + .21, .05, 1.0, .02, { collide: false }); w.box(fr, 1.35, y + .5, T0.z0 + .21, 1.05, .05, .02, { collide: false }) } }
  for (let y = 3.2; y < H; y += FLOOR) w.box(prop(0x8a8680, { rough: .8 }), 0, y - .1, T0.z0 + .25, T0.x1 - T0.x0 + .7, .12, .14, { collide: false })   // floor bands
  w.box(m.metal, -1.7, 2.3, T0.z0 + .5, 1.8, .08, 1, { collide: false }); pendant(w, m, -1.7, 2.25, T0.z0 + .7, 0xffd8a0, 4)
  sign(w, 'ATC · STAFF ONLY', .6, 1.7, T0.z0 + .17, 0, { w: 1.2, h: .3, size: 34, bg: '#d8d4c4' })
  // two floodlights in the grass at its foot wash the face up into the rain, so the tower stands out from the apron
  for (const x of [-4.2, 4.2]) { w.box(m.black, x, 0, T0.z0 + 3.2, .5, .35, .4, { collide: false }); glow(w, V(x, .4, T0.z0 + 3), 0xffe0b0, .5)
    const L = w.lamp(V(x, .5, T0.z0 + 3), 0xffe2b8, 95, 22, { spot: true, shadow: false }); L.target = V(x * .3, 9, T0.z0); L.angle = .32 }
  // switchback stairs: up the west half towards the south landing, back up the east half to the north landing
  const LN = [T0.z0, -122.4], LS = [-127.6, T0.z1], XA = [T0.x0 + .1, -.15], XB = [.15, T0.x1 - .1]
  slab(w, stairM, T0.x0, LN[0], T0.x1, LN[1], .02, .02)
  for (let b = 0; b < H - .1; b += FLOOR) {
    flight(w, stairM, XA[0], LN[1], XA[1], LS[0], b, b + FLOOR / 2)
    slab(w, stairM, T0.x0, LS[0], T0.x1, LS[1], b + FLOOR / 2, .2)
    flight(w, stairM, XB[0], LS[0], XB[1], LN[1], b + FLOOR / 2, b + FLOOR)
    if (b + FLOOR < H - .1) slab(w, stairM, T0.x0, LN[0], T0.x1, LN[1], b + FLOOR, .2)
    // a light on each landing and the floor number painted on the wall
    pendant(w, m, 0, b + FLOOR / 2 + 2.6, -128.3, 0xfff0d8, 5)
    // a bulkhead lamp and a green running-man sign on each north landing, yellow nosing on the landing edges
    if (b + FLOOR < H - .1) { const y = b + FLOOR; w.box(prop(0x2a2c2a, { rough: .5 }), .9, y + 2.2, T0.z0 - .12, .3, .16, .1, { collide: false }); w.box(emissive(0xfff0d8, 3), .9, y + 2.21, T0.z0 - .175, .24, .1, .01, { collide: false })
      w.lamp(V(.9, y + 2, T0.z0 - .5), 0xfff0d8, 4, 5); w.box(emissive(0x20e060, 2.2), -1.7, y + 2.5, T0.z0 - .12, .4, .16, .02, { collide: false }); glow(w, V(-1.7, y + 2.58, T0.z0 - .2), 0x30ff80, .35)
      w.box(emissive(0x9a8418, .5), 0, b + FLOOR / 2 + .005, LS[0] - .04, T0.x1 - T0.x0 - .2, .01, .06, { collide: false }) }
    const n = Math.round(b / FLOOR)
    if (n > 0) floorMark(w, b, n)
  }
  w.box(conc, 0, 0, (LN[1] + LS[0]) / 2, .3, H, LS[0] - LN[1] + .02)   // the wall between the two flights
  // the cab: a glass room wider than the shaft, a hole in its floor where the stairs come up
  const CX0 = -7, CX1 = 7, CZ0 = -116, CZ1 = -134, S_rain = []
  // red obstruction lights at the cab's corners, blinking
  { const reds = []; for (const [x, z] of [[CX0 - .2, CZ0 + .2], [CX1 + .2, CZ0 + .2], [CX0 - .2, CZ1 - .2], [CX1 + .2, CZ1 - .2]]) { const g = glow(w, V(x, ROOF + .6, z), 0xff2a1a, 1.1); reds.push(g); w.box(m.black, x, ROOF, z, .12, .5, .12, { collide: false }) }
    let bt = 0; w.update.push(dt => { bt += dt; const on = (bt % 1.6) < .9; for (const g of reds) g.visible = on }) }
  const cabFloor = mats.floor({ tint: 0x5a5a58, scale: 1.4, dry: 1 })
  slab(w, cabFloor, CX0, CZ0, CX1, LN[1], CAB, .3); slab(w, cabFloor, CX0, LN[1], T0.x0, CZ1, CAB, .3); slab(w, cabFloor, T0.x1, LN[1], CX1, CZ1, CAB, .3); slab(w, cabFloor, T0.x0, T0.z1, T0.x1, CZ1, CAB, .3)
  w.box(conc, 0, CAB - 1.6, (CZ0 + CZ1) / 2, CX1 - CX0 + .4, 1.3, CZ0 - CZ1 + .4, { collide: false })
  // railing round the stair hole (open on the north landing side)
  for (const [x0, z0, x1, z1] of [[T0.x0, LN[1], T0.x0, T0.z1], [T0.x1, LN[1], T0.x1, T0.z1], [T0.x0, T0.z1, T0.x1, T0.z1]]) { rail(w, m, V(x0, CAB, z0), V(x1, CAB, z1), 1); w.solid(x0 - .05, CAB, z0, x1 + .05, CAB + 1.1, z1) }
  rail(w, m, V(T0.x0, CAB, LN[1]), V(-.15, CAB, LN[1]), 1); w.solid(T0.x0, CAB, LN[1] - .05, -.15, CAB + 1.1, LN[1] + .05)
  // glass all round, consoles under the glass, a ceiling with strip lights
  const glassM = new T.MeshPhysicalMaterial({ color: 0x6a7a7c, roughness: .05, transparent: true, opacity: .22, depthWrite: false })
  const frame = m.metal
  for (const [x0, z0, x1, z1] of [[CX0, CZ0, CX1, CZ0], [CX0, CZ1, CX1, CZ1], [CX0, CZ1, CX0, CZ0], [CX1, CZ1, CX1, CZ0]]) {
    const lx = Math.abs(x1 - x0), lz = Math.abs(z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2
    w.solid(cx - (lx || .1) / 2, CAB, cz - (lz || .1) / 2, cx + (lx || .1) / 2, CAB + 3.4, cz + (lz || .1) / 2)
    w.box(frame, cx, CAB, cz, lx || .12, .9, lz || .12, { collide: false }); w.box(frame, cx, CAB + 3.2, cz, (lx || .12) + .1, .2, (lz || .12) + .1, { collide: false })
  }
  // the glass leans out like a real tower cab: each side a trapezoid from the sill out to the eave, mullions along
  // the slope, the four corners closed, and a deep fascia overhanging the top
  const OUT = .75, Y0 = CAB + .45, Y1 = CAB + 3.2
  const lean = (A, B, n, mat, inset = 0) => { const d = B.clone().sub(A).normalize(), g = new T.BufferGeometry()
    const a0 = A.clone().addScaledVector(n, inset), b0 = B.clone().addScaledVector(n, inset), a1 = A.clone().addScaledVector(n, OUT + inset).addScaledVector(d, -OUT), b1 = B.clone().addScaledVector(n, OUT + inset).addScaledVector(d, OUT)
    g.setAttribute('position', new T.Float32BufferAttribute([a0.x, Y0, a0.z, b0.x, Y0, b0.z, b1.x, Y1, b1.z, a0.x, Y0, a0.z, b1.x, Y1, b1.z, a1.x, Y1, a1.z], 3))
    const L = A.distanceTo(B); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, L / 2.4, 0, (L + OUT * 2) / 2.4, 1, 0, 0, (L + OUT * 2) / 2.4, 1, -OUT / 2.4, 1], 2)); g.computeVertexNormals()
    const ms = new T.Mesh(g, mat); w.add(ms); return { a0, b0, a1, b1, d } }
  const strut = (a, b, r, mat) => { const L = a.distanceTo(b), c = new T.Mesh(new T.CylinderGeometry(r, r, L, 6), mat); c.position.copy(a).add(b).multiplyScalar(.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); w.add(c) }
  glassM.side = T.DoubleSide
  const sides = [[V(CX0, 0, CZ0), V(CX1, 0, CZ0), V(0, 0, 1)], [V(CX1, 0, CZ1), V(CX0, 0, CZ1), V(0, 0, -1)], [V(CX0, 0, CZ1), V(CX0, 0, CZ0), V(-1, 0, 0)], [V(CX1, 0, CZ0), V(CX1, 0, CZ1), V(1, 0, 0)]]
  const mull = prop(0x2a2e30, { metal: .6, rough: .4 })
  for (const [A, B, n] of sides) { const q = lean(A, B, n, glassM)
    for (let k = 0; k <= 5; k++) { const u = k / 5, lo = q.a0.clone().lerp(q.b0, u), hi = q.a1.clone().lerp(q.b1, u); if (k === 0 || k === 5) hi.copy(k ? q.b1 : q.a1); strut(V(lo.x, Y0, lo.z), V(hi.x, Y1, hi.z), .045, mull) }
    S_rain.push([A, B, n]) }
  { const fm = prop(0x3a3e40, { metal: .5, rough: .5, stain: .6 }), em = emissive(0xc89a68, .12), W2 = CX1 - CX0 + OUT * 2 + .3, D2 = CZ0 - CZ1 + OUT * 2 + .3, zc = (CZ0 + CZ1) / 2, k = OUT + .15
    for (const [x, z, sx, sz] of [[0, CZ0 + k / 2, W2, k], [0, CZ1 - k / 2, W2, k], [CX0 - k / 2, zc, k, D2], [CX1 + k / 2, zc, k, D2]]) {
      w.box(fm, x, Y1 + .02, z, sx, .34, sz, { collide: false }); w.box(em, x, Y1 - .01, z, sx - .02, .03, sz - .02, { collide: false }) } }   // the fascia ring, its underside lit warm from the cab
  // seen from outside the cab glows: one-sided warm planes just inside the glass, facing out (from inside they cull)
  { const gm = new T.MeshBasicMaterial({ color: 0x8a6a44, transparent: true, opacity: .28, depthWrite: false, blending: T.AdditiveBlending })
    for (const [cx, cz, ry, L] of [[0, CZ0 - .08, 0, CX1 - CX0], [0, CZ1 + .08, Math.PI, CX1 - CX0], [CX0 + .08, (CZ0 + CZ1) / 2, -Math.PI / 2, CZ0 - CZ1], [CX1 - .08, (CZ0 + CZ1) / 2, Math.PI / 2, CZ0 - CZ1]]) {
      const pl = new T.Mesh(new T.PlaneGeometry(L - .2, 2.2), gm); pl.position.set(cx, CAB + 2.05, cz); pl.rotation.y = ry; w.add(pl) } }
  // rain running down the glass: faint streaks that catch the cab lights
  { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 46; i++) { const x = Math.random() * 256, y = Math.random() * 256, L = 10 + Math.random() * 50, a = .08 + Math.random() * .2
      const gr = g.createLinearGradient(0, y, 0, y + L); gr.addColorStop(0, `rgba(200,215,230,${a})`); gr.addColorStop(1, 'rgba(200,215,230,0)'); g.strokeStyle = gr; g.lineWidth = .6 + Math.random() * .8
      g.beginPath(); g.moveTo(x, y); for (let k = 0; k < L; k += 8) g.lineTo(x + Math.sin((y + k) * .1 + i) * 1.5, y + k); g.stroke(); g.fillStyle = `rgba(220,230,240,${a + .2})`; g.beginPath(); g.arc(x, y, 1.6, 0, 7); g.fill() }
    for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(210,220,235,${Math.random() * .3})`; g.beginPath(); g.arc(Math.random() * 256, Math.random() * 256, Math.random() * 1.5, 0, 7); g.fill() }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping
    const rm = new T.MeshBasicMaterial({ map: t, transparent: true, opacity: .3, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })
    for (const [A, B, n] of S_rain) lean(A, B, n, rm, .02) }
  w.box(mats.ceiling({ tint: 0x8a8a84 }), 0, CAB + 3.4, (CZ0 + CZ1) / 2, CX1 - CX0, .2, CZ0 - CZ1, { collide: false })
  const consoles = []
  for (const [x, z, ry, L] of [[0, CZ0 - .6, 0, 12], [0, CZ1 + .6, Math.PI, 8], [CX0 + .6, -125, Math.PI / 2, 12]]) {
    w.box(prop(0x3a3e40, { metal: .4, rough: .5 }), x, 0 + CAB, z, ry === Math.PI / 2 ? .9 : L, .9, ry === Math.PI / 2 ? L : .9)
    for (let k = -L / 2 + .8; k < L / 2; k += 1.6) consoles.push(ry === Math.PI / 2 ? [x + .1, z + k, ry] : [x + k, z + (ry ? .1 : -.1), ry])
  }
  w.lamp(V(0, CAB + 2.1, -120), 0xd8e4ff, 18, 11); w.lamp(V(-3, CAB + 2.1, -131), 0xd8e4ff, 15, 10); w.lamp(V(4, CAB + 2.1, -127), 0xd8e4ff, 8, 8); w.lamp(V(0, CAB + 1.3, -118), 0x6a9ad8, 5, 5)
  for (const z of [-119, -125, -131]) w.box(emissive(0xe8f0ff, .45), 0, CAB + 3.28, z, 3, .03, .2, { collide: false })
  for (const [x, z] of [[-3.4, CZ0 - .75], [3.4, CZ0 - .75], [CX0 + .75, -128]]) { const L = w.lamp(V(x, CAB + 1.75, z), 0xffc890, 30, 5, { spot: true, shadow: false }); L.target = V(x, CAB + .9, z + (z < -126 ? 0 : -.2)); L.angle = .7
    w.box(m.black, x, CAB + .9, z, .03, .85, .03, { collide: false }); const sh = new T.Mesh(new T.ConeGeometry(.1, .14, 12, 1, true), m.black); sh.position.set(x, CAB + 1.8, z); w.add(sh); glow(w, V(x, CAB + 1.72, z), 0xffc890, .35) }
  // the stair from the cab up through the roof hatch, along the east glass
  stairs(w, m.metal, 5.2, -121.5, 6.6, -127.5, CAB, ROOF, 'z')
  rail(w, m, V(5.15, CAB, -121.5), V(5.15, ROOF, -127.5), 1); w.solid(5.05, CAB, -127.5, 5.2, ROOF + 1, -121.5)
  // the roof: a slab with the hatch over the stair top, a parapet, the radar mast, air units
  const RX0 = CX0 - .4, RX1 = CX1 + .4, RZ0 = CZ0 + .4, RZ1 = CZ1 - .4
  const roofM = mats.asphalt({ tint: 0x3c3e40, dirt: .35 }), parM = prop(0x6e706c, { rough: .75, stain: .7 }), coping = prop(0x8a8c88, { metal: .5, rough: .4 })
  slab(w, roofM, RX0, RZ0, RX1, -121.5, ROOF, .3); slab(w, roofM, RX0, -121.5, 5.1, -127.5, ROOF, .3); slab(w, roofM, RX0, -127.5, RX1, RZ1, ROOF, .3); slab(w, roofM, 6.7, -121.5, RX1, -127.5, ROOF, .3)
  w.box(m.metal, 4.95, ROOF, -124.5, .1, 1, 6.2); w.box(m.metal, 6.85, ROOF, -124.5, .1, 1, 6.2); w.box(m.metal, 5.9, ROOF, -121.4, 2, 1, .1)
  for (const [x0, z0, x1, z1] of [[RX0, RZ0, RX1, RZ0 + .3], [RX0, RZ1 - .3, RX1, RZ1], [RX0, RZ1, RX0 + .3, RZ0], [RX1 - .3, RZ1, RX1, RZ0]]) { w.box(parM, (x0 + x1) / 2, ROOF, (z0 + z1) / 2, Math.abs(x1 - x0), 1.05, Math.abs(z1 - z0)); w.box(coping, (x0 + x1) / 2, ROOF + 1.05, (z0 + z1) / 2, Math.abs(x1 - x0) + .08, .06, Math.abs(z1 - z0) + .08, { collide: false }) }
  { const g = new T.CylinderGeometry(.12, .2, 9, 8); g.translate(-4, ROOF + 4.5, -130); w.batch(m.metal, g); w.solid(-4.3, ROOF, -130.3, -3.7, ROOF + 9, -129.7)
    const dish = new T.Mesh(new T.CylinderGeometry(.1, 1.6, .4, 20, 1, true), m.white); dish.position.set(-4, ROOF + 7.5, -130); dish.rotation.z = Math.PI / 2; w.add(dish)
    glow(w, V(-4, ROOF + 9.1, -130), 0xff2010, .5) }
  for (const [x, z] of [[-3.5, -119.5], [2, -132], [-5, -125]]) { w.box(prop(0x8c8e88, { rough: .6 }), x, ROOF, z, 1.6, 1.1, 1.6); w.box(m.black, x, ROOF + 1.1, z, 1.2, .05, 1.2, { collide: false }) }
  w.box(m.metal, 3, ROOF, -118, 2.2, 1.2, 1.2); w.box(prop(0x7e807c, { metal: .5, rough: .5, stain: .7 }), 3.4, ROOF, -124.2, .8, .75, 4.4); w.box(prop(0x7e807c, { metal: .5, rough: .5, stain: .7 }), 3.4, ROOF + .75, -122.4, .5, .6, .5); w.lamp(V(0, ROOF + 4, -125), 0x9ab0d0, 16, 16); w.lamp(V(5.9, ROOF + 2.4, -126), 0xffd8a0, 8, 7)
  { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.strokeStyle = '#8e8a7c'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 110, 0, 7); g.stroke(); g.fillStyle = '#8e8a7c'; g.font = 'bold 150px Arial'; g.textAlign = 'center'; g.fillText('H', 128, 182)
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const hp = new T.Mesh(new T.PlaneGeometry(5, 5), new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); hp.rotation.x = -Math.PI / 2; hp.position.set(-.5, ROOF + .012, -125.5); w.add(hp) }
  // a duct run from the air units across the roof on stubs, and a generator under a tarp: cover for the fight
  { const dm = prop(0x9a9c98, { metal: .6, rough: .45, stain: .6 })
    w.box(dm, -4.2, ROOF + .35, -123.5, .7, .7, 6); for (let z = -126.2; z < -120.5; z += 1.6) w.box(m.metal, -4.2, ROOF, z, .5, .35, .08, { collide: false })
    w.box(dm, -1.4, ROOF + .35, -120.2, 5, .7, .7)
    for (const [x, z] of [[-3.5, -119.5], [2, -132], [-5, -125]]) { const f = new T.Mesh(new T.CircleGeometry(.5, 18), m.black); f.rotation.x = -Math.PI / 2; f.position.set(x, ROOF + 1.16, z); w.add(f) }
    w.box(prop(0x4a5a3a, { rough: .9 }), 1.2, ROOF, -129.5, 2.2, 1.3, 1.1); w.box(prop(0x2a2c2a, { rough: .7 }), 1.2, ROOF + 1.3, -129.5, 2.3, .06, 1.2, { collide: false })
    sign(w, 'DANGER 415V', 1.2, ROOF + .8, -128.94, 0, { w: .6, h: .2, size: 40, bg: '#e8c020', fg: '#1a1a1a' }) }
  // maintenance clutter left on the roof: drums and fuel by the generator, a cable reel, cylinders, a tool chest, a pallet of boxes
  sr(w, [['oil_drum', -.55, ROOF, -129.4, .4], ['oil_drum', -1.3, ROOF, -130.05, 1.2], ['jerry_can', -.4, ROOF, -128.55, .3, 1.5], ['jerry_can', -.75, ROOF, -128.5, .1, 1.5],
    ['cable_reel', -2.2, ROOF, -132.4, .3], ['gas_cylinder', -6.4, ROOF, -117.2, 0, 1.3], ['gas_cylinder', -6.4, ROOF, -117.7, 0, 1.3], ['tool_chest', -6.6, ROOF, -122, Math.PI / 2],
    ['pallet', -5.9, ROOF, -133.2, .1], ['cardboard_box', -6.1, ROOF + .21, -133.25, .2, .9, false], ['cardboard_box', -5.5, ROOF + .21, -133.1, -.1, .7, false], ['traffic_cone', 4.2, ROOF, -121.9, 0], ['fire_extinguisher', -6.95, ROOF, -126.4, Math.PI / 2, 1.4]])
  // wall-pack lamps on posts at the corners throw sodium light across the roof; a work lamp by the hatch
  for (const [x, z] of [[RX0 + .45, RZ0 - .45], [RX1 - .45, RZ1 + .45], [RX0 + .45, RZ1 + .45], [RX1 - .45, RZ0 - .45]]) {
    w.box(m.metal, x, ROOF, z, .08, 2.6, .08, { collide: false }); w.box(m.black, x, ROOF + 2.5, z, .34, .2, .22, { collide: false })
    w.box(emissive(0xffc890, 6), x, ROOF + 2.49, z, .28, .02, .16, { collide: false }); glow(w, V(x, ROOF + 2.42, z), 0xffc890, .35)
    w.lamp(V(x, ROOF + 2.3, z), 0xffc890, 16, 11); sheen(w, x + (x < 0 ? 1.6 : -1.6), ROOF, z + (z < -125 ? 1.6 : -1.6), 2.6, 0xffc890, .22) }


  const env = { ...LOOK.night, fog: 0x12141a, fogD: .018, hemi: [0x445068, 0x100e0c, .5], sun: [0x8ea4cc, .38, [-.35, 1, .25]], ex: 1.85, exIn: 1.6, wet: 1, bloom: .5, bloomT: 1.7, motes: [0xc8d0ff, .05], env: .22 }
  return {
    title: 'Varek Airfield', night: true, env, amb: 'amb-rain', fade: true,
    sky: sky(true, { top: 0x0c1018, hor: 0x2e2824, storm: true }),   // the airport's sodium glow on the low cloud
    spawn: { p: V(0, 0, 15), yaw: 0 },
    zone: p => (p.z < -5.4 && p.z > -22.6 && Math.abs(p.x) < 1.6) || (p.z < HZ0 && p.z > HZ1 && Math.abs(p.x) < 26) || (p.x > CX0 && p.x < CX1 && p.z < CZ0 && p.z > CZ1 && p.y < ROOF - .5) || (p.x > T0.x0 && p.x < T0.x1 && p.z < T0.z0 && p.z > T0.z1 && p.y < ROOF - .5),
    consoles, set: { x: SX, z: SZ_ }, cab: { x0: CX0, x1: CX1, z0: CZ0, z1: CZ1 },
    enemies: [
      // airport security: they patrol with torches and run for the alarm if they see you (ch5 drives them)
      { p: V(-6, 0, -30), yaw: -Math.PI / 2, group: 1, faction: 'guard', torch: true, patrol: [V(-10, 0, -31), V(8, 0, -33)] },
      { p: V(10, 0, -36), yaw: Math.PI, group: 1, faction: 'guard', torch: true, idle: 'radio' },
      // the fake team on the set, in TB-07's kit, and their Halberd minders
      { p: V(SX - 1.5, 0, SZ_ - 1.5), yaw: 0, group: 2, faction: 'imposter', look: 'rifleman' },
      { p: V(SX + 1, 0, SZ_ - 2), yaw: 0, group: 2, faction: 'imposter', look: 'scout' },
      { p: V(SX + 2.5, 0, SZ_), yaw: -.4, group: 2, faction: 'imposter', look: 'officer' },
      { p: V(SX + 4.4, 0, SZ_ + 8.4), yaw: Math.PI, group: 2, faction: 'imposter', look: 'rifleman' },
      { p: V(SX - 5, 0, SZ_ + 5), yaw: Math.PI * .8, group: 2, faction: 'halberd', look: 'officer', idle: 'radio' },
      { p: V(-14, 0, -62), yaw: Math.PI, group: 2, faction: 'halberd', patrol: [V(-14, 0, -58), V(-16, 0, -94)] },
      { p: V(-20, 0, -86), yaw: Math.PI / 2, group: 2, faction: 'halberd', crouch: true, look: 'scout' },
      { p: V(4, 0, -88), yaw: Math.PI, group: 2, faction: 'imposter', look: 'scout', crouch: true },
      { p: V(18, 0, -100), yaw: Math.PI, group: 2, faction: 'halberd' },
      // the apron and the bottom of the tower
      { p: V(-8, 0, -116), yaw: Math.PI, group: 3, faction: 'halberd', crouch: true },
      { p: V(9, 0, -118), yaw: Math.PI, group: 3, faction: 'halberd', look: 'scout' },
      { p: V(-1, 0, -119.4), yaw: Math.PI, group: 3, faction: 'halberd', look: 'officer' },
      // the stairwell, on the landings
      { p: V(0, FLOOR * 1.5, -128.3), yaw: Math.PI / 2, group: 4, faction: 'halberd' },
      { p: V(-1.5, FLOOR * 2, -121.7), yaw: Math.PI, group: 4, faction: 'halberd', crouch: true, look: 'scout' },
      { p: V(1.5, FLOOR * 2.5, -128.3), yaw: -Math.PI / 2, group: 4, faction: 'halberd', look: 'officer' },
      { p: V(-1.5, FLOOR * 3, -121.7), yaw: Math.PI, group: 4, faction: 'halberd', crouch: true },
    ],
    objectives: [
      { id: 'culvert', text: 'Go under the fence: the culvert', reach: [-1.2, -24, 1.2, -21] },
      { id: 'airside', text: 'Get past security to Hangar Three', reach: [-.8, -47, .8, -45] },
      { id: 'hangar', text: 'Stop the fake team', clear: [2] },
      { id: 'cam', text: 'Take their bodycam', reach: [SX + 5, SZ_ - 9.4, SX + 7, SZ_ - 6.6] },
      { id: 'apron', text: 'Cross the apron to the tower', reach: [-2.3, -121.9, -1.1, -121.1], after: [3] },
      { id: 'stairs', text: 'Climb the tower', reach: [.2, -122.3, 2.8, -121.1], y: CAB, ys: true },
      { id: 'onair', text: 'Put the footage on air', cond: () => false },
      { id: 'roof', text: 'Get to the roof', reach: [5.2, -129, 6.6, -127.6], y: ROOF, ys: true },
      { id: 'voss', text: 'Voss', cond: () => false },
    ],
  }
}
export const meta = { title: 'Varek Airfield', blurb: 'Hangar Three, the tower, the roof', times: ['night'], hidden: true }

// a flight of concrete steps along z with a sloped underside a step deep (so a flight above leaves headroom)
function flight(w, mat, x0, z0, x1, z1, y0, y1) {
  const n = Math.max(2, Math.round(Math.abs(y1 - y0) / .18)), rise = (y1 - y0) / n
  for (let i = 0; i < n; i++) { const za = z0 + (z1 - z0) * i / n, zb = z0 + (z1 - z0) * (i + 1) / n, top = y0 + rise * (i + 1); w.box(mat, (x0 + x1) / 2, top - .38, (za + zb) / 2, Math.abs(x1 - x0), .38, Math.abs(zb - za), { collide: false }) }
  w.ramp(x0, z0, x1, z1, y0, y1, 'z')
}
// the floor number stencilled on the north landing wall, read as you come up
function floorMark(w, b, n) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d')
  g.fillStyle = 'rgba(0,0,0,0)'; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(210,190,60,.9)'; g.font = 'bold 96px Arial'; g.textAlign = 'center'; g.fillText(String(n * 3), 64, 100)
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace
  const ms = new T.Mesh(new T.PlaneGeometry(.7, .7), new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }))
  ms.position.set(1.4, b + 1.6, TOWER.z0 - .16); ms.rotation.y = Math.PI; w.add(ms)
}
