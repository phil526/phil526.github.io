// HOLLOW GROUND (Chapter 4 only, hidden from the map cards): the forward base Matthews' unit built, now Halberd's.
// The last hour of the night, going grey in the east. The route runs straight ahead along -z and never turns back:
//   the dry river (a stony channel between earth banks, under an old road bridge) -> the perimeter fence, washed
//   out where it crosses the riverbed -> the motor pool (lorries, two floodlight masts, a water tower with a sniper)
//   -> the comms block (server room second door on the left, the barracks lockers, the armoury) -> out of the back
//   door onto the airstrip at dawn, where the helicopter comes for him, and the gate where Varga waits.
import * as T from 'three'
import { V, kitMats, crate, pallet, drum, sandbags, barrier, debris, fence, truck, locker, table, chair, pendant, glow, sign, grass, trees, rnd, rr } from '../kit.js'
import { prop, emissive } from '../mats.js'
import { sr } from '../simready.js'
import { LOOK, sky, slab, ground, mats } from './common.js'
import { crowTag, halberdCrate } from '../storykit.js'

// the comms block: x -12..12, z CZ0..CZ1; the airstrip beyond it
export const CZ0 = -130, CZ1 = -176, SZ = -320

export function build(w, opts) {
  rnd.seed(4404)
  const m = kitMats()
  const earth = mats.dirt({ tint: 0x6e6452 }), mud = mats.dirt({ tint: 0x5a5244 }), tarmac = mats.asphalt({ tint: 0x5a5c5e, dirt: .9 })
  const conc = m.concrete, blast = prop(0x9a968a, { rough: .95, stain: 1, scale: 1.2 }), hesco = prop(0x8a7a5c, { base: 'wall.concrete', rough: 1, stain: .8, scale: .8 })
  ground(w, mud, 420)

  // ---------------------------------------------------------------------------------- the dry river (z 14..-46)
  // two earth banks either side of a stony channel; you are down in it, out of sight of the base
  const bank = (sd, z0, z1, top = 2.8) => {
    const s = new T.Shape(); s.moveTo(sd * 7, 0); s.lineTo(sd * 9.8, top); s.lineTo(sd * 40, top); s.lineTo(sd * 40, 0); s.lineTo(sd * 7, 0)
    const g = new T.ExtrudeGeometry(s, { depth: z0 - z1, bevelEnabled: false, steps: 1 }); g.translate(0, 0, z1); w.batch(earth, g)
    w.solid(sd * 7.6, 0, z1, sd * 40, top + 3, z0)
  }
  bank(-1, 16, -44); bank(1, 16, -44)
  w.solid(-8, 0, 16, 8, 4, 17)   // behind the start
  // the riverbed: dried mud with cracks, stones washed into the bends, dead reeds along the edges
  w.box(mats.dirt({ tint: 0x7a705c }), 0, .005, -14, 14, .01, 60, { collide: false })
  const stone = prop(0x8a8478, { base: 'wall.concrete', rough: .95, scale: .5, stain: .7 })
  const rocks = []
  for (let i = 0; i < 90; i++) {
    const x = rr(-6.6, 6.6), z = rr(-44, 14), s = rr(.08, .42) * (Math.abs(x) > 5 ? 1.6 : 1)
    if (Math.abs(x) < 1.4 && s > .2) continue
    const g = new T.DodecahedronGeometry(s, 0); g.scale(1, rr(.45, .8), rr(.8, 1.3)); g.rotateY(rr(0, 3)); g.translate(x, s * .3, z); rocks.push(g)
  }
  for (const g of rocks) w.batch(stone, g)
  for (const [x, z, s] of [[-5.2, 2, 1], [4.8, -9, 1.2], [-4.6, -26, 1.1], [5.4, -34, .9]]) { w.box(stone, x, 0, z, 1.4 * s, .9 * s, 1.8 * s, { rot: rr(0, 3) }) }
  grass(w, [-7, -44, -4.6, 14], 120, { color: 0x6e6450, size: 1.3 }); grass(w, [4.6, -44, 7, 14], 120, { color: 0x6e6450, size: 1.3 })
  grass(w, [-30, -44, -10, 14], 260, { color: 0x5e5a48, size: 1.1, y: 2.8 }); grass(w, [10, -44, 30, 14], 260, { color: 0x5e5a48, size: 1.1, y: 2.8 })
  trees(w, [{ x: -12, z: -4, y: 2.8, s: .9 }, { x: 13, z: -18, y: 2.8, s: 1.1 }, { x: -15, z: -30, y: 2.8, s: .8 }, { x: 18, z: 4, y: 2.8, s: 1 }, { x: -22, z: 8, y: 2.8, s: 1.2 }], { bark: 0x5a564c, h: 8 })
  // the old road bridge across the river: a concrete deck on two piers, and a burnt-out car under it
  w.box(conc, 0, 3.4, -20, 40, .7, 7, { collide: false })
  for (const sd of [-1, 1]) { w.box(conc, sd * 5.2, 0, -20, 1, 3.4, 5.4); w.box(conc, 0, 4.1, -20 + sd * 3.4, 40, .9, .25, { collide: false }) }
  // somebody camped under the bridge: an oil lamp left burning on a crate by the car pulls you on along the bed
  w.box(prop(0x5a4630, { rough: .9 }), 1.4, 0, -21.2, .5, .4, .4); w.box(emissive(0xffa040, 4), 1.4, .4, -21.2, .06, .12, .06, { collide: false })
  glow(w, V(1.4, .48, -21.2), 0xffa040, .5); w.lamp(V(1.4, .7, -21.2), 0xffa050, 6, 7, { flicker: .1 })
  // the bridge's underside lit faintly by it, the deck edge catching the dawn
  for (const sd of [-1, 1]) w.box(conc, sd * 5.2, 3.4, -20, 1.6, .3, 6, { collide: false })   // pier caps
  { const car = prop(0x2a2622, { metal: .4, rough: .8, stain: 1 }); w.box(car, -2.6, .25, -18.6, 1.8, .8, 4.2, { rot: .4 }); w.box(car, -2.7, 1.05, -18.4, 1.6, .55, 2.2, { rot: .4 }); w.box(m.black, -2.6, 0, -18.6, 1.9, .3, 3.6, { rot: .4, collide: false }) }
  debris(w, m, [-6, -24, 6, -16], 60)
  // an old drainage pipe coming out of the bank
  { const g = new T.CylinderGeometry(.9, .9, 4, 18, 1, true); g.rotateZ(Math.PI / 2); g.translate(-8.4, .9, -36); w.batch(conc, g) }

  // -------------------------------------------------------------- the perimeter fence (z -46) and the patrol road
  fence(w, m, -60, -46, -1.7, -46, 2.8); fence(w, m, 1.7, -46, 60, -46, 2.8)
  // where it crosses the riverbed the flood took the ground out from under it: the wire hangs over a gap
  { const tx = fenceTexFor(m); const ms = new T.Mesh(new T.PlaneGeometry(3.4, 1), tx); ms.position.set(0, 2.3, -46); ms.rotation.z = .04; w.add(ms) }
  w.box(m.metal, 0, 2.8, -46, 3.6, .05, .05, { collide: false })
  razor(w, m, -60, -1.7, -46, 2.9); razor(w, m, 1.7, 60, -46, 2.9)
  w.box(mud, 0, -.2, -46, 3.4, .2, 1.4, { collide: false })   // the washed-out hollow under it
  sign(w, 'MILITARY ZONE', -5, 1.6, -45.9, Math.PI, { w: 1.2, h: .5, size: 50, bg: '#c8b41a' })
  sign(w, 'NO ENTRY', 6.5, 1.6, -45.9, Math.PI, { w: 1, h: .45, size: 62, bg: '#c02018', fg: '#f0ece0' })
  w.box(tarmac, 0, .006, -54, 120, .012, 8, { collide: false })
  // the guard tower by the river crossing, with its searchlight on the roof
  { const tx = -13, tz = -55
    for (const [dx, dz] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) w.box(m.darkwood, tx + dx, 0, tz + dz, .22, 6, .22)
    w.box(m.plank, tx, 6, tz, 3.4, .2, 3.4); w.box(m.darkwood, tx, 6.2, tz, 3.4, 1.1, 3.4, { collide: false }); w.box(m.rust, tx, 8.4, tz, 3.8, .12, 3.8, { collide: false })
    for (const [dx, dz] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) w.box(m.darkwood, tx + dx, 7.3, tz + dz, .12, 1.1, .12, { collide: false })
    w.box(m.black, tx + 1.2, 8.55, tz - 1.2, .5, .4, .5, { collide: false }) }
  // blast walls down both sides from the fence to the comms block, and across the far end of the airstrip
  const tWalls = (x, z0, z1) => { for (let z = z0; z > z1; z -= 1.6) { w.box(blast, x, 0, z - .8, .6, 3.6, 1.5); w.box(blast, x, 0, z - .8, 1.6, .5, 1.5, { collide: false }) } }
  tWalls(-27.5, -58, CZ0 + 2); tWalls(27.5, -58, CZ0 + 2)
  w.solid(-60, 0, -58.5, -27.2, 4, -57.5); w.solid(27.2, 0, -58.5, 60, 4, -57.5)   // the road ends at the walls

  // ------------------------------------------------------------------------------- the motor pool (z -58..-128)
  w.box(tarmac, 0, .008, -93, 54, .016, 70, { collide: false })
  for (let z = -64; z > -124; z -= 8) w.box(m.white, -8, .018, z, .12, .004, 4, { collide: false })
  truck(w, m, -15, -71, Math.PI); truck(w, m, -15, -84, Math.PI); truck(w, m, 16, -77, 0); truck(w, m, -3, -103, .35); truck(w, m, 14, -116, -.2)
  crowTag(w, -13.6, 1.3, -71, Math.PI / 2, 1.1); crowTag(w, 14.6, 1.3, -77, -Math.PI / 2, 1.1)
  for (const [x, z, r] of [[-6, -66, .2], [7, -88, -.3], [-21, -96, 0], [4, -112, .6]]) { halberdCrate(w, x, 0, z, r); if (rnd() < .6) halberdCrate(w, x + .1, .7, z, r + .2) }
  for (const [x, z] of [[9, -66], [9.8, -66.6], [-23, -110], [-22.3, -110.8], [21, -98], [5, -124]]) drum(w, m, x, 0, z)
  sandbags(w, m, 2, -82, 0, 4, 2); sandbags(w, m, -6, -94, .3, 3, 2); sandbags(w, m, 9, -104, -.2, 4, 2); sandbags(w, m, -10, -120, 0, 4, 3)
  barrier(w, m, -1, -74, .1, 3); barrier(w, m, 20, -88, Math.PI / 2, 3)
  pallet(w, m, 22, 0, -66, .3, 3); pallet(w, m, -22, 0, -80, 1.2, 2)
  // the open-fronted vehicle shed on the left
  { const sx0 = -27, sx1 = -17, sz0 = -98, sz1 = -126
    w.box(conc, sx0 + .2, 0, (sz0 + sz1) / 2, .4, 4.6, sz0 - sz1); w.box(m.rust, (sx0 + sx1) / 2, 4.6, (sz0 + sz1) / 2, sx1 - sx0 + 1, .12, sz0 - sz1 + 1, { collide: false })
    for (let z = sz0; z >= sz1; z -= 7) w.box(m.metal, sx1, 0, z, .25, 4.6, .25)
    w.box(conc, (sx0 + sx1) / 2, 0, sz0, sx1 - sx0, 4.6, .3); w.box(conc, (sx0 + sx1) / 2, 0, sz1, sx1 - sx0, 4.6, .3)
    pendant(w, m, -22, 4.4, -106, 0xffc890, 6); pendant(w, m, -22, 4.4, -119, 0xffc890, 4)
    for (const [z, r] of [[-108, 1.5], [-120, 1.7]]) { w.box(prop(0x4a4e3e, { metal: .3, rough: .7, stain: 1 }), -22, .4, z, 2.2, 1.4, 4.6, { rot: r - Math.PI / 2 }); w.box(m.black, -22, 0, z, 2.3, .4, 4.2, { rot: r - Math.PI / 2, collide: false }) }
    debris(w, m, [-26, -125, -18, -99], 40) }
  // the water tower (a sniper lies on its walkway)
  { const wx = 19, wz = -97
    for (const [dx, dz] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) { const g = new T.CylinderGeometry(.12, .16, 9, 8); g.translate(wx + dx, 4.5, wz + dz); w.batch(m.rust, g); w.solid(wx + dx - .2, 0, wz + dz - .2, wx + dx + .2, 9, wz + dz + .2) }
    for (const y of [2.6, 5.6]) for (const [ax, az, L, rx] of [[0, -1.6, 3.2, 0], [0, 1.6, 3.2, 0]]) w.box(m.rust, wx + ax, y, wz + az, L, .08, .08, { collide: false })
    w.box(m.rust, wx, 9, wz, 4.6, .12, 4.6); w.solid(wx - 2.3, 9, wz - 2.3, wx + 2.3, 9.12, wz + 2.3)
    for (const sd of [-1, 1]) { w.box(m.metal, wx + sd * 2.25, 9.1, wz, .05, 1, 4.6, { collide: false }); w.box(m.metal, wx, 9.1, wz + sd * 2.25, 4.6, 1, .05, { collide: false }) }
    const g = new T.CylinderGeometry(1.9, 1.9, 3.4, 20); g.translate(wx, 11, wz); w.batch(m.rust, g)
    const c = new T.ConeGeometry(2, .8, 20); c.translate(wx, 13.1, wz); w.batch(m.rust, c)
    w.box(m.metal, wx - 2.3, 0, wz + 1.2, .5, 9, .06, { collide: false }) }
  // two floodlight masts: shoot their lamps out and the yard goes dark
  const masts = []
  for (const [x, z, tx, tz] of [[-20, -90, -2, -78], [21, -112, 2, -104]]) {
    w.box(m.metal, x, 0, z, .3, 11, .3); w.box(m.metal, x, 11, z, 1.6, .12, .3, { collide: false })
    const head = V(x + (tx - x) * .02, 11.3, z + (tz - z) * .02), dir = V(tx, 0, tz).sub(head).normalize()
    // a lamp bank: a frame on the crossbar holding three round floods, all tipped down at the yard
    const bank = new T.Group(); bank.position.copy(head); bank.lookAt(V(tx, 0, tz)); w.add(bank)
    const housing = new T.MeshStandardMaterial({ color: 0x2a2d30, roughness: .45, metalness: .7 }), faceM = emissive(0xf2f4ff, 4)
    const fr = new T.Mesh(new T.BoxGeometry(1.5, .08, .08), housing); fr.position.set(0, -.32, -.1); bank.add(fr)
    const fr2 = fr.clone(); fr2.position.y = .32; bank.add(fr2)
    const faces = []
    for (const lx of [-.5, 0, .5]) {
      const hs = new T.Mesh(new T.CylinderGeometry(.22, .26, .34, 20), housing); hs.rotation.x = Math.PI / 2; hs.position.set(lx, 0, -.05); bank.add(hs)
      const rim = new T.Mesh(new T.TorusGeometry(.22, .025, 6, 20), housing); rim.position.set(lx, 0, .12); bank.add(rim)
      const lens = new T.Mesh(new T.CircleGeometry(.2, 20), faceM); lens.position.set(lx, 0, .125); bank.add(lens); faces.push(lens)
      const fin = new T.Mesh(new T.BoxGeometry(.02, .36, .2), housing); fin.position.set(lx, 0, -.28); bank.add(fin)
    }
    const face = { set material(v) { for (const f of faces) f.material = v } }
    const gl = glow(w, head.clone().addScaledVector(dir, .35), 0xe8eeff, .6)
    const lamp = w.lamp(head.clone().addScaledVector(dir, .3), 0xeef2ff, 420, 42, { spot: true, target: V(tx, 0, tz), shadow: true })
    masts.push({ head, face, glow: gl, lamp, alive: true })
  }
  // a couple of sodium lamps on the walls so the yard isn't black once the masts are out
  for (const [x, z] of [[-26.6, -70], [26.6, -96], [-26.6, -124]]) { w.box(m.metal, x, 3.4, z, .5, .1, .3, { collide: false }); glow(w, V(x + Math.sign(-x) * .3, 3.35, z), 0xffa45a, .6); w.lamp(V(x + Math.sign(-x) * .6, 3.2, z), 0xffa45a, 14, 13) }

  // ------------------------------------------------------------------------------ the comms block (z -130..-176)
  const wallM = mats.paint({ lower: 0x5c6650, upper: 0xb8b29c, peel: .35 }), outer = mats.render({ color: 0xa49e8e, peel: .3, brick: .2 })
  const floorM = mats.floor({ tint: 0x77736a }), H = 3.2
  slab(w, floorM, -12, CZ0, 12, CZ1, .04, .04, { collide: false })
  w.box(mats.ceiling({ tint: 0x9a968a }), 0, H, (CZ0 + CZ1) / 2, 24, .2, CZ0 - CZ1, { collide: false })
  w.box(m.rust, 0, H + .2, (CZ0 + CZ1) / 2, 24.6, .2, CZ0 - CZ1 + .6, { collide: false })
  // outer walls: the front door, the back door; hesco bastions round the outside
  w.wall(outer, 'x', -12, 12, CZ0, 0, H + .4, .3, [{ at: 0, w: 1.6, y0: 0, y1: 2.2 }])
  w.wall(outer, 'x', -12, 12, CZ1, 0, H + .4, .3, [{ at: 0, w: 1.6, y0: 0, y1: 2.2 }])
  w.wall(outer, 'z', CZ1, CZ0, -12, 0, H + .4, .3); w.wall(outer, 'z', CZ1, CZ0, 12, 0, H + .4, .3)
  for (const sd of [-1, 1]) { for (let z = CZ0 - 1; z > CZ1; z -= 2.2) w.box(hesco, sd * 13.4, 0, z - 1.1, 2.2, 2.4, 2.1); w.solid(sd * 12.2, 0, CZ0 + 2, sd * 27.5, 3.6, CZ0 + 1.5) }
  for (let x = -26; x < 26; x += 2.2) if (Math.abs(x) > 13) w.box(hesco, x + 1.1, 0, CZ0 + .6, 2.1, 2.4, 2.2)
  sign(w, 'COMMS', 2.2, 2.5, CZ0 + .17, 0, { w: 1, h: .4, size: 70, bg: '#2a3a2e', fg: '#d8d2b8' })
  w.box(m.metal, 0, 2.3, CZ0 + .5, 2.2, .08, 1, { collide: false }); pendant(w, m, 0, 2.25, CZ0 + .7, 0xffd8a0, 5)
  // the corridor down the middle: rooms either side, doors as listed
  const XC = 1.5
  w.wall(wallM, 'z', CZ1, CZ0, -XC, 0, H, .16, [{ at: -136, w: 1.1, y0: 0, y1: 2.1 }, { at: -147, w: 1.1, y0: 0, y1: 2.1 }, { at: -165, w: 1.1, y0: 0, y1: 2.1 }])
  w.wall(wallM, 'z', CZ1, CZ0, XC, 0, H, .16, [{ at: -138, w: 1.1, y0: 0, y1: 2.1 }, { at: -153, w: 1.1, y0: 0, y1: 2.1 }])
  // left rooms: guard room (z -130..-141), the server room (-141..-156), the barracks lockers (-156..-176)
  w.wall(wallM, 'x', -12, -XC, -141, 0, H, .16); w.wall(wallM, 'x', -12, -XC, -156, 0, H, .16)
  // right rooms: ops room (-130..-146), the armoury (-146..-160), the washroom (-160..-176, shut)
  w.wall(wallM, 'x', XC, 12, -146, 0, H, .16); w.wall(wallM, 'x', XC, 12, -160, 0, H, .16)
  for (const z of [-134, -142, -150, -158, -166, -172]) { const l = pendant(w, m, 0, H - .1, z, 0xfff0d8, 5) }
  // guard room: a table, chairs, a kettle, a radio
  table(w, m, -7, -135, .2); chair(w, m, -6, -134.2, 2); chair(w, m, -8.2, -135.8, -1, true)
  w.box(m.metal, -11.3, 0, -138, .6, 1.8, 2.4); pendant(w, m, -7, H - .1, -136, 0xffd8a0, 4)
  // the server room: two rows of racks with blinking lights, a desk with the monitors facing the door
  const rackM = prop(0x2e3238, { metal: .5, rough: .45, stain: .4 }), ventM = new T.MeshStandardMaterial({ color: 0x0c0d0f, roughness: .8 })
  const leds = []
  // the front of a rack: blanking plates, rows of drive caddies with pale handles, a patch panel of cables, vents
  const rackFace = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#16181b'; g.fillRect(0, 0, 128, 256)
    for (let y = 6; y < 250; y += 22) { const kind = (y / 22 | 0) % 4
      g.fillStyle = '#24272b'; g.fillRect(6, y, 116, 19); g.fillStyle = '#0c0d0e'; g.fillRect(6, y + 18, 116, 2)
      if (kind === 0 || kind === 2) for (let x = 9; x < 118; x += 9) { g.fillStyle = '#2e3236'; g.fillRect(x, y + 2, 7, 15); g.fillStyle = '#6a6e72'; g.fillRect(x + 1, y + 13, 5, 2) }
      else if (kind === 1) { for (let x = 10; x < 118; x += 5) { g.fillStyle = '#0a0a0a'; g.fillRect(x, y + 4, 3, 6) } for (let x = 10; x < 118; x += 5) { g.strokeStyle = ['#2a4a8a', '#c8b030', '#2a2a2a', '#3a7a3a'][x % 4]; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + 1.5, y + 10); g.lineTo(x + 3, y + 22); g.stroke() } }
      else for (let x = 10; x < 118; x += 4) { g.fillStyle = '#0e0f10'; g.fillRect(x, y + 4, 2, 11) } }
    g.fillStyle = '#3a3e42'; g.fillRect(0, 0, 5, 256); g.fillRect(123, 0, 5, 256)
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return new T.MeshStandardMaterial({ map: t, roughness: .55, metalness: .4 }) })()
  const rackFaceGeo = new T.PlaneGeometry(1.08, 2.02)
  for (const rx of [-9.6, -5.4]) for (let z = -143.5; z > -155; z -= 1.3) {
    w.box(rackM, rx, 0, z, .9, 2.1, 1.1)
    const fx = rx + .456 * (rx < -7 ? 1 : -1), fp = new T.Mesh(rackFaceGeo, rackFace); fp.position.set(fx, 1.05, z); fp.rotation.y = rx < -7 ? Math.PI / 2 : -Math.PI / 2; w.add(fp)
    for (let i = 0; i < 6; i++) leds.push([rx + .46 * (rx < -7 ? 1 : -1), .5 + i * .26, z + rr(-.4, .4)])
  }
  { const gs = leds.map(([x, y, z]) => { const g = new T.BoxGeometry(.01, .02, .05); g.translate(x, y, z); return g })
    const ledM = new T.MeshBasicMaterial({ color: new T.Color(.4, 2.2, .7) }), ledA = new T.MeshBasicMaterial({ color: new T.Color(2.2, 1.1, .1) }), blink = new T.MeshBasicMaterial({ color: new T.Color(.5, 2.4, .9) })
    gs.forEach((g, i) => w.batch(i % 7 === 3 ? ledA : i % 5 === 1 ? blink : ledM, g))
    let bt = 0; w.update.push(dt => { bt += dt; blink.visible = (bt * 3.1) % 1 < .55 })
    // a strip light down the cold aisle and a blue wash off the floor
    for (let z = -144; z > -155; z -= 2.6) { w.box(m.metal, -7.5, H - .1, z, .66, .06, .66, { collide: false }); w.box(emissive(0xd8ecff, .55), -7.5, H - .13, z, .56, .01, .56, { collide: false }) } }
  w.box(m.darkwood, -2.1, 0, -150, .9, .76, 2.6)
  chair(w, m, -3, -150, -Math.PI / 2)
  w.lamp(V(-7.5, 2.7, -146), 0xb8d4f0, 9, 8); w.lamp(V(-7.5, 2.7, -153), 0xb8d4f0, 8, 8); w.lamp(V(-3.4, 1.4, -150), 0x8ab8ff, 4, 4)
  glow(w, V(-7.5, 2.95, -149), 0x9ac8ff, 1.2)
  // the barracks lockers: a row along the back wall, two of them with names you know
  for (let z = -158; z > -175; z -= 1.2) if (Math.abs(z + 162.8) > .1 && Math.abs(z + 164) > .1) locker(w, m, -11.5, z, Math.PI / 2, 1, -1)
  // Richards' and Owens' lockers stand open: a hollow shell, a shelf, a jacket, the door swung out into the room
  for (const z of [-162.8, -164]) {
    const x = -11.5, inner = prop(0x4a4e48, { rough: .6, metal: .3, stain: .5 })
    w.box(m.paintMetal, x - .22, 0, z, .04, 1.85, .48); w.box(m.paintMetal, x, 0, z - .22, .44, 1.85, .04); w.box(m.paintMetal, x, 0, z + .22, .44, 1.85, .04)
    w.box(m.paintMetal, x, 1.81, z, .44, .04, .48, { collide: false }); w.box(inner, x - .19, .02, z, .02, 1.8, .4, { collide: false })
    w.box(m.paintMetal, x, 1.5, z, .4, .02, .44, { collide: false }); w.box(m.paintMetal, x, .05, z, .4, .1, .44, { collide: false })
    w.box(prop(0x4a4a36, { rough: .95 }), x - .1, .7, z, .14, .75, .34, { collide: false })   // an olive jacket on the hanger
    w.box(m.paintMetal, x + .44, .05, z + .38, .02, 1.75, .44, { rot: -.9, collide: false })   // the door, swung out
  }
  w.lamp(V(-10.3, 2.4, -163.4), 0xffe2b8, 7, 3.5, { spot: true, target: V(-11.3, 1.2, -163.4) }); w.lamp(V(-10.6, 1.4, -163.4), 0xffd8a0, 1.6, 1.8)
  for (const [x, z] of [[-5, -160], [-5, -170.5]]) { w.box(m.metal, x, 0, z, 2, .45, .9); w.box(m.cloth, x, .45, z, 1.9, .14, .85, { collide: false }) }
  pendant(w, m, -8, H - .1, -163.4, 0xffd8a0, 9); pendant(w, m, -7, H - .1, -171, 0xffd8a0, 6)
  // the ops room: a map table and a wall of dark screens
  table(w, m, 6.5, -138, 0); w.box(m.black, 11.7, 1, -138, .1, 1.4, 6, { collide: false }); pendant(w, m, 6.5, H - .1, -139, 0xffe0b0, 4)
  // the armoury: gun racks either side and the launcher on the table in the middle
  for (const sd of [-1, 1]) { w.box(m.metal, 7, 0, -153 + sd * 6.2, 9, 1.9, .5); for (let x = 3.5; x < 10.5; x += .45) w.box(m.black, x, .3, -153 + sd * 6, .06, 1.2, .14, { collide: false }) }
  // the armoury table: a steel bench on legs with an olive cloth, the launcher laid out on it
  w.box(m.metal, 7, .86, -153, 2.4, .06, 1.2, { collide: false }); w.box(prop(0x9a8a66, { rough: .95, stain: .6 }), 7, .921, -153, 1.6, .004, .8, { collide: false })
  for (const [dx, dz] of [[-1.1, -.5], [1.1, -.5], [-1.1, .5], [1.1, .5]]) w.box(m.metal, 7 + dx, 0, -153 + dz, .06, .86, .06, { collide: false })
  w.box(m.metal, 7, .25, -153, 2.2, .03, 1, { collide: false }); w.solid(5.8, 0, -153.6, 8.2, .92, -152.4)
  for (const [dx, dz, r] of [[-.6, .2, .1], [.5, -.25, -.2]]) w.box(m.black, 7 + dx, .3, -153 + dz, .5, .2, .3, { rot: r, collide: false })   // ammo cans on the shelf
  pendant(w, m, 7, H - .1, -153, 0xfff0d8, 6); { const L = w.lamp(V(7, H - .3, -152.4), 0xfff2e0, 40, 6, { spot: true, shadow: false }); L.target = V(7, .9, -153); L.angle = .35 } w.lamp(V(4, 2.6, -149), 0xffe0b8, 5, 7)
  halberdCrate(w, 10.6, 0, -149.6, .1); halberdCrate(w, 10.4, 0, -156.4, -.1)
  sign(w, 'ARMS STORE', 11.68, 2.15, -153, -Math.PI / 2, { w: 1.6, h: .5, bg: '#1e2a1e', fg: '#d8d0a0', size: 52 })
  for (const sd of [-1, 1]) { const L = w.lamp(V(7, 2.6, -153 + sd * 4.6), 0xffe6c0, 22, 5, { spot: true, shadow: false }); L.target = V(7, .9, -153 + sd * 6.1); L.angle = .7 }
  for (const [x, z, r] of [[4.3, -149.8, .2], [4.6, -156.2, -.15]]) { crate(w, m, x, 0, z, 1, r); crate(w, m, x + .1, .8, z, .7, r + .3) }
  // real kit from the SimReady set: fuel and tools along the walls, an extinguisher by the door, cases on the crates
  sr(w, [['oil_drum', 10.9, 0, -158.9, .3], ['oil_drum', 10.2, 0, -159.2, 1.4], ['jerry_can', 9.3, 0, -159.3, .1, 1.5], ['jerry_can', 9.0, 0, -159.35, -.05, 1.5],
    ['tool_chest', 11.35, 0, -147.1, -Math.PI / 2], ['cable_reel', 2.4, 0, -159.3, .6], ['fire_extinguisher', 1.85, 0, -146.6, Math.PI / 2, 1.4],
    ['plastic_tote', 4.4, 1.36, -149.8, .25, 1, false], ['plastic_tote', 4.7, 1.36, -156.2, -.1, 1, false], ['gas_cylinder', 10.8, 0, -147.9, 0, 1.3]])
  // the barracks: a storage rack of kit by the back wall, boxes, a bin, a ladder left by the bunks
  sr(w, [['storage_rack', -4.6, 0, -175.2, 0], ['plastic_tote', -5.3, .52, -175.2, .05, 1, false], ['cardboard_box', -3.9, .52, -175.25, -.08, .8, false], ['cardboard_box', -4.7, 1.3, -175.2, .1, .7, false],
    ['cardboard_box', -2.4, 0, -174.9, .3], ['cardboard_box', -2.45, .51, -174.85, -.2, .85, false], ['waste_bin', -2.1, 0, -157.1, .4, 1.4], ['step_ladder', -8.6, 0, -157, Math.PI]])
  // the washroom door stays shut
  w.box(m.paintMetal, XC + .02, 0, -168, .06, 2.1, 1, { collide: false })

  // --------------------------------------------------------------------------------- the airstrip (z -176..-320)
  w.box(tarmac, 0, .006, (CZ1 + SZ) / 2, 140, .012, CZ1 - SZ, { collide: false })
  // the runway runs across: white edge lines, piano keys and the numbers
  const RZ = -262
  w.box(mats.asphalt({ tint: 0x3e4042, dirt: .6 }), 0, .014, RZ, 140, .01, 22, { collide: false })
  for (const sd of [-1, 1]) w.box(m.white, 0, .02, RZ + sd * 10.4, 140, .004, .3, { collide: false })
  for (let x = -66; x < 70; x += 12) w.box(m.white, x, .02, RZ, 6, .004, .5, { collide: false })
  // edge lights along the runway, blue on the taxiway
  for (let x = -66; x <= 66; x += 8) for (const sd of [-1, 1]) { w.box(m.metal, x, 0, RZ + sd * 11.2, .12, .25, .12, { collide: false }); glow(w, V(x, .3, RZ + sd * 11.2), 0xffe8c0, .55) }
  for (let z = CZ1 - 8; z > RZ + 12; z -= 8) for (const sd of [-1, 1]) glow(w, V(sd * 9, .2, z), 0x3a6aff, .2)
  // the hangar on the right, open to the apron, a light burning inside
  { const hx0 = 22, hx1 = 50, hz0 = -186, hz1 = -232
    w.box(m.rust, hx1, 0, (hz0 + hz1) / 2, .4, 10, hz0 - hz1); w.box(m.rust, (hx0 + hx1) / 2, 0, hz0, hx1 - hx0, 10, .4); w.box(m.rust, (hx0 + hx1) / 2, 0, hz1, hx1 - hx0, 10, .4)
    const rm = prop(0x8a8276, { base: 'wall.concrete', rough: .7, metal: .4, stain: 1 }); rm.side = T.DoubleSide
    const roof = new T.CylinderGeometry(24, 24, hz0 - hz1, 24, 1, true, -.6, 1.2); roof.rotateX(-Math.PI / 2); roof.translate((hx0 + hx1) / 2, 10 - 24 * Math.cos(.6), (hz0 + hz1) / 2); w.batch(rm, roof)
    w.box(m.rust, hx0, 7, (hz0 + hz1) / 2, .6, 3, hz0 - hz1, { collide: false })
    pendant(w, m, 36, 9, -200, 0xfff0d8, 30); pendant(w, m, 36, 9, -218, 0xfff0d8, 24)
    // strip lights hung under the arch, a lit back wall and a work lamp inside: the open face reads as a lit shed, not a hole
    for (let z = -192; z > -230; z -= 6) for (const x of [30, 42]) w.box(emissive(0xe8f0f0, 1.1), x, 11.2, z, .15, .06, 2.2, { collide: false })
    w.lamp(V(36, 5, -209), 0xe8ecf0, 40, 24); w.lamp(V(47, 3, -209), 0xffd8a0, 14, 12)
    for (let z = -190; z > -230; z -= 4) w.box(emissive(0x6a6458, .25), hx1 - .22, 4, z, .02, 6, 3.6, { collide: false })
    // the end wall you see from the comms block: a lit side door, a row of grimy windows, a sodium lamp over the door
    for (let x = 25; x < 48; x += 3.2) { w.box(emissive(0xc89a58, .55), x, 3.2, hz0 + .22, 1.8, .9, .02, { collide: false }); w.box(m.black, x, 3.2, hz0 + .23, .06, .9, .02, { collide: false }) }
    w.box(emissive(0xffd8a0, 1.4), 30, 0, hz0 + .22, 1, 2.1, .02, { collide: false }); w.box(m.black, 30, 2.4, hz0 + .4, .5, .2, .3, { collide: false })
    glow(w, V(30, 2.35, hz0 + .6), 0xffa45a, .6); w.lamp(V(30, 2.2, hz0 + 1), 0xffa45a, 24, 14)
    sign(w, 'HANGAR 2', 36, 7.6, hz0 + .23, 0, { w: 3, h: .7, size: 60, bg: '#b8a888', fg: '#2a2a2a' })
    for (const [x, z] of [[30, -196], [40, -224]]) halberdCrate(w, x, 0, z, rr(0, 1))
    pallet(w, m, 44, 0, -206, 0, 3); drum(w, m, 26, 0, -228)
    // two lamp posts on the apron in front of the end wall throw sodium pools onto the ground
    for (const x of [26, 42]) { w.box(m.metal, x, 0, hz0 + 4, .14, 6, .14, { collide: false }); w.box(m.metal, x, 5.9, hz0 + 3.5, .14, .1, 1.2, { collide: false }); glow(w, V(x, 5.8, hz0 + 3), 0xffa860, .8); w.lamp(V(x, 5.6, hz0 + 3), 0xffa860, 40, 16) } }
  // the fuel bowser parked on the apron: the helicopter comes down on it
  const BOW = V(-7, 0, -236)
  { const tank = prop(0xb8b4a6, { metal: .5, rough: .4, stain: .9 }), cab = prop(0x6a1a14, { rough: .5, stain: .8 })
    const g = new T.CylinderGeometry(1.2, 1.2, 6.4, 18); g.rotateX(Math.PI / 2); g.translate(BOW.x, 1.9, BOW.z + .8); w.batch(tank, g)
    w.box(cab, BOW.x, .5, BOW.z - 3.4, 2.4, 2.2, 2); w.box(m.black, BOW.x, .3, BOW.z, 2.3, .5, 8, { collide: false })
    w.solid(BOW.x - 1.3, 0, BOW.z - 4.4, BOW.x + 1.3, 3.1, BOW.z + 4)
    sign(w, 'JET A-1', BOW.x + 1.22, 1.9, BOW.z + 1, Math.PI / 2, { w: 1.4, h: .5, size: 70, bg: '#d8a020' })
    sign(w, 'NO SMOKING', BOW.x - 1.22, 1.9, BOW.z + 1, -Math.PI / 2, { w: 1.4, h: .5, size: 46, bg: '#c02018', fg: '#fff' }) }
  // containers and sandbags for cover across the apron
  const box20 = (x, z, r, c) => { const mat = prop(c, { metal: .4, rough: .6, stain: 1 }); w.box(mat, x, 0, z, 2.44, 2.6, 6.06, { rot: r }); for (let i = -2; i <= 2; i++) w.box(mat, x + Math.cos(r) * i * .5 * 0 + Math.sin(r) * i * 1.2, .05, z + Math.cos(r) * i * 1.2, 2.5, 2.5, .05, { rot: r, collide: false }) }
  box20(-20, -198, .1, 0x3a5a6a); box20(-20, -198, .1, 0x3a5a6a); w.box(prop(0x7a3a2a, { metal: .4, rough: .6, stain: 1 }), -20, 2.6, -198, 2.44, 2.6, 6.06, { rot: .1 })
  box20(11, -208, -.15, 0x5a6a3a); box20(-27, -226, 1.5, 0x7a3a2a); box20(17, -244, 1.4, 0x3a4a5a); box20(-14, -286, .3, 0x6a5a3a); box20(12, -292, -.4, 0x3a5a6a)
  sandbags(w, m, -2, -192, 0, 4, 2); sandbags(w, m, 4, -222, .2, 3, 2); sandbags(w, m, -14, -214, -.3, 3, 2); sandbags(w, m, 26, -260, 1.4, 4, 2); sandbags(w, m, -24, -250, 1.6, 4, 2)
  for (const [x, z] of [[-4, -206], [-3.4, -206.6], [20, -232], [-30, -240]]) drum(w, m, x, 0, z)
  // a windsock and a little control hut by the runway
  { const g = new T.CylinderGeometry(.06, .06, 7, 6); g.translate(-38, 3.5, -246); w.batch(m.white, g)
    const sock = new T.Mesh(new T.ConeGeometry(.45, 2.6, 12, 1, true), new T.MeshStandardMaterial({ color: 0xe8601c, roughness: .9, side: T.DoubleSide })); sock.rotation.z = Math.PI / 2 + .25; sock.position.set(-36.7, 6.8, -246); w.add(sock)
    w.box(outer, -40, 0, -230, 5, 3, 4); w.box(m.rust, -40, 3, -230, 5.6, .15, 4.6, { collide: false }); w.box(m.black, -37.48, 1.2, -230, .04, 1, 2.4, { collide: false }) }
  // the edges of the apron: blast walls, the perimeter fence at the far end and the gate where Varga comes in
  tWalls(-60, CZ1 + 2, SZ); tWalls(60, CZ1 + 2, SZ)
  for (const sd of [-1, 1]) w.solid(sd * 12, 0, CZ1 - .5, sd * 60, 4, CZ1 + .5)
  fence(w, m, -60, SZ, -4, SZ, 3); fence(w, m, 4, SZ, 60, SZ, 3); razor(w, m, -60, -4, SZ, 3.1); razor(w, m, 4, 60, SZ, 3.1)
  for (const sd of [-1, 1]) w.box(m.paintMetal, sd * 4, 0, SZ, .3, 3.4, .3)
  w.solid(-4, 0, SZ - .3, 4, 3, SZ)   // the gate is shut until she drives it in
  // the tree line and the hills to the east, black against the dawn
  { const ridge = new T.Shape(); ridge.moveTo(-400, 0); for (let x = -400; x <= 400; x += 20) ridge.lineTo(x, 12 + Math.sin(x * .013) * 9 + Math.sin(x * .041) * 4 + rnd() * 2); ridge.lineTo(400, 0); const g = new T.ShapeGeometry(ridge); g.translate(0, 0, SZ - 50); w.batch(new T.MeshBasicMaterial({ color: 0x07080a }), g) }
  // a wood of pines along the far fence: solid dark crowns standing on the ground, not twigs that dissolve into specks
  { const pine = new T.MeshStandardMaterial({ color: 0x10120e, roughness: 1 }), trunk = new T.MeshStandardMaterial({ color: 0x1a1612, roughness: 1 })
    for (let i = 0; i < 46; i++) { const x = -110 + i * 4.8 + rr(-1.5, 1.5), z = SZ - rr(16, 34), hgt = rr(7, 13), r = hgt * rr(.2, .27)
      for (let j = 0; j < 3; j++) { const g = new T.ConeGeometry(r * (1 - j * .22), hgt * (.55 - j * .08), 9); g.translate(x, hgt * (.42 + j * .2), z); w.batch(pine, g) }
      const tg = new T.CylinderGeometry(.18, .25, hgt * .3, 6); tg.translate(x, hgt * .15, z); w.batch(trunk, tg) } }

  // the first grey in the east is in the sky itself now (sky dawn, raised through the chapter)
  const env = { ...LOOK.night, fog: 0x10141c, fogD: .016, hemi: [0x3a4a64, 0x100e0b, .3], sun: [0xffa070, .32, [-.1, .22, -1]], ex: 1.75, exIn: 1.8, wet: .4, bloom: .6, bloomT: 1.5, motes: [0xffe6c8, .04], env: .12 }
  return {
    title: 'Hollow Ground', night: true, env, amb: 'amb-night', fade: true,
    sky: sky(true, { top: 0x0a1020, hor: 0x2a2a36, dawn: .05, sunDir: V(.25, 0, -1) }),
    spawn: { p: V(0, 0, 10), yaw: 0 },
    zone: p => p.x > -12 && p.x < 12 && p.z < CZ0 && p.z > CZ1,
    masts, bowser: BOW, runway: RZ,
    enemies: [
      // the riverbed: a patrol coming down the channel with torches, one on the bank above
      { p: V(-2.5, 0, -28), yaw: 0, group: 1, faction: 'halberd', torch: true, patrol: [V(-2, 0, -30), V(2, 0, -6)] },
      { p: V(3.6, 0, -38), yaw: 0, group: 1, faction: 'halberd', crouch: true, look: 'scout' },
      // the patrol road and the motor pool
      { p: V(-13, 6.2, -55), yaw: Math.PI, group: 2, faction: 'halberd', look: 'scout' },
      { p: V(8, 0, -55), yaw: -Math.PI / 2, group: 2, faction: 'halberd', torch: true, patrol: [V(12, 0, -54), V(-8, 0, -54)] },
      { p: V(-10, 0, -77), yaw: Math.PI, group: 2, faction: 'halberd', idle: 'radio', look: 'officer' },
      { p: V(2, 0, -84), yaw: Math.PI, group: 2, faction: 'halberd', crouch: true },
      { p: V(12, 0, -90), yaw: Math.PI, group: 2, faction: 'halberd', patrol: [V(12, 0, -86), V(6, 0, -110)] },
      { p: V(19, 9.15, -97), yaw: Math.PI, group: 2, faction: 'halberd', crouch: true, look: 'scout', sniper: true },
      { p: V(-21, 0, -112), yaw: Math.PI * .8, group: 2, faction: 'halberd' },
      { p: V(-6, 0, -96), yaw: Math.PI, group: 2, faction: 'halberd', crouch: true, look: 'officer' },
      { p: V(6, 0, -118), yaw: Math.PI, group: 2, faction: 'halberd', rush: true },
      { p: V(-10, 0, -122), yaw: Math.PI, group: 2, faction: 'halberd', crouch: true },
      // inside the comms block
      { p: V(-7, 0, -136.5), yaw: Math.PI / 2, group: 3, faction: 'halberd', idle: 'radio' },
      { p: V(0, 0, -144), yaw: Math.PI, group: 3, faction: 'halberd', look: 'scout' },
      { p: V(6.5, 0, -141), yaw: -Math.PI / 2, group: 3, faction: 'halberd', look: 'officer' },
      { p: V(-7.4, 0, -152), yaw: 0, group: 3, faction: 'halberd', crouch: true },
    ],
    objectives: [
      { id: 'river', text: 'Follow the dry river to the fence', reach: [-1.7, -46.5, 1.7, -43.5] },
      { id: 'wire', text: 'Get under the wire', reach: [-3, -53, 3, -48.5] },
      { id: 'pool', text: 'Clear the motor pool', clear: [1, 2] },
      { id: 'comms', text: 'Get into the comms block', reach: [-.8, -133.5, .8, -130.5] },
      { id: 'server', text: 'Find the server room: second door on the left', reach: [-8.6, -151, -3.2, -143], after: [3] },
      { id: 'upload', text: 'Hold the server room', cond: () => false },
      { id: 'lockers', text: 'Get out through the barracks', reach: [-9.6, -168, -6, -162] },
      { id: 'armoury', text: 'Take the launcher from the armoury', reach: [4.2, -154.6, 5.7, -151.4] },
      { id: 'out', text: 'Get out to the airstrip', reach: [-1.4, -181, 1.4, -177] },
      { id: 'heli', text: 'Bring down the helicopter', cond: () => false },
      { id: 'car', text: "Get to Varga's car", reach: [-3, SZ + 2, 3, SZ + 6] },
    ],
  }
}
export const meta = { title: 'Hollow Ground', blurb: 'The old forward base at dawn', times: ['night'], hidden: true }

// coiled razor wire along the top of a fence line
function razor(w, m, x0, x1, z, y) {
  const g = []
  for (let x = x0; x < x1; x += .34) { const t = new T.TorusGeometry(.22, .008, 3, 10); t.rotateY(Math.PI / 2 + .3); t.translate(x, y + .2, z); g.push(t) }
  for (const t of g) w.batch(m.metal, t)
}
let _fm
function fenceTexFor(m) {
  if (_fm) return _fm
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.strokeStyle = 'rgba(170,170,165,1)'; g.lineWidth = 3
  g.beginPath(); g.moveTo(0, 32); g.lineTo(32, 0); g.lineTo(64, 32); g.lineTo(32, 64); g.closePath(); g.stroke()
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(7, 2)
  _fm = new T.MeshStandardMaterial({ map: t, alphaTest: .4, side: T.DoubleSide, metalness: .6, roughness: .5 })
  return _fm
}
