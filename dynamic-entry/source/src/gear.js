// Extra kit bolted on to the soldier bodies so they read as soldiers up close: your squad carries night vision
// on the helmet, an IR strobe, a radio with a whip antenna on the back and magazine pouches on the chest; the
// enemy wears a shemagh round the neck, a chest rig of rifle magazine pouches, grenade pouches and a radio.
// Each piece is placed against the body measured in its rest pose, then parented to the bone it rides on.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { tex } from './mats.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
let M
function mats() {
  if (M) return M
  const weave = () => { const t = tex('fabric.burlap_normal').clone(); t.repeat.set(6, 6); t.needsUpdate = true; return t }
  const cordura = (c, r = .85) => new T.MeshStandardMaterial({ color: c, roughness: r, normalMap: weave(), normalScale: new T.Vector2(.6, .6) })
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')
  x.fillStyle = '#d9d0bc'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#2a2622'
  for (let i = 0; i < 64; i += 8) { x.fillRect(i, 0, 3, 64); x.fillRect(0, i, 64, 3) }
  for (let i = 0; i < 64; i += 16) for (let j = 0; j < 64; j += 16) x.fillRect(i + 4, j + 4, 6, 6)
  const sh = new T.CanvasTexture(c); sh.wrapS = sh.wrapT = T.RepeatWrapping; sh.repeat.set(6, 2); sh.colorSpace = T.SRGBColorSpace
  M = {
    ally: cordura(0x1a1b1e), allyDark: cordura(0x0e0e10, .7),
    metal: new T.MeshStandardMaterial({ color: 0x1c1d1f, roughness: .45, metalness: .7 }),
    glass: new T.MeshStandardMaterial({ color: 0x0a1410, roughness: .1, metalness: .3, emissive: 0x081a10, emissiveIntensity: .4 }),
    strobe: new T.MeshStandardMaterial({ color: 0x111111, emissive: 0x30ff60, emissiveIntensity: 0 }),
    enemy: cordura(0x6b5a40), enemyDark: cordura(0x4a3d2a, .8),
    pmc: cordura(0x3a3e34), pmcDark: cordura(0x1f221d, .75),
    scrub: new T.MeshStandardMaterial({ color: 0x2f7d7a, roughness: .95 }), mask: new T.MeshStandardMaterial({ color: 0x6f98a4, roughness: .95 }),
    lamp: new T.MeshStandardMaterial({ color: 0x222222, emissive: 0xfff2d8, emissiveIntensity: .5 }),
    shemagh: new T.MeshStandardMaterial({ map: sh, roughness: 1, color: 0xffffff }),
    knit: new T.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 1, normalMap: weave(), normalScale: new T.Vector2(1.2, 1.2) }),
    robberDark: cordura(0x121214, .8),
    eyes: new T.MeshStandardMaterial({ map: eyeBand(), roughness: .55 }),
    antenna: new T.MeshStandardMaterial({ color: 0x111111, roughness: .6 }),
  }
  return M
}

// what shows through a balaclava's eye slot: skin, two eyes with dark irises and lids, shadowed at the edges
function eyeBand() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d')
  const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#5a3a2a'); g.addColorStop(.35, '#a8775c'); g.addColorStop(.75, '#b88468'); g.addColorStop(1, '#6a4634')
  x.fillStyle = g; x.fillRect(0, 0, 256, 64)
  for (const cx of [86, 170]) {
    x.fillStyle = 'rgba(60,34,24,.55)'; x.beginPath(); x.ellipse(cx, 30, 30, 15, 0, 0, 7); x.fill()                       // the socket's shadow
    x.fillStyle = '#8a7f75'; x.beginPath(); x.ellipse(cx, 32, 18, 6.5, 0, 0, 7); x.fill()                                   // white
    x.fillStyle = '#3a2618'; x.beginPath(); x.arc(cx + (cx < 128 ? 3 : -3), 31.5, 6.5, 0, 7); x.fill()                     // iris
    x.fillStyle = '#080605'; x.beginPath(); x.arc(cx + (cx < 128 ? 3 : -3), 31.5, 3, 0, 7); x.fill()                       // pupil
    x.fillStyle = '#fff'; x.fillRect(cx + (cx < 128 ? 4 : -2), 29, 2, 2)                                             // catch light
    x.strokeStyle = '#1c120c'; x.lineWidth = 3.5; x.beginPath(); x.ellipse(cx, 32, 19, 7.5, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke()   // upper lid
  }
  // the slot's edges fall into the knit's shadow
  const e = x.createLinearGradient(0, 0, 256, 0); e.addColorStop(0, 'rgba(10,8,8,.95)'); e.addColorStop(.16, 'rgba(10,8,8,0)'); e.addColorStop(.84, 'rgba(10,8,8,0)'); e.addColorStop(1, 'rgba(10,8,8,.95)')
  x.fillStyle = e; x.fillRect(0, 0, 256, 64)
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t
}
// rest-pose measurements of a body: helmet top, front and back of the head, chest front and back
function measure(root, skinned) {
  const sk = skinned.skeleton; root.updateMatrixWorld(true)   // freshly cloned bones sit in the rest pose
  const inv = new T.Matrix4().copy(root.matrixWorld).invert()
  const P = n => { const b = sk.bones.find(b => b.name === n || b.name.startsWith(n + '_') && /_\d+$/.test(b.name)); return b ? V().setFromMatrixPosition(new T.Matrix4().multiplyMatrices(inv, b.matrixWorld)) : null }
  const head = P('head'), neck = P('neck_01'), chest = P('spine_03'), belly = P('spine_01')
  const pos = skinned.geometry.attributes.position, m = new T.Matrix4().multiplyMatrices(inv, skinned.matrixWorld), v = V()
  const r = { top: -9, hf: -9, hb: 9, hw: 0, cf: -9, cb: 9, bf: -9, cw: 0 }
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(m)
    if (v.y > head.y - .02 && Math.abs(v.x) < .2 && Math.abs(v.z - head.z) < .25) { r.top = Math.max(r.top, v.y); if (v.y > head.y + .08) { r.hf = Math.max(r.hf, v.z); r.hb = Math.min(r.hb, v.z); r.hw = Math.max(r.hw, Math.abs(v.x)) } }
    if (Math.abs(v.y - chest.y) < .05 && Math.abs(v.x) < .1) { r.cf = Math.max(r.cf, v.z); r.cb = Math.min(r.cb, v.z) }
    if (Math.abs(v.y - (chest.y - .14)) < .04 && Math.abs(v.x) < .12) r.bf = Math.max(r.bf, v.z)
    if (Math.abs(v.y - chest.y) < .05 && Math.abs(v.z - chest.z) < .1) r.cw = Math.max(r.cw, Math.abs(v.x))
  }
  return { ...r, head, neck, chest, belly, sk }
}

// pull the helmet in: every vertex riding on the head bone that sits outside the skull is moved in to it, on a copy
// of the body geometry kept per look (the squad's bodies keep their helmets)
const bareGeo = {}
function robberHead(soldier, root, skinned, s) {
  const key = soldier.look
  if (!bareGeo[key]) {
    const g = skinned.geometry.clone(), pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight
    const hi = s.sk.bones.findIndex(b => b.name === 'head' || /^head_\d+$/.test(b.name))
    const inv = new T.Matrix4().copy(root.matrixWorld).invert(), m = new T.Matrix4().multiplyMatrices(inv, skinned.matrixWorld), mi = m.clone().invert()
    const hc = V(0, s.head.y + .085, s.head.z + .012), v = V(), d = V()
    for (let i = 0; i < pos.count; i++) {
      let w = 0; for (let k = 0; k < 4; k++) if (si.getComponent(i, k) === hi) w += sw.getComponent(i, k)
      if (w < .5) continue
      v.fromBufferAttribute(pos, i).applyMatrix4(m); d.copy(v).sub(hc)
      const e = Math.hypot(d.x / .092, d.y / .126, d.z / .112)
      if (e > 1 && v.y > s.head.y + .02) { d.divideScalar(e * 1.05); v.copy(hc).add(d).applyMatrix4(mi); pos.setXYZ(i, v.x, v.y, v.z) }
    }
    // the face's front at eye and mouth height, so the balaclava covers the nose and chin
    let fz = -9; for (let i = 0; i < pos.count; i++) { let w = 0; for (let k = 0; k < 4; k++) if (si.getComponent(i, k) === hi) w += sw.getComponent(i, k)
      if (w < .5) continue; v.fromBufferAttribute(pos, i).applyMatrix4(m); if (Math.abs(v.x) < .05 && v.y > s.head.y - .02 && v.y < s.head.y + .12) fz = Math.max(fz, v.z) }
    g.userData.faceZ = fz
    g.deleteAttribute('normal'); g.computeVertexNormals(); bareGeo[key] = g   // a fresh float normal: rewriting the packed 8-bit one scrambled it
  }
  skinned.geometry = bareGeo[key]
}
const box = (w, h, d, x, y, z, rx = 0) => { const g = new T.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); g.translate(x, y, z); return g }
const cyl = (r, l, x, y, z, rx = 0, rz = 0, seg = 10) => { const g = new T.CylinderGeometry(r, r, l, seg); if (rz) g.rotateZ(rz); if (rx) g.rotateX(rx); g.translate(x, y, z); return g }
// a pouch: box with a rounded flap on top
const pouch = (w, h, d, x, y, z) => [box(w, h, d, x, y, z), box(w * 1.04, .018, d * 1.12, x, y + h / 2 - .004, z + .002)]

export function addGear(soldier, root, team, faction) {
  let skinned; root.traverse(o => { if (o.isSkinnedMesh && !skinned) skinned = o }); if (!skinned || faction === 'civ') return
  const m = mats(), s = measure(root, skinned), parts = {}   // bone name -> material key -> geometries
  const add = (bone, mat, ...gs) => { ((parts[bone] ||= {})[mat] ||= []).push(...gs.flat()) }
  const { head, chest, neck } = s
  if (faction === 'doctor') {
    // scrub cap, surgical mask over the face, a head torch, a stethoscope round the neck
    const top = s.top, f = s.hf, b = s.hb, hw = s.hw, cap = new T.SphereGeometry(Math.max(hw, .09) + .012, 14, 8, 0, Math.PI * 2, 0, Math.PI * .5); cap.scale(1, .75, 1.12); cap.translate(0, top - .07, (f + b) / 2)
    add('head', 'scrub', cap)
    add('head', 'mask', box(hw * 1.5, .075, .02, 0, head.y + .005, f - .005))
    add('head', 'lamp', cyl(.016, .02, 0, top - .055, f + .01, Math.PI / 2))
    const nk = neck || head, st = new T.TorusGeometry(.07, .006, 6, 18); st.rotateX(Math.PI / 2 - .3); st.translate(0, nk.y - .02, nk.z + .02); add('neck_01', 'antenna', st)
  } else if (team !== 'enemy' || faction === 'halberd') {
    const top = s.top, f = s.hf, b = s.hb, hw = s.hw
    // NVG shroud and mount on the helmet front, the binocular tubes flipped up above it
    add('head', 'metal', box(.05, .04, .022, 0, top - .07, f + .006), box(.03, .05, .02, 0, top - .035, f + .022, -.5))
    add('head', 'allyDark', cyl(.017, .075, -.028, top - .005, f + .05, -1.1), cyl(.017, .075, .028, top - .005, f + .05, -1.1), box(.075, .03, .03, 0, top - .02, f + .034, -1.1))
    add('head', 'glass', cyl(.014, .004, -.028, top + .03, f + .03, -1.1), cyl(.014, .004, .028, top + .03, f + .03, -1.1))
    // side rails, counterweight pouch at the back, IR strobe on top
    add('head', 'metal', box(.008, .018, .13, -hw - .002, top - .08, (f + b) / 2 + .01), box(.008, .018, .13, hw + .002, top - .08, (f + b) / 2 + .01))
    add('head', 'allyDark', box(.08, .045, .028, 0, top - .075, b - .006))
    add('head', 'metal', box(.022, .016, .03, 0, top + .004, (f + b) / 2 - .02))
    add('head', 'strobe', box(.012, .006, .012, 0, top + .014, (f + b) / 2 - .02))
    // radio on the back of the plate carrier with a whip antenna, magazine pouches across the chest
    add('spine_03', 'ally', box(.09, .17, .055, .07, chest.y - .02, s.cb - .028), box(.2, .22, .03, -.02, chest.y - .06, s.cb - .012))
    add('spine_03', 'antenna', cyl(.004, .55, .1, chest.y + .32, s.cb - .05, -.18, 0, 5), cyl(.009, .04, .1, chest.y + .07, s.cb - .035, 0, 0, 8))
    for (const x of [-.07, 0, .07]) add('spine_03', 'ally', pouch(.058, .085, .036, x, chest.y - .15, Math.max(s.bf, s.cf - .04) + .016))
    add('spine_03', 'allyDark', box(.05, .06, .03, -s.cw * .55, chest.y + .02, s.cf + .012), box(.04, .07, .03, s.cw * .55, chest.y + .01, s.cf + .012))
    soldier.strobe = m.strobe
    if (faction === 'halberd') for (const bn in parts) for (const mk of Object.keys(parts[bn])) if (mk === 'ally' || mk === 'allyDark') { const k = mk === 'ally' ? 'pmc' : 'pmcDark'; (parts[bn][k] ||= []).push(...parts[bn][mk]); delete parts[bn][mk] }
  } else if (faction === 'robber') {
    // no helmet: the helmet's vertices are pulled in under a black knit balaclava that shows only the eyes
    robberHead(soldier, root, skinned, s)
    { const ru = skinned.material.userData.ru, bs = s.sk.bones
      if (ru) { ru.uHeadB.value = bs.findIndex(b => b.name === 'head' || /^head_\d+$/.test(b.name))
        const legs = bs.map((b, i) => /^(thigh|calf|foot|ball)_[lr]/.test(b.name) ? i : -1).filter(i => i >= 0)
        for (let j = 0; j < 8; j++) ru.uLegB.value[j] = legs[j] ?? -1 } }
    const hc = V(0, head.y + .085, head.z + .012)
    const g = new T.SphereGeometry(1, 28, 20), pos = g.attributes.position, idx = g.index, keep = []
    for (let i = 0; i < idx.count; i += 3) {
      const a = idx.getX(i), b = idx.getX(i + 1), c = idx.getX(i + 2)
      const cx = (pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3, cy = (pos.getY(a) + pos.getY(b) + pos.getY(c)) / 3, cz = (pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3
      const az = Math.atan2(cx, cz), el = Math.asin(Math.max(-1, Math.min(1, cy)))
      if (Math.abs(az) < .66 && el > -.2 && el < .14) continue   // the eye slot
      if (el < -.75) continue                                    // open under the chin (it goes into the collar)
      keep.push(a, b, c)
    }
    const fz = skinned.geometry.userData.faceZ, rz = Math.max(.118, fz + .014 - hc.z)
    g.setIndex(keep); g.scale(.096, .132, rz); g.translate(hc.x, hc.y, hc.z)
    add('head', 'knit', g)
    // in the slot: a band of skin with two eyes looking out, set just behind the knit
    const band = new T.CylinderGeometry(1, 1, .046, 18, 1, true, -.72, 1.44); band.scale(.094, 1, rz - .006); band.translate(hc.x, hc.y - .132 * .045, hc.z)
    add('head', 'eyes', band)
    // the neck of the balaclava down into the collar
    const nk = neck || head, tube = new T.CylinderGeometry(.062, .07, .12, 16, 1, true); tube.translate(0, nk.y + .03, nk.z + .005); add('neck_01', 'knit', tube)
    // a radio on the chest, a dark pouch
    add('spine_03', 'robberDark', box(.05, .08, .028, s.cw * .55, chest.y + .03, s.cf + .012), box(.16, .1, .04, 0, chest.y - .2, Math.max(s.bf, s.cf - .05) + .02))
  } else {
    // shemagh wrapped round the neck, falling over the collar
    const nk = neck || head, sh = new T.TorusGeometry(.075, .034, 8, 18); sh.rotateX(Math.PI / 2 - .25); sh.scale(1.15, 1, 1.05); sh.translate(0, nk.y + .01, nk.z + .015)
    const tail = box(.11, .12, .02, 0, nk.y - .07, s.cb + .03, .25)
    add('neck_01', 'shemagh', sh, tail)
    // chest rig: four rifle magazine pouches over the belly, grenade pouches either side, radio on the left
    const z = Math.max(s.bf, s.cf - .05) + .018
    for (const x of [-.09, -.03, .03, .09]) add('spine_03', 'enemy', pouch(.055, .11, .038, x, chest.y - .17, z))
    add('spine_03', 'enemyDark', box(.27, .05, .03, 0, chest.y - .245, z - .004))
    add('spine_03', 'enemyDark', cyl(.028, .06, -.16, chest.y - .17, z - .03), cyl(.028, .06, .16, chest.y - .17, z - .03))
    add('spine_03', 'enemyDark', box(.05, .08, .028, s.cw * .55, chest.y + .03, s.cf + .012))
    add('spine_03', 'antenna', cyl(.005, .12, s.cw * .55 + .015, chest.y + .12, s.cf + .012, 0, 0, 5))
  }
  // merge each bone's pieces per material and parent them to the bone through the rest pose
  const inv = new T.Matrix4().copy(root.matrixWorld).invert()
  for (const [bn, byMat] of Object.entries(parts)) {
    const bone = s.sk.bones.find(b => b.name === bn || b.name.startsWith(bn + '_') && /_\d+$/.test(b.name)); if (!bone) continue
    const toBone = new T.Matrix4().multiplyMatrices(inv, bone.matrixWorld).invert()
    for (const [mk, gs] of Object.entries(byMat)) {
      const g = mergeGeometries(gs.map(x => x.index ? x.toNonIndexed() : x)); g.applyMatrix4(toBone)
      const mesh = new T.Mesh(g, m[mk]); mesh.castShadow = mk !== 'antenna' && mk !== 'strobe' && mk !== 'glass'; mesh.frustumCulled = false
      bone.add(mesh)
    }
  }
}
