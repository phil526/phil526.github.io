import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {ALONG,UP,HAND} from './melee'
import SHAPES from './models/hands.json'
import modelURL from './models/hands.glb?url'
import baseURL from './models/hands_base.webp'
import ormURL from './models/hands_orm.webp'
import normalURL from './models/hands_normal.webp'

// The hands he has when he holds nothing (tools/make_hands.py): jointed, so they clench and open. The model
// is a left hand, wrist at the origin, fingers along -z, back up, thumb to the right. It is hung inside the
// arm that holds the guns, in that arm's own space, so blows, light and blade reach it as they always did.
const quats=t=>Object.fromEntries(Object.entries(t).map(([k,q])=>[k,new T.Quaternion(...q)]))
export const shapes=Object.fromEntries(Object.entries(SHAPES).map(([k,t])=>[k,quats(t)])),JOINTS=Object.keys(SHAPES.fist)
const PALM=new T.Vector3(0,-.024,-.086),X=new T.Vector3(1,0,0),bend=new T.Quaternion(),q=new T.Quaternion()
const seat=()=>{
 const f=ALONG.clone().normalize(),x=UP.clone().addScaledVector(f,-UP.dot(f)).normalize(),y=x.clone().cross(f),m=new T.Matrix4().makeBasis(x,y,f.clone().negate())
 return m.setPosition(HAND.clone().sub(PALM.clone().applyMatrix4(m)))
}
export function gloves(skin,glow,done){
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder)
 loader.load(modelURL,({scene})=>{
 scene.traverse(o=>{if(o.isMesh){o.material=/cyan/.test(o.name)||/cyan/.test(o.parent?.name)?glow:skin;o.frustumCulled=false}})
 done(scene)
 })
}
export const maps=[baseURL,ormURL,normalURL]
// One hand: hung from `inner`, with a way to set its fingers and wrist.
export function glove(scene,inner,power){
 const root=clone(scene),bones={};root.updateMatrixWorld(true)
 root.traverse(o=>{if(o.isBone)bones[o.name]={o,rest:o.getWorldQuaternion(new T.Quaternion())}})
 for(const b of Object.values(bones))b.up=b.o.parent?.isBone?bones[b.o.parent.name].rest.clone().invert():b.o.parent.getWorldQuaternion(new T.Quaternion()).invert()
 const holder=new T.Group();seat().decompose(holder.position,holder.quaternion,holder.scale);holder.add(root)
 const skins=[];root.traverse(o=>{if(o.isSkinnedMesh)skins.push(o)})
 holder.updateMatrixWorld(true);for(const o of skins)if(o.material.isMeshStandardMaterial)power.cover(o,o.matrixWorld)
 inner.add(holder)
 const turn=(name,r)=>{const b=bones[name];b.o.quaternion.copy(b.up).multiply(r).multiply(b.rest)}
 return {holder,set(fingers,wrist){for(const j of JOINTS)turn(j,fingers[j]);turn('wrist',bend.setFromAxisAngle(X,wrist))}}
}
