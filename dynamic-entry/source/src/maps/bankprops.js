// Props for the bank: the teller line with its glass screens, ATMs, queue posts and belts, island desks, office
// desks with monitors and swivel chairs, the boardroom table, filing cabinets, the deposit-box walls, the round vault
// door, the robbers' thermal drill and cash bags, ceiling grid and light panels, emergency bulkheads, exit signs,
// CCTV domes, rooftop plant (air handlers, vents, ducts, water tank), police cars for the street outside.
import * as T from 'three'
import { prop, emissive, surface } from '../mats.js'
import { sr, srMat, srSize, srMesh } from './srprops.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
export const put = (w, mat, g, x, y, z, rot = 0) => { g.rotateY(rot); g.translate(x, y, z); w.batch(mat, g); return g }
export const foot = (w, x, y, z, wd, h, d, rot = 0) => { const c = Math.abs(Math.cos(rot)), s = Math.abs(Math.sin(rot)); w.solid(x - (wd * c + d * s) / 2, y, z - (wd * s + d * c) / 2, x + (wd * c + d * s) / 2, y + h, z + (wd * s + d * c) / 2) }
export const rotXZ = (dx, dz, rot) => [dx * Math.cos(rot) + dz * Math.sin(rot), -dx * Math.sin(rot) + dz * Math.cos(rot)]
const box = (wd, h, d, ox = 0, oy = 0, oz = 0) => { const g = new T.BoxGeometry(wd, h, d); g.translate(ox, oy + h / 2, oz); return g }
const cyl = (r0, r1, h, seg = 12, ox = 0, oy = 0, oz = 0) => { const g = new T.CylinderGeometry(r0, r1, h, seg); g.translate(ox, oy + h / 2, oz); return g }

// banded notes: a canvas of cols x rows strapped bundles (note edges, a paper band, a little dirt), so a stack or a
// shrink-wrapped pallet reads as money instead of a green block
function cashMat(cols, rows) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d')
  const bw = 256 / cols, bh = 256 / rows
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const X = i * bw, Y = j * bh, t = (i * 7 + j * 3) % 5
    x.fillStyle = `rgb(${92 + t * 4},${108 + t * 3},${86 + t * 2})`; x.fillRect(X, Y, bw, bh)
    for (let k = 0; k < bh; k += 2) { x.fillStyle = `rgba(${k % 4 ? 220 : 40},${k % 4 ? 226 : 50},${k % 4 ? 210 : 40},.18)`; x.fillRect(X, Y + k, bw, 1) }   // note edges
    x.fillStyle = '#d8cfb4'; x.fillRect(X + bw * .42, Y, bw * .16, bh)                                   // paper band
    x.fillStyle = 'rgba(80,60,30,.35)'; x.fillRect(X + bw * .42, Y + bh * .35, bw * .16, bh * .1)        // band print
    x.strokeStyle = 'rgba(10,14,10,.7)'; x.lineWidth = 2; x.strokeRect(X + 1, Y + 1, bw - 2, bh - 2)
  }
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4
  return new T.MeshStandardMaterial({ map: tx, roughness: .85 })
}
let bm
export function bankMats() {
  if (bm) return bm
  bm = {
    walnut: prop(0x4a2e1c, { base: 'timber.grey-oak', rough: .42, scale: .55, stain: .35 }),
    oakDesk: prop(0x9a7a56, { base: 'floor.oak', rough: .5, scale: .45, stain: .3 }),
    laminate: prop(0xd9d5cc, { base: 'wall.plaster-white', rough: .45, scale: .5, stain: .35 }),
    greyLam: prop(0x6c6e70, { base: 'wall.plaster-white', rough: .5, scale: .5, stain: .4 }),
    marble: prop(0xe4ded2, { base: 'wall.plaster-white', rough: .18, scale: .7, stain: .25 }),
    darkMarble: prop(0x2a2826, { base: 'wall.concrete', rough: .2, scale: .7, stain: .2 }),
    brass: prop(0xa88444, { base: 'wall.concrete', rough: .3, metal: .9, stain: .3 }),
    steel: prop(0x8a8d8e, { base: 'wall.concrete', rough: .32, metal: .85, stain: .35 }),
    darkSteel: prop(0x3a3c3e, { base: 'wall.concrete', rough: .45, metal: .7, stain: .5 }),
    vaultSteel: prop(0x8a8d8c, { base: 'wall.concrete', rough: .5, metal: .85, stain: .55, scale: .6 }),
    plastic: prop(0x26282a, { base: 'wall.plaster-white', rough: .55, scale: .3, stain: .2 }),
    beige: prop(0xbab3a2, { base: 'wall.plaster-white', rough: .6, scale: .4, stain: .5 }),
    fabricBlue: prop(0x1f2a3a, { base: 'fabric.burlap', rough: 1, scale: .25, stain: .35 }),
    fabricGrey: prop(0x3a3c40, { base: 'fabric.burlap', rough: 1, scale: .25, stain: .35 }),
    leather: prop(0x1a1412, { base: 'wall.plaster-white', rough: .5, scale: .35, stain: .3 }),
    belt: new T.MeshStandardMaterial({ color: 0x5a0d12, roughness: .55 }),
    screen: emissive(0x3b6db0, 1.6), screenOff: new T.MeshStandardMaterial({ color: 0x050607, roughness: .12, metalness: .3 }),
    atmScreen: emissive(0x2ea0d8, 2.4), exitSign: emissive(0x18ff6a, 6), bulkhead: emissive(0xe8f2ff, 4.5), panel: emissive(0xeef3ff, 5), panelDead: new T.MeshStandardMaterial({ color: 0x8e9294, roughness: .5 }),   // a dead diffuser is still pale plastic
    black: prop(0x161718, { base: 'wall.concrete', rough: .6, metal: .3, stain: .3 }), amberCase: prop(0x9a6a12, { base: 'wall.concrete', rough: .5, scale: .3, stain: .5 }),
    book0: prop(0x2b3a4f, { rough: .7 }), book1: prop(0x5a2a24, { rough: .7 }), book2: prop(0x3d4a35, { rough: .7 }), book3: prop(0x8a7a5a, { rough: .7 }), book4: prop(0x1d1f22, { rough: .6 }), book5: prop(0x6b6e70, { rough: .6 }), book6: prop(0x4a3a5a, { rough: .7 }),
    redLed: emissive(0xff2010, 10), blueLed: emissive(0x1a3cff, 10), amber: emissive(0xffa020, 8),
    glass: new T.MeshPhysicalMaterial({ color: 0x9fb4b0, roughness: .04, transparent: true, opacity: .1, depthWrite: false, envMapIntensity: .45 }),
    frosted: new T.MeshStandardMaterial({ color: 0xdfe6e4, roughness: .35, transparent: true, opacity: .55, depthWrite: false }),
    cash: cashMat(1, 1), cashPallet: cashMat(4, 6),
    duffel: prop(0x141516, { base: 'fabric.burlap', rough: .9, scale: .3, stain: .3 }),
    paperWhite: new T.MeshStandardMaterial({ color: 0x8a8780, roughness: .92 }),
    soil: prop(0x241c14, { base: 'wall.concrete', rough: 1, scale: .4 }),
    leaf: new T.MeshStandardMaterial({ color: 0x24361c, roughness: .75, side: T.DoubleSide }),
    pot: prop(0x2a2a28, { base: 'wall.concrete', rough: .6, scale: .5, stain: .3 }),
    gravel: prop(0x5f5d58, { base: 'floor.concrete', rough: 1, scale: .5, stain: .8 }),
    hvac: prop(0x7e8284, { base: 'wall.concrete', rough: .55, metal: .5, stain: .9 }),
    tar: prop(0x26262a, { base: 'wall.concrete', rough: .9, scale: 1, stain: .9 }),
    carBody: new T.MeshStandardMaterial({ color: 0x0c0d10, roughness: .25, metalness: .6 }),
    carWhite: new T.MeshStandardMaterial({ color: 0xc8ccd0, roughness: .3, metalness: .4 }),
    tyre: new T.MeshStandardMaterial({ color: 0x0b0b0b, roughness: .9 }),
    carGlass: new T.MeshStandardMaterial({ color: 0x050608, roughness: .05, metalness: .5 }),
  }
  return bm
}

// ------------------------------------------------------------------------------------------------ the hall
// The teller line: a long walnut counter with a marble top, a glass screen above on brass posts, a little deal tray
// under each window, and the desks behind. Runs along z from z0 to z1 at x; the customer side faces -side*x.
export function tellerLine(w, x, z0, z1, side, y = 0) {
  const M = bankMats(), L = Math.abs(z1 - z0), zc = (z0 + z1) / 2
  const [cw, ch, cd] = srSize('counter')
  if (cw) {
    // our free-Tripo counter sections (walnut doors, granite top), one per window, cut off at the top
    const n = Math.round(L / 1.8), sw = L / n, k = 1.08 / ch
    for (let i = 0; i < n; i++) sr(w, 'counter', x - side * .04, y, Math.min(z0, z1) + sw * (i + .5), side > 0 ? Math.PI / 2 : -Math.PI / 2, { sx: sw / cw * 1.005, sy: k, sz: .84 / cd })
    w.box(M.darkMarble, x - side * .06, y + 1.08, zc, .92, .05, L + .04, { collide: false })
    w.solid(x - .42, y, Math.min(z0, z1), x + .42, y + 1.13, Math.max(z0, z1))
  } else {
  w.box(M.walnut, x, y, zc, .7, 1.08, L)
  w.box(M.marble, x - side * .06, y + 1.08, zc, .86, .05, L + .04, { collide: false })
  w.box(M.darkMarble, x - side * .37, y, zc, .06, .12, L, { collide: false })   // kick plinth
  // panels on the customer face
  for (let z = Math.min(z0, z1) + .9; z < Math.max(z0, z1) - .4; z += 1.8) w.box(M.walnut, x - side * .36, y + .2, z, .02, .7, 1.5, { collide: false })
  }
  // glass screen to the ceiling of the counter run, brass posts, a speaking grille and a slot at each window
  const top = 2.45
  for (let z = Math.min(z0, z1); z <= Math.max(z0, z1) + .01; z += 1.8) w.box(M.brass, x, y + 1.13, z, .05, top - 1.13, .05, { collide: false })
  w.box(M.brass, x, y + top, zc, .07, .06, L, { collide: false })
  const pane = new T.Mesh(new T.PlaneGeometry(L, top - 1.15), M.glass); pane.rotation.y = Math.PI / 2; pane.position.set(x, y + (top + 1.15) / 2, zc); w.add(pane)
  w.solid(x - .04, y + 1.13, Math.min(z0, z1), x + .04, y + top, Math.max(z0, z1), true).glass = true
  for (let z = Math.min(z0, z1) + .9; z < Math.max(z0, z1); z += 1.8) {
    w.box(M.steel, x - side * .05, y + 1.13, z, .3, .03, .5, { collide: false })   // deal tray
    const gr = cyl(.07, .07, .01, 16); gr.rotateZ(Math.PI / 2); put(w, M.steel, gr, x, y + 1.52, z)
    // the window number, lit
    w.box(M.plastic, x + side * .02, y + top - .22, z, .03, .16, .32, { collide: false })
  }
  // behind the line: the cashiers' desks with drawers, monitors, keyboards, a chair at each window
  for (let z = Math.min(z0, z1) + .9; z < Math.max(z0, z1); z += 1.8) {
    const dx = x + side * .95
    w.box(M.greyLam, dx, y, z, .7, .76, 1.4)
    for (let k = 0; k < 3; k++) w.box(M.darkSteel, dx - side * .36, y + .1 + k * .2, z + .35, .02, .17, .4, { collide: false })
    monitor(w, dx + side * .1, y + .76, z, side > 0 ? -Math.PI / 2 : Math.PI / 2, Math.random() < .5)
    officeChair(w, dx + side * .75, y, z + (Math.random() - .5) * .4, (side > 0 ? -Math.PI / 2 : Math.PI / 2) + (Math.random() - .5) * 1.2)
    if (Math.random() < .6) cashStack(w, dx - side * .1, y + .76, z - .4, Math.random() * 3)
  }
}
export const SCREEN = { x: .008, y: .243, z: -.03 }   // where NVIDIA's monitor has its glass
export function monitor(w, x, y, z, rot = 0, on = false) {
  const M = bankMats()
  if (srMat()) {
    // NVIDIA's monitor and keyboard; our own screen plane over its glass so it can be off, or lit on the UPS
    sr(w, 'monitor', x, y, z, rot); const [kx, kz] = rotXZ(0, -.25, rot); sr(w, 'keyboard', x + kx, y, z + kz, rot + (Math.random() - .5) * .3)
    const sc = new T.Mesh(new T.PlaneGeometry(.53, .31), on ? M.screen : M.screenOff)
    const [dx, dz] = rotXZ(SCREEN.x, SCREEN.z, rot); sc.position.set(x + dx, y + SCREEN.y, z + dz); sc.rotation.y = rot + Math.PI; w.add(sc)
    if (on) w.lamp(V(x + dx * 20, y + .35, z + dz * 20), 0x5a86d0, .25, 2.2)
    return
  }
  put(w, M.plastic, box(.22, .015, .16), x, y, z, rot)
  put(w, M.plastic, box(.04, .3, .03, 0, 0, .04), x, y, z, rot)
  put(w, M.plastic, box(.52, .32, .03, 0, .16, 0), x, y, z, rot)
  const sc = new T.Mesh(new T.PlaneGeometry(.48, .28), on ? M.screen : M.screenOff)
  const [dx, dz] = rotXZ(0, -.017, rot); sc.position.set(x + dx, y + .32, z + dz); sc.rotation.y = rot + Math.PI; w.add(sc)
  put(w, M.plastic, box(.42, .02, .14, 0, 0, -.25), x, y, z, rot)   // keyboard
  if (on) w.lamp(V(x + dx * 20, y + .35, z + dz * 20), 0x5a86d0, .25, 2.2)
}
export function officeChair(w, x, y, z, rot = 0, tipped = false, o = {}) {
  const M = bankMats()
  if (srMat()) {
    const kind = o.visitor ? 'chairV' : 'chairM'
    if (tipped) sr(w, kind, x, y, z, rot, { tip: -Math.PI / 2, lift: .33 })
    else { sr(w, kind, x, y, z, rot); foot(w, x, y, z, .55, .9, .55, rot) }
    return
  }
  if (tipped) { put(w, M.fabricGrey, box(.5, .5, .08, 0, 0, 0), x, y + .05, z, rot); put(w, M.fabricGrey, box(.5, .08, .48, 0, .05, .3), x, y, z, rot); return }
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, g = box(.3, .03, .04, .15, 0, 0); g.rotateY(a); put(w, M.plastic, g, x, y + .05, z, 0) }
  put(w, M.darkSteel, cyl(.025, .025, .36, 8), x, y + .07, z)
  put(w, M.fabricGrey, box(.5, .08, .48), x, y + .43, z, rot)
  put(w, M.fabricGrey, box(.46, .55, .07, 0, .55, .26), x, y, z, rot)
  foot(w, x, y, z, .55, .9, .55, rot)
}
export function deskOffice(w, x, y, z, rot = 0, o = {}) {
  const M = bankMats(), L = o.len || 1.6
  if (srMat() && (!o.mat || o.mat === M.laminate)) {
    // NVIDIA's sit-stand desk stretched to length, our drawer pedestal, a PC tower on the floor
    sr(w, 'desk', x, y, z, rot, { sx: L / 1.8, sy: .755 / .758 })
    put(w, M.greyLam, box(.42, .6, .62, -L / 2 + .3, 0, 0), x, y, z, rot)
    const [tx, tz] = rotXZ(L / 2 - .3, .05, rot); sr(w, 'tower', x + tx, y, z + tz, rot + Math.PI / 2)
  } else {
  put(w, o.mat || M.laminate, box(L, .035, .8, 0, .72, 0), x, y, z, rot)
  for (const s of [-1, 1]) put(w, M.darkSteel, box(.04, .72, .7, s * (L / 2 - .04), 0, 0), x, y, z, rot)
  put(w, M.greyLam, box(.42, .6, .62, -L / 2 + .3, 0, 0), x, y, z, rot)   // drawer pedestal
  put(w, M.greyLam, box(L - .1, .35, .02, 0, .3, .38), x, y, z, rot)       // modesty panel
  }
  foot(w, x, y, z, L, .76, .8, rot)
  if (o.monitor !== false) { const [dx, dz] = rotXZ(.1, .15, rot); monitor(w, x + dx, y + .755, z + dz, rot, o.on) }
  if (o.chair !== false) { const [dx, dz] = rotXZ(0, -.65, rot); officeChair(w, x + dx, y, z + dz, rot + Math.PI + (Math.random() - .5) * .9, o.tipped) }
  // papers, a phone, a mug
  const [px, pz] = rotXZ(-.45, -.05, rot); put(w, M.paperWhite, box(.21, .01, .3), x + px, y + .755, z + pz, rot + .3)
  const [qx, qz] = rotXZ(.62, -.15, rot); put(w, M.plastic, box(.18, .06, .2), x + qx, y + .755, z + qz, rot)
  const [mx, mz] = rotXZ(-.6, .2, rot); put(w, M.beige, cyl(.04, .04, .1, 10), x + mx, y + .755, z + mz)
}
export function fileCabinet(w, x, y, z, rot = 0, n = 4, open = -1) {
  const M = bankMats()
  put(w, M.beige, box(.47, n * .33 + .05, .62), x, y, z, rot); foot(w, x, y, z, .47, n * .33, .62, rot)
  for (let i = 0; i < n; i++) {
    const out = i === open ? .35 : 0
    put(w, M.beige, box(.43, .3, .02, 0, .04 + i * .33, -.31 - out), x, y, z, rot)
    put(w, M.darkSteel, box(.12, .018, .025, 0, .26 + i * .33, -.33 - out), x, y, z, rot)
    if (out) { put(w, M.beige, box(.41, .26, out, 0, .05 + i * .33, -.31 - out / 2), x, y, z, rot); put(w, M.paperWhite, box(.38, .22, out - .04, 0, .07 + i * .33, -.31 - out / 2), x, y, z, rot) }
  }
}
// a brass post with the red belt between it and the next
export function queuePosts(w, pts, y = 0) {
  const M = bankMats()
  for (const [x, z] of pts) { put(w, M.brass, cyl(.03, .03, .95, 10), x, y, z); put(w, M.darkMarble, cyl(.16, .17, .04, 16), x, y, z); put(w, M.brass, cyl(.05, .04, .06, 12), x, y + .95, z) }
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az), a = Math.atan2(bx - ax, bz - az)
    if (L > 3) continue
    // the belt sags a little in the middle
    for (let k = 0; k < 6; k++) { const t0 = k / 6, t1 = (k + 1) / 6, s0 = Math.sin(t0 * Math.PI) * .04, s1 = Math.sin(t1 * Math.PI) * .04
      const g = new T.BoxGeometry(.006, .05, L / 6); g.translate(0, .9 - (s0 + s1) / 2, 0); g.rotateY(a); g.translate(ax + (bx - ax) * (t0 + t1) / 2, y, az + (bz - az) * (t0 + t1) / 2); w.batch(M.belt, g) }
  }
}
export function islandDesk(w, x, y, z, rot = 0) {
  const M = bankMats()
  put(w, M.walnut, box(1.6, 1.05, .7), x, y, z, rot); put(w, M.marble, box(1.7, .04, .8, 0, 1.05, 0), x, y, z, rot)
  put(w, M.brass, box(1.4, .03, .1, 0, 1.15, 0), x, y, z, rot)
  for (const s of [-.45, .45]) { const [dx, dz] = rotXZ(s, -.2, rot); put(w, M.paperWhite, box(.18, .005, .26), x + dx, y + 1.09, z + dz, rot + (Math.random() - .5) * .4) }
  foot(w, x, y, z, 1.6, 1.05, .7, rot)
}
export function atm(w, x, y, z, rot = 0) {
  const M = bankMats()
  put(w, M.darkSteel, box(.8, 1.75, .12, 0, 0, 0), x, y, z, rot)
  put(w, M.steel, box(.7, .5, .2, 0, .95, -.12), x, y, z, rot)
  put(w, M.steel, box(.7, .12, .32, 0, .9, -.18), x, y, z, rot)
  const sc = new T.Mesh(new T.PlaneGeometry(.34, .26), M.atmScreen), [dx, dz] = rotXZ(0, -.225, rot)
  sc.position.set(x + dx, y + 1.22, z + dz); sc.rotation.y = rot + Math.PI; w.add(sc)
  w.lamp(V(x + dx * 3, y + 1.2, z + dz * 3), 0x40a8e0, .35, 2.5)
  put(w, M.redLed, box(.1, .02, .02, .22, 1.02, -.33), x, y, z, rot)
}
export function plant(w, x, y, z, s = 1) {
  const M = bankMats()
  if (srMat()) { sr(w, 'plant', x, y, z, Math.random() * 6.3, { s: 1.75 * s }); foot(w, x, y, z, .48 * s, 1, .48 * s); return }
  put(w, M.pot, cyl(.24 * s, .2 * s, .55 * s, 16), x, y, z); put(w, M.soil, cyl(.22 * s, .22 * s, .02, 14), x, y + .52 * s, z)
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4, h = (.9 + (i % 5) * .18) * s, g = new T.PlaneGeometry(.16 * s, h); g.translate(0, h / 2, 0); g.rotateX(-.2 - (i % 3) * .15); g.rotateY(a)
    g.translate(x, y + .5 * s, z); w.batch(M.leaf, g)
  }
  foot(w, x, y, z, .48 * s, 1, .48 * s)
}
export function bench(w, x, y, z, rot = 0, L = 2) {
  const M = bankMats()
  if (srMat()) { sr(w, 'couch', x, y, z, rot, { sx: L / 2.27 }); foot(w, x, y, z, L, .8, .85, rot); return }
  put(w, M.leather, box(L, .12, .5, 0, .38, 0), x, y, z, rot); put(w, M.leather, box(L, .45, .1, 0, .48, .22), x, y, z, rot)
  for (const s of [-1, 1]) put(w, M.steel, box(.05, .38, .45, s * (L / 2 - .1), 0, 0), x, y, z, rot)
  foot(w, x, y, z, L, .9, .55, rot)
}
export function boardTable(w, x, y, z, L = 5, rot = 0) {
  const M = bankMats()
  put(w, M.walnut, box(L, .06, 1.4, 0, .72, 0), x, y, z, rot)
  for (const s of [-1, 1]) put(w, M.darkSteel, box(.5, .72, .5, s * (L / 2 - .9), 0, 0), x, y, z, rot)
  foot(w, x, y, z, L, .78, 1.4, rot)
  // leather chairs, some pushed back, a few knocked over
  for (let i = 0; i < Math.floor(L / .9); i++) for (const s of [-1, 1]) {
    const ox = -L / 2 + .55 + i * .9, [dx, dz] = rotXZ(ox, s * (1.05 + Math.random() * .3), rot)
    officeChair(w, x + dx, y, z + dz, rot + (s > 0 ? Math.PI : 0) + (Math.random() - .5) * .7, Math.random() < .15)
  }
}
export function cashStack(w, x, y, z, rot = 0, n = 3) {
  const M = bankMats()
  for (let i = 0; i < n; i++) put(w, M.cash, box(.16, .03, .07, (i % 2) * .02, i * .03, 0), x, y, z, rot + i * .1)
}
export function duffel(w, x, y, z, rot = 0, open = false) {
  const M = bankMats()
  if (sr(w, 'duffel', x, y, z, rot, { s: 1.05 })) {   // our free-Tripo holdall, a few bundles spilled beside the open ones
    if (open) for (let i = 0; i < 3; i++) { const [dx, dz] = rotXZ((Math.random() - .5) * .5, -.3 - Math.random() * .2, rot); cashStack(w, x + dx, y, z + dz, Math.random() * 3, 1) }
    foot(w, x, y, z, .62, .38, .32, rot); return
  }
  const g = new T.CapsuleGeometry(.2, .5, 4, 10); g.rotateZ(Math.PI / 2); g.scale(1, .75, 1); g.translate(0, .15, 0); put(w, M.duffel, g, x, y, z, rot)
  if (open) for (let i = 0; i < 5; i++) cashStack(w, x + (Math.random() - .5) * .3, y + .26, z + (Math.random() - .5) * .15, Math.random() * 3, 2)
  put(w, M.darkSteel, box(.04, .02, .5, 0, .3, 0), x, y, z, rot + Math.PI / 2)
}
// the wall of safety-deposit boxes: brushed steel doors in rows, two keyholes each, a few forced open
export function depositWall(w, axis, a, b, c, y, side, h = 2.4) {
  const M = bankMats(), L = Math.abs(b - a), cols = Math.floor(L / .32), rows = Math.floor(h / .22)
  const at = (u, v, ww, hh, dd, mat, out = 0) => { const p = Math.min(a, b) + u; if (axis === 'x') w.box(mat, p, y + v, c + side * (dd / 2 + out), ww, hh, dd, { collide: false }); else w.box(mat, c + side * (dd / 2 + out), y + v, p, dd, hh, ww, { collide: false }) }
  at(L / 2, 0, L, h, .02, M.darkSteel)
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const forced = Math.random() < .12
    at(.16 + i * .32, .02 + j * .22, .3, .2, .015, forced ? M.darkSteel : M.vaultSteel, forced ? .2 : .02)
    if (!forced) at(.16 + i * .32 + .08, .1 + j * .22, .02, .02, .01, M.brass, .035)
  }
  if (axis === 'x') w.solid(Math.min(a, b), y, c, Math.max(a, b), y + h, c + side * .1); else w.solid(c, y, Math.min(a, b), c + side * .1, y + h, Math.max(a, b))
}
// the round vault door, swung open on its hinge arm, with its locking bolts out
export function vaultDoor(w, x, y, z, open = 1.9) {
  const M = bankMats(), R = 1.25
  // the frame ring in the wall
  const ring = new T.TorusGeometry(R + .08, .12, 10, 40); ring.translate(x, y + R + .1, z); w.batch(M.vaultSteel, ring)
  const g = new T.Group(); g.position.set(x - R - .1, y + R + .1, z); g.rotation.y = -open; w.add(g)
  const tp = srMesh('vaultdoor')
  if (tp) {
    // our free-Tripo vault door (wheel, dial, bolts, hinge) hung from the same arm
    const b = tp.geometry.boundingBox, H = b.max.y - b.min.y, k = 2.62 / H
    // wheel side out (-Z here, like the old door) and mirrored so the hinge sits on this arm's side
    const c = b
    tp.scale.set(-k, k, k); tp.position.set(c.max.x * k - .15, -H * k / 2, -.4 - (c.min.z + c.max.z) / 2 * k)
    tp.castShadow = tp.receiveShadow = true; g.add(tp)
  } else {
  const d = new T.Mesh(new T.CylinderGeometry(R, R, .75, 48), M.vaultSteel); d.rotation.x = Math.PI / 2; d.position.set(R + .1, 0, -.4); d.castShadow = d.receiveShadow = true; g.add(d)
  const face = new T.Mesh(new T.CylinderGeometry(R * .55, R * .55, .05, 40), M.steel); face.rotation.x = Math.PI / 2; face.position.set(R + .1, 0, -.8); g.add(face)
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, b = new T.Mesh(new T.CylinderGeometry(.06, .06, .3, 10), M.steel); b.position.set(R + .1 + Math.cos(a) * (R + .1), Math.sin(a) * (R + .1), -.4); b.rotation.z = a + Math.PI / 2; g.add(b) }
  const hub = new T.Mesh(new T.CylinderGeometry(.14, .14, .2, 16), M.brass); hub.rotation.x = Math.PI / 2; hub.position.set(R + .1, 0, -.9); g.add(hub)
  for (let i = 0; i < 3; i++) { const sp = new T.Mesh(new T.CylinderGeometry(.025, .025, 1.1, 8), M.steel); sp.position.set(R + .1, 0, -.95); sp.rotation.z = i / 3 * Math.PI; g.add(sp) }
  const arm = new T.Mesh(new T.BoxGeometry(.25, .5, .25), M.darkSteel); arm.position.set(.05, 0, -.4); g.add(arm)
  }
  // the door blocks the floor where it actually stands: the corners of its slab (hinge arm to far rim, front to
  // back), swung with the group. (This used to be worked out with the wrong sign and put an invisible wall across
  // the doorway itself, which also stopped bullets.)
  g.updateMatrix()
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9
  for (const lx of [-.15, 2 * R + .25]) for (const lz of [-.82, 0]) {
    const p = new T.Vector3(lx, 0, lz).applyMatrix4(g.matrix)
    x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z)
  }
  w.solid(x0, y, z0, x1, y + 2.6, z1)
}
// the robbers' thermal lance rig: gas bottles on a trolley, hose, lance propped on the cage door, sparks
export function drillRig(w, x, y, z, rot = 0) {
  const M = bankMats()
  for (const s of [-.14, .14]) { put(w, M.darkSteel, cyl(.11, .11, 1.2, 14, s, .12, 0), x, y, z, rot); put(w, M.steel, cyl(.04, .05, .1, 8, s, 1.32, 0), x, y, z, rot) }
  put(w, M.darkSteel, box(.6, .06, .4, 0, .08, 0), x, y, z, rot)
  for (const s of [-.25, .25]) { const g = cyl(.07, .07, .05, 12); g.rotateZ(Math.PI / 2); g.translate(s, .07, .15); put(w, M.tyre, g, x, y, z, rot) }
  put(w, M.darkSteel, box(.06, 1.1, .06, 0, .1, .2), x, y, z, rot)
  // a magnetic drill on a stand against the cage
  const [dx, dz] = rotXZ(0, -1.3, rot)
  put(w, M.amber, box(.25, .5, .25, 0, .6, 0), x + dx, y, z + dz, rot)
  put(w, M.darkSteel, box(.3, .55, .3, 0, 0, 0), x + dx, y, z + dz, rot)
  put(w, M.steel, cyl(.03, .03, .4, 8, 0, .8, -.25), x + dx, y, z + dz, rot)
}
// suspended ceiling grid with 600 x 1200 tiles and light panels (dead or lit)
let ceilTile
export function ceilingGrid(w, x0, z0, x1, z1, y, lit = () => false) {
  const M = bankMats()
  // photographed suspended-ceiling tiles (ambientCG OfficeCeiling001, CC0): the grid is in the photo
  ceilTile ||= surface({ kind: 7, base: 'acg.ceiling', bump: 'acg.ceiling', tileA: 0xd2cec4, scale: 3.6, rough: .95, dirt: 0, det: 0 })
  w.box(ceilTile, (x0 + x1) / 2, y, (z0 + z1) / 2, Math.abs(x1 - x0), .02, Math.abs(z1 - z0), { collide: false })
  const out = []
  for (let x = Math.min(x0, x1) + 1.5; x < Math.max(x0, x1) - .5; x += 3) for (let z = Math.min(z0, z1) + 1.8; z < Math.max(z0, z1) - .5; z += 3.6) {
    const on = lit(x, z)
    w.box(on ? M.panel : M.panelDead, x + .3, y - .015, z, .58, .01, 1.18, { collide: false })
    out.push({ x: x + .3, z, on })
  }
  return out
}
// the sign face: green panel, white EXIT letters and a running figure with an arrow, as a lit sign reads
let exitMat
function exitFace() {
  if (exitMat) return exitMat
  const c = document.createElement('canvas'); c.width = 256; c.height = 96; const g = c.getContext('2d')
  g.fillStyle = '#0c9a3e'; g.fillRect(0, 0, 256, 96)
  g.fillStyle = '#e9fff0'; g.font = 'bold 58px Arial, Helvetica, sans-serif'; g.textBaseline = 'middle'; g.fillText('EXIT', 96, 52)
  // running figure
  g.lineWidth = 7; g.lineCap = 'round'; g.strokeStyle = '#e9fff0'; g.beginPath(); g.arc(52, 22, 7, 0, 7); g.fill()
  g.beginPath(); g.moveTo(48, 32); g.lineTo(40, 56); g.lineTo(26, 76); g.moveTo(40, 56); g.lineTo(56, 64); g.lineTo(60, 82)
  g.moveTo(47, 36); g.lineTo(30, 44); g.moveTo(47, 36); g.lineTo(64, 46); g.stroke()
  g.fillStyle = '#063d19'; g.fillRect(0, 0, 256, 5); g.fillRect(0, 91, 256, 5)
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4
  exitMat = new T.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 2.2, roughness: .4 })
  return exitMat
}
// a site work light: tripod, pole and a caged halogen head tipped down at what it lights
export function workLight(w, x, y, z, rot = 0, tall = true) {
  const M = bankMats(), yh = tall ? y + 2.05 : y + .3
  if (tall) {
    for (let i = 0; i < 3; i++) { const a = rot + i * 2.094, g = cyl(.012, .012, .72); g.rotateZ(.62); g.rotateY(a); put(w, M.black || M.steel, g, x + Math.cos(a) * .2, y, z - Math.sin(a) * .2) }
    put(w, M.black || M.steel, cyl(.016, .016, 1.75), x, y + .3, z)
  } else put(w, M.black || M.steel, box(.18, .04, .12), x, y, z, rot)
  const head = box(.24, .17, .09, 0, -.085, 0); head.rotateX(-.5); put(w, M.amberCase || M.steel, head, x, yh, z, rot)
  const lens = new T.Mesh(new T.PlaneGeometry(.2, .13), emissive(0xfff3dc, 7)); lens.position.set(x, yh - .02, z); lens.rotation.set(-.5 - Math.PI / 2 + Math.PI / 2, rot, 0, 'YXZ'); lens.translateZ(.048); w.add(lens)
  return V(x, yh, z)
}
// a bookcase: carcass, shelves and rows of binders and books in tired office colours, a few leaning or gone
export function bookcase(w, x, y, z, rot = 0, L = 1.6, H = 2.0) {
  const M = bankMats(), cols = [0x2b3a4f, 0x5a2a24, 0x3d4a35, 0x8a7a5a, 0x1d1f22, 0x6b6e70, 0x4a3a5a]
  put(w, M.walnut, box(L, H, .36), x, y, z, rot)
  const shelves = 5
  for (let k = 0; k < shelves; k++) {
    let u = -L / 2 + .04
    while (u < L / 2 - .08) {
      const bw = .03 + Math.random() * .045, bh = .22 + Math.random() * .1, gone = Math.random() < .1
      if (!gone) { const g = box(bw, bh, .25, 0, 0, 0); if (Math.random() < .08) g.rotateZ(.25); const [dx, dz] = rotXZ(u + bw / 2, .2, rot)
        put(w, M['book' + (Math.random() * cols.length | 0)] || M.plastic, g, x + dx, y + .06 + k * (H - .1) / shelves, z + dz, rot) }
      u += bw + .004
    }
  }
  foot(w, x, y, z, L, H, .36, rot)
}
// waste bin, overturned or not
export function bin(w, x, y, z, over = false) {
  if (srMat()) { if (over) sr(w, 'bin', x, y, z, Math.random() * 6.3, { tip: Math.PI / 2, lift: .12, s: 1.15 }); else sr(w, 'bin', x, y, z, Math.random() * 6.3, { s: 1.15 }); return }
  const M = bankMats(), g = cyl(.14, .12, .32, 14); if (over) { g.translate(0, -.16, 0); g.rotateZ(Math.PI / 2); g.translate(0, .14, 0) }
  put(w, M.darkSteel, g, x, y, z)
}
// a framed picture on a wall
export function frame(w, x, y, z, rot, fw = .7, fh = .5, col = 0x3a4a5a) {
  const M = bankMats()
  put(w, M.black, box(fw, fh, .03, 0, -fh / 2, 0), x, y, z, rot)
  const art = new T.Mesh(new T.PlaneGeometry(fw - .08, fh - .08), new T.MeshStandardMaterial({ color: col, roughness: .35 }))
  const [dx, dz] = rotXZ(0, .017, rot); art.position.set(x + dx, y, z + dz); art.rotation.y = rot; w.add(art)
}
export function exitSign(w, x, y, z, rot = 0) {
  const M = bankMats()
  put(w, M.plastic, box(.36, .16, .05), x, y, z, rot)
  const s = new T.Mesh(new T.PlaneGeometry(.32, .12), exitFace()), [dx, dz] = rotXZ(0, -.027, rot); s.position.set(x + dx, y + .08, z + dz); s.rotation.y = rot + Math.PI; w.add(s)
  w.lamp(V(x + dx * 8, y, z + dz * 8), 0x20ff70, .35, 2.6)
}
export function bulkhead(w, x, y, z, rot = 0, power = 2.2) {
  const M = bankMats()
  put(w, M.plastic, box(.36, .14, .1), x, y, z, rot)
  const s = new T.Mesh(new T.PlaneGeometry(.3, .08), M.bulkhead), [dx, dz] = rotXZ(0, -.052, rot); s.position.set(x + dx, y + .07, z + dz); s.rotation.y = rot + Math.PI; w.add(s)
  return w.lamp(V(x + dx * 6, y - .05, z + dz * 6), 0xdfeaff, power, 9)
}
export function cctv(w, x, y, z) {
  const M = bankMats(); const d = new T.Mesh(new T.SphereGeometry(.09, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.carGlass); d.rotation.x = Math.PI; d.position.set(x, y, z); w.add(d)
  put(w, M.beige, cyl(.11, .11, .03, 16), x, y, z)
}
// ------------------------------------------------------------------------------------------------ the roof
export function airHandler(w, x, y, z, rot = 0, L = 3) {
  const M = bankMats()
  if (srMat()) {   // a row of our free-Tripo condenser units on a steel skid instead of one big box
    const n = Math.max(1, Math.round(L / 1.5)), sc = 1.2
    for (let i = 0; i < n; i++) { const [dx, dz] = rotXZ((i - (n - 1) / 2) * (L / n), 0, rot); sr(w, 'aircon', x + dx, y + .1, z + dz, rot + (Math.random() - .5) * .06, { s: sc }) }
    put(w, M.darkSteel, box(L + .2, .1, 1.5, 0, 0, 0), x, y, z, rot); foot(w, x, y, z, L, 1.4, 1.4, rot); return
  }
  put(w, M.hvac, box(L, 1.4, 1.5), x, y, z, rot); foot(w, x, y, z, L, 1.4, 1.5, rot)
  for (let i = 0; i < 2; i++) { const [dx, dz] = rotXZ(-L / 4 + i * L / 2, 0, rot); const g = cyl(.5, .5, .06, 24); put(w, M.darkSteel, g, x + dx, y + 1.4, z + dz); for (let k = 0; k < 6; k++) { const b = box(.9, .01, .05); b.rotateY(k / 6 * Math.PI); put(w, M.darkSteel, b, x + dx, y + 1.41, z + dz) } }
  for (let k = 0; k < 10; k++) put(w, M.darkSteel, box(.02, 1, 1.3, -L / 2 + .2 + k * (L - .4) / 9, .2, 0), x, y, z, rot)
  put(w, M.darkSteel, box(L + .2, .12, 1.7, 0, -.02, 0), x, y, z, rot)
}
export function duct(w, a, b, y, s = .5) {
  const M = bankMats(), L = Math.hypot(b[0] - a[0], b[1] - a[1]), g = box(s, s, L, 0, 0, 0), ang = Math.atan2(b[0] - a[0], b[1] - a[1])
  g.rotateY(ang); g.translate((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2); w.batch(M.hvac, g)
  for (let t = 0; t <= L; t += 1.2) { const f = box(s + .04, s + .04, .05), k = t / L; f.rotateY(ang); f.translate(a[0] + (b[0] - a[0]) * k, y - .02, a[1] + (b[1] - a[1]) * k); w.batch(M.darkSteel, f) }
}
export function roofVent(w, x, y, z) {
  const M = bankMats(); put(w, M.hvac, cyl(.18, .18, .7, 12), x, y, z); put(w, M.hvac, new T.ConeGeometry(.32, .2, 12).translate(0, .8, 0), x, y, z); foot(w, x, y, z, .4, .9, .4)
}
export function waterTank(w, x, y, z) {
  const M = bankMats()
  put(w, M.hvac, cyl(1.1, 1.1, 2.2, 24, 0, .5, 0), x, y, z)
  for (const [dx, dz] of [[-.8, -.8], [.8, -.8], [-.8, .8], [.8, .8]]) put(w, M.darkSteel, box(.1, .5, .1, dx, 0, dz), x, y, z)
  for (let k = 0; k < 4; k++) put(w, M.darkSteel, new T.TorusGeometry(1.11, .02, 6, 32).rotateX(Math.PI / 2).translate(0, .8 + k * .55, 0), x, y, z)
  foot(w, x, y, z, 2.2, 2.8, 2.2)
}
// ------------------------------------------------------------------------------------------------ the street
// A patrol car with a light bar; returns the two bar lamps so the map can flash them.
export function policeCar(w, x, y, z, rot = 0) {
  const M = bankMats()
  put(w, M.carBody, box(4.6, .75, 1.85, 0, .32, 0), x, y, z, rot)
  put(w, M.carWhite, box(2.4, .02, 1.87, -.1, .78, 0), x, y, z, rot)
  put(w, M.carGlass, box(2.2, .5, 1.6, -.2, 1.07, 0), x, y, z, rot)
  put(w, M.carBody, box(1.9, .06, 1.5, -.25, 1.57, 0), x, y, z, rot)
  for (const [dx, dz] of [[-1.4, -.85], [1.45, -.85], [-1.4, .85], [1.45, .85]]) { const g = cyl(.34, .34, .22, 16); g.rotateX(Math.PI / 2); g.translate(dx, .34, dz); put(w, M.tyre, g, x, y, z, rot) }
  const red = put(w, M.redLed, box(.5, .1, .25, -.25, 1.63, -.35), x, y, z, rot), blue = put(w, M.blueLed, box(.5, .1, .25, -.25, 1.63, .35), x, y, z, rot)
  const [lx, lz] = rotXZ(-.25, 0, rot)
  return { p: V(x + lx, y + 2.2, z + lz) }
}
