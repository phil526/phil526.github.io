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
    antenna: new T.MeshStandardMaterial({ color: 0x111111, roughness: .6 }),
    beret: new T.MeshStandardMaterial({ color: 0x4a1418, roughness: 1 }), coat: (() => { const c = new T.MeshStandardMaterial({ color: 0x3e4530, roughness: .7 }); c.side = T.DoubleSide; return c })(), belt: new T.MeshStandardMaterial({ color: 0x1a1612, roughness: .4, metalness: .2 }), badge: new T.MeshStandardMaterial({ color: 0xc8a860, roughness: .3, metalness: .9 }),
  }
  return M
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

const box = (w, h, d, x, y, z, rx = 0) => { const g = new T.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); g.translate(x, y, z); return g }
const cyl = (r, l, x, y, z, rx = 0, rz = 0, seg = 10) => { const g = new T.CylinderGeometry(r, r, l, seg); if (rz) g.rotateZ(rz); if (rx) g.rotateX(rx); g.translate(x, y, z); return g }
// a pouch: box with a rounded flap on top
const pouch = (w, h, d, x, y, z) => [box(w, h, d, x, y, z), box(w * 1.04, .018, d * 1.12, x, y + h / 2 - .004, z + .002)]

export function addGear(soldier, root, team, faction) {
  let skinned; root.traverse(o => { if (o.isSkinnedMesh && !skinned) skinned = o }); if (!skinned || faction === 'civ' || faction === 'guard') return
  const m = mats(), s = measure(root, skinned), parts = {}   // bone name -> material key -> geometries
  const add = (bone, mat, ...gs) => { ((parts[bone] ||= {})[mat] ||= []).push(...gs.flat()) }
  const { head, chest, neck } = s
  if (faction === 'colonel') {
    // the CO's maroon beret pulled to the right, a brass badge over the left eye; his own service green, no plates
    const top = s.top, f = s.hf, b = s.hb, hw = s.hw, br = new T.SphereGeometry(Math.max(hw, .09) + .03, 16, 8, 0, Math.PI * 2, 0, Math.PI * .5)
    br.scale(1.1, .42, 1.12); br.rotateZ(-.22); br.translate(-.012, top - .045, (f + b) / 2 - .005); add('head', 'beret', br)
    const band = new T.TorusGeometry(Math.max(hw, .09) + .012, .012, 6, 20); band.rotateX(Math.PI / 2); band.scale(1, 1.1, 1); band.translate(0, top - .06, (f + b) / 2); add('head', 'beret', band)
    add('head', 'badge', box(.03, .034, .008, .035, top - .045, f - .012))
    // the greatcoat's skirts below the belt, flared to the knee, a Sam Browne belt and shoulder boards
    const by = (s.belly || chest).y, bz = (s.belly || chest).z, sk = new T.CylinderGeometry(.19, .31, by - .1 - .52, 20, 1, true); sk.scale(1, 1, .78); sk.translate(0, (by - .1 + .52) / 2, bz - .01); add('pelvis', 'coat', sk)
    const bt = new T.TorusGeometry(.185, .018, 6, 24); bt.rotateX(Math.PI / 2); bt.scale(1, .8, 1); bt.translate(0, by - .08, bz); add('pelvis', 'belt', bt)
    add('pelvis', 'badge', box(.04, .03, .01, 0, by - .08, bz + .15))
    for (const sd of [-1, 1]) add('spine_03', 'coat', box(.09, .015, .12, sd * s.cw * .85, chest.y + .13, chest.z))
  } else if (faction === 'doctor') {
    // scrub cap, surgical mask over the face, a head torch, a stethoscope round the neck
    const top = s.top, f = s.hf, b = s.hb, hw = s.hw, cap = new T.SphereGeometry(Math.max(hw, .09) + .012, 14, 8, 0, Math.PI * 2, 0, Math.PI * .5); cap.scale(1, .75, 1.12); cap.translate(0, top - .07, (f + b) / 2)
    add('head', 'scrub', cap)
    add('head', 'mask', box(hw * 1.5, .075, .02, 0, head.y + .005, f - .005))
    add('head', 'lamp', cyl(.016, .02, 0, top - .055, f + .01, Math.PI / 2))
    const nk = neck || head, st = new T.TorusGeometry(.07, .006, 6, 18); st.rotateX(Math.PI / 2 - .3); st.translate(0, nk.y - .02, nk.z + .02); add('neck_01', 'antenna', st)
  } else if (team !== 'enemy' || faction === 'halberd' || faction === 'imposter') {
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
