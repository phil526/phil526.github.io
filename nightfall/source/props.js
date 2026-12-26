import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {mergeGeometries,mergeVertices,toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js'
import modelURL from './models/props/props.glb?url'
import baseURL from './models/props/base.webp?url'
import ormURL from './models/props/orm.webp?url'
import {plain} from './quality'

// Real things standing about: drums, crates, ladders, trolleys. Eighteen props out of NVIDIA's SimReady
// library (CC BY 4.0, credited at the foot of the Settings page), cut down to 13,000 triangles between them and
// painted from one sheet. All that stand on a floor go to the card as one piece.
// Each: [width along x, height, depth along z, whether he can walk through it]
const SIZE={cable_reel:[.52,.33,.35,1],cardboard_box:[.70,.51,.52],fire_extinguisher:[.11,.42,.18,1],gas_cylinder:[.22,.20,.47,1],hand_truck:[.49,1.34,.47],hospital_bed:[2.28,.87,1.01],jerry_can:[.12,.31,.23,1],lab_cabinet:[.76,.78,.67],oil_drum:[.65,.87,.66],
 pallet:[1.20,.21,.80,1],plastic_tote:[.61,.25,.41,1],step_ladder:[.60,1.75,1.07],storage_rack:[2.48,2.42,1.26],tool_chest:[.94,1.04,.57],traffic_cone:[.42,.75,.43,1],waste_bin:[.24,.28,.18,1],wheelchair:[.54,.73,.77],wooden_crate:[1,1.01,1]}
let shapes=null,material=null
const picture=(url,srgb)=>{const t=new T.TextureLoader().load(url);t.flipY=false;t.anisotropy=plain?2:6;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
function paint(){
 if(material)return material
 material=new T.MeshStandardMaterial({map:picture(baseURL,true),roughness:.72,metalness:.08,side:T.DoubleSide})
 material.color.setScalar(1.3)
 if(!plain){material.roughnessMap=picture(ormURL);material.roughness=1}
 // Edges catch the light of the room a little, as they do on everything else that stands about.
 material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=vec3(.10,.14,.16)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);\n#include <opaque_fragment>')}
 return material
}
const load=()=>shapes??=(()=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);return l.loadAsync(modelURL).then(g=>{const out={};g.scene.updateMatrixWorld(true)
 g.scene.traverse(o=>{if(!o.isMesh)return;let n=o;while(n&&!SIZE[n.name])n=n.parent;if(!n)return
  // Whole numbers into plain ones, so that pieces of different scale can lie in one list
  const q=new T.BufferGeometry();for(const [k,w] of [['position',3],['normal',3],['uv',2]]){const a=o.geometry.attributes[k],f=new Float32Array(a.count*w);for(let i=0;i<a.count;i++)for(let j=0;j<w;j++)f[i*w+j]=a.getComponent(i,j);q.setAttribute(k,new T.BufferAttribute(f,w))}
  q.setIndex(o.geometry.index);q.applyMatrix4(o.matrixWorld);out[n.name]=mergeVertices(toCreasedNormals(q,.7),1e-4)})
 return out}).catch(e=>{console.warn('props',e);shapes=null;return {}})})()
// What stands on one floor. put: ry turns it, y lifts it onto something, and what is lifted or small is not in his way.
export function stores(k,root){
 const list=[],m=new T.Object3D()
 function put(name,x,z,ry=0,y=0,s=1){
  const [w,h,d,small]=SIZE[name],c=Math.abs(Math.cos(ry)),n=Math.abs(Math.sin(ry)),X=(w*c+d*n)*s/2,Z=(w*n+d*c)*s/2
  m.position.set(x,y,z);m.rotation.set(0,ry,0);m.scale.setScalar(s);m.updateMatrix();list.push([name,m.matrix.clone()])
  if(!small&&!y)k.wall(x-X,x+X,0,h*s,z-Z,z+Z).prop=name;if(!y)k.shade(x,z,X*2,Z*2,.011)
 }
 // Its mesh is there from the start with nothing in it, so that its shader is made behind the loading screen.
 function finish(){
  if(!list.length)return
  const empty=new T.BufferGeometry();for(const [k_,w] of [['position',3],['normal',3],['uv',2]])empty.setAttribute(k_,new T.BufferAttribute(new Float32Array(3*w),w))
  const mesh=new T.Mesh(empty,paint());mesh.name='props';mesh.matrixAutoUpdate=false;mesh.frustumCulled=false;root.add(mesh)
  load().then(all=>{const parts=list.filter(([n])=>all[n]).map(([n,at])=>all[n].clone().applyMatrix4(at));if(!parts.length)return;mesh.geometry=mergeGeometries(parts);empty.dispose();mesh.frustumCulled=true})
 }
 return {put,finish,list}
}
