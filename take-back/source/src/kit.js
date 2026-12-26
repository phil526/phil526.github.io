// The building kit shared by every map: a World that collects solid boxes (merged into one draw per
// material), the colliders the player and bullets use, lamps, and the props of an abandoned compound.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { surface, prop, emissive, NOISE, matTime } from './mats.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
export const rnd = (() => { let s = 1; const f = () => (s = (s * 16807) % 2147483647) / 2147483647; f.seed = v => (s = v); return f })()
export const rr = (a, b) => a + (b - a) * rnd()

export class World {
  constructor(scene) {
    this.scene = scene
    this.root = new T.Group(); scene.add(this.root)
    this.boxes = []      // {min,max} solid for movement and bullets
    this.ramps = []      // stairs: {x0,x1,z0,z1,y0,y1,axis}
    this.batches = new Map()
    this.lamps = []      // anchors for the light pool {p, color, power, dist, flicker}
    this.glows = []
    this.cones = []
    this.windows = []    // glass that can be shot out
    this.update = []     // per-frame callbacks
    this.surfaces = {}
  }
  // A solid box: x,z centre, y bottom.
  box(mat, x, y, z, w, h, d, o = {}) {
    const g = new T.BoxGeometry(w, h, d)
    const m = new T.Matrix4()
    if (o.rot) m.makeRotationY(o.rot)
    m.setPosition(x, y + h / 2, z)
    g.applyMatrix4(m)
    this.batch(mat, g)
    if (o.collide !== false) {
      if (o.rot && Math.abs(Math.sin(o.rot * 2)) > .01) {
        const c = Math.abs(Math.cos(o.rot)), s = Math.abs(Math.sin(o.rot)), hw = (w * c + d * s) / 2, hd = (w * s + d * c) / 2
        this.solid(x - hw, y, z - hd, x + hw, y + h, z + hd, o.thin)
      } else if (o.rot) {
        const q = Math.abs(Math.cos(o.rot)) > .5 ? [w, d] : [d, w]
        this.solid(x - q[0] / 2, y, z - q[1] / 2, x + q[0] / 2, y + h, z + q[1] / 2, o.thin)
      } else this.solid(x - w / 2, y, z - d / 2, x + w / 2, y + h, z + d / 2, o.thin)
    }
    return g
  }
  solid(x0, y0, z0, x1, y1, z1, thin) { const b = { min: V(x0, y0, z0), max: V(x1, y1, z1), thin }; this.boxes.push(b); return b }
  batch(mat, g) { if (!this.batches.has(mat)) this.batches.set(mat, []); this.batches.get(mat).push(g) }
  geo(mat, g, collide) { this.batch(mat, g); if (collide) { g.computeBoundingBox(); const b = g.boundingBox; this.solid(b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z) } }
  add(o) { this.root.add(o); return o }
  // A wall running along x (dir 'x') or z, from a to b, at c, with openings {at, w, y0, y1}.
  wall(mat, dir, a, b, c, y, h, t, holes = [], o = {}) {
    holes = holes.slice().sort((p, q) => p.at - q.at)
    const seg = (s, e, y0, y1) => {
      if (e - s < .01 || y1 - y0 < .01) return
      const m = (s + e) / 2, L = e - s
      if (dir === 'x') this.box(mat, m, y0, c, L, y1 - y0, t, o)
      else this.box(mat, c, y0, m, t, y1 - y0, L, o)
    }
    let cur = a
    for (const hl of holes) {
      const s = hl.at - hl.w / 2, e = hl.at + hl.w / 2
      seg(cur, s, y, y + h)
      seg(s, e, y, y + (hl.y0 ?? 0))
      seg(s, e, y + (hl.y1 ?? 2.1), y + h)
      cur = e
    }
    seg(cur, b, y, y + h)
  }
  ramp(x0, z0, x1, z1, y0, y1, axis) { this.ramps.push({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1), y0, y1, axis, fx: x1 < x0, fz: z1 < z0 }) }
  lamp(p, color, power, dist, o = {}) { const l = { p: p.clone(), color: new T.Color(color), power, dist, flicker: o.flicker || 0, spot: o.spot, shadow: o.shadow, target: o.target, phase: Math.random() * 99, on: 1 }; this.lamps.push(l); return l }
  finish() {
    for (const [mat, list] of this.batches) {
      const g = mergeGeometries(list.map(x => x.index ? x.toNonIndexed() : x), false)
      const m = new T.Mesh(g, mat)
      m.castShadow = m.receiveShadow = true
      this.root.add(m)
    }
    this.batches.clear()
  }
  // Ground height under (x,z) for something whose feet are at y.
  ground(x, z, y, step = .5) {
    let best = -1e9
    for (const b of this.boxes) {
      if (x < b.min.x || x > b.max.x || z < b.min.z || z > b.max.z) continue
      const top = b.max.y
      if (top <= y + step && top > best) best = top
    }
    for (const r of this.ramps) {
      if (x < r.x0 || x > r.x1 || z < r.z0 || z > r.z1) continue
      let k = r.axis === 'x' ? (x - r.x0) / (r.x1 - r.x0) : (z - r.z0) / (r.z1 - r.z0)
      if ((r.axis === 'x' && r.fx) || (r.axis === 'z' && r.fz)) k = 1 - k
      const hgt = r.y0 + (r.y1 - r.y0) * k
      if (hgt <= y + step + .25 && hgt > best) best = hgt
    }
    return best > -1e8 ? best : 0
  }
  // Push a circle (radius r) at feet y, height h out of the solid boxes.
  collide(p, r, h, step = .5) {
    for (let it = 0; it < 2; it++) for (const b of this.boxes) {
      if (b.max.y <= p.y + step || b.min.y >= p.y + h) continue
      const cx = Math.max(b.min.x, Math.min(p.x, b.max.x)), cz = Math.max(b.min.z, Math.min(p.z, b.max.z))
      const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz
      if (d2 >= r * r) continue
      if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += dx * k; p.z += dz * k }
      else {
        const l = p.x - b.min.x, rt = b.max.x - p.x, n = p.z - b.min.z, f = b.max.z - p.z, m = Math.min(l, rt, n, f)
        if (m === l) p.x = b.min.x - r; else if (m === rt) p.x = b.max.x + r; else if (m === n) p.z = b.min.z - r; else p.z = b.max.z + r
      }
    }
  }
  // Nearest hit along a ray through the solid boxes. Returns {t, n, box} or null.
  ray(o, d, max = 200) {
    let best = max, hit = null
    for (const b of this.boxes) {
      let t0 = 0, t1 = best, nAx = -1, nS = 0
      for (let a = 0; a < 3; a++) {
        const k = a === 0 ? 'x' : a === 1 ? 'y' : 'z', inv = 1 / (d[k] || 1e-9)
        let ta = (b.min[k] - o[k]) * inv, tb = (b.max[k] - o[k]) * inv, s = -1
        if (ta > tb) { const q = ta; ta = tb; tb = q; s = 1 }
        if (ta > t0) { t0 = ta; nAx = a; nS = s }
        if (tb < t1) t1 = tb
        if (t0 > t1) break
      }
      if (t0 <= t1 && t0 < best && t0 > 0) { best = t0; hit = { t: t0, ax: nAx, s: nS, box: b } }
    }
    if (hit) hit.n = V(hit.ax === 0 ? hit.s : 0, hit.ax === 1 ? hit.s : 0, hit.ax === 2 ? hit.s : 0)
    return hit
  }
  clear(a, b) { const d = b.clone().sub(a), L = d.length(); d.divideScalar(L); const h = this.ray(a, d, L); return !h }
}

// ------------------------------------------------------------------------------------------ textures drawn here
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  draw(c.getContext('2d'), w, h)
  const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8
  return t
}
let _grass, _twig, _fence, _paper, _glow, _decal
export function grassTex() {
  return _grass ||= canvasTex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h)
    for (let i = 0; i < 90; i++) {
      const x = 10 + Math.random() * (w - 20), hh = h * (.35 + Math.random() * .62), lean = (Math.random() - .5) * 60
      const c = Math.random(); g.strokeStyle = `rgb(${120 + c * 70 | 0},${105 + c * 55 | 0},${60 + c * 25 | 0})`
      g.lineWidth = 1 + Math.random() * 2.2
      g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + lean * .3, h - hh * .6, x + lean, h - hh); g.stroke()
    }
  })
}
export function twigTex() {
  return _twig ||= canvasTex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = 'rgb(40,36,32)'; g.lineCap = 'round'
    const br = (x, y, a, l, wd, d) => {
      if (d > 6 || l < 3) return
      const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l
      g.lineWidth = wd; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke()
      br(x2, y2, a + (Math.random() - .5) * .9 - .25, l * .72, wd * .7, d + 1); br(x2, y2, a + (Math.random() - .5) * .9 + .25, l * .7, wd * .7, d + 1)
    }
    for (let i = 0; i < 5; i++) br(w / 2 + (Math.random() - .5) * 40, h, -Math.PI / 2 + (Math.random() - .5) * 1.2, 48, 3.5, 0)
  })
}
export function fenceTex() {
  return _fence ||= canvasTex(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(150,150,145,1)'; g.lineWidth = 2.2
    for (let i = -w; i < w * 2; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); g.beginPath(); g.moveTo(i + h, 0); g.lineTo(i, h); g.stroke() }
  })
}
export function glowTex() {
  return _glow ||= canvasTex(64, 64, (g) => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.2, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64)
  }, false)
}
export function paperTex() {
  return _paper ||= canvasTex(128, 128, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = (i % 2) * 64, y = (i >> 1) * 64; g.fillStyle = ['#cfc8b4', '#b8b09a', '#d9d4c4', '#a59d86'][i]; g.fillRect(x + 4, y + 6, 54, 50)
      g.fillStyle = 'rgba(60,55,45,.5)'; for (let l = 0; l < 7; l++) g.fillRect(x + 9, y + 12 + l * 6, 40 - Math.random() * 14, 1.5)
    }
  })
}
// Bullet holes and blood, one atlas.
export function decalTex() {
  return _decal ||= canvasTex(256, 128, (g) => {
    g.clearRect(0, 0, 256, 128)
    for (let i = 0; i < 2; i++) {
      const cx = 32 + i * 64, cy = 32, gr = g.createRadialGradient(cx, cy, 1, cx, cy, 22)
      gr.addColorStop(0, 'rgba(10,8,6,1)'); gr.addColorStop(.25, 'rgba(30,25,20,.95)'); gr.addColorStop(.45, 'rgba(90,80,70,.55)'); gr.addColorStop(1, 'rgba(120,110,100,0)')
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fill()
      for (let k = 0; k < 7; k++) { const a = Math.random() * 7; g.strokeStyle = 'rgba(40,35,30,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18); g.stroke() }
    }
    for (let i = 0; i < 2; i++) {
      const cx = 160 + i * 64, cy = 64
      for (let k = 0; k < 26; k++) { const a = Math.random() * 7, r = Math.random() * 26 * (i ? 1.3 : 1); g.fillStyle = `rgba(${70 + Math.random() * 30 | 0},6,6,${.5 + Math.random() * .5})`; g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * (i ? .5 : 1), 2 + Math.random() * 9 * (1 - r / 40), 0, 7); g.fill() }
    }
  })
}

// ------------------------------------------------------------------------------------------ shared materials
export function kitMats() {
  return {
    wood: prop(0x8a7458, { base: 'floor.oak', rough: .85, scale: .7 }),
    darkwood: prop(0x3d3128, { base: 'timber.grey-oak', rough: .75, scale: 1.2 }),
    plank: prop(0xa08a6a, { base: 'floor.oak', rough: .85, scale: 1.6 }),
    metal: prop(0x4a4c4c, { base: 'wall.concrete', rough: .5, metal: .7, stain: .9 }),
    rust: prop(0x6a4a36, { base: 'wall.concrete', rough: .8, metal: .4, stain: 1 }),
    paintMetal: prop(0x5d6e66, { base: 'wall.concrete', rough: .6, metal: .3, stain: .8 }),
    white: prop(0xcfccc2, { base: 'wall.concrete', rough: .55, metal: .2, stain: .6 }),
    rubble: prop(0x6e6a62, { base: 'wall.concrete', rough: .95, scale: .3, stain: .8 }),
    concrete: prop(0xb7b3aa, { base: 'wall.concrete', rough: .9, scale: 1.6, stain: .6 }),
    black: new T.MeshStandardMaterial({ color: 0x111111, roughness: .6 }),
    rubber: new T.MeshStandardMaterial({ color: 0x151515, roughness: .9 }),
    cloth: new T.MeshStandardMaterial({ color: 0x8a8370, roughness: 1 }),
    glass: new T.MeshPhysicalMaterial({ color: 0x8a9a98, roughness: .08, metalness: 0, transmission: 0, transparent: true, opacity: .32, depthWrite: false }),
    bulb: emissive(0xffd9a0, 18),
    redLamp: emissive(0xff2010, 14),
    whiteLamp: emissive(0xe8f0ff, 22),
  }
}

// ------------------------------------------------------------------------------------------ props
export function crate(w, m, x, y, z, s = 1, rot = 0) {
  w.box(m.wood, x, y, z, .9 * s, .8 * s, .9 * s, { rot })
  // corner battens and a lid rim
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const c = Math.cos(rot), sn = Math.sin(rot), ox = dx * .44 * s, oz = dz * .44 * s; w.box(m.darkwood, x + ox * c + oz * sn, y, z - ox * sn + oz * c, .07 * s, .8 * s, .07 * s, { rot, collide: false }) }
  w.box(m.darkwood, x, y + .78 * s, z, .94 * s, .05 * s, .94 * s, { rot, collide: false })
  w.box(m.darkwood, x, y + .02, z, .94 * s, .06 * s, .94 * s, { rot, collide: false })
}
export function pallet(w, m, x, y, z, rot = 0, stack = 1) {
  for (let k = 0; k < stack; k++) {
    const yy = y + k * .15
    for (const dz of [-.5, 0, .5]) w.box(m.plank, x + Math.sin(rot) * dz, yy, z + Math.cos(rot) * dz, 1.2, .1, .14, { rot, collide: false })
    for (let i = -2; i <= 2; i++) w.box(m.plank, x + Math.cos(rot) * i * .27, yy + .1, z - Math.sin(rot) * i * .27, .1, .03, 1.2, { rot, collide: false })
  }
  w.solid(x - .6, y, z - .6, x + .6, y + stack * .15, z + .6)
}
export function barrier(w, m, x, z, rot = 0, len = 2) {
  // a concrete jersey barrier
  const s = new T.Shape(); s.moveTo(-.3, 0); s.lineTo(.3, 0); s.lineTo(.3, .08); s.lineTo(.14, .32); s.lineTo(.1, .8); s.lineTo(-.1, .8); s.lineTo(-.14, .32); s.lineTo(-.3, .08); s.closePath()
  const g = new T.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }); g.translate(0, 0, -len / 2)
  g.rotateY(rot); g.translate(x, 0, z)
  w.geo(m.concrete, g, true)
}
export function drum(w, m, x, y, z, mat) {
  const g = new T.CylinderGeometry(.29, .29, .88, 16, 1); g.translate(x, y + .44, z); w.batch(mat || m.rust, g)
  for (const yy of [.3, .6]) { const r = new T.TorusGeometry(.295, .015, 4, 18); r.rotateX(Math.PI / 2); r.translate(x, y + yy, z); w.batch(mat || m.rust, r) }
  w.solid(x - .29, y, z - .29, x + .29, y + .88, z + .29)
}
export function sandbags(w, m, x, z, rot = 0, n = 4, rows = 2) {
  const bag = new T.CapsuleGeometry(.16, .4, 3, 8); bag.rotateZ(Math.PI / 2); bag.scale(1, .55, 1.25)
  for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
    const g = bag.clone(), off = (i - (n - 1) / 2) * .62 + (r % 2) * .3
    g.rotateY(rot + (Math.random() - .5) * .2); g.translate(x + Math.cos(rot) * off, .1 + r * .19, z - Math.sin(rot) * off); w.batch(m.cloth, g)
  }
  const L = n * .62, c = Math.abs(Math.cos(rot)), s = Math.abs(Math.sin(rot))
  w.solid(x - (L * c + .4 * s) / 2, 0, z - (L * s + .4 * c) / 2, x + (L * c + .4 * s) / 2, rows * .2 + .05, z + (L * s + .4 * c) / 2)
}
export function radiator(w, m, x, y, z, axis, n = 10) {
  for (let i = 0; i < n; i++) {
    const o = (i - n / 2) * .07
    if (axis === 'x') w.box(m.paintMetal, x + o, y, z, .05, .6, .1, { collide: false }); else w.box(m.paintMetal, x, y, z + o, .1, .6, .05, { collide: false })
  }
  if (axis === 'x') w.solid(x - n * .035, y, z - .06, x + n * .035, y + .6, z + .06); else w.solid(x - .06, y, z - n * .035, x + .06, y + .6, z + n * .035)
}
export function pendant(w, m, x, y, z, color = 0xffc98a, power = 6, o = {}) {
  // cord, enamel shade and a bare bulb; the light comes from the pool
  const top = o.ceiling ?? y + .8
  const cord = new T.CylinderGeometry(.006, .006, top - y, 4); cord.translate(x, (top + y) / 2, z); w.batch(m.black, cord)
  const sh = new T.ConeGeometry(.22, .14, 18, 1, true); sh.translate(x, y + .02, z); w.batch(o.shade || m.white, sh)
  const b = new T.Mesh(new T.SphereGeometry(.045, 12, 8), o.dead ? m.black : m.bulb); b.position.set(x, y - .05, z); w.add(b)
  if (!o.dead) {
    const l = w.lamp(V(x, y - .12, z), color, power, o.dist || 9, { flicker: o.flicker })
    l.mesh = b
    if (o.cone !== false) cone(w, V(x, y - .05, z), o.coneLen || 2.4, o.coneR || 1.4, color, o.coneI ?? .06)
    return l
  }
}
export function cone(w, p, len, r, color, intensity = .08, dir) {
  const g = new T.CylinderGeometry(.04, r, len, 24, 1, true); g.translate(0, -len / 2, 0)
  const mat = new T.ShaderMaterial({
    uniforms: { c: { value: new T.Color(color) }, k: { value: intensity }, L: { value: len } },
    vertexShader: 'varying vec3 vN;varying vec3 vV;varying float vY;void main(){vY=-position.y;vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform vec3 c;uniform float k,L;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=abs(dot(normalize(vN),normalize(vV)));float a=pow(f,2.2)*pow(1.-vY/L,1.6)*k;gl_FragColor=vec4(c*a,1.);}',
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
  })
  const ms = new T.Mesh(g, mat); ms.position.copy(p)
  if (dir) ms.quaternion.setFromUnitVectors(V(0, -1, 0), dir.clone().normalize())
  ms.renderOrder = 5; w.add(ms); w.cones.push(ms); return ms
}
export function glow(w, p, color, size) {
  const s = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color, blending: T.AdditiveBlending, depthWrite: false, transparent: true }))
  s.position.copy(p); s.scale.setScalar(size); s.renderOrder = 6; w.add(s); w.glows.push(s); return s
}
export function bed(w, m, x, z, rot = 0) {
  const grp = [], Y = w.lift || 0   // w.lift raises props onto an upper floor
  const leg = (dx, dz, h) => { const g = new T.CylinderGeometry(.02, .02, h, 6); g.translate(dx, h / 2, dz); grp.push([m.paintMetal, g]) }
  for (const [dx, dz] of [[-.45, -1], [.45, -1], [-.45, 1], [.45, 1]]) leg(dx, dz, dz < 0 ? .95 : .7)
  const bar = (x0, y0, z0, x1, y1, z1) => { const a = V(x0, y0, z0), b = V(x1, y1, z1), g = new T.CylinderGeometry(.015, .015, a.distanceTo(b), 5); g.translate(0, a.distanceTo(b) / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())); g.translate(a.x, a.y, a.z); grp.push([m.paintMetal, g]) }
  bar(-.45, .9, -1, .45, .9, -1); bar(-.45, .6, -1, .45, .6, -1); bar(-.45, .65, 1, .45, .65, 1); bar(-.45, .45, -1, -.45, .45, 1); bar(.45, .45, -1, .45, .45, 1)
  for (let i = -3; i <= 3; i++) bar(i * .12, .6, -1, i * .12, .9, -1)
  const mat = new T.BoxGeometry(.86, .12, 1.9); mat.translate(0, .52, 0); grp.push([m.cloth, mat])
  for (const [mm, g] of grp) { g.rotateY(rot); g.translate(x, Y, z); w.batch(mm, g) }
  const c = Math.abs(Math.cos(rot)) > .5
  w.solid(x - (c ? .48 : 1), Y, z - (c ? 1 : .48), x + (c ? .48 : 1), Y + .58, z + (c ? 1 : .48))
}
export function locker(w, m, x, z, rot = 0, n = 3, open = -1) {
  const Y = w.lift || 0
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * .42, px = x + Math.cos(rot) * o, pz = z - Math.sin(rot) * o
    w.box(m.paintMetal, px, Y, pz, .4, 1.85, .48, { rot })
    // door seam and vents as darker strips
    const fx = px - Math.sin(rot) * .245, fz = pz - Math.cos(rot) * .245
    for (let v = 0; v < 4; v++) w.box(m.black, fx, Y + 1.45 + v * .06, fz, .22, .015, .01, { rot, collide: false })
    if (i === open) w.box(m.paintMetal, fx - Math.cos(rot) * .2 - Math.sin(rot) * .2, Y + .05, fz + Math.sin(rot) * .2 - Math.cos(rot) * .2, .02, 1.75, .38, { rot: rot + .3, collide: false })
  }
}
export function sink(w, m, x, y, z, rot = 0) {
  w.box(m.white, x, y, z, .55, .18, .42, { rot, collide: false })
  w.box(m.metal, x - Math.sin(rot) * .15, y + .18, z - Math.cos(rot) * .15, .04, .14, .04, { rot, collide: false })
  w.box(m.rust, x, y - .45, z, .04, .45, .04, { rot, collide: false })
}
export function table(w, m, x, z, rot = 0, mat) {
  const Y = w.lift || 0
  w.box(mat || m.plank, x, Y + .72, z, 1.2, .05, .7, { rot, collide: false })
  for (const [dx, dz] of [[-.55, -.3], [.55, -.3], [-.55, .3], [.55, .3]]) w.box(m.metal, x + Math.cos(rot) * dx + Math.sin(rot) * dz, Y, z - Math.sin(rot) * dx + Math.cos(rot) * dz, .04, .72, .04, { collide: false })
  const c = Math.abs(Math.cos(rot)) > .5
  w.solid(x - (c ? .6 : .35), Y, z - (c ? .35 : .6), x + (c ? .6 : .35), Y + .77, z + (c ? .35 : .6))
}
export function chair(w, m, x, z, rot = 0, tipped = false) {
  const Y = w.lift || 0
  if (tipped) { w.box(m.plank, x, Y + .02, z, .42, .4, .04, { rot, collide: false }); w.box(m.plank, x, Y, z + .2, .42, .04, .42, { rot, collide: false }); return }
  w.box(m.plank, x, Y + .44, z, .42, .04, .42, { rot, collide: false })
  w.box(m.plank, x - Math.sin(rot) * .2, Y + .48, z - Math.cos(rot) * .2, .42, .42, .03, { rot, collide: false })
  for (const [dx, dz] of [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]]) w.box(m.metal, x + dx, Y, z + dz, .025, .44, .025, { collide: false })
}
// Window: frame, sash bars, maybe glass (breakable) and bars. dir = wall axis, c = wall line, at = position.
export function window_(w, m, dir, at, c, y0, wd, ht, o = {}) {
  const fr = o.frame || m.darkwood, t = o.depth || .12
  const put = (a, yy, ww, hh, dd) => dir === 'x' ? w.box(fr, at + a, yy, c, ww, hh, dd, { collide: false }) : w.box(fr, c, yy, at + a, dd, hh, ww, { collide: false })
  put(0, y0 - .06, wd + .12, .06, t + .08); put(0, y0 + ht, wd + .12, .06, t)
  put(-wd / 2, y0, .06, ht, t); put(wd / 2, y0, .06, ht, t); put(0, y0, .05, ht, t * .6); put(0, y0 + ht * .62, wd, .04, t * .6)
  if (o.glass) {
    const g = new T.Mesh(new T.PlaneGeometry(wd / 2 - .06, ht - .06), m.glass)
    for (const side of [-1, 1]) {
      const gg = g.clone(); if (dir === 'x') gg.position.set(at + side * wd / 4, y0 + ht / 2, c); else { gg.position.set(c, y0 + ht / 2, at + side * wd / 4); gg.rotation.y = Math.PI / 2 }
      w.add(gg); w.windows.push(gg)
    }
  }
  if (o.bars) for (let i = 1; i < 6; i++) { const a = -wd / 2 + i * wd / 6; if (dir === 'x') w.box(m.metal, at + a, y0, c + (o.out || .1), .02, ht, .02, { collide: false }); else w.box(m.metal, c + (o.out || .1), y0, at + a, .02, ht, .02, { collide: false }) }
  if (o.light) {
    // a lit room behind: a warm card set back in the wall
    const card = new T.Mesh(new T.PlaneGeometry(wd, ht), emissive(o.light, o.lightI || 1.2))
    if (dir === 'x') card.position.set(at, y0 + ht / 2, c + (o.back || -.6)); else { card.position.set(c + (o.back || -.6), y0 + ht / 2, at); card.rotation.y = Math.PI / 2 }
    if ((o.back || -.6) > 0) card.rotation.y += Math.PI
    w.add(card)
  }
}
export function door(w, m, dir, at, c, y0, open = 1.2, o = {}) {
  const wd = o.w || .9, ht = o.h || 2.05
  const put = (a, yy, ww, hh, dd) => dir === 'x' ? w.box(m.darkwood, at + a, yy, c, ww, hh, dd, { collide: false }) : w.box(m.darkwood, c, yy, at + a, dd, hh, ww, { collide: false })
  put(-wd / 2 - .04, y0, .08, ht, .16); put(wd / 2 + .04, y0, .08, ht, .16); put(0, y0 + ht, wd + .16, .08, .16)
  if (o.leaf !== false) {
    const g = new T.BoxGeometry(wd - .02, ht - .02, .045); g.translate(wd / 2, ht / 2, 0)
    const ms = new T.Mesh(g, o.mat || m.white); ms.castShadow = ms.receiveShadow = true
    if (dir === 'x') { ms.position.set(at - wd / 2, y0, c); ms.rotation.y = -open } else { ms.position.set(c, y0, at - wd / 2); ms.rotation.y = -open - Math.PI / 2 }
    w.add(ms)
  }
}
// Bare birch / poplar trees: trunk and limbs in geometry, the fine twigs on cards.
export function treeGeo(seed, h = 9, kind = 'birch') {
  rnd.seed(seed)
  const parts = [], cards = []
  const limb = (p, dir, len, r, depth) => {
    const segs = 4; let cur = p.clone(), d = dir.clone()
    for (let i = 0; i < segs; i++) {
      const L = len / segs, nd = d.clone().add(V(rr(-.25, .25), rr(-.05, .15), rr(-.25, .25))).normalize()
      const end = cur.clone().addScaledVector(nd, L), r1 = r * (1 - (i + 1) / segs * .6)
      const g = new T.CylinderGeometry(r1, r * (1 - i / segs * .6), L * 1.04, depth < 1 ? 9 : 5, 1)
      g.translate(0, L / 2, 0); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), nd)); g.translate(cur.x, cur.y, cur.z)
      parts.push(g)
      if (depth < 2 && i > 0 && rnd() < (depth ? .7 : .85)) {
        const side = V(rr(-1, 1), rr(.2, .9), rr(-1, 1)).normalize()
        limb(end, side.lerp(nd, .3).normalize(), len * rr(.35, .55), r1 * .55, depth + 1)
      }
      if (depth >= 1 && rnd() < .8) cards.push({ p: end.clone(), s: len * rr(.5, .9), a: rnd() * 6.3 })
      cur = end; d = nd
    }
    cards.push({ p: cur.clone(), s: len * .7, a: rnd() * 6.3 })
  }
  limb(V(0, 0, 0), V(rr(-.08, .08), 1, rr(-.08, .08)).normalize(), h, h * .018, 0)
  return { g: mergeGeometries(parts.map(g => g.toNonIndexed())), cards }
}
export function trees(w, list, o = {}) {
  const bark = prop(o.bark || 0xb9b4a8, { base: 'wall.plaster-white', rough: .9, stain: .9, scale: .4 })
  const twigM = new T.MeshStandardMaterial({ map: twigTex(), alphaTest: .4, side: T.DoubleSide, color: 0x8a8070, roughness: 1 })
  const variants = [0, 1, 2].map(i => treeGeo(11 + i * 7, o.h || 9))
  const cardGeos = []
  for (const t of list) {
    const v = variants[t.v ?? (Math.random() * 3 | 0)], s = t.s || 1, rot = Math.random() * 6.3
    const g = v.g.clone(); g.scale(s, s, s); g.rotateY(rot); g.translate(t.x, t.y || 0, t.z); w.batch(bark, g)
    for (const c of v.cards) {
      const q = new T.PlaneGeometry(c.s * s, c.s * s); q.translate(0, c.s * s * .4, 0); q.rotateY(c.a); q.rotateZ(rr(-.5, .5))
      const p = c.p.clone().multiplyScalar(s).applyAxisAngle(V(0, 1, 0), rot); q.translate(t.x + p.x, (t.y || 0) + p.y, t.z + p.z); cardGeos.push(q)
    }
    w.solid(t.x - .15 * s, 0, t.z - .15 * s, t.x + .15 * s, 4, t.z + .15 * s)
  }
  if (cardGeos.length) { const ms = new T.Mesh(mergeGeometries(cardGeos), twigM); ms.castShadow = true; w.add(ms) }
}
// Dry tall grass in clumps: instanced crossed cards that bend in the wind.
export function grass(w, area, count, o = {}) {
  const g = new T.BufferGeometry()
  const pl = new T.PlaneGeometry(1, 1); pl.translate(0, .5, 0)
  const p2 = pl.clone().rotateY(Math.PI / 2), p3 = pl.clone().rotateY(Math.PI / 4)
  const merged = mergeGeometries([pl, p2, p3])
  const mat = new T.MeshStandardMaterial({ map: grassTex(), alphaTest: .35, side: T.DoubleSide, color: o.color || 0x847a64, roughness: 1 })
  mat.onBeforeCompile = s => {
    s.uniforms.uT = matTime
    s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 ip=instanceMatrix[3];float sw=sin(uT*1.3+ip.x*.7+ip.z*.5)*.08+sin(uT*2.9+ip.x*1.9)*.03;
      transformed.x+=sw*position.y*position.y;transformed.z+=sw*.6*position.y*position.y;`)
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal=normalize(mix(normal,vec3(0.,1.,0.)*mat3(viewMatrix),.6));')
  }
  const ms = new T.InstancedMesh(merged, mat, count)
  const m4 = new T.Matrix4(), q = new T.Quaternion(), sc = V(1, 1, 1)
  let n = 0
  for (let i = 0; i < count * 3 && n < count; i++) {
    const x = rr(area[0], area[2]), z = rr(area[1], area[3])
    if (o.avoid && o.avoid(x, z)) continue
    const s = rr(.5, 1.2) * (o.size || 1)
    q.setFromAxisAngle(V(0, 1, 0), rnd() * 6.3); sc.set(s * rr(.8, 1.4), s * rr(.7, 1.3), s * rr(.8, 1.4))
    m4.compose(V(x, o.y || 0, z), q, sc); ms.setMatrixAt(n++, m4)
  }
  ms.count = n; ms.receiveShadow = true; ms.castShadow = false
  w.add(ms)
}
// Rubble, plaster chunks, papers and bottles scattered along floors.
let _flakeMat
export function debris(w, m, area, n, o = {}) {
  const chunk = new T.DodecahedronGeometry(.06, 0)
  const ms = new T.InstancedMesh(chunk, o.mat || m.rubble || m.concrete, n), m4 = new T.Matrix4(), q = new T.Quaternion()
  for (let i = 0; i < n; i++) {
    const s = rr(.25, 1.3) ** 1.6
    q.setFromEuler(new T.Euler(rnd() * 6, rnd() * 6, rnd() * 6))
    m4.compose(V(rr(area[0], area[2]), (o.y || 0) + .02 * s, rr(area[1], area[3])), q, V(s, s * .6, s)); ms.setMatrixAt(i, m4)
  }
  ms.receiveShadow = ms.castShadow = true; w.add(ms)
  // flakes of fallen paint and plaster, lying flat
  const nf = Math.round(n * (o.flakes ?? 1.4))
  if (nf) {
    const fg = new T.BoxGeometry(.1, .006, .07)
    const fm = _flakeMat ||= new T.MeshStandardMaterial({ color: 0x9a978a, roughness: .95, vertexColors: false })
    const fi = new T.InstancedMesh(fg, fm, nf), col = new T.Color()
    for (let i = 0; i < nf; i++) {
      const s = rr(.3, 1.6) ** 1.3
      q.setFromEuler(new T.Euler(rr(-.15, .15), rnd() * 6, rr(-.15, .15)))
      m4.compose(V(rr(area[0], area[2]), (o.y || 0) + .004, rr(area[1], area[3])), q, V(s * rr(.6, 1.4), 1, s)); fi.setMatrixAt(i, m4)
      fi.setColorAt(i, col.setHSL(rnd() < .35 ? .4 : .12, rr(.05, .2), rr(.32, .62)))
    }
    fi.receiveShadow = true; w.add(fi)
  }
  if (o.papers) {
    const pg = new T.PlaneGeometry(.28, .22); pg.rotateX(-Math.PI / 2)
    const pm = new T.MeshStandardMaterial({ map: paperTex(), color: 0x8f8a7e, roughness: .95 })
    const pi = new T.InstancedMesh(pg, pm, o.papers)
    for (let i = 0; i < o.papers; i++) { q.setFromEuler(new T.Euler(rr(-.08, .08), rnd() * 6, rr(-.08, .08))); m4.compose(V(rr(area[0], area[2]), (o.y || 0) + .005 + i * .0003, rr(area[1], area[3])), q, V(1, 1, 1)); pi.setMatrixAt(i, m4) }
    pi.receiveShadow = true; w.add(pi)
  }
}
export function fence(w, m, x0, z0, x1, z1, h = 2.2) {
  const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z1 - z0, x1 - x0)
  const tx = fenceTex().clone(); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(L / .5, h / .5); tx.needsUpdate = true
  const mesh = new T.Mesh(new T.PlaneGeometry(L, h), new T.MeshStandardMaterial({ map: tx, alphaTest: .4, side: T.DoubleSide, metalness: .6, roughness: .5 }))
  mesh.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2); mesh.rotation.y = -a; w.add(mesh)
  const n = Math.ceil(L / 2.5)
  for (let i = 0; i <= n; i++) { const k = i / n; w.box(m.metal, x0 + (x1 - x0) * k, 0, z0 + (z1 - z0) * k, .06, h + .1, .06) }
  // a thin collider along the line
  const steps = Math.ceil(L / .5)
  for (let i = 0; i < steps; i++) { const k = (i + .5) / steps, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k; w.solid(x - .26, 0, z - .26, x + .26, h, z + .26, true) }
}
// A tall street lamp with a sodium (or LED) head.
export function streetLamp(w, m, x, z, rot, color = 0xffa45a, power = 30, o = {}) {
  const h = o.h || 7
  w.box(m.metal, x, 0, z, .14, h, .14)
  const ax = Math.cos(rot), az = Math.sin(rot)
  w.box(m.metal, x + ax * .7, h - .1, z + az * .7, Math.abs(ax) > .5 ? 1.4 : .08, .08, Math.abs(az) > .5 ? 1.4 : .08, { collide: false })
  const hp = V(x + ax * 1.35, h - .2, z + az * 1.35)
  w.box(m.metal, hp.x, hp.y, hp.z, .4, .14, .25, { collide: false })
  const b = new T.Mesh(new T.BoxGeometry(.3, .03, .18), power > 0 ? emissive(color, 30) : m.glass); b.position.set(hp.x, hp.y - .01, hp.z); w.add(b)
  if (power > 0) glow(w, V(hp.x, hp.y - .05, hp.z), color, .9)
  else return null
  if (o.cone !== false) cone(w, V(hp.x, hp.y - .05, hp.z), h - .3, 2.6, color, .045)
  return w.lamp(V(hp.x, hp.y - .3, hp.z), color, power, o.dist || 22, { spot: true, shadow: o.shadow })
}
// Floodlight on a tripod, aimed at a target.
export function flood(w, m, x, z, target, color = 0xf2f6ff, power = 80, o = {}) {
  const h = o.h || 2.6
  for (let i = 0; i < 3; i++) { const a = i * 2.09, g = new T.CylinderGeometry(.015, .015, h * 1.03, 5); g.translate(0, h / 2, 0); g.rotateX(.18); g.rotateY(a); g.translate(x, 0, z); w.batch(m.metal, g) }
  const head = V(x, h + .15, z), dir = target.clone().sub(head).normalize()
  const box = new T.Mesh(new T.BoxGeometry(.5, .35, .14), m.black); box.position.copy(head); box.lookAt(target); w.add(box)
  const face = new T.Mesh(new T.PlaneGeometry(.44, .29), emissive(color, 22)); face.position.copy(head).addScaledVector(dir, .075); face.lookAt(head.clone().addScaledVector(dir, 2)); w.add(face)
  glow(w, head.clone().addScaledVector(dir, .1), color, 1.1)
  w.solid(x - .5, 0, z - .5, x + .5, h, z + .5)
  if (o.cone !== false) cone(w, head, o.coneLen || 9, 2.6, color, .012, dir)
  return w.lamp(head.clone().addScaledVector(dir, .2), color, power, o.dist || 30, { spot: true, target: target.clone(), shadow: o.shadow ?? true })
}
// An old army lorry: cab, bonnet, bed, wheels.
export function truck(w, m, x, z, rot = 0) {
  const body = prop(0x4f5a44, { base: 'wall.concrete', rough: .7, metal: .4, stain: 1 })
  const parts = []
  const b = (mat, px, py, pz, sx, sy, sz) => { const g = new T.BoxGeometry(sx, sy, sz); g.translate(px, py + sy / 2, pz); parts.push([mat, g]) }
  b(body, 0, .9, 2.1, 2.2, 1.4, 1.6); b(body, 0, .9, 3.3, 1.9, .9, 1.0); b(m.black, 0, 1.75, 2.92, 1.9, .5, .02)
  b(body, 0, .95, -1.2, 2.3, .15, 4.4); b(body, -1.12, 1.1, -1.2, .06, .7, 4.4); b(body, 1.12, 1.1, -1.2, .06, .7, 4.4); b(body, 0, 1.1, -3.38, 2.3, .7, .06)
  b(m.black, 0, .5, 0, .9, .45, 7)
  for (const [px, pz] of [[-.95, 2.6], [.95, 2.6], [-.95, -.4], [.95, -.4], [-.95, -1.9], [.95, -1.9]]) { const g = new T.CylinderGeometry(.5, .5, .32, 18); g.rotateZ(Math.PI / 2); g.translate(px, .5, pz); parts.push([m.rubber, g]) }
  for (const [mat, g] of parts) { g.rotateY(rot); g.translate(x, 0, z); w.batch(mat, g) }
  const c = Math.abs(Math.cos(rot)) > .5
  w.solid(x - (c ? 1.2 : 3.9), 0, z - (c ? 3.9 : 1.2), x + (c ? 1.2 : 3.9), 2.3, z + (c ? 3.9 : 1.2))
}
// Hand-lettered sign on a board.
export function sign(w, text, x, y, z, rot, o = {}) {
  const t = canvasTex(256, 128, (g, W, H) => {
    g.fillStyle = o.bg || '#d9d4c4'; g.fillRect(0, 0, W, H)
    g.fillStyle = 'rgba(60,50,40,.25)'; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * W, Math.random() * H, Math.random() * 30, 2)
    g.fillStyle = o.fg || '#1d1c1a'; g.font = `bold ${o.size || 86}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, W / 2, H / 2 + 4)
    g.strokeStyle = '#333'; g.lineWidth = 8; g.strokeRect(4, 4, W - 8, H - 8)
  })
  const ms = new T.Mesh(new T.PlaneGeometry(o.w || .9, o.h || .45), new T.MeshStandardMaterial({ map: t, roughness: .8 }))
  ms.position.set(x, y, z); ms.rotation.y = rot; w.add(ms); return ms
}
export function graffiti(w, draw, x, y, z, rot, wd, ht) {
  const t = canvasTex(256, 256, (g, W, H) => { g.clearRect(0, 0, W, H); draw(g, W, H) })
  const ms = new T.Mesh(new T.PlaneGeometry(wd, ht), new T.MeshStandardMaterial({ map: t, transparent: true, roughness: .9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }))
  ms.position.set(x, y, z); ms.rotation.y = rot; w.add(ms); return ms
}
export function bottle(w, x, y, z) {
  const g = new T.LatheGeometry([[0, 0], [.04, 0], [.042, .02], [.04, .2], [.02, .25], [.016, .3], [0, .3]].map(([a, b]) => new T.Vector2(a, b)), 14)
  const ms = new T.Mesh(g, new T.MeshPhysicalMaterial({ color: 0xcfe8f0, roughness: .1, transparent: true, opacity: .55 })); ms.position.set(x, y, z); w.add(ms)
}
export function extinguisher(w, x, y, z) {
  const g = new T.CapsuleGeometry(.085, .4, 4, 12); const ms = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0xaa1a12, roughness: .35, metalness: .3 })); ms.position.set(x, y + .3, z); ms.castShadow = true; w.add(ms)
}
export { V, NOISE }
