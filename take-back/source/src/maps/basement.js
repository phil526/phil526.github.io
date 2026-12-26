// THE LOWER GROUND (Chapter 2 only, hidden from the map cards): under Saint Brannoc's, reached down the east stairs.
// Everything runs one way, south along -z: the stair foot, the hospital pharmacy the Brigade is stripping by the
// light of the emergency lamps, a long plant corridor of pipes with the boiler room and the laundry off it, the
// tall generator hall, the morgue with its walls of steel drawers, and the service lift at the far end.
// The power is out when you arrive; restarting the generator (map.gen.on) brings the tube lights back.
import * as T from 'three'
import { V, kitMats, crate, pallet, drum, pendant, door, debris, locker, table, chair, sign, graffiti, extinguisher, bottle, rnd, rr } from '../kit.js'
import { prop } from '../mats.js'
import { LOOK, slab, stairs, rail, mats } from './common.js'

export function build(w, opts) {
  rnd.seed(515)
  const m = kitMats()
  const H = 3.2
  const paint = mats.paint({ lower: 0x5d6a62, upper: 0xa9a796, dado: 1.2, storey: 99, peel: .6, brick: .45, stain: 1 })
  const cream = mats.paint({ lower: 0x8a8f86, upper: 0xc6c3b2, dado: 1.3, storey: 99, peel: .45, brick: .3, stain: .9 })
  const tileW = mats.paint({ lower: 0xb9c2bf, upper: 0xd2d6d0, dado: 1.9, storey: 99, peel: .25, brick: .05, stain: .8 })
  const brick = mats.brick()
  const floor = mats.floor({ tint: 0x7c7a72 })
  const tiles = mats.tiles({ a: 0xa9b2ae, b: 0x5d6a66, tile: .3 })
  const ceil = mats.ceiling({ tint: 0x8e8a7e })
  w.solid(-60, -1, -120, 60, -.3, 30)

  // the tube lights: dead when you get there, they come back on with the generator
  const tube = new T.MeshStandardMaterial({ color: 0xd8dee4, emissive: 0xe4ecff, emissiveIntensity: 0, roughness: .4 })
  const mains = []
  const tubeAt = (x, y, z, rot = 0, col = 0xe4ecff, power = 5, dist = 9) => {
    w.box(tube, x, y - .05, z, 1.2, .05, .12, { rot, collide: false }); w.box(m.white, x, y, z, 1.3, .06, .22, { rot, collide: false })
    const l = w.lamp(V(x, y - .3, z), col, 0, dist); l.want = power; mains.push(l)
  }
  // the emergency lamps on battery: small caged amber boxes over the doors, enough to see by
  const emerg = (x, y, z, rot = 0) => {
    w.box(prop(0x2a2a26, { metal: .4 }), x, y, z, .34, .14, .12, { rot, collide: false })
    const g = new T.Mesh(new T.BoxGeometry(.28, .07, .02), new T.MeshStandardMaterial({ color: 0xffb060, emissive: 0xff9a40, emissiveIntensity: 3 }))
    g.material.keepLit = true; g.position.set(x - Math.sin(rot) * .07, y + .06, z - Math.cos(rot) * .07); g.rotation.y = rot; w.add(g)
    w.lamp(V(x - Math.sin(rot) * .5, y - .2, z - Math.cos(rot) * .5), 0xff9a50, 4, 8)
  }
  // pipes along a wall, on brackets under the ceiling
  const pipeMat = prop(0x6f6c62, { metal: .6, rough: .5, stain: 1 }), lag = prop(0xb8b2a0, { rough: .95, stain: 1 })
  const pipes = (x, z0, z1, y, list) => {
    for (const [dx, dy, r, mat] of list) { const g = new T.CylinderGeometry(r, r, Math.abs(z1 - z0), 10); g.rotateX(Math.PI / 2); g.translate(x + dx, y + dy, (z0 + z1) / 2); w.batch(mat, g) }
    for (let z = Math.max(z0, z1) - .6; z > Math.min(z0, z1); z -= 2.4) w.box(m.metal, x, y - .2, z, .5, .04, .05, { collide: false })
  }

  // ---------------------------------------------------------------- the stair foot (x -2..2, z 9..0)
  slab(w, floor, -2.2, 9.4, 2.2, 0, 0, .3)
  stairs(w, m.concrete, -1.3, 3.2, 1.3, 9.2, 0, 3.4, 'z')
  rail(w, m, V(-1.25, 0, 3.2), V(-1.25, 3.4, 9.2)); rail(w, m, V(1.25, 0, 3.2), V(1.25, 3.4, 9.2))
  w.wall(paint, 'z', 0, 9.4, -2.2, 0, 6.6, .3); w.wall(paint, 'z', 0, 9.4, 2.2, 0, 6.6, .3)
  for (const sd of [-1, 1]) w.solid(sd > 0 ? 1.3 : -2.2, 0, 3.2, sd > 0 ? 2.2 : -1.3, 6.6, 9.4)   // no walking in beside or under the flight
  w.wall(paint, 'x', -2.2, 2.2, 9.4, 0, 6.6, .3)
  slab(w, ceil, -2.2, 9.4, 2.2, 0, 6.9, .3)
  graffiti(w, (g) => { g.fillStyle = 'rgba(30,30,28,.85)'; g.font = 'bold 100px Arial'; g.fillText('-1', 60, 160) }, -2.03, 2.2, 1.6, Math.PI / 2, .8, .8)
  emerg(0, 2.75, .25)

  // ---------------------------------------------------------------- A: the pharmacy (x -7.5..7.5, z 0..-16)
  const PX = 7.5, PZ1 = -16
  slab(w, tiles, -PX, 0, PX, PZ1, 0, .3); slab(w, ceil, -PX, 0, PX, PZ1, H + .3, .3)
  w.wall(cream, 'x', -PX, PX, 0, 0, H, .3, [{ at: 0, w: 1.6, y0: 0, y1: 2.3, open: true }])
  w.wall(cream, 'z', PZ1, 0, -PX, 0, H, .3); w.wall(cream, 'z', PZ1, 0, PX, 0, H, .3)
  w.wall(cream, 'x', -PX, PX, PZ1, 0, H, .3, [{ at: 0, w: 1.4, y0: 0, y1: 2.2 }])
  sign(w, 'PHARMACY', 0, 2.65, -.18, Math.PI, { w: 1.1, h: .3, size: 56, bg: '#1f4a5a', fg: '#e8efe8' })
  // shelving racks in rows, half emptied: boxes on the floor where they were pulled down
  const rackM = prop(0x8a8e88, { metal: .5, rough: .55, stain: .8 })
  const boxCols = [0xe8e4d8, 0xd8dfe6, 0xc9d8c6, 0xe6d4c0, 0xf0f0ea].map(c => prop(c, { rough: .9, stain: .3 }))
  const rack = (x, z0, z1) => {
    const L = Math.abs(z1 - z0), zc = (z0 + z1) / 2
    for (const z of [z0, z1]) for (const dx of [-.28, .28]) w.box(rackM, x + dx, 0, z, .04, 2.2, .04, { collide: false })
    for (const y of [.12, .65, 1.2, 1.75, 2.18]) w.box(rackM, x, y, zc, .6, .03, L, { collide: false })
    w.solid(x - .32, 0, Math.min(z0, z1), x + .32, 2.2, Math.max(z0, z1))
    for (const y of [.15, .68, 1.23, 1.78]) for (let z = Math.min(z0, z1) + .2; z < Math.max(z0, z1) - .2; z += rr(.22, .5)) if (rnd() < .55) {
      const bw = rr(.15, .32), bh = rr(.1, .3); w.box(boxCols[(rnd() * 5) | 0], x + rr(-.12, .12), y, z, rr(.2, .4), bh, bw, { collide: false }); z += bw
    }
  }
  for (const x of [-5.2, -2.6]) rack(x, -2.2, -10.5)
  for (const x of [2.6, 5.2]) rack(x, -2.2, -10.5)
  for (let i = 0; i < 40; i++) w.box(boxCols[(rnd() * 5) | 0], rr(-6.8, 6.8), 0, rr(-11.5, -1.5), rr(.2, .4), rr(.1, .25), rr(.15, .3), { rot: rr(0, 3), collide: false })
  // the dispensing counter with its steel grille, pulled half off its runners
  w.box(m.paintMetal, -4.2, 0, -12.8, 5.4, 1.05, .6); w.box(m.plank, -4.2, 1.05, -12.8, 5.6, .05, .75, { collide: false })
  for (let x = -6.8; x < -1.6; x += .12) w.box(m.metal, x, 1.1, -12.55, .015, 1.4 - (x > -3.4 ? 1.1 : 0), .015, { collide: false })
  locker(w, m, 6.6, -13.5, -Math.PI / 2, 3, 1); locker(w, m, 6.6, -15, -Math.PI / 2, 2, -1)
  crate(w, m, 3.4, 0, -13.8, .8, .3); crate(w, m, 4.3, 0, -14.6, .7, -.2); pallet(w, m, -5.8, 0, -15, .1, 2)
  halberdLooted(w, m, 1.2, -12.6)
  debris(w, m, [-PX + .3, PZ1 + .3, PX - .3, -.3], 260, { papers: 60 })
  for (const [x, z] of [[-3.9, -6.3], [3.9, -6.3], [0, -13.5]]) tubeAt(x, H - .25, z, Math.PI / 2)
  emerg(0, 2.75, PZ1 + .2, Math.PI); emerg(-PX + .2, 2.6, -6.3, -Math.PI / 2)

  // ---------------------------------------------------------------- B: the plant corridor (x -1.6..1.6, z -16..-42)
  const KX = 1.6, KZ0 = PZ1, KZ1 = -42
  slab(w, floor, -KX, KZ0, KX, KZ1, 0, .3); slab(w, ceil, -KX, KZ0, KX, KZ1, H + .3, .3)
  w.wall(brick, 'z', KZ1, KZ0, -KX, 0, H, .3, [{ at: -24, w: 1.2, y0: 0, y1: 2.15 }])
  w.wall(brick, 'z', KZ1, KZ0, KX, 0, H, .3, [{ at: -35, w: 1.2, y0: 0, y1: 2.15 }])
  pipes(-KX + .35, KZ0, KZ1, H - .45, [[0, 0, .09, pipeMat], [.25, -.12, .14, lag], [.02, -.42, .06, pipeMat]])
  pipes(KX - .35, KZ0, KZ1, H - .4, [[0, 0, .16, lag], [-.25, -.3, .07, pipeMat]])
  for (let z = -18.5; z > KZ1; z -= 5) tubeAt(0, H - .2, z)
  emerg(-KX + .2, 2.55, -24 + 1, -Math.PI / 2); emerg(0, 2.75, KZ1 + .2, Math.PI)
  crate(w, m, .9, 0, -20.5, .7, .2); drum(w, m, -1.1, 0, -29.5); drum(w, m, 1.05, 0, -38.6); pallet(w, m, .8, 0, -27, 1.5, 1)
  extinguisher(w, -1.45, .9, -31.6); bottle(w, .6, 0, -33.4)
  debris(w, m, [-KX + .2, KZ1 + .2, KX - .2, KZ0 - .2], 200, { papers: 30 })
  graffiti(w, (g, W) => { g.fillStyle = 'rgba(200,190,60,.9)'; g.fillRect(0, 96, W, 60); g.fillStyle = 'rgba(20,20,18,.9)'; g.font = 'bold 44px Arial'; g.fillText('PLANT  >>>', 22, 142) }, KX - .17, 1.5, -21.5, -Math.PI / 2, 1.6, 1.6)
  // the boiler room (west, x -10..-1.6, z -19..-29): two old boilers, a gauge board
  slab(w, floor, -10, -19, -KX, -29, 0, .3); slab(w, ceil, -10, -19, -KX, -29, H + .3, .3)
  w.wall(brick, 'x', -10, -KX, -19, 0, H, .3); w.wall(brick, 'x', -10, -KX, -29, 0, H, .3); w.wall(brick, 'z', -29, -19, -10, 0, H, .3)
  const boilerM = prop(0x5a3a2a, { metal: .5, rough: .5, stain: 1 })
  for (const z of [-21.6, -26.4]) {
    const g = new T.CylinderGeometry(1.05, 1.05, 3.6, 18); g.rotateZ(Math.PI / 2); g.translate(-6.4, 1.15, z); w.batch(boilerM, g)
    w.solid(-8.2, 0, z - 1.05, -4.6, 2.2, z + 1.05)
    w.box(m.concrete, -6.4, 0, z, 3.4, .12, 1.6, { collide: false })
    const fl = new T.CylinderGeometry(.18, .18, 1.2, 8); fl.translate(-7.6, 2.6, z); w.batch(pipeMat, fl)
  }
  w.box(m.paintMetal, -9.75, .9, -24, .1, 1.1, 1.6, { collide: false })
  for (let i = 0; i < 6; i++) { const g = new T.CylinderGeometry(.09, .09, .03, 14); g.rotateZ(Math.PI / 2); g.translate(-9.68, 1.15 + (i % 2) * .45, -24.6 + (i >> 1) * .5); w.batch(m.white, g) }
  tubeAt(-5.8, H - .2, -24, Math.PI / 2)
  emerg(-9.8, 2.6, -21.2, -Math.PI / 2)
  debris(w, m, [-9.8, -28.8, -2, -19.2], 80, {})
  // the laundry (east, x 1.6..10, z -30..-40): a row of industrial washers, trolleys of sheets
  slab(w, tiles, KX, -30, 10, -40, 0, .3); slab(w, ceil, KX, -30, 10, -40, H + .3, .3)
  w.wall(tileW, 'x', KX, 10, -30, 0, H, .3); w.wall(tileW, 'x', KX, 10, -40, 0, H, .3); w.wall(tileW, 'z', -40, -30, 10, 0, H, .3)
  const washer = prop(0xc9ccc6, { metal: .4, rough: .4, stain: .7 })
  for (let z = -31.4; z > -39; z -= 1.9) {
    w.box(washer, 9.1, 0, z, 1.5, 1.6, 1.6)
    const g = new T.CylinderGeometry(.42, .42, .06, 20); g.rotateZ(Math.PI / 2); g.translate(8.32, .95, z); w.batch(m.black, g)
  }
  for (const [x, z, r] of [[4.4, -32.6, .3], [5.6, -37.4, -.5]]) { w.box(m.metal, x, 0, z, .8, .9, 1.3, { rot: r }); w.box(m.cloth, x, .9, z, .75, .3, 1.2, { rot: r, collide: false }) }
  for (let i = 0; i < 12; i++) w.box(m.cloth, rr(2.4, 7.6), 0, rr(-39.4, -30.6), rr(.4, 1), .05, rr(.3, .8), { rot: rr(0, 3), collide: false })
  tubeAt(5.8, H - .2, -35, Math.PI / 2)
  emerg(9.8, 2.6, -32.4, Math.PI / 2)

  // ---------------------------------------------------------------- C: the generator hall (x -11..11, z -42..-62)
  const GX = 11, GZ0 = KZ1, GZ1 = -62, GH = 5.6
  slab(w, floor, -GX, GZ0, GX, GZ1, 0, .3); slab(w, ceil, -GX, GZ0, GX, GZ1, GH + .3, .3)
  w.wall(brick, 'x', -GX, GX, GZ0, 0, GH, .3, [{ at: 0, w: 1.6, y0: 0, y1: 2.3, open: true }])
  w.wall(brick, 'z', GZ1, GZ0, -GX, 0, GH, .3)
  w.wall(brick, 'z', GZ1, GZ0, GX, 0, GH, .3, [{ at: -55, w: 1.4, y0: 0, y1: 2.3, open: true }])
  w.wall(brick, 'x', -GX, GX, GZ1, 0, GH, .3, [{ at: 0, w: 1.6, y0: 0, y1: 2.3, open: true }])
  // the side door on the east wall opens onto a dark service passage (where the reinforcements come from)
  slab(w, floor, GX, -53.8, GX + 6, -56.2, 0, .3); slab(w, ceil, GX, -53.8, GX + 6, -56.2, 2.7, .3)
  w.wall(brick, 'x', GX, GX + 6, -53.8, 0, 2.7, .3); w.wall(brick, 'x', GX, GX + 6, -56.2, 0, 2.7, .3); w.wall(brick, 'z', -56.2, -53.8, GX + 6, 0, 2.7, .3)
  // two generator sets on plinths: a long engine block, a radiator end with its grille, exhaust stacks to the roof
  const genM = prop(0x3d5a48, { metal: .5, rough: .45, stain: .9 }), grille = prop(0x26282a, { metal: .6, rough: .5 })
  const gens = []
  for (const x of [-5.2, 5.2]) {
    w.box(m.concrete, x, 0, -52, 3, .25, 6.4)
    w.box(genM, x, .25, -51.6, 2.2, 2.1, 4.6)
    w.box(grille, x, .35, -54.3, 2.1, 1.9, .8)
    for (let i = 0; i < 10; i++) w.box(m.metal, x - .9 + i * .2, .45, -54.72, .03, 1.7, .03, { collide: false })
    w.box(m.black, x, 2.35, -50.2, 1.6, .5, 1.6, { collide: false })
    const st = new T.CylinderGeometry(.2, .2, GH - 2.8, 10); st.translate(x + .5, 2.8 + (GH - 2.8) / 2, -49.8); w.batch(pipeMat, st)
    gens.push(V(x, 1.4, -51.6))
  }
  // fuel tank along the north-east, cable trays, a gantry of conduit overhead
  const tank = new T.CylinderGeometry(1, 1, 6, 18); tank.rotateX(Math.PI / 2); tank.translate(9.4, 1.1, -47.5); w.batch(prop(0x8a6a2a, { metal: .4, rough: .6, stain: 1 }), tank)
  w.solid(8.4, 0, -50.5, 10.8, 2.1, -44.5)
  for (const x of [-5.2, 5.2]) w.box(m.metal, x, GH - .9, -52, .5, .08, 18.5, { collide: false })
  w.box(m.metal, 0, GH - 1.2, -52, 21.4, .08, .5, { collide: false })
  // the control panel on the west wall: a grey cabinet, dead dials, a big red handle (the objective)
  const panelM = prop(0x8a8e88, { metal: .4, rough: .5 })
  w.box(panelM, -10.45, 0, -46.5, .6, 2.1, 2.6)
  const lit = new T.MeshStandardMaterial({ color: 0x401010, emissive: 0xff3020, emissiveIntensity: .6 }); lit.keepLit = true
  for (let i = 0; i < 4; i++) { const g = new T.Mesh(new T.CircleGeometry(.08, 14), lit); g.position.set(-10.13, 1.6, -47.3 + i * .5); g.rotation.y = Math.PI / 2; w.add(g) }
  const handle = new T.Mesh(new T.BoxGeometry(.08, .5, .08), new T.MeshStandardMaterial({ color: 0xb02018, roughness: .5 })); handle.position.set(-10.08, 1.2, -45.9); handle.rotation.x = .6; w.add(handle)
  sign(w, 'GENERATOR 2', -10.13, 2.35, -46.5, Math.PI / 2, { w: .9, h: .26, size: 50, bg: '#d9c23a' })
  w.lamp(V(-9.2, 1.8, -46.5), 0xff5030, 4, 6); emerg(-10.8, 2.95, -44.6, -Math.PI / 2)
  for (const [x, z] of [[-6, -45], [6, -45], [-6, -59], [6, -59], [0, -52]]) tubeAt(x, GH - .3, z, 0, 0xe4ecff, 9, 12)
  emerg(0, 2.75, GZ0 - .2); emerg(0, 2.75, GZ1 + .2, Math.PI); emerg(GX - .2, 2.7, -55, Math.PI / 2)
  drum(w, m, -9.8, 0, -59.6); drum(w, m, -9.2, 0, -60.4); crate(w, m, 2, 0, -58.6, .9, .2); crate(w, m, -1.6, 0, -45.6, .8, -.3); pallet(w, m, 9.4, 0, -59.4, .4, 2)
  debris(w, m, [-GX + .3, GZ1 + .3, GX - .3, GZ0 - .3], 220, { papers: 20 })
  graffiti(w, (g) => { g.strokeStyle = 'rgba(176,22,18,.9)'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(128, 30); g.lineTo(128, 220); g.moveTo(70, 160); g.lineTo(128, 222); g.lineTo(186, 160); g.stroke() }, 2.2, 1.8, GZ1 + .17, 0, 1.1, 1.1)

  // ---------------------------------------------------------------- D: the morgue (x -7..7, z -62..-79)
  const MX = 7, MZ0 = GZ1, MZ1 = -79
  slab(w, tiles, -MX, MZ0, MX, MZ1, 0, .3); slab(w, ceil, -MX, MZ0, MX, MZ1, H + .3, .3)
  w.wall(tileW, 'z', MZ1, MZ0, -MX, 0, H, .3); w.wall(tileW, 'z', MZ1, MZ0, MX, 0, H, .3)
  w.wall(tileW, 'x', -MX, MX, MZ1, 0, H, .3, [{ at: 0, w: 2, y0: 0, y1: 2.4, open: true }])
  sign(w, 'MORTUARY', 0, 2.62, MZ0 - .18, Math.PI, { w: 1, h: .28, size: 54, bg: '#2a3a44', fg: '#dfe6e8' })
  // the walls of drawers: three high, steel faces and handles
  const steel = prop(0xa9b0b2, { metal: .8, rough: .3, stain: .4 })
  for (const sd of [-1, 1]) {
    const x = sd * (MX - .45)
    w.box(steel, x, 0, -70.5, .9, 2.4, 11)
    for (let z = -65.5; z > -75.6; z -= .95) for (const y of [.45, 1.25, 2.05]) {
      w.box(m.black, x - sd * .455, y - .37, z, .01, .02, .9, { collide: false })
      w.box(m.metal, x - sd * .47, y, z, .03, .04, .26, { collide: false })
    }
  }
  // one drawer pulled out, a sheet over what's on it
  w.box(steel, -MX + 1.4, 1.05, -69.8, 1.1, .08, .85, { collide: false }); w.box(m.cloth, -MX + 1.4, 1.13, -69.8, 1.05, .14, .7, { collide: false })
  // two steel tables in the middle, a gurney, a scale, a sink bench
  for (const z of [-67.5, -73.5]) {
    w.box(steel, 0, .85, z, .9, .08, 2.2); w.box(m.metal, 0, 0, z, .2, .85, .2)
    w.box(steel, 1.1, 0, z + .6, .5, .9, .4)
  }
  w.box(m.cloth, 0, .93, -73.5, .7, .18, 1.8, { collide: false })
  w.box(m.paintMetal, -2.6, .75, -76.6, .65, .06, 1.9, { rot: .3, collide: false }); w.box(m.cloth, -2.6, .81, -76.6, .6, .12, 1.7, { rot: .3, collide: false })
  w.box(steel, 3.4, 0, -77.9, 2.6, .9, .6); w.box(m.metal, 3.4, .9, -77.9, 2.7, .04, .7, { collide: false })
  debris(w, m, [-MX + 1, MZ1 + .3, MX - 1, MZ0 - .3], 90, { papers: 14 })
  for (const z of [-66, -71, -76]) tubeAt(0, H - .2, z, 0, 0xd8f0ff, 5, 9)
  emerg(0, 2.75, MZ0 - .2); emerg(-MX + .2, 2.65, -77, -Math.PI / 2)

  // ---------------------------------------------------------------- E: the service lift (x -1.6..1.6, z -79..-82)
  slab(w, floor, -1.6, MZ1, 1.6, -82, 0, .3); slab(w, ceil, -1.6, MZ1, 1.6, -82, 2.7, .3)
  w.wall(m.metal, 'z', -82, MZ1, -1.6, 0, 2.7, .1); w.wall(m.metal, 'z', -82, MZ1, 1.6, 0, 2.7, .1); w.wall(m.metal, 'x', -1.6, 1.6, -82, 0, 2.7, .1)
  for (const sd of [-1, 1]) w.box(m.metal, sd * 1.45, 0, MZ1 - .1, .5, 2.4, .06, { collide: false })   // the lift doors, slid open
  const liftLamp = w.lamp(V(0, 2.3, -80.6), 0xfff0d8, 0, 5); liftLamp.want = 5; mains.push(liftLamp)
  w.box(tube, 0, 2.6, -80.6, .8, .05, .5, { collide: false })

  const env = { ...LOOK.inside, fog: 0x0a0b0c, fogD: .03, hemi: [0x3a4248, 0x16140f, .1], sun: [0x8ea4cc, 0, [.75, .55, .2]], motes: [0xffe0c0, .35], ex: 1.75, exIn: 1.75, bloom: .45, bloomT: 1.8 }
  return {
    title: 'The Lower Ground', night: true, env, amb: 'amb-hospital', startInside: true,
    spawn: { p: V(0, 0, 1.6), yaw: 0 },
    zone: () => true,
    gens,
    // the generator: the tubes flicker up, the lamps come on
    gen: {
      on() {
        tube.emissiveIntensity = 0
        let k = 0; w.update.push(dt => { if (k >= 1) return; k = Math.min(1, k + dt * .7); const f = k < .6 ? (Math.random() < k ? 1 : 0) : 1; tube.emissiveIntensity = 2.2 * f * k; for (const l of mains) l.power = l.want * f * k })
      },
    },
    enemies: [],
    objectives: [{ text: 'Find the way through', reach: [-1.6, -82, 1.6, -79] }],
  }
}
export const meta = { title: 'The Lower Ground', blurb: 'Pharmacy, plant rooms, generator hall, morgue', times: ['night'], hidden: true }

// a looted Halberd case on the floor of the pharmacy, lid open, empty
function halberdLooted(w, m, x, z) {
  const c = prop(0x2b2e2c, { metal: .3, rough: .6 })
  w.box(c, x, 0, z, 1, .35, .6, { rot: .4 }); w.box(c, x - .2, .35, z - .38, 1, .5, .05, { rot: .4, collide: false })
}
