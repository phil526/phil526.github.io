// FIRST STERLING BANK: a night-time armed robbery gone wrong. The power has been cut, the street is full of patrol
// cars and the robbers are holding staff and customers on two floors. The team comes in from the roof:
//   roof (y 8.4)  ->  stair hut  ->  first floor offices (y 4.2), boardroom hostages (room A)
//   ->  glass doors onto the mezzanine  ->  grand stair down into the banking hall (y 0), hall hostages (room B)
//   ->  steel door behind the hall  ->  stairs down to the basement (y -4.2), deposit boxes, the vault.
// Every stage sits further along -z than the one before, so stairs and doors are always ahead (no doubling back).
import * as T from 'three'
import { V, kitMats, window_, glow, rnd, streetLamp, sign } from '../kit.js'
import { prop, emissive, surface, tex as mtex } from '../mats.js'
import { slab, stairs, mats } from './common.js'
import { sr } from './srprops.js'
import {
  bankMats, put, foot, tellerLine, monitor, officeChair, deskOffice, fileCabinet, queuePosts, islandDesk, atm, plant,
  bench, boardTable, cashStack, duffel, depositWall, vaultDoor, drillRig, ceilingGrid, exitSign, workLight, bookcase, bin, frame, bulkhead, cctv,
  airHandler, duct, roofVent, waterTank, policeCar,
} from './bankprops.js'

export const Y = { roof: 8.4, first: 4.2, hall: 0, base: -4.2 }
const X = 12

export function build(w, opts) {
  rnd.seed(911)
  const m = kitMats(), M = bankMats()
  const box = (wd, h, d, ox = 0, oy = 0, oz = 0) => { const g = new T.BoxGeometry(wd, h, d); g.translate(ox, oy + h / 2, oz); return g }
  const cyl = (r0, r1, h, seg = 12) => new T.CylinderGeometry(r0, r1, h, seg)

  // ------------------------------------------------------------------------------------ materials
  // clean, kept-up surfaces: a bank, not a ruin (low grime, no peeling paint or bare brick)
  const paint = (lower, upper, dado, o = {}) => surface({ kind: 0, base: 'wall.plaster-white', bump: 'wall.plaster-white', lower, upper, dado, peel: 0, brick: 0, stain: o.stain ?? .05, dirt: o.dirt ?? .12, det: o.det ?? .1, scale: 1.6, storey: o.storey ?? 3.3, floor: o.floor ?? 0 })
  const flr = (base, tint, scale, o = {}) => surface({ kind: 2, base, bump: base, tint, scale, dirt: o.dirt ?? .25, det: o.det ?? .35, rough: o.rough ?? .7 })
  const facade = prop(0xb9b0a0, { base: 'wall.stone', rough: .8, scale: 1.4, stain: .6 })
  // photographed CC0 finishes from ambientCG: tinted plaster, carpet, marble, terrazzo, ceiling tiles, concrete
  const clean = (base, o = {}) => surface({ kind: 7, base, bump: base, tile: o.tint ? 1 : 0, tileA: o.tint ?? o.col ?? 0xffffff, lower: o.lower ?? 0, upper: o.upper ?? 0, dado: o.dado ?? 0,
    storey: o.storey ?? 3.3, floor: o.floor ?? 0, scale: o.scale ?? 2.5, rough: o.rough ?? .9, dirt: o.dirt ?? .5, det: o.bump ?? 1, peel: 0, brick: 0, stain: 0 })
  const wallP = (lower, upper, dado, o = {}) => clean('acg.paint', { tint: upper, lower, upper, dado, scale: 2.2, bump: .3, ...o })
  const officeWall = wallP(0x5a5f5b, 0xb4b1a6, 1.0, { floor: Y.first, storey: 3.0 })
  const boardWall = wallP(0x3d2b20, 0xb8ad98, 1.0, { floor: Y.first, storey: 3.0 })
  const hallWall = wallP(0x6d5e4c, 0xbfb6a2, 1.3, { storey: 8.4 })
  const baseWall = wallP(0x484d4b, 0xa9aba3, 1.2, { dirt: 1, floor: Y.base, storey: 3.4 })
  const vaultWall = clean('acg.concrete', { col: 0xb4b4ae, scale: 3, rough: .8 })
  const ceil = clean('acg.ceiling', { col: 0xd6d2c8, scale: 3.6, rough: .95, dirt: 0 })
  const plasterCeil = clean('acg.paint', { tint: 0xc9c3b4, scale: 3, dirt: 0, bump: .3 })
  const carpet = clean('acg.carpet', { tint: 0x454c56, scale: 1.4, rough: 1 })
  const boardCarpet = clean('acg.carpet', { tint: 0x5a302a, scale: 1.4, rough: 1 })
  const vinyl = clean('acg.marble', { col: 0xc8c2b8, scale: 3.2, rough: .4, dirt: .6 })
  const marbleF = clean('acg.marble-check', { col: 0xe0ddd6, scale: 4.8, rough: .35, dirt: .4 })
  const baseFloor = clean('acg.concrete-tile', { col: 0xbdbab2, scale: 6, rough: .75, dirt: .8 })
  const conc = mats.floor({ tint: 0x6f6c66 })
  const roofDeck = M.gravel
  const street = mats.asphalt({ tint: 0x3d3d3f, dirt: .5 })
  const pave = prop(0x77746c, { base: 'floor.concrete', rough: .9, scale: 1.2, stain: .8 })

  // ===================================================================================== THE ROOF
  const YR = Y.roof, Y1 = Y.first, H1 = 3.8
  // deck, with the stair opening x ±1.5, z -21..-28.4
  slab(w, roofDeck, -X, -4, X, -21, YR, .4); slab(w, roofDeck, -X, -28.4, X, -45, YR, .4)
  slab(w, roofDeck, -X, -21, -1.5, -28.4, YR, .4); slab(w, roofDeck, 1.5, -21, X, -28.4, YR, .4)
  // facade walls of the office block, ground to parapet (only the first floor is used inside)
  for (const sd of [-1, 1]) {
    const holes = []
    for (let z = -32.2; z > -44; z -= 3.2) holes.push({ at: z, w: 1.8, y0: Y1 + .9, y1: Y1 + 3.0 })
    w.wall(facade, 'z', -45, -4, sd * X, 0, YR + 1.1, .4, holes)
    for (const h of holes) window_(w, m, 'z', h.at, sd * (X - .02), h.y0, h.w, h.y1 - h.y0, { frame: M.darkSteel })
  }
  w.wall(facade, 'x', -X, X, -4, 0, YR + 1.1, .4)
  // the hall's roof beyond is higher: a parapet you can't climb, with the glass lantern of the hall rising behind it
  w.wall(facade, 'x', -X, X, -45, YR, 1.9, .4)
  // coping on the parapets
  for (const sd of [-1, 1]) w.box(M.darkSteel, sd * X, YR + 1.1, -24.5, .55, .06, 41, { collide: false })
  w.box(M.darkSteel, 0, YR + 1.1, -4, 2 * X + .5, .06, .55, { collide: false })
  // tar seams and flashing on the deck
  for (let z = -8; z > -44; z -= 4) w.box(M.tar, 0, YR, z, 2 * X - .6, .012, .1, { collide: false })
  // plant: two air handlers, ducts into the roof, vents, a water tank, a satellite dish, cable trays
  airHandler(w, -6.5, YR, -11, 0, 3.4)
  airHandler(w, 6.8, YR, -15, Math.PI / 2, 3)
  duct(w, [-6.5, -12], [-6.5, -18.5], YR + .9, .55); duct(w, [-6.5, -18.5], [-2.3, -18.5], YR + .9, .55)
  w.box(M.hvac, -2.3, YR, -18.5, .7, 1.2, .7)
  duct(w, [6.8, -16.8], [6.8, -24], YR + .45, .45)
  for (const [x, z] of [[-9.5, -6.5], [9.6, -7.2], [-9.8, -25], [4.2, -33], [-4.5, -37.5], [9.2, -41], [-10, -42]]) roofVent(w, x, YR, z)
  waterTank(w, 7.6, YR, -36.5)
  { // satellite dish on a tripod
    const dm = M.carWhite, g = new T.SphereGeometry(.6, 20, 8, 0, Math.PI * 2, 0, .6); g.rotateX(-1.1); put(w, dm, g, -8.8, YR + 1.4, -31.5, .6)
    for (let i = 0; i < 3; i++) { const l = cyl(.025, .025, 1.5, 6); l.translate(0, .75, 0); l.rotateX(.25); l.rotateY(i * 2.1); put(w, M.darkSteel, l, -8.8, YR, -31.5) }
    foot(w, -8.8, YR, -31.5, 1, 1.6, 1)
  }
  for (let z = -9; z > -43; z -= 1.6) w.box(M.darkSteel, -11.2, YR + .25, z, .32, .06, .9, { collide: false })   // cable tray on stands
  w.box(M.darkSteel, -11.2, YR, -26, .06, .25, 34, { collide: false })
  // where the team came in: a fast rope still hanging over the front parapet from the helicopter
  { const g = cyl(.025, .025, 9.5, 6); g.translate(0, -4.75 + YR + 1.15, 0); put(w, M.tar, g, 1.8, 0, -3.75)
    const c = new T.TorusGeometry(.32, .06, 6, 16); c.rotateX(Math.PI / 2); put(w, M.tar, c, 1.6, YR + .06, -4.8)
    const c2 = c.clone(); c2.scale(.8, 1, .8); put(w, M.tar, c2, 1.65, YR + .14, -4.85) }
  // the stair hut: grey painted block walls, a steel door, a caged bulb over it
  const hutWall = prop(0x6a6c68, { base: 'wall.concrete', rough: .85, scale: 1.1, stain: .7 })
  w.wall(hutWall, 'x', -1.7, 1.7, -19.4, YR, 2.7, .25, [{ at: 0, w: 1.1, y0: 0, y1: 2.15 }])
  w.wall(hutWall, 'z', -28.6, -19.4, -1.7, Y1, YR + 2.7 - Y1, .25)
  w.wall(hutWall, 'z', -28.6, -19.4, 1.7, Y1, YR + 2.7 - Y1, .25)
  w.box(hutWall, 0, YR, -28.6, 3.65, 2.7, .25)
  slab(w, M.tar, -1.85, -19.2, 1.85, -28.8, YR + 2.95, .25)
  const hutLamp = bulkhead(w, 0, YR + 2.35, -19.28, Math.PI, 3.5)
  // sodium wall packs on the parapets light the deck a dirty orange; the moon does the rest
  for (const [x, z, r] of [[-11.75, -13, -Math.PI / 2], [11.75, -27, Math.PI / 2], [-11.75, -36, -Math.PI / 2], [4.5, -44.75, Math.PI]]) {
    const l = bulkhead(w, x, YR + (z < -44 ? 1.5 : .8), z, r, 2.4); l.color.set(0xffb26a)
  }
  sign(w, 'ROOF ACCESS', .9, YR + 1.75, -19.26, 0, { w: .44, h: .2, size: 34, bg: '#c9c2a8' })
  // stairs down to the first floor landing
  stairs(w, conc, -1.45, -21, 1.45, -28.4, YR, Y1, 'z')
  for (const sd of [-1, 1]) { const a = V(sd * 1.42, YR + .9, -21), b = V(sd * 1.42, Y1 + .9, -28.4), L = a.distanceTo(b), r = cyl(.022, .022, L, 6); r.translate(0, L / 2, 0); r.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())); r.translate(a.x, a.y, a.z); w.batch(M.darkSteel, r) }
  bulkhead(w, -1.55, Y1 + 3.2, -27.5, -Math.PI / 2, 1.8)

  // ===================================================================================== FIRST FLOOR
  slab(w, vinyl, -1.45, -28.4, 1.45, -30.4, Y1, .3)
  slab(w, vinyl, -1.4, -30.4, 1.4, -45, Y1, .3)
  slab(w, carpet, -X, -30.4, -1.4, -36, Y1, .3)
  slab(w, boardCarpet, -X, -36, -1.4, -45, Y1, .3)
  slab(w, carpet, 1.4, -30.4, X, -45, Y1, .3)
  // front wall with the landing door, corridor walls, room walls
  w.wall(officeWall, 'x', -X, X, -30.4, Y1, H1, .2, [{ at: 0, w: 1.1, y0: 0, y1: 2.15 }])
  w.wall(officeWall, 'z', -45, -30.4, -1.4, Y1, H1, .15, [
    { at: -33.4, w: 1.0, y0: 0, y1: 2.15 },
    { at: -38.2, w: 3.0, y0: .95, y1: 2.6 }, { at: -40.5, w: 1.0, y0: 0, y1: 2.15 }, { at: -42.75, w: 3.1, y0: .95, y1: 2.6 },
  ])
  w.wall(officeWall, 'z', -45, -30.4, 1.4, Y1, H1, .15, [{ at: -33.6, w: 2.6, y0: 0, y1: 2.6, open: true }, { at: -42, w: 1.0, y0: 0, y1: 2.15 }])
  w.wall(boardWall, 'x', -X, -1.4, -36, Y1, H1, .15)
  w.wall(officeWall, 'x', 1.4, X, -38, Y1, H1, .15)
  // the boardroom's glass wall: panes you can see (and shoot) through, mullions, a frosted band at eye height
  const glassRun = (z0, z1) => {
    const n = Math.max(1, Math.round(Math.abs(z1 - z0) / 1.1)), L = (z1 - z0) / n
    for (let i = 0; i < n; i++) {
      const zc = z0 + L * (i + .5), ph = 2.6 - .95
      const g = new T.Mesh(new T.PlaneGeometry(Math.abs(L) - .04, ph), m.glass); g.position.set(-1.4, Y1 + .95 + ph / 2, zc); g.rotation.y = Math.PI / 2; w.add(g); w.windows.push(g)
      w.box(M.steel, -1.4, Y1 + .95, z0 + L * i, .06, ph, .04, { collide: false })
    }
    w.box(M.steel, -1.4, Y1 + .95, z1, .06, 2.6 - .95, .04, { collide: false })
    w.box(M.frosted, -1.4, Y1 + 1.45, (z0 + z1) / 2, .012, .12, Math.abs(z1 - z0), { collide: false })
  }
  glassRun(-36.7, -39.7); glassRun(-41.2, -44.3)
  // ceilings: suspended grid in every room, panels dead (the power is off)
  slab(w, ceil, -X, -28.4, X, -45, YR - .4 + .05, .05)
  ceilingGrid(w, -X + .1, -30.5, -1.5, -35.9, Y1 + 3.0)
  ceilingGrid(w, -X + .1, -36.1, -1.5, -44.9, Y1 + 3.0)
  ceilingGrid(w, 1.5, -30.5, X - .1, -37.9, Y1 + 3.0)
  ceilingGrid(w, 1.5, -38.1, X - .1, -44.9, Y1 + 3.0)
  ceilingGrid(w, -1.35, -30.5, 1.35, -44.9, Y1 + 2.8)
  // skirting everywhere
  for (const [x0, z0, x1, z1] of [[-X + .2, -30.5, -1.5, -30.5], [1.5, -30.5, X - .2, -30.5]]) w.box(M.plastic, (x0 + x1) / 2, Y1, z0 - .02, Math.abs(x1 - x0), .1, .02, { collide: false })

  // --- corridor: noticeboard, fire extinguisher point, the emergency lights and exit sign over the glass doors
  w.box(M.oakDesk, 1.3, Y1 + 1.2, -36.5, .03, .9, 1.4, { collide: false })
  for (let i = 0; i < 6; i++) w.box(M.paperWhite, 1.27, Y1 + 1.3 + (i % 2) * .35, -36.0 - (i >> 1) * .42, .01, .28, .21, { collide: false })
  bulkhead(w, 0, Y1 + 2.75, -31.0, 0, .9)
  bulkhead(w, 0, Y1 + 2.75, -40.0, 0, .7)
  exitSign(w, 0, Y1 + 2.65, -44.8, 0)
  cctv(w, 1.1, Y1 + 2.78, -31.3)
  papers(w, -1.2, -31, 1.2, -44.5, Y1, 14)
  // lived in: skirting both sides, sockets, a fire extinguisher on its bracket, a fire action notice, door
  // plates, a chair someone dragged out and left, a cleaner's wet-floor sign
  for (const sx of [-1.38, 1.38]) w.box(M.plastic, sx, Y1, -37.7, .02, .1, 14.4, { collide: false })
  for (const [sx, z] of [[-1.38, -32.2], [1.38, -35.0], [-1.38, -41.6], [1.38, -43.4]]) w.box(M.beige, sx, Y1 + .3, z, .02, .08, .12, { collide: false })
  w.box(M.belt, 1.3, Y1 + .55, -38.6, .16, .5, .16, { collide: false }); w.box(M.black, 1.3, Y1 + 1.05, -38.6, .06, .1, .06, { collide: false })
  w.box(M.darkSteel, 1.37, Y1 + .5, -38.6, .02, .7, .22, { collide: false })
  sign(w, 'FIRE ACTION', 1.36, Y1 + 1.45, -38.6, -Math.PI / 2, { w: .26, h: .34, size: 18, bg: '#1d4f8f', fg: '#e8eef8' })
  sign(w, 'MANAGER', -1.36, Y1 + 1.75, -33.4, Math.PI / 2, { w: .3, h: .09, size: 26, bg: '#2a2622', fg: '#c9b27a' })
  sign(w, 'OFFICE 1A', 1.36, Y1 + 1.75, -42.0, -Math.PI / 2, { w: .3, h: .09, size: 26, bg: '#2a2622', fg: '#c9b27a' })
  officeChair(w, -.7, Y1, -37.2, 2.2, true)
  if (!sr(w, 'wetsign', .8, Y1, -43.5, .6)) { const g = new T.ConeGeometry(.2, .62, 4, 1, true); g.translate(0, .31, 0); put(w, prop(0xc9a21a, { rough: .45 }), g, .8, Y1, -43.5) }

  // --- manager's office (west, front): exec desk, cabinets, a safe hauled open, papers everywhere
  deskOffice(w, -7, Y1, -33.6, Math.PI / 2, { len: 2.0, mat: M.walnut, monitor: true, on: true, chair: true })
  fileCabinet(w, -11.55, Y1, -31.3, Math.PI / 2, 4, 2); fileCabinet(w, -11.55, Y1, -32.0, Math.PI / 2, 4)
  fileCabinet(w, -2.0, Y1, -35.45, Math.PI, 4, 1)
  plant(w, -11.4, Y1, -35.4, .9)
  w.box(M.darkSteel, -4.2, Y1, -30.9, .8, 1.0, .7)   // floor safe, door open
  w.box(M.darkSteel, -3.62, Y1 + .05, -30.65, .04, .9, .68, { rot: -.9, collide: false })
  cashStack(w, -4.0, Y1 + 1.0, -30.9, .4, 2)
  papers(w, -11, -31, -2, -35.5, Y1, 18)
  // the rest of a manager's office: visitor chairs, a bookcase, a bin kicked over, pictures, a coat stand
  officeChair(w, -5.7, Y1, -33.1, -Math.PI / 2); officeChair(w, -5.6, Y1, -34.3, -Math.PI / 2 - .5, true)
  bookcase(w, -8.6, Y1, -30.75, Math.PI, 1.8, 2.0); bookcase(w, -10.4, Y1, -30.75, Math.PI, 1.4, 2.0)
  bin(w, -6.2, Y1, -35.1, true); bin(w, -2.6, Y1, -31.0)
  frame(w, -11.88, Y1 + 1.75, -34.0, Math.PI / 2, 1.0, .7, 0x4a5e6a); frame(w, -6.0, Y1 + 1.8, -35.88, 0, .6, .45, 0x6a5a40)
  { const g = cyl(.02, .02, 1.75); g.translate(0, .875, 0); put(w, M.black, g, -2.4, Y1, -35.0); for (let i = 0; i < 4; i++) { const h = cyl(.008, .008, .2); h.rotateZ(.9); h.rotateY(i * 1.57); put(w, M.black, h, -2.4, Y1 + 1.62, -35.0) } }
  w.box(M.fabricBlue, -7.4, Y1 + .005, -33.6, 3.2, .01, 2.2, { collide: false })   // rug under the desk
  { const lamp = w.lamp(V(-7, Y1 + 1.2, -33.0), 0x5f8fd8, .5, 3.2) }

  // --- boardroom (west, back): HOSTAGE ROOM A. Long table, chairs knocked about, a dead TV, the credenza
  boardTable(w, -6.8, Y1, -40.3, 5.4, 0)
  w.box(M.walnut, -6.8, Y1, -36.4, 3.6, .8, .5)   // credenza
  w.box(M.screenOff, -6.8, Y1 + 1.3, -36.1, 2.0, 1.15, .06, { collide: false })
  plant(w, -11.3, Y1, -36.7, 1); plant(w, -11.3, Y1, -44.3, 1)
  w.box(M.paperWhite, -6.2, Y1 + .78, -40.5, .3, .01, .22, { rot: .3, collide: false })
  for (let i = 0; i < 5; i++) w.box(M.plastic, -8.6 + i * .9, Y1 + .78, -39.9 + (i % 2) * .5, .06, .2, .06, { collide: false })   // bottles of water
  // zip ties and a roll of tape on the floor by the hostages
  { const g = new T.TorusGeometry(.06, .02, 6, 12); g.rotateX(Math.PI / 2); put(w, M.tar, g, -8.6, Y1 + .02, -42.9) }
  sign(w, 'BOARDROOM', -1.32, Y1 + 2.4, -40.5, Math.PI / 2, { w: .5, h: .14, size: 40, bg: '#2a2622', fg: '#c9b27a' })
  bulkhead(w, -11.85, Y1 + 2.7, -40.3, -Math.PI / 2, 1.4)

  // --- open-plan office (east, front): two banks of desks, monitors left on the UPS, a printer, a water cooler
  for (const [x, z, r] of [[4.2, -32.2, 0], [4.2, -34.0, Math.PI], [7.4, -32.2, 0], [7.4, -34.0, Math.PI], [10.3, -32.2, 0], [10.3, -34.0, Math.PI], [5.4, -36.6, 0], [8.8, -36.6, 0]]) {
    deskOffice(w, x, Y1, z, r, { len: 1.5, mat: M.laminate, monitor: true, on: rnd() < .5, chair: true, tipped: rnd() < .2 })
  }
  for (const x of [5.8, 9.0]) w.box(M.fabricGrey, x, Y1, -33.1, .05, 1.25, 3.2)   // screens between the desks
  w.box(M.beige, 11.5, Y1, -37.4, .7, 1.0, .6)   // printer
  w.box(M.steel, 11.6, Y1, -30.95, .32, 1.05, .32)   // water cooler
  { const g = cyl(.14, .14, .4, 14); put(w, new T.MeshStandardMaterial({ color: 0x6fa8c8, roughness: .1, transparent: true, opacity: .55 }), g.translate(0, 1.25, 0), 11.6, Y1, -30.95) }
  papers(w, 2, -30.8, 11.5, -37.6, Y1, 16)
  bulkhead(w, 11.85, Y1 + 2.7, -34.5, Math.PI / 2, 1.6)

  // --- records / staff room (east, back): shelving, a kitchenette, a table where the coffee went cold
  for (let x = 3.2; x < 10.5; x += 2.2) for (const z of [-40.2, -42.6]) { w.box(M.darkSteel, x, Y1, z, 1.8, 2.1, .45); for (let k = 0; k < 4; k++) w.box(M.beige, x, Y1 + .3 + k * .48, z, 1.7, .32, .4, { collide: false }) }
  w.box(M.laminate, 11.5, Y1, -41.5, .6, .9, 3.0); w.box(M.steel, 11.5, Y1 + .9, -42.4, .5, .02, .4, { collide: false })   // counter + sink
  w.box(M.carWhite, 11.45, Y1, -43.9, .65, 1.8, .65)   // fridge
  w.box(M.laminate, 6.5, Y1, -44.2, 1.2, .74, .7); officeChair(w, 6.0, Y1, -43.6, 2.6); officeChair(w, 7.2, Y1, -43.7, .3, true)
  bulkhead(w, 1.55, Y1 + 2.7, -43.6, Math.PI / 2, 1.2)

  // --- the glass front onto the mezzanine: storefront glazing and a pair of glass doors standing open
  const storefront = (x0, x1) => {
    const n = Math.round(Math.abs(x1 - x0) / 1.5), L = (x1 - x0) / n
    for (let i = 0; i < n; i++) {
      const g = new T.Mesh(new T.PlaneGeometry(Math.abs(L) - .05, 2.45), m.glass); g.position.set(x0 + L * (i + .5), Y1 + .15 + 1.225, -45); w.add(g); w.windows.push(g)
      w.box(M.darkSteel, x0 + L * i, Y1, -45, .06, 2.65, .1, { collide: false })
    }
    w.box(M.darkSteel, x1, Y1, -45, .06, 2.65, .1, { collide: false })
    w.box(M.darkSteel, (x0 + x1) / 2, Y1, -45, Math.abs(x1 - x0), .15, .12)
    w.solid(Math.min(x0, x1), Y1, -45.05, Math.max(x0, x1), Y1 + 2.6, -44.95, true)
  }
  w.wall(officeWall, 'x', -X, X, -45, Y1 + 2.6, YR - Y1 - 2.6, .2)
  w.box(officeWall, -X + .7, Y1, -45, 1.4, 2.6, .2); w.box(officeWall, X - .7, Y1, -45, 1.4, 2.6, .2)
  storefront(-X + 1.4, -1.6); storefront(1.6, X - 1.4)
  for (const sd of [-1, 1]) {   // the door leaves, pushed wide
    const g = new T.Group(); g.position.set(sd * 1.6, Y1, -45); g.rotation.y = sd * 1.25; w.add(g)
    const fr = new T.Mesh(new T.BoxGeometry(1.5, 2.45, .05), M.darkSteel); fr.position.set(-sd * .75, 1.225, 0); g.add(fr)
    const gl = new T.Mesh(new T.PlaneGeometry(1.36, 2.3), m.glass); gl.position.set(-sd * .75, 1.225, .03); g.add(gl)
    const h = new T.Mesh(new T.BoxGeometry(.03, .9, .03), M.brass); h.position.set(-sd * 1.35, 1.1, .08); g.add(h)
  }
  sign(w, 'FIRST STERLING', 0, Y1 + 3.0, -44.88, 0, { w: 2.2, h: .3, size: 36, bg: '#1d1b19', fg: '#c7a865' })

  // ===================================================================================== MEZZANINE + GRAND STAIR
  slab(w, marbleF, -X, -45, X, -49.5, Y1, .5)
  // glass balustrade with a brass rail, either side of the stair head
  const balustrade = (x0, x1, z, y) => {
    const g = new T.Mesh(new T.PlaneGeometry(Math.abs(x1 - x0), .95), M.glass); g.position.set((x0 + x1) / 2, y + .5, z); w.add(g)
    w.box(M.brass, (x0 + x1) / 2, y + 1.0, z, Math.abs(x1 - x0), .05, .07, { collide: false })
    w.box(M.brass, (x0 + x1) / 2, y, z, Math.abs(x1 - x0), .06, .1, { collide: false })
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1) + .01; x += 1.5) w.box(M.brass, x, y, z, .04, 1.0, .04, { collide: false })
    w.solid(Math.min(x0, x1), y, z - .05, Math.max(x0, x1), y + 1.05, z + .05, true)
  }
  balustrade(-X, -2.05, -49.5, Y1); balustrade(2.05, X, -49.5, Y1)
  // the stair: wide marble flight with brass-capped glass sides
  stairs(w, flr('floor.terrazzo', 0x6e6e6a, 1.1, { rough: .4, dirt: .3, det: .3 }), -2, -49.5, 2, -56, Y1, 0, 'z')
  for (const sd of [-1, 1]) {
    const a = V(sd * 2.05, Y1 + 1.0, -49.5), b = V(sd * 2.05, 1.0, -56), L = a.distanceTo(b), r = cyl(.03, .03, L, 8)
    r.translate(0, L / 2, 0); r.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())); r.translate(a.x, a.y, a.z); w.batch(M.brass, r)
    const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(6.5, -Y1); sh.lineTo(6.5, -Y1 + .95); sh.lineTo(0, .95); sh.closePath()
    const gg = new T.ShapeGeometry(sh); gg.rotateY(-Math.PI / 2); gg.translate(sd * 2.05, Y1, -49.5); const gm = new T.Mesh(gg, M.glass); w.add(gm)
    w.solid(sd * 2.05 - .05, 0, -56, sd * 2.05 + .05, Y1 + 1, -49.5, true)
  }
  // waiting area up here: a sofa, a low table, plants
  for (const x of [-9.5, 8.5]) { w.box(M.leather, x, Y1, -46.0, 2.2, .45, .8); w.box(M.leather, x, Y1 + .45, -45.65, 2.2, .45, .15, { collide: false }) }
  w.box(M.walnut, -9.5, Y1, -47.3, 1.2, .4, .6)
  plant(w, -4, Y1, -45.6, 1.1); plant(w, 4, Y1, -45.6, 1.1)
  bulkhead(w, -11.85, Y1 + 2.8, -47.2, -Math.PI / 2, 1.6)

  // ===================================================================================== BANKING HALL
  const HH = 8.4
  slab(w, marbleF, -X, -45, X, -74, 0, .3)
  slab(w, plasterCeil, -X, -49.5, X, -74, HH + .3, .3)
  slab(w, ceil, -X, -45, X, -49.5, Y1 - .5, .05)    // underside of the mezzanine
  // coffered ceiling: deep beams on a 3 m grid, a dead brass chandelier in each bay
  for (let x = -9; x <= 9; x += 6) w.box(hallWall, x, HH - .45, -61.75, .5, .45, 24.5, { collide: false })
  for (let z = -52.5; z >= -71.5; z -= 4.75) w.box(hallWall, 0, HH - .45, z, 2 * X, .45, .5, { collide: false })
  for (const x of [-6, 0, 6]) for (const z of [-55, -64.5]) {
    const st = cyl(.015, .015, 1.4, 4); put(w, M.brass, st.translate(0, .7, 0), x, HH - 1.4, z)
    const ring = new T.TorusGeometry(.55, .03, 6, 24); ring.rotateX(Math.PI / 2); put(w, M.brass, ring, x, HH - 1.45, z)
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, gl = new T.SphereGeometry(.07, 8, 6); put(w, M.frosted, gl, x + Math.cos(a) * .55, HH - 1.38, z + Math.sin(a) * .55) }
  }
  // west wall: the street facade with tall windows and the chained front doors
  const winZ = [-52.2, -56.6, -65.4, -69.8]
  w.wall(facade, 'z', -74, -45, -X, 0, HH + 1.2, .5, [
    ...winZ.map(z => ({ at: z, w: 2.2, y0: 1.0, y1: 6.4 })), { at: -61, w: 2.8, y0: 0, y1: 3.4, open: true }, { at: -47.25, w: 2.4, y0: Y1 + .9, y1: Y1 + 3.0 },
  ])
  for (const z of winZ) window_(w, m, 'z', z, -X + .05, 1.0, 2.2, 5.4, { frame: M.darkSteel, depth: .16 })
  window_(w, m, 'z', -47.25, -X + .05, Y1 + .9, 2.4, 2.1, { frame: M.darkSteel })
  // the front doors: two glass leaves, chained through the push bars, with a padlock
  for (const sd of [-1, 1]) {
    w.box(M.darkSteel, -X, 0, -61 + sd * .7, .08, 3.3, 1.38)
    const gl = new T.Mesh(new T.PlaneGeometry(1.2, 2.9), m.glass); gl.position.set(-X + .05, 1.6, -61 + sd * .7); gl.rotation.y = Math.PI / 2; w.add(gl)
    w.box(M.steel, -X + .14, 1.05, -61 + sd * .55, .05, .05, .7, { collide: false })
  }
  for (let i = 0; i < 9; i++) { const g = new T.TorusGeometry(.04, .012, 4, 8); g.rotateY(i % 2 ? 0 : Math.PI / 2); put(w, M.steel, g, -X + .2, 1.07 - Math.abs(i - 4) * .03, -61.45 + i * .11) }
  w.box(M.brass, -X + .22, .92, -61, .05, .09, .07, { collide: false })
  w.box(M.darkSteel, -X + .3, 3.35, -61, .2, .06, 3.0, { collide: false })
  sign(w, 'FIRST STERLING BANK', -X + .3, 3.9, -61, Math.PI / 2, { w: 2.6, h: .34, size: 30, bg: '#1d1b19', fg: '#c7a865' })
  // east wall: the staff side, with the bank's name in brass above the teller line and a stopped clock
  w.wall(hallWall, 'z', -74, -45, X, 0, HH, .4)
  w.box(M.walnut, X - .25, 0, -61, .1, 2.6, 26, { collide: false })   // panelling behind the tellers
  sign(w, 'FIRST STERLING', X - .22, 4.4, -61, -Math.PI / 2, { w: 4.2, h: .55, size: 40, bg: '#2a2017', fg: '#c7a865' })
  { const c = new T.Mesh(new T.CircleGeometry(.45, 32), new T.MeshStandardMaterial({ color: 0xe8e2d4, roughness: .6 })); c.position.set(X - .21, 5.6, -55); c.rotation.y = -Math.PI / 2; w.add(c)
    const ring = new T.TorusGeometry(.46, .04, 6, 32); ring.rotateY(Math.PI / 2); put(w, M.brass, ring, X - .2, 5.6, -55)
    w.box(M.tar, X - .19, 5.6, -55.1, .01, .3, .025, { rot: .5, collide: false }); w.box(M.tar, X - .19, 5.6, -55, .01, .02, .2, { collide: false }) }
  // back wall: ATMs, the steel door to the basement stair (forced, hanging open)
  w.wall(hallWall, 'x', -X, X, -74, 0, HH, .4, [{ at: 0, w: 1.4, y0: 0, y1: 2.3, open: true }])
  atm(w, -7.5, 0, -73.72, 0); atm(w, -6.4, 0, -73.72, 0)
  w.box(M.darkSteel, 0, 2.3, -74, 1.6, .12, .45, { collide: false })
  { const g = new T.Group(); g.position.set(.7, 0, -73.75); g.rotation.y = 1.9; w.add(g)
    const d = new T.Mesh(new T.BoxGeometry(1.36, 2.26, .06), M.darkSteel); d.position.set(-.68, 1.13, 0); d.castShadow = true; g.add(d)
    const lk = new T.Mesh(new T.BoxGeometry(.1, .2, .1), M.steel); lk.position.set(-1.25, 1.05, .05); g.add(lk) }
  sign(w, 'STAFF ONLY', 0, 2.75, -73.78, 0, { w: .6, h: .16, size: 40, bg: '#8a1c14', fg: '#f0e6d0' })
  // the wall under the mezzanine (the closed back offices)
  w.wall(hallWall, 'x', -X, X, -45, 0, Y1 - .5, .3)
  for (let x = -9; x <= 9; x += 3) w.box(M.walnut, x, 0, -45.18, 2.6, 2.4, .05, { collide: false })
  // columns: round marble shafts with brass bases and capitals
  for (const x of [-5.5, 5.5]) for (const z of [-52.5, -59, -66.5, -72]) {
    put(w, M.marble, cyl(.42, .42, HH - .45, 24).translate(0, (HH - .45) / 2, 0), x, 0, z)
    put(w, M.brass, cyl(.52, .55, .3, 24).translate(0, .15, 0), x, 0, z)
    put(w, M.brass, cyl(.6, .45, .35, 24).translate(0, -.175, 0), x, HH - .45, z)
    w.solid(x - .45, 0, z - .45, x + .45, HH, z + .45)
  }
  // the teller line (customers face west), with lit monitors on the UPS and drawers pulled out
  tellerLine(w, 7.6, -51, -71, 1, 0)
  for (let z = -52; z > -70.5; z -= 1.8) {
    // the teller's own desk behind the glass, screen turned to the stool
    if (!sr(w, 'desk', 9.1, 0, z, Math.PI / 2, { sx: 1.4 / 1.8, sy: .755 / .758, solid: true })) w.box(M.laminate, 9.1, 0, z, .8, .76, 1.4)
    monitor(w, 9.1, .76, z, Math.PI / 2, rnd() < .3)
    officeChair(w, 8.5, 0, z + (rnd() - .5) * .4, -Math.PI / 2 + (rnd() - .5), rnd() < .2)
    if (rnd() < .5) w.box(M.walnut, 8.3, .45, z + .3, .5, .18, .5, { collide: false })   // drawer pulled out
  }
  for (const z of [-52.5, -58.5, -64, -69.5]) cctv(w, 7.6, 2.55, z)
  // queue posts and belts in front of the line
  queuePosts(w, [[4.6, -52.2], [4.6, -55.8], [4.6, -59.4], [3.6, -59.4], [3.6, -55.8], [3.6, -52.2]])
  // island desks with deposit slips, benches along the windows, plants, the cash the robbers dropped
  islandDesk(w, -2.6, 0, -57.2, 0); islandDesk(w, 2.8, 0, -68.6, 0); islandDesk(w, -8.2, 0, -66.5, Math.PI / 2)
  bench(w, -11.3, 0, -54.4, Math.PI / 2, 2.2); bench(w, -11.3, 0, -67.6, Math.PI / 2, 2.2)
  for (const [x, z] of [[-11.2, -50], [-11.2, -72.8], [-4.6, -52.5], [4.6, -72]]) plant(w, x, 0, z, 1.2)
  duffel(w, 1.6, 0, -72.6, .4, true); duffel(w, -.9, 0, -72.9, 1.4); duffel(w, 6.2, 0, -70.8, 2.1, true)
  for (let i = 0; i < 10; i++) cashStack(w, (rnd() - .5) * 3, 0, -71.5 - rnd() * 1.5, rnd() * 3, 1)
  papers(w, -10, -50, 6, -73, 0, 30)
  // what the customers dropped when the robbers came in: bags, a coat, a phone, deposit slips, a coffee cup on its side
  for (const [x, z, r, o] of [[-4.6, -58.4, .7, true], [2.8, -62.2, 2.4, false], [-1.9, -66.7, 4.1, true], [5.1, -57.1, 1.2, false]]) duffel(w, x, 0, z, r, o)
  for (const [x, z, r] of [[.6, -59.3, .4], [-5.2, -63.9, 2.1], [3.9, -66.0, 1.0]]) w.box(M.black, x, 0, z, .075, .01, .15, { rot: r, collide: false })   // phones
  { const g = new T.CylinderGeometry(.04, .035, .11, 10); g.rotateZ(Math.PI / 2); put(w, M.paperWhite, g, 1.4, .04, -61.4, .8) }
  bin(w, -8.2, 0, -56.6, true); bin(w, 7.6, 0, -69.4)
  // a phone smashed on the floor
  w.box(M.plastic, 3.1, .0, -60.7, .08, .01, .16, { rot: 1.1, collide: false })
  // light: emergency bulkheads high on the walls, exit signs over the doors (the street light comes through the windows)
  for (const l of [bulkhead(w, X - .15, 6.8, -58, Math.PI / 2, 4.2), bulkhead(w, X - .15, 6.8, -68, Math.PI / 2, 3.6), bulkhead(w, -X + .3, 6.9, -63.2, -Math.PI / 2, 3)]) l.dist = 15
  // street light spilling in through the tall west windows, and a halogen the robbers stood by the hostages
  for (const z of [-52.2, -65.4]) w.lamp(V(-X + .9, 3.4, z), 0xffbf7a, 2.2, 11)
  w.lamp(V(-3.4, 2.1, -60.2), 0xfff0d8, 2.6, 8)
  workLight(w, -3.4, 0, -60.2, 2.4)
  bulkhead(w, 0, 3.4, -73.75, 0, 2.6)
  exitSign(w, -X + .3, 3.6, -59.6, -Math.PI / 2); exitSign(w, 0, 3.05, -73.75, 0)
  // a work light the robbers left on a teller desk, the brightest thing in the room
  w.lamp(V(8.8, 1.4, -61.5), 0xffd8a8, 3.2, 7)
  workLight(w, 8.8, 1.05, -61.5, -2.0, false)

  // ===================================================================================== STREET (seen through the windows)
  { const g = new T.PlaneGeometry(80, 140); g.rotateX(-Math.PI / 2); const gm = new T.Mesh(g, street); gm.position.set(-50, -.02, -45); gm.receiveShadow = true; w.add(gm) }
  { const g = new T.PlaneGeometry(4, 120); g.rotateX(-Math.PI / 2); const gm = new T.Mesh(g, pave); gm.position.set(-X - 2.2, .01, -45); w.add(gm) }
  w.box(pave, -X - 4.25, 0, -45, .2, .14, 120, { collide: false })
  for (let z = -10; z > -100; z -= 6) w.box(M.carWhite, -23, .0, z, .14, .012, 3, { collide: false })   // centre line
  const cars = [policeCar(w, -19.5, 0, -56, .35), policeCar(w, -21, 0, -66.5, -.25), policeCar(w, -18.6, 0, -30, .1), policeCar(w, -20, 0, -82, .5)]
  // a SWAT van and barriers across the road
  w.box(M.carBody, -25.5, .25, -46, 2.2, 2.4, 5.6, { collide: false }); w.box(M.carWhite, -25.5, 1.4, -46, 2.22, .25, 5.62, { collide: false })
  for (const z of [-40, -88]) for (let x = -16; x > -30; x -= 2.6) w.box(M.carWhite, x, .6, z, 2.3, .22, .1, { collide: false })
  // the police lights: two red/blue lamps per car flashing out of step; the hall's west windows take the colour
  const flash = []
  for (const [i, c] of cars.entries()) {
    const r = w.lamp(c.p, 0xff2a20, 0, 14), b = w.lamp(c.p.clone().add(V(0, 0, .3)), 0x2a4cff, 0, 14)
    flash.push({ r, b, ph: i * .37 })
  }
  w.update.push(dt => {
    const t = performance.now() / 1000
    for (const f of flash) {
      const k = (t * 2.3 + f.ph) % 1
      f.r.power = (k < .12 || (k > .22 && k < .32)) ? 26 : 0
      f.b.power = ((k > .5 && k < .62) || (k > .72 && k < .82)) ? 30 : 0
    }
  })
  // sodium street lights, and the buildings across the road with a few lit windows
  for (const z of [-20, -50, -80]) streetLamp(w, m, -X - 3.6, z, Math.PI / 2, 0xff9a4a, 26)
  skyline(w)
  // the police helicopter overhead: its searchlight sweeps slowly over the roof and the street
  { const heli = w.lamp(V(-20, 42, -20), 0xeef3ff, 0, 90, { spot: true, shadow: true, target: V(0, YR, -14) })
    w.update.push(() => { const t = performance.now() / 1000, a = t * .13
      heli.p.set(-24 + Math.cos(a) * 10, 42, -22 + Math.sin(a) * 14)
      heli.target.set(Math.sin(t * .31) * 7, YR, -16 + Math.cos(t * .23) * 10)
      heli.power = 1800; heli.angle = .2 })
  }

  // ===================================================================================== BASEMENT
  const YB = Y.base, HB = 3.4
  // the stair down from behind the hall
  stairs(w, conc, -1.4, -74.2, 1.4, -80.5, 0, YB, 'z')
  for (const sd of [-1, 1]) w.wall(baseWall, 'z', -80.5, -74, sd * 1.5, YB, 3.2 - YB, .2)
  slab(w, ceil, -1.6, -74, 1.6, -80.5, 3.2, .3)
  bulkhead(w, 1.38, 1.0, -77.5, Math.PI / 2, 1.6)
  // corridor, offices either side, the antechamber, the vault
  slab(w, baseFloor, -8, -80.5, 8, -93, YB, .3)
  slab(w, ceil, -8, -80.5, 8, -93, YB + HB + .3, .3)
  w.wall(baseWall, 'x', -8, 8, -80.5, YB, HB, .2, [{ at: 0, w: 2.8, y0: 0, y1: 3.0, open: true }])
  w.wall(baseWall, 'z', -90, -80.5, -2, YB, HB, .2, [{ at: -84.5, w: 1.0, y0: 0, y1: 2.15 }])
  w.wall(baseWall, 'z', -90, -80.5, 2, YB, HB, .2, [{ at: -86.2, w: 1.0, y0: 0, y1: 2.15 }])
  w.wall(baseWall, 'z', -90, -80.5, -8, YB, HB, .3); w.wall(baseWall, 'z', -90, -80.5, 8, YB, HB, .3)
  w.wall(baseWall, 'x', -8, -2, -90, YB, HB, .3); w.wall(baseWall, 'x', 2, 8, -90, YB, HB, .3)
  // the grille gate across the antechamber, swung back against the wall (open: the way into the vault is clear)
  { const g = new T.Group(); g.position.set(-1.95, YB, -90.1); g.rotation.y = -1.6; w.add(g)
    for (let i = 0; i < 9; i++) { const b = new T.Mesh(new T.BoxGeometry(.03, 2.5, .03), M.darkSteel); b.position.set(.2 + i * .2, 1.25, 0); g.add(b) }
    for (const y of [.15, 1.25, 2.4]) { const b = new T.Mesh(new T.BoxGeometry(1.8, .04, .04), M.darkSteel); b.position.set(1, y, 0); g.add(b) } }
  w.box(M.darkSteel, 0, YB + 2.6, -90, 4, .1, .1, { collide: false })
  for (const sd of [-1, 1]) w.wall(vaultWall, 'z', -93, -90, sd * 3, YB, HB, .3)
  // the antechamber floor runs on through the thick vault wall's doorway (there was a gap under the doorway, so the
  // floor there read as missing and you could not step through)
  slab(w, baseFloor, -3, -90, 3, -93.85, YB, .3)
  bulkhead(w, 0, YB + 3.0, -90.25, Math.PI, 1.4)
  // vault wall (thick) with the round door standing open
  w.wall(vaultWall, 'x', -5.5, 5.5, -93.4, YB, HB, .8, [{ at: 0, w: 2.3, y0: 0, y1: 2.5, open: true }])
  vaultDoor(w, 0, YB, -93.0, 1.85)
  // vault room: deposit walls on three sides, an inner cash cage with its gate under the lance
  slab(w, baseFloor, -5, -93.8, 5, -101, YB, .3)
  slab(w, vaultWall, -5.5, -93.4, 5.5, -101.4, YB + HB + .3, .3)
  w.wall(vaultWall, 'z', -101.4, -93.4, -5.2, YB, HB, .4); w.wall(vaultWall, 'z', -101.4, -93.4, 5.2, YB, HB, .4)
  w.wall(vaultWall, 'x', -5.5, 5.5, -101.2, YB, HB, .4)
  depositWall(w, 'z', -94.2, -100.8, -4.98, YB, 1, 2.6); depositWall(w, 'z', -94.2, -100.8, 4.98, YB, -1, 2.6)
  for (let x = -2.4; x <= 2.41; x += .2) w.box(M.darkSteel, x, YB, -98.6, .03, 2.8, .03, { collide: false })
  w.solid(-2.5, YB, -98.7, 2.5, YB + 2.8, -98.5)
  for (const y of [.1, 1.4, 2.7]) w.box(M.darkSteel, 0, YB + y, -98.6, 5, .05, .05, { collide: false })
  for (let i = 0; i < 6; i++) { w.box(M.cashPallet, -1.8 + (i % 3) * 1.2, YB, -99.6 - Math.floor(i / 3) * .9, .9, .5 + (i % 2) * .3, .6, { collide: false }) }
  drillRig(w, .8, YB, -97.0, 0)
  { // the lance's sparks: a hot flickering light at the cage and a glow that jumps about
    const L = w.lamp(V(.8, YB + .9, -98.2), 0xffa040, 4, 6, { flicker: .9 })
    const gl = glow(w, V(.8, YB + .85, -98.35), 0xffb060, .2)
  }
  for (let i = 0; i < 3; i++) duffel(w, -3.2 + i * .7, YB, -95.4 - (i % 2) * .4, i * 1.3, i === 1)
  w.box(M.steel, 3.0, YB, -95.4, 1.2, .9, .6)   // a cash cart
  bulkhead(w, -5.0, YB + 2.9, -96.0, -Math.PI / 2, 1.2)
  // services along the basement corridor ceiling: two pipes, a conduit and a cable tray with its hangers
  for (const [x, y, r, m] of [[-1.0, YB + 3.12, .07, M.darkSteel], [-.75, YB + 3.16, .045, M.steel], [.9, YB + 3.2, .025, M.darkSteel]]) {
    const g = new T.CylinderGeometry(r, r, 11, 10); g.rotateX(Math.PI / 2); put(w, m, g, x, y, -86.5) }
  w.box(M.darkSteel, .5, YB + 3.02, -86.5, .3, .04, 11, { collide: false })
  for (let z = -81.5; z > -92; z -= 1.5) w.box(M.darkSteel, .5, YB + 3.04, z, .02, .3, .02, { collide: false })
  for (let i = 0; i < 2; i++) { w.box(M.cashPallet, 2.7 + i * .5, YB + .9, -95.4, .4, .25, .3, { collide: false }) }   // bags on the cash cart
  // security office (west): the CCTV wall still running on its battery, a desk, lockers
  slab(w, vinyl, -8, -80.5, -2, -90, YB + .01, .01)
  for (let i = 0; i < 8; i++) {
    const s = new T.Mesh(new T.PlaneGeometry(.62, .4), cctvMat()); s.position.set(-7.83, YB + 1.35 + (i >> 2) * .46, -82.0 - (i % 4) * .7); s.rotation.y = Math.PI / 2; w.add(s)
    w.box(M.plastic, -7.88, YB + 1.32 + (i >> 2) * .46, -82.0 - (i % 4) * .7, .06, .46, .68, { collide: false })
  }
  w.lamp(V(-7.2, YB + 1.6, -83.1), 0x7c9cc8, 1.2, 4.5)
  w.box(M.laminate, -6.8, YB, -83.1, .9, .74, 2.6); officeChair(w, -6.0, YB, -83.2, Math.PI / 2 + .3)
  if (!(sr(w, 'locker', -2.85, YB, -89.62, Math.PI, { solid: true }) && sr(w, 'locker', -3.9, YB, -89.62, Math.PI, { solid: true }))) for (let i = 0; i < 4; i++) w.box(M.darkSteel, -2.5 - i * .5, YB, -89.65, .48, 1.9, .5)
  // deposit-box room (east): two walls of boxes, a table where they were emptying them
  depositWall(w, 'x', 2.3, 7.7, -80.72, YB, -1, 2.4); depositWall(w, 'z', -81, -89.6, 7.78, YB, -1, 2.4)
  w.box(M.steel, 5, YB, -85.2, 1.8, .9, .9)
  for (let i = 0; i < 6; i++) w.box(M.darkSteel, 4.4 + (i % 3) * .45, YB + .9, -85.0 - (i >> 1) * .2, .3, .1, .45, { rot: rnd() - .5, collide: false })
  cashStack(w, 5.4, YB + .9, -85.5, .3, 3)
  // emergency lights and a turning red alarm beacon in the corridor
  bulkhead(w, 0, YB + 3.05, -81.0, 0, 1.8); bulkhead(w, 1.85, YB + 2.7, -88.5, Math.PI / 2, 1.2); bulkhead(w, 7.8, YB + 2.7, -84, Math.PI / 2, 1.2)
  { const beacon = w.lamp(V(0, YB + 3.1, -86), 0xd8403a, 0, 7); const bm = new T.Mesh(new T.CylinderGeometry(.08, .1, .16, 12), M.redLed); bm.position.set(0, YB + 3.32, -86); w.add(bm)
    w.update.push(() => { const t = performance.now() / 1000; beacon.power = 2.2 * Math.max(0, Math.sin(t * 6)) ** 3 }) }

  // ===================================================================================== HOSTAGES, ROBBERS, OBJECTIVES
  const hostages = [
    // boardroom: the manager and two staff, zip-tied, against the back wall under the window
    { p: V(-9.9, Y1, -43.7), yaw: Math.PI * .95, room: 'A', look: 'manager', pose: 'kneel' },
    { p: V(-8.7, Y1, -44.0), yaw: Math.PI * 1.05, room: 'A', look: 'staffF', pose: 'sit' },
    { p: V(-7.4, Y1, -43.8), yaw: Math.PI, room: 'A', look: 'staffM', pose: 'kneel' },
    // banking hall: customers and tellers sat on the marble between the columns
    { p: V(-1.8, 0, -62.0), yaw: -.6, room: 'B', look: 'teller', pose: 'sit' },
    { p: V(-.4, 0, -61.6), yaw: .2, room: 'B', look: 'custM', pose: 'kneel' },
    { p: V(1.2, 0, -62.2), yaw: .9, room: 'B', look: 'custF', pose: 'sit' },
    { p: V(-1.6, 0, -63.9), yaw: -2.4, room: 'B', look: 'staffM', pose: 'lie' },
    { p: V(.2, 0, -64.4), yaw: 3.0, room: 'B', look: 'custF', pose: 'sit' },
    { p: V(1.9, 0, -63.6), yaw: 2.2, room: 'B', look: 'custM', pose: 'kneel' },
  ]
  const enemies = [
    // roof: a lookout at the stair hut
    { p: V(-3.2, YR, -17.4), yaw: 2.6, group: 1 },
    // first floor offices
    { p: V(-6.0, Y1, -31.6), yaw: .3, group: 2 },                       // rifling the manager's office
    { p: V(7.2, Y1, -35.3), yaw: .2, group: 2, crouch: true },          // open-plan, behind a desk
    { p: V(3.8, Y1, -31.2), yaw: -.8, group: 2 },
    { p: V(8.0, Y1, -41.4), yaw: .4, group: 2 },                        // records room
    // boardroom guards (room A)
    { p: V(-4.0, Y1, -38.0), yaw: -2.2, group: 3, room: 'A' },
    { p: V(-10.6, Y1, -38.8), yaw: -1.4, group: 3, room: 'A' },
    // mezzanine: watching the hall
    { p: V(-7.5, Y1, -48.4), yaw: Math.PI, group: 4 },
    // banking hall
    { p: V(8.4, 0, -56.2), yaw: -Math.PI / 2, group: 5, crouch: true },  // behind the teller counter
    { p: V(8.4, 0, -66.3), yaw: -Math.PI / 2, group: 5 },
    { p: V(-9.6, 0, -60.0), yaw: Math.PI / 2 + .3, group: 5 },           // watching the street through the doors
    { p: V(-2.6, 0, -58.4), yaw: 0, group: 5, crouch: true },            // at the island desk
    // hall hostage guards (room B)
    { p: V(2.0, 0, -60.4), yaw: -2.6, group: 6, room: 'B', look: 'scout' },
    { p: V(-2.4, 0, -66.0), yaw: 0, group: 6, room: 'B' },
    // basement
    { p: V(-6.2, YB, -84.0), yaw: Math.PI / 2, group: 7 },               // security office, on the cameras
    { p: V(4.6, YB, -86.4), yaw: 1.2, group: 7 },                        // deposit room
    // vault: the driller and his cover
    { p: V(.2, YB, -97.6), yaw: Math.PI, group: 8, crouch: true },
    { p: V(-2.8, YB, -96.4), yaw: .4, group: 8 },
  ]
  const objectives = [
    { text: 'Clear the roof', clear: [1] },
    { text: 'Go down to the first floor', reach: [-1.4, -30.4, 1.4, -28.6], y: Y1 },
    { text: 'Clear the first floor', clear: [2] },
    { text: 'Free the boardroom hostages', cond: G => G.mission.roomDone('A') },
    { text: 'Get to the mezzanine', reach: [-X, -49.4, X, -45.6], y: Y1 },
    { text: 'Clear the mezzanine', clear: [4] },
    { text: 'Clear the hall, free the hostages', cond: G => G.mission.roomDone('B') },
    { text: 'Go down to the vault', reach: [-2, -84, 2, -80.6], y: YB },
    { text: 'Secure the vault', clear: [7, 8] },
  ]

  const env = { fog: 0x07080b, fogD: .024, hemi: [0x3a404c, 0x0f0d0b, .34], sun: [0x9aaed6, .5, [-.4, 1, .3]], ex: 1.9, exIn: 1.6, wet: .3, sat: .66, motes: [0xd8e0ff, .16], env: .08, bloom: .5 }
  return {
    title: 'First Sterling Bank', night: true, env, amb: 'amb-inside', startInside: false,
    sky: nightSky(),
    spawn: { p: V(0, YR, -6.2), yaw: 0 },
    zone: p => p.y < YR - .6,
    torch: true,
    enemies, hostages, objectives,
    rooms: { A: { name: 'boardroom', guards: [3] }, B: { name: 'banking hall', guards: [6], clear: [5, 6] } },
    fade: true, fadeK: .92,
    floors: Y,
  }
}

// loose paper, slips and forms scattered on a floor
function papers(w, x0, z0, x1, z1, y, n) {
  const M = bankMats()
  for (let i = 0; i < n; i++) { const g = new T.PlaneGeometry(.21, .297); g.rotateX(-Math.PI / 2); g.rotateY(rnd() * 6.28); g.translate(x0 + (x1 - x0) * rnd(), y + .004 + i * .0002, z0 + (z1 - z0) * rnd()); w.batch(M.paperWhite, g) }
}

// the CCTV monitors: a canvas of grainy grey camera views that the map redraws a few times a second
let _cctv
function cctvMat() {
  if (_cctv) return _cctv
  const c = document.createElement('canvas'); c.width = 128; c.height = 96; const x = c.getContext('2d')
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace
  const draw = () => {
    const img = x.createImageData(128, 96)
    for (let i = 0; i < img.data.length; i += 4) { const v = 40 + Math.random() * 50 + ((i / 4) % 128 > 40 && (i / 4) % 128 < 90 && i > 128 * 40 * 4 ? 40 : 0); img.data[i] = v * .85; img.data[i + 1] = v; img.data[i + 2] = v * .95; img.data[i + 3] = 255 }
    x.putImageData(img, 0, 0); x.fillStyle = 'rgba(255,255,255,.8)'; x.font = '9px monospace'; x.fillText('CAM ' + (1 + Math.floor(Math.random() * 8)) + '  REC', 4, 10)
    t.needsUpdate = true
  }
  draw(); setInterval(draw, 400)
  _cctv = new T.MeshBasicMaterial({ map: t, color: 0x9ab0c8 })
  return _cctv
}

// The city at night: a dark sky with a sodium glow low down, and blocks of offices and flats around the bank with
// a scatter of lit windows. Only seen from the roof and through the windows, so the blocks are simple boxes with
// a window texture.
function skyline(w) {
  // photographed office facades (ambientCG Facade024A / 021A, CC0) with their glass turned into a 2 am window pattern:
  // a few floors lit in runs, the odd cold screen-lit room. One texture repeat is 42 m (12 storeys).
  const mk = (n, k = 1) => new T.MeshStandardMaterial({ color: 0xffffff, roughness: .85, map: mtex('acg.night' + n + '_base', true),
    emissive: 0xffffff, emissiveMap: mtex('acg.night' + n + '_emit', true), emissiveIntensity: 1.05 * k })
  const mA = mk(1), mB = mk(3, .9), mC = mk(2)
  const roofM = new T.MeshStandardMaterial({ color: 0x0b0c0e, roughness: .9 })
  const blocks = [
    // across the street (west)
    [-34, -20, 14, 22, 18, mA], [-35, -46, 14, 16, 30, mB], [-33, -68, 12, 22, 22, mC], [-36, -92, 16, 20, 40, mA],
    // behind and beside the bank
    [0, 18, 30, 14, 26, mB], [30, -30, 16, 30, 34, mC], [28, -70, 14, 28, 20, mA], [10, -126, 30, 20, 45, mB], [-20, -125, 20, 18, 28, mC],
    [-60, -10, 18, 30, 55, mB], [-62, -60, 18, 24, 70, mA], [50, 10, 20, 20, 60, mC],
  ]
  for (const [x, z, wd, d, h, mat] of blocks) {
    const g = new T.BoxGeometry(wd, h, d), uv = g.attributes.uv
    // repeat the window pattern by face size so the windows stay the same size on every block
    for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / 4), ax = f < 2 ? d : wd; uv.setXY(i, uv.getX(i) * ax / 42 + x * .013, uv.getY(i) * h / 42 + (z % 7) * .02) }
    const ms = new T.Mesh(g, mat); ms.position.set(x, h / 2 - .02, z); w.add(ms)
    // a parapet lip, and a plant room and a mast or two on the roof, so the tops don't end in a clean box edge
    const top = new T.Mesh(new T.BoxGeometry(wd + .5, 1.1, d + .5), roofM); top.position.set(x, h + .5, z); w.add(top)
    const pr = new T.Mesh(new T.BoxGeometry(wd * .35, 3.2, d * .3), roofM); pr.position.set(x + wd * .15, h + 1.6, z - d * .1); w.add(pr)
    if (h > 28) { const ma = new T.Mesh(new T.CylinderGeometry(.12, .12, 9, 5), roofM); ma.position.set(x - wd * .25, h + 4.5, z + d * .2); w.add(ma)
      const bl = new T.Mesh(new T.SphereGeometry(.25, 6, 4), new T.MeshBasicMaterial({ color: 0xff2010 })); bl.position.set(x - wd * .25, h + 9.1, z + d * .2); w.add(bl) }
  }
}

function nightSky() {
  const m = new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 vD;void main(){float y=max(vD.y,0.);
      vec3 c=mix(vec3(.030,.030,.033),vec3(.005,.007,.012),pow(y,.35));c+=vec3(.05,.026,.009)*exp(-y*9.);   // sodium city glow low on the horizon
      gl_FragColor=vec4(c,1.);}`,
  })
  const s = new T.Mesh(new T.SphereGeometry(400, 32, 16), m); s.renderOrder = -10; s.frustumCulled = false
  return s
}

export const meta = { title: 'First Sterling Bank', blurb: 'Armed robbery, nine hostages on two floors', times: ['night'] }
