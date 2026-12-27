import * as T from 'three'
import {V,glow} from './city'
import {cast,gait,tailors,wrapper} from './troops'
import {recruit,squad,alert} from './squad'
import {along,carry,settle,straight,want,JOG,RUN,STALK} from './stride'
import {marks,ribbon} from './duel'
import {trail} from './machines'
import {burst,fork,puff} from './sparks'
import {fireBolt,flare} from './shots'
import {mode} from './mode'
import {drive} from './drive'

// The four specialists, each with one thing that has to be answered in its own way (tools/make_foes.py):
//   sniper   hangs back and puts a red line on him. When the line stops following, step off it.
//   breaker  a walking wall. His slow round strips the whole shield; the pack on his back is what to shoot.
//   blade    under a cloak until it strikes. The shimmer and the line on the floor give it away.
//   husk     grown, not born. Fast, comes in leaps, open in the chest.
// A floor lists them as foes: [[kind, x, z, where he looks], ...]; more than one may be told to wait: 'held'.
export const KINDS={
 sniper:{name:'Sniper',hp:3,worth:null,pay:120,tip:'SNIPER  //  Step off the line when it stops',tip2:'sniper'},
 breaker:{name:'Shield breaker',hp:13,tall:2.25,girth:.22,pay:300,metal:true,sturdy:true,worth:{head:1.3,core:3.4,leg:.45,'':.5},cell:{y:1.72,out:-.42,size:.34},tip:'SHIELD BREAKER  //  Shoot the pack on his back'},
 blade:{name:'Swordsman',hp:5,pay:220,tip:'SOMETHING IS CLOAKED  //  Watch for the shimmer'},
 husk:{name:'Husk',hp:3.4,tall:1.95,pay:90,sap:true,worth:{head:1.6,core:3,leg:.8,'':1},cell:{y:1.44,out:.18,size:.22},tip:'HUSK  //  Shoot the light in its chest'}}
const {damp,clamp,smoothstep}=T.MathUtils,wrap=x=>Math.atan2(Math.sin(x),Math.cos(x)),rand=k=>(Math.random()-.5)*k
const a=new V(),b=new V(),c=new V(),step=new V(),up=new V(0,1,0),axis=new V(0,0,1)

// ---------------------------------------------------------------- how they look
const maps=import.meta.glob('./models/troops/{sniper,breaker,blade,husk}_*.webp',{query:'?url',import:'default',eager:true}),pictures={},tl=new T.TextureLoader()
const load=(n,srgb)=>{if(!pictures[n]){const t=pictures[n]=tl.load(maps[`./models/troops/${n}.webp`]);t.flipY=false;t.anisotropy=4;if(srgb)t.colorSpace=T.SRGBColorSpace}return pictures[n]}
// lamp: which of the painted colours are lights, and what they burn like. fill: what the room gives back.
const LOOK={
 sniper:{lamp:'smoothstep(.22,.5,p.r-1.5*max(p.g,p.b))',light:'vec3(3.4,.22,.10)',fill:'vec3(.30,.32,.37)',rim:'vec3(.34,.40,.50)',rough:.62,metal:.25,lift:1.15},
 breaker:{lamp:'smoothstep(.55,.85,p.r-p.b)*smoothstep(.55,.75,p.r)',light:'vec3(3.2,1.25,.18)',fill:'vec3(.27,.27,.29)',rim:'vec3(.36,.38,.42)',rough:.5,metal:.45,lift:1.25},
 blade:{lamp:'smoothstep(.10,.32,p.r-1.8*max(p.g,p.b))',light:'vec3(2.6,.16,.10)',fill:'vec3(.30,.32,.37)',rim:'vec3(.36,.42,.52)',rough:.46,metal:.35,lift:.95},
 husk:{lamp:'smoothstep(.06,.30,p.b-1.1*p.g)*smoothstep(.25,.6,p.b)',light:'vec3(1.7,.55,3.4)',fill:'vec3(.24,.23,.27)',rim:'vec3(.34,.20,.62)',rough:.42,metal:0.,lift:1.1}}
for(const kind in LOOK)tailors[kind]=()=>{
 const L=LOOK[kind],own={t:{value:0},ghost:{value:0},hurt:{value:0},burn:{value:1},melt:{value:0},span:{value:.0001167}},ao=load(kind+'_ao')
 const dress=(m,part)=>{m.customProgramCacheKey=()=>'foe'+kind+part;m.onBeforeCompile=s=>{Object.assign(s.uniforms,own)
  s.vertexShader='varying vec3 at;uniform float span;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n at=position*span;')
  s.fragmentShader=`varying vec3 at;uniform float t,ghost,hurt,burn,melt;
  float wob(vec3 p){return sin(p.x*17.+sin(p.y*13.)*1.7)*sin(p.y*19.+sin(p.z*11.)*1.9)*.5+.25*sin(p.z*41.+p.x*37.)*sin(p.y*43.);}\n`+s.fragmentShader
  .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n float gone=wob(at*1.6)*.5+.5;if(melt>0.&&gone<melt*1.3)discard;')
  .replace('#include <color_fragment>',`#include <color_fragment>
  float lamp=0.;${part==='body'?`{vec3 p=pow(diffuseColor.rgb,vec3(.4545));lamp=${L.lamp};}diffuseColor.rgb*=${L.lift.toFixed(2)};`:''}`)
  .replace('#include <opaque_fragment>',`{vec3 eye=normalize(vViewPosition),upw=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float rim=pow(1.-abs(dot(normal,eye)),3.);
  outgoingLight+=diffuseColor.rgb*${L.fill}*(.6+.5*dot(normal,upw))+${L.rim}*rim*(.18+.5*max(0.,dot(normal,upw)+.25));
  outgoingLight+=${L.light}*lamp*burn*(.75+.25*sin(t*3.+at.y*5.));outgoingLight+=vec3(1.,.9,.8)*hurt*(rim+.12);
  ${kind==='husk'?'if(melt>0.)outgoingLight+=vec3(.7,.2,1.6)*(1.-smoothstep(0.,.14,gone-melt*1.3))*1.6;':''}
  // Under the cloak: nothing but a bent edge, and a tremble of light that runs up him
  float shiver=pow(.5+.5*sin(at.y*26.-t*7.+sin(at.x*21.)*1.4),10.);
  outgoingLight=mix(outgoingLight,vec3(.42,.62,.80)*(rim*1.1+shiver*.10)+vec3(1.,.2,.12)*lamp*.10,ghost);diffuseColor.a=mix(1.,.035+.42*rim+.05*shiver,ghost);}
  #include <opaque_fragment>`)};m.transparent=kind==='blade';return m}
 const out={p_body:dress(new T.MeshStandardMaterial({map:load(kind+'_base',true),normalMap:load(kind+'_normal'),normalScale:new T.Vector2(1.1,1.1),aoMap:ao,aoMapIntensity:1.1,roughness:L.rough,metalness:L.metal}),'body'),
  p_gear:dress(new T.MeshStandardMaterial({color:0x2a2e35,roughness:.36,metalness:.6}),'gear'),led:new T.MeshBasicMaterial({color:0xff3a22,transparent:kind==='blade'})}
 out.own=own;return out
}
// ---------------------------------------------------------------- one of them
const pool={}
function make(kind){
 const e=wrapper(kind);cast(kind)
 Object.assign(e,{foe:kind,kind:KINDS[kind],own:{},metal:!!KINDS[kind].metal,sap:!!KINDS[kind].sap,sturdy:!!KINDS[kind].sturdy,tall:KINDS[kind].tall,girth:KINDS[kind].girth||0,worth:KINDS[kind].worth,cell:KINDS[kind].cell})
 // What each needs beside his body
 if(kind==='sniper'){
  const thin=new T.CylinderGeometry(1,1,1,6,1,true).rotateX(Math.PI/2).translate(0,0,.5),mat=o=>new T.MeshBasicMaterial({color:0xff2a1c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false})
  const g=e.own.line=new T.Group();g.core=new T.Mesh(thin,mat(.9));g.soft=new T.Mesh(thin,mat(.16));g.add(g.core,g.soft);e.own.dot=glow(new T.Group(),0,0,0,.3,.3,0xff3a24)
 }
 if(kind==='breaker'){const orb=e.own.orb=new T.Group();orb.add(new T.Mesh(new T.IcosahedronGeometry(.17,2),new T.MeshBasicMaterial({color:0xfff0cf})));orb.halo=glow(orb,0,0,0,1.6,1.6,0xffa030);orb.v=new V()}
 return e
}
export const isFoe=e=>!!e.foe
// The files a floor will want, fetched while he is still on the one before it.
export function summon(list=[]){for(const [kind] of list)cast(kind)}
export function enlist(list=[],level,enemies){
 const count={}
 for(const kind in pool)for(const e of pool[kind]){e.g.visible=false;stow(e)}
 list.forEach(([kind,x,z,look=0,held],i)=>{
  const n=count[kind]=(count[kind]??-1)+1,k=KINDS[kind],e=(pool[kind]??=[])[n]??(pool[kind][n]=make(kind));e.g.scale.setScalar(kind==='husk'?1-.05*(n%3):1)
  e.p.set(x,level.heightAt?.(x,z)??0,z);e.g.rotation.set(0,look,0);e.body.rotation.set(0,0,0);e.body.position.set(0,0,0);e.head.visible=e.aura.visible=true;e.pulse.visible=false
  const hp=k.hp*mode.hp;Object.assign(e,{down:0,settle:0,weight:0,lean:0,duck:0,burst:0,seed:20+i*1.37,alert:false,phase:i,hp,max:hp,timer:1,flinch:0,lastFlinch:0,strike:0,power:6,gaze:look,stun:0,zap:0,held:held==='held',extra:false,clip:null,die:'die1',thrown:null,signal:0,was:0})
  recruit(e,i,[x,z,'stand',null,look]);e.idle='idle';if(kind==='blade'||kind==='husk')e.duty=null
  Object.assign(e.own,{act:'wait',t:0,left:0,hit:false,ghost:kind==='blade'?1:0,ghostTo:kind==='blade'?1:0,cool:1.5+Math.random(),told:false,lost:0,turn:i%2?1:-1,vx:0,vz:0,shots:0})
  const o=coat(e);if(o){o.melt.value=0;o.ghost.value=e.own.ghost}
  level.root.add(e.g);if(e.own.line)level.root.add(e.own.line,e.own.dot.parent);if(e.own.orb)level.root.add(e.own.orb);if(kind==='blade'){e.own.fx??=marks(level.root);e.own.cut??=ribbon(level.root,'1.,.10,.05','1.,.75,.6');level.root.add(e.own.fx.line,e.own.cut.mesh)}if(kind==='breaker'){e.own.fx??=marks(level.root);level.root.add(e.own.fx.ring)}
  stow(e);e.g.visible=!e.held;enemies.push(e)
 })
}
const coat=e=>e.model?.coat?.own
function stow(e){const o=e.own;if(o.line)o.line.visible=o.dot.visible=false;if(o.orb)o.orb.visible=o.live=false;if(o.fx)o.fx.line.visible=o.fx.ring.visible=false;if(o.cut)o.cut.mesh.visible=false}
// Nobody's thumb or eye is helped to somebody who cannot be seen.
export const unseen=e=>e.foe==='blade'&&e.own.ghost>.5

// ---------------------------------------------------------------- moving the ones that carry no rifle
function play(e,clip,rate=1,again=false){if(again&&e.model?.actions[clip])e.model.actions[clip].reset();e.clip=clip;e.rate=rate}
const length=(e,clip)=>e.model?.actions[clip]?.getClip().duration||.9
const paced=(e,clip,v)=>play(e,clip,clamp(v/(gait[e.foe]?.[clip]||1.4),.5,2.2))
function pose(e,dt){
 const m=e.model;if(!m)return
 for(const k in m.actions){const n=m.actions[k],on=k===e.clip;n.w=damp(n.w,on?1:0,e.clip==='slashA'||e.clip==='slashB'||e.clip==='lunge'?18:11,dt)
  if(n.w>.004){if(!n.isRunning())n.reset().play();n.setEffectiveWeight(n.w);n.timeScale=on?e.rate??1:n.timeScale}else if(n.isRunning()){n.stop();n.w=0}}
 m.mixer.update(dt)
}
const ahead=(e,o=step)=>o.set(Math.sin(e.g.rotation.y),0,Math.cos(e.g.rotation.y))
const turn=(e,to,dt,rate)=>{e.g.rotation.y+=wrap(to-e.g.rotation.y)*(1-Math.exp(-dt*rate))}
const towards=(e,p)=>Math.atan2(p.x-e.p.x,p.z-e.p.z)
const go=(e,act,left=0)=>{e.own.act=act;e.own.t=0;e.own.left=left;e.own.hit=false}
// Way round to him: straight if there is nothing between, else by the floor's own map.
function chase(e,p,v,dt,ctx,weave=0){
 const d=Math.hypot(p.x-e.p.x,p.z-e.p.z)||1
 if(d<9&&straight(ctx.level,e.p,p))step.set((p.x-e.p.x)/d,0,(p.z-e.p.z)/d);else if(!ctx.level.downhill(e.p,step))step.set((p.x-e.p.x)/d,0,(p.z-e.p.z)/d)
 if(weave){const x=step.x,z=step.z;step.set(x-z*weave,0,z+x*weave).normalize()}
 for(const o of ctx.enemies)if(o!==e&&o.hp&&o.foe===e.foe){const x=e.p.x-o.p.x,z=e.p.z-o.p.z,q=x*x+z*z;if(q<1.7&&q>1e-4){step.x+=x/q*.5;step.z+=z/q*.5}}
 if(v>4.5)ctx.level.glass?.crash?.(c.set(e.p.x,1,e.p.z),step,.55)
 a.copy(e.p);ctx.move(e.p,step.x*v*dt,step.z*v*dt);turn(e,Math.atan2(step.x,step.z),dt,9);return a.distanceTo(e.p)
}
// A blow at arm's length. Dashing goes through it.
function reach(e,p,far,arc,damage,ctx,shove=5){
 const o=e.own,d=Math.hypot(p.x-e.p.x,p.z-e.p.z);ahead(e,b);if(o.hit||d>far||((p.x-e.p.x)*b.x+(p.z-e.p.z)*b.z)/Math.max(.01,d)<arc||Math.abs(p.y-1.57-e.p.y)>1.6)return
 o.hit=true;if(drive.dash>0||drive.slide>0&&damage>24){ctx.say('EVADED',.9);return}
 ctx.strike(damage,e.p);ctx.kick(1.5);ctx.sound('slashHit',e.p,.9);ctx.knock(b.x*shove,b.z*shove)
}
const tell=(e,ctx)=>{if(e.own.told||ctx.told[e.foe]>=2)return;e.own.told=true;ctx.told[e.foe]=(ctx.told[e.foe]||0)+1;ctx.say(e.kind.tip,3.4)}

// ---------------------------------------------------------------- the sniper
function muzzleOf(e,root,o){if(e.model?.muzzle&&e.g.visible){e.model.muzzle.updateWorldMatrix(true,false);return root.worldToLocal(e.model.muzzle.getWorldPosition(o))}return o.set(e.p.x+Math.sin(e.g.rotation.y)*.9,e.p.y+1.35-(e.duck||0),e.p.z+Math.cos(e.g.rotation.y)*.9)}
function sniper(e,p,visible,dt,ctx,time){
 const o=e.own,{level}=ctx,d=Math.hypot(p.x-e.p.x,p.z-e.p.z);o.t+=dt;want(e,0,0);e.aimed=true;e.running=false;e.mood='fight';e.alert=false
 o.at??=new V();o.way??=new V();if(visible){o.lost=0;e.memory=9;e.lastSeen.copy(p)}else o.lost+=dt
 const calm=()=>{o.line.visible=o.dot.visible=false}
 if(o.act==='wait'||o.act==='run'){
  calm();e.path=e.path||null
  if(o.act==='wait'&&visible&&d>7.5&&o.t>o.left){go(e,'track');o.at.copy(p).add(c.set(rand(3),-.5,rand(3)));ctx.sound('sentryLock',e.p,1.1);tell(e,ctx)}
  else if((!e.path&&(o.t>o.left||d<7.5)&&(e.think=(e.think||0)-dt)<=0)){
   // Somewhere far off that still looks at him
   e.think=.7;let best=null,score=-1e9
   for(const s of level.spots){const go_=Math.hypot(s.x-e.p.x,s.z-e.p.z),far=Math.hypot(s.x-p.x,s.z-p.z);if(go_>26||far<11||far>38||!level.free(s)||ctx.enemies.some(q=>q!==e&&q.hp&&q.spot&&Math.hypot(q.spot.x-s.x,q.spot.z-s.z)<1.7))continue
    const n=-Math.abs(far-22)*.35-go_*.3+(go_>3?2:0)+rand(2);if(n>score&&ctx.clear(a.set(s.x,1.5,s.z),e.lastSeen)){score=n;best=s}}
   const way=best&&level.route(e.p,best);if(way){e.path=way;e.spot=best;go(e,'run')}else if(d<7.5&&visible){go(e,'track');o.at.copy(p)}
   // Nowhere that looks at him: go and find him, as far as the first sight of him
   else if(!visible&&o.lost>1){e.path=level.route(e.p,e.lastSeen);e.spot=null;if(e.path)go(e,'run')}
  }
  if(e.path?.length){const n=e.path.at(-1),left=Math.hypot(n.x-e.p.x,n.z-e.p.z);e.running=left>2;e.aimed=!e.running
   if(along(e,e.path,(left>2?e.spot?RUN:JOG:STALK)*.95,level)||e.blocked>.6||!e.spot&&visible&&d>8){e.path=null;e.blocked=0;go(e,'wait',.35)}else if(e.running)e.gaze=Math.atan2(e.wx,e.wz)}
  if(!e.path||!e.running)e.gaze=towards(e,e.lastSeen)
 }else{
  e.path=null;const lock=o.act==='lock',late=o.act==='late'
  if(o.act==='track'){
   const n=1-Math.exp(-dt*(2.6+1.6*o.t)*mode.wits);if(visible)o.at.lerp(c.set(p.x+drive.vx*.10,p.y-.32,p.z+drive.vz*.10),n);if(o.lost>.55){calm();go(e,'wait',.3)}
   else if(o.t>1.75/mode.wits&&o.at.distanceTo(p)<1.4){go(e,'lock',.46/Math.sqrt(mode.wits));ctx.sound('droidCharge',p,.9);muzzleOf(e,level.root,a);o.way.subVectors(o.at,a).normalize()}
  }else if(lock&&o.t>o.left){
   muzzleOf(e,level.root,a);const wall=ctx.reach(a,o.way),along_=clamp(b.subVectors(p,a).dot(o.way),0,wall),near=b.copy(o.way).multiplyScalar(along_).add(a),off=Math.hypot(near.x-p.x,near.z-p.z),high=near.y-p.y
   c.copy(o.way).multiplyScalar(Math.min(wall,90)).add(a);fireBolt(a,c,null,0,2.4,true);trail(a,c,0xff5a2c,.045,.045,.55);ctx.sound('sniperShot',e.p,1.6);flare(a.clone(),70,0xff8040,9,9);e.blink=.12;ctx.level.glass?.shoot?.(a,o.way,wall)
   if(off<.42&&high<.35&&high>-1.35){if(drive.dash>0)ctx.say('EVADED',.9);else{ctx.strike(58,e.p);ctx.kick(2);ctx.knock(o.way.x*3,o.way.z*3)}}else if(off<1.6)ctx.sound('dash',p,.5)
   o.shots++;go(e,'late',.5)
  }else if(late&&o.t>o.left){calm();if(o.shots%2===0||d<9){e.think=0;go(e,'wait',0);o.left=99*0}else go(e,'wait',1.5/mode.tempo)}
  if(o.act==='track'||o.act==='lock'){
   muzzleOf(e,level.root,a);const way=o.act==='lock'?c.copy(o.way):c.subVectors(o.at,a).normalize(),far=Math.min(ctx.reach(a,way),80),hot=o.act==='lock'
   o.line.visible=o.dot.visible=true;o.line.position.copy(a);o.line.quaternion.setFromUnitVectors(axis,way);// (it stops short of his own eyes: end on, a line is a wall of red)
   const w=hot?.014+.005*Math.sin(time*70):.009+.002*Math.sin(time*31),reach_=Math.min(far,Math.max(1,a.distanceTo(p)-1.5));o.line.core.scale.set(w,w,reach_);o.line.soft.scale.set(w*4,w*4,reach_);o.line.core.material.opacity=hot?1:.75;o.line.soft.material.opacity=hot?.34:.13
   o.dot.position.copy(way).multiplyScalar(Math.max(.1,Math.min(far,hot?far:a.distanceTo(o.at)+.0)-.06)).add(a);o.dot.scale.setScalar(hot?.75:.4)
   e.gaze=Math.atan2(way.x,way.z)
  }else calm()
  if(d<4&&o.act==='track')want(e,(e.p.x-p.x)/d*1.6,(e.p.z-p.z)/d*1.6)
 }
 carry(e,dt,ctx);e.want=0;e.duck=damp(e.duck,0,6,dt)
}
// ---------------------------------------------------------------- the shield breaker
function breaker(e,p,visible,dt,ctx,time){
 const o=e.own,{level}=ctx,d=Math.hypot(p.x-e.p.x,p.z-e.p.z),was=e.heading;o.t+=dt;want(e,0,0);e.running=false;e.mood='fight';e.alert=false;e.aimed=true
 if(visible){o.lost=0;e.memory=11;e.lastSeen.copy(p)}else o.lost+=dt
 e.gaze=towards(e,e.lastSeen);o.cool-=dt
 const raw=Math.abs(wrap(towards(e,p)-e.g.rotation.y)),off=Math.abs(wrap(towards(e,p)-e.g.rotation.y-(e.twist||0)));if(raw>.12)e.shuffle=true
 switch(o.act){
 case 'wait':{
  tell(e,ctx)
  if(d>10||!visible){if((e.think=(e.think||0)-dt)<=0||!e.path){e.think=1.1;e.path=level.route(e.p,e.lastSeen)}if(e.path?.length&&along(e,e.path,1.5,level))e.path=null}
  else if(d<5&&d>3.4)want(e,(p.x-e.p.x)/d*1.3,(p.z-e.p.z)/d*1.3)
  if(d<3.6&&off<1.3&&o.t>.4){go(e,'stamp',.72);ctx.sound('walkerGroan',e.p,.7)}
  else if(visible&&o.cool<=0&&off<.35&&d>3&&d<30){go(e,'charge',1.15/Math.sqrt(mode.tempo));ctx.sound('punchCharge',e.p,1.3)}
  break}
 case 'charge':{e.path=null;const u=Math.min(1,o.t/o.left);o.orb.visible=true;muzzleOf(e,level.root,o.orb.position);o.orb.scale.setScalar(.2+.9*u);if(Math.random()<dt*24)fork(o.orb.position,.4,0xffc070)
  if(u>=1){o.live=true;o.fly=0;c.set(p.x+drive.vx*.3,p.y-.25,p.z+drive.vz*.3).sub(o.orb.position).normalize();ahead(e,b);if(c.dot(b)<.8)c.copy(b);o.orb.v.copy(c).multiplyScalar(15.5);ctx.sound('cannon',e.p,1.3);flare(o.orb.position.clone(),80,0xffa040,8,9);e.blink=.12;o.cool=2.5/mode.tempo+Math.random();go(e,'rest',.7)}
  break}
 case 'stamp':{const u=o.t/o.left,r=o.fx.ring;r.visible=true;r.position.set(e.p.x,e.p.y+.04,e.p.z);r.scale.setScalar(4.1);r.material.color.setHex(0xffa030);r.material.opacity=.25+.6*u
  if(u>=1){r.visible=false;ctx.sound('walkerSlam',e.p,1);ctx.kick(1.8);for(let i=0;i<9;i++){const h=i*.7;puff(a.set(e.p.x+Math.sin(h)*1.8,e.p.y+.2,e.p.z+Math.cos(h)*1.8),.8,.9,0x5c5650)}
   if(d<4.1&&!drive.air){if(drive.dash>0)ctx.say('EVADED',.9);else{ctx.strike(30,e.p);ctx.knock((p.x-e.p.x)/d*9,(p.z-e.p.z)/d*9)}}go(e,'rest',1.1)}break}
 case 'rest':if(o.t>o.left)go(e,'wait')
 }
 carry(e,dt,ctx)
 // All that armour comes round slowly: there is time to get behind him
 const most=(o.act==='rest'?.35:o.act==='charge'?.8:1.15)*dt,by=clamp(wrap(e.heading-was),-most,most);e.heading=wrap(was+by);e.g.rotation.y=e.heading;e.twist=clamp(e.twist,-.4,.4)
 if((o.stride=(o.stride||0)+e.travel)>1.05){o.stride=0;if(d<24)ctx.sound('walkerStep',e.p,.42)}
}
function orbit(e,p,dt,ctx){
 const o=e.own,orb=o.orb;o.fly+=dt;a.copy(orb.position);const v=orb.v.length()*dt,wall=ctx.reach(a,c.copy(orb.v).normalize()),near=wall<v;orb.position.addScaledVector(orb.v,dt);trail(a,orb.position,0xffa040,.09,.09,.3)
 const far=orb.position.distanceTo(b.set(p.x,p.y-.3,p.z));if(!(far<.85||near||o.fly>3.2||orb.position.y<.12))return
 o.live=orb.visible=false;if(near)orb.position.copy(a).addScaledVector(c,Math.max(0,wall-.15))
 burst(orb.position,up,34,7,0xffc060);flare(orb.position.clone(),150,0xffa040,6,12);for(let i=0;i<4;i++){fork(orb.position,.9,0xffd090);puff(orb.position,.7,.9,0x4a3c30)}ctx.sound('shock',orb.position,1)
 if(far<2.5&&(far<.9||ctx.clear(orb.position,p))){if(drive.dash>0){ctx.say('EVADED',.9);return}ctx.bare(orb.position);ctx.strike(far<.9?16:7,orb.position);ctx.kick(2);const l=Math.hypot(orb.v.x,orb.v.z)||1;ctx.knock(orb.v.x/l*6,orb.v.z/l*6)}
}
// ---------------------------------------------------------------- the cloaked swordsman
function blade(e,p,visible,dt,ctx,time){
 const o=e.own,d=Math.hypot(p.x-e.p.x,p.z-e.p.z),line=o.fx.line,quick=.8+.2*mode.wits;o.t+=dt;o.hot=0
 if(e.flinch>0&&!o.stung){o.stung=true;if(o.act==='lurk'||o.act==='wait'){o.ghostTo=0;line.visible=false;ctx.sound('cloak',e.p,.8);play(e,'hit',1.2,true);go(e,'rest',.8)}}else if(e.flinch<=0)o.stung=false
 switch(o.act){
 case 'wait':play(e,'ready',.7);turn(e,towards(e,p),dt,2);if(visible||d<17&&!ctx.hidden&&(ctx.loud||d<8)){go(e,'lurk',1.4);tell(e,ctx)}break
 // Round him, never quite in front, until there is room for the rush
 case 'lurk':{
  o.ghostTo=1;const near=d<6.2,v=(near?2.6:4.6)*quick
  if(near||d<9&&visible){const h=towards(e,p),s=o.turn,x=Math.cos(h)*s,z=-Math.sin(h)*s,k=clamp(5.6-d,-1,1);b.copy(e.p);ctx.move(e.p,(x-Math.sin(h)*k)*v*dt,(z-Math.cos(h)*k)*v*dt);if(b.distanceTo(e.p)<v*dt*.35)o.turn=-s;turn(e,h,dt,8);paced(e,s>0?'strafeL':'strafeR',v)}
  else{chase(e,p,v,dt,ctx);paced(e,'jog',v)}
  if((o.step=(o.step||0)+v*dt)>1.5){o.step=0;if(d<9)puff(a.set(e.p.x,e.p.y+.06,e.p.z),.22,.5,0x58626a)}
  if(o.t>o.left&&d<8.4&&d>2&&visible&&straight(ctx.level,e.p,p)&&!ctx.enemies.some(q=>q!==e&&q.foe==='blade'&&q.hp&&/wind|dash|cut/.test(q.own.act))){o.ghostTo=0;ctx.sound('cloak',e.p,1.2);play(e,'ready',.6);e.memory=9;go(e,'wind',.66/quick)}
  break}
 case 'wind':{const u=o.t/o.left;if(u<.8)turn(e,towards(e,p),dt,14);line.visible=true;line.position.set(e.p.x,e.p.y+.04,e.p.z);line.rotation.y=e.g.rotation.y;line.scale.set(.35+.35*(1-u),1,9);line.material.opacity=.2+.6*u;o.hot=u
  if(u>=1){line.visible=false;play(e,'lunge',1.1,true);go(e,'dash',9/(23*quick));o.last=e.p.clone();ctx.sound('dash',e.p,1.1)}break}
 case 'dash':{o.hot=1;ahead(e,c);b.copy(e.p);const v=23*quick*dt;for(let i=0;i<4;i++)if(Math.hypot(p.x-e.p.x,p.z-e.p.z)>1.15)ctx.move(e.p,c.x*v/4,c.z*v/4);for(const y of [.5,1.05,1.55])trail(a.set(b.x,y,b.z),step.set(e.p.x,y,e.p.z),0xff4a30,.04,.04,.26);reach(e,p,1.7,-.1,30,ctx)
  if(o.t>o.left||b.distanceTo(e.p)<v*.3||d<1.25){if(d<4&&!o.hit){play(e,'slashA',1.25,true);go(e,'cut',length(e,'slashA')/1.25)}else go(e,'rest',1.5/mode.tempo)}break}
 case 'cut':{const u=o.t/o.left;o.hot=u>.2&&u<.6?1:.2;if(u<.35)turn(e,towards(e,p),dt,8);if(d>1.7&&u<.45){ahead(e,c);ctx.move(e.p,c.x*4*dt,c.z*4*dt)}if(u>.28&&u-dt/o.left<=.28)ctx.sound('slash',e.p,.8);if(u>.34&&u<.56)reach(e,p,2.3,.2,20,ctx,3);if(u>=.92)go(e,'rest',1.6/mode.tempo);break}
 case 'rest':if(e.clip!=='hit'||o.t>.35)play(e,'ready',1);turn(e,towards(e,p),dt,3);if(o.t>o.left){ctx.sound('cloak',e.p,1);for(let i=0;i<4;i++)puff(a.set(e.p.x+rand(.6),.4+Math.random()*1.1,e.p.z+rand(.6)),.45,.7,0x3a444c);o.turn*=-1;o.ghostTo=1;go(e,'lurk',1.7+Math.random()*1.4)}
 }
}
// ---------------------------------------------------------------- the husk
function husk(e,p,visible,dt,ctx,time){
 const o=e.own,d=Math.hypot(p.x-e.p.x,p.z-e.p.z),quick=.86+.14*mode.wits;o.t+=dt;o.cool-=dt
 switch(o.act){
 case 'wait':play(e,'kneel',.5);if(e.memory>0||ctx.loud&&d<26||visible&&d<13){play(e,'ready',1.6);go(e,'rouse',.35+.5*Math.random());ctx.sound('huskCry',e.p,1.2);tell(e,ctx)}break
 case 'rouse':turn(e,towards(e,p),dt,7);if(o.t>o.left)go(e,'run');break
 case 'run':{
  const v=6.3*quick*(e.flinch>0?.45:1),q=chase(e,p,v,dt,ctx,d>4?.5*Math.sin(time*3.4+e.seed*3):0);paced(e,'sprint',Math.max(3,q/Math.max(dt,1e-4)));o.stride=(o.stride||0)+q;if(o.stride>1.5){o.stride=0;if(d<16)ctx.sound('huskStep',e.p,.4)}
  if(d<1.9){play(e,o.turn>0?'slashA':'slashB',1.5,true);o.turn*=-1;go(e,'claw',length(e,'slashA')/1.5)}
  else if(d<6&&d>3&&visible&&o.cool<=0&&straight(ctx.level,e.p,p)){play(e,'ready',2);go(e,'coil',.34/quick);ctx.sound('huskCry',e.p,.7)}
  break}
 case 'coil':turn(e,towards(e,p),dt,16);e.body.position.y=-.16*Math.sin(Math.PI*.5*Math.min(1,o.t/o.left));if(o.t>o.left){play(e,'lunge',1.2,true);go(e,'leap',.46);o.cool=2.6+Math.random()*1.6}break
 case 'leap':{const u=o.t/o.left;ahead(e,c);const v=14*quick*dt;for(let i=0;i<3;i++)if(Math.hypot(p.x-e.p.x,p.z-e.p.z)>1.05)ctx.move(e.p,c.x*v/3,c.z*v/3);e.body.position.y=.75*Math.sin(Math.PI*Math.min(1,u))-.16*(1-u);reach(e,p,1.6,-.1,18,ctx,4);if(u>=1||d<1.1){e.body.position.y=0;go(e,'back',.55)}break}
 case 'claw':{const u=o.t/o.left;if(u<.5)turn(e,towards(e,p),dt,10);if(u>.26&&u-dt/o.left<=.26)ctx.sound('slash',e.p,.55);if(u>.32&&u<.6)reach(e,p,2.1,.2,10,ctx,2);if(u>.85){if(Math.random()<.4&&d<2.2){play(e,'slashB',1.5,true);go(e,'claw',o.left)}else go(e,'back',.5)}break}
 case 'back':{const h=towards(e,p),v=3.6;ctx.move(e.p,(-Math.sin(h)*.7+Math.cos(h)*o.turn)*v*dt,(-Math.cos(h)*.7-Math.sin(h)*o.turn)*v*dt);turn(e,h,dt,9);paced(e,'back',v);if(o.t>o.left)go(e,'run')}
 }
}
const MIND={sniper,breaker,blade,husk}
// One frame of one of them, alive or not.
export function foe(e,p,visible,dt,ctx,time,animate){
 const o=e.own,k=coat(e),rifle=e.foe==='sniper'||e.foe==='breaker'
 if(k){k.t.value=time%200;k.hurt.value=Math.max(0,Math.max(k.hurt.value-dt*5,e.flinch>.1?.8:0));k.burn.value=damp(k.burn.value,e.hp?o.act==='charge'?2.6:e.foe==='breaker'&&o.act==='rest'?1.5:1+(o.hot||0)*1.2:0,6,dt)}
 if(e.own.live)orbit(e,p,dt,ctx)
 if(!e.hp){
  const first=!o.dead;if(first){o.dead=true;const orb=o.live;stow(e);if(orb)o.live=o.orb.visible=true;if(e.foe==='breaker'){burst(a.set(e.p.x,1.7,e.p.z),up,40,6,0xffb050);for(let i=0;i<4;i++)puff(a,1,1.4,0x3c342c);ctx.sound('frag',e.p,.6)}if(e.sap)ooze(e,14)}
  o.ghostTo=0;o.ghost=damp(o.ghost,0,8,dt);if(k)k.ghost.value=o.ghost
  if(e.settle!==1){e.down=Math.min(1,e.down+dt/(e.foe==='breaker'?1.5:1.05));animate(e,dt,0,time);if(e.down>=1&&(e.settle=(e.settle||0)+dt)>.5)e.settle=1}
  // A husk does not keep: it goes back to what it was grown from
  if(e.sap&&k&&e.down>=1&&k.melt.value<1){k.melt.value=Math.min(1,k.melt.value+dt/2.4);if(Math.random()<dt*9)puff(a.set(e.p.x+rand(1.2),e.p.y+.12,e.p.z+rand(1.2)),.3,.9,0x5a3a90);if(k.melt.value>=1)e.g.visible=false}
  return
 }
 o.dead=false
 if(e.stun>0){e.stun-=dt;e.path=null;e.vx=e.vz=0;const orb=o.live;stow(e);if(orb)o.live=o.orb.visible=true;o.ghostTo=0;go(e,'rest',.3);if(rifle)animate(e,dt,0,time);else{play(e,'stunned');pose(e,dt)}if(e.foe==='sniper')go(e,'wait',.4)}
 else if(rifle){
  // Until he knows, a guard like any other
  if(!(e.memory>0)){stow(e);const n=squad(e,p,false,dt,ctx);e.duck=damp(e.duck,0,6,dt)}
  else{if(!o.met){o.met=true;alert(ctx.enemies,e.p,11,p);if(!ctx.loud){e.callIn=1.1/mode.wits}}
   if(e.callIn>0){e.signal=Math.max(e.signal||0,.2);if((e.callIn-=dt)<=0){e.callIn=0;ctx.call(e)}}
   e.memory=Math.max(.01,e.memory-dt);if(e.memory<=.02&&o.lost>9){e.memory=0;o.met=false;e.path=null;go(e,'wait')}else MIND[e.foe](e,p,visible,dt,ctx,time)}
  animate(e,dt,e.travel||0,time)
 }else{if(e.foe==='husk')e.memory=Math.max(0,e.memory-dt*.2);MIND[e.foe](e,p,visible,dt,ctx,time)
  const x=e.p.x-p.x,z=e.p.z-p.z,q=Math.hypot(x,z);if(q<.95&&q>.01)ctx.move(e.p,x/q*(.95-q),z/q*(.95-q));pose(e,dt)}
 if(e.foe==='blade'){
  o.ghost=damp(o.ghost,o.ghostTo,7,dt);if(k)k.ghost.value=o.ghost;const led=e.model?.coat?.led;if(led)led.opacity=1-o.ghost;e.g.children[1].visible=o.ghost<.5
  if(e.model){o.hilt??=find(e,'hilt');o.tip??=find(e,'tip');const hot=(o.hot||0)*(1-o.ghost);if(o.hilt&&(hot>.02||o.cut.mesh.visible)){o.hilt.getWorldPosition(a);o.tip.getWorldPosition(b);ctx.level.root.worldToLocal(a);ctx.level.root.worldToLocal(b);o.cut.tick(a,b,hot);o.cool=hot>.02?.3:o.cool-dt;o.cut.mesh.visible=o.cool>0}}
 }
 if(e.flinch>0)e.flinch-=dt
}
const find=(e,n)=>{let f;e.model.root.traverse(q=>{if(!f&&q.name.startsWith(e.foe+'_'+n))f=q});return f}
// What is in a husk instead of blood
export function ooze(e,n=6,at=null,dir=up){a.set(e.p.x,e.p.y+1.25,e.p.z);if(at)a.copy(at);burst(a,dir,n,3.4,0xa070ff);for(let i=0;i<Math.ceil(n/6);i++)puff(a,.4,.7,0x6a48b0)}
