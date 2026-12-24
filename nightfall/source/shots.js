import * as T from 'three'
import {glow,V} from './city'

// Player fire you can see: cyan bolts, gold sparks, cooling scorch marks and
// chips of armour. One roaming light throws the colour onto the scene.
const bolts=[],scorches=[],chips=[],sparks=[],SPARKS=170,CHIPS=36,SCORCH=26
const axis=new V(0,0,1),tmp=new V(),hitPoint=new V(),ray=new T.Ray(),m4=new T.Matrix4(),q=new T.Quaternion(),one=new V(1,1,1),zero=new T.Matrix4().makeScale(0,0,0)
let fadeRate=11,light,points,shard,parent,cursor=0,chipCursor=0,scorchCursor=0,scorchMap
const lightAt=new V()
function burnMap(){
 const c=document.createElement('canvas');c.width=c.height=64
 const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31)
 r.addColorStop(0,'#fff');r.addColorStop(.28,'#ffffffd0');r.addColorStop(.6,'#ffffff55');r.addColorStop(1,'#fff0')
 g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)
}
export function setupShots(cam){
 light=new T.PointLight(0x49e8ff,0,9,1.8);cam.add(light)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(new Float32Array(SPARKS*3).fill(-99),3))
 geo.setAttribute('color',new T.BufferAttribute(new Float32Array(SPARKS*3),3))
 points=new T.Points(geo,new T.PointsMaterial({size:.05,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 points.frustumCulled=false
 for(let i=0;i<SPARKS;i++)sparks.push({p:new V(0,-99,0),v:new V(),life:0})
 shard=new T.InstancedMesh(new T.BoxGeometry(.055,.018,.04),new T.MeshStandardMaterial({color:0x3b4147,metalness:.8,roughness:.4}),CHIPS)
 shard.frustumCulled=false
 for(let i=0;i<CHIPS;i++){chips.push({p:new V(),v:new V(),r:new V(),a:new T.Euler(),life:0});shard.setMatrixAt(i,zero)}
 scorchMap=burnMap()
}
export function resetShots(root){
 parent=root;root.add(points,shard)
 for(const b of bolts){b.visible=false;b.removeFromParent()}
 for(const s of scorches){s.visible=false;s.removeFromParent()}
 for(const s of sparks){s.life=0;s.p.y=-99}
 chips.forEach((c,i)=>{c.life=0;shard.setMatrixAt(i,zero)});shard.instanceMatrix.needsUpdate=true
 if(light)light.intensity=0
}
function newBolt(){
 const g=new T.Group(),add=(r,l,color,opacity)=>g.add(new T.Mesh(new T.CylinderGeometry(r,r*.25,l,8).rotateX(Math.PI/2).translate(0,0,-l/2),new T.MeshBasicMaterial({color,transparent:true,opacity,blending:T.AdditiveBlending,depthWrite:false})))
 add(.012,1.5,0xe8ffff,1);add(.034,1.9,0x22d5ff,.55)
 g.halo=glow(g,0,0,-.1,.5,.5,0x3fe4ff);bolts.push(g);return g
}
export function burst(at,normal,count,speed=3.4,color=0xffc254){
 const c=new T.Color(color)
 for(let i=0;i<count;i++){
 const s=sparks[cursor=(cursor+1)%SPARKS]
 s.p.copy(at);s.life=s.full=.22+Math.random()*.4;s.c=c
 s.v.set(Math.random()-.5,Math.random()-.25,Math.random()-.5).multiplyScalar(speed*1.5).addScaledVector(normal,speed*(.3+Math.random()*.8))
 }
}
export function chip(at,normal,count=4){
 for(let i=0;i<count;i++){
 const c=chips[chipCursor=(chipCursor+1)%CHIPS]
 c.p.copy(at);c.life=1.6;c.a.set(Math.random()*6,Math.random()*6,0)
 c.v.set(Math.random()-.5,.6+Math.random(),Math.random()-.5).multiplyScalar(2.6).addScaledVector(normal,1.6)
 c.r.set(Math.random()*16-8,Math.random()*16-8,0)
 }
}
export function scorch(at,normal,size){
 let s=scorches[scorchCursor%SCORCH]
 if(!s){s=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:scorchMap,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));scorches.push(s)}
 scorchCursor++
 parent.add(s);s.visible=true;s.age=0;s.position.copy(at).addScaledVector(normal,.012);s.quaternion.setFromUnitVectors(axis,normal);s.scale.setScalar(size)
}
// Distance and surface normal of the first solid thing along a ray.
export function strikeAt(from,dir,walls,ceiling){
 let best=60;const normal=new V(0,0,0)
 ray.set(from,dir)
 for(const w of walls){
 if(w.glass||w.containsPoint(from)||!ray.intersectBox(w,hitPoint))continue
 const d=hitPoint.distanceTo(from)
 if(d>=best)continue
 best=d
 const e=.004
 normal.set(hitPoint.x<w.min.x+e?-1:hitPoint.x>w.max.x-e?1:0,hitPoint.y>w.max.y-e?1:0,hitPoint.z<w.min.z+e?-1:hitPoint.z>w.max.z-e?1:0)
 if(normal.lengthSq()>1)normal.set(normal.x,0,normal.x?0:normal.z)
 }
 if(dir.y<-.001){const d=-from.y/dir.y;if(d<best){best=d;normal.set(0,1,0)}}
 if(ceiling&&dir.y>.001){const d=(ceiling-from.y)/dir.y;if(d<best){best=d;normal.set(0,-1,0)}}
 return {distance:best,normal,solid:best<60&&normal.lengthSq()>0}
}
// from: muzzle. to: where the hit test ended. surface: normal, or null for open air.
export function fireBolt(from,to,surface,enemy,power=1,hot=false){
 const b=bolts.find(o=>!o.visible)||newBolt()
 parent.add(b);b.visible=true
 b.position.copy(from);b.dir=new V().subVectors(to,from);b.left=b.dir.length();b.dir.normalize()
 b.quaternion.setFromUnitVectors(axis,b.dir)
 b.scale.set(power*1.15,power*1.15,power>1?1.5:1);b.to=to.clone();b.surface=surface;b.enemy=enemy;b.power=power
 b.halo.scale.setScalar(.5*power);b.hot=hot
 b.children[1].material.color.set(hot?0xff7a22:0x22d5ff);b.halo.material.color.set(hot?0xff9a40:0x3fe4ff)
 flare(from,power>1?26:9,hot?0xffa050:0x49e8ff)
}
// fade: how quickly the light dies. Bolts never dim a running explosion.
export function flare(at,strength,color=0x49e8ff,fade=11,reach=9){
 if(light.intensity>strength*1.2)return
 lightAt.copy(at);light.color.set(color);light.intensity=strength;light.distance=reach;fadeRate=fade
}
export function tickShots(dt,cam){
 for(const b of bolts){
 if(!b.visible)continue
 const step=Math.min(b.left,dt*115)
 b.position.addScaledVector(b.dir,step);b.left-=step
 flare(b.position,b.power>1?22:8,b.hot?0xff9a48:0x49e8ff)
 if(b.left>0)continue
 b.visible=false
 const n=b.surface||tmp.copy(b.dir).negate().clone()
 if(b.enemy){burst(b.to,n,b.power>1?26:10,3.2);chip(b.to,n,b.power>1?9:3)}
 else if(b.surface){burst(b.to,n,b.power>1?24:7,2.6);scorch(b.to,n,b.power>1?.62:.24)}
 else continue
 flare(b.to.clone().addScaledVector(n,.25),b.power>1?30:11,b.enemy||b.hot?0xffc060:0x49e8ff)
 }
 light.intensity*=Math.exp(-dt*fadeRate);if(light.intensity<.02)light.intensity=0
 // The light rides on the camera so every floor shares it.
 light.position.copy(cam.worldToLocal(parent.localToWorld(tmp.copy(lightAt))))
 const pos=points.geometry.attributes.position,col=points.geometry.attributes.color
 sparks.forEach((s,i)=>{
 if(s.life<=0){if(s.p.y>-90){s.p.y=-99;pos.setXYZ(i,0,-99,0)}return}
 s.life-=dt;s.v.y-=dt*9;s.p.addScaledVector(s.v,dt)
 if(s.p.y<.02){s.p.y=.02;s.v.y*=-.4}
 const k=Math.max(0,s.life/s.full)
 pos.setXYZ(i,s.p.x,s.p.y,s.p.z);col.setXYZ(i,s.c.r*k*1.6,s.c.g*k*1.4,s.c.b*k)
 })
 pos.needsUpdate=col.needsUpdate=true
 let moved=false
 chips.forEach((c,i)=>{
 if(c.life<=0)return
 moved=true;c.life-=dt;c.v.y-=dt*11;c.p.addScaledVector(c.v,dt)
 if(c.p.y<.02){c.p.y=.02;c.v.multiplyScalar(.45);c.v.y=Math.abs(c.v.y)*.5;c.r.multiplyScalar(.5)}
 c.a.x+=c.r.x*dt;c.a.y+=c.r.y*dt
 shard.setMatrixAt(i,c.life<=0?zero:m4.compose(c.p,q.setFromEuler(c.a),one))
 })
 if(moved)shard.instanceMatrix.needsUpdate=true
 for(const s of scorches){
 if(!s.visible)continue
 s.age+=dt
 const hot=Math.exp(-s.age*1.5)
 s.material.color.setRGB(.03+hot*1.5,.03+hot*.62,.035+hot*.14);s.material.opacity=.88*Math.max(0,1-Math.max(0,s.age-9)/4)
 if(s.age>13)s.visible=false
 }
}
