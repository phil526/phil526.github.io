import * as T from 'three'
import {V} from './city'
import {drive} from './drive'
import {marks} from './duel'
import {blast,ripple,stunned} from './grenades'
import {chip,flare,scorch} from './shots'
import {burst,fork,puff} from './sparks'
import {spider,load,SIZE,HANG,HOME} from './spider'
import {shed as scraps} from './gore'
import {fumes,lasers} from './wreck'

// The last thing between him and the street: TETSUGUMO, the iron spider (its body is in spider.js). It hangs
// asleep from the hangar's crane until he walks in, and comes down in a scene of its own (descent.js).
// It has seven ways to hurt him. Each has a colour, a name under its health bar with a strip that fills up, a
// beep that quickens and a mark on the floor, and each can be stepped out of, jumped or hidden from. The gun and
// the charge overheat it, and while it vents, the reactor at its back is the place to hit. His fist, the blast in
// his arm and a shock grenade take its legs away: it goes over, lies there open, and has to get itself up again.
export const NAME='TETSUGUMO',KANJI='鉄蜘蛛',HP=300
const STAND=3.7,LOW=2.65,DOWN=1.24,AREA=[-6.8,6.8,-29.2,-8.5]
const STAGES=[
 {pace:1,rest:.95,menu:['gun','stomp','rockets','sweep','gun','charge']},
 {pace:1.13,rest:.75,menu:['arc','charge','rockets','stomp','gun','sweep','charge']},
 {pace:1.3,rest:.45,menu:['charge','arc','gun','sweep','rockets','charge','arc','stomp']}]
// What each says about itself: the name, what to do about it, and its colour.
const TELL={
 gun:['MAIN GUN','Take cover',0xff2a18],stomp:['CLAW','Move out of the ring',0xff8a18],sweep:['LEG SWEEP','Jump it or back off',0xffa21c],slam:['BELLY SLAM','Get out from under it',0xff6a10],
 rockets:['ROCKETS','Keep moving, watch the rings',0xffcf30],charge:['CHARGE','Get off the lane',0xff1c30],arc:['ARC','Stand between the lines',0x7f8cff]}
// Where the damage shows, in the order it comes: a place on the body and which way it spits.
const WOUNDS=[[.95,.18,.7,1,.2,.2],[-1,.22,-.6,-1,.3,-.2],[.45,.6,-.95,.2,1,-.3],[-.55,.42,1.15,-.3,.5,1],[.15,-.5,.2,0,-1,0]]
const {clamp,damp,lerp,smoothstep}=T.MathUtils,turnTo=x=>Math.atan2(Math.sin(x),Math.cos(x)),up=new V(0,1,0),rand=k=>(Math.random()-.5)*k
const a=new V(),b=new V(),c=new V(),ray=new T.Ray(),color=new T.Color(),VIOLET=0x9aa4ff

// Where its beams leave the face: two eyes in the middle, then outwards.
const EYES=[[.20,.08,1.93],[-.20,.08,1.93],[.35,.13,1.85],[-.35,.13,1.85],[.57,.09,1.74],[-.57,.09,1.74]]
const PLATE=0,SHARD=1,CABLE=4,GEAR=5,STRUT=6,BONE=0xa8a294
// ctx: enemies, player, clear, move, wound, knock, slow, kick, say, sound(key,at,gain,rate), life(n), over(), music(), done()
export function walker(level,ctx,renderer){
 const root=level.root,rig=spider(root,renderer),{G,body,head,spin,plate,legs,pulse,mat,glow,dark,mark,guards}=rig,fx=marks(root),wave_=fx.wave,fume=fumes(root),scan=lasers(root),eyes_=EYES.map(()=>new V())
 const e={boss:true,walker:true,name:NAME,g:G,p:new V(),hp:0,max:HP,down:0,flinch:0,duck:0,alert:true,timer:2,power:5,stun:0,look:null,pulse,aura:new T.Object3D(),head:new T.Object3D(),memory:9}
 const shells=[...Array(6)].map(()=>{const m=new T.Mesh(new T.CylinderGeometry(.06,.09,.5,10),new T.MeshBasicMaterial({color:0xffb070})),r=new T.Mesh(new T.RingGeometry(.9,1,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffb020,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));m.visible=r.visible=false;m.frustumCulled=r.frustumCulled=false;root.add(m,r);return {m,r,from:new V(),to:new V(),t:0,live:false,over:0}})
 const beam=new T.Mesh(new T.CylinderGeometry(.008,.008,1,5).translate(0,.5,0),new T.MeshBasicMaterial({color:0xff2a14,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));beam.visible=false;beam.frustumCulled=false;root.add(beam)
 let phase='quiet',act='',t=0,left=0,stage=0,step=0,high=HANG,want=HANG,sink=0,yaw=0,pitch=0,aim=0,heat=0,spinV=0,hot=0,wave=null,waveR=0,lit=0,hit=false,taught=false,leg=null,shots=0,since=0,coverHP=0,steamed=0,time=0
 // The hull is a weight on springs: lean and roll have a speed of their own, so blows and footfalls run through it
 let lean=0,leanV=0,roll=0,rollV=0,leanTo=0,rollTo=0
 let side=1,beat=0,anger=0,warned='',warnK=0,bite=0,armed=0,poise=0,flick=1,bounce=0,gape=0
 const dir=new V(),goal=new V(),push=new V(),pain=WOUNDS.map(()=>Math.random()),fuming=WOUNDS.map(()=>0)
 const go=(n,s=0)=>{act=n;t=0;left=s;hit=false},S=()=>STAGES[stage]
 const facing=()=>dir.set(Math.sin(yaw),0,Math.cos(yaw)),calm=()=>{mark.hide();fx.line.visible=fx.ring.visible=beam.visible=false;warned='';warnK=0}
 const rest=(s=S().rest)=>{calm();go('rest',s)}
 const thump=(at,k)=>{k*=Math.max(0,1-Math.hypot(at.x-ctx.player.x,at.z-ctx.player.z)/22);ctx.kick(k);if(k>.5)ctx.quake(k*.55)}
 // How far a warning has got. The beeps close up as it comes.
 function warn(n,k,dt){
  warned=n;warnK=clamp(k,0,1);mat.u.tone.value.set(TELL[n][2]);anger=damp(anger,1,10,dt)
  if((beat-=dt)<0&&k<1){beat=lerp(.30,.085,warnK);ctx.sound('walkerBeep',e.p,.5+.4*warnK,1+.28*warnK)}
 }
 const show=(kind,at,turn,k,size)=>mark.show(kind,at,turn,k,time,size,color.set(TELL[warned||'gun'][2]))
 // What is under a foot: the floor, or the top of a crate low enough to step on.
 const ground=(x,z)=>{let y=0;for(const w of level.walls)if(!w.glass&&w.max.y<1.6&&w.max.y>y&&x>w.min.x-.2&&x<w.max.x+.2&&z>w.min.z-.2&&z<w.max.z+.2)y=w.max.y;return y}
 const homeOf=(l,out=1)=>{const s=Math.sin(yaw),k=Math.cos(yaw),x=l.sx*3.5*out,z=l.sz*3.4*out;return a.set(e.p.x+x*k+z*s,0,e.p.z-x*s+z*k)}
 function vent(s){calm();go('vent',s);want=LOW;ctx.sound('walkerVent',e.p,1);steamed=0;if(!taught){taught=true;ctx.say('OVERHEATED  //  Get behind it, hit the reactor',4)}}
 // ---------------------------------------------------------------- what it does, and how each starts
 function next(p,ask){
  calm();leg=null;beat=0
  const m=S().menu,d=Math.hypot(p.x-e.p.x,p.z-e.p.z);let n=ask||m[step++%m.length]
  if(!ask){if(d<2.5)n='slam';else if(d<5.4&&!/stomp|sweep/.test(n)&&Math.random()<.7)n=step%2?'sweep':'stomp';else if(d>8&&/stomp|sweep/.test(n))n=['rockets','gun','arc'][step%(stage?3:2)]}
  const s=S().pace
  if(n==='gun'){go('spin',1.25/s);ctx.sound('walkerSpin',e.p,1)}
  else if(n==='stomp')stomp(p,stage?2:1)
  else if(n==='rockets'){go('rockets',.95/s);shots=0;ctx.sound('sentryLock',e.p,.8)}
  else if(n==='sweep'){facing();side=dir.x*(p.z-e.p.z)-dir.z*(p.x-e.p.x)>0?-1:1;leg=legs.find(l=>l.sz>0&&l.sx===side);go('coil',1.1/s);leg.from.copy(leg.at);ctx.sound('walkerGroan',e.p,.9,1.2)}
  else if(n==='slam'){go('rear',1.15/s);want=5.5;ctx.sound('walkerGroan',e.p,1)}
  else if(n==='arc'){go('anchor',1.35/s);want=2.5;ctx.sound('walkerArc',e.p,.9)}
  else{go('brace',1.5/s);want=2.4;shots=0;ctx.sound('android',e.p,1,.6)}
 }
 function stomp(p,more){
  // The front leg nearest to him goes up; the ring shows where it comes down.
  leg=legs.slice().sort((q,w)=>q.at.distanceTo(p)-w.at.distanceTo(p))[0];go('raise',1/S().pace);shots=more;leg.from.copy(leg.at);goal.copy(p).setY(0);ctx.sound('walkerGroan',e.p,.7,1.5)
 }
 // A weight coming down: dust, sparks along the floor, a ring to jump.
 function shockwave(at,big,ringed=true){
  thump(at,big?3.4:2);ctx.sound(big?'walkerSlam':'walkerStep',at,1.3,big?1:.85);if(!big)ctx.sound('frag',at,.5);if(ringed){wave=at.clone();waveR=.6}
  for(let i=0;i<(big?11:6);i++){const h=i*.57+Math.random();puff(b.set(at.x+Math.cos(h)*(big?2.2:.8),.2,at.z+Math.sin(h)*(big?2.2:.8)),big?2.4:1.4,big?2:1.5,0x6a665e)}
  for(let i=0;i<(big?6:2);i++){const h=Math.random()*6.3;burst(b.set(at.x+Math.cos(h)*(big?1.7:.3),.12,at.z+Math.sin(h)*(big?1.7:.3)),c.set(Math.cos(h),.35,Math.sin(h)),17,8,0xffa850)}
  chip(b.set(at.x,.2,at.z),up,big?20:10);scorch(b.set(at.x,at.y||0,at.z),up,big?4:2.2);flare(new V(at.x,.9,at.z),(big?150:90)*clamp(Math.hypot(at.x-ctx.player.x,at.z-ctx.player.z)/9,.12,1),0xffa060,6,16);if(phase!=='dying')ripple(new V(at.x,.4,at.z))
 }
 function hurtNear(p,at,reach,damage){const d=Math.hypot(p.x-at.x,p.z-at.z);if(d>reach)return false;if(drive.dash>0){ctx.say('EVADED',.9);return false}ctx.wound(Math.round(damage*(1-.45*d/reach)),at);ctx.knock((p.x-at.x)/(d||1)*7,(p.z-at.z)/(d||1)*7);return true}
 const bits=(p,n,size=2.2,speed=5)=>scraps([PLATE,PLATE,SHARD,GEAR,STRUT,CABLE],p,c.copy(p).sub(body.position).setY(0).normalize().setY(.6).clone(),{count:n,speed,spread:2.6,size,color:BONE})
 function shed(i,hard){const p=rig.tear(i,hard);if(!p)return;bits(p,9);fume.pop(p,.8);burst(p,up,40,8,0xffb050);for(let n=0;n<3;n++)fork(p,.9,0xffd0a0);puff(p,1.2,1.2,0x3a3632);flare(p.clone(),120,0xffa040,5,14);ctx.sound('robotDie',p,.7,.7)}
 function stageUp(n){
  stage=n;step=0;ctx.life(20);if(n===1&&plate.visible)lose()
  shed(0,1.3);shed(n===1?3:2,1.3);if(n===2){shed(1,1.3);ctx.over();ctx.say(NAME+' IS FAILING  //  It will not stop now. Keep moving',4)}
  topple(null,2.2)
 }
 // The plate over the reactor goes
 function lose(){plate.visible=false;core(b);bits(b.clone(),10,2.4,6);burst(b,up,50,8,0xffa050);chip(b,up,20);flare(b.clone(),160,0xffa040,4,14);ctx.sound('frag',e.p,.8);ctx.say('REACTOR EXPOSED  //  Hit it from behind',4)}
 // Between the two stages it loses more: a shoulder early on, another half way down the second, and at the last a fang
 function wear(){const h=e.hp/HP;if(h<.86)shed(0,1);if(h<.48)shed(1,1);if(h<.18&&rig.fangs[0].on){const q=rig.fangs[side>0?0:1],p=rig.rip(q,1.1);if(p){bits(p,6,1.6);fume.pop(p,.7);ctx.sound('robotDie',p,.8,1.2)}}}
 const core=o=>rig.spot(o,0,.02,-1.62)
 // ---------------------------------------------------------------- knocked down
 // way: the push that did it. The legs on the far side slide out from under it and the hull goes over them.
 function topple(way,s){
  calm();if(leg)leg.t=1;leg=null;facing();const sx=way?way.x*dir.z-way.z*dir.x:Math.random()-.5;side=sx<0?-1:1;const along=way?way.x*dir.x+way.z*dir.z:0
  go('fall',s);sink=2.2;bounce=0;rollV=-side*1.1;leanV=along*1.2;rollTo=-side*.30;leanTo=along*.12+.07;for(const l of legs){l.from.copy(l.at);l.slip=l.sx===side}
  ctx.sound('walkerGroan',e.p,1.2,.8);ctx.slow(.34,.38);stunned(e);spinV=Math.min(spinV,6)
 }
 function crash(){
  shockwave(e.p,true,false);ctx.kick(3);ctx.slow(.2,.5);for(let i=0;i<4;i++){rig.spot(b,side*.9,-.35,i*.8-1.2);burst(b,c.set(side*dir.z,.25,-side*dir.x),16,7.5,0xffb050)}
  for(const l of legs)if(l.slip){puff(b.copy(l.at).setY(.15),1.1,1.2,0x6a665e);burst(b,up,8,4)}
  const p=ctx.player,d=Math.hypot(p.x-e.p.x,p.z-e.p.z)||1;if(d<4.5)ctx.knock((p.x-e.p.x)/d*6,(p.z-e.p.z)/d*6)
 }
 // One leg only: a hard dip on that side and it catches itself
 function buckle(way){calm();if(leg)leg.t=1;leg=null;facing();side=way.x*dir.z-way.z*dir.x<0?-1:1;go('buckle',1.5);want=1.9;sink=6;rollV=-side*2.6;leanV=.8;ctx.sound('walkerGroan',e.p,1,1.1);stunned(e)}
 // ---------------------------------------------------------------- where a shot meets it
 const inside=new V()
 function ball(from,d,mid,r,part,best){r*=SIZE;ray.set(from,d);b.copy(mid);const s=b.sub(from).dot(d);if(s<0)return best;ray.closestPointToPoint(mid,c);const off=c.distanceToSquared(mid);if(off>r*r)return best;const at=s-Math.sqrt(r*r-off);return best&&best.dist<at?best:{dist:at,point:from.clone().addScaledVector(d,at),part}}
 e.probe=(from,d)=>{
  if(!G.visible||phase==='quiet')return null
  let h=null;h=ball(from,d,core(inside),plate.visible?.5:.48,'core',h);h=ball(from,d,rig.spot(inside,0,.25,.72,head),.24,'eye',h);h=ball(from,d,rig.spot(inside,0,.08,1.55),.40,'eye',h)
  h=ball(from,d,rig.spot(inside,0,.25,0,head),.72,'hull',h);h=ball(from,d,rig.spot(inside,-1.06,.15,.1,head),.4,'hull',h);h=ball(from,d,rig.spot(inside,1.1,.26,0,head),.46,'hull',h)
  for(const z of [-.85,0,.95])h=ball(from,d,rig.spot(inside,0,0,z),.78,'hull',h)
  ray.set(from,d);for(const l of legs)for(const [p,q] of [[l.at,l.knee],[l.knee,l.top]]){const off=ray.distanceSqToSegment(b.copy(p).setY(p.y+.2),q,c,inside);if(off<.09){const at=c.distanceTo(from);if(!h||at<h.dist)h={dist:at,point:inside.clone(),part:'leg'}}}
  return h
 }
 // The nearest part of it that his fist can reach: a shin, or the hull while it is down.
 e.limb=p=>{let best=null,n=99;for(const l of legs){const s=clamp((1.24-l.at.y)/Math.max(.1,l.knee.y-l.at.y),.1,.9);a.lerpVectors(l.at,l.knee,s);const d=Math.hypot(a.x-p.x,a.z-p.z);if(d<n){n=d;best=a.clone().setY(0)}}if(high<1.7){const d=Math.hypot(e.p.x-p.x,e.p.z-p.z)||1,r=Math.min(1.5,d);if(d-r<n)best=new V(e.p.x+(p.x-e.p.x)/d*r,0,e.p.z+(p.z-e.p.z)/d*r)}return best||e.p}
 e.open=()=>phase==='fight'
 const floored=()=>act==='fall'||act==='down'||act==='rise'
 e.shove=(w,kind)=>{
  if(phase!=='fight')return
  const big=kind==='blast',was=stage;e.part='punch';e.take(big?20:13,'punch');if(phase!=='fight')return
  ctx.kick(1.6);if(plate.visible&&big)lose()
  if(floored()){leanV+=.9;rollV+=rand(2.4);push.addScaledVector(w,1.6);rig.spot(b,0,.3,0);burst(b,up,20,6,0xffc060);return}
  push.copy(w).multiplyScalar(big?8:4.5);if(stage!==was)return
  if(big||poise<=0){poise=9;topple(w,big?3:2.3)}else buckle(w)
 }
 e.take=(amount,kind)=>{
  if(phase!=='fight')return 0
  const part=e.part||(kind==='blast'||kind==='shock'?'blast':'hull'),shocked=e.stun>0;e.part=null;e.stun=0;e.flinch=.12;mat.u.struck.value=1
  if(shocked&&!floored()){topple(null,2.6);poise=9;amount=4}
  if(kind==='heavy'){amount*=1.9;leanV-=.3;rollV+=rand(.7)}
  if(part==='core'&&plate.visible){coverHP-=amount;amount*=.8;if(coverHP<=0)lose()}
  else amount*={core:act==='vent'||floored()?2.6:2,eye:1.6,hull:.7,leg:.45,blast:1.6,punch:1}[part]
  if(part==='core'&&Math.random()<.5){core(b);burst(b,facing().negate(),8,5,0xffa040)}
  e.hp=Math.max(0,e.hp-amount)
  if(e.hp<=0){die();return amount}
  wear();if(e.hp<HP*.3&&stage<2)stageUp(2);else if(e.hp<HP*.65&&stage<1)stageUp(1)
  return amount
 }
 function die(){
  phase='dying';calm();go('die');delete said.breath;e.alert=false;wave=null;wave_.visible=false;for(const s of shells)s.live=s.m.visible=s.r.visible=false
  ctx.sound('walkerDie',e.p,1.2);ctx.sound('walkerGroan',e.p,1.2,.7);ctx.kick(1.6);ctx.life(30);ctx.slow(.5,.35);leg=null;since=0;bounce=0;leanTo=rollTo=0;for(const l of legs)l.from.copy(l.at)
 }
 // ---------------------------------------------------------------- legs
 // A foot coming down: the noise, the dust, the jolt through the hull and sparks out of the joint above it
 function footfall(l,k=1){
  ctx.sound('walkerStep',l.at,.85*k,1+(l.i%2)*.08);thump(l.at,.75*k);puff(b.copy(l.at).setY(l.at.y+.1),1.1*k,1,0x6a665e);rollV+=l.sx*.22*k;leanV+=l.sz*.14*k;sink+=.5*k
  if(l.i===(side>0?1:0)&&e.hp<HP*.5&&k<=1){rollV+=l.sx*.8;sink+=1.4;burst(b.copy(l.top),up,10,3,0xffb850)}
  if(Math.random()<.45+.2*stage){b.copy(l.knee);burst(b,up,5+3*stage,2.4,0xffb850)}burst(b.copy(l.at).setY(l.at.y+.06),up,5,2.6,0xffb050)
 }
 function stride(dt,vx,vz){
  const speed=Math.hypot(vx,vz)
  for(const l of legs){
   if(l===leg)continue
   if(l.t<1){
    l.t=Math.min(1,l.t+dt/(speed>8?.19:speed>4?.27:.40));homeOf(l);l.to.x=damp(l.to.x,a.x+vx*.2,10,dt);l.to.z=damp(l.to.z,a.z+vz*.2,10,dt);l.to.y=ground(l.to.x,l.to.z);const k=l.t*l.t*(3-2*l.t);l.at.lerpVectors(l.from,l.to,k);l.at.y+=(l.lift+Math.max(0,l.to.y-l.from.y)*.4)*Math.sin(Math.PI*Math.pow(l.t,.8))
    if(l.t>=1)footfall(l)
   }else{
    homeOf(l);const off=Math.hypot(a.x+vx*.12-l.at.x,a.z+vz*.12-l.at.z),mates=legs.filter(o=>o!==l&&o.t<1&&(o.sx*o.sz!==l.sx*l.sz)).length
    if(off>(speed>.3?.95:.4)&&!mates){l.from.copy(l.at);l.to.copy(a).setY(ground(a.x,a.z));l.t=0;l.lift=.7+speed*.04}
   }
  }
 }
 const plant=(out=1)=>{for(const l of legs){homeOf(l,out);l.at.copy(a);l.at.y=ground(a.x,a.z);l.t=1;l.slip=false}}
 // Folded up under the crane
 const tuck=y=>{for(const l of legs){homeOf(l,.62);l.at.set(a.x,y-2.2,a.z);l.t=1}}
 // ---------------------------------------------------------------- rockets
 function fireShell(p,i){
  const s=shells[i];s.live=true;s.t=0;s.over=1.55/Math.min(1.2,S().pace)+i*.05;rig.spot(s.from,.95+(i%3)*.155,.18+(i>2?.18:0),.62,head)
  const h=Math.random()*6.3,r=i?1+Math.random()*2.8:0,k=i%2?1.05:.25;s.to.set(clamp(p.x+drive.vx*k+Math.sin(h)*r,-19,19),0,clamp(p.z+drive.vz*k+Math.cos(h)*r,-34.5,-1));s.to.y=ground(s.to.x,s.to.z)
  s.m.visible=s.r.visible=true;s.r.position.copy(s.to).setY(s.to.y+.04);ctx.sound('walkerRocket',s.from,.7,.95+Math.random()*.15);puff(s.from,.9,.9,0x8a857c);burst(s.from,up,8,5,0xffb050);flare(s.from.clone(),30,0xffa050,10,8);leanV-=.35;rollV-=.25
 }
 const way=new V()
 function rockets(dt,p){
  for(const s of shells){
   if(!s.live)continue
   s.t+=dt;const k=Math.min(1,s.t/s.over),x=q=>c.lerpVectors(s.from,s.to,q).setY(lerp(s.from.y,s.to.y,q)+(7.2-Math.abs(s.to.x-s.from.x)*.05)*4*q*(1-q)*.7);x(Math.min(1,k+.02));way.copy(c);x(k);s.m.position.copy(c);way.sub(c);if(way.lengthSq()>1e-6)s.m.quaternion.setFromUnitVectors(up,way.normalize())
   if(Math.random()<dt*26)puff(s.m.position,.34,.55,0x9a948a);s.r.scale.setScalar(2.6-.9*k);s.r.material.opacity=.25+.75*k*(.7+.3*Math.sin(s.t*24))
   if(k>=1){s.live=s.m.visible=s.r.visible=false;blast(s.to,.45,false);ctx.sound('frag',s.to,.8,1.1);const d=s.to.distanceTo(p);ctx.kick(1.7*Math.max(0,1-d/14));hurtNear(p,s.to,2.7,27)}
  }
 }
 // ---------------------------------------------------------------- the fight
 const lane=()=>{facing();const f=(pos,dv,lo,hi)=>Math.abs(dv)<.01?99:((dv>0?hi:lo)-pos)/dv;return clamp(Math.min(f(e.p.x,dir.x,AREA[0],AREA[1]),f(e.p.z,dir.z,AREA[2],AREA[3]),17),0,17)}
 function fight(dt,p){
  const dx=p.x-e.p.x,dz=p.z-e.p.z,d=Math.hypot(dx,dz)||1,to=Math.atan2(dx,dz),pace=S().pace;t+=dt;poise-=dt;const k=left?Math.min(1,t/left):1
  let vx=0,vz=0,turn=0,track=1,open=.08+.05*Math.sin(time*2.3);if(!floored()&&act!=='buckle'){leanTo=rollTo=0}
  if(act==='rest'||act==='walk')want=STAND
  const swing=(rate,at=to)=>{const w=turnTo(at-yaw);turn=clamp(w*3,-rate,rate)}
  if(act==='rest'){swing(.9*pace);if(t>left){if(Math.random()<.5&&d>5)go('walk',1.1+Math.random()*1.1);else next(p)}}
  else if(act==='walk'){
   // Round him at a distance it likes, always turning to look.
   swing(1.1*pace);const s=step%2?1:-1,keep=clamp((d-9)*.5,-1.5,2.2),v_=2.9*pace;vx=(dx/d*keep-dz/d*v_*s);vz=(dz/d*keep+dx/d*v_*s);if(t>left)next(p)
  }
  else if(act==='spin'){
   warn('gun',k,dt);swing(.8*pace);want=3.25;leanTo=.07;spinV=damp(spinV,26,3,dt);beam.visible=true;hot=.4;if(t>left){calm();go('stream',stage===2?2.9:2.2);shots=0}
  }
  else if(act==='stream'){
   // A stream of bolts swept across where he is and where he is going: cover, or a change of direction.
   swing(.55*pace);track=.42;spinV=26;hot=1;shots+=dt*(stage?14:12);e.power=8;want=3.25
   while(shots>1){shots--;ctx.fire(e,1.3,Math.random()*(.8+.25*stage));root.worldToLocal(pulse.getWorldPosition(b));flare(b.clone(),30,0xff8a40,16,8);leanV-=.16;rollV+=.10;if(Math.random()<.3)puff(b,.4,.4,0x6a6a6a);if(Math.random()<.5){rig.spot(c,-1.3,.12,.3,head);burst(c.clone(),up,3,3,0xffd080)}}
   if(t>left)vent(2.9/pace)
  }
  else if(act==='vent'){
   track=0;want=LOW;hot=1-k*.8;spinV=damp(spinV,0,2,dt);leanTo=.09;open=.35
   if((steamed-=dt)<0){steamed=.07;core(b);puff(b.addScaledVector(facing(),-.2),1.1,1.1,0xb8b2a8);for(const s of [-1,1])puff(rig.spot(b,s*.52,.8,-1.2),.8,1.2,0xc4beb2)}
   if(t>left)rest()
  }
  else if(act==='rockets'){
   // Down on its back legs with the pod turned up
   swing(.5);if(!shots){warn('rockets',k,dt);leanTo=-.13*k}if(t>left){const n=stage?6:4;if(shots<n){fireShell(p,shots++);left+=.17;if(shots===n){warned='';warnK=0}}else if(t>left+.5)rest(S().rest*.7)}
  }
  else if(act==='raise'){
   warn('stomp',k,dt);swing(.6);open=.6*k;if(k<.74)goal.lerp(a.set(p.x-dx/d*.8,0,p.z-dz/d*.8),1-Math.exp(-dt*7));a.copy(goal).sub(e.p);const l_=a.length();if(l_>5.9)goal.copy(e.p).addScaledVector(a,5.9/l_);if(l_<2)goal.copy(e.p).addScaledVector(facing(),2.1)
   if(d>4)vx=dx/d*1.6,vz=dz/d*1.6;rollTo=leg.sx*.10*k;leanTo=-leg.sz*.09*k;leg.at.lerpVectors(leg.from,goal,smoothstep(k,.1,.8)).setY(4.5*smoothstep(k,0,.65)+.05*Math.sin(t*40)*k);show(0,goal,0,k,[2.4])
   if(t>left){calm();go('drop',.11);leg.from.copy(leg.at)}
  }
  else if(act==='drop'){
   leg.at.lerpVectors(leg.from,goal,k);leg.at.y=lerp(leg.from.y,ground(goal.x,goal.z),k*k);want=3.1
   if(k>=1){leg.t=1;const l=leg;leg=null;rollV-=l.sx*1.1;leanV+=l.sz*.8;shockwave(l.at,false);if(!hurtNear(p,l.at,2.4,40))ctx.dodged?.();if(--shots>0&&d<8)go('again',.24);else rest(.8)}
  }
  else if(act==='again'){if(t>left)stomp(p,shots)}
  else if(act==='coil'){
   // A front leg drawn right back; the floor shows how far round it will come
   warn('sweep',k,dt);if(k<.6)swing(1.3);want=3;rollTo=-side*.09*k;const w=yaw+side*1.95,r=5.2;a.set(e.p.x+Math.sin(w)*r,1.5*smoothstep(k,0,.6),e.p.z+Math.cos(w)*r);leg.at.lerpVectors(leg.from,a,smoothstep(k,.05,.7));leg.at.y+=.04*Math.sin(t*45)*k
   show(2,e.p,yaw,k,[2,6.6,1.5,side]);if(t>left){calm();go('sweep',.46);ctx.sound('walkerSweep',e.p,1.2);bite=side*1.95}
  }
  else if(act==='sweep'){
   const h=side*lerp(1.95,-1.6,k*k*(3-2*k)),w=yaw+h;want=2.6;leg.at.set(e.p.x+Math.sin(w)*5.4,.34,e.p.z+Math.cos(w)*5.4);rollV+=side*3*dt
   if(Math.random()<dt*70){burst(b.copy(leg.at).setY(.06),up,6,5,0xffb050);if(Math.random()<.4)puff(b,.7,.8,0x6a665e)}
   // Where he stands, seen from the middle of it: the leg has gone past him if he was between the last place and this
   const his=turnTo(to-yaw);if(!hit&&(his-bite)*(his-h)<=0&&d>1.8&&d<6.8){hit=true;if(drive.feet>.34||drive.dash>0)ctx.say('CLEARED IT',.9);else{ctx.wound(27,leg.at);ctx.knock(-side*Math.cos(w)*9,side*Math.sin(w)*9);ctx.kick(2)}}bite=h
   if(k>=1){leg.t=1;leg=null;rest(S().rest*.8)}
  }
  else if(act==='rear'){
   // Up on its toes over him. Whoever is under it when it lets go is flattened.
   warn('slam',k,dt);want=5.5;open=.8*k;if(k<.6&&d>1){vx=dx/d*2.2;vz=dz/d*2.2}show(0,e.p,0,k,[3.8]);if(Math.random()<dt*12)burst(rig.spot(b,rand(1),-.5,rand(2)),c.set(0,-1,0),4,2)
   if(t>left){calm();go('slam',9);sink=9}
  }
  else if(act==='slam'){
   if(!hit){sink+=46*dt;if(high<=1.45){hit=true;left=t+.75;high=1.42;sink=-1;leanV+=rand(1.4);shockwave(e.p,true);hurtNear(p,e.p,3.9,46)}}else{want=1.5;if(t>left){ctx.sound('walkerGroan',e.p,.8,1.2);rest(.7)}}
  }
  else if(act==='anchor'){
   // Both front claws go into the floor, and what is in the reactor goes down them
   warn('arc',k,dt);if(k<.72)swing(2.2);want=2.5;leanTo=.13*k;track=.5;hot=.6*k;show(3,e.p,yaw,k,[.40,16,.5]);for(const l of legs)if(l.sz>0&&Math.random()<dt*(4+22*k)){fork(b.lerpVectors(l.at,l.knee,Math.random()),.7+.6*k,VIOLET);burst(b,up,2,2,0xaab4ff)}
   if(t>left){go('arc',.62);ctx.sound('shock',e.p,1.2);ctx.kick(1.6)}
  }
  else if(act==='arc'){
   warned='arc';warnK=1;show(3,e.p,yaw,1,[.40,16,.5]);want=2.3;hot=1
   for(let i=0;i<5;i++)for(let n=0;n<2;n++){const h=yaw+(i-2)*.40,s=1.5+Math.random()*14;fork(b.set(e.p.x+Math.sin(h)*s,.12+Math.random()*.4,e.p.z+Math.cos(h)*s),1.5,VIOLET)}flare(new V(e.p.x+Math.sin(yaw)*4,1,e.p.z+Math.cos(yaw)*4),70+60*Math.random(),0x8f9aff,14,18)
   if(!hit&&t>.06&&drive.feet<.32&&!(drive.dash>0)&&ctx.clear(a.set(e.p.x,.5,e.p.z),b.set(p.x,.5,p.z)))for(let i=0;i<5;i++){const h=yaw+(i-2)*.40,s=dx*Math.sin(h)+dz*Math.cos(h),q=Math.abs(dx*Math.cos(h)-dz*Math.sin(h));if(s>1&&s<16&&q<.62&&!hit){hit=true;ctx.wound(25,e.p);ctx.kick(1.8);for(let n=0;n<4;n++)fork(b.set(p.x+rand(.6),.6+Math.random(),p.z+rand(.6)),.7,VIOLET)}}
   if(t>left)vent(1.7/pace)
  }
  else if(act==='brace'){
   // The lane it will run down, which stops following him near the end. It paws the floor first.
   warn('charge',k,dt);if(k<.72)swing(2.6,Math.atan2(dx+drive.vx*.35,dz+drive.vz*.35));facing();want=2.4;leanTo=.10+.10*k;hot=.5*k;open=.5+.4*k;show(1,e.p,yaw,k,[2.2,lane()])
   const n=Math.floor(t/(.36/pace));if(n>shots&&k<.9){shots=n;const l=legs[n%2];b.copy(l.at).setY(.06);burst(b,c.set(-dir.x,.4,-dir.z),16,5,0xffb050);puff(b,.9,.9,0x6a665e);ctx.sound('walkerStep',l.at,.7,1.35);leanV-=.7}
   if(Math.random()<dt*20)puff(core(b),1,.7,0x8a857c)
   if(t>left){calm();go('charge',lane()/13);ctx.sound('walkerHorn',e.p,.8,1.3);ctx.kick(1)}
  }
  else if(act==='charge'){
   facing();const s=13*pace*Math.min(1,t*4+.3);vx=dir.x*s;vz=dir.z*s;track=.3;hot=1;want=2.8;leanTo=.12;open=1
   for(const l of legs)if(l.t>=1&&Math.random()<dt*24)burst(b.copy(l.at).setY(l.at.y+.05),c.set(-dir.x,.5,-dir.z),5,5,0xffb050)
   if(!hit&&Math.hypot(p.x-(e.p.x+dir.x),p.z-(e.p.z+dir.z))<2.8){hit=true;if(drive.dash>0)ctx.say('EVADED',.9);else{ctx.wound(42,e.p);ctx.kick(2.4);const q=dir.x*dz-dir.z*dx>0?1:-1;ctx.knock(dir.x*7-dir.z*q*6,dir.z*7+dir.x*q*6)}}
   if(t>left/pace||lane()<.3){leanV+=2.4;thump(e.p,2);ctx.sound('walkerStep',e.p,1.2,.7);vent(2.6/pace)}
  }
  else if(act==='buckle'){
   track=0;want=t<.75?1.95:STAND;rollTo=t<.75?-side*.22:0;leanTo=t<.75?.08:0;if(!hit&&t>.2){hit=true;shockwave(legs.find(l=>l.sx===side).at,false,false)}if(t>left)rest(.4)
  }
  else if(act==='fall'){
   // Its legs slide out from under it and it goes over with all its weight
   track=0;open=1;sink+=19*dt;const q=smoothstep(t,0,.55);for(const l of legs){homeOf(l,l.slip?1.42:1.02);l.at.x=lerp(l.from.x,a.x,q);l.at.z=lerp(l.from.z,a.z,q);l.at.y=l.slip?Math.max(ground(l.at.x,l.at.z),l.from.y*(1-q)):ground(l.at.x,l.at.z)+.5*q}
   if(Math.random()<dt*50)burst(b.copy(legs.find(l=>l.slip).at).setY(.05),up,4,4)
   if(high<=DOWN){high=DOWN;if(!bounce){bounce=1;crash();sink=-2.1;rollV*=-.5;leanV*=-.4}else if(bounce===1){bounce=2;sink=-.7;ctx.sound('walkerStep',e.p,1,.6);ctx.kick(1.2);shockwave(e.p,false,false)}else{sink=0;const s=left;go('down',s)}}
  }
  else if(act==='down'){
   // Down and open: it lies on its side, kicks, and its reactor shows
   track=0;want=DOWN;open=.5+.4*Math.sin(t*7);spinV=damp(spinV,0,2,dt);rollTo=-side*.30;leanTo=.07;flick=Math.random()<.35?.15:.6;hot=.7
   for(const l of legs){homeOf(l,l.slip?1.42:1.02);const kickUp=l.slip?0:.45+.35*Math.max(0,Math.sin(t*6.3+l.i*2.4))**6*2;l.at.x=damp(l.at.x,a.x,4,dt);l.at.z=damp(l.at.z,a.z,4,dt);l.at.y=damp(l.at.y,ground(l.at.x,l.at.z)+kickUp,9,dt)}
   if(Math.random()<dt*9){rig.spot(b,rand(1.8),rand(.7),rand(2.4));fork(b,.9,0xffd8a0);burst(b,up,9,3.6,0xffb850)}if(Math.random()<dt*7)puff(core(b),1,1.3,0x4a4640)
   if(t>left){go('rise',1.75);shots=0;for(const l of legs)l.from.copy(l.at);ctx.sound('walkerGroan',e.p,1,.9)}
  }
  else if(act==='rise'){
   // One leg at a time finds the floor; then it heaves, sags, and stands
   track=0;flick=.8;legs.forEach((l,i)=>{const q=smoothstep(t,i*.2,i*.2+.3);homeOf(l);l.at.lerpVectors(l.from,a.setY(ground(a.x,a.z)),q);l.at.y+=.9*Math.sin(Math.PI*q);if(q>=1&&shots<=i){shots=i+1;l.t=1;footfall(l,1.1)}})
   want=t<.8?DOWN+.17:t<1.15?2.6:t<1.4?2.1:STAND;rollTo=t<.8?-side*.24:t<1.4?side*.05:0;leanTo=t<1.15?.06:0;if(t>left){flick=1;for(const l of legs)l.slip=false;ctx.sound('walkerHorn',e.p,.9,1.05+.08*stage);rest(.35)}
  }
  if(push.lengthSq()>.05){vx+=push.x;vz+=push.z;push.multiplyScalar(Math.exp(-dt*(floored()?2.2:3)));if(floored()&&high<1.5&&Math.random()<dt*60){rig.spot(b,side*.9,-.4,rand(2.4));b.y=.08;burst(b,up,6,5,0xffb050)}}
  yaw+=turn*dt;const ox=e.p.x,oz=e.p.z;e.p.x=clamp(e.p.x+vx*dt,AREA[0],AREA[1]);e.p.z=clamp(e.p.z+vz*dt,AREA[2],AREA[3]);if(!floored())stride(dt,(e.p.x-ox)/Math.max(dt,1e-4),(e.p.z-oz)/Math.max(dt,1e-4))
  // Turret and gun follow him apart from the hull
  root.worldToLocal(head.getWorldPosition(b));const at=turnTo(to-yaw),limp=floored()&&act!=='rise';aim=damp(aim,limp?.5*side:track?clamp(at,-2.4,2.4):aim*.98,limp?4:track*5*pace,dt);pitch=damp(pitch,limp?.45:track?clamp(Math.atan2(b.y-1.35,d),-.1,.62):.22,4,dt)
  gape=damp(gape,open,act==='charge'||act==='fall'?14:7,dt)
 }
 // The body goes where its springs and its weight take it
 function settle(dt){
  const loose=act==='fall'||act==='slam'&&!hit||phase==='drop'||phase==='dying'&&bounce<2&&t>1.9
  if(loose)high-=sink*dt
  else{const mean=legs.reduce((s,l)=>s+(l===leg||floored()?0:Math.min(1.2,l.at.y)),0)/4,to=want+mean*.45,stiff=act==='down'||phase==='down'?160:58;sink+=((high-to)*stiff-sink*(act==='down'?22:9.5))*dt;high-=sink*dt;if(high<DOWN-.1){high=DOWN-.1;sink=Math.min(0,sink)}}
  leanV+=((leanTo-lean)*70-leanV*9)*dt;lean+=leanV*dt;rollV+=((rollTo-roll)*70-rollV*8)*dt;roll+=rollV*dt;lean=clamp(lean,-.5,.5);roll=clamp(roll,-.5,.5)
 }
 // Hurt metal: arcs, falling sparks, oil smoke; one more place for every sixth of its health
 function bleed(dt){
  const n=phase==='dying'||phase==='down'?WOUNDS.length:Math.min(WOUNDS.length,1+Math.floor((1-e.hp/HP)*7));
  WOUNDS.forEach(([x,y,z,i,j,k],at)=>{
   if(at>=n||(pain[at]-=dt)>0)return
   pain[at]=(phase==='down'?.9:.28)+Math.random()*(phase==='down'?1.6:1.05-.3*stage);rig.spot(b,x,y,z);c.set(i,j,k).applyQuaternion(body.quaternion);fork(b,.55+.25*stage,0xffe0b0);fork(b,.5,0x9fd8ff);burst(b,c,11+4*stage,3.4,0xffb850);burst(b,up.clone().negate(),5,1.2,0xffa040);if(Math.random()<.5)flare(b.clone(),16,0xffc070,16,7);if(Math.random()<.3)ctx.sound('droneHit',b,.35,.7)
  })
  // Even whole it is an old machine: worn gears throw sparks at the hips and knees, slip rings and spinnerets spit
  if(phase==='fight'&&(armed-=dt)<0){
   armed=.10+Math.random()*(act==='rest'?.42:.24);const l=legs[Math.floor(Math.random()*4)],k=Math.random()
   if(k<.34){burst(b.lerpVectors(l.top,l.knee,.92),c.set(l.sx*.7,.3,l.sz*.5),11,3.2,0xffc060);if(Math.random()<.3)flare(b.clone(),14,0xffc070,12,6)}
   else if(k<.67)burst(l.top,c.set(-l.sx*.4,-.6,l.sz*.6),12,2.8,0xffb850)
   else if(k<.84){rig.spot(b,rand(.9),-.45,rand(1.6));burst(b,c.set(0,-1,0),13,1.6,0xffa040)}
   else{rig.spot(b,rand(.5),-.1,-1.75);fork(b,.5,0xbfe6ff);burst(b,c.copy(facing()).negate(),9,2.6,0xffc060)}
  }
  // Smoke from the first hole early on, then from more of them, thicker and blacker; under half its health they burn
  const hurt=1-e.hp/HP,open=phase==='down'||phase==='dying'?WOUNDS.length:Math.min(WOUNDS.length-1,Math.floor((hurt+.12)*5.2)),done=phase==='down'
  for(let i=0;i<open;i++){
   if((fuming[i]-=dt)>0)continue
   const [x,y,z]=WOUNDS[i],bad=clamp(hurt*1.15-i*.10,.12,1);fuming[i]=lerp(.30,.13,bad)*(done?1.5:1)*(.7+Math.random()*.6);rig.spot(b,x,y,z);a.copy(b);fume.smoke(a,bad)
   if(hurt>.52+.07*i||done)for(let k=0;k<(bad>.7?2:1);k++)fume.flame(rig.spot(a,x+rand(.3),y+.05,z+rand(.3)),.8+.7*bad)
  }
  if((done||hurt>.6)&&Math.random()<dt*7)flare(rig.spot(a,rand(.8),.6,rand(1.6)).clone(),16+10*Math.random(),0xff8a38,9,9)
 }
 // It will not have it: it hauls itself up once more while everything in it goes up, bang after bang and closer
 // together, and its eyes go out from the sides. Then it falls, light breaks out of its seams, and it blows apart.
 const FALLS=2.1,BLOWS=3.75
 function dying(dt,p){
  t+=dt;spinV=damp(spinV,0,1.5,dt);mat.u.burnt.value=Math.min(.55,.2+t*.1);flick=Math.random()<.4?.25:1;gape=damp(gape,1,8,dt);pitch=damp(pitch,t<FALLS?-.25:.5,3,dt);mat.u.lids.value=t<.7?9:t<1.3?.5:t<1.9?.39:t<2.9?.28:0
  if(t<FALLS){
   want=t<.5?2.1:t<1.4?4.1:3.7;rollTo=.10*Math.sin(t*8);leanTo=-.18*smoothstep(t,.4,1.3);hot=1;lit=1;for(const l of legs)l.at.y=ground(l.at.x,l.at.z)
   if(Math.random()<dt*22){rig.spot(b,rand(2),rand(1.2),rand(2.6));fork(b,1.2,0xffe0b0);burst(b,up,14,5,0xffb850)}
   since-=dt;if(since<0){since=lerp(.42,.12,t/FALLS);ctx.kick(.6+.4*t);rig.spot(b,rand(2),rand(1),rand(2.6));a.copy(b);fume.pop(a,.7+.35*t);bits(a.clone(),3,1.8);ctx.sound('robotDie',a,.8,.7+Math.random()*.3);if(Math.random()<.5)ctx.sound('frag',a,.35,1.4)}
   for(let i=0;i<4;i++)if(t>.4+i*.35)shed(i,1.1);if(t>1.6)for(const q of rig.fangs){const at=rig.rip(q,1.2);if(at)bits(at,4,1.5)}
   return
  }
  if(!hit){hit=true;sink=1;side=rand(1)<0?-1:1;rollTo=-side*.26;leanTo=.10;for(const l of legs){l.from.copy(l.at);l.slip=l.sx===side}ctx.sound('walkerGroan',e.p,1.2,.65)}
  sink+=bounce<2?20*dt:0;const q=smoothstep(t,FALLS,FALLS+.5);for(const l of legs){if(l.gone)continue;homeOf(l,l.slip?1.42:1.28);l.at.x=lerp(l.from.x,a.x,q);l.at.z=lerp(l.from.z,a.z,q);l.at.y=ground(l.at.x,l.at.z)}
  if(high<=DOWN&&bounce<2){high=DOWN;if(!bounce){bounce=1;sink=-2;crash()}else{bounce=2;sink=0;want=DOWN;shockwave(e.p,false,false)}}
  // A held breath: the seams light up and fire comes out of every hole
  if(t<BLOWS){
   const k=smoothstep(t,2.75,BLOWS);mat.u.leak.value=k*(.7+.3*Math.random());lit=1.5;hot=1+.8*k;if(k>0){once_('breath',()=>{ctx.sound('walkerVent',e.p,1.3,1.5);ctx.sound('walkerSpin',e.p,1,1.5)});rollV+=rand(9*k)*dt*8;if(Math.random()<dt*70*k){const w=WOUNDS[Math.floor(Math.random()*WOUNDS.length)];fume.flame(rig.spot(a,w[0],w[1],w[2]),1.3+k)}if(Math.random()<dt*30)flare(core(b).clone(),40+110*k,0xffa040,12,12)}
   return
  }
  if(!armedOut){armedOut=true;goUp(p)}
  mat.u.leak.value=damp(mat.u.leak.value,0,1.3,dt);mat.u.burnt.value=damp(mat.u.burnt.value,1,5,dt);lit=0;hot=0;flick=1
  if(t>BLOWS+1.9){phase='down';gape=.3;ctx.done()}
 }
 const said={},once_=(n,f)=>{if(!said[n]){said[n]=1;f()}}
 // The blast. The turret goes up on it, the two legs it was lying on are thrown out, and what is left burns.
 function goUp(p){
  const mid=new V(e.p.x,1.15,e.p.z);fume.explode(mid);facing();plate.visible=false;mat.u.leak.value=1;mat.u.lids.value=0
  ctx.sound('walkerSlam',e.p,1.5,.62);ctx.sound('frag',e.p,1.4,.7);ctx.sound('frag',e.p,1,.5);ctx.kick(4.2);ctx.quake(1.6);ctx.slow(1.05,.26);ctx.say(NAME+' IS DOWN',3.6)
  rig.behead(new V(-side*dir.z*3+rand(2),13.5,side*dir.x*3+rand(2)),new V(rand(5)+3.5,rand(3),rand(5)))
  for(const l of legs)if(l.slip){l.at.y=Math.max(l.at.y,0);a.copy(l.at).sub(e.p).setY(0).normalize();rig.sever(l,new V(a.x*(7+Math.random()*3),7+Math.random()*3,a.z*(7+Math.random()*3)),new V(a.z*7+rand(3),rand(5),-a.x*7+rand(3)))}
  bits(mid,26,3,10);scraps([PLATE,PLATE,SHARD],mid,up,{count:16,speed:11,spread:6,size:3.6,color:0x3a3733});lean+=.1;rollV+=rand(4);for(const [i,w] of [.75,1.35,2.3,3.6].entries())fume.after(w,()=>{rig.spot(b,rand(1.4),.2,rand(2));fume.pop(b.clone(),1.5-.2*i);bits(b.clone(),3,1.6,6);ctx.sound('frag',b,.7,1.2);ctx.kick(.9)})
  if(rig.crack.visible){rig.crack.position.set(e.p.x,.02,e.p.z);rig.crack.scale.setScalar(1.25)}
  const d=Math.hypot(p.x-e.p.x,p.z-e.p.z)||1;if(d<7)ctx.knock((p.x-e.p.x)/d*7*(1.2-d/7),(p.z-e.p.z)/d*7*(1.2-d/7));if(d<2.6)ctx.wound(8,e.p)
 }
 let armedOut=false
 // He cannot stand inside it: feet, and the hull while it is low, push him aside
 function solid(dt,p){
  for(const l of legs){if(l.at.y>1)continue;const dx=p.x-l.at.x,dz=p.z-l.at.z,d=Math.hypot(dx,dz)||.01;if(d<.85&&drive.feet<.9)ctx.move(p,dx/d*(.85-d)*Math.min(1,dt*14),dz/d*(.85-d)*Math.min(1,dt*14))}
  if(high<(act==='slam'?3.4:2.2)){
   // The hull is longer than it is wide; a falling one throws him clear rather than closing over him
   const s=Math.sin(yaw),c=Math.cos(yaw),dx=p.x-e.p.x,dz=p.z-e.p.z,x=(dx*c-dz*s)/2.6,z=(dx*s+dz*c)/3.7,d=Math.pow(x**4+z**4,.25)||.01;if(d<1){const k=Math.min((1/d-1),(act==='slam'?26:7)*dt/Math.max(.4,Math.hypot(dx,dz))),X=x*2.6*k,Z=z*3.7*k;ctx.move(p,X*c+Z*s,-X*s+Z*c)}
  }
 }
 const api={e,rig,name:NAME,get phase(){return phase},get stage(){return stage},get act(){return act},get high(){return high},hp:()=>e.hp/HP,shield:()=>plate.visible&&phase==='fight'?Math.max(0,coverHP/26):0,get down(){return phase==='down'},get awake(){return phase!=='hang'&&phase!=='quiet'},
  // For the strip under its health bar: name, what to do, how far, and the colour
  tell:()=>warned?[...TELL[warned],warnK]:null,
  order:n=>next(ctx.player,n),
  knock(){if(phase==='fight'&&!floored())topple(null,2.6)},
  clear(){fume.clear();scan.clear();phase='quiet';G.visible=dark.visible=false;calm();wave_.visible=false;for(const s of shells)s.live=s.m.visible=s.r.visible=false;wave=null},
  // Asleep on the crane
  hang(){fume.clear();scan.clear();rig.crack.scale.setScalar(1);mat.u.harm.value=mat.u.leak.value=0;phase='hang';act='';stage=step=0;e.hp=HP;e.stun=0;e.part=null;e.alert=true;coverHP=26;rig.whole();taught=armedOut=false;leg=null;high=want=HANG;sink=yaw=aim=pitch=lean=leanV=roll=rollV=leanTo=rollTo=hot=heat=spinV=lit=anger=gape=poise=bounce=0;flick=1;mat.u.lids.value=9;push.set(0,0,0);mat.u.burnt.value=0;e.p.set(HOME[0],0,HOME[1]);G.visible=true;G.position.set(0,0,0);tuck(HANG);if(!ctx.enemies.includes(e))ctx.enemies.push(e)},
  // The scene it comes down in works these: how lit its eyes and lamps are, its fangs, each clamp, and the fall
  stir(eyes,lamps,fang=0,look=.5){lit=lamps;mat.u.lids.value=eyes;gape=fang;pitch=look},
  unclamp(i){const q=rig.clamps[i];if(q.want)return;q.want=1;rollV+=-q.sx*1.3;leanV+=q.sz*-.9;sink+=.6;b.set(q.sx*1.28,HANG+.6,HOME[1]+q.sz);burst(b,up,34,5,0xffb850);burst(b,c.set(0,-1,0),16,3,0xffb850);fork(b,1.2,0xffe0b0);flare(b.clone(),60,0xffb060,9,14);ctx.sound('walkerClamp',b,1.2,1+.05*i)},
  drop(){if(phase!=='hang')return;phase='drop';t=0;sink=.5;ctx.sound('walkerSweep',e.p,1.1,.8)},
  roar(){if(phase!=='roar')return;leanTo=-.2;lit=1;ctx.sound('walkerHorn',e.p,1.2,.9)},
  // The fight itself, whether he watched it come down or not
  begin(){if(phase==='fight')return;for(const q of rig.clamps)q.open=q.want=1;if(phase!=='roar'){high=want=STAND;sink=0;plant();yaw=0;rig.crack.visible=true;rig.crack.position.set(e.p.x,.02,e.p.z)}mat.u.lids.value=9;phase='fight';lean=roll=leanV=rollV=leanTo=rollTo=0;high=want=STAND;lit=1;gape=0;rest(.8)},
  tick(dt,p,now){
   if(phase==='quiet')return
   time=now;e.flinch-=dt;mat.u.struck.value=Math.max(0,mat.u.struck.value-dt*7);anger=warned?anger:damp(anger,0,5,dt)
   if(phase==='hang'){want=HANG;tuck(high)}
   else if(phase==='drop'){
    t+=dt;sink+=24*dt;const k=smoothstep(t,.05,.6);for(const l of legs){homeOf(l,lerp(.62,1,k));l.at.set(a.x,Math.max(ground(a.x,a.z),high-2.2-1.25*k),a.z)}rollTo=leanTo=0;gape=damp(gape,1,9,dt)
    if(high<=1.95){high=1.9;sink=3.2;want=STAND;plant();shockwave(e.p,true,false);for(const l of legs){puff(b.copy(l.at).setY(.2),2,1.8,0x6a665e);burst(b,up,20,6,0xffa850)}rig.crack.visible=true;rig.crack.position.set(e.p.x,.02,e.p.z);phase='roar';t=0;leanV=1.6}
   }
   else if(phase==='roar'){t+=dt;yaw+=clamp(turnTo(Math.atan2(p.x-e.p.x,p.z-e.p.z)-yaw),-1,1)*dt;pitch=damp(pitch,-.1,4,dt);want=t<.9?1.75:STAND;stride(dt,0,0);gape=damp(gape,leanTo?1:.3,8,dt)}
   else if(phase==='fight'){lit=1;fight(dt,p);mat.u.burnt.value=damp(mat.u.burnt.value,.36*(1-e.hp/HP),2,dt)}
   else if(phase==='dying')dying(dt,p)
   else if(phase==='down'){want=DOWN;mat.u.leak.value=damp(mat.u.leak.value,0,1.3,dt);mat.u.burnt.value=damp(mat.u.burnt.value,1,2,dt)}
   if(phase==='fight'||phase==='dying'||phase==='down')solid(dt,p)
   rockets(dt,p);settle(dt);rig.gape=gape;rig.tick(dt,ground);mat.u.t.value=now;mat.u.harm.value=damp(mat.u.harm.value,phase==='hang'?0:1-e.hp/HP,4,dt);for(const s of rig.loose)if(s.hit){ctx.sound(s.o===head?'walkerSlam':'walkerStep',a.copy(s.o.position),Math.min(1.2,s.hit/7),.9);ctx.kick(Math.min(1.4,s.hit*.12));burst(a.setY(.1),up,18,5,0xffb050);fume.add(a.clone(),b.set(0,.4,0),{size:1,grow:1.8,life:1.2,pale:.1,solid:.4});s.hit=0}for(const q of [...guards,...rig.fangs])if(q.landed){burst(q.p,up,12,3.4,0xffb850);ctx.sound('clank',q.p,Math.min(1,q.landed/8),.6);q.landed=0}
   const still=phase==='hang';body.position.set(e.p.x,high+(still?.03*Math.sin(now*.8):floored()||phase==='down'?0:.035*Math.sin(now*2.1)),e.p.z);body.rotation.set(lean,yaw+(still?.02*Math.sin(now*.5):0),roll,'YXZ');if(!rig.headless)head.rotation.set(pitch,aim,0);spin.rotation.z+=spinV*dt
   rig.reach(yaw);rig.pose();bleed(dt)
   // The beams: drawn to and fro over the hall while it hunts, all on him while it takes aim, gone while it lies there
   const see=phase==='roar'?+(t>1.2):phase==='fight'&&!floored()?(act==='vent'?.25:1):0;if(see||scan.mesh.visible){eyes_.forEach((o,i)=>rig.spot(o,...EYES[i]));scan.tick(dt,now,eyes_,yaw+(rig.headless?0:aim*.6),p,{on:see*(flick<1?.4:1),aim:warned?Math.min(1,.25+warnK):act==='stream'?.8:0,tone:color.set(0xff1c0e).lerp(mat.u.tone.value,anger*.8),walls:level.walls})}
   fume.tick(dt,p)
   heat=damp(heat,hot,act==='vent'?2:4,dt);if(phase==='fight'&&act!=='vent')hot=damp(hot,act==='rest'||act==='walk'?.15:hot,2,dt)
   const on=lit*flick*(phase==='dying'||phase==='down'?1:1-.35*(1-e.hp/HP)*Math.random());mat.u.angry.value=anger;glow[1]=on*(1.6+.5*Math.sin(now*6)+1.8*anger*(.6+.4*Math.sin(now*(14+22*warnK))));for(const q of rig.eyes){q.material.opacity=Math.min(.95,on*(mat.u.lids.value<.3?.16:mat.u.lids.value<1?.32:.5)+.4*anger*on);q.material.color.copy(color.set(0xff2a14)).lerp(mat.u.tone.value,anger)};glow[2]=on*(1+.6*Math.sin(now*3.1)+anger);glow[3]=phase==='down'?.05:on*(.35+1.9*heat*(.8+.2*Math.sin(now*31)));glow[4]=act==='stream'?Math.min(1,glow[4]+dt*.8):Math.max(0,glow[4]-dt*.25)
   dark.visible=high<HANG-.5;dark.position.set(e.p.x,.02,e.p.z);dark.scale.setScalar(8.4-high*.4);dark.material.opacity=clamp(1.3-high*.13,.2,1)
   if(beam.visible){root.worldToLocal(pulse.getWorldPosition(b));c.set(p.x,p.y-.25,p.z).sub(b);const l=c.length();beam.position.copy(b);beam.quaternion.setFromUnitVectors(up,c.divideScalar(l));beam.scale.set(1,l,1);beam.material.opacity=.3+.6*Math.abs(Math.sin(now*20))}
   if(wave){waveR+=9*dt;const far=Math.hypot(p.x-wave.x,p.z-wave.z);if(!wave.hit&&Math.abs(far-waveR)<.55){wave.hit=true;if(drive.feet<.32&&!(drive.dash>0)){ctx.wound(18,wave);ctx.kick(1.2)}else ctx.say('CLEARED IT',.8)}wave_.visible=waveR<8;wave_.position.set(wave.x,.02,wave.z);wave_.scale.set(waveR,1,waveR);wave_.material.opacity=.7*(1-waveR/8);if(waveR>=8)wave=null}
   if(!wave)wave_.visible=false
  }}
 api.clear();return api
}
export const walkerReady=load
