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
    this.doorList = []   // door leaves, made usable by breach.js once the map is built
    this.doorways = []   // floor-level holes in walls (autoDoors hangs doors in them)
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
  solid(x0, y0, z0, x1, y1, z1, thin) { const b = { min: V(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1)), max: V(Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1)), thin }; this.boxes.push(b); return b }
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
      if ((hl.y0 ?? 0) < .05) this.doorways.push({ dir, at: hl.at, c, y, w: hl.w, ht: hl.y1 ?? 2.1, t, open: hl.open })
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
      if (b.door && this.noDoors) continue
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
      if (b.door && this.noDoors) continue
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
  // every window is glazed and every pane can be broken (o.glass === 'none' leaves an empty frame)
  if (o.glass !== 'none') {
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
  if (o.frame !== false) { put(-wd / 2 - .04, y0, .08, ht, .16); put(wd / 2 + .04, y0, .08, ht, .16); put(0, y0 + ht, wd + .16, .08, .16) }
  const fl = o.flip ? 1 : 0, hinge = at + (fl ? wd / 2 : -wd / 2)
  if (o.leaf !== false) {
    const g = new T.BoxGeometry(wd - .02, ht - .02, .045); g.translate(wd / 2, ht / 2, 0)
    const edge = o.mat || m.white, kind = edge === m.paintMetal || edge === m.rust ? 'metal' : edge === m.darkwood || edge === m.wood || edge === m.plank ? 'wood' : 'painted'
    const face = doorFace(kind, edge === m.rust)
    const ms = new T.Mesh(g, [edge, edge, edge, edge, face, face]); ms.castShadow = ms.receiveShadow = true
    const base = (dir === 'x' ? 0 : -Math.PI / 2) + fl * Math.PI, sg = fl ? -1 : 1
    if (dir === 'x') ms.position.set(hinge, y0, c); else ms.position.set(c, y0, hinge)
    ms.rotation.y = base - open * sg
    w.add(ms)
    // handle and kick plate, so it reads as a door you can use
    const hw = new T.Mesh(new T.BoxGeometry(.12, .025, .03), m.metal); hw.position.set(wd - .1, 1.02, .035); ms.add(hw)
    const hw2 = hw.clone(); hw2.position.z = -.035; ms.add(hw2)
    const kp = new T.Mesh(new T.BoxGeometry(wd - .1, .22, .052), m.metal); kp.position.set(wd / 2, .14, 0); ms.add(kp)
    const strong = o.mat && (o.mat === m.paintMetal || o.mat === m.rust)
    w.doorList.push({ mesh: ms, dir, at, c, y0, wd, ht, open, weak: o.weak ?? !strong, base, sg, pair: o.pair })
  }
}
// door faces drawn once per kind: timber four-panel, painted panel door, or a steel fire door with a wired vision
// panel and push plate; shading is painted in so the panels read even in flat light
const doorFaces = {}
function doorFace(kind, rusty) {
  const key = kind + (rusty ? 'r' : '')
  if (doorFaces[key]) return doorFaces[key]
  const c = document.createElement('canvas'); c.width = 256; c.height = 512; const x = c.getContext('2d')
  const base = kind === 'metal' ? (rusty ? '#5a4232' : '#4e5c55') : kind === 'wood' ? '#4a3524' : '#a8a396'
  x.fillStyle = base; x.fillRect(0, 0, 256, 512)
  const R = Math.random
  if (kind === 'wood') for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(${R() < .5 ? '20,12,6' : '120,90,60'},${.05 + R() * .1})`; x.lineWidth = 1 + R() * 2; const xx = R() * 256; x.beginPath(); x.moveTo(xx, 0); x.bezierCurveTo(xx + R() * 8 - 4, 170, xx + R() * 8 - 4, 340, xx + R() * 6 - 3, 512); x.stroke() }
  for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(${R() < .5 ? '0,0,0' : '255,255,255'},${R() * .05})`; x.fillRect(R() * 256, R() * 512, 1 + R() * 3, 1 + R() * 3) }
  const bevel = (px, py, w, h, d = 6) => {
    x.fillStyle = 'rgba(0,0,0,.28)'; x.fillRect(px, py, w, d); x.fillRect(px, py, d, h)
    x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(px, py + h - d, w, d); x.fillRect(px + w - d, py, d, h)
    x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 2; x.strokeRect(px + d, py + d, w - 2 * d, h - 2 * d)
  }
  if (kind === 'metal') {
    // vision panel with wired glass, push plate, kick plate, rivets, scuffs
    x.fillStyle = '#1b2226'; x.fillRect(150, 90, 70, 150); x.strokeStyle = 'rgba(160,170,170,.35)'; x.lineWidth = 1
    for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(150, 90 + i * 13); x.lineTo(220, 90 + i * 13); x.stroke(); x.beginPath(); x.moveTo(150 + i * 6, 90); x.lineTo(150 + i * 6, 240); x.stroke() }
    x.fillStyle = 'rgba(200,220,220,.12)'; x.beginPath(); x.moveTo(150, 90); x.lineTo(185, 90); x.lineTo(150, 160); x.fill()
    bevel(144, 84, 82, 162, 6)
    x.fillStyle = '#8a8c86'; x.fillRect(196, 262, 34, 70); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(196, 328, 34, 4)
    x.fillStyle = '#6d6f6a'; x.fillRect(8, 440, 240, 64); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(8, 440, 240, 3)
    for (const [px, py] of [[16, 448], [240, 448], [16, 496], [240, 496], [128, 448], [128, 496]]) { x.fillStyle = '#9a9c96'; x.beginPath(); x.arc(px, py, 3, 0, 7); x.fill() }
    for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(${R() < .5 ? '190,190,180' : '30,25,20'},${.1 + R() * .2})`; x.lineWidth = 1; const sx = R() * 256, sy = 300 + R() * 200; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + R() * 30 - 15, sy + R() * 6 - 3); x.stroke() }
    if (rusty) for (let i = 0; i < 30; i++) { const gr = x.createRadialGradient(0, 0, 0, 0, 0, 30); gr.addColorStop(0, 'rgba(110,50,20,.35)'); gr.addColorStop(1, 'rgba(110,50,20,0)'); x.save(); x.translate(R() * 256, R() * 512); x.fillStyle = gr; x.fillRect(-30, -30, 60, 60); x.restore() }
    x.fillStyle = 'rgba(230,220,190,.75)'; x.font = 'bold 15px monospace'; x.fillText('FIRE DOOR', 40, 290); x.font = 'bold 11px monospace'; x.fillText('KEEP SHUT', 52, 306)
  } else {
    // four panels, the top pair taller
    bevel(28, 34, 88, 200); bevel(140, 34, 88, 200); bevel(28, 268, 88, 200); bevel(140, 268, 88, 200)
    x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, 500, 256, 12)
    if (kind === 'painted') for (let i = 0; i < 18; i++) { x.fillStyle = `rgba(120,110,90,${.15 + R() * .2})`; x.beginPath(); x.ellipse(R() * 256, R() * 512, 4 + R() * 14, 2 + R() * 8, R() * 3, 0, 7); x.fill() }
    // grime round the handle and the bottom
    const gr = x.createRadialGradient(232, 260, 0, 232, 260, 60); gr.addColorStop(0, 'rgba(30,22,14,.35)'); gr.addColorStop(1, 'rgba(30,22,14,0)'); x.fillStyle = gr; x.fillRect(170, 200, 86, 120)
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8
  return (doorFaces[key] = new T.MeshStandardMaterial({ map: t, roughness: kind === 'metal' ? .55 : .7, metalness: kind === 'metal' ? .35 : 0 }))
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
export function fence(w, m, x0, z0, x1, z1, h = 2.2, y = 0) {
  const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z1 - z0, x1 - x0)
  const tx = fenceTex().clone(); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(L / .5, h / .5); tx.needsUpdate = true
  const mesh = new T.Mesh(new T.PlaneGeometry(L, h), new T.MeshStandardMaterial({ map: tx, alphaTest: .4, side: T.DoubleSide, metalness: .6, roughness: .5 }))
  mesh.position.set((x0 + x1) / 2, y + h / 2, (z0 + z1) / 2); mesh.rotation.y = -a; w.add(mesh)
  const n = Math.ceil(L / 2.5)
  for (let i = 0; i <= n; i++) { const k = i / n; w.box(m.metal, x0 + (x1 - x0) * k, y, z0 + (z1 - z0) * k, .06, h + .1, .06) }
  // a thin collider along the line
  const steps = Math.ceil(L / .5)
  for (let i = 0; i < steps; i++) { const k = (i + .5) / steps, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k; w.solid(x - .26, y, z - .26, x + .26, y + h, z + .26, true) }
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
  // the flare only shows from in front of the lamp: seen from behind, the housing hides it
  const gl = glow(w, head.clone().addScaledVector(dir, .1), color, 1.1), _v = new T.Vector3()
  gl.onBeforeRender = (r, sc, cam) => { const k = _v.copy(cam.position).sub(gl.position).normalize().dot(dir); gl.material.opacity = Math.max(0, Math.min(1, (k + .05) * 3)) }
  w.solid(x - .5, 0, z - .5, x + .5, h, z + .5)
  if (o.cone !== false) cone(w, head, o.coneLen || 9, 2.6, color, .012, dir)
  return w.lamp(head.clone().addScaledVector(dir, .2), color, power, o.dist || 30, { spot: true, target: target.clone(), shadow: o.shadow ?? true })
}
// An old army lorry: cab, bonnet, bed, wheels.
export function truck(w, m, x, z, rot = 0) {
  // a burnt-out military lorry: cab with grille, lamps, mirrors and glass; flatbed with a torn canvas tilt on its
  // hoops; six wheels with rims, hubs and tread; fuel tank, steps, spare wheel, jerrycans, exhaust stack, plates
  const tm = truckMats(m)
  const parts = []
  const b = (mat, px, py, pz, sx, sy, sz, ry = 0, rx = 0) => { const g = new T.BoxGeometry(sx, sy, sz); g.translate(0, sy / 2, 0); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); g.translate(px, py, pz); parts.push([mat, g]) }
  const cyl = (mat, px, py, pz, r, len, axis = 'x', seg = 16) => { const g = new T.CylinderGeometry(r, r, len, seg); if (axis === 'x') g.rotateZ(Math.PI / 2); else if (axis === 'z') g.rotateX(Math.PI / 2); g.translate(px, py, pz); parts.push([mat, g]) }
  const B = tm.body
  // chassis rails and cross members
  b(m.black, -.45, .55, -.2, .14, .26, 7.2); b(m.black, .45, .55, -.2, .14, .26, 7.2)
  for (const zz of [-3.2, -1.6, 0, 1.6, 3.2]) b(m.black, 0, .58, zz, .9, .16, .12)
  // cab: lower body, bonnet sloping to the grille, roof, windscreen, side glass, doors
  b(B, 0, .8, 2.35, 2.24, 1.0, 1.7); b(B, 0, 1.8, 2.25, 2.2, .72, 1.5); b(B, 0, 2.5, 2.25, 2.26, .08, 1.62)
  b(B, 0, .78, 3.55, 1.86, .82, .9); b(B, 0, 1.6, 3.42, 1.86, .12, 1.0, 0, -.12)
  b(tm.glass, 0, 1.86, 3.0, 1.96, .58, .04, 0, .18); b(B, 0, 1.82, 3.0, .08, .66, .06, 0, .18)
  for (const sd of [-1, 1]) { b(tm.glass, sd * 1.115, 1.9, 2.15, .02, .48, .8); b(m.black, sd * 1.125, .95, 2.65, .01, 1.45, .02); b(m.black, sd * 1.125, .95, 1.55, .01, 1.45, .02); b(m.metal, sd * 1.14, 1.55, 2.4, .03, .04, .16) }
  // grille, lamps, bumper, plate, tow hooks
  b(tm.grille, 0, .9, 4.005, 1.2, .58, .02)
  for (let k = 0; k < 7; k++) b(m.black, -.54 + k * .18, .9, 4.02, .035, .58, .03)
  for (const sd of [-1, 1]) { cyl(m.metal, sd * .78, 1.22, 4.03, .13, .1, 'z'); cyl(tm.lamp, sd * .78, 1.22, 4.085, .1, .02, 'z'); cyl(tm.amber, sd * .78, .9, 4.02, .05, .05, 'z', 10) }
  b(m.black, 0, .55, 4.08, 2.3, .22, .18); b(tm.plate, 0, .58, 4.175, .52, .14, .01)
  for (const sd of [-1, 1]) cyl(tm.red, sd * .7, .6, 4.18, .045, .06, 'z', 8)
  // mudguards over the front wheels, steps, mirrors on arms, aerial
  for (const sd of [-1, 1]) {
    b(B, sd * 1.05, 1.08, 2.9, .3, .06, 1.25); b(B, sd * 1.05, .78, 3.5, .3, .32, .06)
    b(m.metal, sd * 1.16, .55, 1.95, .26, .04, .32); b(m.metal, sd * 1.16, .25, 1.95, .26, .04, .32)
    b(m.metal, sd * 1.25, 1.95, 2.95, .32, .03, .03); b(m.black, sd * 1.42, 1.72, 2.95, .05, .38, .2)
  }
  cyl(m.metal, -.9, 3.1, 1.75, .012, 1.2, 'y', 4)
  // exhaust stack behind the cab
  cyl(m.rust, 1.0, 1.9, 1.45, .06, 1.6, 'y', 10); cyl(m.black, 1.0, 2.72, 1.45, .075, .08, 'y', 10)
  // flatbed: floor, drop sides with planks and stakes, tailgate, lamps
  b(tm.bed, 0, .95, -1.25, 2.34, .12, 4.5)
  for (const sd of [-1, 1]) {
    b(tm.bed, sd * 1.14, 1.07, -1.25, .05, .62, 4.5)
    for (let k = 0; k < 5; k++) b(B, sd * 1.17, 1.05, -3.3 + k * 1.02, .05, .66, .07)
  }
  b(tm.bed, 0, 1.07, -3.48, 2.34, .62, .05); b(B, 0, 1.07, .98, 2.34, .62, .05)
  for (const sd of [-1, 1]) { b(tm.red, sd * .95, .82, -3.52, .18, .09, .03); b(tm.amber, sd * .72, .82, -3.52, .1, .09, .03) }
  b(tm.plate, 0, .78, -3.52, .5, .14, .01)
  // canvas tilt: five hoops, the sheet over the front half, torn and sagging at the back
  for (let k = 0; k < 5; k++) {
    const zz = .8 - k * 1.05, g = new T.TorusGeometry(1.12, .025, 5, 14, Math.PI); g.translate(0, 1.6, zz); parts.push([m.metal, g])
  }
  { const g = new T.CylinderGeometry(1.16, 1.16, 2.7, 14, 1, true, Math.PI / 2, Math.PI); g.rotateX(Math.PI / 2); g.translate(0, 1.6, -.5); parts.push([tm.canvas, g]) }
  { const g = new T.PlaneGeometry(2.0, 1.2, 6, 3); const pa = g.attributes.position; for (let k = 0; k < pa.count; k++) pa.setZ(k, Math.sin(pa.getX(k) * 3) * .08 - (pa.getY(k) + .6) * .3); g.computeVertexNormals(); g.rotateX(-.9); g.translate(0, 2.35, -2.25); parts.push([tm.canvas, g]) }
  b(tm.canvas, -1.15, 1.6, -.5, .02, .5, 2.7); b(tm.canvas, 1.15, 1.6, -.5, .02, .5, 2.7)
  // fuel tank, battery box, spare wheel behind the cab, jerrycans in a rack
  cyl(tm.tank, -1.0, .72, .3, .26, 1.1, 'z', 14); b(m.black, -1.02, .5, -.6, .4, .4, .5)
  cyl(m.rubber, 0, 1.6, 1.25, .5, .3, 'z', 18); cyl(tm.rim, 0, 1.6, 1.25, .3, .32, 'z', 12)
  for (let k = 0; k < 3; k++) b(tm.jerry, 1.0, .55, -.25 - k * .3, .17, .46, .26)
  // wheels: tyre, rim, hub, a few tread lugs
  for (const [px, pz] of [[-.98, 2.8], [.98, 2.8], [-.98, -.55], [.98, -.55], [-.98, -1.85], [.98, -1.85]]) {
    cyl(m.rubber, px, .52, pz, .52, .34, 'x', 22); cyl(tm.rim, px + Math.sign(px) * .02, .52, pz, .32, .34, 'x', 14)
    cyl(m.metal, px + Math.sign(px) * .18, .52, pz, .12, .04, 'x', 10)
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; b(m.black, px, .52 + Math.sin(a) * .5 - .03, pz + Math.cos(a) * .5, .34, .06, .1, 0, a) }
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; cyl(m.metal, px + Math.sign(px) * .19, .52 + Math.sin(a) * .2, pz + Math.cos(a) * .2, .022, .03, 'x', 6) }
  }
  // rear mudflaps
  for (const sd of [-1, 1]) b(m.rubber, sd * .98, .2, -2.5, .36, .5, .02)
  for (const [mat, g] of parts) { g.rotateY(rot); g.translate(x, 0, z); w.batch(mat, g) }
  const c = Math.abs(Math.cos(rot)) > .5
  w.solid(x - (c ? 1.2 : 3.9), 0, z - (c ? 3.9 : 1.2), x + (c ? 1.2 : 3.9), 2.3, z + (c ? 3.9 : 1.2))
}
let _truckMats = null
function truckMats(m) {
  if (_truckMats) return _truckMats
  const plateTex = canvasTex(256, 64, (g, W, H) => { g.fillStyle = '#d8d2b8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#222'; g.lineWidth = 4; g.strokeRect(3, 3, W - 6, H - 6); g.fillStyle = '#1a1a1a'; g.font = 'bold 40px monospace'; g.textAlign = 'center'; g.fillText('47 KB 19', W / 2, 47) })
  const canvasT = canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#4f4a36'; g.fillRect(0, 0, W, H); for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '140,130,100'},${Math.random() * .12})`; g.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 10, 1) } for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(Math.random() * W, 0); g.lineTo(Math.random() * W, H); g.stroke() } })
  canvasT.wrapS = canvasT.wrapT = T.RepeatWrapping; canvasT.repeat.set(2, 2)
  const grilleT = canvasTex(128, 64, (g, W, H) => { g.fillStyle = '#0c0c0c'; g.fillRect(0, 0, W, H); g.strokeStyle = '#2b2b28'; g.lineWidth = 2; for (let y = 4; y < H; y += 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke() } })
  _truckMats = {
    body: prop(0x56614a, { base: 'wall.concrete', rough: .7, metal: .4, stain: 1 }),
    bed: prop(0x3c4232, { base: 'timber.grey-oak', rough: .85, scale: .8, stain: 1 }),
    tank: prop(0x3a3f33, { base: 'wall.concrete', rough: .6, metal: .5, stain: 1 }),
    jerry: prop(0x3b4a2c, { base: 'wall.concrete', rough: .6, metal: .3, stain: .8 }),
    rim: prop(0x34392c, { base: 'wall.concrete', rough: .55, metal: .6, stain: 1 }),
    canvas: new T.MeshStandardMaterial({ map: canvasT, roughness: 1, side: T.DoubleSide }),
    grille: new T.MeshStandardMaterial({ map: grilleT, roughness: .7, metalness: .5 }),
    glass: new T.MeshStandardMaterial({ color: 0x1a2224, roughness: .1, metalness: .6 }),
    lamp: new T.MeshStandardMaterial({ color: 0xcfd3cc, roughness: .05, metalness: .4, emissive: 0x111111 }),
    amber: new T.MeshStandardMaterial({ color: 0xa8641a, roughness: .2 }),
    red: new T.MeshStandardMaterial({ color: 0x7a1410, roughness: .25 }),
    plate: new T.MeshStandardMaterial({ map: plateTex, roughness: .6 }),
  }
  return _truckMats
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

// Every doorway gets a door. Doorways are the floor-level holes the maps cut in their walls (World.wall records
// them). Up to 1.5 m wide: one leaf; up to 3.4 m: a pair; wider openings (garages, gates) stay open. About two in
// three are hung shut; painted metal doors take two kicks, timber ones one.
export function autoDoors(w) {
  const m = kitMats(); let n = 0
  for (const d of w.doorways) {
    if (d.w > 3.4 || d.w < .7 || d.open) continue
    if (w.doorList.some(e => e.dir === d.dir && Math.abs(e.c - d.c) < .5 && Math.abs(e.at - d.at) < d.w / 2 + .3 && Math.abs(e.y0 - d.y) < 1)) continue
    const r = Math.abs(Math.sin(d.at * 12.9898 + d.c * 78.233 + d.y * 3.7) * 43758.5453) % 1
    const metal = r < .3 || d.w > 1.5 && r < .5, shut = r < .66
    const mat = metal ? m.paintMetal : r < .5 ? m.darkwood : m.white
    const ht = Math.min(d.ht, 2.4) - .02, dep = d.t + .05, Y = d.y
    // frame: two posts and a head
    const put = (a, yy, ww, hh, dd) => d.dir === 'x' ? w.box(m.darkwood, d.at + a, yy, d.c, ww, hh, dd, { collide: false }) : w.box(m.darkwood, d.c, yy, d.at + a, dd, hh, ww, { collide: false })
    put(-d.w / 2 + .04, Y, .08, ht, dep); put(d.w / 2 - .04, Y, .08, ht, dep); put(0, Y + ht - .02, d.w, .08, dep)
    const iw = d.w - .16, open = shut ? 0 : 1.35 * (r < .83 ? 1 : -1)
    if (d.w <= 1.5) door(w, m, d.dir, d.at, d.c, Y, open, { w: iw, h: ht - .06, mat, frame: false })
    else {
      const pair = ++n
      door(w, m, d.dir, d.at - iw / 4, d.c, Y, open, { w: iw / 2, h: ht - .06, mat, frame: false, pair })
      door(w, m, d.dir, d.at + iw / 4, d.c, Y, open, { w: iw / 2, h: ht - .06, mat, frame: false, pair, flip: true })
    }
    n++
  }
  return n
}

// Outside walls get the clutter real buildings have: a plinth, a gutter and downpipe, and every few metres an air
// conditioner, a meter box with its conduit, a vent or a cable run. A wall counts as outside when the ground a
// metre and a half out is open sky (no ceiling above it).
export function dressFacades(w) {
  const m = kitMats(), fm = facadeMats(), out = []
  const R = (a, b) => { const v = Math.abs(Math.sin(a * 91.17 + b * 47.3) * 9871.31) % 1; return v }
  const roofed = (x, z, y) => w.boxes.some(b => x > b.min.x && x < b.max.x && z > b.min.z && z < b.max.z && b.min.y > y + 2 && b.min.y < y + 12)
  for (const b of w.boxes) {
    const sx = b.max.x - b.min.x, sz = b.max.z - b.min.z, h = b.max.y - b.min.y
    if (h < 2.6 || b.min.y > .3 || b.thin || b.door) continue
    const faces = []
    if (sx >= 3) { faces.push({ ax: 'x', n: 1, c: b.max.z, lo: b.min.x, hi: b.max.x }); faces.push({ ax: 'x', n: -1, c: b.min.z, lo: b.min.x, hi: b.max.x }) }
    if (sz >= 3) { faces.push({ ax: 'z', n: 1, c: b.max.x, lo: b.min.z, hi: b.max.z }); faces.push({ ax: 'z', n: -1, c: b.min.x, lo: b.min.z, hi: b.max.z }) }
    for (const f of faces) {
      const mid = (f.lo + f.hi) / 2, px = f.ax === 'x' ? mid : f.c + f.n * 1.5, pz = f.ax === 'x' ? f.c + f.n * 1.5 : mid
      if (Math.abs(w.ground(px, pz, .5, .6)) > .2 || roofed(px, pz, 0)) continue
      // something solid right against this face (another wall, a building) means it is not a facade
      const qx = f.ax === 'x' ? mid : f.c + f.n * .3, qz = f.ax === 'x' ? f.c + f.n * .3 : mid
      if (w.boxes.some(o => o !== b && qx > o.min.x && qx < o.max.x && qz > o.min.z && qz < o.max.z && o.max.y > 1.5 && o.min.y < 1)) continue
      out.push({ ...f, top: b.max.y, L: f.hi - f.lo })
    }
  }
  const put = (f, mat, a, y, d, sa, sy, sd) => { // a along the wall, d out from it
    const x = f.ax === 'x' ? a : f.c + f.n * d, z = f.ax === 'x' ? f.c + f.n * d : a
    if (f.ax === 'x') w.box(mat, x, y, z, sa, sy, sd, { collide: false }); else w.box(mat, x, y, z, sd, sy, sa, { collide: false })
  }
  const pipe = (f, mat, a, y0, y1, d, r) => { const g = new T.CylinderGeometry(r, r, y1 - y0, 8); g.translate(f.ax === 'x' ? a : f.c + f.n * d, (y0 + y1) / 2, f.ax === 'x' ? f.c + f.n * d : a); w.batch(mat, g) }
  for (const f of out.slice(0, 60)) {
    put(f, fm.plinth, (f.lo + f.hi) / 2, 0, .03, f.L, .32, .06)
    if (f.top < 9) { put(f, fm.gutter, (f.lo + f.hi) / 2, f.top - .12, .08, f.L + .1, .1, .14); const a = R(f.lo, f.c) < .5 ? f.lo + .25 : f.hi - .25; pipe(f, fm.gutter, a, .1, f.top - .1, .1, .045); for (let y = .8; y < f.top - .5; y += 1.4) put(f, m.metal, a, y, .05, .14, .04, .1) }
    for (let a = f.lo + 1.6; a < f.hi - 1.4; a += 2.8) {
      const r = R(a, f.c + f.n)
      if (r < .16 && f.top > 3) { // air conditioner on a bracket, condensate pipe below
        put(f, fm.ac, a, 2.3, .25, .8, .55, .4); put(f, m.metal, a - .3, 2.2, .2, .04, .1, .4); put(f, m.metal, a + .3, 2.2, .2, .04, .1, .4); pipe(f, fm.gutter, a + .35, .3, 2.3, .06, .015)
      } else if (r < .3) { // meter box with conduit up to the eaves
        put(f, fm.box, a, 1.25, .07, .34, .45, .12); pipe(f, m.metal, a + .1, 1.7, Math.min(f.top - .2, 3.4), .04, .018)
      } else if (r < .4) put(f, fm.vent, a, f.top > 4 ? 2.6 : 1.9, .02, .45, .3, .04)
      else if (r < .5 && f.top > 3.2) put(f, m.black, a, 2.75, .05, 2.8, .025, .025)
    }
  }
  return out.length
}
let _fm = null
function facadeMats() {
  if (_fm) return _fm
  const grille = canvasTex(128, 64, (g, W, H) => { g.fillStyle = '#9a9a92'; g.fillRect(0, 0, W, H); g.fillStyle = '#4a4a46'; for (let x = 6; x < W - 40; x += 6) g.fillRect(x, 6, 3, H - 12); g.beginPath(); g.fillStyle = '#3a3a36'; g.arc(W - 22, H / 2, 18, 0, 7); g.fill(); g.strokeStyle = '#777'; g.lineWidth = 2; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(W - 22, H / 2); g.lineTo(W - 22 + Math.cos(k) * 18, H / 2 + Math.sin(k) * 18); g.stroke() } g.fillStyle = 'rgba(90,50,20,.3)'; g.fillRect(0, H - 10, W, 10) })
  const vent = canvasTex(64, 64, (g, W, H) => { g.fillStyle = '#6f6e66'; g.fillRect(0, 0, W, H); for (let y = 6; y < H - 4; y += 6) { g.fillStyle = '#232320'; g.fillRect(4, y, W - 8, 3) } g.fillStyle = 'rgba(70,40,20,.4)'; g.fillRect(0, H - 8, W, 8) })
  _fm = {
    plinth: prop(0x5a5750, { base: 'wall.concrete', rough: .95, scale: .8, stain: 1 }),
    gutter: prop(0x3e4140, { base: 'wall.concrete', rough: .5, metal: .6, stain: 1 }),
    ac: new T.MeshStandardMaterial({ map: grille, roughness: .6, metalness: .3 }),
    box: prop(0x8d8f86, { base: 'wall.concrete', rough: .6, metal: .3, stain: .8 }),
    vent: new T.MeshStandardMaterial({ map: vent, roughness: .7, metalness: .4 }),
  }
  return _fm
}
