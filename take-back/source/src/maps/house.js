// THE MAIN HOUSE (Chapter 1): the compound's headquarters, entered through the front doors from the courtyard.
// The route climbs forward through the building: a marble entrance hall, a stair up to the offices, another up to
// a long portrait gallery, and a last stair to the top floor, where a short landing leads to the room with the
// big window where the hostage is supposed to be. Each floor sits further along the building than the one below,
// so the stairs are always ahead and the route never doubles back.
import * as T from 'three'
import { V, kitMats, crate, table, chair, locker, pendant, window_, door, glow, debris, rnd } from '../kit.js'
import { surface, prop, emissive } from '../mats.js'
import { LOOK, sky, slab, stairs, mats } from './common.js'
import { houseMats, bags, upturned, cabinet, displayCase, planter, sofa, trimWall, architrave, rug, sconce, hostageChair } from './houseprops.js'

const X = 10, H = 3.6
export const FLOORS = [0, 3.8, 7.6, 11.4]
// [front z, back z] of each floor's room; the stairs fill the gaps between them
export const ROOMS = [[0, -18], [-24.5, -42.5], [-49, -67], [-73.5, -86]]
export const TRAP = { x0: -7, x1: 7, z0: -76, z1: -86, y: 11.4, win: { x0: -4.5, x1: 4.5, y0: .8, y1: 3.0 } }

export function build(w, opts) {
  rnd.seed(311)
  const m = kitMats()
  const night = opts.time !== 'day'
  // ground far below the upper windows
  const g = new T.PlaneGeometry(400, 400); g.rotateX(-Math.PI / 2); const gm = new T.Mesh(g, mats.dirt()); gm.position.y = -.01; w.add(gm)

  const plaster = mats.paint({ lower: 0x4a3e34, upper: 0xcfc5ae, dado: 1.1, peel: .35, stain: .6 })
  const office = mats.paint({ lower: 0x6f7468, upper: 0xc9c7bc, dado: 1.0, peel: .4, stain: .7 })
  const gallery = mats.paint({ lower: 0x3b2c26, upper: 0x7d2e2a, dado: 1.0, peel: .3, stain: .6, brick: .1 })
  const topWall = mats.paint({ lower: 0x555a55, upper: 0xa9a696, dado: 1.2, peel: .55, stain: .9 })
  const ceil = mats.ceiling({ tint: 0xb2ab9a })
  const marble = mats.tiles({ a: 0xd6d0c0, b: 0x2c2b28, tile: .8 })
  const boards = mats.floor({ base: 'floor.oak', tint: 0x6e5a46, scale: 1.4 })
  const carpetF = mats.floor({ base: 'fabric.burlap', tint: 0x6a6e68, scale: .7 })
  const conc = mats.floor({ tint: 0x77736b })
  const stone = prop(0xb9b2a2, { base: 'wall.concrete', rough: .7, scale: 1.2, stain: .5 })

  // ---------------------------------------------------------------- one floor's room
  const room = (i, wall, floor, o = {}) => {
    const [za, zb] = ROOMS[i], Y = FLOORS[i], x = o.x ?? X
    slab(w, floor, -x, zb, x, za, Y, .3)
    slab(w, ceil, -x, zb, x, za, Y + H + .25, .25)
    // outer side walls with tall windows
    for (const sd of [-1, 1]) {
      const holes = []
      if (o.windows !== false) for (let z = za - 3; z > zb + 1.5; z -= 4.5) holes.push({ at: z, w: 1.6, y0: .9, y1: 2.9 })
      w.wall(wall, 'z', zb, za, sd * x, Y, H, .3, holes)
      for (const h of holes) window_(w, m, 'z', h.at, sd * (x - .02), Y + h.y0, h.w, h.y1 - h.y0, { glass: rnd() < .5, frame: m.darkwood, back: sd * 30 })
    }
    // front wall: the door from the stair below (or the front doors), back wall: the door to the next stair
    w.wall(wall, 'x', -x, x, za, Y, H, .3, o.front ?? [{ at: 0, w: 3.2, y0: 0, y1: 2.7 }])
    if (o.back !== false) w.wall(wall, 'x', -x, x, zb, Y, H, .3, o.back ?? [{ at: 0, w: 3.2, y0: 0, y1: 2.7 }])
    // skirting, panelled dado and cornice on the side walls, frames round the doors
    for (const sd of [-1, 1]) trimWall(w, 'z', zb + .15, za - .15, sd * (x - .15), Y, -sd, { dado: o.dado, panels: o.panels, h: H })
    for (const [zz, sd] of [[za, -1], [zb, 1]]) { trimWall(w, 'x', -x + .2, -1.8, zz + sd * .15, Y, sd, { dado: o.dado, panels: false, h: H }); trimWall(w, 'x', 1.8, x - .2, zz + sd * .15, Y, sd, { dado: o.dado, panels: false, h: H }); architrave(w, 'x', 0, zz, Y, 3.2, 2.7) }
    w.lift = Y
  }
  // ---------------------------------------------------------------- a stair shaft between floors i and i+1
  const shaft = (i, wall) => {
    const za = ROOMS[i][1], zb = ROOMS[i + 1][0], y0 = FLOORS[i], y1 = FLOORS[i + 1]
    stairs(w, stone, -1.6, za, 1.6, zb, y0, y1, 'z')
    for (const sd of [-1, 1]) w.wall(wall, 'z', zb, za, sd * 1.75, y0, y1 + H - y0, .2)
    slab(w, ceil, -1.8, zb, 1.8, za, y1 + H + .25, .25)
    // the wall above the lower door, up to the upper room's floor
    w.box(wall, 0, y0 + H, za, 3.6, y1 - y0, .3)
    // handrails and a caged bulb halfway up
    for (const sd of [-1, 1]) { const a = V(sd * 1.55, y0 + .9, za - .2), b = V(sd * 1.55, y1 + .9, zb + .2); const L = a.distanceTo(b); const r = new T.CylinderGeometry(.025, .025, L, 6); r.translate(0, L / 2, 0); r.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())); r.translate(a.x, a.y, a.z); w.batch(m.metal, r) }
    pendant(w, m, 0, (y0 + y1) / 2 + 2.6, (za + zb) / 2, 0xffd2a0, night ? 4 : 2.5, { ceiling: y1 + H, dist: 8, flicker: i === 1 ? .4 : 0 })
  }

  // ---------------------------------------------------------------- ground floor: the entrance hall
  room(0, plaster, marble, { front: [{ at: 0, w: 3.2, y0: 0, y1: 2.7 }] })
  w.lift = 0
  // the front doors behind you, pushed open
  door(w, m, 'x', -.8, -.05, 0, 1.3, { mat: m.paintMetal, w: 1.5, h: 2.6 })
  door(w, m, 'x', .8, -.05, 0, -1.6, { mat: m.paintMetal, w: 1.5, h: 2.6 })
  // two rows of square columns
  for (const z of [-4.5, -9, -13.5]) for (const sd of [-1, 1]) {
    w.box(stone, sd * 5.2, 0, z, .7, H, .7)
    w.box(stone, sd * 5.2, H - .3, z, .9, .3, .9, { collide: false }); w.box(stone, sd * 5.2, 0, z, .9, .25, .9, { collide: false })
  }
  // the hall has been turned into a strongpoint: reception desk, sandbag walls either side of the stair door,
  // sofas and a table dragged across, planters by the entrance. Cover for both sides all the way up the room.
  w.box(m.darkwood, 0, 0, -8, 3.6, 1.1, .8); w.box(stone, 0, 1.1, -8, 3.8, .06, .9, { collide: false })
  w.box(m.darkwood, 1.95, 0, -8.9, .7, 1.1, 2.1); w.box(stone, 1.95, 1.1, -8.9, .8, .06, 2.2, { collide: false })
  for (const sd of [-1, 1]) { planter(w, sd * 2.6, 0, -2.6); bags(w, sd * 3.3, 0, -15.6, 0, 5, 5); bags(w, sd * 5.6, 0, -16.6, sd * .9, 3, 5) }
  sofa(w, -7.4, 0, -4.4, Math.PI / 2); sofa(w, 7.6, 0, -10.8, -Math.PI / 2)
  upturned(w, -2.8, 0, -5.6, .25, { len: 1.8 }); upturned(w, 4.2, 0, -12.4, -.35, { len: 1.6, h: 1 })
  crate(w, m, -3.2, 0, -12.2, 1, .3); crate(w, m, -2.3, 0, -12.6, .8, -.2); crate(w, m, 7.8, 0, -2.4, 1, .5)
  cabinet(w, -8.9, 0, -9, Math.PI / 2, 2)
  rug(w, 0, 0, -5, 3.4, 5, 0)
  // a grand mirror frame and a coat of arms over the stair door
  w.box(m.darkwood, 0, 2.75, -17.8, 3.6, .7, .1, { collide: false })
  w.box(stone, 0, 2.85, -17.7, 1.2, .5, .06, { collide: false })
  for (const z of [-3, -9, -15]) pendant(w, m, 0, H - .9, z, 0xffc98a, night ? 7 : 3, { ceiling: H, dist: 11, coneLen: 2.6, coneR: 1.8, coneI: .05, flicker: z === -9 ? .2 : 0 })
  for (const sd of [-1, 1]) for (const z of [-6.75, -11.25]) { const p = V(sd * (X - .2), 2.2, z); w.box(m.metal, p.x, p.y, p.z, .08, .2, .12, { collide: false }); w.lamp(p.clone().add(V(-sd * .3, 0, 0)), 0xffb070, night ? 1.6 : .6, 5) }
  for (const sd of [-1, 1]) for (const z of [-6.75, -11.25]) sconce(w, sd * (X - .17), 2.15, z, -sd, 0)
  debris(w, m, [-9, -17, 9, -1], 60, { papers: 30 })
  shaft(0, plaster)

  // ---------------------------------------------------------------- first floor: the offices
  room(1, office, carpetF)
  const Y1 = FLOORS[1]
  // desk rows with chairs, low partitions between them, filing cabinets on the walls
  for (const z of [-28, -32.5, -37]) for (const sd of [-1, 1]) {
    for (const dx of [3, 6.5]) { table(w, m, sd * dx, z, 0, m.wood); chair(w, m, sd * dx, z + .7, Math.PI, rnd() < .25) }
    w.box(office, sd * 4.75, Y1, z - .6, .06, 1.3, 2.6)
  }
  w.box(m.white, -4.75, Y1, -40, 5.6, 1.3, .06); w.box(m.white, 4.75, Y1, -26.5, 5.6, 1.3, .06)
  locker(w, m, -9.5, -30, Math.PI / 2, 4); locker(w, m, 9.5, -35, -Math.PI / 2, 4, 2)
  // a glassed manager's office in the corner (glass already shot out), a copier, papers everywhere
  w.box(m.darkwood, 6.2, Y1, -40.2, .1, H, 4.4, { collide: true }); w.box(m.darkwood, 8.1, Y1, -38.05, 3.8, 1, .1)
  table(w, m, 8.2, -40.8, 0, m.darkwood)
  w.box(m.white, -8.8, Y1, -41.4, 1.1, 1.1, .7); crate(w, m, -1.6, Y1, -35, .9, .4)
  // desks turned over by the door as a first line, cabinets across the middle aisle, sandbags in the manager's office
  upturned(w, -2.4, Y1, -27.4, .2, { len: 1.4, h: 1, mat: m.wood }); upturned(w, 2.6, Y1, -28.6, -.3, { len: 1.4, h: 1, mat: m.wood })
  cabinet(w, 1.4, Y1, -34.6, 0, 2); cabinet(w, -1.2, Y1, -38.6, 0, 2); cabinet(w, 9.3, Y1, -28.2, -Math.PI / 2, 3)
  bags(w, 7.4, Y1, -37.4, 0, 4, 5)
  debris(w, m, [-9, -42, 9, -25], 80, { papers: 90, y: Y1 })
  for (const z of [-27.5, -33.5, -39.5]) for (const sd of [-1, 1]) {
    const flick = rnd() < .25 ? .5 : 0
    w.box(m.white, sd * 4.5, Y1 + H - .06, z, .25, .05, 1.5, { collide: false })
    w.box(m.whiteLamp, sd * 4.5, Y1 + H - .07, z, .14, .02, 1.3, { collide: false })
    w.lamp(V(sd * 4.5, Y1 + H - .3, z), 0xe6eef2, night ? 3.6 : 1.4, 7.5, { flicker: flick })
  }
  shaft(1, office)

  // ---------------------------------------------------------------- second floor: the portrait gallery
  room(2, gallery, boards)
  const Y2 = FLOORS[2]
  // a red runner down the middle, pillars, portraits and plinths
  const runner = mats.floor({ base: 'fabric.burlap', tint: 0x7a2018, scale: .6 })
  w.box(runner, 0, Y2 + .005, -58, 2.6, .01, 17, { collide: false })
  const frameM = prop(0x5a4426, { base: 'timber.grey-oak', rough: .5, metal: .4, scale: 1 })
  const paintM = [0x2a2218, 0x3a2e22, 0x1e2422, 0x30261c].map(c => new T.MeshStandardMaterial({ color: c, roughness: .8 }))
  for (const z of [-52.5, -57.75, -63]) for (const sd of [-1, 1]) {
    w.box(stone, sd * 6, Y2, z, .8, H, .8)
    // portrait on the outer wall between the windows
    const pz = z - 2.3
    w.box(frameM, sd * (X - .22), Y2 + 1.3, pz, .08, 1.5, 1.15, { collide: false })
    w.box(paintM[(rnd() * 4) | 0], sd * (X - .27), Y2 + 1.4, pz, .02, 1.3, .95, { collide: false })
    w.lamp(V(sd * (X - .6), Y2 + 2.95, pz), 0xffbf86, night ? 1.3 : .5, 4)
    w.box(m.metal, sd * (X - .3), Y2 + 2.9, pz, .2, .05, .3, { collide: false })
  }
  for (const [x, z] of [[-3.4, -54], [3.4, -60.5], [-3.4, -64.5]]) { w.box(stone, x, Y2, z, .7, 1.05, .7); w.box(m.metal, x, Y2 + 1.05, z, .25, .5, .25, { collide: false }) }
  // display cases down both sides, benches, and a barricade of sofas and sandbags in front of the last stair
  for (const [x, z, r] of [[3.6, -54.6, 0], [-3.8, -58.2, 0], [3.8, -64, .1]]) displayCase(w, x, Y2, z, r)
  sofa(w, -2.2, Y2, -65.4, .15, houseMats().fabric); bags(w, 2.6, Y2, -65.8, -.1, 4, 5)
  crate(w, m, 2.5, Y2, -52, 1, .2); upturned(w, -1.6, Y2, -60.6, -.3, { len: 2, h: 1, mat: houseMats().walnut })
  rug(w, 0, Y2, -57, 2.2, 6, 0, 0x2a3040)
  for (const sd of [-1, 1]) for (const z of [-55.1, -60.4]) sconce(w, sd * (X - .17), Y2 + 2.2, z, -sd, 0)
  for (const z of [-53, -58.5, -64]) pendant(w, m, 0, Y2 + H - 1, z, 0xffc070, night ? 5.5 : 2.5, { ceiling: Y2 + H, dist: 10, coneI: .05, flicker: z === -58.5 ? .35 : 0 })
  shaft(2, gallery)

  // ---------------------------------------------------------------- top floor: landing and the trap room
  const Y3 = FLOORS[3], [za3] = ROOMS[3]
  // landing: narrow, a door into the room ahead
  slab(w, conc, -3, TRAP.z0, 3, za3, Y3, .3); slab(w, ceil, -3, TRAP.z0, 3, za3, Y3 + H + .25, .25)
  for (const sd of [-1, 1]) w.wall(topWall, 'z', TRAP.z0, za3, sd * 3, Y3, H, .25)
  w.wall(topWall, 'x', -3, 3, za3, Y3, H, .25, [{ at: 0, w: 3.2, y0: 0, y1: 2.7 }])
  pendant(w, m, 0, Y3 + H - .8, za3 - 1.2, 0xffd0a0, night ? 2.2 : 1.2, { ceiling: Y3 + H, dist: 6, flicker: .6 })
  // the room: bare boards, one wide window in the far wall
  slab(w, boards, TRAP.x0, TRAP.z1, TRAP.x1, TRAP.z0, Y3, .3); slab(w, ceil, TRAP.x0, TRAP.z1, TRAP.x1, TRAP.z0, Y3 + H + .25, .25)
  w.wall(topWall, 'x', TRAP.x0, TRAP.x1, TRAP.z0, Y3, H, .25, [{ at: 0, w: 1.4, y0: 0, y1: 2.3 }])
  door(w, m, 'x', 0, TRAP.z0, Y3, 1.9, { w: 1.3, h: 2.3 })
  for (const sd of [-1, 1]) w.wall(topWall, 'z', TRAP.z1, TRAP.z0, sd * TRAP.x1, Y3, H, .25, [{ at: -81, w: 1.4, y0: 1, y1: 2.7 }])
  w.wall(topWall, 'x', TRAP.x0, TRAP.x1, TRAP.z1, Y3, H, .3, [{ at: 0, w: TRAP.win.x1 - TRAP.win.x0, y0: TRAP.win.y0, y1: TRAP.win.y1 }])
  w.box(m.darkwood, 0, Y3 + TRAP.win.y0 - .08, TRAP.z1 + .05, TRAP.win.x1 - TRAP.win.x0 + .3, .08, .45, { collide: false })
  // panes across the big window, they shatter when the helicopter opens up
  const panes = []
  for (let i = 0; i < 4; i++) {
    const wdt = (TRAP.win.x1 - TRAP.win.x0) / 4, px = TRAP.win.x0 + wdt * (i + .5)
    const pg = new T.Mesh(new T.PlaneGeometry(wdt - .06, TRAP.win.y1 - TRAP.win.y0 - .06), m.glass); pg.position.set(px, Y3 + (TRAP.win.y0 + TRAP.win.y1) / 2, TRAP.z1 + .02); w.add(pg); w.windows.push(pg); panes.push(pg)
    w.box(m.darkwood, TRAP.win.x0 + wdt * i, Y3 + TRAP.win.y0, TRAP.z1, .06, TRAP.win.y1 - TRAP.win.y0, .14, { collide: false })
  }
  // the bait: a chair in the middle with cut ropes, a table with a laptop left running, a radio, a mattress
  w.lift = Y3
  hostageChair(w, 0, Y3, -80.5, 0)
  trimWall(w, 'z', TRAP.z1 + .2, TRAP.z0 - .2, TRAP.x0 + .14, Y3, 1, { dado: 1.2, h: H }); trimWall(w, 'z', TRAP.z1 + .2, TRAP.z0 - .2, TRAP.x1 - .14, Y3, -1, { dado: 1.2, h: H })
  table(w, m, -4.6, -83.4, 0, m.darkwood)
  w.box(m.black, -4.7, Y3 + .77, -83.4, .36, .02, .26, { collide: false })
  const scr = new T.Mesh(new T.PlaneGeometry(.34, .22), emissive(0x7fb0ff, 3)); scr.position.set(-4.7, Y3 + .9, -83.53); scr.rotation.x = -.25; w.add(scr)
  w.lamp(V(-4.7, Y3 + 1.1, -83.1), 0x86a8ff, .8, 3)
  w.box(m.metal, -4.1, Y3 + .77, -83.2, .18, .26, .08, { collide: false })
  w.box(m.cloth, 4.4, Y3, -78.2, 1.9, .14, .9, { rot: .2, collide: false })
  w.box(m.cloth, 4.6, Y3, -83.8, .9, .9, .9, { collide: true })
  // signs somebody was kept here, all of it staged: a tray of food and water by the chair, a hood dropped on the floor,
  // a bucket in the corner, a blanket on the mattress, and a camera on a tripod pointed at the chair for 'proof of life'
  const plastic = new T.MeshStandardMaterial({ color: 0x9cc0cc, roughness: .2, transparent: true, opacity: .8 })
  const cyl = (mat, x, y, z, r0, r1, h, seg = 10) => { const c = new T.CylinderGeometry(r0, r1, h, seg); c.translate(x, y + h / 2, z); w.batch(mat, c) }
  w.box(m.metal, .95, Y3, -80.2, .46, .03, .32, { rot: .3, collide: false })
  cyl(m.cloth, .88, Y3 + .03, -80.24, .1, .08, .03, 14)
  w.box(m.wood, 1.05, Y3 + .03, -80.1, .09, .05, .07, { collide: false })
  cyl(plastic, 1.12, Y3 + .03, -80.32, .035, .035, .22); cyl(m.black, 1.12, Y3 + .25, -80.32, .018, .018, .025)
  cyl(plastic, -.9, Y3, -80.9, .035, .035, .22); { const b = new T.CylinderGeometry(.035, .035, .22, 10); b.rotateZ(Math.PI / 2); b.translate(-1.15, Y3 + .035, -80.55); w.batch(plastic, b) }
  w.box(m.black, -.55, Y3, -81.1, .34, .05, .28, { rot: .9, collide: false })
  cyl(m.metal, 6.2, Y3, -85.2, .2, .16, .34, 14)
  w.box(m.cloth, 4.3, Y3 + .14, -78.25, 1.5, .05, .8, { rot: .35, collide: false })
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + .3, L = 1.5, g = new T.CylinderGeometry(.02, .02, L, 5); g.translate(0, L / 2, 0); g.rotateX(.22); g.rotateY(a); g.translate(-2.4, Y3, -78.3); w.batch(m.black, g) }
  w.box(m.black, -2.4, Y3 + 1.38, -78.35, .2, .16, .3, { collide: false }); { const lens = new T.CylinderGeometry(.06, .07, .12, 14); lens.rotateX(Math.PI / 2); lens.translate(-2.4, Y3 + 1.46, -78.56); w.batch(m.black, lens) }
  { const rec = new T.Mesh(new T.SphereGeometry(.012, 8, 6), emissive(0xff2020, 6)); rec.position.set(-2.35, Y3 + 1.47, -78.47); w.add(rec); w.update.push((dt, t = performance.now() / 1000) => { rec.visible = (t % 1.2) < .7 }) }
  // a work light on a stand, set up to light the chair for the camera: the room is lit like a film set
  { const lx = 2.7, lz = -78.4, lh = 1.75, tgt = V(0, Y3 + .55, -80.5)
    for (let i = 0; i < 3; i++) { const a = i * 2.09 + .4, g = new T.CylinderGeometry(.018, .018, lh, 5); g.translate(0, lh / 2, 0); g.rotateX(.16); g.rotateY(a); g.translate(lx, Y3, lz); w.batch(m.metal, g) }
    const head = V(lx, Y3 + lh + .12, lz), dir = tgt.clone().sub(head).normalize()
    const bx = new T.Mesh(new T.BoxGeometry(.36, .26, .12), m.black); bx.position.copy(head); bx.lookAt(tgt); w.add(bx)
    const face = new T.Mesh(new T.PlaneGeometry(.3, .2), emissive(0xfff0dc, 16)); face.position.copy(head).addScaledVector(dir, .065); face.lookAt(head.clone().addScaledVector(dir, 2)); w.add(face)
    glow(w, head.clone().addScaledVector(dir, .1), 0xfff0dc, .7)
    w.lamp(head.clone().addScaledVector(dir, .2), 0xfff0dc, night ? 30 : 20, 10, { spot: true, target: tgt, shadow: true }) }
  pendant(w, m, 0, Y3 + H - .9, -79, 0xffd3a6, night ? 3 : 1.5, { ceiling: Y3 + H, dist: 8, coneI: .04 })
  w.lift = 0

  // outside: the night beyond the windows, a lit perimeter road far below, and the treeline
  for (const [x, z] of [[-30, -40], [28, -60], [-24, -95], [26, -100], [0, -120]]) { w.lamp(V(x, 6, z), 0xff9a4a, night ? 30 : 0, 22); glow(w, V(x, 6, z), 0xffa060, 2.4) }

  const env = night
    ? { fog: 0x07080b, fogD: .022, hemi: [0x3a4458, 0x0c0b09, .3], sun: [0x8ea4cc, .35, [-.3, 1, -.25]], ex: 1.9, exIn: 2.05, wet: 0, sat: .78, motes: [0xffe2c0, .35], env: .1, bloom: .5 }
    : { ...LOOK.inside, bloom: .35 }
  return {
    title: 'The Main House', night, env, amb: 'amb-inside', startInside: true,
    sky: sky(night),
    spawn: { p: V(0, 0, -1.6), yaw: 0 },
    zone: () => true,
    panes, trap: TRAP,
    enemies: [
      // hall: dug in behind the sandbags at the stair door, the desk and the columns
      { p: V(-3.3, 0, -16.3), yaw: 0, group: 1, crouch: true },
      { p: V(3.3, 0, -16.3), yaw: 0, group: 1, crouch: true },
      { p: V(-.8, 0, -8.85), yaw: 0, group: 1, crouch: true },
      { p: V(-5.2, 0, -14.3), yaw: .2, group: 1 },
      { p: V(6.6, 0, -12.6), yaw: -.3, group: 1 },
      { p: V(-7.8, 0, -16.4), yaw: .4, group: 1, rush: true },
      // offices: behind the cabinets, the partitions and the sandbags in the manager's office
      { p: V(-4, FLOORS[1], -33.2), yaw: 0, group: 2, crouch: true },
      { p: V(1.4, FLOORS[1], -35.3), yaw: 0, group: 2, crouch: true },
      { p: V(-1.2, FLOORS[1], -39.3), yaw: 0, group: 2 },
      { p: V(7.4, FLOORS[1], -38.1), yaw: -.2, group: 2, crouch: true },
      { p: V(-7.5, FLOORS[1], -38.4), yaw: .3, group: 2, rush: true },
      // gallery: a display case and the barricade at the far end
      { p: V(-3.8, FLOORS[2], -58.9), yaw: .1, group: 3, crouch: true },
      { p: V(2.6, FLOORS[2], -66.4), yaw: 0, group: 3, crouch: true },
      { p: V(-2.3, FLOORS[2], -66.2), yaw: .1, group: 3 },
      { p: V(6.8, FLOORS[2], -65.8), yaw: -.4, group: 3, rush: true },
    ],
    objectives: [
      { text: 'Clear the entrance hall', clear: [1] },
      { text: 'Go up to the first floor', reach: [-3, -26.5, 3, -24.6], y: FLOORS[1] },
      { text: 'Clear the offices', clear: [2] },
      { text: 'Go up to the second floor', reach: [-3, -51, 3, -49.1], y: FLOORS[2] },
      { text: 'Clear the gallery', clear: [3] },
      { text: 'Find the hostage on the top floor', reach: [TRAP.x0, -79.5, TRAP.x1, TRAP.z0 - .4], y: FLOORS[3], trap: true },
    ],
  }
}
export const meta = { title: 'The Main House', blurb: 'Three floors up to the hostage room', times: ['night', 'day'], hidden: true }
