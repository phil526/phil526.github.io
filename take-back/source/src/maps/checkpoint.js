// CHECKPOINT 01: the guard post on the compound road at night. A weatherboard hut with its number over the porch,
// a bare bulb at the door, floodlights on tripods, a chicane of jersey barriers on wet tarmac, sodium lamps
// marching up the road, birches and long dry grass. Clear the post, then the yard past the gate, and push on
// to the compound wall.
import * as T from 'three'
import { V, kitMats, crate, pallet, barrier, drum, sandbags, pendant, window_, door, trees, grass, debris, fence, streetLamp, flood, truck, sign, bottle, table, chair, glow, cone, rnd } from '../kit.js'
import { surface, prop, emissive } from '../mats.js'
import { LOOK, sky, slab, ground, mats } from './common.js'

export function build(w, opts) {
  rnd.seed(101)
  const m = kitMats()
  const night = opts.time !== 'day'
  ground(w, mats.dirt(), 320)
  // the road and its verges
  const road = mats.asphalt()
  w.box(road, 0, -.02, -30, 8, .04, 150, { collide: false })
  for (const x of [-4.15, 4.15]) { w.box(m.concrete, x, 0, -8, .3, .12, 84, { collide: false }); w.box(m.concrete, x, 0, -77, .3, .12, 54, { collide: false }) }
  // white lines, worn
  const line = new T.MeshStandardMaterial({ color: 0xb8b4a8, roughness: .7 })
  for (let z = 40; z > -100; z -= 6) w.box(line, 0, .005, z, .12, .01, 2.6, { collide: false })

  // ---------------------------------------------------------------- the hut
  // long side to the road, a lean-to porch along it with the number on the fascia
  const hut = surface({ kind: 1, base: 'timber.grey-oak', bump: 'timber.grey-oak', upper: 0xd2cdc0, scale: 1.1, peel: .52, brick: 0, stain: 1, dirt: 1, storey: 9 })
  const hx0 = -10.5, hx1 = -6, hz0 = -.5, hz1 = 7.5, hh = 2.8, fl = .25
  slab(w, m.concrete, hx0 - .5, hz0 - .5, hx1 + 2.2, hz1 + .5, fl, fl)
  const inner = mats.paint({ lower: 0x5b6b5d, upper: 0xbdb6a0, dado: 1.2, floor: fl, storey: 9 })
  w.wall(hut, 'z', hz0, hz1, hx1, fl, hh, .16, [{ at: 1.6, w: 1, y0: 0, y1: 2.05 }, { at: 4, w: 1.3, y0: .95, y1: 2.15 }, { at: 6.3, w: 1.1, y0: .95, y1: 2.15 }])
  w.wall(hut, 'z', hz0, hz1, hx0, fl, hh, .16, [{ at: 3.5, w: 1.2, y0: 1, y1: 2.1 }])
  w.wall(hut, 'x', hx0, hx1, hz0, fl, hh, .16)
  w.wall(hut, 'x', hx0, hx1, hz1, fl, hh, .16, [{ at: -8.2, w: 1.1, y0: 1, y1: 2.05 }])
  w.box(inner, hx1 - .1, fl, 3.5, .02, hh, 7.7, { collide: false })
  w.box(inner, hx0 + .1, fl, 3.5, .02, hh, 7.7, { collide: false })
  w.box(inner, -8.25, fl, hz0 + .1, 4.3, hh, .02, { collide: false })
  w.box(inner, -8.25, fl, hz1 - .1, 4.3, hh, .02, { collide: false })
  w.box(mats.floor({ base: 'floor.oak', tint: 0x6a5a48, scale: 1.4 }), -8.25, fl, 3.5, 4.3, .01, 7.8, { collide: false })
  const roof = surface({ kind: 6, base: 'wall.concrete', bump: 'wall.concrete', tint: 0x4a4a46, rough: .7, metal: .3, stain: 1, scale: .8 })
  // low gable, ridge along the hut
  for (const sd of [-1, 1]) { const g = new T.BoxGeometry(2.7, .07, 8.9); g.rotateZ(-sd * .28); g.translate(-8.25 + sd * 1.22, fl + hh + .38, 3.5); w.batch(roof, g) }
  for (const z of [hz0, hz1]) { const sh = new T.Shape(); sh.moveTo(-2.3, 0); sh.lineTo(2.3, 0); sh.lineTo(0, .68); sh.closePath(); const g = new T.ShapeGeometry(sh); g.translate(-8.25, fl + hh, z + (z === hz0 ? -.08 : .08)); if (z === hz0) g.rotateY(0); w.batch(hut, g) }
  // porch roof on three posts, sloping to the road
  const pr = new T.BoxGeometry(2.3, .06, 8.6); pr.rotateZ(-.12); pr.translate(-4.95, fl + hh + .02, 3.5); w.batch(roof, pr)
  for (const z of [-.2, 3.5, 7.2]) w.box(m.darkwood, -3.95, fl, z, .13, hh - .1, .13)
  w.box(m.darkwood, -3.92, fl + hh - .2, 3.5, .16, .22, 8.6, { collide: false })
  sign(w, '01', -3.82, fl + hh - .14, 3.5, Math.PI / 2, { w: .82, h: .4 })
  window_(w, m, 'z', 4, hx1, fl + .95, 1.3, 1.2, { glass: true, light: 0xffc27a, lightI: .6, back: -.7 })
  window_(w, m, 'z', 6.3, hx1, fl + .95, 1.1, 1.2, { glass: true })
  window_(w, m, 'z', 3.5, hx0, fl + 1, 1.2, 1.1, { glass: true })
  window_(w, m, 'x', -8.2, hz1, fl + 1, 1.1, 1.05, { glass: true, light: 0xffc27a, lightI: .4, back: -.7 })
  door(w, m, 'z', 1.6, hx1, fl, 1.9, { mat: m.paintMetal })
  // a caged bulb under the porch and the room light inside
  pendant(w, m, -4.7, fl + hh - .3, 2.4, 0xffc07a, 10, { ceiling: fl + hh, dist: 11, coneLen: 2.6, coneR: 1.7, coneI: .07 })
  pendant(w, m, -8.25, fl + hh - .5, 3.5, 0xffb870, 5, { ceiling: fl + hh + .3, dist: 7, cone: false, flicker: .2 })
  table(w, m, -9.7, 5.2, Math.PI / 2); chair(w, m, -9, 5, -Math.PI / 2); chair(w, m, -7.6, 2.2, 0, true)
  debris(w, m, [-10.2, 0, -6.3, 7], 30, { y: fl + .01, papers: 16 })
  bottle(w, -4.6, fl, 1.05); bottle(w, -4.42, fl, 1.18)
  crate(w, m, -3.1, 0, 8.4, 1, .3); crate(w, m, -3.1, .8, 8.4, .85, .1)
  drum(w, m, -11.2, 0, -.8); drum(w, m, -11.4, 0, -.1)
  pallet(w, m, -12, 0, 6.8, .2, 3)

  // ---------------------------------------------------------------- the gate and barriers
  barrier(w, m, -1.6, 14, 0, 3); barrier(w, m, 1.8, 10, 0, 3); barrier(w, m, -1.4, 6.5, 0, 2.4)
  sandbags(w, m, 2.4, -1.5, 0, 5, 3); sandbags(w, m, 4.6, -2.8, Math.PI / 2, 3, 3)
  // boom gate across the road
  w.box(m.paintMetal, -4.5, 0, -.2, .3, 1.1, .3)
  const boom = new T.Group(), stripes = [m.white, new T.MeshStandardMaterial({ color: 0xa8201a, roughness: .6 })]
  for (let i = 0; i < 8; i++) { const b = new T.Mesh(new T.BoxGeometry(.9, .09, .09), stripes[i % 2]); b.position.x = i * .9 + .45; b.castShadow = true; boom.add(b) }
  boom.position.set(-4.4, 1.05, -.2); boom.rotation.z = .55; w.add(boom)
  // ---------------------------------------------------------------- floodlights and lamps
  if (night) {
    flood(w, m, 5.2, -3.6, V(-6, 1, 3.5), 0xf0f4ff, 120, { coneLen: 10 })
    flood(w, m, -2.5, 18, V(0, 0, 4), 0xf0f4ff, 90, { coneLen: 12 })
    for (const z of [26, -6, -34]) streetLamp(w, m, 6.2, z, Math.PI, 0xff9a4a, 70, { dist: 22 })
  } else {
    flood(w, m, 5.2, -3.6, V(-6.5, 1, 3.5), 0xf0f4ff, 0, { cone: false })
    for (const z of [26, -6, -34]) streetLamp(w, m, 6.2, z, Math.PI, 0xff9a4a, 0, { cone: false })
  }
  // ---------------------------------------------------------------- past the gate: the motor yard
  const brick = mats.render({ color: 0xb9b2a4, brick: .7 })
  const sx = 7.5, sz0 = -20, sz1 = -13
  w.wall(brick, 'x', sx, sx + 6, sz1, 0, 3, .25, [{ at: sx + 2, w: 1.8, y0: 0, y1: 2.4 }])
  w.wall(brick, 'x', sx, sx + 6, sz0, 0, 3, .25)
  w.wall(brick, 'z', sz0, sz1, sx, 0, 3, .25, [{ at: -16.5, w: 1.1, y0: 1.1, y1: 2 }])
  w.wall(brick, 'z', sz0, sz1, sx + 6, 0, 3, .25)
  slab(w, roof, sx - .3, sz0 - .3, sx + 6.3, sz1 + .5, 3.15, .15)
  window_(w, m, 'z', -16.5, sx, 1.1, 1.1, .9, { bars: true, out: -.12 })
  truck(w, m, -6.5, -24, .25)
  crate(w, m, -9, -18, 1, .4); crate(w, m, -9.2, -16.9, 1, -.2); crate(w, m, -9.1, -17.5, .9, .1)
  barrier(w, m, 2, -26, Math.PI / 2 + .2, 3); barrier(w, m, -1.5, -31, Math.PI / 2 - .3, 3)
  drum(w, m, 6.8, 0, -24); drum(w, m, 7.3, 0, -24.6); drum(w, m, 6.9, 0, -25.4, m.paintMetal)
  pallet(w, m, 5.2, 0, -28, .7, 2)
  sandbags(w, m, -2.5, -38, 0, 5, 3)
  // the compound wall ahead, gate shut
  const wallM = mats.render({ color: 0xa8a49a, brick: .2 })
  w.wall(wallM, 'x', -40, 40, -50, 0, 3.4, .4, [{ at: 0, w: 6, y0: 0, y1: 3.4 }])
  // the gate stands open, both leaves swung into the courtyard
  for (const sd of [-1, 1]) { const a = sd < 0 ? .42 : .28, ux = sd * Math.sin(a), uz = -Math.cos(a); w.box(m.rust, sd * 3 + ux * 1.5, 0, -50.2 + uz * 1.5, 3, 3, .1, { rot: Math.PI / 2 + (sd < 0 ? a : -a) }) }
  courtyard(w, m, night)
  streetLamp(w, m, -4.5, -48, 0, 0xff9a4a, night ? 60 : 0, { dist: 18, cone: night })
  // ---------------------------------------------------------------- fences, trees, grass
  fence(w, m, -14, 38, -14, -50); fence(w, m, 14, 38, 14, -50); fence(w, m, -14, 38, 14, 38)
  const tl = []
  for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1; tl.push({ x: side * (16 + rnd() * 18), z: 40 - rnd() * 88, s: .8 + rnd() * .5 }) }
  for (let i = 0; i < 14; i++) { const side = i % 2 ? 1 : -1; tl.push({ x: side * (36 + rnd() * 14), z: -52 - rnd() * 56, s: .8 + rnd() * .5 }) }
  tl.push({ x: -13, z: 12, s: 1 }, { x: 12.5, z: 20, s: 1.1 }, { x: -12.8, z: -8, s: .9 }, { x: 12.6, z: -40, s: 1 }, { x: -12, z: -30, s: 1.1 })
  trees(w, tl, { h: 10 })
  grass(w, [-13.5, -49, 13.5, 37], 2600, { avoid: (x, z) => Math.abs(x) < 4.6 || (x > -11.5 && x < -3.2 && z > -1.5 && z < 8.5) || (x > 7 && x < 14 && z > -21 && z < -12), size: 1.05 })
  grass(w, [-60, -60, 60, 60], 1800, { avoid: (x, z) => (Math.abs(x) < 14.5 && z < 39) || (Math.abs(x) < 32.5 && z < -49.6), size: 1.2 })
  grass(w, [-66, -112, 66, -60], 900, { avoid: (x, z) => Math.abs(x) < 32.5 && z > -104.5, size: 1.2 })
  debris(w, m, [-4, -45, 4, 36], 140, {})

  const env = { ...(night ? LOOK.night : LOOK.day) }
  if (!night) env.wet = .3
  return {
    title: 'Checkpoint 01', night, env, amb: night ? 'amb-night' : 'amb-day',
    sky: sky(night),
    spawn: { p: V(.8, 0, 33), yaw: 0 },
    zone: p => p.x > hx0 && p.x < hx1 && p.z > hz0 && p.z < hz1,
    enemies: [
      { p: V(-4.6, .25, 3.1), yaw: Math.PI * .6, group: 1, idle: 'talk' },
      { p: V(-4.4, .25, 5.2), yaw: Math.PI * .4, group: 1, idle: 'radio' },
      { p: V(-8.3, .25, 2.8), yaw: Math.PI / 2, group: 1 },
      { p: V(3, 0, -2.6), yaw: 0, group: 1, crouch: true },
      { p: V(-1, 0, 8), yaw: Math.PI, group: 1, patrol: [V(-1, 0, 8), V(2.5, 0, 16), V(-2.5, 0, 20)] },
      { p: V(-8, 0, -19), yaw: Math.PI * .1, group: 2, crouch: true },
      { p: V(10, 0, -12), yaw: 0, group: 2, idle: 'rest' },
      { p: V(-5, 0, -27), yaw: 0, group: 2 },
      { p: V(5.5, 0, -30), yaw: Math.PI * .1, group: 2, rush: true },
      { p: V(-2.5, 0, -39.2), yaw: 0, group: 2, crouch: true },
      // the courtyard
      { p: V(-11, 0, -68.6), yaw: .2, group: 3, crouch: true },
      { p: V(12.4, 0, -69.8), yaw: -.2, group: 3 },
      { p: V(6, 0, -87.6), yaw: 0, group: 3, crouch: true },
      { p: V(-23, 0, -76), yaw: Math.PI / 2, group: 3, idle: 'rest' },
      { p: V(18, 0, -84), yaw: 0, group: 3, patrol: [V(18, 0, -84), V(17, 0, -64), V(9, 0, -78)] },
      { p: V(-8.5, 0, -90.6), yaw: .3, group: 3 },
      { p: V(2.4, 0, -99.5), yaw: 0, group: 3, idle: 'radio' },
      { p: V(14, 0, -96), yaw: -.3, group: 3, rush: true },
    ],
    objectives: [
      { text: 'Clear Checkpoint 01', clear: [1] },
      { text: 'Clear the motor yard past the gate', clear: [2] },
      { text: 'Go through the compound gate', reach: [-4, -57, 4, -50.5] },
      { text: 'Clear the courtyard', clear: [3] },
      { text: 'Get to the headquarters door', reach: [-2.2, -104, 2.2, -100.6] },
    ],
  }
}
export const meta = { title: 'Checkpoint 01', blurb: 'Guard post, motor yard and the compound courtyard', times: ['night', 'day'] }

// A shipping container: ribbed walls, doors at one end. Long side along x before rot.
function container(w, m, mat, x, y, z, rot = 0) {
  const L = 6.06, W = 2.44, H = 2.59, c = Math.cos(rot), sn = Math.sin(rot)
  const at = (a, b) => [x + a * c + b * sn, z - a * sn + b * c]
  w.box(mat, x, y, z, L, H, W, { rot })
  for (let i = -14; i <= 14; i++) for (const sd of [-1, 1]) { const [px, pz] = at(i * .2, sd * (W / 2 + .02)); w.box(mat, px, y + .12, pz, .07, H - .24, .04, { rot, collide: false }) }
  for (const sd of [-1, 1]) { const [px, pz] = at(sd * L / 2, 0); w.box(m.metal, px, y, pz, .06, H, W + .04, { rot, collide: false }) }
  for (const k of [-.35, .35]) { const [px, pz] = at(L / 2 + .04, k); w.box(m.metal, px, y + .2, pz, .03, H - .4, .03, { rot, collide: false }) }
}
// Past the compound gate: a big concrete parade yard. Garages on the left, a barracks on the right, a watchtower
// in the corner, containers and sandbag nests for cover, and the three-storey headquarters across the far end.
function courtyard(w, m, night) {
  const Z0 = -50, Z1 = -104, X = 32
  const yard = mats.asphalt({ tint: 0x77746c, dirt: .9 })
  for (const sd of [-1, 1]) w.box(yard, sd * (4.3 + (X - 4.3) / 2), -.02, (Z0 + Z1) / 2, X - 4.3, .03, Z0 - Z1, { collide: false })
  // expansion joints in the slab
  const joint = new T.MeshStandardMaterial({ color: 0x2a2926, roughness: 1 })
  for (let z = Z0 - 6; z > Z1; z -= 6) for (const sd of [-1, 1]) w.box(joint, sd * 18.2, .011, z, 27.6, .002, .05, { collide: false })
  const wallM = mats.render({ color: 0xa8a49a, brick: .25 })
  for (const sd of [-1, 1]) { w.wall(wallM, 'z', Z1, Z0, sd * X, 0, 3.4, .4); w.box(m.concrete, sd * X, 3.4, (Z0 + Z1) / 2, .55, .14, Z0 - Z1, { collide: false }) }
  // ---- headquarters across the far end
  const hq = mats.render({ color: 0xb4ae9e, peel: .55, brick: .35, floor: 0 })
  const SH = 3.4, holes = [[0, 0, 2.8, 3]]
  for (let f = 0; f < 3; f++) for (const x of [-22, -17.5, -13, -8.5, -4.5, 4.5, 8.5, 13, 17.5, 22]) holes.push([x, f * SH + .9, f * SH + 2.5, 1.5])
  for (let f = 1; f < 3; f++) holes.push([0, f * SH + .9, f * SH + 2.5, 1.5])
  // build the facade storey by storey so window holes can share a run
  for (let f = 0; f < 3; f++) {
    const hs = holes.filter(h => h[1] >= f * SH && h[1] < (f + 1) * SH).map(h => ({ at: h[0], w: h[3], y0: h[1] - f * SH, y1: h[2] - f * SH }))
    w.wall(hq, 'x', -26, 26, Z1, f * SH, SH, .45, hs)
  }
  for (const sd of [-1, 1]) w.wall(hq, 'x', sd * 26, sd * X, Z1, 0, 3.4, .45)
  w.box(m.concrete, 0, 3 * SH, Z1 + .1, 52.6, .5, .8, { collide: false })
  for (let f = 1; f < 3; f++) w.box(m.concrete, 0, f * SH - .08, Z1 + .25, 52.4, .12, .2, { collide: false })
  w.box(m.black, 0, 0, Z1 - .8, 52, 3 * SH, .1, { collide: false })
  for (const sd of [-1, 1]) w.box(m.black, sd * 25.9, 0, Z1 - 3, .1, 3 * SH, 6, { collide: false })
  w.box(m.black, 0, 3 * SH - .02, Z1 - 3, 52, .1, 6, { collide: false })
  rnd.seed(7)
  for (const h of holes.slice(1)) {
    const lit = rnd() < .14 ? 0xffb868 : null
    window_(w, m, 'x', h[0], Z1 + .05, h[1], h[3], h[2] - h[1], { glass: rnd() < .35, light: lit, lightI: .5, back: -.7, frame: m.paintMetal })
  }
  // porch: a concrete canopy on two posts, three steps, the double door and a caged lamp
  slab(w, m.concrete, -3.4, Z1, 3.4, Z1 + 3.6, 3.25, .22)
  for (const sd of [-1, 1]) w.box(m.concrete, sd * 3.1, 0, Z1 + 3.3, .3, 3.05, .3)
  for (let i = 0; i < 3; i++) w.box(m.concrete, 0, 0, Z1 + 2.2 - i * .6 + .9, 6.2 - i * .4, .12 * (i + 1), 1.8 - i * .6, {})
  sign(w, '02', 0, 3.02, Z1 + .3, 0, { w: 1.1, h: .5 })
  door(w, m, 'x', -.75, Z1 + .1, .36, .2, { mat: m.paintMetal, w: 1.5, h: 2.4 })
  door(w, m, 'x', .75, Z1 + .1, .36, -.15, { mat: m.paintMetal, w: 1.5, h: 2.4, leaf: false })
  pendant(w, m, 0, 2.85, Z1 + 1.8, 0xffc07a, night ? 9 : 0, { ceiling: 3.03, dist: 12, coneLen: 2.6, coneR: 1.8, coneI: .06 })
  // wall lights along the facade
  for (const x of [-15.5, 15.5]) {
    w.box(m.metal, x, 3.05, Z1 + .3, .35, .18, .3, { collide: false })
    if (night) { glow(w, V(x, 3.0, Z1 + .5), 0xffb068, .8); w.lamp(V(x, 2.9, Z1 + .7), 0xffb068, 30, 16, { spot: true, target: V(x, 0, Z1 + 8) }) }
  }
  // ---- garages along the left wall: three open bays, a lorry in one
  const gar = mats.render({ color: 0xa29d90, peel: .5, brick: .5 })
  const gx = -20, gz0 = -88, gz1 = -63
  w.wall(gar, 'z', gz0, gz1, gx, 0, 4, .35, [{ at: -68.5, w: 5, y0: 0, y1: 3.4 }, { at: -75.5, w: 5, y0: 0, y1: 3.4 }, { at: -82.5, w: 5, y0: 0, y1: 3.4 }])
  for (const z of [gz0, gz1]) w.wall(gar, 'x', -X, gx, z, 0, 4, .35)
  for (const z of [-72, -79]) w.wall(gar, 'x', -X + .2, gx - 2.5, z, 0, 4, .25)
  slab(w, mats.ceiling({ tint: 0x8a857a }), -X, gz0, gx + .4, gz1, 4.3, .3)
  w.box(m.concrete, gx + .1, 4.0, (gz0 + gz1) / 2, .5, .35, gz1 - gz0 + .4, { collide: false })
  // roller shutters part-way down
  w.box(m.paintMetal, gx + .05, 2.3, -68.5, .08, 1.1, 5, { collide: false }); w.box(m.rust, gx + .05, 1.7, -82.5, .08, 1.7, 5, { collide: false })
  w.box(mats.floor({ tint: 0x5e5a52 }), (gx - X) / 2, 0, (gz0 + gz1) / 2, X + gx, .02, gz1 - gz0, { collide: false })
  truck(w, m, -25.5, -75.5, Math.PI / 2)
  for (const [x, z] of [[-30.4, -66], [-30.6, -66.8], [-29.8, -85.5]]) drum(w, m, x, 0, z)
  crate(w, m, -30, 0, -81, 1, .2); crate(w, m, -29.6, .8, -80.8, .9, .5); pallet(w, m, -27, 0, -86.2, 0, 3)
  pendant(w, m, -26, 3.7, -82.5, 0xffd2a0, night ? 4 : 2, { ceiling: 4, dist: 9, cone: false, flicker: .35 })
  // ---- the barracks on the right: two storeys, windows, door shut
  const bar = mats.render({ color: 0xbab3a2, peel: .5, brick: .4 })
  const bx = 21, bz0 = -82, bz1 = -60
  const bw = []
  for (const z of [-63, -67, -71, -75, -79]) for (let f = 0; f < 2; f++) bw.push({ z, y0: f * 3.3 + 1, y1: f * 3.3 + 2.4 })
  for (let f = 0; f < 2; f++) w.wall(bar, 'z', bz0, bz1, bx, f * 3.3, 3.3, .4, bw.filter(b => b.y0 > f * 3.3 && b.y0 < (f + 1) * 3.3).map(b => ({ at: b.z, w: 1.3, y0: b.y0 - f * 3.3, y1: b.y1 - f * 3.3 })))
  for (const z of [bz0, bz1]) w.wall(bar, 'x', bx, X, z, 0, 6.6, .4)
  w.box(m.black, bx + .6, 0, (bz0 + bz1) / 2, .1, 6.6, bz1 - bz0, { collide: false })
  w.box(m.concrete, bx + 5.5, 6.6, (bz0 + bz1) / 2, 11.6, .35, bz1 - bz0 + .6, { collide: false })
  for (const b of bw) window_(w, m, 'z', b.z, bx - .02, b.y0, 1.3, b.y1 - b.y0, { glass: rnd() < .4, bars: b.y0 < 2, out: -.14, frame: m.paintMetal })
  door(w, m, 'z', -72.9, bx - .05, 0, 0, { mat: m.paintMetal })
  w.box(m.concrete, bx - .7, 0, -72.9, 1.2, .2, 2.2)
  // ---- the watchtower in the near left corner
  const tx = -27.5, tz = -55.5, th = 5
  for (const [dx, dz] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) w.box(m.darkwood, tx + dx, 0, tz + dz, .22, th + 2.4, .22)
  w.box(m.plank, tx, th, tz, 3.2, .12, 3.2, { collide: false })
  for (const [dx, dz, sx, sz] of [[0, -1.55, 3.2, .06], [0, 1.55, 3.2, .06], [-1.55, 0, .06, 3.2], [1.55, 0, .06, 3.2]]) w.box(m.plank, tx + dx, th + .12, tz + dz, sx, 1, sz, { collide: false })
  const tr = new T.BoxGeometry(3.8, .1, 3.8); tr.rotateZ(.08); tr.translate(tx, th + 2.45, tz); w.batch(mats.timber({ tint: 0x6a6660 }), tr)
  for (let i = 0; i < 7; i++) { const g = new T.BoxGeometry(.06, .06, 1.1); g.rotateX(.9); g.translate(tx + 1.32, .4 + i * .7, tz + 1.36); w.batch(m.darkwood, g) }
  sandbags(w, m, tx, tz + 1.2, 0, 4, 1)
  const head = V(tx + 1.2, th + 1.5, tz - 1.1), aim = V(-2, 0, -76)
  const fb = new T.Mesh(new T.BoxGeometry(.5, .35, .14), m.black); fb.position.copy(head); fb.lookAt(aim); w.add(fb)
  if (night) {
    const dir = aim.clone().sub(head).normalize()
    const face = new T.Mesh(new T.PlaneGeometry(.44, .29), emissive(0xf0f4ff, 22)); face.position.copy(head).addScaledVector(dir, .075); face.lookAt(head.clone().addScaledVector(dir, 2)); w.add(face)
    glow(w, head.clone().addScaledVector(dir, .1), 0xf0f4ff, 1.2); cone(w, head, 16, 3.2, 0xf0f4ff, .012, dir)
    w.lamp(head.clone().addScaledVector(dir, .2), 0xf0f4ff, 160, 45, { spot: true, target: aim, shadow: true })
  }
  // ---- cover across the yard
  const cA = prop(0x4d5e4a, { base: 'wall.concrete', rough: .6, metal: .5, stain: 1 }), cB = prop(0x7a3a2a, { base: 'wall.concrete', rough: .6, metal: .5, stain: 1 }), cC = prop(0x2f4a5a, { base: 'wall.concrete', rough: .6, metal: .5, stain: 1 })
  container(w, m, cA, -11.5, 0, -66.5, .12)
  container(w, m, cB, 13, 0, -68, -.05); container(w, m, cC, 13.2, 2.59, -68.1, .04)
  container(w, m, cC, -9.5, 0, -93, Math.PI / 2 - .08)
  container(w, m, cA, 25.5, 0, -95, .3)
  // a sandbag nest with a mounted gun
  for (let i = 0; i < 7; i++) { const a = Math.PI * (.95 + i * .16); sandbags(w, m, 6 + Math.cos(a) * 1.9, -86.5 - Math.sin(a) * 1.9 + 1.4, -a + Math.PI / 2, 2, 3) }
  w.box(m.metal, 6, 0, -87.8, .08, .95, .08, { collide: false }); w.box(m.black, 6, .95, -87.4, .12, .14, 1.1, { collide: false })
  barrier(w, m, -6.5, -58, .1, 3); barrier(w, m, 7.2, -61, -.3, 3); barrier(w, m, -16, -80, Math.PI / 2, 3); barrier(w, m, 9, -80, Math.PI / 2 + .2, 3); barrier(w, m, -5.8, -97, .05, 3)
  for (const [x, z, s, r] of [[-15.5, -86, 1, .2], [-15.6, -86.95, .9, -.3], [-15.4, -86.4, .85, .1], [17.5, -77.5, 1, .1], [18.2, -78.4, 1, .6]]) crate(w, m, x, z === -86.4 || z === -78.4 ? .8 : 0, z, s, r)
  for (const [x, z] of [[10.2, -94], [10.8, -94.6], [10.1, -95.3], [-17.8, -60.2], [-18.4, -60.8]]) drum(w, m, x, 0, z)
  pallet(w, m, 16, 0, -88, .4, 4); pallet(w, m, -14.2, 0, -73, 1.1, 2)
  truck(w, m, 14.5, -98, .35)
  // a burnt-out car by the barracks
  const burnt = prop(0x2a2522, { base: 'wall.concrete', rough: .9, metal: .5, stain: 1 })
  w.box(burnt, 15.5, .3, -58, 1.8, .6, 4.2, { rot: .4 }); w.box(burnt, 15.6, .9, -58.2, 1.6, .55, 2.1, { rot: .4, collide: false })
  for (const [dx, dz] of [[-.8, 1.3], [.8, 1.3], [-.8, -1.3], [.8, -1.3]]) { const g = new T.CylinderGeometry(.33, .33, .22, 12); g.rotateZ(Math.PI / 2); g.rotateY(.4); g.translate(15.5 + dx * Math.cos(.4) + dz * Math.sin(.4), .2, -58 - dx * Math.sin(.4) + dz * Math.cos(.4)); w.batch(m.rubber, g) }
  // flagpole with a torn flag, a toppled statue on its plinth
  w.box(m.metal, -6.2, 0, -100.5, .1, 9, .1)
  const flag = new T.Mesh(new T.PlaneGeometry(1.6, .9, 8, 4), new T.MeshStandardMaterial({ color: 0x6a1f1a, roughness: 1, side: T.DoubleSide }))
  { const pa = flag.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin(pa.getX(i) * 3) * .12 * (pa.getX(i) + .8)) }
  flag.position.set(-5.4, 8.4, -100.5); w.add(flag)
  w.box(m.concrete, -16, 0, -97.5, 3, 1.6, 3)
  w.box(m.metal, -13.6, 0, -95.6, .9, .7, 2.6, { rot: .7 }); w.box(m.metal, -12.4, 0, -94.3, .7, .7, .7, { rot: .3 })
  // lamps, debris, weeds
  if (night) { flood(w, m, -21, -101, V(-4, 0, -74), 0xf0f4ff, 110, { coneLen: 12 }); flood(w, m, 19.5, -100.5, V(6, 0, -70), 0xf0f4ff, 100, { coneLen: 12 }) }
  else for (const [x, z, t] of [[-21, -101, V(-4, 0, -74)], [19.5, -100.5, V(6, 0, -70)]]) flood(w, m, x, z, t, 0xf0f4ff, 0, { cone: false })
  if (night) for (const z of [-64, -88]) streetLamp(w, m, -6.2, z, 0, 0xff9a4a, 60, { dist: 20 })
  else for (const z of [-64, -88]) streetLamp(w, m, -6.2, z, 0, 0xff9a4a, 0, { cone: false })
  debris(w, m, [-X + 1, Z1 + 1, X - 1, Z0 - 1], 260, { papers: 40 })
  grass(w, [-X + .5, Z1 + .6, X - .5, Z0 - .5], 900, { avoid: (x, z) => Math.abs(x) < X - 2.2 && z < Z0 - 2 && z > Z1 + 2, size: .8 })
}
