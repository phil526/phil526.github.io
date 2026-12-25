// THE BLOCK: the three-storey dormitory of the compound, by grey daylight or by night. White render falling off
// the brick, barred ground-floor windows, a canopy over the boarded entrance, a fire escape bolted to the east
// end, an old army lorry and a rusted swing frame in the yard. The enemy holds the yard and the upper windows.
// The squad stacks along the wall, blows a hole in the east wall and goes down into the red-lit basement, to
// the riveted bunker door at its far end.
import * as T from 'three'
import { V, kitMats, crate, pallet, barrier, drum, sandbags, pendant, window_, door, trees, grass, debris, streetLamp, truck, glow, cone, extinguisher, graffiti, rnd, rr } from '../kit.js'
import { surface, emissive, prop } from '../mats.js'
import { LOOK, sky, slab, stairs, rail, mats } from './common.js'

const HY = -4.5   // floor of the bunker hall under the yard

export function build(w, opts) {
  rnd.seed(202)
  const m = kitMats()
  const night = opts.time === 'night'
  const X0 = -18, X1 = 18, Z0 = -22, Z1 = -10, SH = 3.3
  // ground: four solid pieces round the building so the basement below is open
  const dirt = mats.dirt({ tint: night ? 0x8a7c66 : 0xb2a68e })
  const gm = new T.Mesh(new T.PlaneGeometry(320, 320).rotateX(-Math.PI / 2), dirt); gm.position.y = -.004; gm.receiveShadow = true; w.add(gm)
  w.solid(-160, -.4, -160, 160, 0, Z0); w.solid(-160, -.4, Z1, 160, 0, 160); w.solid(-160, -.4, Z0, X0, 0, Z1); w.solid(X1, -.4, Z0, 160, 0, Z1)
  // cracked concrete yard in front
  const yard = mats.asphalt({ tint: night ? 0x6a6a66 : 0x8a8780, dirt: .45 })
  w.box(yard, 0, -.003, 6, 44, .006, 32, { collide: false })
  w.box(m.concrete, 0, 0, -9.2, 38, .1, 1.6, { collide: false })

  // ---------------------------------------------------------------- the building
  const render = mats.render({ color: 0xc4bfb3, brick: .34, peel: .6 })
  const inner = mats.paint({ lower: 0x5a6c62, upper: 0xb9b29c, floor: 0 })
  const floorM = mats.floor({ tint: 0x7e786c })
  for (let s = 0; s < 3; s++) {
    const y = s * SH
    const holes = []
    for (let x = -16.5; x <= 16.5; x += 3) { if (s === 0 && Math.abs(x) < 2) continue; holes.push({ at: x, w: 1.4, y0: .9, y1: 2.5 }) }
    if (s === 0) holes.push({ at: 0, w: 2.4, y0: 0, y1: 2.7 })
    w.wall(render, 'x', X0, X1, Z1, y, SH, .4, holes)
    const back = []; for (let x = -15; x <= 15; x += 6) back.push({ at: x, w: 1.4, y0: .9, y1: 2.5 })
    w.wall(render, 'x', X0, X1, Z0, y, SH, .4, back)
    const east = s === 0 ? [{ at: -15.5, w: 2.2, y0: 0, y1: 2.2 }] : s === 1 ? [{ at: -12, w: 1, y0: 0, y1: 2.1 }] : [{ at: -16, w: 1.2, y0: .9, y1: 2.4 }]
    w.wall(render, 'z', Z0, Z1, X1, y, SH, .4, east)
    w.wall(render, 'z', Z0, Z1, X0, y, SH, .4, [{ at: -16, w: 1.2, y0: .9, y1: 2.4 }])
    // floors and a corridor wall inside so the windows show rooms
    if (s > 0) slab(w, floorM, X0 + .2, Z0 + .2, X1 - .2, Z1 - .2, y, .3)
    w.wall(inner, 'x', X0 + .2, X1 - .2, -14.2, y, SH, .15, [{ at: -9, w: 1, y0: 0, y1: 2.1 }, { at: 3, w: 1, y0: 0, y1: 2.1 }, { at: 12, w: 1, y0: 0, y1: 2.1 }])
    for (let x = -12; x <= 12; x += 6) w.box(inner, x, y, -12.2, .12, SH, 3.8)
    for (let x = -16.5; x <= 16.5; x += 3) {
      if (s === 0 && Math.abs(x) < 2) continue
      const lit = night && ((x * 7 + s * 13) % 11 === 2)
      window_(w, m, 'x', x, Z1 + .05, y + .9, 1.4, 1.6, { glass: rnd() < .35, bars: s === 0, out: .22, light: lit ? 0xffb868 : null, lightI: .9, back: -1.4 })
      w.box(m.concrete, x, y + .82, Z1 + .25, 1.6, .08, .3, { collide: false })
    }
  }
  // ground floor slab (the basement's ceiling) with the stair shaft cut out
  const SX0 = 12.6, SZ0 = -16.6, SZ1 = -14.4
  slab(w, floorM, X0 + .2, Z0 + .2, X1 - .2, SZ0, 0, .3); slab(w, floorM, X0 + .2, SZ1, X1 - .2, Z1 - .2, 0, .3); slab(w, floorM, X0 + .2, SZ0, SX0, SZ1, 0, .3)
  slab(w, m.concrete, X0 - .4, Z0 - .4, X1 + .4, Z1 + .4, 3 * SH + .3, .3)
  w.box(render, 0, 3 * SH + .3, Z1 + .05, 36.8, .7, .3); w.box(render, 0, 3 * SH + .3, Z0 - .05, 36.8, .7, .3)
  w.box(render, X1 + .05, 3 * SH + .3, -16, .3, .7, 12.4); w.box(render, X0 - .05, 3 * SH + .3, -16, .3, .7, 12.4)
  // plinth and cornice bands
  w.box(m.concrete, 0, 0, Z1 + .22, 36.6, .55, .1, { collide: false })
  for (let s = 1; s <= 3; s++) w.box(m.concrete, 0, s * SH - .1, Z1 + .24, 36.8, .14, .12, { collide: false })
  // entrance: canopy on two columns, boarded doors, a lamp
  slab(w, m.concrete, -3, -9.8, 3, -7, 3.05, .22, { collide: false })
  w.box(m.concrete, -2.6, 0, -7.4, .3, 2.83, .3); w.box(m.concrete, 2.6, 0, -7.4, .3, 2.83, .3)
  for (let i = 0; i < 3; i++) w.box(m.concrete, 0, 0 + i * .15, -8.6 - i * .25 + .5, 6.4 - i * .4, .15, 1.6 - i * .5)
  for (let i = 0; i < 5; i++) w.box(m.darkwood, (rnd() - .5) * .3, .3 + i * .5, Z1 + .25, 2.4, .2, .05, { rot: 0, collide: false })
  w.solid(-1.2, 0, Z1 - .2, 1.2, 2.7, Z1 + .3)
  if (night) pendant(w, m, 0, 2.75, -8.6, 0xffc78a, 14, { ceiling: 2.85, dist: 13, coneLen: 2.6, coneR: 2.2, coneI: .08 })
  else pendant(w, m, 0, 2.75, -8.6, 0, 0, { ceiling: 2.85, dead: true })
  // fire escape on the west end: open steel treads on stringers, a landing, a locked cage at the bottom
  const fe = X0 - 1.75, fx0 = fe + .1, fx1 = fe + 1.3
  const nSteps = 18
  for (let i = 0; i < nSteps; i++) {
    const k = (i + 1) / nSteps, z = -21.2 + (8 * (i + .5) / nSteps)
    w.box(m.paintMetal, (fx0 + fx1) / 2, SH * k - .04, z, fx1 - fx0, .04, 8 / nSteps + .02, { collide: false })
  }
  for (const x of [fx0, fx1]) {
    const g = new T.BoxGeometry(.04, .22, Math.hypot(8, SH)); g.rotateX(-Math.atan2(SH, 8)); g.translate(x, SH / 2 - .1, -17.2); w.batch(m.paintMetal, g)
  }
  slab(w, m.paintMetal, fe, -13.2, X0, -10.8, SH, .06, { collide: false })
  rail(w, m, V(fe + .05, 0, -21.2), V(fe + .05, SH, -13.2)); rail(w, m, V(fe + .05, SH, -13.2), V(fe + .05, SH, -10.8)); rail(w, m, V(fe + .05, SH, -10.8), V(X0, SH, -10.8))
  for (const z of [-21.2, -13.2, -10.8]) w.box(m.paintMetal, fe + .05, 0, z, .07, SH + 1, .07)
  w.box(m.rust, (fx0 + fx1) / 2, 0, -21.5, 1.3, 2, .04)
  w.solid(fe, 0, -21.6, X0, 2.4, -10.6)
  door(w, m, 'z', -12, X0 - .02, SH, .2, { mat: m.rust })
  // ---------------------------------------------------------------- the breach and the basement
  // brick round the hole, chunks blown out onto the ground
  const brickM = mats.brick()
  // the render is blown off round the hole, leaving a ragged brick margin
  for (let i = 0; i < 9; i++) {
    const t = i / 8, a = rr(.25, .6)
    w.box(brickM, X1 + .205, 0, -15.5 - 1.1 - a / 2, .02, 2.2 + rr(.1, .5) * (1 - t), a, { collide: false })
    w.box(brickM, X1 + .205, 0, -15.5 + 1.1 + a / 2, .02, 2.2 + rr(.1, .5) * t, a, { collide: false })
    w.box(brickM, X1 + .205, 2.2, -16.6 + t * 2.2, .02, rr(.2, .55), .3, { collide: false })
  }
  debris(w, m, [18.2, -17.5, 21, -13.5], 60, { mat: brickM })
  debris(w, m, [13, -16.4, 17.8, -14.6], 30, { mat: brickM, y: -1.5 })
  stairs(w, m.concrete, 17.8, -16.6, SX0, -14.4, 0, -3, 'x')
  const base = mats.paint({ lower: 0x3f4c44, upper: 0x8f8a7a, floor: -3, dado: 1.2, peel: .55, brick: .45, stain: .9 })
  w.wall(base, 'x', SX0, 17.8, SZ0, -3, 6.3, .2)
  w.wall(base, 'x', SX0, 17.8, SZ1, -3, 6.3, .2)
  slab(w, base, SX0, SZ0, 17.8, SZ1, 2.55, .25)  // the ground-floor room above is shut off
  w.box(base, 17.95, -3, -15.5, .2, 3, 2.2)
  // corridor west under the building
  const BZ0 = -17.6, BZ1 = -13.4, BY = -3
  slab(w, mats.floor({ tint: 0x6f6a60 }), -18, BZ0 - 4.2, X1 - .2, BZ1, BY, .3)
  w.wall(base, 'x', -14.4, SX0, BZ1, BY, 2.7, .25)
  w.wall(base, 'x', -14.4, X1 - .2, BZ0, BY, 2.7, .25, [{ at: 7, w: 1.2, y0: 0, y1: 2.1 }, { at: -2, w: 1.2, y0: 0, y1: 2.1 }])
  w.wall(base, 'z', BZ0 - 4, BZ0, X1 - .4, BY, 2.7, .25)
  w.wall(base, 'z', BZ0 - 4, BZ0, 2.5, BY, 2.7, .25)
  w.wall(base, 'z', BZ0 - 4, BZ0, -7, BY, 2.7, .25)
  w.wall(base, 'x', -7, X1 - .2, BZ0 - 4, BY, 2.7, .25)
  // pipes along the ceiling
  for (const [z, r] of [[-13.75, .07], [-13.95, .05], [-17.3, .09]]) { const g = new T.CylinderGeometry(r, r, 32, 10); g.rotateZ(Math.PI / 2); g.translate(0, BY + 2.4, z); w.batch(m.rust, g) }
  // storage rooms: crates, pallets, drums
  crate(w, m, 9, BY, -19.6, 1, .2); crate(w, m, 10, BY, -19.9, 1, -.1); crate(w, m, 9.4, BY + .8, -19.7, .9, .4); pallet(w, m, 13.5, BY, -20.2, .1, 4); drum(w, m, 15.6, BY, -20.5); drum(w, m, 16.2, BY, -19.8)
  crate(w, m, -1, BY, -20.3, 1, .1); crate(w, m, 0, BY, -20.5, 1, -.3); pallet(w, m, -4.5, BY, -20, .3, 2); crate(w, m, -4.6, BY + .3, -20, .9, .3)
  crate(w, m, 4, BY, -14.1, .9, 0); crate(w, m, 4.9, BY, -14.1, .9, .1); crate(w, m, -8, BY, -16.9, 1, .2)
  extinguisher(w, 11.2, BY + .4, -13.62)
  debris(w, m, [-14, -17.4, 12.6, -13.6], 160, { y: BY, papers: 18 })
  // light: red emergency lamps, a couple of bulbs, one flickering
  for (const x of [10, 1, -9]) { const lp = V(x, BY + 2.5, -13.6); const b = new T.Mesh(new T.BoxGeometry(.25, .12, .1), m.redLamp); b.position.copy(lp); w.add(b); glow(w, lp, 0xff2010, .7); w.lamp(lp.clone().add(V(0, -.1, -.3)), 0xff2a14, 7, 10) }
  pendant(w, m, 6, BY + 2.35, -15.5, 0xffc480, 5, { ceiling: BY + 2.7, dist: 8, flicker: .6, coneLen: 2.2, coneR: 1.3 })
  pendant(w, m, -4, BY + 2.35, -15.5, 0xffc480, 0, { ceiling: BY + 2.7, dead: true })
  pendant(w, m, 12.5, BY + 2.35, -19.5, 0xffc480, 4, { ceiling: BY + 2.7, dist: 7, coneLen: 2.2, coneR: 1.3 })
  // the bunker door at the far end: a riveted ring, the leaf swung open, dark beyond
  const EX = -14.4
  w.wall(m.concrete, 'z', BZ0, BZ1, EX, BY, 2.7, .5, [{ at: -15.5, w: 1.5, y0: .15, y1: 2 }])
  const ring = new T.Mesh(new T.TorusGeometry(.95, .14, 10, 40), m.metal); ring.rotation.y = Math.PI / 2; ring.position.set(EX + .28, BY + 1.08, -15.5); w.add(ring)
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, r = new T.Mesh(new T.SphereGeometry(.025, 6, 4), m.metal); r.position.set(EX + .4, BY + 1.08 + Math.sin(a) * .95, -15.5 + Math.cos(a) * .95); w.add(r) }
  const leaf = new T.Mesh(new T.CylinderGeometry(.9, .9, .22, 32), m.metal); leaf.rotation.z = Math.PI / 2; leaf.rotation.y = .9; leaf.position.set(EX + .7, BY + 1.08, -14.45); leaf.castShadow = true; w.add(leaf)
  w.solid(EX + .2, BY, -14.9, EX + 1.2, BY + 2, -13.6)
  slab(w, m.concrete, -18, BZ0, EX, BZ1, BY, .3)
  w.wall(m.concrete, 'z', BZ0, BZ1, -17.8, BY, 2.7, .3, [{ at: -15.5, w: 2, y0: 0, y1: 2.3 }]); w.wall(m.concrete, 'x', -18, EX, BZ0, BY, 2.7, .3); w.wall(m.concrete, 'x', -18, EX, BZ1, BY, 2.7, .3)
  bunker(w, m, base, night)
  graffiti(w, (g) => { g.fillStyle = 'rgba(170,20,10,.85)'; g.font = 'bold 70px Arial'; g.fillText('B-2', 40, 150); g.fillRect(30, 170, 190, 10) }, EX + .27, BY + 2.1, -13.9, Math.PI / 2, .8, .8)
  // ---------------------------------------------------------------- the yard
  truck(w, m, -13, 6, .35)
  barrier(w, m, 6, 2, .3, 3); barrier(w, m, -4, -1, -.2, 2.4); barrier(w, m, 12, 9, Math.PI / 2, 3); barrier(w, m, 16, -4, 0, 3)
  sandbags(w, m, 9, -5, 0, 4, 3)
  // swing frame
  const sw = (a, b) => { const d = b.clone().sub(a), g = new T.CylinderGeometry(.04, .04, d.length(), 6); g.translate(0, d.length() / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); g.translate(a.x, a.y, a.z); w.batch(m.rust, g) }
  for (const x of [-25, -21]) { sw(V(x, 0, 11), V(x, 2.6, 12)); sw(V(x, 0, 13), V(x, 2.6, 12)) }
  sw(V(-25, 2.6, 12), V(-21, 2.6, 12)); sw(V(-23.5, 2.6, 12), V(-23.5, .6, 12.3)); sw(V(-22.5, 2.6, 12), V(-22.5, .6, 12.2))
  w.solid(-25.2, 0, 10.8, -20.8, 2.6, 13.2)
  drum(w, m, -17, 0, -6); drum(w, m, -16.4, 0, -6.6); crate(w, m, 14, 0, -6, 1, .3); pallet(w, m, -8, 0, -7, .1, 3)
  if (night) for (const [x, z] of [[-20, -4], [4, 16], [22, 2]]) streetLamp(w, m, x, z, x > 0 ? Math.PI : 0, 0xff9e52, 70, { dist: 22 })
  else for (const [x, z] of [[-20, -4], [4, 16], [22, 2]]) streetLamp(w, m, x, z, x > 0 ? Math.PI : 0, 0xff9e52, 0, { cone: false })
  // boundary: low wall and the tree line
  const wallM = mats.render({ color: 0xa8a49a, brick: .2 })
  w.wall(wallM, 'x', -34, 34, 36, 0, 2.6, .35); w.wall(wallM, 'z', -30, 36, -34, 0, 2.6, .35); w.wall(wallM, 'z', -30, 36, 34, 0, 2.6, .35)
  w.wall(wallM, 'x', -34, X0, -30, 0, 2.6, .35); w.wall(wallM, 'x', X1 + 4, 34, -30, 0, 2.6, .35); w.wall(wallM, 'z', -30, Z0, X1 + 4, 0, 2.6, .35)
  w.wall(wallM, 'x', X0, X1 + 4, -30, 0, 2.6, .35)
  const tl = []
  for (let i = 0; i < 30; i++) tl.push({ x: -32 + rnd() * 64, z: 22 + rnd() * 12, s: .8 + rnd() * .5 })
  for (let i = 0; i < 12; i++) tl.push({ x: (i % 2 ? 1 : -1) * (24 + rnd() * 8), z: -20 + rnd() * 40, s: .9 + rnd() * .4 })
  tl.push({ x: -8, z: 14, s: 1.1 }, { x: 18, z: 12, s: 1 }, { x: 26, z: -18, s: 1.2 }, { x: -27, z: -22, s: 1 })
  trees(w, tl, { h: 11 })
  grass(w, [-33, -29, 33, 35], 1700, { avoid: (x, z) => (x > X0 - 1 && x < X1 + 2.2 && z > Z0 - 1 && z < Z1 + 1.2) || (Math.abs(x) < 22 && z > -9 && z < 22 && Math.abs(x) < 12 + z * .2), size: .75 })
  debris(w, m, [-20, -9, 20, 20], 120, {})

  const env = { ...(night ? LOOK.night : LOOK.day) }
  env.exIn = night ? 2.3 : 2.4
  if (night) { env.sun = [0x8ea4cc, .1, [-.5, 1, -.4]]; env.hemi = [0x34445e, 0x0c0b09, .1]; env.env = .05 }
  return {
    title: 'The Block', night, env, amb: night ? 'amb-night' : 'amb-day',
    sky: sky(night),
    spawn: { p: V(2, 0, 30), yaw: 0 },
    zone: p => p.y < -.8, fade: true,
    enemies: [
      { p: V(-11.5, 0, 3.2), yaw: .3, group: 1, crouch: true },
      { p: V(6.5, 0, .6), yaw: 0, group: 1, crouch: true },
      { p: V(-6, 0, -7), yaw: 0, group: 1, patrol: [V(-6, 0, -7), V(8, 0, -7.5)] },
      { p: V(9, 0, -6.2), yaw: 0, group: 1, idle: 'radio' },
      { p: V(-7.5, SH, -10.9), yaw: 0, group: 2 },
      { p: V(4.5, SH, -10.9), yaw: 0, group: 2 },
      { p: V(10.5, 2 * SH, -10.9), yaw: 0, group: 2 },
      { p: V(8, BY, -15.6), yaw: Math.PI / 2, group: 3, crouch: true },
      { p: V(9.6, BY, -19.6), yaw: Math.PI * .8, group: 3 },
      { p: V(-3, BY, -15.2), yaw: Math.PI / 2, group: 3, rush: true },
      { p: V(-10.5, BY, -16), yaw: Math.PI / 2, group: 3, crouch: true },
      // the bunker hall below: yaw +pi/2 faces east, towards the tunnel
      { p: V(-30.5, HY, -12.2), yaw: Math.PI / 2, group: 4, crouch: true },
      { p: V(-31, HY, -19.6), yaw: Math.PI * .6, group: 4 },
      { p: V(-36.5, HY, -9.5), yaw: Math.PI * .7, group: 4, idle: 'radio' },
      { p: V(-38, HY, -21.5), yaw: Math.PI * .4, group: 4, crouch: true },
      { p: V(-35, HY, -15.6), yaw: Math.PI / 2, group: 4, patrol: [V(-35, HY, -15.6), V(-35, HY, -9.8)] },
      { p: V(-41.5, HY, -13.2), yaw: Math.PI / 2, group: 4, rush: true },
      { p: V(-42, HY, -19), yaw: Math.PI / 2, group: 4 },
    ],
    objectives: [
      { text: 'Clear the yard and the upper windows', clear: [1, 2] },
      { text: 'Breach the east wall', reach: [17.6, -17.2, 21.5, -13.8] },
      { text: 'Clear the basement', clear: [3] },
      { text: 'Go through the bunker door', reach: [-17.6, -17.2, -14.6, -13.8] },
      { text: 'Clear the bunker hall', clear: [4] },
      { text: 'Get into the vault', reach: [-49.6, -18, -45.2, -13] },
    ],
  }
}
export const meta = { title: 'The Block', blurb: 'Dormitory yard, breach, basement and the bunker', times: ['day', 'night'] }

// The bunker: a tunnel from the basement's riveted door, stairs down, and a long red-lit hall under the west
// yard with concrete pillars, stores and a guard post. The vault door at its far end stands ajar.
function bunker(w, m, base, night) {
  const BY = -3, CT = -.05, TZ0 = -16.7, TZ1 = -14.3
  const conc = mats.paint({ lower: 0x4a4f4a, upper: 0x7d7a70, floor: HY, dado: 1.4, peel: .35, brick: 0, stain: 1 })
  const floorM = mats.floor({ tint: 0x66625a })
  // tunnel: flat, stairs down, flat
  slab(w, floorM, -20.2, TZ0, -17.8, TZ1, BY, .3)
  stairs(w, m.concrete, -20.2, TZ0, -23.6, TZ1, BY, HY, 'x')
  slab(w, floorM, -26.3, TZ0, -23.6, TZ1, HY, .3)
  for (const z of [TZ0, TZ1]) w.wall(conc, 'x', -26.2, -17.8, z, HY, CT - HY, .25)
  slab(w, m.concrete, -26.2, TZ0 - .2, -17.8, TZ1 + .2, CT, .3)
  for (let i = 0; i < 4; i++) { const x = -19 - i * 2.1; w.box(m.metal, x, CT - .5, (TZ0 + TZ1) / 2, .12, .08, 2.3, { collide: false }) }
  const tl = V(-21.8, -.9, TZ1 + .12); const tb = new T.Mesh(new T.BoxGeometry(.3, .12, .1), m.redLamp); tb.position.copy(tl); w.add(tb); glow(w, tl, 0xff2010, .6); w.lamp(tl.clone().add(V(0, -.2, -.4)), 0xff2a14, 6, 8)
  // the hall
  const HX0 = -44.5, HX1 = -26.2, HZ0 = -24.5, HZ1 = -6.5, HH = CT - .3 - HY
  slab(w, floorM, HX0, HZ0, HX1, HZ1, HY, .3)
  slab(w, m.concrete, HX0 - .3, HZ0 - .3, HX1 + .3, HZ1 + .3, CT, .3)
  w.wall(conc, 'z', HZ0, HZ1, HX1, HY, HH, .4, [{ at: -15.5, w: 2.4, y0: 0, y1: HH - .4 }])
  w.wall(conc, 'x', HX0, HX1, HZ0, HY, HH, .4)
  w.wall(conc, 'x', HX0, HX1, HZ1, HY, HH, .4)
  w.wall(m.concrete, 'z', HZ0, HZ1, HX0, HY, HH, .6, [{ at: -15.6, w: 2.6, y0: .1, y1: 2.7 }])
  // beams across the ceiling, two rows of square pillars
  for (let x = -28.5; x > HX0; x -= 4) w.box(m.concrete, x, CT - .3 - .45, (HZ0 + HZ1) / 2, .5, .45, HZ1 - HZ0, { collide: false })
  const stripe = mats.paint({ lower: 0xb8a23a, upper: 0xb8a23a, floor: HY, peel: .5 }), ammoBox = prop(0x4b5a3a, { base: 'wall.concrete', rough: .7 })
  for (const z of [-11.6, -19.6]) for (let x = -28.5; x > HX0 + 1; x -= 5) {
    w.box(m.concrete, x, HY, z, .7, HH, .7)
    w.box(m.rust, x, HY, z, .74, .25, .74, { collide: false })
    for (let k = 0; k < 2; k++) w.box(stripe, x, HY + .45 + k * .5, z, .72, .22, .72, { collide: false })
  }
  // pipes and cable trays along the walls
  for (const [z, r, y] of [[HZ1 - .35, .12, -1.0], [HZ1 - .6, .07, -.8], [HZ0 + .35, .1, -1.0]]) { const g = new T.CylinderGeometry(r, r, HX1 - HX0, 10); g.rotateZ(Math.PI / 2); g.translate((HX0 + HX1) / 2, y, z); w.batch(m.rust, g) }
  w.box(m.metal, (HX0 + HX1) / 2, -1.55, HZ0 + .45, HX1 - HX0, .05, .5, { collide: false })
  // stores: steel shelving with crates down the south side
  for (let x = -29; x > -42; x -= 3.4) {
    for (const y of [0, .9, 1.8]) w.box(m.paintMetal, x, HY + .1 + y, HZ0 + .75, 2.6, .05, .9, { collide: false })
    for (const dx of [-1.25, 1.25]) for (const dz of [-.4, .4]) w.box(m.paintMetal, x + dx, HY, HZ0 + .75 + dz, .05, 2.3, .05, { collide: false })
    w.solid(x - 1.3, HY, HZ0 + .3, x + 1.3, HY + 2.3, HZ0 + 1.2)
    for (const y of [0, .9, 1.8]) if (rnd() < .8) crate(w, m, x + rr(-.7, .7), HY + .15 + y, HZ0 + .8, .7, rr(-.2, .2))
  }
  // guard post: sandbag ring, a table with the radio, drums and pallets
  const bags = new T.CapsuleGeometry(.16, .4, 3, 8); bags.rotateZ(Math.PI / 2); bags.scale(1, .55, 1.25)
  const bagRow = (x, z, rot, n, rows) => {
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const g = bags.clone(), off = (i - (n - 1) / 2) * .62 + (r % 2) * .3; g.rotateY(rot + (rnd() - .5) * .2); g.translate(x + Math.cos(rot) * off, HY + .1 + r * .19, z - Math.sin(rot) * off); w.batch(m.cloth, g) }
    const L = n * .62, c = Math.abs(Math.cos(rot)), s = Math.abs(Math.sin(rot)); w.solid(x - (L * c + .4 * s) / 2, HY, z - (L * s + .4 * c) / 2, x + (L * c + .4 * s) / 2, HY + rows * .2 + .05, z + (L * s + .4 * c) / 2)
  }
  bagRow(-29.6, -12.2, Math.PI / 2, 4, 4); bagRow(-37.2, -21, 0, 4, 3); bagRow(-40.4, -12.6, Math.PI / 2, 3, 4)
  w.box(m.darkwood, -36.4, HY + .72, -8.6, 1.6, .05, .8); for (const [dx, dz] of [[-.7, -.3], [.7, -.3], [-.7, .3], [.7, .3]]) w.box(m.metal, -36.4 + dx, HY, -8.6 + dz, .04, .72, .04, { collide: false })
  w.solid(-37.2, HY, -9, -35.6, HY + .77, -8.2); w.box(m.black, -36.7, HY + .77, -8.6, .35, .22, .2)
  drum(w, m, -32.4, HY, -23.4); drum(w, m, -33, HY, -22.8); drum(w, m, -43.3, HY, -7.6); drum(w, m, -42.7, HY, -8.2, m.paintMetal)
  pallet(w, m, -33.5, HY, -7.6, .2, 3); crate(w, m, -33.5, HY + .45, -7.6, .9, .2); crate(w, m, -28.2, HY, -8, 1, .1); crate(w, m, -28.4, HY + 1, -7.9, .8, .3)
  crate(w, m, -38.4, HY, -16.3, 1, .4); crate(w, m, -39.2, HY, -15.4, 1, -.2)
  // generator on a skid, its cables snaking across the floor
  w.box(m.paintMetal, -31.5, HY, -8.2, 2.2, 1.3, 1.1); w.box(m.black, -31.5, HY + 1.3, -8.2, .3, .5, .3); w.box(m.metal, -31.5, HY, -8.2, 2.5, .12, 1.3, { collide: false })
  extinguisher(w, -26.65, HY + .4, -9.5)
  graffiti(w, (g) => { g.fillStyle = 'rgba(200,190,170,.75)'; g.font = 'bold 120px Arial'; g.fillText('B-2', 30, 160); g.font = 'bold 34px Arial'; g.fillText('SHELTER 40', 34, 215) }, -26.45, HY + 2.3, -11.5, -Math.PI / 2, 1.6, 1.6)
  graffiti(w, (g) => { g.fillStyle = 'rgba(180,24,12,.85)'; g.font = 'bold 64px Arial'; g.fillText('NO ENTRY', 10, 150) }, -44.15, HY + 3.2, -15.6, Math.PI / 2, 1.8, .9)
  debris(w, m, [HX0 + .5, HZ0 + 1.4, HX1 - .5, HZ1 - .5], 240, { y: HY, papers: 30 })
  // light: red emergency lamps down both walls, caged work lamps, one dying
  for (const x of [-29, -35, -41]) for (const [z, f] of [[HZ1 - .25, -1], [HZ0 + .25, 1]]) {
    const lp = V(x, -1.3, z); const b = new T.Mesh(new T.BoxGeometry(.3, .14, .12), m.redLamp); b.position.copy(lp); w.add(b); glow(w, lp, 0xff2010, .8); w.lamp(lp.clone().add(V(0, -.2, f * .5)), 0xff2a14, 8, 11)
  }
  pendant(w, m, -32.5, -1.4, -15.6, 0xffc480, 7, { ceiling: CT - .3, dist: 10, coneLen: 2.8, coneR: 1.6 })
  pendant(w, m, -39, -1.4, -15.6, 0xffc480, 5, { ceiling: CT - .3, dist: 9, flicker: .7, coneLen: 2.8, coneR: 1.6 })
  pendant(w, m, -36.4, -1.6, -8.8, 0xffc480, 3, { ceiling: CT - .3, dist: 6, coneLen: 2.2, coneR: 1.1 })
  // the vault door: a big riveted ring, the leaf swung open into the hall, warm light in the vault behind
  const VX = HX0, VZ = -15.6
  const ring = new T.Mesh(new T.TorusGeometry(1.45, .2, 12, 48), m.metal); ring.rotation.y = Math.PI / 2; ring.position.set(VX + .35, HY + 1.5, VZ); w.add(ring)
  for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, r = new T.Mesh(new T.SphereGeometry(.03, 6, 4), m.metal); r.position.set(VX + .5, HY + 1.5 + Math.sin(a) * 1.45, VZ + Math.cos(a) * 1.45); w.add(r) }
  const leaf = new T.Mesh(new T.CylinderGeometry(1.35, 1.35, .4, 40), m.metal); leaf.rotation.z = Math.PI / 2; leaf.rotation.y = -1.1; leaf.position.set(VX + 1.25, HY + 1.5, VZ - 2.05); leaf.castShadow = true; w.add(leaf)
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, bolt = new T.Mesh(new T.CylinderGeometry(.06, .06, .5, 10), m.metal); bolt.rotation.copy(leaf.rotation); bolt.position.copy(leaf.position).add(V(Math.sin(a) * .2, Math.cos(a) * 1.15, Math.sin(a) * .9)); w.add(bolt) }
  w.solid(VX + .6, HY, VZ - 3, VX + 2, HY + 2.8, VZ - 1.2)
  // the vault: shelves of ammunition boxes and a gold-lit cage
  const VX0 = -50, VZ0 = -18.6, VZ1 = -12.6
  slab(w, floorM, VX0, VZ0, VX + .1, VZ1, HY, .3)
  slab(w, m.concrete, VX0 - .3, VZ0 - .3, VX, VZ1 + .3, HY + 3.3, .3)
  w.wall(m.concrete, 'z', VZ0, VZ1, VX0, HY, 3.3, .4); w.wall(m.concrete, 'x', VX0, VX, VZ0, HY, 3.3, .4); w.wall(m.concrete, 'x', VX0, VX, VZ1, HY, 3.3, .4)
  for (const z of [VZ0 + .5, VZ1 - .5]) for (const y of [0, .8, 1.6]) { w.box(m.paintMetal, -47.5, HY + .1 + y, z, 4, .05, .7, { collide: false }); for (let k = 0; k < 4; k++) w.box(ammoBox, -49 + k * 1 + rr(-.1, .1), HY + .15 + y, z, .7, .28, .4, { collide: false }) }
  for (const z of [VZ0 + .5, VZ1 - .5]) w.solid(-49.6, HY, z - .4, -45.4, HY + 2.2, z + .4)
  const vl = w.lamp(V(-48, HY + 2.8, VZ), 0xffc070, 10, 9); const vb = new T.Mesh(new T.SphereGeometry(.06, 10, 8), m.bulb); vb.position.set(-48, HY + 2.9, VZ); w.add(vb); vl.mesh = vb
  cone(w, V(-48, HY + 2.95, VZ), 2.8, 1.6, 0xffc070, .07)
}
