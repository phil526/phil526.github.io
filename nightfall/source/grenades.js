import * as T from 'three'
import {glow,V} from './city'
import {chip,flare,scorch} from './shots'
import {burst} from './sparks'

// Frag and shock grenades. Both arc, bounce and break glass on the way; the
// frag throws fire and shrapnel, the shock grenade throws lightning.
const live=[],flames=[],smoke=[],rings=[],arcs=[],ARCS=150
const up=new V(0,1,0),axis=new V(0,0,1),tmp=new V(),m4=new T.Matrix4(),q=new T.Quaternion(),none=new T.Matrix4().makeScale(0,0,0)
export const wave={value:new T.Vector4(0,0,0,0)} // screen x, y, radius, strength
const centre=new V();let waveAge=9,hard=1,lightning,root,storms=[]
function puffMap(hard){
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');let s=hard?5:23
 const r=()=>(s=(s*16807)%2147483647)/2147483647
 for(let i=0;i<46;i++){
 const a=r()*7,d=r()*34,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,k=8+r()*22,b=g.createRadialGradient(x,y,0,x,y,k)
 b.addColorStop(0,`rgba(255,255,255,${hard?.34:.2})`);b.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=b;g.fillRect(x-k,y-k,2*k,2*k)
 }
 return new T.CanvasTexture(c)
}
export function model(shock){
 const g=new T.Group(),std=(c,m,r)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r}),led=new T.MeshBasicMaterial({color:shock?0x5fe9ff:0xff5a20})
 const add=(geo,mat,y=0,x=0,z=0)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o}
 if(shock){add(new T.SphereGeometry(.052,18,14),std(0xdfe7ea,.3,.3));add(new T.TorusGeometry(.053,.009,8,24).rotateX(Math.PI/2),led);add(new T.CylinderGeometry(.02,.026,.03,12),std(0x20262a,.7,.4),.055)}
 else{add(new T.CylinderGeometry(.036,.036,.085,12),std(0x33393d,.7,.42));for(const y of [-.03,0,.03])add(new T.CylinderGeometry(.038,.038,.006,12),led,y);add(new T.CylinderGeometry(.022,.03,.03,10),std(0x8d979c,.9,.3),.055)}
 g.halo=glow(g,0,0,0,.42,.42,shock?0x5fe9ff:0xff6a28);return g
}
export function setupGrenades(){
 const fire=puffMap(true),fog=puffMap(false)
 for(let i=0;i<34;i++){const s=new T.Sprite(new T.SpriteMaterial({map:fire,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));s.visible=false;s.v=new V();flames.push(s)}
 for(let i=0;i<30;i++){const s=new T.Sprite(new T.SpriteMaterial({map:fog,transparent:true,depthWrite:false,color:0x2b2c2e}));s.visible=false;s.v=new V();smoke.push(s)}
 for(let i=0;i<4;i++){const r=new T.Mesh(new T.RingGeometry(.86,1,64),new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));r.rotation.x=-Math.PI/2;r.visible=false;rings.push(r)}
 lightning=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0xb8f6ff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),ARCS)
 lightning.frustumCulled=false;for(let i=0;i<ARCS;i++)lightning.setMatrixAt(i,none)
}
export function resetGrenades(r){
 root=r;root.add(lightning);for(const s of [...flames,...smoke,...rings]){s.visible=false;root.add(s)}
 for(const g of live)g.removeFromParent();live.length=0;storms.length=0;waveAge=9;wave.value.w=0
 for(let i=0;i<ARCS;i++)lightning.setMatrixAt(i,none);lightning.instanceMatrix.needsUpdate=true
}
export function toss(from,dir,carry,shock){
 const g=model(shock);g.position.copy(from);g.v=dir.clone().multiplyScalar(17).add(carry);g.v.y+=3.4;g.fuse=shock?2.4:1.7;g.shock=shock;g.hops=0
 g.w=new V(Math.random()*9,Math.random()*5,Math.random()*9);root.add(g);live.push(g)
}
// One of theirs, lobbed so that it comes down at `to`. It lies there long enough for him to get away.
export function hurl(from,to){
 const g=model(false),far=Math.hypot(to.x-from.x,to.z-from.z),t=T.MathUtils.clamp(far/11.5,.75,1.5)
 g.position.copy(from);g.v=new V((to.x-from.x)/t,(to.y+.05-from.y)/t+7.5*t,(to.z-from.z)/t);g.fuse=t+1.35;g.foe=true;g.hops=0;g.halo.material.color.set(0xff2a20)
 g.w=new V(Math.random()*9,Math.random()*5,Math.random()*9);root.add(g);live.push(g);return g
}
// The nearest of theirs that could hurt him, if there is one.
export function danger(p,reach=7.5){
 let best=null,near=reach;for(const g of live)if(g.foe){const d=Math.hypot(g.position.x-p.x,g.position.z-p.z);if(d<near&&Math.abs(g.position.y-p.y)<4){near=d;best=g}}
 return best&&{x:best.position.x,z:best.position.z,far:near,fuse:best.fuse}
}
let n1=0,n2=0,n3=0
function puff(list,i,at,spread,speed,size,life,grow){
 const s=list[i%list.length];s.visible=true;s.position.copy(at).add(tmp.set((Math.random()-.5)*spread,Math.random()*spread*.6,(Math.random()-.5)*spread))
 s.v.set(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize().multiplyScalar(speed*(.4+Math.random()));s.size=size*(.6+Math.random()*.8);s.age=0;s.life=life*(.7+Math.random()*.6);s.grow=grow;s.material.rotation=Math.random()*6;s.spin=(Math.random()-.5)*2.4
}
function ringAt(at,color,size,life){const r=rings[n3++%rings.length];r.visible=true;r.position.set(at.x,.05,at.z);r.material.color.set(color);r.base=r.material.color.clone();r.size=size;r.age=0;r.life=life}
function shockwave(at,slow=1){centre.copy(at);waveAge=0;hard=slow}
// A punch bends the air the same way, only harder, and hangs there while time stands still.
export const ripple=at=>shockwave(at,1.5)
// k: how big, 1 for a grenade. ringed: whether a ring of light runs out from it.
export function blast(at,k=1,ringed=true){
 for(let i=0;i<15*k;i++)puff(flames,n1++,at,.8,6.5,1.7,.42,2.6)
 for(let i=0;i<13*k;i++)puff(smoke,n2++,at,1.2,2.6,1.5,2.1,2.3)
 if(ringed){ringAt(at,0xffa04a,7,.42);shockwave(at)}
 burst(at,up,58*k,9.5,0xffb648);burst(at,up,24*k,5,0xfff0c8);chip(at,up,20*k)
 flare(tmp.copy(at).setY(at.y+.7).clone(),260,0xffa050,5.5,22);if(at.y<1.2)scorch(new V(at.x,0,at.z),up,3.1)
}
// What the Source left in his arm, let go: a violet ring that runs out along the floor.
export function shed(at){
 ringAt(at,0xb06aff,10,.62);ringAt(at,0xe6ccff,7,.42);ringAt(at,0x7a5cff,4.6,.3);shockwave(at,1.8)
 burst(at,up,60,9,0xc79aff);flare(tmp.copy(at).setY(at.y+.9).clone(),190,0xa45cff,4,20);storms.push({at:at.clone().setY(.4),left:.5,next:0,targets:[]})
}
export function shock(at,targets){
 ringAt(at,0x59e2ff,8,.5);ringAt(at,0xcffaff,5,.34);shockwave(at)
 for(let i=0;i<5;i++)puff(flames,n1++,at,.3,1.5,1.6,.3,1.8)
 for(const s of flames.slice())if(s.age===0)s.cold=true
 burst(at,up,46,6.5,0x7feaff);flare(tmp.copy(at).setY(at.y+.6).clone(),200,0x5fdcff,4,20)
 storms.push({at:at.clone().setY(at.y+.35),left:.95,next:0,targets})
}
export function stunned(e){storms.push({at:e,left:.75,next:0,body:true})}
const A=new V(),B=new V(),C=new V()
let used=0
function segment(a,b,w){if(used>=ARCS)return;C.subVectors(b,a);const l=C.length();if(l<.001)return;q.setFromUnitVectors(axis,C.multiplyScalar(1/l));lightning.setMatrixAt(used++,m4.compose(tmp.addVectors(a,b).multiplyScalar(.5),q,new V(w,w,l)))}
function strike(from,to,w=.028,kinks=7,rough=.32){
 A.copy(from);const size=from.distanceTo(to)
 for(let i=1;i<=kinks;i++){
 B.lerpVectors(from,to,i/kinks);if(i<kinks)B.add(tmp.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(rough*Math.min(1.6,size)*.7))
 segment(A,B,w);A.copy(B)
 }
}
const ray=new T.Ray(),hit=new V(),nrm=new V()
// hooks: walls, height(x,z), touching(p) -> an enemy is there, smash(from,dir,len), boom(g)
export function tickGrenades(dt,cam,hooks){
 for(let i=live.length-1;i>=0;i--){
 const g=live[i];g.fuse-=dt;g.v.y-=15*dt
 let len=g.v.length()*dt;nrm.copy(g.v).normalize()
 hooks.smash(g.position,nrm,len+.08)
 ray.set(g.position,nrm);let best=null,near=len+.06
 for(const w of hooks.walls){if(w.glass||w.containsPoint(g.position)||!ray.intersectBox(w,hit))continue;const d=hit.distanceTo(g.position);if(d<near){near=d;best=w;tmp.copy(hit)}}
 if(best){
 const e=.01,h=tmp.clone();g.position.copy(h).addScaledVector(nrm,-.05);g.hops++
 if(h.y>best.max.y-e){g.v.y=Math.abs(g.v.y)*.34;g.v.x*=.6;g.v.z*=.6}
 else if(h.x<best.min.x+e||h.x>best.max.x-e)g.v.x*=-.42;else g.v.z*=-.42
 hooks.clink(g)
 }else g.position.addScaledVector(g.v,dt)
 const floor=hooks.height(g.position.x,g.position.z)+.05
 if(g.position.y<floor){g.position.y=floor;if(Math.abs(g.v.y)>1.6)hooks.clink(g);g.v.y=Math.abs(g.v.y)*.34;g.v.x*=.62;g.v.z*=.62;g.hops++}
 g.rotation.x+=g.w.x*dt;g.rotation.z+=g.w.z*dt;g.halo.scale.setScalar(.3+.25*Math.abs(Math.sin(g.fuse*14)))
 if(g.fuse<=0||!g.foe&&hooks.touching(g.position)||(g.shock&&g.hops>0&&g.fuse<2.05)){live.splice(i,1);g.removeFromParent();hooks.boom(g)}
 }
 for(const s of flames){
 if(!s.visible)continue
 s.age+=dt;const k=s.age/s.life;if(k>=1){s.visible=false;s.cold=false;continue}
 s.position.addScaledVector(s.v,dt*(1-k*.8));s.scale.setScalar(s.size*(1+k*s.grow*.5));s.material.rotation+=s.spin*dt
 const f=(1-k)*(1-k);if(s.cold)s.material.color.setRGB(.5*f,1.3*f,1.8*f);else s.material.color.setRGB(2.4*f,(1.35-k*.9)*f*1.25,(.62-k*.6)*f)
 }
 for(const s of smoke){
 if(!s.visible)continue
 s.age+=dt;const k=s.age/s.life;if(k>=1){s.visible=false;continue}
 s.v.multiplyScalar(Math.exp(-dt*2.2));s.v.y+=dt*.75;s.position.addScaledVector(s.v,dt);s.scale.setScalar(s.size*(1+k*s.grow));s.material.rotation+=s.spin*dt*.3
 const heat=Math.max(0,1-s.age*3.4);s.material.color.setRGB(.13+heat*.7,.125+heat*.26,.125+heat*.06);s.material.opacity=.62*Math.min(1,k*9)*(1-k)
 }
 for(const r of rings){
 if(!r.visible)continue
 r.age+=dt;const k=r.age/r.life;if(k>=1){r.visible=false;continue}
 r.scale.setScalar(.2+r.size*(1-(1-k)**2.4));r.material.color.copy(r.base).multiplyScalar((1-k)**1.6*1.5)
 }
 // Lightning is redrawn about thirty times a second
 let redraw=storms.length>0||used>0
 if(redraw){
 used=0
 for(let i=storms.length-1;i>=0;i--){
 const s=storms[i];s.left-=dt;if(s.left<=0){storms.splice(i,1);continue}
 if(s.body){const c=s.at.p;for(let k=0;k<3;k++){const h=s.at.drone||s.at.turret?0:.2+Math.random()*1.4;strike(hit.set(c.x+(Math.random()-.5)*.6,c.y+h,c.z+(Math.random()-.5)*.6).clone(),nrm.set(c.x+(Math.random()-.5)*.8,c.y+h+(Math.random()-.5)*.8,c.z+(Math.random()-.5)*.8).clone(),.014,4,.5)};continue}
 for(const e of s.targets)if(Math.random()<.8)strike(s.at,hit.set(e.p.x,e.p.y+(e.drone||e.turret?0:1.1),e.p.z).clone(),.03,8,.34)
 for(let k=0;k<7;k++){const a=Math.random()*6.3,r=1.2+Math.random()*4.4;strike(s.at,hit.set(s.at.x+Math.cos(a)*r,.04+Math.random()*.9,s.at.z+Math.sin(a)*r).clone(),.018,6,.4)}
 }
 for(let i=used;i<ARCS;i++)lightning.setMatrixAt(i,none)
 lightning.instanceMatrix.needsUpdate=true
 }
 // Pressure wave bends the picture as it passes
 waveAge+=dt
 if(waveAge<.55){
 root.localToWorld(tmp.copy(centre));const d=tmp.distanceTo(cam.getWorldPosition(hit));tmp.project(cam)
 wave.value.set(tmp.x,tmp.y,hard>1?.42+waveAge*11:waveAge*26/Math.max(3,d),tmp.z<1?hard*(1-waveAge/.55)*Math.min(1,9/d):0)
 }else wave.value.w=0
}
