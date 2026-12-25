// CHECKPOINT 01: the guard post on the compound road at night. A weatherboard hut with its number over the porch,
// a bare bulb at the door, floodlights on tripods, a chicane of jersey barriers on wet tarmac, sodium lamps
// marching up the road, birches and long dry grass. Clear the post, then the yard past the gate, and push on
// to the compound wall.
import * as T from 'three'
import { V, kitMats, crate, pallet, barrier, drum, sandbags, pendant, window_, door, trees, grass, debris, fence, streetLamp, flood, truck, sign, bottle, table, chair, glow, cone, rnd } from '../kit.js'
import { surface } from '../mats.js'
import { LOOK, sky, slab, ground, mats } from './common.js'

export function build(w, opts) {
  rnd.seed(101)
  const m = kitMats()
  const night = opts.time !== 'day'
  ground(w, mats.dirt(), 320)
  // the road and its verges
  const road = mats.asphalt()
  w.box(road, 0, -.02, -8, 8, .04, 110, { collide: false })
  for (const x of [-4.15, 4.15]) w.box(m.concrete, x, 0, -8, .3, .12, 110, { collide: false })
  // white lines, worn
  const line = new T.MeshStandardMaterial({ color: 0xb8b4a8, roughness: .7 })
  for (let z = 40; z > -60; z -= 6) w.box(line, 0, .005, z, .12, .01, 2.6, { collide: false })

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
  w.box(m.rust, -1.5, 0, -50.2, 3, 3, .1); w.box(m.rust, 1.5, 0, -50.4, 3, 3, .1)
  streetLamp(w, m, -4.5, -48, 0, 0xff9a4a, night ? 60 : 0, { dist: 18, cone: night })
  // ---------------------------------------------------------------- fences, trees, grass
  fence(w, m, -14, 38, -14, -50); fence(w, m, 14, 38, 14, -50); fence(w, m, -14, 38, 14, 38)
  const tl = []
  for (let i = 0; i < 26; i++) { const side = i % 2 ? 1 : -1; tl.push({ x: side * (16 + rnd() * 18), z: 40 - rnd() * 100, s: .8 + rnd() * .5 }) }
  tl.push({ x: -13, z: 12, s: 1 }, { x: 12.5, z: 20, s: 1.1 }, { x: -12.8, z: -8, s: .9 }, { x: 12.6, z: -40, s: 1 }, { x: -12, z: -30, s: 1.1 })
  trees(w, tl, { h: 10 })
  grass(w, [-13.5, -49, 13.5, 37], 2600, { avoid: (x, z) => Math.abs(x) < 4.6 || (x > -11.5 && x < -3.2 && z > -1.5 && z < 8.5) || (x > 7 && x < 14 && z > -21 && z < -12), size: 1.05 })
  grass(w, [-60, -60, 60, 60], 1800, { avoid: (x, z) => Math.abs(x) < 14.5 && z < 39, size: 1.2 })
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
    ],
    objectives: [
      { text: 'Clear Checkpoint 01', clear: [1] },
      { text: 'Clear the motor yard past the gate', clear: [2] },
      { text: 'Move up to the compound gate', reach: [-3, -48, 3, -43] },
    ],
  }
}
export const meta = { title: 'Checkpoint 01', blurb: 'Guard post on the compound road', times: ['night', 'day'] }
