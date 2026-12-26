// THE RIVER DOCKS (Chapter 2 only, hidden from the map cards): where the ambulance ends up. Rain on the quays at
// night; everything runs one way, south along -z: the crash by the dock road, the gate and its booth, a yard of
// stacked containers under a gantry crane with a searchlight in its cab, a long warehouse with racking and a
// forklift, out through its back doors onto the quay, and a wooden jetty with a boat tied up at the end of it.
import * as T from 'three'
import { V, kitMats, crate, pallet, barrier, drum, sandbags, door, debris, streetLamp, flood, fence, truck, glow, sign, graffiti, rnd, rr } from '../kit.js'
import { prop, emissive } from '../mats.js'
import { LOOK, sky, slab, ground, mats } from './common.js'

export function build(w, opts) {
  rnd.seed(717)
  const m = kitMats()
  const wet = mats.asphalt({ tint: 0x4e5052, dirt: .9 })
  ground(w, wet, 260)
  const conc = mats.floor({ tint: 0x77746c })

  // ---------------------------------------------------------------- the dock road and the crash (z 14..-10)
  w.box(mats.asphalt({ tint: 0x45474a }), 0, .005, 6, 10, .01, 24, { collide: false })
  for (let z = 16; z > -8; z -= 6) w.box(m.white, 0, .012, z, .14, .005, 3, { collide: false })
  // the wrecked ambulance, slewed sideways into a bollard, back doors burst, a blue lamp still turning
  const AX = 3.2, AZ = 6.5, AR = .9
  // (the ambulance model itself is the one from the chase, placed by ch2.js; this is its collision)
  w.solid(AX - 2.2, 0, AZ - 2.6, AX + 2.2, 2.8, AZ + 2.2)
  const blueL = w.lamp(V(AX, 3.3, AZ), 0x3050ff, 10, 12)
  w.box(m.concrete, AX - 2.6, 0, AZ - 3.6, .5, .9, .5)
  const shard = new T.MeshStandardMaterial({ color: 0x1a2024, roughness: .1, metalness: .8 })
  for (let i = 0; i < 30; i++) w.box(shard, AX + rr(-3, 2), .01, AZ + rr(-4, 1), rr(.03, .1), .008, rr(.03, .1), { rot: rr(0, 3), collide: false })
  // smoke from the bonnet: a few soft dark sprites that drift up
  const smokeT = new T.CanvasTexture((() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 31); g.addColorStop(0, 'rgba(60,60,60,.55)'); g.addColorStop(1, 'rgba(60,60,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c })())
  const puffs = []; for (let i = 0; i < 10; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: smokeT, depthWrite: false, transparent: true, opacity: .5 })); s.userData.t = i / 10; w.add(s); puffs.push(s) }
  const smokeAt = V(AX - Math.sin(AR) * 3.3, 2, AZ - Math.cos(AR) * 3.3)
  w.update.push(dt => { for (const s of puffs) { s.userData.t = (s.userData.t + dt * .12) % 1; const k = s.userData.t; s.position.copy(smokeAt).add(V(k * 1.5, k * 5, -k * .8)); s.scale.setScalar(.8 + k * 3.5); s.material.opacity = .5 * (1 - k) } })
  // a fire under the bonnet, and one headlight still burning across the road
  const fireP = smokeAt.clone().add(V(0, -.9, 0))
  const fire = new T.Mesh(new T.ConeGeometry(.35, .8, 10, 1, true), emissive(0xff8a30, 6)); fire.position.copy(fireP); w.add(fire)
  glow(w, fireP.clone().add(V(0, .2, 0)), 0xff7a20, 1.6)
  w.lamp(fireP.clone().add(V(0, .6, 0)), 0xff7a28, 16, 14, { flicker: .5 })
  w.lamp(smokeAt.clone().add(V(-Math.sin(AR) * .8, -1.2, -Math.cos(AR) * .8)), 0xfff0d8, 30, 24, { spot: true, target: V(-8, 0, -2) })
  w.update.push(dt => { fire.scale.y = .8 + Math.random() * .5 })
  let bt = 0; w.update.push(dt => { bt += dt; blueL.power = (bt * 1.6 % 1) < .5 ? 10 : 1 })
  // the road edges: kerbs, a crash barrier, lamps
  for (const sd of [-1, 1]) w.box(m.concrete, sd * 5.2, 0, 6, .3, .14, 24, { collide: false })
  barrier(w, m, -7.2, 9, .05, 2.4); barrier(w, m, -7.4, 4, -.1, 2.4)
  streetLamp(w, m, -6, 12, 0, 0xffa45a, 24, { dist: 20, h: 8 }); streetLamp(w, m, 6.4, -2, Math.PI, 0xffa45a, 22, { dist: 20, h: 8 })
  // walls of the neighbouring yards so the road reads as a road
  const yardW = mats.render({ color: 0x8e8a80, brick: .5, peel: .3 })
  w.wall(yardW, 'z', -10, 20, -9, 0, 2.6, .3); w.wall(yardW, 'z', -10, 20, 9.5, 0, 2.6, .3)
  w.wall(yardW, 'x', -9, 9.5, 20, 0, 2.6, .3)

  // ---------------------------------------------------------------- the gate (z -10)
  const GZ = -10
  fence(w, m, -22, GZ, -3.4, GZ, 2.6); fence(w, m, 3.4, GZ, 22, GZ, 2.6)
  fence(w, m, -24, GZ, -22, GZ, 2.6); fence(w, m, 22, GZ, 24, GZ, 2.6)
  w.solid(-24.2, 0, GZ - .1, -3.4, 2.6, GZ + .1); w.solid(3.4, 0, GZ - .1, 24.2, 2.6, GZ + .1)
  for (const sd of [-1, 1]) w.box(m.paintMetal, sd * 3.4, 0, GZ, .2, 2.8, .2)
  w.box(m.metal, -3.4 + 1.6 * Math.cos(1.1), 0, GZ - 1.6 * Math.sin(1.1), .05, 2.4, 3.2, { rot: Math.PI / 2 + 1.1, collide: false })
  // the gate booth, its window lit, the striped arm up
  const booth = prop(0xc8c2b0, { rough: .7, stain: 1 })
  w.box(booth, 6, 0, GZ - 2.6, 2.4, 2.5, 2.4); w.box(m.concrete, 6, 2.5, GZ - 2.6, 2.8, .2, 2.8, { collide: false })
  w.box(emissive(0xffd8a0, 1.8), 4.78, 1.1, GZ - 2.6, .02, .9, 1.6, { collide: false })
  w.lamp(V(4.3, 1.8, GZ - 2.6), 0xffd0a0, 5, 7)
  sign(w, 'BRANNOC QUAY', 6, 2.95, GZ - 1.38, 0, { w: 1.6, h: .4, size: 52, bg: '#1d2a3a', fg: '#e0e6ea' })
  w.box(prop(0xc02a20, { rough: .5 }), 3.3, 1.05, GZ - 1.1, .12, 3.2, .12, { collide: false })
  sandbags(w, m, -6, GZ - 3, 0, 4, 2); sandbags(w, m, 9, GZ - 5.5, -.4, 3, 2); barrier(w, m, -1.8, GZ - 6.5, 1.57, 2.4)
  flood(w, m, -8, GZ - 1.2, V(0, 0, GZ - 10), 0xe8eeff, 60, { h: 3.4, dist: 26 })

  // ---------------------------------------------------------------- the container yard (z -14..-62)
  slab(w, conc, -24, -12, 24, -62, .02, .04, { collide: false })
  const cols = [0x8a2a22, 0x2a4a6a, 0x3a5a3a, 0xa8742a, 0x6a6a68, 0x9a3a1a, 0x24506a].map(c => prop(c, { metal: .5, rough: .55, stain: 1 }))
  const rib = prop(0x1a1a18, { rough: .8 })
  const container = (x, z, rot, len = 6.1, stack = 1, col) => {
    for (let i = 0; i < stack; i++) {
      const c = col ?? cols[(rnd() * cols.length) | 0]
      w.box(c, x, i * 2.6, z, 2.44, 2.6, len, { rot })
      // the door end and a couple of dark seams so the boxes read as containers
      const ex = Math.sin(rot) * len / 2, ez = Math.cos(rot) * len / 2
      w.box(rib, x + ex * 1.003, i * 2.6 + .1, z + ez * 1.003, 2.3, 2.4, .02, { rot, collide: false })
      w.box(rib, x - ex * 1.003, i * 2.6 + .1, z - ez * 1.003, 2.3, 2.4, .02, { rot, collide: false })
    }
  }
  // lanes run north-south; cross gaps at z -27 and -46 so you can work your way across
  for (const [x, z, len, st, rot] of [
    [-18, -18, 12.2, 2, 0], [-14.8, -19, 6.1, 1, 0], [-18, -35, 12.2, 1, 0], [-14.6, -36, 12.2, 2, 0], [-18, -54, 12.2, 2, 0], [-14.6, -56, 6.1, 1, 0],
    [-8, -17, 6.1, 1, 0], [-8.4, -35, 6.1, 2, .05], [-7.6, -53.5, 12.2, 1, 0],
    [7.4, -19, 12.2, 1, 0], [8, -35.5, 6.1, 1, -.04], [7.6, -54, 12.2, 2, 0],
    [14.6, -18.5, 12.2, 2, 0], [18, -20, 6.1, 1, 0], [14.6, -36, 12.2, 1, 0], [18, -35, 12.2, 2, 0], [15, -55, 12.2, 1, 0], [18.2, -54, 6.1, 2, 0],
    [-1, -40.5, 6.1, 1, Math.PI / 2], [2.4, -24.5, 6.1, 1, Math.PI / 2 + .1],
  ]) container(x, z, rot, len, st)
  pallet(w, m, -3.4, 0, -30.4, .3, 3); crate(w, m, 3.6, 0, -47.6, 1, .2); crate(w, m, 4.4, 0, -48.6, .9, -.3); drum(w, m, -4, 0, -58.4); drum(w, m, -3.3, 0, -59)
  debris(w, m, [-20, -61, 20, -13], 220, { papers: 10 })
  // the gantry crane over the middle of the yard: two A-frame legs, a box girder, the cab with its lamp
  const yellow = prop(0xc89a2a, { metal: .5, rough: .5, stain: 1 })
  for (const sd of [-1, 1]) {
    for (const dz of [-2, 2]) { const g = new T.BoxGeometry(.6, 18, .6); g.rotateX(dz > 0 ? -.1 : .1); g.translate(sd * 21.5, 9, -40 + dz); w.batch(yellow, g) }
    w.solid(sd * 21.5 - .4, 0, -42.5, sd * 21.5 + .4, 18, -37.5)
    w.box(yellow, sd * 21.5, 0, -40, 1, .6, 6.4)
  }
  w.box(yellow, 0, 17.6, -40, 45, 1.6, 1.8, { collide: false })
  w.box(m.paintMetal, 4, 15.2, -40, 2.4, 2.2, 2.2, { collide: false })
  w.box(emissive(0xfff0c8, 1.2), 4, 15.9, -38.88, 2, .9, .02, { collide: false })
  for (let i = 0; i < 4; i++) { const g = new T.CylinderGeometry(.02, .02, 12, 4); g.translate(-3 + i * .5, 11.5, -40); w.batch(m.metal, g) }
  w.box(m.metal, -2.25, 5.2, -40, 2, .3, 1.2, { collide: false })
  const craneLamp = V(4, 15, -38.8)
  for (let x = -18; x <= 18; x += 12) { glow(w, V(x, 17.2, -39), 0xffd090, .6); w.lamp(V(x, 16.8, -39.5), 0xffc890, 18, 24) }
  streetLamp(w, m, -22.5, -26, 0, 0xffa45a, 30, { dist: 22, h: 9 }); streetLamp(w, m, 22.5, -50, Math.PI, 0xffa45a, 30, { dist: 22, h: 9 })
  flood(w, m, -11.2, -27.4, V(-11, 0, -40), 0xe8eeff, 45, { h: 3, dist: 22 }); flood(w, m, 11.4, -45.2, V(11, 0, -30), 0xe8eeff, 45, { h: 3, dist: 22 })
  w.lamp(V(0, 4, -47), 0xffc890, 10, 14)
  fence(w, m, -24, GZ, -24, -62, 2.6); fence(w, m, 24, GZ, 24, -62, 2.6)
  w.solid(-24.2, 0, -62, -23.8, 2.6, GZ); w.solid(23.8, 0, -62, 24.2, 2.6, GZ)

  // ---------------------------------------------------------------- the warehouse (x -13..13, z -62..-88)
  const WX = 13, WZ0 = -62, WZ1 = -88, WH = 8
  const shedW = mats.render({ color: 0x6e7470, brick: .15, peel: .25 })
  const wfloor = mats.floor({ tint: 0x6e6c66 })
  slab(w, wfloor, -WX, WZ0, WX, WZ1, .03, .05)
  w.wall(shedW, 'x', -24, -WX, WZ0, 0, 2.6, .3); w.wall(shedW, 'x', WX, 24, WZ0, 0, 2.6, .3)
  w.wall(shedW, 'x', -WX, WX, WZ0, 0, WH, .3, [{ at: 0, w: 5.2, y0: 0, y1: 4.6, open: true }, ...[-9, -5.5, 5.5, 9].map(x => ({ at: x, w: 2, y0: 5.4, y1: 6.6 }))])
  w.wall(shedW, 'x', -WX, WX, WZ1, 0, WH, .3, [{ at: 0, w: 5.2, y0: 0, y1: 4.6, open: true }])
  w.wall(shedW, 'z', WZ1, WZ0, -WX, 0, WH, .3); w.wall(shedW, 'z', WZ1, WZ0, WX, 0, WH, .3)
  // the roof: a shallow pitch of dark sheet on steel trusses
  const sheet = prop(0x3a3c3a, { metal: .5, rough: .6 })
  w.box(sheet, -WX / 2, WH, (WZ0 + WZ1) / 2, WX + .4, .12, WZ0 - WZ1 + .4, { rot: 0, collide: false }); w.box(sheet, WX / 2, WH, (WZ0 + WZ1) / 2, WX + .4, .12, WZ0 - WZ1 + .4, { collide: false })
  for (let z = WZ0 - 3; z > WZ1; z -= 5) w.box(m.metal, 0, WH - .6, z, 2 * WX, .3, .2, { collide: false })
  // roller doors rolled up into their drums
  for (const z of [WZ0, WZ1]) { const g = new T.CylinderGeometry(.35, .35, 5.6, 14); g.rotateZ(Math.PI / 2); g.translate(0, 4.95, z + (z === WZ0 ? -.4 : .4)); w.batch(m.paintMetal, g) }
  // racking: tall bays of pallet racking in two rows, loaded with crates and wrapped pallets
  const rackM = prop(0x2a5aa0, { metal: .5, rough: .5 }), beam = prop(0xd06a20, { metal: .5, rough: .5 }), wrap = prop(0xc8c8c0, { rough: .3, stain: .3 })
  const racking = (x, z0, z1) => {
    for (let z = z0; z >= z1; z -= 2.8) for (const dx of [-.55, .55]) w.box(rackM, x + dx, 0, z, .08, 5.2, .08, { collide: false })
    for (const y of [1.7, 3.4, 5.1]) for (const dx of [-.55, .55]) w.box(beam, x + dx, y, (z0 + z1) / 2, .06, .12, z0 - z1, { collide: false })
    w.solid(x - .65, 0, z1, x + .65, 5.2, z0)
    for (let z = z0 - 1.4; z > z1; z -= 2.8) for (const y of [0, 1.82, 3.52]) if (rnd() < .75) { w.box(m.wood, x, y, z, 1.1, .14, 1.2, { collide: false }); w.box(rnd() < .5 ? wrap : m.darkwood, x, y + .14, z, 1, rr(.6, 1.2), 1.1, { collide: false }) }
  }
  racking(-8.5, -66, -82); racking(-4.8, -66, -82); racking(4.8, -66, -82); racking(8.5, -66, -82)
  // a forklift parked half across the aisle, forks up
  const fk = prop(0xd0a020, { metal: .4, rough: .5, stain: 1 })
  w.box(fk, 1.6, .3, -73, 1.2, 1.2, 2.2, { rot: .4 }); w.box(m.black, 1.6, 1.5, -73.3, 1.1, 1, 1.2, { rot: .4, collide: false })
  w.box(m.metal, 1.6 + Math.sin(.4) * 1.3, 0, -73 + Math.cos(.4) * 1.3, 1, 2.6, .12, { rot: .4, collide: false })
  w.box(m.metal, 1.6 + Math.sin(.4) * 1.7, 1.1, -73 + Math.cos(.4) * 1.7, .9, .06, .9, { rot: .4, collide: false })
  crate(w, m, -1.8, 0, -68, 1, .2); crate(w, m, -1.6, 1, -68.2, .8, .5); crate(w, m, 2.2, 0, -82.6, 1, -.2); pallet(w, m, -1.4, 0, -84.4, .1, 4); pallet(w, m, -11.2, 0, -64.4, .3, 3); pallet(w, m, 11.4, 0, -85.8, .2, 2)
  drum(w, m, 11.8, 0, -64.2); drum(w, m, 11.2, 0, -64.9); drum(w, m, -11.8, 0, -86.3)
  debris(w, m, [-WX + .4, WZ1 + .4, WX - .4, WZ0 - .4], 220, { papers: 30 })
  halberdMark(w, -WX + .17, 3.2, -75)
  // sodium high-bays, one dead, and a cold light over the office door
  for (const [x, z, on] of [[-6.6, -67, 1], [6.6, -67, 1], [-6.6, -76, 1], [6.6, -76, 0], [-6.6, -85, 1], [6.6, -85, 1], [0, -75, 1]]) {
    w.box(on ? emissive(0xffb870, 3) : m.black, x, WH - 1.4, z, .5, .1, .5, { collide: false })
    if (on) w.lamp(V(x, WH - 1.7, z), 0xffb070, 22, 16)
  }

  // ---------------------------------------------------------------- the quay and the jetty (z -88..-114)
  const QZ = -100
  slab(w, conc, -24, WZ1, 24, QZ, .02, .04, { collide: false })
  w.wall(shedW, 'x', -24, -WX, WZ1, 0, 2.6, .3); w.wall(shedW, 'x', WX, 24, WZ1, 0, 2.6, .3)
  // the quay edge: a kerb, bollards, tyres hung over the side; the river below
  w.box(m.concrete, 0, 0, QZ + .2, 48, .25, .4, { collide: false })
  w.solid(-24, 0, QZ - .2, -1.6, 1.4, QZ + .1); w.solid(1.6, 0, QZ - .2, 24, 1.4, QZ + .1)
  w.solid(-24.3, 0, QZ, -23.9, 2.6, WZ1); w.solid(23.9, 0, QZ, 24.3, 2.6, WZ1)
  for (let x = -20; x <= 20; x += 5) if (Math.abs(x) > 2) { const g = new T.CylinderGeometry(.22, .28, .6, 12); g.translate(x, .3, QZ + .6); w.batch(m.paintMetal, g) }
  for (let x = -18; x <= 18; x += 7) { const g = new T.TorusGeometry(.4, .14, 8, 18); g.translate(x, -.6, QZ - .05); w.batch(m.rubber, g) }
  const water = new T.Mesh(new T.PlaneGeometry(300, 120), new T.MeshStandardMaterial({ color: 0x06090c, roughness: .08, metalness: .9 }))
  water.rotation.x = -Math.PI / 2; water.position.set(0, -1.6, QZ - 60); w.add(water)
  w.box(m.concrete, 0, -3, QZ - 1.5, 300, .01, .01, { collide: false })
  // the jetty: timber deck on piles, out to the boat
  const deck = mats.timber({ tint: 0x8a7a64 })
  const JZ1 = -114
  w.box(deck, 0, -.12, (QZ + JZ1) / 2, 3, .14, QZ - JZ1)
  for (let z = QZ - 1; z > JZ1; z -= 2.6) for (const sd of [-1, 1]) { const g = new T.CylinderGeometry(.14, .14, 3, 8); g.translate(sd * 1.35, -1.5, z); w.batch(m.darkwood, g) }
  for (const sd of [-1, 1]) { w.solid(sd * 1.5 - .05, 0, JZ1, sd * 1.5 + .05, 1.2, QZ); w.box(m.darkwood, sd * 1.45, 0, (QZ + JZ1) / 2, .08, .9, QZ - JZ1, { collide: false }) }
  w.solid(-1.6, 0, JZ1 - .2, 1.6, 1.2, JZ1)
  // the boat: a grey river launch with a wheelhouse, tied alongside at the end of the jetty
  const hull = prop(0x4a5056, { metal: .4, rough: .45, stain: 1 }), cabin = prop(0xd0d0c8, { rough: .5, stain: .8 })
  const BX = 3.9, BZ = -109.5
  w.box(hull, BX, -1.3, BZ, 2.8, 1.5, 9, { collide: false }); w.box(hull, BX, -1.3, BZ - 5.1, 1.8, 1.5, 1.4, { rot: 0, collide: false })
  w.box(cabin, BX, .2, BZ + 1, 2.2, 1.7, 2.8, { collide: false }); w.box(m.black, BX, 1.05, BZ - .42, 2, .6, .02, { collide: false })
  w.box(m.metal, BX, 1.9, BZ + 1, .06, 1.4, .06, { collide: false })
  const nav = [V(BX - 1.1, 1.95, BZ - .3), V(BX + 1.1, 1.95, BZ - .3)]
  glow(w, nav[0], 0xff2020, .3); glow(w, nav[1], 0x20ff40, .3)
  const boatLamp = w.lamp(V(BX, 2.2, BZ + 1), 0xfff0d8, 0, 9);
  for (const z of [-104, -112]) { const g = new T.CylinderGeometry(.015, .015, 2, 4); g.rotateX(Math.PI / 2); g.rotateY(.6); g.translate(2, .2, z); w.batch(m.cloth, g) }
  streetLamp(w, m, -6, QZ + 2, 0, 0xfff0d0, 22, { dist: 22, h: 8 }); streetLamp(w, m, 8, QZ + 2, Math.PI, 0xfff0d0, 22, { dist: 22, h: 8 })
  // far bank: a line of dark warehouses and a few lit windows across the water
  for (let x = -120; x < 120; x += rr(14, 26)) { const hh = rr(6, 16); w.box(m.black, x, -1.6, QZ - 110, rr(10, 20), hh, 8, { collide: false }); if (rnd() < .5) glow(w, V(x + rr(-3, 3), rr(1, hh - 3), QZ - 105.9), 0xffc070, .5) }

  const env = { ...LOOK.night, fog: 0x0a0d12, fogD: .022, hemi: [0x34445e, 0x0c0b09, .3], ex: 1.75, exIn: 1.8, wet: .9, bloom: .55, bloomT: 1.6, motes: [0xc8d0ff, .1] }
  return {
    title: 'The River Docks', night: true, env, amb: 'amb-rain',
    sky: sky(true),
    spawn: { p: V(-.6, 0, 3.6), yaw: 0 },
    zone: p => p.z < WZ0 && p.z > WZ1 && Math.abs(p.x) < WX,
    wreck: { x: AX, z: AZ, r: AR }, craneLamp, boat: { x: BX, z: BZ, lamp: boatLamp },
    enemies: [],
    objectives: [{ text: 'Reach the boat', reach: [-1.5, -114, 1.5, -108] }],
  }
}
export const meta = { title: 'The River Docks', blurb: 'Container yard, warehouse and the jetty', times: ['night'], hidden: true }

// Halberd's mark stencilled on a wall: the crow's-foot halberd in a ring
function halberdMark(w, x, y, z) {
  graffiti(w, (g, W, H) => {
    g.strokeStyle = 'rgba(225,225,215,.8)'; g.lineWidth = 10; g.beginPath(); g.arc(W / 2, H / 2, 100, 0, Math.PI * 2); g.stroke()
    g.lineWidth = 12; g.beginPath(); g.moveTo(W / 2, 40); g.lineTo(W / 2, 220); g.stroke()
    g.beginPath(); g.moveTo(W / 2, 70); g.lineTo(W / 2 + 60, 100); g.lineTo(W / 2, 120); g.stroke()
    g.font = 'bold 30px Arial'; g.fillStyle = 'rgba(225,225,215,.8)'; g.textAlign = 'center'; g.fillText('HALBERD', W / 2, 250)
  }, x, y, z, Math.PI / 2, 2.4, 2.4)
}
