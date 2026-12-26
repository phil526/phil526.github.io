// Props for the main house: things to take cover behind (sandbag walls, upturned tables and desks, filing
// cabinets, display cases, planters, sofas), room trim (skirting, panelling, cornices, architraves, rugs,
// sconces) and the hostage chair, a turned-leg kitchen chair with rope wrapped round it.
import * as T from 'three'
import { prop, emissive } from '../mats.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
// place a geometry built around the origin at (x, y, z) turned by rot and batch it
const put = (w, mat, g, x, y, z, rot = 0) => { g.rotateY(rot); g.translate(x, y, z); w.batch(mat, g); return g }
// a solid footprint for a w x d thing turned by rot
const foot = (w, x, y, z, wd, h, d, rot = 0) => { const c = Math.abs(Math.cos(rot)), s = Math.abs(Math.sin(rot)); w.solid(x - (wd * c + d * s) / 2, y, z - (wd * s + d * c) / 2, x + (wd * c + d * s) / 2, y + h, z + (wd * s + d * c) / 2) }
const rotXZ = (dx, dz, rot) => [dx * Math.cos(rot) + dz * Math.sin(rot), -dx * Math.sin(rot) + dz * Math.cos(rot)]

let pm
export function houseMats() {
  if (pm) return pm
  pm = {
    sack: prop(0xb8a47c, { base: 'fabric.burlap', rough: 1, scale: .22, stain: .9 }),
    oak: prop(0x7a5a3c, { base: 'floor.oak', rough: .6, scale: .5 }),
    chairWood: prop(0x4e301c, { base: 'timber.grey-oak', rough: .72, scale: .3, stain: .85 }),
    walnut: prop(0x4a3222, { base: 'timber.grey-oak', rough: .55, scale: .6 }),
    leather: prop(0x3a2418, { base: 'wall.plaster-white', rough: .55, scale: .4, stain: .5 }),
    fabric: prop(0x4d5348, { base: 'wall.plaster-white', rough: 1, scale: .3, stain: .7 }),
    steel: prop(0x6b6e6c, { base: 'wall.concrete', rough: .45, metal: .75, stain: .7 }),
    greySteel: prop(0x7a7d78, { base: 'wall.concrete', rough: .55, metal: .5, stain: .8 }),
    brass: prop(0x9a7a40, { base: 'wall.concrete', rough: .35, metal: .9, stain: .4 }),
    trim: prop(0x2e231b, { base: 'timber.grey-oak', rough: .6, scale: 1 }),
    paleTrim: prop(0xb9b19c, { base: 'wall.plaster-white', rough: .7, scale: 1, stain: .7 }),
    marbleTop: prop(0xd8d2c4, { base: 'wall.plaster-white', rough: .25, scale: .6, stain: .3 }),
    soil: prop(0x2c2218, { base: 'wall.concrete', rough: 1, scale: .4 }),
    leaf: new T.MeshStandardMaterial({ color: 0x2f3d22, roughness: .8, side: T.DoubleSide }),
    rug: prop(0x5a1e18, { base: 'wall.plaster-white', rough: 1, scale: .25, stain: .8 }),
    rope: prop(0x9a8a62, { base: 'wall.plaster-white', rough: 1, scale: .2, stain: .6 }),
    tape: new T.MeshStandardMaterial({ color: 0x6c6f70, roughness: .45, metalness: .2 }),
    glassCase: new T.MeshPhysicalMaterial({ color: 0x9aaaa8, roughness: .05, transparent: true, opacity: .22, depthWrite: false }),
    lampShade: emissive(0xffc890, 5),
  }
  return pm
}

// ----------------------------------------------------------------------------------- cover
// A wall of sandbags, n long and rows high, every bag a little different.
export function bags(w, x, y, z, rot = 0, n = 5, rows = 3) {
  const M = houseMats()
  for (let r = 0; r < rows; r++) for (let i = 0; i < n - (r % 2); i++) {
    const g = new T.CapsuleGeometry(.17, .38, 3, 10); g.rotateZ(Math.PI / 2); g.scale(1, .52 + Math.random() * .08, 1.2 + Math.random() * .1)
    const p = g.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, p.getY(k) * (1 - Math.max(0, p.getY(k)) * .6))
    g.computeVertexNormals(); g.rotateY((Math.random() - .5) * .18)
    const off = (i - (n - 1) / 2) * .6 + (r % 2) * .3
    const [dx, dz] = rotXZ(off, (Math.random() - .5) * .05, rot)
    put(w, M.sack, g, x + dx, y + .1 + r * .2, z + dz, rot)
  }
  foot(w, x, y, z, n * .6, rows * .2 + .1, .45, rot)
}
// A table or desk kicked over onto its side as a shield; legs sticking out at you.
export function upturned(w, x, y, z, rot = 0, o = {}) {
  const M = houseMats(), L = o.len || 1.6, H = o.h || 1, mat = o.mat || M.oak
  put(w, mat, new T.BoxGeometry(L, H, .06), x, y + H / 2, z, rot)
  for (const sx of [-1, 1]) for (const sy of [.16, H - .16]) {
    const g = new T.CylinderGeometry(.03, .025, .7, 8); g.rotateX(Math.PI / 2); g.translate(sx * (L / 2 - .1), sy, .38)
    put(w, M.steel, g, x, y, z, rot)
  }
  put(w, M.walnut, new T.BoxGeometry(L, .04, .2), x, y + .02, z, rot)
  foot(w, x, y, z, L, H, .14, rot)
}
// A grey four-drawer filing cabinet (or a run of them), one drawer pulled out.
export function cabinet(w, x, y, z, rot = 0, n = 1, h = 1.32) {
  const M = houseMats()
  for (let i = 0; i < n; i++) {
    const [ox, oz] = rotXZ((i - (n - 1) / 2) * .48, 0, rot)
    put(w, M.greySteel, new T.BoxGeometry(.46, h, .62), x + ox, y + h / 2, z + oz, rot)
    for (let d = 0; d < 4; d++) {
      const dy = .1 + d * (h - .12) / 4, open = (i + d) % 5 === 3 ? .25 : 0
      const [fx, fz] = rotXZ(0, .315 + open, rot)
      put(w, M.greySteel, new T.BoxGeometry(.42, (h - .16) / 4 - .02, .02), x + ox + fx, y + dy + (h - .16) / 8, z + oz + fz, rot)
      const [hx, hz] = rotXZ(0, .335 + open, rot)
      put(w, M.brass, new T.BoxGeometry(.12, .025, .02), x + ox + hx, y + dy + (h - .16) / 8 + .05, z + oz + hz, rot)
    }
  }
  foot(w, x, y, z, n * .48, h, .64, rot)
}
// A glass-topped museum case on a dark plinth, its glass long gone on one side.
export function displayCase(w, x, y, z, rot = 0) {
  const M = houseMats()
  put(w, M.walnut, new T.BoxGeometry(1.6, .8, .8), x, y + .4, z, rot)
  put(w, M.trim, new T.BoxGeometry(1.66, .06, .86), x, y + .82, z, rot)
  const top = new T.Mesh(new T.BoxGeometry(1.5, .3, .7), M.glassCase); top.position.set(x, y + 1, z); top.rotation.y = rot; w.add(top)
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const [dx, dz] = rotXZ(sx * .74, sz * .34, rot); put(w, M.brass, new T.BoxGeometry(.03, .3, .03), x + dx, y + 1, z + dz, rot) }
  put(w, new T.MeshStandardMaterial({ color: 0x6a1c18, roughness: .9 }), new T.BoxGeometry(1.4, .02, .6), x, y + .86, z, rot)
  foot(w, x, y, z, 1.6, 1.15, .8, rot)
}
// A square stone planter with a dead shrub.
export function planter(w, x, y, z, s = 1) {
  const M = houseMats()
  put(w, M.marbleTop, new T.BoxGeometry(.9 * s, .85, .9 * s), x, y + .425, z)
  put(w, M.trim, new T.BoxGeometry(.98 * s, .06, .98 * s), x, y + .85, z)
  put(w, M.soil, new T.BoxGeometry(.8 * s, .04, .8 * s), x, y + .87, z)
  for (let i = 0; i < 7; i++) { const g = new T.PlaneGeometry(.5, .7); g.translate(0, .35, 0); g.rotateY(i * .9); g.rotateZ((Math.random() - .5) * .5); put(w, M.leaf, g, x + (Math.random() - .5) * .3, y + .87, z + (Math.random() - .5) * .3) }
  foot(w, x, y, z, .9 * s, .9, .9 * s)
}
// A leather chesterfield-style sofa (buttoned back, rolled arms).
export function sofa(w, x, y, z, rot = 0, mat) {
  const M = houseMats(), m = mat || M.leather
  put(w, m, new T.BoxGeometry(2.1, .42, .9), x, y + .21, z, rot)
  for (let i = -1; i <= 1; i++) { const [dx, dz] = rotXZ(i * .66, .05, rot); const g = new T.BoxGeometry(.64, .14, .76); g.translate(0, 0, 0); put(w, m, g, x + dx, y + .49, z + dz, rot) }
  { const [dx, dz] = rotXZ(0, -.38, rot); put(w, m, new T.BoxGeometry(2.1, .55, .2), x + dx, y + .7, z + dz, rot) }
  for (const sx of [-1, 1]) { const g = new T.CylinderGeometry(.16, .16, .9, 14); g.rotateX(Math.PI / 2); const [dx, dz] = rotXZ(sx * 1.02, 0, rot); put(w, m, g, x + dx, y + .6, z + dz, rot); const b = new T.BoxGeometry(.24, .5, .9); const [ex, ez] = rotXZ(sx * 1.02, 0, rot); put(w, m, b, x + ex, y + .25, z + ez, rot) }
  for (let i = 0; i < 12; i++) { const g = new T.SphereGeometry(.018, 6, 4); const [dx, dz] = rotXZ(-.85 + (i % 6) * .34, -.28, rot); put(w, M.brass, g, x + dx, y + .6 + (i < 6 ? 0 : .2), z + dz) }
  foot(w, x, y, z, 2.3, 1.02, .9, rot)
}

// ----------------------------------------------------------------------------------- trim
// Skirting, a dado rail with panelling below it and a cornice along a wall from a to b at line c.
export function trimWall(w, dir, a, b, c, y, side, o = {}) {
  const M = houseMats(), L = Math.abs(b - a), mid = (a + b) / 2, t = o.mat || M.trim
  const bx = (yy, hh, dd, mat = t) => dir === 'x' ? put(w, mat, new T.BoxGeometry(L, hh, dd), mid, y + yy + hh / 2, c + side * dd / 2) : put(w, mat, new T.BoxGeometry(dd, hh, L), c + side * dd / 2, y + yy + hh / 2, mid)
  bx(0, .16, .03); bx(.16, .02, .04)
  if (o.dado !== false) { bx(o.dado ?? 1.05, .05, .045); bx((o.dado ?? 1.05) - .04, .03, .03) }
  if (o.panels !== false && o.dado !== false) {
    const n = Math.floor(L / 1.2), top = (o.dado ?? 1.05) - .14
    for (let i = 0; i < n; i++) {
      const p = a + (i + .5) * (b - a) / n, pw = Math.abs(b - a) / n - .22
      const fr = (u, v, wd, ht) => dir === 'x' ? put(w, t, new T.BoxGeometry(wd, ht, .02), p + u, y + v, c + side * .015) : put(w, t, new T.BoxGeometry(.02, ht, wd), c + side * .015, y + v, p + u)
      fr(0, .3, pw, .025); fr(0, top, pw, .025); fr(-pw / 2, (top + .3) / 2, .025, top - .3); fr(pw / 2, (top + .3) / 2, .025, top - .3)
    }
  }
  if (o.cornice !== false) { const h = o.h ?? 3.6; bx(h - .14, .14, .06, o.cornMat || M.paleTrim); bx(h - .2, .06, .1, o.cornMat || M.paleTrim) }
}
// A moulded frame round an opening in a wall along dir.
export function architrave(w, dir, at, c, y, wd, ht) {
  const M = houseMats()
  for (const sd of [-1, 1]) for (const f of [-1, 1]) {
    if (dir === 'x') { put(w, M.trim, new T.BoxGeometry(.12, ht, .05), at + sd * (wd / 2 + .06), y + ht / 2, c + f * .17); }
    else put(w, M.trim, new T.BoxGeometry(.05, ht, .12), c + f * .17, y + ht / 2, at + sd * (wd / 2 + .06))
  }
  for (const f of [-1, 1]) dir === 'x' ? put(w, M.trim, new T.BoxGeometry(wd + .36, .16, .06), at, y + ht + .08, c + f * .17) : put(w, M.trim, new T.BoxGeometry(.06, .16, wd + .36), c + f * .17, y + ht + .08, at)
}
// A worn rug with a fringed border.
export function rug(w, x, y, z, wd, d, rot = 0, color = 0x5a1e18) {
  const M = houseMats(), m = color === 0x5a1e18 ? M.rug : prop(color, { base: 'wall.plaster-white', rough: 1, scale: .25, stain: .8 })
  put(w, m, new T.BoxGeometry(wd, .012, d), x, y + .006, z, rot)
  put(w, M.paleTrim, new T.BoxGeometry(wd - .3, .014, .05), x + Math.sin(rot) * (d / 2 - .2), y + .007, z + Math.cos(rot) * (d / 2 - .2), rot)
  put(w, M.paleTrim, new T.BoxGeometry(wd - .3, .014, .05), x - Math.sin(rot) * (d / 2 - .2), y + .007, z - Math.cos(rot) * (d / 2 - .2), rot)
}
// A brass wall light with a fabric shade (the light itself comes from the map's lamp).
export function sconce(w, x, y, z, nx, nz) {
  const M = houseMats()
  put(w, M.brass, new T.BoxGeometry(nx ? .03 : .12, .2, nz ? .03 : .12), x, y, z)
  const arm = new T.CylinderGeometry(.012, .012, .2, 6); arm.rotateZ(nx ? Math.PI / 2 : 0); arm.rotateX(nz ? Math.PI / 2 : 0); put(w, M.brass, arm, x + nx * .1, y, z + nz * .1)
  const shade = new T.CylinderGeometry(.07, .11, .14, 14, 1, true); put(w, M.lampShade, shade, x + nx * .2, y + .08, z + nz * .2)
}

// ----------------------------------------------------------------------------------- the hostage chair
// A worn wooden kitchen chair: turned legs, stretchers, a spindle back and a dished seat, with rope wound
// round the back legs and the top rail, cut through and left hanging, and grey tape on the front legs.
export function hostageChair(w, x, y, z, rot = 0) {
  const M = houseMats(), wood = M.chairWood, dark = M.walnut
  const add = (mat, g) => put(w, mat, g, x, y, z, rot)
  const turned = (h, r) => {
    const pts = []; const prof = [[0, .8], [.06, 1], [.12, .75], [.2, .9], [.35, .7], [.5, .78], [.62, .62], [.8, .72], [.9, .55], [1, .6]]
    for (const [t, k] of prof) pts.push(new T.Vector2(r * k, t * h))
    return new T.LatheGeometry(pts, 12)
  }
  // legs: front straight-ish, back ones carry on up as the back posts and lean back
  for (const sx of [-1, 1]) {
    const f = turned(.44, .024); f.translate(sx * .19, 0, .18); add(wood, f)
    const b = turned(.98, .022); b.rotateX(-.09); b.translate(sx * .18, 0, -.19); add(wood, b)
  }
  // stretchers between the legs
  for (const [ax, az, bx, bz, h] of [[-.19, .18, .19, .18, .14], [-.18, -.19, .18, -.19, .16], [-.19, .18, -.18, -.19, .2], [.19, .18, .18, -.19, .2]]) {
    const a = V(ax, h, az), b = V(bx, h, bz), L = a.distanceTo(b), g = new T.CylinderGeometry(.011, .011, L, 8)
    g.translate(0, L / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())); g.translate(a.x, a.y, a.z); add(dark, g)
  }
  // dished seat with a rounded front edge
  const s = new T.Shape(); s.moveTo(-.23, -.22); s.lineTo(.23, -.22); s.quadraticCurveTo(.25, .2, .2, .25); s.lineTo(-.2, .25); s.quadraticCurveTo(-.25, .2, -.23, -.22)
  const seat = new T.ExtrudeGeometry(s, { depth: .035, bevelEnabled: true, bevelSize: .012, bevelThickness: .01, bevelSegments: 2 }); seat.rotateX(-Math.PI / 2); seat.translate(0, .44, 0); add(wood, seat)
  // back: a curved top rail, a mid rail and five spindles
  const top = new T.BoxGeometry(.42, .07, .03); top.translate(0, .92, -.27); add(wood, top)
  const mid = new T.BoxGeometry(.38, .03, .025); mid.translate(0, .66, -.245); add(dark, mid)
  for (let i = -2; i <= 2; i++) { const g = new T.CylinderGeometry(.009, .011, .44, 8); g.rotateX(-.09); g.translate(i * .07, .68, -.24); add(dark, g) }
  // rope: coils round each back leg, round the top rail, and loose cut ends to the floor
  const coil = (cx, cy, cz, r, turns, ax = 'y') => { for (let k = 0; k < turns; k++) { const g = new T.TorusGeometry(r, .008, 5, 14); if (ax === 'y') g.rotateX(Math.PI / 2); else g.rotateY(Math.PI / 2); g.rotateZ((Math.random() - .5) * .3); g.translate(cx, cy + k * .018, cz); add(M.rope, g) } }
  for (const sx of [-1, 1]) coil(sx * .18, .3, -.19, .03, 3)
  for (let k = 0; k < 4; k++) { const g = new T.TorusGeometry(.04, .008, 5, 14); g.rotateY(Math.PI / 2); g.translate(-.12 + k * .08, .91, -.27); add(M.rope, g) }
  const strand = pts => { const c = new T.CatmullRomCurve3(pts); add(M.rope, new T.TubeGeometry(c, 24, .008, 5)) }
  strand([V(-.18, .32, -.17), V(-.24, .2, -.08), V(-.32, .05, .02), V(-.42, .005, .08), V(-.55, .005, .02)])
  strand([V(.18, .33, -.17), V(.21, .2, -.1), V(.26, .04, -.02), V(.36, .005, .06)])
  strand([V(.12, .9, -.29), V(.18, .7, -.32), V(.22, .45, -.36), V(.3, .2, -.38), V(.4, .005, -.42), V(.62, .005, -.36)])
  strand([V(-.3, .005, .3), V(-.12, .005, .42), V(.08, .005, .38)])
  // grey tape torn off the front legs, a strip stuck to the seat edge
  for (const sx of [-1, 1]) { const g = new T.CylinderGeometry(.03, .03, .05, 10, 1, true); g.translate(sx * .19, .22, .18); add(M.tape, g) }
  const strip = new T.BoxGeometry(.05, .004, .2); strip.rotateY(.5); strip.translate(.32, .003, .3); add(M.tape, strip)
  foot(w, x, y, z, .5, .95, .5, rot)
}
