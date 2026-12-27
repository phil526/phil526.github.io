// Spare rounds. What is in his pockets is all there is: he takes more from the people and machines he brings
// down, by walking over it. When every gun is dry the pistol slowly charges itself, so he is never quite empty.
import * as T from 'three'
import {weapons} from './arsenal'
import {mode} from './mode'
import {perk} from './gear'

export const reserve=[0,0,0]
// Spare rounds he can carry, in magazines, and what one body is worth to each gun.
const DEEP=[4,4,4],FIND=[.34,.3,.4]
export const cap=i=>Math.round((weapons[i]?.max||0)*DEEP[i]*perk.pouch)
export const fill=()=>weapons.forEach((w,i)=>{reserve[i]=cap(i)})
// Never starts a floor with less than two magazines in hand
export const top=()=>weapons.forEach((w,i)=>{reserve[i]=Math.min(cap(i),Math.max(reserve[i],w.max*2))})
export const spare=i=>Math.floor(reserve[i])
// Fills the magazine from what is left. Returns the new count.
export function feed(i,left){const n=Math.min(weapons[i].max-left,spare(i));if(n<=0)return left;reserve[i]-=n;return left+n}
export const empty=stock=>weapons.every((w,i)=>stock[i]<1&&spare(i)<1)
// ---------------------------------------------------------------- lying about
const MANY=18,items=[],zero=new T.Matrix4().makeScale(0,0,0),m=new T.Matrix4(),turn=new T.Quaternion(),up=new T.Vector3(0,1,0),one=new T.Vector3(1,1,1),at=new T.Vector3()
let mesh,wait=0
function make(){
 const parts=[[.30,.11,.20,0,0,0,0x1a2024],[.31,.030,.205,0,.022,0,0x59e8ff],[.06,.05,.14,-.09,.075,0,0x8a949a],[.06,.05,.14,0,.075,0,0x8a949a],[.06,.05,.14,.09,.075,0,0x8a949a],[.10,.012,.206,0,-.028,0,0xffb24e]],pos=[],col=[]
 for(const [w,h,d,x,y,z,c] of parts){const g=new T.BoxGeometry(w,h,d).toNonIndexed().translate(x,y,z),k=new T.Color(c),a=g.attributes.position,n=g.attributes.normal;for(let i=0;i<a.count;i++){pos.push(a.getX(i),a.getY(i),a.getZ(i));const s=c===0x59e8ff||c===0xffb24e?1.6:.55+.45*Math.max(0,n.getY(i))+.12*n.getX(i);col.push(k.r*s,k.g*s,k.b*s)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 mesh=new T.InstancedMesh(g,new T.MeshBasicMaterial({vertexColors:true}),MANY);mesh.frustumCulled=false
}
export function resetSupplies(root){if(!mesh)make();items.length=0;for(let i=0;i<MANY;i++)mesh.setMatrixAt(i,zero);mesh.instanceMatrix.needsUpdate=true;mesh.visible=false;root.add(mesh);wait=6}
// big: a whole crate's worth, sent in for a long fight
export function drop(x,z,y=0,big=false){if(items.length>=MANY)items.shift();items.push({x:x+(Math.random()-.5)*.5,z:z+(Math.random()-.5)*.5,y,t:0,big})}
// He walks over it. ctx: p, gun, floorAt, took(words)
export function tickSupplies(dt,ctx){
 if(!mesh||!items.length&&!mesh.visible)return
 for(let i=items.length;i--;){
  const o=items[i];o.t+=dt
  if(o.t<.5||Math.hypot(o.x-ctx.p.x,o.z-ctx.p.z)>1.7)continue
  // Most of it fits what is in his hands. Full pockets leave it where it is.
  let got=0;weapons.forEach((w,k)=>{const n=w.max*FIND[k]*(k===ctx.gun?1:.5)*mode.ammo*(o.big?2.6:1),had=spare(k);reserve[k]=Math.min(cap(k),reserve[k]+n);if(k===ctx.gun)got=spare(k)-had;else got||=(spare(k)-had)*.001})
  if(!got)continue
  items.splice(i,1);ctx.took(got>=1?Math.round(got):0)
 }
 mesh.visible=items.length>0
 for(let i=0;i<MANY;i++){const o=items[i];if(o){const k=Math.min(1,o.t/.35);turn.setFromAxisAngle(up,o.t*1.3+i);mesh.setMatrixAt(i,m.compose(at.set(o.x,o.y+.16+.5*Math.sin(Math.PI*k)*(1-k*.5)+.04*Math.sin(o.t*2.6),o.z),turn,one.setScalar(o.big?1.7:1.15)))}else mesh.setMatrixAt(i,zero)}
 mesh.instanceMatrix.needsUpdate=true
}
// In a boss's room nobody else drops anything, so more is sent in while he is short of it.
export function resupply(dt,p,stock,free){
 if((wait-=dt)>0)return false
 const have=weapons.reduce((n,w,i)=>n+(stock[i]+spare(i))/(w.max*(1+DEEP[i])),0)/weapons.length
 if(have>.42||items.length>2){wait=2;return false}
 for(let k=0;k<24;k++){const a=Math.random()*6.283,r=5+Math.random()*7,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;if(free({x,z})){drop(x,z,0,true);wait=9/mode.ammo;return true}}
 wait=1;return false
}
