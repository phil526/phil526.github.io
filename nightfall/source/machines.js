import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {glow,V} from './city'

// Sanei's own machines: the combat androids kept in glass cabinets and the
// camera turrets that hang from the ceiling.
const shell=new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.3})
shell.onBeforeCompile=s=>{
 s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
 float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=vec3(.20,.30,.34)*edge;
 #include <opaque_fragment>`)
}
const bright=new T.MeshBasicMaterial({vertexColors:true})
const white=0xe9edee,grey=0x9ea8ad,black=0x14171a,joint=0x2b3136,red=0xff2a12
function sculpt(parent,draw){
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
 rod:(c,r,l,x,y,z,rx=0,rz=0,lit=false)=>add(new T.CylinderGeometry(r,r,l,14),c,x,y,z,rx,0,rz,lit)
 })
 layers.forEach((g,i)=>{if(g.length)parent.add(new T.Mesh(mergeGeometries(g),i?bright:shell))})
}
const group=(parent,name,x,y,z)=>{const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g}
function buildAndroid(){
 const g=new T.Group(),body=group(g,'body',0,.94,0)
 sculpt(body,({cap,ball,box,rod})=>{
 // Pelvis, segmented waist, broad white chest
 cap(white,.12,.1,0,-.01,0,1.25,.95,0,Math.PI/2);box(black,.2,.12,.2,0,-.08,0)
 for(let i=0;i<4;i++)rod(joint,.105-.006*i,.035,0,.1+i*.045,0)
 for(const s of [-1,1])rod(grey,.014,.24,s*.1,.17,.045,0,s*.12)
 ball(white,.215,0,.42,0,1.02,.92,.7);ball(white,.13,.095,.45,.085,.95,.8,.62);ball(white,.13,-.095,.45,.085,.95,.8,.62)
 box(black,.05,.2,.03,0,.42,.155);box(red,.02,.07,.02,0,.46,.17,0,0,true)
 for(const s of [-1,1]){box(black,.1,.012,.02,s*.105,.36,.148,.2,s*.25);box(grey,.07,.1,.05,s*.16,.31,.09,.2,s*.3);box(red,.05,.008,.012,s*.13,.53,.125,-.5,0,true)}
 rod(black,.055,.1,0,.63,0);for(const s of [-1,1])rod(grey,.011,.13,s*.06,.62,.02,0,s*.4)
 // Power pack
 box(joint,.26,.3,.1,0,.43,-.16);for(let i=0;i<5;i++)box(black,.2,.02,.02,0,.33+i*.05,-.215)
 for(const s of [-1,1])rod(0x59e2ff,.012,.2,s*.1,.43,-.212,0,0,true)
 // Compact shock carbine held across the chest
 box(black,.07,.1,.46,-.09,.36,.33);box(grey,.075,.05,.3,-.09,.405,.3);rod(joint,.022,.22,-.09,.375,.62,Math.PI/2)
 box(joint,.045,.14,.07,-.09,.27,.36,.15);box(red,.08,.012,.16,-.09,.36,.42,0,0,true)
 })
 const head=group(body,'head',0,.765,.02)
 sculpt(head,({ball,box,rod,cap})=>{
 ball(white,.108,0,.03,-.005,.9,1.16,1.03);ball(grey,.07,0,-.07,.025,.86,.72,1)
 box(black,.168,.05,.12,0,.035,.05);box(red,.15,.02,.03,0,.037,.1,0,0,true);box(0xffd0c0,.05,.008,.02,0,.037,.112,0,0,true)
 for(const s of [-1,1]){rod(joint,.03,.03,s*.1,.02,-.01,0,Math.PI/2);rod(grey,.018,.04,s*.105,.02,-.01,0,Math.PI/2)}
 box(grey,.02,.1,.12,0,.135,-.03,-.2);box(black,.09,.012,.02,0,-.06,.09)
 })
 const pulse=group(body,'pulse',-.09,.375,.75)
 for(const s of [-1,1]){
 const thigh=group(g,'thigh'+s,s*.114,.946,0)
 sculpt(thigh,({cap,ball,rod,box})=>{
 ball(joint,.085,0,0,0);cap(white,.082,.18,0,-.17,.008,1,1.1);box(black,.03,.2,.06,s*.07,-.17,.02);box(grey,.1,.06,.03,0,-.1,.085)
 rod(grey,.012,.2,-s*.045,-.28,-.05);ball(joint,.062,0,-.402,0);box(white,.09,.09,.05,0,-.385,.05,.15);box(red,.03,.008,.01,0,-.385,.079,0,0,true)
 })
 const shin=group(thigh,'shin'+s,0,-.402,0)
 sculpt(shin,({cap,ball,rod,box})=>{
 cap(white,.062,.2,0,-.17,.012,1,1.15);box(black,.05,.2,.03,0,-.18,-.062);rod(grey,.013,.2,0,-.3,-.03)
 ball(joint,.045,0,-.42,0);box(white,.1,.06,.2,0,-.49,.05);box(black,.105,.025,.23,0,-.52,.055);box(grey,.08,.03,.06,0,-.468,.12,.25)
 })
 const arm=group(body,'arm'+s,s*.252,.507,0);arm.rotation.x=-.43
 sculpt(arm,({cap,ball,box})=>{
 ball(white,.1,s*.01,.012,0,1,.92,1);ball(joint,.06,0,-.06,0);cap(white,.056,.13,0,-.16,0);box(black,.02,.1,.05,s*.052,-.16,0);ball(joint,.05,0,-.282,0)
 box(red,.012,.03,.05,s*.1,.02,.03,0,0,true)
 })
 const fore=group(arm,'fore'+s,0,-.282,0)
 const end=new V(s===1?.01:-.12,.292,s===1?.493:.276),v=end.sub(arm.position).sub(new V(0,-.282,0).applyQuaternion(arm.quaternion))
 const length=v.length();fore.quaternion.setFromUnitVectors(new V(0,-1,0),v.normalize().applyQuaternion(arm.quaternion.clone().invert()))
 sculpt(fore,({cap,box,ball})=>{
 cap(white,.05,length*.5,0,-length*.45,0,1,1.05);box(grey,.03,.12,.03,s*.045,-length*.4,.02);box(black,.075,.1,.07,0,-length,0)
 for(let k=0;k<4;k++)box(joint,.016,.05,.02,-.027+k*.018,-length-.05,.02,-.5)
 })
 }
 return g
}
let mould
export function android(){
 mould??=buildAndroid()
 const g=mould.clone(true),find=n=>g.getObjectByName(n)
 const body=find('body'),head=find('head'),pulse=find('pulse')
 const aura=glow(head,0,.037,.13,.3,.12,red),flash=glow(pulse,0,0,0,1,1,0xff4a20)
 flash.scale.setScalar(1)
 const shadow=new T.Mesh(new T.CircleGeometry(.385,20),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.5}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.03;g.add(shadow)
 const legs=[-1,1].map(s=>({thigh:find('thigh'+s),shin:find('shin'+s),arm:find('arm'+s),s}))
 return {g,body,head,p:g.position,legs,pulse,aura,phase:0,android:true}
}
export function resetAndroid(e,i,cabinet){
 Object.assign(e,{cabinet,dormant:true,hp:3,max:3,down:0,weight:0,lean:0,duck:0,burst:0,seed:i*1.7,alert:false,timer:1.2+i*.3,flinch:0,wake:0,strike:0,recoil:0,stun:0,phase:i,rusher:i%3!==2,weave:i})
 e.g.rotation.set(0,cabinet.x>0?-Math.PI/2:Math.PI/2,0);e.body.rotation.set(0,0,0);e.p.set(cabinet.x,.2,cabinet.z)
 e.aura.visible=true;e.pulse.visible=false;e.g.visible=true
}
const step=new V(),look=new V()
// Rushers sprint in and strike; the others keep their distance and shoot.
export function think(e,p,seen,dt,level,move,hooks){
 e.flinch-=dt
 if(e.stun>0){e.stun-=dt;e.alert=false;return 0}
 if(e.dormant)return 0
 if(e.wake>0){
 e.wake-=dt;e.p.y=Math.max(0,e.p.y-dt*.5)
 const s=-Math.sign(e.cabinet.x);move(e.p,s*dt*2.3,0);return 2.3*dt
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
 })
 const yoke=new T.Group();g.add(yoke)
 sculpt(yoke,({box,rod})=>{for(const s of [-1,1]){box(white,.09,.46,.2,s*.35,.24,0);rod(joint,.09,.14,s*.35,0,0,0,Math.PI/2)}box(joint,.76,.09,.22,0,.44,0)})
 const head=new T.Group();yoke.add(head)
 sculpt(head,({ball,box,rod})=>{
 ball(white,.29,0,0,0,1,.9,1.06);rod(black,.17,.12,0,.02,.24,Math.PI/2);rod(grey,.185,.05,0,.02,.27,Math.PI/2);rod(black,.13,.03,0,.02,.31,Math.PI/2)
 for(const s of [-1,1]){rod(joint,.05,.5,s*.13,-.21,.24,Math.PI/2);rod(black,.034,.16,s*.13,-.21,.54,Math.PI/2);rod(grey,.058,.05,s*.13,-.21,.44,Math.PI/2);box(white,.12,.12,.26,s*.13,-.2,.08)}
 box(joint,.2,.08,.3,0,-.2,.05);box(grey,.05,.16,.3,.27,.04,-.05);box(grey,.05,.16,.3,-.27,.04,-.05)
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
export function resetTurret(e,i,x,z){
 e.p.set(x,5.05,z);e.home=i%2?-.5:.5;e.g.visible=true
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
 if(!e.lock&&(inCone||(open&&e.flinch>0))){e.lock=.01;e.timer=.75;e.shots=3;event='lock'}
 if(e.lock){
 e.lost=open?0:e.lost+dt
 if(e.lost>2.2){e.lock=0;e.lost=0}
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
