// Real furniture out of NVIDIA's SimReady library (CC BY 4.0, credited in Options and the README): office and visitor
// chairs, a desk, monitor, keyboard, PC tower, a tall cupboard, a pedal bin, the wet-floor sign, a sofa, staff
// lockers, an air duct section and a potted plant. Thirteen props cut down to about 9,000 triangles between them
// and painted from one texture sheet (tools: /mnt/project-files/tools/simready). Every copy is batched into the one
// material, so the whole set costs one draw per part of the map.
// Each shape sits with its base centred on the origin; FRONT says which way its face points before turning.
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { mergeVertices, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'
import url from './models/srprops.glb?url'
// our own models from the free Tripo (local TripoSG, MIT): ChatGPT turnaround sheets -> 3D on Philip's PC -> slimmed here.
// Each has its own texture, so its own material. They face +Z as made, so a half turn brings them to -Z.
import duffelUrl from './models/tp_duffel.glb?url'
import airconUrl from './models/tp_aircon.glb?url'
import counterUrl from './models/tp_counter.glb?url'
import vaultUrl from './models/tp_vaultdoor.glb?url'
const TRIPO = { duffel: duffelUrl, aircon: airconUrl, counter: counterUrl, vaultdoor: vaultUrl }
// keep only the part below this height (m): Tripo filled the counter's glass screen in as a solid box, so we cut it
// off under its granite top and lay our own stone top, glass, posts and grille on it
const CUT = { counter: 1.09 }
const TINT = { aircon: .5 }   // the condenser's galvanised paint read chalk-white against the night roof

// turn (radians) that brings the prop's face to -Z, the way the bank's own props face before their rot
const FRONT = { chairM: Math.PI, chairV: Math.PI, monitor: Math.PI, keyboard: Math.PI, desk: Math.PI / 2, tower: 0, cabinet: Math.PI / 2, bin: 0, wetsign: 0, couch: Math.PI / 2, locker: Math.PI / 2, duct: 0, plant: 0 }
let shapes = null, mat = null, loading = null
const mats = {}
export const srMat = () => mat
export function srReady() {
  if (loading) return loading
  const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder)
  loading = l.loadAsync(url).then(g => {
    shapes = {}; g.scene.updateMatrixWorld(true)
    g.scene.traverse(o => {
      if (!o.isMesh) return
      let n = o; while (n && FRONT[n.name] === undefined) n = n.parent
      if (!n) return
      if (!mat) { mat = o.material; mat.side = T.FrontSide; mat.envMapIntensity = .6 }
      // packed (whole-number) attributes into plain floats, so copies of different scale batch into one list
      const q = new T.BufferGeometry()
      for (const [k, w] of [['position', 3], ['normal', 3], ['uv', 2]]) {
        const a = o.geometry.attributes[k]; if (!a) continue
        const f = new Float32Array(a.count * w); for (let i = 0; i < a.count; i++) for (let j = 0; j < w; j++) f[i * w + j] = a.getComponent(i, j)
        q.setAttribute(k, new T.BufferAttribute(f, w))
      }
      q.setIndex(o.geometry.index); q.applyMatrix4(o.matrixWorld)
      // crisp edges on the flat panels instead of the shiny gradients a baked normal gives low boxes
      const s = mergeVertices(toCreasedNormals(q, .7), 1e-4)
      s.computeBoundingBox(); const b = s.boundingBox
      s.translate(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2)
      s.rotateY(FRONT[n.name]); s.computeBoundingBox()
      shapes[n.name] = s
    })
  }).catch(e => { console.warn('srprops', e); shapes = {} })
    .then(() => Promise.all(Object.entries(TRIPO).map(([name, u]) => l.loadAsync(u).then(g => {
      g.scene.updateMatrixWorld(true)
      g.scene.traverse(o => {
        if (!o.isMesh || shapes[name]) return
        const m = o.material; m.side = T.FrontSide; m.envMapIntensity = .5; m.metalness = Math.min(m.metalness, .3); if (TINT[name]) m.color.multiplyScalar(TINT[name]); mats[name] = m
        let q = new T.BufferGeometry()
        for (const [k, w] of [['position', 3], ['normal', 3], ['uv', 2]]) {
          const a = o.geometry.attributes[k]; if (!a) continue
          const f = new Float32Array(a.count * w); for (let i = 0; i < a.count; i++) for (let j = 0; j < w; j++) f[i * w + j] = a.getComponent(i, j)
          q.setAttribute(k, new T.BufferAttribute(f, w))
        }
        q.setIndex(o.geometry.index); q.applyMatrix4(o.matrixWorld)
        q.computeBoundingBox(); const b = q.boundingBox
        q.translate(0, -b.min.y, 0)
        if (CUT[name]) {
          const P = q.attributes.position, ix = q.index.array, keep = []
          for (let i = 0; i < ix.length; i += 3) if ((P.getY(ix[i]) + P.getY(ix[i + 1]) + P.getY(ix[i + 2])) / 3 < CUT[name]) keep.push(ix[i], ix[i + 1], ix[i + 2])
          q.setIndex(keep); q = mergeVertices(q.toNonIndexed(), 1e-5)   // drop the unused vertices so the bounds are the cut part's
        }
        q.computeBoundingBox(); const c = q.boundingBox
        q.translate(-(c.min.x + c.max.x) / 2, 0, -(c.min.z + c.max.z) / 2); q.rotateY(Math.PI); q.computeBoundingBox()
        shapes[name] = q
      })
    }).catch(e => console.warn('tripo ' + name, e)))))
  return loading
}
const m4 = new T.Matrix4(), q4 = new T.Quaternion(), e3 = new T.Euler(), v3 = new T.Vector3(), s3 = new T.Vector3()
// put one: rot turns it like the bank's props (face to -Z at rot 0), o.s scales it, o.sx/o.sz stretch it,
// o.tip lays it over on its side (radians about its own x), o.solid adds a collision box
export function sr(w, name, x, y, z, rot = 0, o = {}) {
  const src = shapes && shapes[name], m = mats[name] || mat; if (!src || !m) return null
  const s = o.s || 1, g = src.clone()
  s3.set(s * (o.sx || 1), s * (o.sy || 1), s * (o.sz || 1))
  e3.set(o.tip || 0, rot, o.roll || 0, 'YXZ'); q4.setFromEuler(e3)
  v3.set(x, y + (o.lift || 0), z); m4.compose(v3, q4, s3); g.applyMatrix4(m4)
  w.batch(m, g)
  if (o.solid) { g.computeBoundingBox(); const b = g.boundingBox; w.solid(b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z) }
  return g
}
// one Tripo/SimReady shape as its own mesh (for things that move or sit in a group, like the vault door)
export const srMesh = name => { const g = shapes?.[name], m = mats[name] || mat; return g && m ? new T.Mesh(g.clone(), m) : null }
export const srSize = name => { const b = shapes?.[name]?.boundingBox; return b ? [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z] : [0, 0, 0] }
