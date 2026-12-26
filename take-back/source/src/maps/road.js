// THE RIVER ROAD (Chapter 2 only, hidden from the map cards): the long straight road out of town from the back gate
// of Saint Brannoc's to the river, seen from the open back of an ambulance. Wet asphalt with a broken centre line,
// sodium street lamps, low industrial sheds and blocks of flats with a few windows still lit, a fuel station, bare
// trees, and at the end the bridge over the river. The road runs along -z for three kilometres.
import * as T from 'three'
import { V, kitMats, streetLamp, trees, fence, glow, rnd, rr } from '../kit.js'
import { emissive } from '../mats.js'
import { LOOK, sky, ground, mats } from './common.js'

export function build(w, opts) {
  rnd.seed(911)
  const m = kitMats()
  const Z0 = 60, Z1 = -3000, L = Z0 - Z1, RW = 9
  ground(w, mats.dirt({ tint: 0x55524a }), 7000)
  // the road: asphalt, kerbs, a verge each side, the centre line broken and worn
  const asphalt = mats.asphalt({ tint: 0x55585a, dirt: .8 })
  w.box(asphalt, 0, 0, (Z0 + Z1) / 2, RW, .03, L, { collide: false })
  const kerb = mats.floor({ tint: 0x8a867e })
  for (const sd of [-1, 1]) w.box(kerb, sd * (RW / 2 + .15), 0, (Z0 + Z1) / 2, .3, .12, L, { collide: false })
  const paint = new T.MeshStandardMaterial({ color: 0xbab6a6, roughness: .6 })
  for (let z = Z0; z > Z1; z -= 9) if (rnd() > .12) w.box(paint, 0, .031, z, .14, .005, 3.6, { collide: false })
  for (const sd of [-1, 1]) for (let z = Z0; z > Z1; z -= 4) if (rnd() > .3) w.box(paint, sd * (RW / 2 - .35), .031, z, .1, .005, 3.6, { collide: false })
  // street lamps, one side then the other
  let i = 0
  for (let z = Z0 - 20; z > Z1; z -= 55, i++) { const sd = i % 2 ? 1 : -1; if (rnd() < .82) streetLamp(w, m, sd * (RW / 2 + .8), z, sd > 0 ? Math.PI : 0, 0xffa45a, 26, { cone: false, dist: 24, h: 8 }); else streetLamp(w, m, sd * (RW / 2 + .8), z, sd > 0 ? Math.PI : 0, 0, 0, { h: 8 }) }
  // the buildings along the road: sheds, flats, a fuel station, gaps of waste ground with trees and fences
  const walls = [mats.render({ color: 0xa8a294, peel: .45, brick: .5 }), mats.render({ color: 0x8e9088, peel: .3, brick: .2 }), mats.render({ color: 0xb8ab94, peel: .55, brick: .6 })]
  const roof = mats.floor({ tint: 0x3a3a38 }), shed = mats.render({ color: 0x6e7470, peel: .2, brick: 0 })
  const lit = [emissive(0xffb870, 3.2), emissive(0xffe0b0, 2.6), emissive(0xb8d0ff, 2.2)], darkWin = new T.MeshStandardMaterial({ color: 0x0c0e10, roughness: .2, metalness: .6 })
  const treeList = []
  for (const sd of [-1, 1]) {
    let z = Z0
    while (z > Z1) {
      const kind = rnd(), x0 = sd * (RW / 2 + rr(7, 14))
      if (kind < .38) {
        // a block of flats: four to six storeys, a grid of windows, a few lit
        const wd = rr(14, 26), dp = rr(10, 14), fl = 4 + (rnd() * 3 | 0), h = fl * 3, cx = x0 + sd * dp / 2, cz = z - wd / 2
        w.box(walls[(rnd() * 3) | 0], cx, 0, cz, dp, h, wd, { collide: false }); w.box(roof, cx, h, cz, dp + .3, .3, wd + .3, { collide: false })
        const fx = cx - sd * (dp / 2 + .02)
        for (let f = 0; f < fl; f++) for (let a = cz + wd / 2 - 1.6; a > cz - wd / 2 + 1; a -= 2.6) {
          const r = rnd(); w.box(r < .14 ? lit[(rnd() * 3) | 0] : darkWin, fx, f * 3 + 1, a, .04, 1.3, 1.1, { collide: false })
        }
        z -= wd + rr(4, 12)
      } else if (kind < .62) {
        // a low industrial shed with a roller door and a lamp over it
        const wd = rr(18, 34), dp = rr(14, 20), h = rr(5, 7), cx = x0 + sd * dp / 2, cz = z - wd / 2
        w.box(shed, cx, 0, cz, dp, h, wd, { collide: false }); w.box(roof, cx, h, cz, dp + .4, .25, wd + .4, { collide: false })
        const fx = cx - sd * (dp / 2 + .03)
        w.box(m.paintMetal, fx, 0, cz + rr(-3, 3), .05, 4, 4.5, { collide: false })
        if (rnd() < .6) { glow(w, V(fx - sd * .3, 4.6, cz), 0xffc890, .9); w.lamp(V(fx - sd * .6, 4.4, cz), 0xffc890, 8, 12) }
        z -= wd + rr(6, 16)
      } else if (kind < .7 && z < Z0 - 200) {
        // a fuel station canopy, its strip lights still on
        const cx = sd * (RW / 2 + 9), cz = z - 8
        for (const [dx, dz] of [[-4, -5], [4, -5], [-4, 5], [4, 5]]) w.box(m.metal, cx + dx, 0, cz + dz, .3, 5, .3, { collide: false })
        w.box(m.white, cx, 5, cz, 11, .6, 14, { collide: false }); w.box(emissive(0xf0f4ff, 5), cx, 4.98, cz, 9, .02, .3, { collide: false })
        w.lamp(V(cx, 4.4, cz), 0xe8f0ff, 30, 16)
        for (const dz of [-3, 3]) w.box(m.paintMetal, cx, 0, cz + dz, .8, 1.6, .5, { collide: false })
        z -= 28
      } else {
        // waste ground: bare trees and a broken fence
        const len = rr(20, 45)
        for (let k = 0; k < len / 7; k++) treeList.push({ x: sd * (RW / 2 + rr(4, 16)), z: z - rr(0, len), s: rr(.8, 1.3) })
        if (rnd() < .6) fence(w, m, sd * (RW / 2 + 3.2), z, sd * (RW / 2 + 3.2), z - len * .8, 2)
        z -= len
      }
    }
  }
  trees(w, treeList.slice(0, 240), { h: 9 })
  // the bridge at the end: parapets, lamps, and black water under it
  const BZ0 = -2500, BZ1 = -2620
  const water = new T.Mesh(new T.PlaneGeometry(400, BZ0 - BZ1), new T.MeshStandardMaterial({ color: 0x05070a, roughness: .05, metalness: .9 }))
  water.rotation.x = -Math.PI / 2; water.position.set(0, .04, (BZ0 + BZ1) / 2); w.add(water)
  w.box(mats.floor({ tint: 0x6a665e }), 0, 0, (BZ0 + BZ1) / 2, RW + 3, .06, BZ0 - BZ1, { collide: false })
  for (const sd of [-1, 1]) {
    w.box(kerb, sd * (RW / 2 + 1.2), 0, (BZ0 + BZ1) / 2, .5, 1.1, BZ0 - BZ1, { collide: false })
    for (let z = BZ0 - 10; z > BZ1; z -= 30) streetLamp(w, m, sd * (RW / 2 + 1.2), z, sd > 0 ? Math.PI : 0, 0xfff0d0, 18, { cone: false, dist: 20, h: 7 })
  }
  const env = { ...LOOK.night, fog: 0x080a0e, fogD: .018, hemi: [0x34445e, 0x0c0b09, .34], ex: 1.8, exIn: 1.8, wet: .45, bloom: .6, bloomT: 1.5, motes: [0xc8d0ff, .1] }
  return {
    title: 'The River Road', night: true, env, amb: 'amb-night',
    sky: sky(true),
    spawn: { p: V(0, .9, 0), yaw: Math.PI },
    zone: () => false,
    enemies: [],
    objectives: [{ text: 'Hold them off', cond: () => false }],
  }
}
export const meta = { title: 'The River Road', blurb: 'The chase to the river', times: ['night'], hidden: true }
