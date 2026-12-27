// Real-world props from NVIDIA's SimReady library (CC BY 4.0, credited in the README and the end credits):
// 18 props simplified into one packed GLB with one material. Real metres, Y up, origin on the floor at the middle.
// sr(w, [[name, x, y, z, turn, scale, collide], ...]) adds the colliders now (so the route and bullets know about
// them before the model arrives) and the meshes when the file has loaded.
import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

const URL = Object.values(import.meta.glob('../models/nvidia_props.glb', { query: '?url', import: 'default', eager: true }))[0]
// width x height x depth in metres (from the prop sheet), for colliders
export const SR = {
  cable_reel: [.52, .33, .35], cardboard_box: [.7, .51, .52], fire_extinguisher: [.11, .42, .18], gas_cylinder: [.22, .2, .47],
  hand_truck: [.49, 1.34, .47], hospital_bed: [2.28, .87, 1.01], jerry_can: [.12, .31, .23], lab_cabinet: [.76, .78, .67],
  oil_drum: [.65, .87, .66], pallet: [1.2, .21, .8], plastic_tote: [.61, .25, .41], step_ladder: [.6, 1.75, 1.07],
  storage_rack: [2.48, 2.42, 1.26], tool_chest: [.94, 1.04, .57], traffic_cone: [.42, .75, .43], waste_bin: [.24, .28, .18],
  wheelchair: [.54, .73, .77], wooden_crate: [1, 1.01, 1],
}
let load
function props() {
  load ||= new Promise(res => { const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder)
    l.load(URL, g => { const m = {}; g.scene.traverse(o => { if (o.isMesh) { const n = o.name.startsWith('mesh_') ? o.parent.name : o.name; m[n] = o } }); res(m) }, undefined, () => res({})) })
  return load
}
export function sr(w, list) {
  for (const [name, x, y, z, turn = 0, s = 1, collide = true] of list) {
    const d = SR[name]; if (!d || !collide) continue
    const c = Math.abs(Math.cos(turn)), sn = Math.abs(Math.sin(turn)), hw = (d[0] * c + d[2] * sn) * s / 2, hd = (d[0] * sn + d[2] * c) * s / 2
    w.solid(x - hw, y, z - hd, x + hw, y + d[1] * s, z + hd)
  }
  const root = w.root
  props().then(m => {
    if (w.root !== root) return
    for (const [name, x, y, z, turn = 0, s = 1] of list) {
      const src = m[name]; if (!src) continue
      // (the packed mesh carries its own dequantising offset and scale, so keep it as a child)
      const mesh = src.clone(); mesh.castShadow = true; mesh.receiveShadow = true
      const o = new T.Group(); o.add(mesh); o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(s); w.add(o)
    }
  })
}
