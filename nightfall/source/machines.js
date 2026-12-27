import * as T from 'three'
import {mode} from './mode'
import {me} from './stealth'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {glow,V} from './city'
import {weathered,STEEL} from './kit'

// Sanei's own machines: how the combat androids kept in vaults under the floor behave,
// and the camera turrets that hang from the ceiling.
const shell=weathered(new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.34}),1.5,STEEL)
const bright=new T.MeshBasicMaterial({vertexColors:true})
const white=0xe9edee,grey=0x9ea8ad,black=0x14171a,joint=0x2b3136,red=0xff2a12
export function sculpt(parent,draw){
 const layers=[[],[]]
 const add=(geo,color,x,y,z,rx=0,ry=0,rz=0,lit=false)=>{
 geo=geo.index?geo.toNonIndexed():geo
 geo.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
 const c=new T.Color(color),a=new Float32Array(geo.attributes.position.count*3)
 for(let i=0;i<a.length;i+=3)c.toArray(a,i)
 geo.setAttribute('color',new T.BufferAttribute(a,3));geo.deleteAttribute('uv');layers[+lit].push(geo)
 }
 draw({
 cap:(c,r,l,x,y,z,sx=1,sz=1,rx=0,rz=0)=>add(new T.CapsuleGeometry(r,l,5,14).scale(sx,1,sz),c,x,y,z,rx,0,rz),
 ball:(c,r,x,y,z,sx=1,sy=1,sz=1,rx=0)=>add(new T.SphereGeometry(r,18,14).scale(sx,sy,sz),c,x,y,z,rx),
 box:(c,w,h,d,x,y,z,rx=0,rz=0,lit=false)=>add(new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.28),c,x,y,z,rx,0,rz,lit),
 rod:(c,r,l,x,y,z,rx=0,rz=0,lit=false)=>add(new T.CylinderGeometry(r,r,l,14),c,x,y,z,rx,0,rz,lit),
 cone:(c,r0,r1,l,x,y,z,rx=0,rz=0,open=false,seg=20)=>add(new T.CylinderGeometry(r0,r1,l,seg,1,open),c,x,y,z,rx,0,rz),
 ring:(c,R,r,x,y,z,rx=0,rz=0,arc=Math.PI*2,lit=false)=>add(new T.TorusGeometry(R,r,8,30,arc),c,x,y,z,rx,0,rz,lit),
 hose:(c,r,pts)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),14,r,7),c,0,0,0),
 // A slab with its front corners cut away: w0 x h0 at the back, w1 x h1 at the front, l long
 wedge:(c,w0,h0,w1,h1,l,x,y,z,rx=0,rz=0,cut=.24)=>{const g=new T.CylinderGeometry(1,1,1,8,1).toNonIndexed(),p=g.attributes.position
 for(let i=0;i<p.count;i++){const a=Math.atan2(p.getX(i),p.getZ(i)),k=p.getY(i)>0?1:0,w=(k?w1:w0)/2,h=(k?h1:h0)/2,on=Math.hypot(p.getX(i),p.getZ(i))>.5,q=Math.round(a/(Math.PI/4)*1)/1
 const o=[[0,1],[1-cut,1],[1,0],[1-cut,-1],[0,-1],[cut-1,-1],[-1,0],[cut-1,1]][((q%8)+8)%8];p.setXYZ(i,on?o[0]*w:0,on?(o[1]*h):0,(k-.5)*l)}
 g.computeVertexNormals();add(g,c,x,y,z,rx,0,rz)}
 })
 layers.forEach((g,i)=>{if(g.length)parent.add(new T.Mesh(mergeGeometries(g),i?bright:shell))})
}
const group=(parent,name,x,y,z)=>{const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g}
export function resetAndroid(e,i,cabinet){
 Object.assign(e,{cabinet,dormant:true,hp:3*mode.hp,max:3*mode.hp,down:0,weight:0,lean:0,duck:0,burst:0,seed:i*1.7,alert:false,timer:1.2+i*.3,flinch:0,wake:0,strike:0,recoil:0,stun:0,phase:i,rusher:i%3!==2,weave:i,called:false,stride:0})
 e.g.rotation.set(0,0,0);e.body.rotation.set(0,0,0);e.p.set(cabinet.x,-3,cabinet.z)
 e.aura.visible=true;e.pulse.visible=false;e.g.visible=false
}
const step=new V(),look=new V()
// Rushers sprint in and strike; the others keep their distance and shoot.
export function think(e,p,seen,dt,level,move,hooks){
 e.flinch-=dt
 if(e.stun>0){e.stun-=dt;e.alert=false;return 0}
 if(e.dormant)return 0
 if(e.wake>0){
 e.wake-=dt;e.p.y=Math.max(0,e.p.y-dt*.5)
 move(e.p,Math.sin(e.cabinet.yaw)*dt*2.1,Math.cos(e.cabinet.yaw)*dt*2.1);return 2.1*dt
 }
 e.p.y=0;e.alert=seen
 const dx=p.x-e.p.x,dz=p.z-e.p.z,d=Math.hypot(dx,dz)||1
 if(e.strike>0){
 const before=e.strike;e.strike-=dt
 if(before>.16&&e.strike<=.16&&d<2.5)hooks.slam(e)
 if(e.strike<=0)e.recoil=1.05
 return 0
 }
 let speed=0
 if(e.recoil>0){e.recoil-=dt;step.set(-dx/d,0,-dz/d);speed=4.2}
 else if(!hooks.hunting(e)){return 0}
 else if(e.rusher&&d<2){e.strike=.5;return 0}
 else{
 const near=!e.rusher&&seen&&d<9
 if(near){
 const side=Math.sin(e.weave+hooks.time*1.1)>0?1:-1
 step.set(-dz/d*side-dx/d*(d<6?.8:0),0,dx/d*side-dz/d*(d<6?.8:0)).normalize();speed=3.6
 }else{
 // Straight at the player when nothing solid is in the way, else round it.
 if(seen&&d<11)step.set(dx/d,0,dz/d);else if(!level.downhill(e.p,step))step.set(dx/d,0,dz/d)
 const weave=.55*Math.sin(hooks.time*4.2+e.weave)*(d>4?1:0),a=step.x,b=step.z
 step.set(a-b*weave,0,b+a*weave).normalize();speed=e.rusher?(d<14?8.6:6):5
 }
 }
 if(e.flinch>0)speed*=.25
 if(speed>5)level.glass.crash(look.set(e.p.x,1,e.p.z),step,.55)
 const ox=e.p.x,oz=e.p.z
 move(e.p,step.x*speed*dt,step.z*speed*dt)
 return Math.hypot(e.p.x-ox,e.p.z-oz)
}

// ---------------------------------------------------------------- turrets
export function turret(){
 const g=new T.Group()
 sculpt(g,({rod,box,ball})=>{
 rod(white,.42,.16,0,.62,0);rod(joint,.34,.1,0,.5,0);rod(grey,.09,1.0,0,1.1,0)
 for(let i=0;i<8;i++){const a=i*Math.PI/4;box(grey,.08,.07,.08,Math.cos(a)*.38,.54,Math.sin(a)*.38)}
 rod(red,.345,.02,0,.445,0,0,0,true)
 // Feed cables, a warning band and the maker's status lamps round the mount.
 for(let i=0;i<12;i++)box(i%2?0xe0a21c:black,.112,.05,.012,Math.sin(i*Math.PI/6)*.421,.66,Math.cos(i*Math.PI/6)*.421)
 for(const s of [-1,1]){rod(black,.022,.62,s*.16,.98,.05,0,s*.16);rod(0x9c3a18,.014,.6,s*.2,.98,-.06,0,s*.2)}
 for(let i=0;i<3;i++)box(i?0x58f0d0:0xffa030,.03,.016,.012,-.05+i*.05,.585,.418,0,0,true)
 })
 const yoke=new T.Group();g.add(yoke)
 sculpt(yoke,({box,rod})=>{for(const s of [-1,1]){box(white,.09,.46,.2,s*.35,.24,0);rod(joint,.09,.14,s*.35,0,0,0,Math.PI/2)}box(joint,.76,.09,.22,0,.44,0)})
 const head=new T.Group();yoke.add(head)
 sculpt(head,({ball,box,rod,cone,hose,wedge})=>{
 ball(white,.29,0,0,0,1,.9,1.06);rod(black,.17,.12,0,.02,.24,Math.PI/2);rod(grey,.185,.05,0,.02,.27,Math.PI/2);rod(black,.13,.03,0,.02,.31,Math.PI/2)
 for(const s of [-1,1]){rod(joint,.05,.5,s*.13,-.21,.24,Math.PI/2);rod(black,.034,.16,s*.13,-.21,.54,Math.PI/2);rod(grey,.058,.05,s*.13,-.21,.44,Math.PI/2);box(white,.12,.12,.26,s*.13,-.2,.08)}
 box(joint,.2,.08,.3,0,-.2,.05);
 // Armour seams, bolts, cooling fins and barrel jackets.
 rod(black,.292,.008,0,0,-.03,Math.PI/2);rod(black,.262,.008,0,0,-.13,Math.PI/2)
 for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;ball(joint,.016,Math.cos(a)*.225,.02+Math.sin(a)*.205,.19)}
 for(let i=0;i<5;i++)box(joint,.3,.012,.05,0,.05+i*.035,-.29+i*.012)
 for(const s of [-1,1]){for(let i=0;i<4;i++)rod(grey,.056,.014,s*.13,-.21,.24+i*.045,Math.PI/2);box(0xffa030,.012,.012,.12,s*.196,-.2,.1,0,0,true);box(0xe0a21c,.052,.03,.06,s*.272,.06,.06)}
 box(joint,.12,.05,.14,0,.27,-.02);rod(black,.03,.05,0,.27,.07,Math.PI/2)
 // Brow plate and cheek armour, a rangefinder, ammunition boxes with belts, vented barrel shrouds and flash hiders
 wedge(white,.40,.10,.30,.05,.30,0,.215,.12,.16);wedge(0xe0a21c,.30,.012,.24,.012,.05,0,.236,.235,.16)
 for(const s of [-1,1]){
 wedge(white,.13,.30,.07,.20,.36,s*.315,-.02,.09,0,s*.10);box(joint,.02,.16,.16,s*.375,-.03,.02,0,s*.1);rod(grey,.032,.03,s*.385,-.03,.02,0,Math.PI/2);for(let i=0;i<6;i++){const a=i*Math.PI/3;rod(black,.006,.036,s*.388,-.03+Math.sin(a)*.022,.02+Math.cos(a)*.022,0,Math.PI/2)}
 box(0x39424a,.13,.17,.20,s*.30,-.27,-.10);box(0xe0a21c,.134,.022,.204,s*.30,-.215,-.10);box(black,.10,.012,.16,s*.30,-.18,-.10)
 for(let i=0;i<7;i++){const k=i/6,a=k*1.5;box(i%2?0xb98a3c:0x8d6a30,.052,.020,.030,s*(.30-.17*k),-.165+.05*Math.sin(a*2),-.07+.17*k,-.6*k)}
 rod(white,.066,.20,s*.13,-.21,.40,Math.PI/2);for(let i=0;i<6;i++)for(const a of [.6,2.1,3.7,5.2])ball(black,.013,s*.13+Math.cos(a)*.061,-.21+Math.sin(a)*.061,.325+i*.028)
 cone(grey,.044,.034,.07,s*.13,-.21,.66,Math.PI/2);for(let i=0;i<3;i++)box(black,.094,.012,.012,s*.13,-.21,.645+i*.018);rod(black,.020,.02,s*.13,-.21,.69,Math.PI/2)
 hose(black,.013,[[s*.10,.20,-.22],[s*.22,.26,-.30],[s*.33,.10,-.26],[s*.31,-.10,-.20]]);hose(0x9c3a18,.010,[[s*.06,.21,-.22],[s*.20,.32,-.24],[s*.36,.18,-.16],[s*.35,.02,-.08]])
 }
 rod(joint,.045,.09,.105,.175,.24,Math.PI/2);rod(black,.036,.012,.105,.175,.288,Math.PI/2);rod(red,.016,.006,.105,.175,.296,Math.PI/2,0,true);rod(joint,.030,.08,-.10,.18,.24,Math.PI/2);rod(0x58f0d0,.016,.006,-.10,.18,.283,Math.PI/2,0,true)
 for(let i=0;i<8;i++){const a=i*Math.PI/4;box(white,.05,.026,.05,Math.sin(a)*.178,.02+Math.cos(a)*.178,.285,0,-a)}
box(grey,.05,.16,.3,.27,.04,-.05);box(grey,.05,.16,.3,-.27,.04,-.05)
 })
 const lens=new T.Mesh(new T.SphereGeometry(.1,16,12),new T.MeshBasicMaterial({color:red}));lens.position.set(0,.02,.29);lens.scale.z=.6;head.add(lens)
 const aura=glow(head,0,.02,.42,.9,.9,red),pulse=new T.Group();pulse.position.set(0,-.21,.68);head.add(pulse);glow(pulse,0,0,0,.7,.7,0xffa040)
 // The scanning beam: a thin core in a soft wedge
 const beam=new T.Group();head.add(beam)
 const core=new T.Mesh(new T.CylinderGeometry(.011,.011,1,6,1,true).rotateX(Math.PI/2).translate(0,.02,.5),new T.MeshBasicMaterial({color:0xff2a1c,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}))
 const cone=new T.Mesh(new T.ConeGeometry(.16,1,20,1,true).rotateX(-Math.PI/2).translate(0,.02,.5),new T.MeshBasicMaterial({color:0xff1c10,transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}))
 beam.add(core,cone)
 const spot=glow(g,0,0,0,.55,.55,red)
 return {g,p:g.position,yoke,head,lens,aura,pulse,beam,spot,turret:true}
}
export function resetTurret(e,i,x,z,y=5.05){
 e.p.set(x,y,z);e.home=i%2?-.5:.5;e.g.visible=true
 Object.assign(e,{hp:4,max:4,down:0,lock:0,lost:0,timer:.6,shots:0,flinch:0,alert:false,phase:i*2.1,yawNow:0,pitchNow:.5,stun:0})
 e.beam.visible=e.aura.visible=e.spot.visible=true;e.pulse.visible=false;e.g.rotation.set(0,0,0);e.lens.material.color.set(red)
}
const aim=new V(),lensAt=new V()
// Returns 'lock' when it first spots the player and 'fire' for each shot.
export function watch(e,p,t,dt,hidden,clear,floorAt,reach){
 e.flinch-=dt
 if(e.down){
 e.down=Math.min(1,e.down+dt*1.8);e.head.rotation.x=T.MathUtils.lerp(e.pitchNow,1.25,e.down)+.05*Math.sin(t*31)*(1-e.down)
 return null
 }
 lensAt.copy(e.p);aim.subVectors(p,lensAt);const d=aim.length()
 const yawTo=Math.atan2(aim.x,aim.z),pitchTo=Math.asin(T.MathUtils.clamp(-aim.y/d,-1,1))
 const turn=a=>Math.atan2(Math.sin(a),Math.cos(a))
 const open=!hidden&&d<21&&clear(lensAt,p)
 const inCone=open&&Math.abs(turn(yawTo-e.yawNow))<.24&&Math.abs(pitchTo-e.pitchNow)<.3
 let event=null
 // The beam has to rest on him for a moment, less if he runs through it.
 if(!e.lock)e.heat=Math.max(0,Math.min(1,(e.heat||0)+dt*(inCone&&!me.grace?2.2*mode.wits*me.k:-.8)))
 if(!e.lock&&(e.heat>=1||(open&&e.flinch>0))){e.lock=.01;e.timer=.75;e.shots=3;event='lock'}
 if(e.lock){
 e.lost=open?0:e.lost+dt
 if(e.lost>2.2){e.lock=0;e.lost=0;e.heat=0}
 const k=1-Math.exp(-dt*(open?6.5:2))
 if(open){e.yawNow+=turn(yawTo-e.yawNow)*k;e.pitchNow+=(pitchTo-e.pitchNow)*k}
 e.timer-=dt
 if(open&&e.timer<=0){event='fire';e.shots--;e.timer=e.shots>0?.13:1.5;if(e.shots<=0)e.shots=4;e.flash=.07}
 }else{
 const want=Math.PI*(e.home>0?1:0)*0+1.05*Math.sin(t*.55+e.phase)+e.home*.3
 e.yawNow+=turn(want-e.yawNow)*(1-Math.exp(-dt*2.4));e.pitchNow+=(.52+.13*Math.sin(t*.8+e.phase)-e.pitchNow)*(1-Math.exp(-dt*2.4))
 }
 e.alert=!!e.lock;e.flash=Math.max(0,(e.flash||0)-dt);e.pulse.visible=e.flash>0
 e.yoke.rotation.y=e.yawNow;e.head.rotation.x=e.pitchNow
 // Beam length: whatever it lands on first
 aim.set(Math.sin(e.yawNow)*Math.cos(e.pitchNow),-Math.sin(e.pitchNow),Math.cos(e.yawNow)*Math.cos(e.pitchNow))
 // It stops short of the player's face, or the whole view would turn red.
 let len=reach(lensAt,aim);const near=lensAt.distanceTo(p)
 if(e.lock&&len>near-1.3&&near<30)len=Math.max(.3,near-1.3)
 e.beam.scale.set(e.lock?.55:1,e.lock?.55:1,len);e.spot.position.copy(aim).multiplyScalar(len-.06)
 e.beam.children[0].material.opacity=e.lock?.95:.55+.2*Math.sin(t*9)
 e.aura.scale.setScalar(e.lock?1.5+.4*Math.sin(t*24):.85)
 return event
}

// ------------------------------------------------------------ light trails
const TRAIL=150,streaks=[],m4=new T.Matrix4(),q=new T.Quaternion(),axis=new V(0,0,1),mid=new V(),dir=new V(),tint=new T.Color()
let ribbon,next=0
export function setupTrails(){
 ribbon=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false}),TRAIL)
 ribbon.frustumCulled=false
 for(let i=0;i<TRAIL;i++){streaks.push({life:0,c:new T.Color(),w:1});ribbon.setMatrixAt(i,m4.makeScale(0,0,0));ribbon.setColorAt(i,tint.set(0))}
}
export function resetTrails(root){root.add(ribbon);streaks.forEach((s,i)=>{s.life=0;ribbon.setMatrixAt(i,m4.makeScale(0,0,0))});ribbon.instanceMatrix.needsUpdate=true}
export function trail(a,b,color,width=.05,height=.05,life=.34){
 dir.subVectors(b,a);const l=dir.length();if(l<.01)return
 const s=streaks[next=(next+1)%TRAIL];s.life=s.full=life;s.c.set(color)
 mid.addVectors(a,b).multiplyScalar(.5);q.setFromUnitVectors(axis,dir.multiplyScalar(1/l))
 ribbon.setMatrixAt(next,m4.compose(mid,q,new V(width,height,l*1.06)));ribbon.instanceMatrix.needsUpdate=true
}
export function tickTrails(dt){
 streaks.forEach((s,i)=>{
 if(s.life<=0)return
 s.life-=dt;const k=Math.max(0,s.life/s.full)
 ribbon.setColorAt(i,tint.copy(s.c).multiplyScalar(k*k*.9))
 if(s.life<=0)ribbon.setMatrixAt(i,m4.makeScale(0,0,0)),ribbon.instanceMatrix.needsUpdate=true
 })
 ribbon.instanceColor.needsUpdate=true
}
