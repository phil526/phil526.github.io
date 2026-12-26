// THE HOSPITAL: night, rain-wet forecourt, a concrete porch with the doors open and warm light spilling out.
// Inside: a chequered tile hall with square pillars, the old reception desk, lockers and a row of sinks; through
// the back into a ward of iron beds lit blue by the moon; out through a hole knocked in its brick wall into the
// long back corridor, where the only light left is the red EXIT sign at the far end, and out into the rain-wet
// ambulance bay behind, past a burning drum and a dead ambulance to the back gate.
import * as T from 'three'
import { V, kitMats, crate, pallet, barrier, drum, sandbags, pendant, window_, door, trees, grass, debris, streetLamp, truck, glow, cone, bed, locker, sink, table, chair, sign, graffiti, extinguisher, bottle, radiator, fence, flood, rnd, rr } from '../kit.js'
import { emissive, prop } from '../mats.js'
import { LOOK, sky, slab, ground, outsideCard, mats } from './common.js'

export function build(w, opts) {
  rnd.seed(404)
  const m = kitMats()
  const H = 4.2, FZ = 10
  ground(w, mats.asphalt({ tint: 0x5e5e5a }), 320)

  // ---------------------------------------------------------------- forecourt
  const kerb = m.concrete
  w.box(kerb, 0, 0, 13.5, 14, .12, 5, { collide: false })
  for (let i = 0; i < 2; i++) w.box(kerb, 0, i * .12, FZ + 2.4 - i * .5, 7 - i * .5, .12, 2.2 - i * 1)
  barrier(w, m, -5.5, 19, .1, 2.4); barrier(w, m, 4.8, 21.5, -.15, 2.4); barrier(w, m, 9.5, 16.5, 1.4, 2.2)
  sandbags(w, m, -2.2, 17.2, 0, 4, 2); sandbags(w, m, 7.8, 12.6, .3, 3, 2)
  truck(w, m, -13.5, 20, .35)
  crate(w, m, 12.5, 0, 13.8, 1, .2); drum(w, m, 13.8, 0, 12.6); drum(w, m, -9.2, 0, 13.4); pallet(w, m, -8, 0, 15.4, .3, 2)
  streetLamp(w, m, -9.5, 26, 0, 0xffa05a, 55, { dist: 20 })
  streetLamp(w, m, 11, 30, Math.PI, 0xffa05a, 45, { dist: 20 })
  const tl = []
  for (let i = 0; i < 26; i++) tl.push({ x: -34 + rnd() * 68, z: 32 + rnd() * 12, s: .8 + rnd() * .5 })
  for (let i = 0; i < 10; i++) tl.push({ x: (i % 2 ? 1 : -1) * (22 + rnd() * 8), z: 12 + rnd() * 20, s: .9 + rnd() * .4 })
  trees(w, tl, { h: 11 })
  grass(w, [-34, 11, 34, 44], 1400, { avoid: (x, z) => Math.abs(x) < 17 && z < 33, size: .7 })
  debris(w, m, [-12, 11, 12, 30], 90, {})
  w.wall(mats.render({ color: 0x9a968c, brick: .25 }), 'x', -34, 34, 44, 0, 2.2, .3)

  // ---------------------------------------------------------------- the front: two storeys, a porch
  const facade = mats.render({ color: 0xaaa598, brick: .4, peel: .62 })
  const holes = [{ at: 0, w: 2.6, y0: 0, y1: 2.7 }]
  for (let x = -18; x <= 18; x += 3.6) if (Math.abs(x) > 2) holes.push({ at: x, w: 1.4, y0: 1, y1: 2.7 })
  w.wall(facade, 'x', -22, 22, FZ, 0, H, .4, holes)
  const up = []; for (let x = -18; x <= 18; x += 3.6) up.push({ at: x, w: 1.4, y0: .8, y1: 2.5 })
  w.wall(facade, 'x', -22, 22, FZ, H, 3.6, .4, up)
  w.box(m.concrete, 0, H + 3.6, FZ, 44.6, .5, .6)
  for (let x = -18; x <= 18; x += 3.6) {
    if (Math.abs(x) > 2) window_(w, m, 'x', x, FZ + .05, 1, 1.4, 1.7, { glass: rnd() < .4, light: Math.abs(x) < 9 ? null : (rnd() < .2 ? 0xffb060 : null), lightI: .5, back: -1 })
    window_(w, m, 'x', x, FZ + .05, H + .8, 1.4, 1.7, { glass: rnd() < .4, light: rnd() < .15 ? 0xffb060 : null, lightI: .5, back: -1 })
    w.box(m.concrete, x, H + .72, FZ + .28, 1.6, .08, .3, { collide: false })
  }
  w.box(m.black, 0, H, FZ - .35, 43, 3.6, .1, { collide: false })
  for (const sd of [-1, 1]) w.box(m.black, sd * 15.6, 0, FZ - .5, 12.6, H, .1, { collide: false })
  for (const x of [-22, 22]) w.wall(facade, 'z', -50, FZ, x, 0, H + 3.6, .4)
  // porch: slab on four columns, lamp over the door
  slab(w, m.concrete, -3.6, FZ, 3.6, FZ + 4.2, 3.2, .25, { collide: false })
  for (const x of [-3.2, -1.2, 1.2, 3.2]) w.box(m.concrete, x, 0, FZ + 3.8, .32, 2.95, .32)
  sign(w, 'HOSPITAL', 0, 3.45, FZ + 4.22, 0, { w: 2.6, h: .42, size: 40, bg: '#cfc9b8' })
  pendant(w, m, 0, 2.85, FZ + 2.2, 0xffc890, 12, { ceiling: 2.95, dist: 12, coneLen: 2.8, coneR: 2.2, coneI: .07 })
  door(w, m, 'x', 0, FZ, 0, 1.25, { w: 2.4, h: 2.7, mat: m.paintMetal })

  // ---------------------------------------------------------------- the hall (x -9..9, z 10..-8)
  const LX0 = -9, LX1 = 9, LZ1 = -8
  const hallPaint = mats.paint({ lower: 0x667a70, upper: 0xa9ad9c, dado: 1.4, storey: 99, peel: .62, brick: .3, stain: .9 })
  slab(w, mats.tiles({ a: 0xb3a88e, b: 0x3a342c, tile: .5 }), LX0, FZ, LX1, LZ1, 0, .3)
  slab(w, mats.ceiling(), LX0, FZ, LX1, LZ1, H + .3, .3)
  w.wall(hallPaint, 'z', LZ1, FZ - .2, LX0, 0, H, .3, [{ at: 6, w: 1.4, y0: 1, y1: 2.7 }])
  w.wall(hallPaint, 'z', LZ1, FZ - .2, LX1, 0, H, .3, [{ at: 6, w: 1.4, y0: 1, y1: 2.7 }])
  w.wall(hallPaint, 'x', LX0, LX1, LZ1, 0, H, .3, [{ at: 5.5, w: 1.6, y0: 0, y1: 2.3 }])
  w.box(hallPaint, 0, 0, FZ - .3, 17.6, H, .02, { collide: false })
  door(w, m, 'x', 5.5, LZ1, 0, -.4, { w: 1.6, h: 2.3, mat: m.paintMetal })
  for (const [x, z] of [[-4.5, 4.5], [4.5, 4.5], [-4.5, -2.8], [4.5, -2.8]]) { w.box(hallPaint, x, 0, z, .6, H, .6); w.box(m.concrete, x, 0, z, .7, .12, .7, { collide: false }) }
  // reception desk, a bench, lockers, the sinks
  w.box(m.plank, -6.6, 0, 1, 1, 1.05, 4.2); w.box(m.darkwood, -6.6, 1.05, 1, 1.2, .05, 4.4, { collide: false })
  chair(w, m, -7.8, 1.6, Math.PI / 2); chair(w, m, -7.6, -.4, 2, true)
  debris(w, m, [-7.3, -1, -6, 3], 0, { y: 1.1, papers: 10 })
  locker(w, m, 8.45, -2.5, -Math.PI / 2, 4, 1); locker(w, m, 8.45, -6, -Math.PI / 2, 3)
  for (let i = 0; i < 4; i++) { sink(w, m, -8.6, .82, -2 - i * 1.3, Math.PI / 2); w.box(m.glass, -8.84, 1.25, -2 - i * 1.3, .02, .6, .5, { collide: false }) }
  w.solid(-8.9, 0, -7.2, -8.3, .9, -1.4)
  table(w, m, 1.6, 2.4, .4); chair(w, m, 2.6, 3.2, 3); chair(w, m, .5, 1.6, .8, true)
  crate(w, m, -2.6, 0, -5.8, .9, .2); crate(w, m, -2.4, .9, -5.9, .7, .6); pallet(w, m, 3.2, 0, -6.6, .1, 2)
  bottle(w, 1.4, .77, 2.2); extinguisher(w, LX1 - .2, .9, 7.4)
  radiator(w, m, LX0 + .14, .2, 6, 'z', 12); radiator(w, m, LX1 - .14, .2, 6, 'z', 12)
  debris(w, m, [LX0 + .4, LZ1 + .4, LX1 - .4, FZ - .5], 300, { papers: 60 })
  pendant(w, m, -3, H - 1, 1.5, 0xffc68a, 11, { ceiling: H, dist: 11, coneI: .04 })
  pendant(w, m, 3.5, H - 1, -4.5, 0xffc68a, 9, { ceiling: H, dist: 10, flicker: .45, coneI: .04 })
  pendant(w, m, 3, H - 1, 6, 0, 0, { ceiling: H, dead: true })
  outsideCard(w, LX0 - 3, 2, 6, Math.PI / 2, 8, 6, { k: .15 }); outsideCard(w, LX1 + 3, 2, 6, -Math.PI / 2, 8, 6, { k: .15 })
  graffiti(w, (g, W, H2) => { g.fillStyle = 'rgba(25,25,24,.85)'; g.font = 'bold 64px Arial'; g.fillText('WARD 3', 18, 140); g.fillRect(30, 160, 170, 8) }, 5.5, 2.6, LZ1 + .17, 0, 1.4, 1.4)

  // ---------------------------------------------------------------- the ward (x 1..13, z -8..-22)
  const WX0 = 1, WX1 = 13, WZ1 = -22, WH = 3.4
  const wardPaint = mats.paint({ lower: 0x6f8379, upper: 0xadb09f, dado: 1.3, storey: 99, peel: .5, brick: .5, stain: 1 })
  slab(w, mats.floor({ base: 'floor.tile', tint: 0x8e8a80, scale: 2 }), WX0, LZ1, WX1, WZ1, 0, .3)
  slab(w, mats.ceiling(), WX0, LZ1, WX1, WZ1, WH + .3, .3)
  const HZ = -18
  w.wall(wardPaint, 'z', WZ1, LZ1, WX0, 0, WH, .35, [{ at: HZ, w: 1.8, y0: 0, y1: 2.1 }])
  const brickM = mats.brick()
  for (let i = 0; i < 9; i++) {
    const t = i / 8, a = rr(.25, .55)
    for (const sd of [-1, 1]) {
      w.box(brickM, WX0 + .185, 0, HZ + sd * (.9 + a / 2), .02, 2.1 + rr(.05, .45), a, { collide: false })
      w.box(brickM, WX0 - .185, 0, HZ + sd * (.9 + a / 2), .02, 2.1 + rr(.05, .45), a, { collide: false })
    }
    w.box(brickM, WX0 + .185, 2.1, HZ - .9 + t * 1.8, .02, rr(.15, .5), .3, { collide: false })
    w.box(brickM, WX0 - .185, 2.1, HZ - .9 + t * 1.8, .02, rr(.15, .5), .3, { collide: false })
  }
  debris(w, m, [WX0 - 1.2, HZ - 1.2, WX0 + 1.4, HZ + 1.2], 80, { mat: brickM })
  const wWin = [-11, -15, -19]
  w.wall(wardPaint, 'z', WZ1, LZ1, WX1, 0, WH, .35, wWin.map(z => ({ at: z, w: 1.5, y0: .9, y1: 2.6 })))
  for (const z of wWin) { window_(w, m, 'z', z, WX1 + .05, .9, 1.5, 1.7, { glass: rnd() < .5, frame: m.white }); radiator(w, m, WX1 - .16, .2, z, 'z', 12) }
  outsideCard(w, WX1 + 6, 2, -15, -Math.PI / 2, 24, 10, { k: .2 })
  w.wall(wardPaint, 'x', WX0, WX1, WZ1, 0, WH, .35)
  w.box(wardPaint, 7, WH, LZ1, 12, H - WH, .3)
  for (const z of [-10, -13.4, -16.8, -20.2]) bed(w, m, 11.5, z, Math.PI / 2 + rr(-.15, .15))
  bed(w, m, 2.8, -10.6, -Math.PI / 2 + .2); bed(w, m, 5.6, -13.2, 1.1)
  for (const z of [-11.8, -15.2, -18.6]) { w.box(m.paintMetal, 10.9, 0, z, .04, 1.9, .04, { collide: false }); w.box(m.cloth, 11.4, .4, z, .9, 1.5, .02, { collide: false }) }
  table(w, m, 6.6, -19.6, .2, m.paintMetal); drum(w, m, 3.2, 0, -20.8); locker(w, m, 6, -8.45, Math.PI, 2)
  debris(w, m, [WX0 + .4, WZ1 + .4, WX1 - .4, LZ1 - .4], 120, { papers: 30 })
  pendant(w, m, 7, WH - .8, -15, 0xffc68a, 4, { ceiling: WH, dist: 9, flicker: .7, coneI: .03 })

  // ---------------------------------------------------------------- the back corridor (x -2.4..1, z -13..-46)
  const CX0 = -2.4, CZ0 = -13, CZ1 = -46, CH = 3
  const corPaint = mats.paint({ lower: 0xa9b0a6, upper: 0xc8c1aa, dado: 1.5, storey: 99, peel: .55, brick: .35, stain: 1 })
  slab(w, mats.floor({ base: 'floor.terrazzo', tint: 0x7e7a70, scale: 1.6 }), CX0, CZ0, WX0, CZ1, 0, .3)
  slab(w, mats.ceiling({ tint: 0x9a9484 }), CX0, CZ0, WX0, CZ1, CH + .3, .3)
  const cDoors = [-17, -25, -33, -40].map(z => ({ at: z, w: 1, y0: 0, y1: 2.1 }))
  w.wall(corPaint, 'z', CZ1, CZ0, CX0, 0, CH, .25, cDoors)
  for (const d of cDoors) door(w, m, 'z', d.at, CX0, 0, d.at === -33 ? 1.4 : 0, { mat: m.paintMetal })
  w.box(m.black, CX0 - .6, 0, -33, .1, 2.1, 1.2, { collide: false })
  w.wall(corPaint, 'z', CZ1, WZ1, WX0, 0, CH, .35, [{ at: -29, w: 1, y0: 0, y1: 2.1 }])
  door(w, m, 'z', -29, WX0, 0, 0, { mat: m.paintMetal })
  w.wall(corPaint, 'x', CX0, WX0, CZ0, 0, CH, .25, [{ at: -.7, w: 1, y0: 0, y1: 2.1 }])
  door(w, m, 'x', -.7, CZ0, 0, 0, { mat: m.paintMetal })
  w.box(corPaint, -.7, 0, CZ0 + .18, 1, 2.1, .06)
  // the far end: exit door and the red sign
  w.wall(corPaint, 'x', CX0, WX0, CZ1, 0, CH, .3, [{ at: -.7, w: 1.2, y0: 0, y1: 2.2 }])
  door(w, m, 'x', -.7, CZ1, 0, -1.3, { mat: m.paintMetal, w: 1.2, h: 2.2 })
  backYard(w, m, CZ1)
  // the corridor's side doors open onto nothing: invisible walls just behind them
  w.solid(CX0 - .5, 0, CZ1, CX0 - .15, CH + .3, CZ0); w.solid(WX0 + .18, 0, CZ1, WX0 + .5, CH + .3, WZ1)
  const ex = sign(w, 'EXIT', -.7, 2.5, CZ1 + .2, 0, { w: .7, h: .26, size: 80, bg: '#2a0805', fg: '#ff4a30' })
  ex.material.emissive = new T.Color(0xffffff); ex.material.emissiveMap = ex.material.map; ex.material.emissiveIntensity = 1.1
  w.box(m.redLamp, -.7, 2.38, CZ1 + .18, .74, .03, .06, { collide: false })
  w.lamp(V(-.7, 2.3, CZ1 + .6), 0xff2a18, 9, 16)
  glow(w, V(-.7, 2.5, CZ1 + .3), 0xff3020, 1.3)
  pendant(w, m, -.7, CH - .7, -21, 0, 0, { ceiling: CH, dead: true })
  pendant(w, m, -.7, CH - .7, -30, 0xffc68a, 3, { ceiling: CH, dist: 7, flicker: .8, coneI: .025 })
  pendant(w, m, -.7, CH - .7, -38, 0, 0, { ceiling: CH, dead: true })
  // a gurney, a wheelchair seat, junk along the walls
  w.box(m.paintMetal, .3, .75, -23, .65, .06, 1.9, { collide: false }); w.box(m.cloth, .3, .81, -23, .6, .08, 1.7, { collide: false })
  for (const [dx, dz] of [[-.28, -.9], [.28, -.9], [-.28, .9], [.28, .9]]) w.box(m.paintMetal, .3 + dx, 0, -23 + dz, .03, .75, .03, { collide: false })
  w.solid(-.05, 0, -24, .65, .85, -22)
  chair(w, m, -1.8, -36.4, 1.2); crate(w, m, .45, 0, -42.5, .8, .3); drum(w, m, -1.9, 0, -27.4)
  debris(w, m, [CX0 + .2, CZ1 + .4, WX0 - .2, CZ0 - .4], 100, { papers: 34 })
  graffiti(w, (g, W, H2) => { g.strokeStyle = 'rgba(160,20,16,.9)'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(30, 128); g.lineTo(220, 128); g.moveTo(160, 70); g.lineTo(222, 128); g.lineTo(160, 186); g.stroke() }, CX0 + .14, 1.7, -30, Math.PI / 2, 1.1, 1.1)

  const env = { ...LOOK.hospital, sun: [0x8ea4cc, .16, [.7, .7, .25]], hemi: [0x2c3648, 0x0a0908, .12], env: .05 }
  return {
    title: 'The Hospital', night: true, env, amb: 'amb-hospital',
    sky: sky(true),
    spawn: { p: V(0, 0, 30), yaw: 0 },
    zone: p => p.z < FZ - .2 && p.z > CZ1 - .3 && Math.abs(p.x) < 21,
    enemies: [
      { p: V(.4, 0, 6), yaw: Math.PI, group: 1, patrol: [V(.4, 0, 6), V(.6, 0, 13)] },
      { p: V(-4.8, 0, 17.8), yaw: Math.PI, group: 1, crouch: true },
      { p: V(7.4, 0, 11.6), yaw: Math.PI * .9, group: 1, crouch: true },
      { p: V(-6, 0, -1.6), yaw: Math.PI * .8, group: 2, crouch: true },
      { p: V(4.6, 0, -1), yaw: Math.PI, group: 2, idle: 'radio' },
      { p: V(-1.8, 0, -6.6), yaw: Math.PI, group: 2, rush: true },
      { p: V(9.6, 0, -12), yaw: Math.PI, group: 3, crouch: true },
      { p: V(4.2, 0, -17.6), yaw: -Math.PI / 2, group: 3 },
      { p: V(-.8, 0, -31), yaw: 0, group: 4, patrol: [V(-.8, 0, -31), V(-.6, 0, -40)] },
      { p: V(.2, 0, -42), yaw: 0, group: 4, crouch: true },
      // the ambulance bay out the back: yaw 0 faces +z, back at the exit
      { p: V(-6.4, 0, -55.6), yaw: .3, group: 5, crouch: true },
      { p: V(5.6, 0, -57.4), yaw: -.2, group: 5 },
      { p: V(-10.5, 0, -63), yaw: .4, group: 5, idle: 'radio' },
      { p: V(9.6, 0, -66.4), yaw: -.4, group: 5, crouch: true },
      { p: V(.8, 0, -68.6), yaw: 0, group: 5, patrol: [V(.8, 0, -68.6), V(-4, 0, -64)] },
      { p: V(-2.6, 0, -75.4), yaw: .1, group: 5, rush: true },
      { p: V(4.4, 0, -76.6), yaw: -.1, group: 5 },
    ],
    objectives: [
      { text: 'Secure the entrance', clear: [1] },
      { text: 'Clear the hall', clear: [2] },
      { text: 'Clear the ward', clear: [3] },
      { text: 'Get out through the hole in the wall', reach: [CX0, HZ - 1.4, WX0 - .2, HZ + 1.4] },
      { text: 'Go out through the exit', reach: [CX0, CZ1 - 1.4, WX0, CZ1 + 1.2] },
      { text: 'Clear the ambulance bay', clear: [5] },
      { text: 'Reach the back gate', reach: [-2.6, -81.4, 2.6, -78.6] },
    ],
  }
}
export const meta = { title: 'The Hospital', blurb: 'Night porch, tiled hall, ward, red exit and the ambulance bay', times: ['night'] }

// Out the back: the rear wall of the hospital, a loading canopy over the exit, the wet ambulance bay with a dead
// ambulance, skips and a burning drum, chain-link round it, and the back gate with a lorry's headlights beyond.
function backYard(w, m, CZ1) {
  const Z = CZ1 - .3, GZ = -80
  // the rear facade: two storeys of render with dark windows, the exit door cut through
  const render = mats.render({ color: 0xa9a49a, brick: .4, peel: .6 })
  w.wall(render, 'x', -20, 20, Z, 0, 8.4, .3, [{ at: -.7, w: 1.4, y0: 0, y1: 2.3 }])
  for (let x = -17; x <= 17; x += 3.4) for (const y of [1.1, 5.1]) {
    if (y < 2 && Math.abs(x + .7) < 2.6) continue
    w.box(m.black, x, y, Z - .16, 1.4, 1.7, .02, { collide: false }); w.box(m.concrete, x, y - .08, Z - .22, 1.6, .08, .14, { collide: false })
    if (rnd() < .5) for (let i = 1; i < 5; i++) w.box(m.metal, x - .7 + i * .28, y, Z - .19, .02, 1.7, .02, { collide: false })
  }
  w.box(m.concrete, 0, 8.4, Z - .1, 40.6, .4, .5, { collide: false })
  // loading canopy on two posts, a caged sodium lamp under it
  w.box(m.concrete, -.7, 3.1, Z - 1.8, 7, .25, 3.6, { collide: false })
  for (const x of [-3.9, 2.5]) w.box(m.paintMetal, x, 0, Z - 3.4, .2, 3.1, .2)
  w.box(m.concrete, -.7, 0, Z - .9, 5, .35, 1.8)
  const cl = V(-.7, 2.85, Z - 1.6); const cb = new T.Mesh(new T.BoxGeometry(.3, .16, .2), emissive(0xffa050, 20)); cb.position.copy(cl); w.add(cb); glow(w, cl, 0xffa050, .9)
  w.lamp(cl.clone().add(V(0, -.2, -.4)), 0xffa050, 18, 13)
  // the dead ambulance, nose to the canopy, back doors hanging open
  const white = prop(0xd2d0c8, { base: 'wall.concrete', rough: .5, metal: .3, stain: 1 }), stripe = prop(0x9a2018, { base: 'wall.concrete', rough: .5, metal: .2 })
  const AX = 6.8, AZ = -55
  w.box(white, AX, .55, AZ - 1.2, 2.3, 2.2, 4.2); w.box(white, AX, .55, AZ + 1.7, 2.2, 1.3, 1.6); w.box(white, AX, 1.85, AZ + 1.35, 2.2, .75, .9, { collide: false })
  w.box(m.black, AX, 1.9, AZ + 1.81, 2, .65, .02, { collide: false })
  for (const sd of [-1, 1]) w.box(stripe, AX + sd * 1.16, 1.2, AZ - .3, .02, .22, 6.2, { collide: false })
  w.box(stripe, AX, 2.75, AZ - 1.2, 2.32, .1, 4.22, { collide: false })
  const lb = new T.Mesh(new T.BoxGeometry(1.3, .14, .25), emissive(0x2a40ff, 2)); lb.position.set(AX, 2.92, AZ + .7); w.add(lb)
  for (const sd of [-1, 1]) { const g = new T.BoxGeometry(1.1, 2.1, .04); g.translate(sd * .55, 1.05, 0); const d = new T.Mesh(g, white); d.position.set(AX + sd * 1.12, .6, AZ - 3.3); d.rotation.y = sd * 1.9; w.add(d) }
  for (const [dx, dz] of [[-1, 1.6], [1, 1.6], [-1, -2.4], [1, -2.4]]) { const g = new T.CylinderGeometry(.42, .42, .3, 16); g.rotateZ(Math.PI / 2); g.translate(AX + dx, .42, AZ + dz); w.batch(m.rubber, g) }
  // skips, the burning drum, junk
  const skip = prop(0x2e4a36, { base: 'wall.concrete', rough: .7, metal: .4, stain: 1 })
  for (const [x, z, r] of [[-12.6, -51, .1], [-8.4, -50.4, -.05]]) { w.box(skip, x, 0, z, 2.6, 1.3, 1.6, { rot: r }); w.box(skip, x, 1.3, z + .6, 2.6, .06, .9, { rot: r + .02, collide: false }) }
  drum(w, m, -4.2, 0, -61.4)
  const fp = V(-4.2, 1.15, -61.4); glow(w, fp, 0xff7a20, 1.4); glow(w, fp.clone().add(V(0, .25, 0)), 0xffb050, .8)
  const fire = new T.Mesh(new T.ConeGeometry(.24, .5, 10, 1, true), emissive(0xff8a30, 6)); fire.position.copy(fp).add(V(0, .05, 0)); w.add(fire)
  w.lamp(fp.clone().add(V(0, .3, 0)), 0xff7a28, 14, 12, { flicker: .5 })
  barrier(w, m, -6.4, -54.2, .2, 2.4); barrier(w, m, 9.6, -64.8, -.3, 2.4); barrier(w, m, -10.6, -61.6, 1.3, 2.2)
  sandbags(w, m, 5.6, -59, 0, 4, 2); sandbags(w, m, -2.6, -73.8, .1, 4, 3); sandbags(w, m, 4.4, -75, -.1, 3, 3)
  crate(w, m, 12.6, 0, -49.4, 1, .2); crate(w, m, 13.4, 0, -50.4, .9, -.3); crate(w, m, 12.8, 1, -49.6, .8, .4); pallet(w, m, 14.4, 0, -53, .2, 3)
  drum(w, m, -14.6, 0, -66); drum(w, m, -14, 0, -66.7); pallet(w, m, 10.4, 0, -72.4, 1.2, 2); crate(w, m, 10.4, .45, -72.4, .9, 1.1)
  w.box(m.paintMetal, -11.2, 0, -69, 1.2, .9, .7, { rot: .3 })
  debris(w, m, [-17, Z - 4, 17, GZ + 1], 220, { papers: 30 })
  // chain-link round the bay; the gate stands open
  fence(w, m, -18, Z - .3, -18, GZ); fence(w, m, 18, Z - .3, 18, GZ)
  fence(w, m, -18, GZ, -3.2, GZ); fence(w, m, 3.2, GZ, 18, GZ)
  for (const sd of [-1, 1]) w.box(m.metal, sd * 3.2, 0, GZ, .12, 2.6, .12)
  const ga = .9; w.box(m.metal, -3.2 + 1.5 * Math.cos(ga), 0, GZ + 1.5 * Math.sin(ga), .05, 2.2, 3, { rot: Math.PI / 2 - ga, collide: false })
  // lamps: two sodium heads over the bay, a flood on the wall
  streetLamp(w, m, -15.6, -58, 0, 0xffa05a, 40, { dist: 20 })
  streetLamp(w, m, 15.6, -70, Math.PI, 0xffa05a, 30, { dist: 18 })
  flood(w, m, 12, -48.6, V(0, 0, -66), 0xe8eeff, 55, { h: 3, dist: 26 })
  // beyond the gate: the road and a lorry with its headlights on, pointed at the gate
  w.box(mats.asphalt({ tint: 0x4e4e4a }), 0, .002, GZ - 6, 60, .004, 8, { collide: false })
  truck(w, m, 2, GZ - 8.4, Math.PI + .25)
  for (const sd of [-1, 1]) { const hp = V(2 + sd * .7 - .9, 1.2, GZ - 4.8); glow(w, hp, 0xfff2d8, 1.6) }
  w.lamp(V(1.4, 1.3, GZ - 4), 0xfff0d8, 40, 28, { spot: true, target: V(0, 0, GZ + 8) })
  w.solid(-30, 0, GZ - 12, 30, 3, GZ - 10.5)
  w.solid(-19.4, 0, GZ - 10.6, -17.9, 3, GZ + .5); w.solid(17.9, 0, GZ - 10.6, 19.4, 3, GZ + .5)   // the road past the gate is boxed in
  const tl = []; for (let i = 0; i < 16; i++) tl.push({ x: -30 + rnd() * 60, z: GZ - 12 - rnd() * 10, s: .9 + rnd() * .4 })
  for (let i = 0; i < 8; i++) tl.push({ x: (i % 2 ? 1 : -1) * (21 + rnd() * 8), z: -50 - rnd() * 28, s: .9 + rnd() * .3 })
  trees(w, tl, { h: 11 })
  grass(w, [-30, GZ - 20, 30, -46], 900, { avoid: (x, z) => Math.abs(x) < 18.4 && z > GZ - .5 || (Math.abs(x) < 30 && z < GZ - 1.5 && z > GZ - 10.5), size: .7 })
}
