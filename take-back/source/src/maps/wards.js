// THE WARDS: inside the old sanatorium by day. A long ground-floor corridor in peeling green and cream, daylight
// falling through the east windows in hard bright slabs, pendant bulbs (a few still burning), radiators, wards
// off to the west full of iron beds and rubbish. At its end a teal stairwell climbs straight ahead past a barred
// window and a red arrow sprayed on the wall, up to the first floor, where the corridor runs east past wrecked
// wards (one open to the sky where the roof fell in) and through into the long day room, to the east stairs.
import * as T from 'three'
import { V, kitMats, crate, pallet, drum, radiator, pendant, window_, door, debris, bed, locker, table, chair, graffiti, extinguisher, bottle, rnd, rr } from '../kit.js'
import { LOOK, sky, slab, stairs, rail, outsideCard, mats } from './common.js'

export function build(w, opts) {
  rnd.seed(303)
  const night = opts?.time === 'night'   // Chapter 2: the same wards at night, moonlight through the windows
  const m = kitMats()
  const SH = 3.4
  const paint = mats.paint({ lower: 0x56766a, upper: 0xa6aa98, dado: 1.3, storey: SH, peel: .56, brick: .3, stain: .85 })
  const paint2 = mats.paint({ lower: 0x56766a, upper: 0xa6aa98, dado: 1.3, storey: SH, floor: SH, peel: .54, brick: .36, stain: .9 })
  const teal = mats.paint({ lower: 0x2f6e6a, upper: 0x8fb4ad, dado: 1.5, storey: 99, peel: .56, brick: .34, stain: .9 })
  const outer = mats.paint({ lower: 0x4f6b5a, upper: 0xc9c1a3, dado: 1.3, storey: SH, peel: .5, brick: .45, stain: 1 })
  const floor = mats.floor({ base: 'floor.terrazzo', tint: 0x9c968a, scale: 1.6 })
  const floorW = mats.floor({ tint: 0x8a8478 })
  const ceil = mats.ceiling()

  // ---------------------------------------------------------------- ground floor corridor (x -1.3..1.3, z 6..-31)
  const CX0 = -1.3, CX1 = 1.3, CZ0 = 6, CZ1 = -31, RX = -6.6
  slab(w, floor, RX, CZ0, CX1, CZ1, 0, .3)
  w.solid(-60, -1, -80, 60, -.3, 40)
  slab(w, ceil, RX - .3, CZ0, CX1 + .3, CZ1, SH + .3, .3)
  // east wall: windows every 3 m with the overexposed yard beyond
  const eastHoles = []
  for (let z = 2.5; z > CZ1 + 1; z -= 3) eastHoles.push({ at: z, w: 1.5, y0: .95, y1: 2.65 })
  w.wall(outer, 'z', CZ1, CZ0, CX1, 0, SH, .3, eastHoles)
  for (const h of eastHoles) {
    window_(w, m, 'z', h.at, CX1 + .1, .95, 1.5, 1.7, { glass: rnd() < .4, frame: m.white })
    radiator(w, m, CX1 - .12, .18, h.at, 'z', 12)
  }
  outsideCard(w, CX1 + 6, 2, -12.5, -Math.PI / 2, 46, 12, { k: 2.6, night })
  // west wall with a door into each ward
  const wards = [[CZ0 - 1, -4], [-4, -10], [-10, -16], [-16, -22], [-22, CZ1]]
  const doors = wards.map(([a, b]) => ({ at: (a + b) / 2 + rr(-1, 1), w: 1.1, y0: 0, y1: 2.15 }))
  w.wall(paint, 'z', CZ1, CZ0, CX0, 0, SH, .2, doors)
  for (const d of doors) door(w, m, 'z', d.at, CX0, 0, rnd() < .5 ? 1.6 : -.4, { mat: m.paintMetal })
  // corridor ends: the way in behind, the stairwell ahead
  w.wall(paint, 'x', RX, CX1, CZ0, 0, SH, .3, [{ at: 0, w: 1.4, y0: 0, y1: 2.3 }])
  if (opts?.chapter !== 2) w.box(m.darkwood, 0, 0, CZ0 + .25, 1.4, 2.3, .06)   // Chapter 2 opens it onto Theatre Two
  // wards: each has iron beds, a west window and junk
  for (let i = 0; i < wards.length; i++) {
    const [za, zb] = wards[i]
    if (i > 0) w.wall(paint, 'x', RX, CX0, za, 0, SH, .2)
    const wz = (za + zb) / 2
    w.wall(paint, 'z', zb, za, RX, 0, SH, .25, [{ at: wz, w: 1.6, y0: .9, y1: 2.6 }])
    window_(w, m, 'z', wz, RX - .05, .9, 1.6, 1.7, { glass: rnd() < .5, frame: m.white })
    radiator(w, m, RX + .14, .18, wz, 'z', 12)
    const n = i === 2 ? 1 : 2
    for (let k = 0; k < n; k++) bed(w, m, -4.9 + rr(-.3, .3), za - 1.4 - k * 2.6 * (za - zb) / 6, Math.PI / 2 + rr(-.25, .25))
    if (i === 1) { locker(w, m, -2.2, zb + .4, 0, 3, 1); chair(w, m, -3.6, za - 2.6, 1, true) }
    if (i === 2) { table(w, m, -3.8, wz - .5, .3); chair(w, m, -3, wz + .6, 2.4); pallet(w, m, -5.2, 0, zb + 1.6, .4, 2) }
    if (i === 3) { crate(w, m, -5.6, 0, zb + 1, .9, .2); crate(w, m, -5.5, .9, zb + 1, .7, .7); drum(w, m, -2.4, 0, za - .8) }
    debris(w, m, [RX + .2, zb + .2, CX0 - .2, za - .2], 90, { papers: 18 })
    if (i % 2 === 0) pendant(w, m, -3.9, SH - .9, wz, 0, 0, { ceiling: SH, dead: true })
  }
  w.wall(paint, 'z', CZ0 - 1.2, CZ0 + .2, RX, 0, SH, .25)   // closes the gap between the first ward and the corridor end
  outsideCard(w, RX - 5, 2, -12.5, Math.PI / 2, 46, 12, { k: 2.2, night })
  // corridor lights: pendants on long cords, some dead, some flickering
  for (let z = 3; z > CZ1; z -= 5.5) {
    const k = Math.round(-z / 5.5)
    if (k === 2 || k === 5) pendant(w, m, 0, SH - 1, z, 0, 0, { ceiling: SH, dead: true })
    else pendant(w, m, 0, SH - 1, z, 0xffdcb4, 6, { ceiling: SH, dist: 9, flicker: k === 3 ? .5 : 0, coneI: .035 })
  }
  debris(w, m, [CX0 + .2, CZ1 + 1, CX1 - .3, CZ0 - 1], 320, { papers: 70 })
  crate(w, m, .6, 0, -7.5, .8, .3); chair(w, m, -.7, -13.2, 2, true); drum(w, m, .75, 0, -19.5); pallet(w, m, -.6, 0, -24, 1.3, 1)
  extinguisher(w, .95, .9, -27.6)
  bottle(w, .8, 0, -8.6); bottle(w, -.9, 0, -17.1)

  // ---------------------------------------------------------------- the teal stairwell (z -31..-39), up to y SH
  const SX0 = -1.6, SX1 = 2.3, SZ0 = CZ1, SZ1 = -39
  slab(w, floor, SX0, SZ0, SX1, SZ1, 0, .3)
  w.wall(teal, 'z', SZ1, SZ0, SX1, 0, 2 * SH, .3, [{ at: -35.2, w: 1.3, y0: 2.4, y1: 4.1 }])
  window_(w, m, 'z', -35.2, SX1 + .1, 2.4, 1.3, 1.7, { bars: true, out: -.2, frame: m.paintMetal })
  w.solid(SX1 - .2, 2.4, -35.9, SX1 + .2, 4.2, -34.5)   // the barred window is level with the stairs: you can't climb out of it
  w.wall(teal, 'z', SZ1, SZ0, SX0, 0, 2 * SH, .3)
  w.wall(teal, 'x', CX1, SX1, SZ0, 0, SH, .3); w.wall(teal, 'x', SX0, CX0, SZ0, 0, SH, .3)
  w.wall(teal, 'x', SX0, SX1, SZ0, SH, SH, .3)
  stairs(w, m.concrete, .1, SZ0 - .4, SX1 - .15, SZ1 + .1, 0, SH, 'z')
  rail(w, m, V(.1, .1, SZ0 - .4), V(.1, SH, SZ1 + .1))
  w.solid(.1, SH - .3, SZ1 - .05, SX1 - .15, SH, SZ1 + .15)   // no gap between the top step and the landing
  w.solid(-.02, 0, SZ0 - .4, .12, SH + 1, SZ1 + .3)
  // close the stairwell at ground level: under the landing, and past the last ward, there is nothing but the yard
  w.wall(teal, 'x', SX0, SX1, SZ1 - .15, 0, SH - .3, .3)
  w.wall(paint, 'x', RX, SX0, CZ1, 0, SH, .25)
  // under the flight: a dead end with junk
  crate(w, m, -.9, 0, -37.6, .8, .2); drum(w, m, -1.05, 0, -36.2)
  outsideCard(w, SX1 + 1.4, 3.3, -35.2, -Math.PI / 2, 6, 6, { k: 2.8, night })
  // the red arrow: up and forward
  graffiti(w, (g, W, H) => {
    g.strokeStyle = 'rgba(176,22,18,.92)'; g.lineWidth = 16; g.lineCap = 'round'; g.lineJoin = 'round'
    g.beginPath(); g.moveTo(28, 210); g.lineTo(190, 70); g.stroke()
    g.beginPath(); g.moveTo(120, 64); g.lineTo(196, 62); g.lineTo(190, 140); g.stroke()
    g.fillStyle = 'rgba(176,22,18,.5)'; for (let i = 0; i < 14; i++) g.fillRect(40 + i * 11, 214 - i * 10 + rr(0, 30), 3, rr(10, 40))
  }, SX0 + .17, 2.4, -34.8, Math.PI / 2, 1.6, 1.6)
  graffiti(w, (g, W, H) => { g.fillStyle = 'rgba(30,30,28,.85)'; g.font = 'bold 120px Arial'; g.fillText('2', 80, 170) }, SX0 + .17, SH + 1.6, -36.5, Math.PI / 2, .8, .8)
  pendant(w, m, -.7, 2 * SH - 1.1, -35, 0xffdcb4, 5, { ceiling: 2 * SH, dist: 9, coneI: .03 })

  // ---------------------------------------------------------------- first floor corridor runs east (z -39..-42.4)
  const FY = SH, FZ0 = SZ1, FZ1 = -42.4, FX1 = 28, NZ = -48.6
  slab(w, floorW, SX0, FZ0, FX1, NZ, FY, .3)
  rail(w, m, V(SX0, FY, SZ1 + .05), V(.1, FY, SZ1 + .05))
  w.solid(SX0, FY, SZ1 - .05, .1, FY + 1, SZ1 + .1)
  // south wall: windows over the yard
  const sHoles = []
  for (let x = 4; x < FX1 - 1; x += 3.2) sHoles.push({ at: x, w: 1.5, y0: .95, y1: 2.65 })
  w.wall(outer, 'x', SX1, FX1, FZ0, FY, SH, .3, sHoles)
  for (const h of sHoles) { window_(w, m, 'x', h.at, FZ0 - .1, FY + .95, 1.5, 1.7, { glass: rnd() < .3, frame: m.white }); radiator(w, m, h.at, FY + .18, FZ0 - .14, 'x', 12) }
  outsideCard(w, 14, FY + 1, FZ0 + 7, Math.PI, 50, 14, { k: 2.6, night })
  // north side: wards A, B (roof down), C
  const rooms = [[SX0, 6.5], [6.5, 14.5], [14.5, 21.5], [21.5, FX1]]
  const rd = rooms.map(([a, b], i) => i === 3 ? null : { at: (a + b) / 2 + rr(-1, 1), w: 1.1, y0: 0, y1: 2.15 }).filter(Boolean)
  w.wall(paint2, 'x', SX0, FX1, FZ1, FY, SH, .2, rd)
  for (const d of rd) door(w, m, 'x', d.at, FZ1, FY, rnd() < .5 ? 1.4 : -.5, { mat: m.paintMetal })
  w.wall(paint2, 'x', SX0, FX1, NZ, FY, SH, .25, rooms.slice(0, 3).map(([a, b]) => ({ at: (a + b) / 2, w: 1.6, y0: .9, y1: 2.6 })))
  for (const [a, b] of rooms.slice(0, 3)) window_(w, m, 'x', (a + b) / 2, NZ + .05, FY + .9, 1.6, 1.7, { glass: rnd() < .4, frame: m.white })
  outsideCard(w, 12, FY + 1, NZ - 6, 0, 50, 14, { k: 2.2, night })
  for (let i = 1; i < 3; i++) w.wall(paint2, 'z', NZ, FZ1, rooms[i][0], FY, SH, .2)
  w.wall(paint2, 'z', NZ, FZ1, rooms[3][0], FY, SH, .2)
  w.wall(paint2, 'z', NZ, FZ0, SX0, FY, SH, .25)
  // ceiling with the hole over ward B
  const CY = FY + SH + .3
  slab(w, ceil, SX0, FZ0, FX1, -43.6, CY, .3); slab(w, ceil, SX0, -47.4, FX1, NZ, CY, .3)
  slab(w, ceil, SX0, -43.6, 8.8, -47.4, CY, .3); slab(w, ceil, 12.6, -43.6, FX1, -47.4, CY, .3)
  slab(w, ceil, SX0, SZ0, SX1, SZ1, 2 * SH + .3, .3)
  // jagged lath and beams hanging into the hole, the fallen roof on the floor
  for (let i = 0; i < 7; i++) w.box(m.darkwood, rr(8.9, 12.5), CY - .3 - rr(0, .6), rr(-47.2, -43.8), rr(.6, 1.8), .08, .12, { rot: rr(-.6, .6), collide: false })
  for (let i = 0; i < 5; i++) { const g = new T.BoxGeometry(rr(1, 2.6), .06, rr(.5, 1)); g.rotateZ(rr(-.4, .4)); g.rotateY(rr(0, 3)); g.translate(rr(9, 12.4), FY + .15 + rr(0, .3), rr(-47, -44)); w.batch(m.plank, g) }
  debris(w, m, [8.4, -47.8, 13.2, -43.2], 140, { y: FY })
  pallet(w, m, 11.6, FY, -45.2, .5, 1); pallet(w, m, 9.6, FY, -44.4, 1.9, 2)
  // ward A: beds; ward C: lockers and a table (raised onto this floor)
  w.lift = FY
  bed(w, m, 2, -46.9, 0); bed(w, m, 4.4, -46.6, .15); locker(w, m, 5.9, -43.2, Math.PI, 2)
  table(w, m, 17.6, -45.6, .2); chair(w, m, 18.6, -44.6, 3); chair(w, m, 16.4, -46.8, 0, true); locker(w, m, 20.9, -47.4, -Math.PI / 2, 3, 0)
  w.lift = 0
  crate(w, m, 15.4, FY, -47.6, .9, .2)
  debris(w, m, [SX0 + .2, -48.2, 6.3, -42.8], 40, { y: FY, papers: 12 }); debris(w, m, [14.7, -48.2, 21.3, -42.8], 40, { y: FY, papers: 12 })
  debris(w, m, [SX1, FZ1 + .3, FX1 - .3, FZ0 - .3], 260, { y: FY, papers: 60 })
  crate(w, m, 9, FY, -39.8, .9, .1); drum(w, m, 19.5, FY, -41.8); pallet(w, m, 24.4, FY, -40.2, .2, 1)
  // corridor bulbs
  for (const x of [3, 9.5, 16, 22.5]) pendant(w, m, x, FY + SH - 1, -40.7, x === 9.5 ? 0 : 0xffdcb4, x === 9.5 ? 0 : 6, { ceiling: FY + SH, dist: 9, dead: x === 9.5, flicker: x === 16 ? .4 : 0, coneI: .035 })
  // the far end: the stair door, open, white light beyond
  w.wall(paint2, 'z', FZ1, FZ0, FX1, FY, SH, .3, [{ at: -40.7, w: 1.2, y0: 0, y1: 2.2 }])
  door(w, m, 'z', -40.7, FX1, FY, -1.5, { mat: m.paintMetal })
  dayRoom(w, m, { FY, SH, X0: FX1, paint2, outer, floorW, ceil, night })
  // walls above the ground-floor corridor so nothing shows through
  slab(w, m.concrete, RX - .4, CZ0 + .4, SX1 + .4, CZ1, SH + .6, .3, { collide: false })

  // cooler and clearer than the other interiors: thin haze, grey-blue daylight, fewer motes, so the walls read
  const env = { ...LOOK.inside, fog: 0x101214, fogD: .012, hemi: [0x66727c, 0x1e1d1a, .18], sun: [0xdde6f0, 2.7, [.75, .55, .2]], motes: [0xf0f0ea, .28], ex: 1.0, exIn: 1.0, bloom: .3, bloomT: 2.4 }
  const nightEnv = { ...LOOK.hospital, fog: 0x07090c, fogD: .02, hemi: [0x34405a, 0x0a0908, .26], sun: [0x8ea4cc, .55, [.75, .55, .2]], motes: [0xc8d0ff, .2], ex: 1.75, exIn: 1.75, bloom: .5, bloomT: 1.6 }
  return {
    title: 'The Wards', night, env: night ? nightEnv : env, amb: night ? 'amb-hospital' : 'amb-inside', startInside: true,
    sky: sky(night),
    spawn: { p: V(0, 0, 1), yaw: 0 },
    zone: () => true,
    enemies: [
      { p: V(-3.6, 0, -6.6), yaw: Math.PI / 2, group: 1, crouch: true },
      { p: V(.2, 0, -21), yaw: 0, group: 1, patrol: [V(.2, 0, -21), V(-.2, 0, -10)] },
      { p: V(-4.2, 0, -18.6), yaw: -Math.PI / 2, group: 1, idle: 'radio' },
      { p: V(-4.4, 0, -25.6), yaw: Math.PI * .6, group: 1, crouch: true },
      { p: V(-.9, 0, -33.6), yaw: Math.PI, group: 1 },
      { p: V(7.4, FY, -41), yaw: Math.PI / 2, group: 2, crouch: true },
      { p: V(11, FY, -45.8), yaw: Math.PI, group: 2 },
      { p: V(18, FY, -44.8), yaw: Math.PI * .7, group: 2, crouch: true },
      { p: V(25, FY, -41.4), yaw: Math.PI / 2, group: 2, rush: true },
      // the day room: yaw -pi/2 faces west, back towards the door
      { p: V(32.6, FY, -46.4), yaw: -Math.PI * .6, group: 3, crouch: true },
      { p: V(35.4, FY, -38.2), yaw: -Math.PI / 2, group: 3 },
      { p: V(38.5, FY, -44.2), yaw: -Math.PI / 2, group: 3, crouch: true },
      { p: V(41.2, FY, -47.6), yaw: -Math.PI * .7, group: 3, idle: 'radio' },
      { p: V(42.4, FY, -37.6), yaw: -Math.PI / 2, group: 3, patrol: [V(42.4, FY, -37.6), V(42.4, FY, -45.5)] },
      { p: V(44.4, FY, -41.6), yaw: -Math.PI / 2, group: 3, rush: true },
    ],
    objectives: [
      { text: 'Clear the ground-floor wards', clear: [1] },
      { text: 'Take the stairs up', reach: [SX0, FZ1, SX1, FZ0 - .3] },
      { text: 'Clear the first floor', clear: [2] },
      { text: 'Go through the far door', reach: [FX1 - 1.5, FZ1, FX1 + 1, FZ0] },
      { text: 'Clear the day room', clear: [3] },
      { text: 'Reach the east stairs', reach: [44.2, -43.4, 46.4, -40.2] },
    ],
  }
}
export const meta = { title: 'The Wards', blurb: 'Peeling corridors, the teal stairwell and the day room', times: ['day', 'night'] }

// The day room at the east end of the first floor: tall south windows throwing hard slabs of light across the
// boards, rows of tables and chairs, wheelchairs, a dead piano, a nurses' counter, curtains in rags and cool
// tube lights. The east stairs go on from its far corner.
function dayRoom(w, m, o) {
  const { FY, SH, X0, paint2, outer, floorW, ceil, night } = o
  const X1 = 46.2, Z0 = -35.4, Z1 = -49.2, CY = FY + SH + .3
  slab(w, floorW, X0, Z0, X1, Z1, FY, .3)
  slab(w, ceil, X0, Z0, X1, Z1, CY, .3)
  slab(w, m.concrete, X0 - .3, Z0 + .3, X1 + .3, Z1 - .3, CY + .3, .3, { collide: false })
  // west wall either side of the old corridor end, the north wall plain, the east wall with the stair door
  w.wall(paint2, 'z', Z1, -42.4, X0, FY, SH, .3); w.wall(paint2, 'z', -39, Z0, X0, FY, SH, .3)
  w.wall(paint2, 'x', X0, X1, Z1, FY, SH, .3, [{ at: 36.5, w: 1.1, y0: 0, y1: 2.15 }])
  door(w, m, 'x', 36.5, Z1, FY, 0, { mat: m.paintMetal })
  w.solid(35.7, FY, Z1 - .5, 37.3, FY + 2.6, Z1 - .2)   // the north door only ever opens onto a drop: sealed
  w.wall(paint2, 'z', Z1, Z0, X1, FY, SH, .3, [{ at: -41.8, w: 1.3, y0: 0, y1: 2.3 }])
  door(w, m, 'z', -41.8, X1, FY, 1.6, { mat: m.paintMetal, w: 1.1 })
  outsideCard(w, X1 + 3, FY + 1.6, -41.8, -Math.PI / 2, 5, 5, { k: 2.6, night })
  w.solid(X1 + .2, FY, -43, X1 + 1.2, FY + 3, -40.6)
  // the tall south windows
  const holes = []; for (let x = 30.4; x < X1 - 1; x += 3.1) holes.push({ at: x, w: 2, y0: .6, y1: 3.0 })
  w.wall(outer, 'x', X0, X1, Z0, FY, SH, .3, holes)
  for (const h of holes) {
    window_(w, m, 'x', h.at, Z0 + .1, FY + .6, 2, 2.4, { glass: rnd() < .35, frame: m.white })
    radiator(w, m, h.at, FY + .14, Z0 - .16, 'x', 16)
    // a torn curtain on one side
    if (rnd() < .7) { const sd = rnd() < .5 ? -1 : 1; w.box(m.cloth, h.at + sd * (1 + rr(.05, .2)), FY + rr(.4, 1.2), Z0 - .22, rr(.3, .5), SH - .4 - rr(.2, .9), .03, { collide: false }) }
  }
  w.box(m.darkwood, (X0 + X1) / 2, FY + SH - .25, Z0 - .2, X1 - X0, .05, .05, { collide: false })
  outsideCard(w, 37, FY + 1, Z0 + 8, Math.PI, 40, 12, { k: 2.3, night })
  // tables in two rows with their chairs, some knocked over
  w.lift = FY
  for (const [x, z, r] of [[32, -40.2, .1], [35.6, -40.6, -.15], [39.2, -40, .3], [32.6, -44.6, -.2], [36.4, -45, .05], [40, -44.4, .4]]) {
    table(w, m, x, z, r)
    for (const [dx, dz, cr] of [[-.4, .7, Math.PI], [.4, -.7, 0], [.5, .72, Math.PI + .3]]) chair(w, m, x + dx + rr(-.1, .1), z + dz, cr + rr(-.3, .3), rnd() < .3)
  }
  locker(w, m, 30, Z1 + .4, 0, 3, 1)
  w.lift = 0
  // wheelchairs: frame, seat, two big wheels
  const wheel = (x, z, r) => {
    const Y = FY, c = Math.cos(r), s = Math.sin(r)
    for (const sd of [-1, 1]) { const g = new T.TorusGeometry(.3, .018, 6, 24); g.rotateY(Math.PI / 2 + r); g.translate(x + c * sd * .3, Y + .3, z - s * sd * .3); w.batch(m.metal, g) }
    w.box(m.cloth, x, Y + .48, z, .5, .05, .45, { rot: r, collide: false }); w.box(m.cloth, x + s * .22, Y + .5, z + c * .22, .5, .45, .04, { rot: r, collide: false })
    w.solid(x - .35, Y, z - .35, x + .35, Y + .9, z + .35)
  }
  wheel(34, -37.2, .4); wheel(43.6, -47.8, 2.2); wheel(30.6, -47.4, -1.1)
  // the piano against the north wall, lid up
  w.box(m.darkwood, 40.8, FY, Z1 + .45, 1.5, 1.25, .6); w.box(m.white, 40.8, FY + .72, Z1 + .85, 1.3, .03, .2, { collide: false }); w.box(m.darkwood, 40.8, FY + 1.25, Z1 + .5, 1.5, .03, .55, { rot: .0, collide: false })
  // nurses' counter by the north door
  w.box(m.paintMetal, 34.2, FY, -47.4, 2.6, 1.05, .6); w.box(m.plank, 34.2, FY + 1.05, -47.4, 2.8, .05, .75, { collide: false })
  crate(w, m, 44.6, FY, -36.3, .9, .2); crate(w, m, 44.5, FY + .9, -36.4, .7, -.3); drum(w, m, 31, FY, -36.4)
  debris(w, m, [X0 + .4, Z1 + .4, X1 - .4, Z0 - .4], 260, { y: FY, papers: 60 })
  graffiti(w, (g) => { g.strokeStyle = 'rgba(176,22,18,.9)'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(30, 128); g.lineTo(200, 128); g.moveTo(150, 80); g.lineTo(204, 128); g.lineTo(150, 176); g.stroke() }, X1 - .17, FY + 1.6, -44.2, -Math.PI / 2, 1.1, 1.1)
  // cool tube lights on chains, one flickering, one dead
  for (const [x, z, on] of [[32.5, -38.6, 1], [32.5, -45.6, 1], [37.5, -38.6, .6], [37.5, -45.6, 0], [42.5, -38.6, 1], [42.5, -45.6, 1]]) {
    w.box(on ? m.whiteLamp : m.black, x, FY + SH - .45, z, 1.2, .05, .1, { collide: false }); w.box(m.white, x, FY + SH - .4, z, 1.3, .06, .2, { collide: false })
    for (const dx of [-.5, .5]) w.box(m.metal, x + dx, FY + SH - .4, z, .01, .4, .01, { collide: false })
    if (on) w.lamp(V(x, FY + SH - .6, z), 0xe4ecff, 5, 8, { flicker: on < 1 ? .6 : 0 })
  }
}
