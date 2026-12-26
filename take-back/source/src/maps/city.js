// THE CITY (Chapter 3 only, hidden from the map cards): across the river, in the rain, after midnight. The route
// runs straight ahead along -z and never turns back:
//   rooftops (two plank and stair crossings, a Brigade searchlight on the tower next door, the news screen with your
//   face on it) -> a fire escape down into the night market (stalls, string lights, a Halberd drone overhead) ->
//   the dead metro (down the steps, along a black platform past a stranded train, up the far steps) -> the street
//   with the safe house where Nadia Kerr is waiting.
import * as T from 'three'
import { V, kitMats, crate, pallet, drum, barrier, debris, table, chair, locker, truck, sign, graffiti, glow, rnd, rr } from '../kit.js'
import { emissive } from '../mats.js'
import { LOOK, sky, slab, stairs, rail, mats } from './common.js'
import { crowTag, halberdCrate } from '../storykit.js'

export const RY = 12, CY = 9.6, TY = -6   // roof A/B, roof C, the metro floor

export function build(w, opts) {
  rnd.seed(2026)
  const m = kitMats()
  const conc = m.concrete, wallA = mats.render({ color: 0x9a968c, peel: .4, brick: .55 }), wallB = mats.render({ color: 0x7e8078, peel: .3, brick: .3 }), wallC = mats.render({ color: 0xa89a86, peel: .55, brick: .6 })
  const roofM = mats.floor({ tint: 0x4a4a46, scale: 3 }), street = mats.asphalt({ tint: 0x55575a, dirt: .9 }), pave = mats.floor({ tint: 0x77746c })
  const litW = [emissive(0xffb070, 1.3), emissive(0xffd8a0, 1.05), emissive(0x9ab8ff, .8)], darkW = new T.MeshStandardMaterial({ color: 0x0b0d10, roughness: .15, metalness: .7 })
  const ac = mats.floor({ tint: 0x8c8e88, scale: 1 })
  // a grid of windows on a facade facing +x/-x (axis 'z') or +z/-z (axis 'x'), a few lit
  const windows = (axis, c, a0, a1, y0, y1, n = .16) => {
    for (let y = y0 + 1; y < y1 - 1.6; y += 3.1) for (let a = a0 + 1.4; a < a1 - 1; a += 2.7) {
      const mat = rnd() < n ? litW[(rnd() * 3) | 0] : darkW
      if (axis === 'z') w.box(mat, c, y, a, .05, 1.4, 1.2, { collide: false }); else w.box(mat, a, y, c, 1.2, 1.4, .05, { collide: false })
    }
  }
  const parapet = (x0, z0, x1, z1, y, h = 1.05) => w.box(conc, (x0 + x1) / 2, y, (z0 + z1) / 2, Math.max(.3, Math.abs(x1 - x0)), h, Math.max(.3, Math.abs(z1 - z0)))
  const building = (mat, x0, z0, x1, z1, h, o = {}) => {
    w.box(mat, (x0 + x1) / 2, 0, (z0 + z1) / 2, x1 - x0, h, z0 - z1)
    if (o.roof !== false) w.box(roofM, (x0 + x1) / 2, h, (z0 + z1) / 2, x1 - x0 + .2, .06, z0 - z1 + .2, { collide: false })
    if (o.win) for (const f of o.win) f === 'w' ? windows('z', x0 - .03, z1, z0, o.wy ?? 0, h) : f === 'e' ? windows('z', x1 + .03, z1, z0, o.wy ?? 0, h) : f === 'n' ? windows('x', z0 + .03, x0, x1, o.wy ?? 0, h) : windows('x', z1 - .03, x0, x1, o.wy ?? 0, h)
  }

  // ------------------------------------------------------------------------------------------------ rooftops
  building(wallA, -8, 8, 8, -22, RY)
  building(wallB, -8, -25, 8, -52, RY)
  building(wallC, -8, -57, 8, -90, CY)
  // roof A's edges, with a gap at the plank over the alley
  parapet(-8, 8, 8, 8.3, RY); parapet(-8.3, 8, -8, -22, RY); parapet(8, 8, 8.3, -22, RY); parapet(-8, -22, -.75, -22.3, RY); parapet(.75, -22, 8, -22.3, RY)
  // the plank (a scaffold board with rope rails)
  w.box(m.plank, 0, RY - .08, -23.65, 1.1, .08, 3.6)
  for (const sd of [-1, 1]) { w.box(m.metal, sd * .62, RY, -23.65, .05, 1, 3.4); rail(w, m, V(sd * .62, RY, -21.9), V(sd * .62, RY, -25.4), 1) }
  // roof B: parapets, a gap for the plank at the north end and one at the steel stair down at the south end
  parapet(-8, -25, -.75, -24.7, RY); parapet(.75, -25, 8, -24.7, RY); parapet(-8.3, -25, -8, -52, RY); parapet(8, -25, 8.3, -52, RY); parapet(-8, -52, 3, -52.3, RY); parapet(5, -52, 8, -52.3, RY)
  // the stair housing, a water tank on legs, air units and a skylight
  w.box(conc, -4, RY, -41, 4, 3, 6); w.box(roofM, -4, RY + 3, -41, 4.3, .12, 6.3, { collide: false }); w.box(m.paintMetal, -1.98, RY, -41.6, .06, 2.1, 1, { collide: false })
  for (const [dx, dz] of [[-.8, -.8], [.8, -.8], [-.8, .8], [.8, .8]]) w.box(m.metal, -5 + dx, RY, -30 + dz, .1, 2.2, .1)
  { const g = new T.CylinderGeometry(1.25, 1.25, 2.2, 18); g.translate(-5, RY + 3.3, -30); w.batch(m.rust, g); w.solid(-6.2, RY, -31.2, -3.8, RY + 4.4, -28.8) }
  for (const [x, z] of [[4.6, -31], [4.6, -34.5], [-5.6, -48]]) { w.box(ac, x, RY, z, 1.6, 1.1, 2.2); w.box(m.black, x, RY + 1.1, z, 1.2, .06, 1.2, { collide: false }) }
  w.box(m.glass, 1, RY, -45, 3, .5, 2.4)
  // the steel stair from roof B down to roof C, across the gap
  stairs(w, m.metal, 3.1, -52, 4.9, -60, RY, CY, 'z')
  for (const sd of [3.05, 4.95]) { rail(w, m, V(sd, RY, -51.8), V(sd, CY, -60), 1); w.box(m.metal, sd, CY, -56, .04, 3.4, 8, { collide: true }) }
  // roof C: lower, a big air plant and a hut, the top of the fire escape at the far corner
  parapet(-8, -57, 3, -56.7, CY); parapet(5, -57, 8, -56.7, CY); parapet(-8.3, -57, -8, -90, CY); parapet(8, -57, 8.3, -90, CY); parapet(-8, -90, 5.5, -90.3, CY); parapet(7.7, -90, 8, -90.3, CY)
  w.box(ac, -3.5, CY, -70, 4.4, 1.8, 3); w.box(m.metal, -3.5, CY + 1.8, -70, 1.6, .5, 1.6, { collide: false })
  w.box(conc, 3.5, CY, -79, 3, 2.6, 3.4); w.box(m.paintMetal, 1.98, CY, -79, .06, 2.1, .9, { collide: false })
  for (const [x, z] of [[-5.5, -62], [5.6, -66], [-6, -84]]) w.box(ac, x, CY, z, 1.4, 1, 1.8)
  crowTag(w, -3.5, CY + .6, -68.47, 0, 1.2)
  for (const sd of [-1, 1]) w.box(conc, sd * 9, 0, -92, 2, 3.2, .3)   // walls across the alleys either side of the block
  // the fire escape: a steel stair down the end of the building to the street
  stairs(w, m.rust, 5.7, -90.3, 7.5, -106, CY, 0, 'z')
  for (const sd of [5.65, 7.55]) rail(w, m, V(sd, CY, -90.3), V(sd, 0, -106), 1)
  w.box(m.rust, 8.4, 0, -98, .06, CY, 15.6)   // the side cage on the street side
  // the buildings round the rooftops: the tower with the news screen, and the blocks across the alleys
  building(wallB, 10, -26, 24, -58, 34, { win: ['w', 'n'], wy: 0 })
  building(wallA, 10, -60, 22, -96, 22, { win: ['w'] })
  building(wallC, 10, 10, 22, -24, 16, { win: ['w'] })
  building(wallA, -22, 10, -10, -30, 18, { win: ['e'] })
  building(wallB, -22, -32, -10, -66, 15, { win: ['e'] })
  building(wallC, -22, -68, -10, -96, 20, { win: ['e'] })
  // the alleys between: a floor far below so nothing shows the sky through
  slab(w, street, -10, 10, 10, -96, 0, .3, { collide: true })
  // the news screen on the tower: your face, blurred, under WANTED
  const scr = newsScreen(); scr.position.set(9.55, 19.5, -42); scr.rotation.y = -Math.PI / 2; w.add(scr)
  w.box(m.black, 9.68, 14.8, -42, .2, 9.6, 16.6, { collide: false })
  for (const dz of [-6, 6]) w.box(m.metal, 9.8, 14.4, -42 + dz, .3, .2, .2, { collide: false })
  w.lamp(V(6, 19, -42), 0x9ab4ff, 18, 20)
  // the searchlight ledge on the tower and the one on the next block (the lamps themselves are run by the chapter)
  w.box(conc, 9.2, 19.2, -54, 1.6, .2, 2.4, { collide: false }); w.box(m.black, 9.2, 19.4, -54, .5, .5, .6, { collide: false })
  w.box(conc, 9.2, 15.2, -77, 1.6, .2, 2.4, { collide: false }); w.box(m.black, 9.2, 15.4, -77, .5, .5, .6, { collide: false })

  // ------------------------------------------------------------------------------------------ the night market
  const MZ0 = -90, MZ1 = -212
  slab(w, street, -10, MZ0, 10, -186, 0, .3)
  for (const [x0, x1] of [[-10, -2.2], [2.2, 10]]) slab(w, street, x0, -186, x1, -202, 0, .3)
  slab(w, street, -10, -202, 10, MZ1, 0, .3)
  for (const sd of [-1, 1]) w.box(pave, sd * 9, 0, (MZ0 + MZ1) / 2, 2, .14, MZ0 - MZ1, { collide: false })
  // shop blocks either side, each with a lit shopfront, shutters and a sign
  const shops = [['NOODLE', '#c0302a', '#ffe9c0'], ['PHONE · REPAIR', '#1a3a7a', '#e8f0ff'], ['APOTEKA', '#2a7a4a', '#f0fff0'], ['24 · MARKET', '#d8a020', '#201810'], ['KEBAB', '#8a1a1a', '#fff0d0'], ['PAWN', '#3a3a3a', '#f0c060']]
  let si = 0
  for (const sd of [-1, 1]) for (let z = -96; z > -206; z -= 22) {
    const x0 = sd < 0 ? -22 : 10, x1 = sd < 0 ? -10 : 22
    building(rnd() < .5 ? wallA : wallC, x0, z, x1, z - 21, 12 + rnd() * 9, { win: [sd < 0 ? 'e' : 'w'], wy: 3.4 })
    const fx = sd < 0 ? -9.96 : 9.96, rot = sd < 0 ? Math.PI / 2 : -Math.PI / 2
    // shopfront: lit glass, a shutter half down on the next, a sign board above
    w.box(litW[si % 3], fx, .4, z - 6, .04, 2.2, 5, { collide: false }); w.box(m.paintMetal, fx + sd * .02, 1.6, z - 14.5, .05, 1.8, 5.5, { collide: false })
    const [txt, bg, fg] = shops[si++ % shops.length]
    const sg = sign(w, txt, fx - sd * .06, 3.2, z - 6, rot, { bg, fg, w: 4.4, h: 1, size: 52 }); sg.material.emissive = new T.Color(1, 1, 1); sg.material.emissiveMap = sg.material.map; sg.material.emissiveIntensity = 1.6
    glow(w, V(fx - sd * .5, 3.2, z - 6), new T.Color(bg), 1.3)
    w.lamp(V(fx - sd * 1.5, 2.6, z - 6), new T.Color(bg).lerp(new T.Color(0xffffff), .4).getHex(), 6, 10)
  }
  // the stalls down the middle: tables under tarps, crates, string lights between the poles
  const tarps = [0x8a2a24, 0x2a4a7a, 0x3a6a3a, 0xb0802a, 0x5a3a6a].map(c => new T.MeshStandardMaterial({ color: c, roughness: .85, side: T.DoubleSide }))
  const bulbs = []
  for (let z = -116, k = 0; z > -182; z -= 11, k++) {
    const x = (k % 2 ? 3.2 : -3.2) + rr(-.6, .6)
    table(w, m, x, z, rr(-.2, .2)); table(w, m, x, z - 1.3, rr(-.2, .2))
    for (const [dx, dz] of [[-1.1, .6], [1.1, .6], [-1.1, -1.9], [1.1, -1.9]]) w.box(m.metal, x + dx, 0, z + dz, .05, 2.3, .05, { collide: false })
    const tp = new T.Mesh(new T.PlaneGeometry(2.6, 3), tarps[k % 5]); tp.rotation.x = -Math.PI / 2 + .12; tp.position.set(x, 2.35, z - .65); w.add(tp)
    crate(w, m, x + rr(-1.4, 1.4), 0, z - 2.6, .7, rr(0, 3)); if (rnd() < .6) crate(w, m, x - 1.6 * Math.sign(x), 0, z + .8, .8, rr(0, 3))
    for (let i = 0; i < 6; i++) bulbs.push(V(-x * (i / 5) + x * (1 - i / 5) * 1, 2.6 - Math.sin(i / 5 * Math.PI) * .45, z - .65 + rr(-.2, .2)))
  }
  const bm = emissive(0xffd29a, 6)
  for (const p of bulbs) { const b = new T.Mesh(new T.SphereGeometry(.05, 8, 6), bm); b.position.copy(p); w.add(b) }
  for (let i = 0; i < bulbs.length; i += 4) glow(w, bulbs[i], 0xffc080, .5)
  for (let z = -120; z > -182; z -= 22) w.lamp(V(0, 2.4, z), 0xffc890, 7, 12)
  truck(w, m, -6.4, -150, .2)
  barrier(w, m, 5.5, -128, .3, 3); barrier(w, m, -5.8, -170, -.2, 3)
  for (const [x, z] of [[7.2, -112], [7.6, -112.8], [-7.4, -160], [6.8, -176]]) drum(w, m, x, 0, z)
  halberdCrate(w, 6.8, 0, -142, .4); halberdCrate(w, 6.6, .7, -142.2, .5); halberdCrate(w, -7, 0, -131, -.3)
  debris(w, m, [-8, -182, 8, -100], 260, { papers: 50 })
  crowTag(w, -9.95, 2, -186.5, Math.PI / 2, 1.6, true)
  // the end of the street: a big block across it; the metro steps go down in front of it
  building(wallB, -22, -212, 22, -232, 26, { win: ['n'], wy: 3.4 })
  const metro = sign(w, 'M  ·  METRO', 0, 3.4, -185.8, 0, { bg: '#1a3a8a', fg: '#ffffff', w: 3.2, h: .8, size: 56 }); metro.material.emissive = new T.Color(1, 1, 1); metro.material.emissiveMap = metro.material.map; metro.material.emissiveIntensity = 1.4
  for (const sd of [-1, 1]) w.box(m.metal, sd * 1.7, 0, -185.8, .08, 3.4, .08, { collide: false })
  glow(w, V(0, 3.4, -185.6), 0x6a8aff, 1.1)

  // ----------------------------------------------------------------------------------------------- the metro
  const tile = mats.tiles({ a: 0xd4cfbc, b: 0xbcb6a2, tile: .15 })
  // the way down: walls each side, steps, a rail
  stairs(w, conc, -2.1, -186, 2.1, -202, 0, TY, 'z')
  for (const sd of [-1, 1]) { w.box(tile, sd * 2.25, TY, -194, .3, 6.4, 16.4); rail(w, m, V(sd * 2.05, 0, -186), V(sd * 2.05, TY, -202), .95) }
  for (const sd of [-1, 1]) w.box(m.metal, sd * 2.1, 0, -194, .06, 1, 16, { collide: false })
  // the platform hall: floor, ceiling, tiled walls, columns, the track bed, a stranded train
  const PZ0 = -202, PZ1 = -290
  slab(w, mats.floor({ tint: 0x6a665c }), -7, PZ0, 7, PZ1, TY, .3)
  slab(w, mats.ceiling({ tint: 0x6a6a62 }), -7, PZ0, 7, PZ1, -1.2, .3)
  for (const sd of [-1, 1]) w.box(tile, sd * 7.15, TY, (PZ0 + PZ1) / 2, .3, 5, PZ0 - PZ1)
  for (const [x0, x1] of [[-7, -2.2], [2.2, 7]]) { w.box(tile, (x0 + x1) / 2, TY, PZ0 + .15, x1 - x0, 5, .3); w.box(tile, (x0 + x1) / 2, TY, PZ1 - .15, x1 - x0, 5, .3) }
  for (let z = PZ0 - 8; z > PZ1 + 4; z -= 9) w.box(conc, -1.6, TY, z, .6, 4.8, .6)
  // the track side: rails and sleepers, the edge line, a train with its doors open and its lights dead
  for (const x of [2.6, 4.2]) w.box(m.metal, x, TY, (PZ0 + PZ1) / 2, .08, .14, PZ0 - PZ1, { collide: false })
  for (let z = PZ0 - 1; z > PZ1; z -= 1.1) w.box(m.darkwood, 3.4, TY - .01, z, 2.4, .06, .25, { collide: false })
  w.box(new T.MeshStandardMaterial({ color: 0xb89a20, roughness: .6 }), 1.2, TY + .002, (PZ0 + PZ1) / 2, .25, .01, PZ0 - PZ1, { collide: false })
  const trainM = mats.render({ color: 0x7a8a92, peel: .2, brick: 0 })
  for (const [z0, z1] of [[-214, -238], [-240, -264]]) {
    w.box(trainM, 4.6, TY + .3, (z0 + z1) / 2, 3.2, 3.3, z0 - z1)
    for (let z = z0 - 1.5; z > z1 + 1; z -= 2.6) w.box(darkW, 2.98, TY + 1.6, z, .04, 1, 1.6, { collide: false })
    w.box(new T.MeshStandardMaterial({ color: 0xc8302a, roughness: .5 }), 2.97, TY + 1.1, (z0 + z1) / 2, .03, .15, z0 - z1 - .4, { collide: false })
  }
  graffiti(w, (g) => { g.fillStyle = 'rgba(220,220,210,.85)'; g.font = 'bold 70px Arial'; g.fillText('TRAITOR', 8, 150); g.fillStyle = 'rgba(180,20,16,.9)'; g.fillRect(8, 160, 240, 10) }, 2.96, TY + 1.8, -226, -Math.PI / 2, 2.4, 2.4)
  debris(w, m, [-6.5, PZ1 + 1, 1.6, PZ0 - 1], 220, { y: TY, papers: 40 })
  for (const [x, z] of [[-5.2, -220], [-6, -246.6]]) { w.box(m.paintMetal, x, TY, z, 1.6, .45, .5); w.box(m.paintMetal, x, TY + .45, z - .2, 1.6, .5, .08, { collide: false }) }   // benches
  // red emergency lamps, most of them out
  for (let z = PZ0 - 10, k = 0; z > PZ1; z -= 18, k++) { const on = k % 2 === 0; w.box(on ? emissive(0xff2a1a, 5) : m.black, -6.98, TY + 3.4, z, .06, .14, .4, { collide: false }); if (on) { glow(w, V(-6.8, TY + 3.4, z), 0xff3020, .7); w.lamp(V(-6.4, TY + 3.2, z), 0xff3a20, 3.5, 9) } }
  // the way up at the far end
  stairs(w, conc, -2.1, -290, 2.1, -306, TY, 0, 'z')
  for (const sd of [-1, 1]) { w.box(tile, sd * 2.25, TY, -298, .3, 6.4, 16.4); rail(w, m, V(sd * 2.05, TY, -290), V(sd * 2.05, 0, -306), .95) }

  // ------------------------------------------------------------------------------------- the safe-house street
  const SZ0 = -290, SZ1 = -430
  for (const [x0, x1] of [[-16, -2.2], [2.2, 16]]) slab(w, street, x0, SZ0, x1, -306, 0, .3)
  slab(w, street, -16, -306, 16, SZ1, 0, .3)
  for (const sd of [-1, 1]) w.box(pave, sd * 5.4, 0, (SZ0 + SZ1) / 2, 1.2, .14, SZ0 - SZ1, { collide: false })
  building(wallB, -22, -232, 22, -290, 24, { roof: true })   // the block over the platform
  // the safe house: two rooms behind a shopfront that has been papered over
  const HX0 = -16, HX1 = -6, HZ0 = -312, HZ1 = -332, HH = 3.4
  const inner = mats.paint({ lower: 0x4a5a52, upper: 0xb8b0a0, dado: 1.1, storey: HH, peel: .4, brick: .2 })
  w.wall(wallA, 'z', HZ1, HZ0, HX1, 0, HH, .3, [{ at: -322, w: 1.3, y0: 0, y1: 2.2 }, { at: -315.5, w: 1.6, y0: .9, y1: 2.2 }, { at: -328.5, w: 1.6, y0: .9, y1: 2.2 }])
  w.wall(inner, 'z', HZ1, HZ0, HX0, 0, HH, .3)
  w.wall(inner, 'x', HX0, HX1, HZ0, 0, HH, .3); w.wall(inner, 'x', HX0, HX1, HZ1, 0, HH, .3)
  slab(w, mats.ceiling(), HX0, HZ0, HX1, HZ1, HH + .3, .3)
  building(wallA, -22, -306, -6, -312, 14); building(wallC, -22, -332, -6, -360, 16, { win: ['e'], wy: 3.4 })
  w.box(wallA, -11, HH + .3, -322, 10.4, 9, 20.4, { collide: false })   // the floors above
  windows('z', -5.95, -332, -312, HH + .3, HH + 9)
  w.box(mats.floor({ tint: 0x7a7266 }), -11, 0, -322, 10, .02, 20, { collide: false })
  // inside: Nadia's desk of screens against the back wall, cables, a camp bed, boxes of files
  w.box(m.darkwood, -15.1, 0, -320, 1, .76, 3.4)
  const screen = (z, y, c) => { const s = new T.Mesh(new T.PlaneGeometry(.62, .38), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(1.6) })); s.position.set(-15.35, y, z); s.rotation.y = Math.PI / 2; w.add(s); w.box(m.black, -15.42, y - .21, z, .1, .42, .66, { collide: false }) }
  screen(-319.2, 1.15, 0x3a8a5a); screen(-320.5, 1.15, 0x2a5a9a); screen(-319.85, 1.58, 0x6a8aa0)
  w.lamp(V(-14.4, 1.4, -320), 0x8ab0d0, 5, 6); glow(w, V(-15, 1.3, -320), 0x7aa8d0, 1.4)
  w.box(m.black, -14.6, .76, -321.4, .5, .04, .35, { collide: false })   // a laptop
  chair(w, m, -14.2, -320.4, Math.PI / 2)
  w.box(m.cloth, -13, 0, -330.6, 2, .45, .9)
  locker(w, m, -8.4, -331.6, 0, 2, -1)
  for (const [x, z] of [[-15.2, -314], [-14.6, -313.4], [-11, -313]]) crate(w, m, x, 0, z, .6, rr(0, 3))
  w.lamp(V(-11, 3, -320), 0xffd8a8, 6, 9); w.lamp(V(-11, 3, -327), 0xffd8a8, 3, 7)
  // papered-over shop windows: light leaks round the edges
  for (const z of [-315.5, -328.5]) w.box(new T.MeshStandardMaterial({ color: 0xb8a888, roughness: 1, emissive: 0x2a2010, emissiveIntensity: 1 }), -6.02, .9, z, .02, 1.3, 1.5, { collide: false })
  // the rest of the street: shut shops, a van, barriers; the waves come from up there
  building(wallB, 6, -296, 18, -346, 15, { win: ['w'], wy: 3.4 }); building(wallA, 6, -352, 18, -430, 18, { win: ['w'], wy: 3.4 })
  building(wallC, -22, -364, -6, -430, 19, { win: ['e'], wy: 3.4 })
  building(wallB, -22, -430, 22, -440, 20)
  barrier(w, m, -2, -344, .2, 3); barrier(w, m, 2.6, -366, -.3, 3); crate(w, m, -3.6, 0, -356, .9, .3); crate(w, m, 3.8, 0, -380, .8, .6)
  w.box(mats.render({ color: 0xd8d8d2, peel: 0, brick: 0 }), 3, 0, -398, 2.2, 2.4, 5.2); w.box(darkW, 3, 1.4, -395.38, 1.9, .7, .04, { collide: false })
  for (let z = -320; z > -425; z -= 26) { w.box(m.metal, 5.9, 0, z, .14, 7, .14); w.lamp(V(4.8, 6.6, z), 0xffa45a, 22, 20); glow(w, V(4.9, 6.75, z), 0xffa45a, .9) }

  const env = { ...LOOK.night, fog: 0x0a0d12, fogD: .022, hemi: [0x34445e, 0x0c0b09, .36], sun: [0x8ea4cc, .3, [-.35, 1, .25]], ex: 1.85, exIn: 1.9, wet: .95, bloom: .6, bloomT: 1.5, motes: [0xc8d0ff, .1] }
  return {
    title: 'The City', night: true, env, amb: 'amb-rain', fade: true,
    sky: sky(true),
    spawn: { p: V(0, RY, 4), yaw: 0 },
    // underground and inside the safe house count as inside
    zone: p => p.y < -2 || (p.x < HX1 && p.x > HX0 && p.z < HZ0 && p.z > HZ1),
    enemies: [
      // the Brigade on the roofs, with torches
      { p: V(-3, RY, -31), yaw: 0, group: 1, torch: true, patrol: [V(-3, RY, -30), V(4, RY, -48)] },
      { p: V(5.6, RY, -40), yaw: Math.PI / 2, group: 1, idle: 'radio' },
      { p: V(-5.2, CY, -64), yaw: Math.PI, group: 1, crouch: true, torch: true },
      { p: V(2, CY, -74), yaw: Math.PI, group: 1, torch: true, patrol: [V(2, CY, -72), V(-4, CY, -86)] },
      // Halberd in the market
      { p: V(-4.2, 0, -124), yaw: Math.PI, group: 2, faction: 'halberd', crouch: true },
      { p: V(5.2, 0, -137), yaw: Math.PI, group: 2, faction: 'halberd', look: 'scout' },
      { p: V(-6.4, 0, -152), yaw: Math.PI * .8, group: 2, faction: 'halberd', idle: 'radio', look: 'officer' },
      { p: V(2.8, 0, -162), yaw: Math.PI, group: 2, faction: 'halberd', patrol: [V(2.8, 0, -158), V(-1, 0, -176)] },
      { p: V(-2.2, 0, -172), yaw: Math.PI, group: 2, faction: 'halberd', crouch: true },
      { p: V(6, 0, -180), yaw: Math.PI, group: 2, faction: 'halberd', rush: true },
      // Halberd in the tunnel, goggles down
      { p: V(-3.6, TY, -222), yaw: Math.PI, group: 3, faction: 'halberd', crouch: true },
      { p: V(0, TY, -240), yaw: Math.PI, group: 3, faction: 'halberd', patrol: [V(0, TY, -232), V(0, TY, -268)], look: 'scout' },
      { p: V(-4.4, TY, -258), yaw: Math.PI * .9, group: 3, faction: 'halberd' },
      { p: V(1.4, TY, -278), yaw: Math.PI, group: 3, faction: 'halberd', crouch: true, look: 'officer' },
    ],
    objectives: [
      { id: 'roofs', text: 'Cross the rooftops', reach: [5.4, -90, 7.8, -86.5], y: CY },
      { id: 'down', text: 'Climb down to the street', reach: [4, -111, 9.6, -105] },
      { id: 'market', text: 'Get through the night market', clear: [2] },
      { id: 'metro', text: 'Go down into the metro', reach: [-2.2, -205, 2.2, -199], y: TY },
      { id: 'tunnel', text: 'Get through the tunnel', clear: [3] },
      { id: 'up', text: 'Climb up to the street', reach: [-2.2, -310, 2.2, -305] },
      { id: 'house', text: 'Get to the safe house', reach: [-8.6, -324, -5.4, -320] },
      { id: 'hold', text: 'Keep them off the door', cond: () => false },
    ],
  }
}
export const meta = { title: 'The City', blurb: 'Rooftops, the night market, the metro', times: ['night'], hidden: true }

// the news on the big screen: BREAKING, a blurred photo, WANTED, a ticker
function newsScreen() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 576; const g = c.getContext('2d')
  const gr = g.createLinearGradient(0, 0, 0, 576); gr.addColorStop(0, '#0a1a3a'); gr.addColorStop(1, '#04081a'); g.fillStyle = gr; g.fillRect(0, 0, 1024, 576)
  g.fillStyle = '#c01818'; g.fillRect(0, 40, 1024, 80); g.fillStyle = '#fff'; g.font = 'bold 64px Arial'; g.fillText('BREAKING NEWS', 36, 102)
  // the photo: an ID shot, face pixelated
  g.fillStyle = '#2a3a4a'; g.fillRect(48, 150, 300, 330)
  for (let y = 0; y < 11; y++) for (let x = 0; x < 10; x++) { const d = Math.hypot(x - 4.5, y - 4.2); const v = d < 3.4 ? 120 + Math.random() * 60 : d < 4.6 ? 60 + Math.random() * 40 : 40; g.fillStyle = `rgb(${v * .9 | 0},${v * .8 | 0},${v * .72 | 0})`; g.fillRect(48 + x * 30, 150 + y * 30, 30, 30) }
  g.fillStyle = '#1a2026'; g.fillRect(48, 400, 300, 80)
  g.fillStyle = '#fff'; g.font = 'bold 92px Arial'; g.fillText('WANTED', 390, 240)
  g.font = 'bold 50px Arial'; g.fillStyle = '#e8e4d8'; g.fillText('OFFICER  MATTHEWS', 392, 310)
  g.font = '36px Arial'; g.fillStyle = '#a8b4c4'; g.fillText('Two members of his own unit dead', 392, 370); g.fillText('Armed and dangerous', 392, 420)
  g.fillStyle = '#d8a020'; g.fillRect(0, 500, 1024, 76); g.fillStyle = '#111'; g.font = 'bold 40px Arial'; g.fillText('DO NOT APPROACH  ·  CALL 112  ·  REWARD OFFERED  ·  DO NOT APPROACH', 20, 552)
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace
  const ms = new T.Mesh(new T.PlaneGeometry(16, 9), new T.MeshBasicMaterial({ map: t, fog: false })); ms.material.color.setScalar(1.35)
  return ms
}
