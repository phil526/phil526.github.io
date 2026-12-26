// THEATRE TWO: the one room in Saint Brannoc's the Brigade keep clean, because they need it for their own wounded.
// Chapter 2 opens here, minutes after surgery: mint and white walls, a scrubbed tile floor, flat panel lights, the
// surgical lamp still burning over the table, the anaesthesia machine and its monitor tracing your heartbeat, an
// instrument trolley, scrub sinks, glass cabinets and a curtained recovery bay. It is built onto the north end of
// the ward corridor (behind the old 'way in' door), so you leave it walking forward into the wrecked wards.
import * as T from 'three'
import { V, glow, graffiti } from './kit.js'
import { surface } from './mats.js'
import { slab } from './maps/common.js'

export const TH = { X0: -5.4, X1: 2.8, Z0: 6, Z1: 15.6, H: 3.1, table: V(-1.4, 0, 10.6), head: V(-1.4, 1.12, 11.3), door: V(0, 1.4, 6) }

const std = (color, rough = .5, metal = 0, o = {}) => new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...o })

export function buildTheatre(w) {
  const { X0, X1, Z0, Z1, H } = TH
  // plain, scrubbed surfaces: no peel, no stains (the weathering shader is kept for the rest of the hospital)
  const wall = std(0xa9c4bd, .62)
  const floor = surface({ kind: 3, base: 'floor.concrete', bump: 'floor.tile', tileA: 0xb9bebb, tileB: 0xa3aba8, tile: .6, dirt: .1, rough: .32 })
  const ceil = std(0xc9ccc8, .8)
  const M = {
    steel: std(0xa9aeb2, .3, .85), dark: std(0x2a2e33, .5, .3), white: std(0xc9ccc9, .45), off: std(0xb6bbb8, .5),
    vinyl: std(0x1f3a52, .55), sheet: std(0x9cc8c0, .9), drape: std(0x3f7f9a, .9), blue: std(0x2b5f9e, .5, .4),
    cream: std(0xeae6da, .7), glass: std(0x9fc4c8, .08, .2, { transparent: true, opacity: .28, depthWrite: false }),
    panel: new T.MeshStandardMaterial({ color: 0x000000, emissive: 0xf2f6ff, emissiveIntensity: .9 }),
    lampFace: new T.MeshStandardMaterial({ color: 0x000000, emissive: 0xfffaf0, emissiveIntensity: 2.6 }),
    curtain: std(0x8fb9c9, .95, 0, { side: T.DoubleSide }), yellow: std(0xe7c51c, .6), red: std(0xb3261e, .6),
  }
  // ---------------------------------------------------------------- the room
  slab(w, floor, X0, Z0, X1, Z1, 0, .3)
  slab(w, ceil, X0, Z0, X1, Z1, H + .25, .25)
  w.wall(wall, 'z', Z0, Z1, X0, 0, H + .3, .2)
  w.wall(wall, 'z', Z0, Z1, X1, 0, H + .3, .2)
  w.wall(wall, 'x', X0, X1, Z1, 0, H + .3, .2)
  w.wall(wall, 'x', 1.45, X1, Z0, 0, H + .3, .3)
  // clean cladding over the old corridor end wall, round the doorway (the corridor side stays peeling)
  w.box(wall, (X0 + -.7) / 2, 0, Z0 + .17, -.7 - X0, H, .04, { collide: false })
  w.box(wall, (.7 + 1.45) / 2, 0, Z0 + .17, 1.45 - .7, H, .04, { collide: false })
  w.box(wall, 0, 2.3, Z0 + .17, 1.4, H - 2.3, .04, { collide: false })
  // a steel kick plate and skirting all round, the kind you can mop
  for (const [x0, z0, x1, z1] of [[X0 + .1, Z0 + .2, X0 + .1, Z1 - .1], [X1 - .1, Z0 + .1, X1 - .1, Z1 - .1], [X0 + .1, Z1 - .1, X1 - .1, Z1 - .1]])
    w.box(M.off, (x0 + x1) / 2, 0, (z0 + z1) / 2, Math.max(.02, x1 - x0), .12, Math.max(.02, z1 - z0), { collide: false })
  // ---------------------------------------------------------------- light: flat ceiling panels, a cool even wash
  for (const [x, z] of [[-3.4, 8], [-3.4, 13.4], [.8, 8], [.8, 13.4], [-1.4, 7.4]]) {
    w.box(M.panel, x, H - .03, z, 1.2, .03, .6, { collide: false })
    w.box(M.steel, x, H - .035, z, 1.26, .02, .66, { collide: false })
  }
  for (const [x, z] of [[-3.4, 8.4], [.8, 8.4], [-3.4, 13.2], [.8, 13.2]]) w.lamp(V(x, H - .35, z), 0xeaf2ff, 1.3, 7)
  // ---------------------------------------------------------------- the operating table, the lamp over it
  const { table } = TH, tx = table.x, tz = table.z
  w.box(M.steel, tx, 0, tz, .5, .06, .7)                              // foot
  w.box(M.steel, tx, .06, tz, .22, .7, .3)                            // column
  w.box(M.dark, tx, .76, tz, .58, .05, 2.05, { collide: false })      // frame
  w.box(M.vinyl, tx, .81, tz, .54, .07, 2.0, { collide: false })      // pad
  w.box(M.sheet, tx, .88, tz - .25, .62, .02, 1.35, { collide: false }) // sheet over the legs
  w.box(M.white, tx, .88, tz + .82, .36, .06, .26, { collide: false }) // pillow
  w.solid(tx - .3, 0, tz - 1, tx + .3, .9, tz + 1)
  for (const s of [-1, 1]) w.box(M.steel, tx + s * .31, .78, tz, .02, .04, 1.8, { collide: false })   // side rails
  // the surgical lamp: a ceiling mount, a jointed arm and two heads, one still lit
  const lx = tx + .15, lz = tz + .1
  w.box(M.white, lx, H - .12, lz, .3, .12, .3, { collide: false })
  w.box(M.white, lx, 2.55, lz, .06, H - 2.65, .06, { collide: false })
  const head = (x, y, z, r, lit, tilt) => {
    const g = new T.CylinderGeometry(r * .8, r, .14, 28); const ms = new T.Mesh(g, M.white); ms.position.set(x, y, z); ms.rotation.z = tilt; ms.castShadow = true; w.add(ms)
    const f = new T.Mesh(new T.CircleGeometry(r * .82, 28), lit ? M.lampFace : M.off); f.rotation.x = Math.PI / 2; f.position.y = -.075; ms.add(f)
    const hd = new T.Mesh(new T.CylinderGeometry(.03, .03, .14, 10), M.steel); hd.position.y = -.12; ms.add(hd)
    w.box(M.white, (x + lx) / 2, y + .1, (z + lz) / 2, Math.abs(x - lx) + .05, .05, Math.abs(z - lz) + .05, { collide: false })
  }
  head(tx + .05, 2.3, tz + .25, .34, true, .18)
  head(tx + .95, 2.45, tz - .55, .28, false, -.25)
  const spot = w.lamp(V(tx + .05, 2.18, tz + .25), 0xfff6e8, 45, 6, { spot: true, shadow: true }); spot.angle = .42; spot.target = V(tx, .9, tz + .2)
  glow(w, V(tx + .05, 2.2, tz + .25), 0xfff4e0, .5)
  // ---------------------------------------------------------------- anaesthesia machine and the monitor
  const ax = -2.75, az = 12.35
  w.box(M.off, ax, 0, az, .62, 1.05, .55)
  w.box(M.dark, ax, 1.05, az, .64, .04, .57, { collide: false })
  for (let i = 0; i < 3; i++) w.box(M.steel, ax - .2 + i * .2, .45, az - .29, .14, .03, .02, { collide: false })   // drawer pulls
  for (const [dx, c] of [[-.18, 0x2c8f3c], [.0, 0x2b5f9e], [.18, 0xeeeeee]]) {   // gas bottles at the back
    const b = new T.Mesh(new T.CylinderGeometry(.06, .06, .62, 14), std(c, .4, .3)); b.position.set(ax + dx, .45, az + .33); w.add(b)
  }
  w.box(M.dark, ax, 1.09, az + .05, .06, .55, .06, { collide: false })   // pole
  const ecg = document.createElement('canvas'); ecg.width = 256; ecg.height = 160
  const tex = new T.CanvasTexture(ecg); tex.colorSpace = T.SRGBColorSpace
  const scr = new T.Mesh(new T.PlaneGeometry(.46, .29), new T.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.6, roughness: .2 }))
  const mon = new T.Group(); mon.position.set(ax + .05, 1.78, az - .02); mon.rotation.y = .75 + Math.PI   // faces the table
  const casing = new T.Mesh(new T.BoxGeometry(.52, .36, .08), M.dark); casing.position.z = .03; mon.add(casing)
  scr.position.z = -.012; scr.rotation.y = Math.PI; mon.add(scr); w.add(mon)
  w.lamp(V(ax + .3, 1.7, az - .4), 0x6cffb0, .6, 2.5)
  // a heart trace that sweeps across, with the numbers beside it
  let sweep = 0, beat = 0
  const g = ecg.getContext('2d'); g.fillStyle = '#020604'; g.fillRect(0, 0, 256, 160)
  const trace = y0 => { const ph = beat % 1; return ph < .06 ? y0 - Math.sin(ph / .06 * Math.PI) * 4 : ph < .1 ? y0 + 6 : ph < .13 ? y0 - 34 : ph < .17 ? y0 + 12 : ph < .3 ? y0 - Math.sin((ph - .17) / .13 * Math.PI) * 6 : y0 }
  let last = 60, acc = 0
  w.update.push(dt => {
    acc += dt; if (acc < 1 / 20) return
    const step = acc; acc = 0
    for (let i = 0; i < 4; i++) {
      beat += step * 1.25 / 4; const x = sweep % 200
      g.fillStyle = '#020604'; g.fillRect(x, 0, 10, 112)
      const y = trace(62); g.strokeStyle = '#46ff7a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 1.6, last); g.lineTo(x, y); g.stroke(); last = y
      g.strokeStyle = '#4fd3ff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 1.6, 96 + Math.sin((beat - .02) * 6.28) * 5); g.lineTo(x, 96 + Math.sin(beat * 6.28) * 5); g.stroke()
      sweep += 1.6
    }
    g.fillStyle = '#020604'; g.fillRect(200, 0, 56, 160); g.fillRect(0, 112, 200, 48)
    g.font = 'bold 30px Arial'; g.fillStyle = '#46ff7a'; g.fillText(String(74 + (Math.sin(beat * .3) * 3 | 0)), 206, 42)
    g.font = 'bold 18px Arial'; g.fillStyle = '#4fd3ff'; g.fillText('98', 214, 100); g.fillStyle = '#ffe36a'; g.font = 'bold 20px Arial'; g.fillText('90/60', 10, 144)
    g.fillStyle = '#9aa'; g.font = '11px Arial'; g.fillText('HR', 206, 14); g.fillText('SpO2', 206, 76); g.fillText('NIBP', 10, 124)
    tex.needsUpdate = true
  })
  // ---------------------------------------------------------------- the instrument trolley, still laid out
  const ix = -.05, iz = 12.35
  w.box(M.steel, ix, .82, iz, .9, .03, .5, { collide: false })
  w.box(M.steel, ix, .3, iz, .9, .03, .5, { collide: false })
  for (const [dx, dz] of [[-.42, -.22], [.42, -.22], [-.42, .22], [.42, .22]]) w.box(M.steel, ix + dx, 0, iz + dz, .025, .82, .025, { collide: false })
  w.box(M.drape, ix, .85, iz, .86, .01, .46, { collide: false })
  w.box(M.steel, ix - .15, .86, iz, .36, .02, .26, { collide: false })   // the tray
  for (let i = 0; i < 7; i++) w.box(M.steel, ix - .3 + i * .04, .88, iz - .06 + (i % 2) * .03, .012, .006, .16, { collide: false })
  w.box(M.steel, ix + .22, .86, iz + .05, .14, .05, .1, { collide: false })   // kidney dish
  w.box(M.off, ix + .3, .86, iz - .14, .1, .08, .08, { collide: false })
  w.solid(ix - .47, 0, iz - .27, ix + .47, .9, iz + .27)
  // ---------------------------------------------------------------- the drip, a stool, the bins
  const drip = (x, z) => {
    w.box(M.steel, x, 0, z, .45, .03, .45, { collide: false }); w.box(M.steel, x, .03, z, .025, 1.85, .025, { collide: false })
    w.box(M.steel, x, 1.85, z, .3, .015, .015, { collide: false })
    const bag = new T.Mesh(new T.BoxGeometry(.11, .19, .03), std(0xe8f2f0, .15, 0, { transparent: true, opacity: .7 })); bag.position.set(x + .12, 1.72, z); w.add(bag)
    const line = new T.Mesh(new T.CylinderGeometry(.003, .003, .9, 4), M.glass); line.position.set(x + .12, 1.17, z); w.add(line)
  }
  drip(tx - .55, tz + .7)
  w.box(M.steel, -2.2, 0, 9.3, .04, .5, .04, { collide: false }); w.box(M.dark, -2.2, .5, 9.3, .4, .06, .4, { collide: false })   // stool
  w.box(M.yellow, X1 - .3, .55, 7.1, .22, .28, .16, { collide: false })   // sharps bin on the wall
  w.box(M.red, X1 - .3, .9, 7.1, .2, .04, .14, { collide: false })
  const bin = new T.Mesh(new T.CylinderGeometry(.18, .16, .5, 16), M.yellow); bin.position.set(X1 - .35, .25, 8.1); w.add(bin)
  // ---------------------------------------------------------------- scrub sinks by the door, glass cabinets along the west wall
  w.box(M.steel, X0 + .35, .8, 7.6, .55, .25, 1.9, { collide: false }); w.solid(X0, 0, 6.6, X0 + .62, 1.05, 8.6)
  w.box(M.steel, X0 + .35, 0, 7.6, .4, .8, .2, { collide: false })
  for (const z of [7.1, 8.1]) { w.box(M.steel, X0 + .14, 1.25, z, .06, .06, .3, { collide: false }); w.box(M.steel, X0 + .28, 1.28, z, .22, .025, .025, { collide: false }) }
  w.box(M.white, X0 + .15, 1.45, 7.6, .08, .3, .5, { collide: false })   // soap and towel dispensers
  for (const z of [12.1, 13.3, 14.5]) {
    w.box(M.white, X0 + .26, 0, z, .44, 2.05, 1.1); w.box(M.glass, X0 + .49, .9, z, .02, 1.05, 1.0, { collide: false })
    for (let k = 0; k < 3; k++) w.box(M.off, X0 + .26, 1 + k * .34, z, .38, .015, 1.0, { collide: false })
    for (let k = 0; k < 6; k++) w.box([M.off, M.blue, M.cream][k % 3], X0 + .3, 1.02 + (k % 3) * .34, z - .35 + (k / 3 | 0) * .45, .2, .12 + (k % 2) * .06, .14, { collide: false })
  }
  // ---------------------------------------------------------------- the recovery bay: a bed behind a curtain
  const bx = 1.6, bz = 14.2
  w.box(M.steel, bx, .3, bz, .9, .05, 2.0, { collide: false }); w.box(M.white, bx, .35, bz, .86, .14, 1.96, { collide: false })
  w.box(M.sheet, bx, .49, bz - .2, .9, .03, 1.5, { collide: false }); w.box(M.white, bx, .49, bz + .78, .5, .08, .3, { collide: false })
  w.box(M.steel, bx, 0, bz, .8, .3, .06, { collide: false }); w.solid(bx - .46, 0, bz - 1, bx + .46, .6, bz + 1)
  w.box(M.steel, .55, H - .06, (12.4 + Z1) / 2, .03, .03, Z1 - 12.4, { collide: false })   // curtain rail
  const cg = new T.PlaneGeometry(2.2, 2.1, 24, 1), pp = cg.attributes.position
  for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.sin(pp.getX(i) * 9) * .05)
  cg.computeVertexNormals()
  const cur = new T.Mesh(cg, M.curtain); cur.rotation.y = Math.PI / 2; cur.position.set(.55, H - .07 - 1.05, 14.2); w.add(cur)
  // ---------------------------------------------------------------- signs, a clock
  graffiti(w, (g2, W, Hh) => {
    g2.fillStyle = '#f3f5f3'; g2.fillRect(0, 60, W, 136); g2.fillStyle = '#1d4f7a'; g2.fillRect(0, 60, W, 46)
    g2.fillStyle = '#fff'; g2.font = 'bold 34px Arial'; g2.fillText('THEATRE 2', 34, 96)
    g2.fillStyle = '#1d4f7a'; g2.font = 'bold 22px Arial'; g2.fillText('STERILE AREA', 46, 140); g2.font = '16px Arial'; g2.fillText('Theatre staff only', 58, 172)
  }, -1.4, 2.35, Z1 - .11, Math.PI, 1.3, 1.3)
  graffiti(w, (g2, W, Hh) => {
    g2.fillStyle = '#f4f4f0'; g2.beginPath(); g2.arc(128, 128, 120, 0, 7); g2.fill(); g2.strokeStyle = '#222'; g2.lineWidth = 10; g2.stroke()
    g2.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g2.fillRect(128 + Math.sin(a) * 100 - 4, 128 - Math.cos(a) * 100 - 8, 8, 16) }
    g2.lineCap = 'round'; g2.lineWidth = 10; g2.beginPath(); g2.moveTo(128, 128); g2.lineTo(128 + Math.sin(.5) * 60, 128 - Math.cos(.5) * 60); g2.stroke()
    g2.lineWidth = 6; g2.beginPath(); g2.moveTo(128, 128); g2.lineTo(128 + Math.sin(4.2) * 92, 128 - Math.cos(4.2) * 92); g2.stroke()
  }, 1.6, 2.45, Z0 + .2, 0, .42, .42)
  // the staff door in the back wall (Varga's way out), and the lit sign over the way into the corridor
  w.box(M.off, -3.9, 0, Z1 - .12, 1.0, 2.15, .06, { collide: false }); w.box(M.steel, -3.55, 1.0, Z1 - .17, .12, .03, .04, { collide: false })
  w.box(M.blue, -3.9, 1.4, Z1 - .155, .3, .3, .01, { collide: false })
  graffiti(w, (g2, W, Hh) => { g2.fillStyle = '#123c5e'; g2.fillRect(0, 88, W, 80); g2.fillStyle = '#e8f4ff'; g2.font = 'bold 44px Arial'; g2.fillText('THEATRE 2', 22, 144) }, 0, 2.62, Z0 - .2, Math.PI, 1.1, 1.1)
  w.lamp(V(0, 2.5, Z0 - .6), 0x9cc8ff, 1.2, 3)
  return M
}
