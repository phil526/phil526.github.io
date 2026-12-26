import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {V} from './city'
import {drive} from './drive'
import {marks} from './duel'
import {blast,stunned} from './grenades'
import {chip,flare,scorch} from './shots'
import {burst,puff} from './sparks'
import {neonEnvironment} from './viewmodel'
import modelURL from './models/walker.glb?url'

// The last thing between him and the street: TETSUGUMO, the iron spider (tools/make_walker.py). It
// hangs asleep from the hangar's crane until he walks in. It has four things it can do, and each says
// what is coming: a line of light before the gun, rings on the floor under the rockets and the claws, a
// broad lane before it charges. The gun and the charge overheat it, and while it stands and vents, the
// reactor at its back is the place to hit. His fist and the blast in his arm knock it off its feet.
export const NAME='TETSUGUMO',KANJI='鉄蜘蛛',HP=290
const THIGH=1.75,ANKLE=2.71,STAND=2.5,LOW=1.3,HANG=9.4,HOME=[0,-21],AREA=[-7.5,7.5,-30,-7]
const STAGES=[
 {pace:1.05,rest:.95,menu:['gun','stomp','rockets','gun','charge']},
 {pace:1.16,rest:.8,menu:['rockets','charge','gun','stomp','charge','rockets']},
 {pace:1.34,rest:.5,menu:['charge','gun','rockets','charge','stomp','gun']}]
const {clamp,damp,lerp,smoothstep}=T.MathUtils,turnTo=x=>Math.atan2(Math.sin(x),Math.cos(x)),up=new V(0,1,0)
const a=new V(),b=new V(),c=new V(),m4=new T.Matrix4(),ray=new T.Ray(),X=new V(1,0,0)
let file
const load=()=>file??=(()=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);return l.loadAsync(modelURL).then(g=>{const out={};g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(!o.isMesh)return;let n=o;while(!n.name||/^mesh/i.test(n.name))n=n.parent;out[n.name]=o.geometry.clone().applyMatrix4(o.matrixWorld)});return out})})()

// Corners carry their own colour, roughness, metal, light group and shade. Damage burns it black in patches.
function skin(env){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,envMap:env,envMapIntensity:1.5});m.u={glow:{value:[0,0,.2,.1,0]},burnt:{value:0},struck:{value:0}}
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,m.u)
  s.vertexShader='attribute vec2 uv1;varying vec2 kind,flag;varying vec3 own;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n kind=uv;flag=uv1;own=position;')
  s.fragmentShader=`varying vec2 kind,flag;varying vec3 own;uniform float glow[5],burnt,struck;float worn;int group;
   float h3(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
   float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
   \n`+s.fragmentShader
  .replace('#include <color_fragment>',`group=int(flag.x*8.+.5);float plain=group==0||group==4?1.:0.;worn=n3(own*vec3(9.,3.5,9.))*.6+n3(own*31.)*.4;
   diffuseColor.rgb=vColor.rgb*vColor.rgb;diffuseColor.rgb*=mix(1.,(.8+.62*worn)*1.3,plain);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.32,.31),plain*(1.-kind.y)*smoothstep(.80,.86,worn));
   diffuseColor.rgb*=mix(1.,.12,plain*smoothstep(1.-burnt,1.12-burnt,n3(own*2.7)));`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(kind.x+(.5-worn)*.35,.08,.95);')
  .replace('#include <metalnessmap_fragment>','float metalnessFactor=kind.y*plain;')
  .replace('#include <lights_fragment_end>','irradiance*=mix(.25,1.,flag.y);radiance*=mix(.2,1.,flag.y);\n#include <lights_fragment_end>')
  .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vColor.rgb*vColor.rgb*(1.-plain)*glow[group]*3.;if(group==4)totalEmissiveRadiance+=vec3(1.,.25,.05)*glow[4]*.8*smoothstep(.45,1.1,own.z)+struck*plain*vec3(.35,.14,.08)*flag.y;')
 }
 return m
}
function lettering(){
 const k=document.createElement('canvas');k.width=1024;k.height=256;const g=k.getContext('2d');g.fillStyle='#e8e2d2';g.textBaseline='middle'
 g.font='400 150px Anton,Impact,sans-serif';g.fillText('MIKAGE',10,84);g.font="900 74px 'Noto Sans JP','Yu Gothic',sans-serif";g.fillText('鉄蜘蛛  T-4',14,208);g.fillStyle='#ff7a22';g.fillRect(560,30,20,196);g.font='400 170px Anton,Impact,sans-serif';g.fillText('04',620,130)
 g.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){g.globalAlpha=.5*Math.random();g.fillRect(Math.random()*1024,Math.random()*256,Math.random()*26,1+Math.random()*3)}
 const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
function shadow(){
 const k=document.createElement('canvas');k.width=k.height=128;const g=k.getContext('2d'),r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(0,0,0,.8)');r.addColorStop(.5,'rgba(0,0,0,.45)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128)
 const m=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.renderOrder=1;return m
}

// ctx: enemies, player, clear, move, wound, kick, say, sound(key,at,gain,rate), life(n), over(), music(), done()
export function walker(level,ctx,renderer){
 const root=level.root,G=new T.Group(),body=new T.Group(),head=new T.Group(),spin=new T.Group(),plate=new T.Group(),mat=skin(neonEnvironment(renderer)),fx=marks(root),dark=shadow(),glow=mat.u.glow.value
 G.name='walker';G.add(body,dark);body.add(head,plate);head.position.set(0,.46,.1);head.rotation.order='YXZ';spin.position.set(-1.06,.19,.62);head.add(spin);root.add(G)
 const legs=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([sx,sz],i)=>{const hip=new T.Group(),thigh=new T.Group(),shin=new T.Group(),foot=new T.Group();hip.position.set(sx*1.05,-.06,sz);thigh.position.z=.38;shin.position.z=THIGH;hip.add(thigh);thigh.add(shin);body.add(hip);G.add(foot);return {sx,sz,i,hip,thigh,shin,foot,at:new V(),from:new V(),to:new V(),t:1,lift:.5,raise:0,hold:null,knee:new V()}})
 const pulse=new T.Object3D(),aura=new T.Object3D(),none=new T.Object3D();pulse.position.set(-1.06,.19,1.85);head.add(pulse)
 const e={boss:true,walker:true,name:NAME,g:G,p:new V(),hp:0,max:HP,down:0,flinch:0,duck:0,alert:true,timer:2,power:5,stun:0,look:null,pulse,aura,head:none,memory:9}
 const shells=[...Array(6)].map(()=>{const m=new T.Mesh(new T.CylinderGeometry(.05,.07,.42,10),new T.MeshBasicMaterial({color:0xffb070})),r=new T.Mesh(new T.RingGeometry(.9,1,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xff3a1c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));m.visible=r.visible=false;m.frustumCulled=r.frustumCulled=false;root.add(m,r);return {m,r,from:new V(),to:new V(),t:0,wait:0,live:false,over:0}})
 const beam=new T.Mesh(new T.CylinderGeometry(.006,.006,1,5).translate(0,.5,0),new T.MeshBasicMaterial({color:0xff2a14,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));beam.visible=false;beam.frustumCulled=false;root.add(beam)
 load().then(g=>{const add=(to,n)=>to.add(new T.Mesh(g[n],mat));add(body,'hull');add(plate,'cover');add(head,'turret');add(spin,'barrels');for(const l of legs){add(l.hip,'hip');add(l.thigh,'thigh');add(l.shin,'shin');add(l.foot,'foot')}
  const ink=new T.MeshStandardMaterial({map:lettering(),transparent:true,roughness:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,envMap:mat.envMap,envMapIntensity:.6});const word=(w,x,y,z,ry,rx=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w/4),ink);m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');return m}
  head.add(word(.86,1.376,.29,-.10,Math.PI/2,0));body.add(word(.52,.918,.09,0,Math.PI/2),word(.52,-.918,.09,0,-Math.PI/2));G.traverse(o=>{o.frustumCulled=false});e.ready=true}).catch(x=>console.warn('walker',x))
 let phase='quiet',act='',t=0,left=0,stage=0,step=0,high=HANG,want=HANG,yaw=0,pitch=0,aim=0,gait=0,heat=0,spinV=0,hot=0,wave=null,waveR=0,lit=0,hit=false,taught=false,tilt=0,roll=0,leg=null,shots=0,fall=0,since=0,near=0,bob=0,coverHP=0,steamed=0
 const v=new V(),dir=new V(),goal=new V(),push=new V()
 const go=(n,s=0)=>{act=n;t=0;left=s;hit=false},S=()=>STAGES[stage]
 const facing=()=>dir.set(Math.sin(yaw),0,Math.cos(yaw)),clearMarks=()=>{fx.line.visible=fx.ring.visible=beam.visible=false}
 const rest=(s=S().rest)=>{clearMarks();go('rest',s)}
 // What is under a foot: the floor, or the top of a crate low enough to step on.
 const ground=(x,z)=>{let y=0;for(const w of level.walls)if(!w.glass&&w.max.y<1.6&&w.max.y>y&&x>w.min.x-.15&&x<w.max.x+.15&&z>w.min.z-.15&&z<w.max.z+.15)y=w.max.y;return y}
 const homeOf=(l,out=1)=>{const s=Math.sin(yaw),k=Math.cos(yaw),x=l.sx*2.45*out,z=l.sz*2.35*out;return a.set(e.p.x+x*k+z*s,0,e.p.z-x*s+z*k)}
 function vent(s){clearMarks();go('vent',s);want=1.95;ctx.sound('walkerVent',e.p,1);steamed=0;if(!taught){taught=true;ctx.say('OVERHEATED  //  Get behind it, hit the reactor',4)}}
 function stagger(s,low=LOW){clearMarks();leg=null;for(const l of legs)l.raise=0;spinV=0;go('stagger',s);want=low;stunned(e)}
 // Each thing it can do, and how it starts
 function next(p,ask){
  clearMarks();leg=null
  const m=S().menu,d=Math.hypot(p.x-e.p.x,p.z-e.p.z);let n=ask||m[step++%m.length]
  if(!ask&&d<4.2&&n!=='stomp'&&Math.random()<.75)n='stomp';if(n==='stomp'&&d>6.5)n=step%2?'rockets':'gun'
  if(n==='gun'){go('spin',.95/S().pace);ctx.sound('walkerSpin',e.p,1)}
  else if(n==='stomp')stomp(p,stage?2:1)
  else if(n==='rockets'){go('rockets',.5);shots=0;ctx.sound('sentryLock',e.p,.8)}
  else{go('brace',1.05/S().pace);want=1.75;ctx.sound('android',e.p,1,.6)}
 }
 function stomp(p,more){
  // The front leg nearest to him goes up; the ring shows where it comes down.
  leg=legs.slice().sort((q,w)=>q.at.distanceTo(p)-w.at.distanceTo(p))[0];go('raise',.72/S().pace);shots=more;leg.from.copy(leg.at);goal.copy(p).setY(0);ctx.sound('dash',e.p,.6)
 }
 function shockwave(at,big){ctx.kick(big?2.6:1.8);ctx.sound('walkerStep',at,1.2,big?.7:.85);ctx.sound('frag',at,.6);wave=at.clone();waveR=.6;for(let i=0;i<7;i++)puff(b.set(at.x+(Math.random()-.5)*1.6,.2,at.z+(Math.random()-.5)*1.6),1.4,1.5,0x6a665e);burst(b.set(at.x,.15,at.z),up,34,7,0xffa050);chip(b,up,12);scorch(b.set(at.x,at.y,at.z),up,2.2);flare(b.set(at.x,.8,at.z).clone(),90,0xffa060,6,14)}
 function hurtNear(p,at,reach,damage){const d=Math.hypot(p.x-at.x,p.z-at.z);if(d>reach)return false;if(drive.dash>0){ctx.say('EVADED',.9);return false}ctx.wound(Math.round(damage*(1-.45*d/reach)),at);return true}
 function stageUp(n){
  stage=n;step=0;ctx.life(20);ctx.kick(1.2)
  if(n===1&&plate.visible)lose()
  ctx.sound('walkerHorn',e.p,1,n===2?1.18:1.05);if(n===2){ctx.over();ctx.say(NAME+' IS FAILING  //  It will not stop now. Keep moving',4)}
  stagger(1.5,1.7)
 }
 // The plate over the reactor goes
 function lose(){plate.visible=false;core(b);burst(b,up,50,8,0xffa050);chip(b,up,20);flare(b.clone(),160,0xffa040,4,14);ctx.sound('frag',e.p,.8);ctx.say('REACTOR EXPOSED  //  Hit it from behind',4)}
 const core=o=>root.worldToLocal(body.localToWorld(o.set(0,.02,-1.62)))
 // Where a shot meets it: the reactor, the eye, the hull and turret, then the legs.
 const inside=new V(),way=new V(),q4=new T.Quaternion()
 function ball(from,d,mid,r,part,best){ray.set(from,d);b.copy(mid);const s=b.sub(from).dot(d);if(s<0)return best;ray.closestPointToPoint(mid,c);const off=c.distanceToSquared(mid);if(off>r*r)return best;const at=s-Math.sqrt(r*r-off);return best&&best.dist<at?best:{dist:at,point:from.clone().addScaledVector(d,at),part}}
 e.probe=(from,d)=>{
  if(!G.visible||phase==='quiet')return null
  let h=null;h=ball(from,d,core(inside),plate.visible?.5:.46,'core',h);h=ball(from,d,root.worldToLocal(head.localToWorld(inside.set(0,.25,.72))),.24,'eye',h)
  h=ball(from,d,root.worldToLocal(head.localToWorld(inside.set(0,.25,0))),.72,'hull',h);h=ball(from,d,root.worldToLocal(head.localToWorld(inside.set(-1.06,.15,.1))),.4,'hull',h);h=ball(from,d,root.worldToLocal(head.localToWorld(inside.set(1.1,.26,0))),.46,'hull',h)
  for(const z of [-.85,0,.95])h=ball(from,d,root.worldToLocal(body.localToWorld(inside.set(0,0,z))),.78,'hull',h)
  ray.set(from,d);for(const l of legs)for(const [p,q] of [[l.at,l.knee],[l.knee,l.top]]){if(!q)continue;const off=ray.distanceSqToSegment(b.copy(p).setY(p.y+.2),q,c,inside);if(off<.05){const at=c.distanceTo(from);if(!h||at<h.dist)h={dist:at,point:inside.clone(),part:'leg'}}}
  return h
 }
 // The nearest part of it that his fist can reach: a shin.
 e.limb=p=>{let best=null,n=99;for(const l of legs){const s=clamp((1.24-l.at.y)/Math.max(.1,l.knee.y-l.at.y),.1,.9);a.lerpVectors(l.at,l.knee,s);const d=Math.hypot(a.x-p.x,a.z-p.z);if(d<n){n=d;best=a.clone().setY(0)}}return best||e.p}
 e.open=()=>phase==='fight'
 e.shove=(w,kind)=>{
  if(phase!=='fight')return
  const big=kind==='blast';e.part='punch';push.copy(w).multiplyScalar(big?6:3);e.take(big?20:13,'punch');if(phase!=='fight')return
  if(plate.visible&&big)lose();stagger(big?3:1.7);ctx.kick(1.4)
 }
 e.take=(amount,kind)=>{
  if(phase!=='fight')return 0
  const part=e.part||(kind==='blast'||kind==='shock'?'blast':'hull'),shocked=e.stun>0;e.part=null;e.stun=0;e.flinch=.12;mat.u.struck.value=1
  if(shocked&&act!=='stagger'){stagger(2.2);amount=4}
  if(kind==='heavy')amount*=1.9
  if(part==='core'&&plate.visible){coverHP-=amount;amount*=.8;if(coverHP<=0)lose()}
  else amount*={core:act==='vent'||act==='stagger'?2.6:2,eye:1.6,hull:.7,leg:.45,blast:1.6,punch:1}[part]
  if(part==='core'&&Math.random()<.5){core(b);burst(b,facing().negate(),8,5,0xffa040)}
  e.hp=Math.max(0,e.hp-amount);since=0
  if(e.hp<=0){die();return amount}
  if(e.hp<HP*.3&&stage<2)stageUp(2);else if(e.hp<HP*.65&&stage<1)stageUp(1)
  return amount
 }
 function die(){
  phase='dying';clearMarks();go('die');e.alert=false;wave=null;fx.wave.visible=false;for(const s of shells){s.live=s.m.visible=s.r.visible=false}
  ctx.sound('walkerDie',e.p,1.2);ctx.say(NAME+' IS DOWN',3.4);ctx.kick(1.6);ctx.life(30);leg=null;fall=0
 }
 // ---------------------------------------------------------------- legs
 function stride(dt,vx,vz){
  const speed=Math.hypot(vx,vz)
  for(const l of legs){
   if(l===leg||l.hold)continue
   if(l.t<1){
    l.t=Math.min(1,l.t+dt/(speed>8?.17:speed>4?.24:.34));homeOf(l);l.to.x=damp(l.to.x,a.x+vx*.2,10,dt);l.to.z=damp(l.to.z,a.z+vz*.2,10,dt);l.to.y=ground(l.to.x,l.to.z);l.at.lerpVectors(l.from,l.to,l.t*l.t*(3-2*l.t));l.at.y+=(l.lift+Math.max(0,l.to.y-l.from.y)*.4)*Math.sin(Math.PI*l.t)
    if(l.t>=1){const d=l.at.distanceTo(ctx.player);ctx.sound('walkerStep',l.at,.75,1+(l.i%2)*.08);if(d<16)ctx.kick(.55*(1-d/16));puff(b.copy(l.at).setY(l.at.y+.1),.8,.9,0x6a665e);puff(b.setX(b.x+.3),.6,.8,0x6a665e)}
   }else{
    homeOf(l);const off=Math.hypot(a.x+vx*.12-l.at.x,a.z+vz*.12-l.at.z),mates=legs.filter(o=>o!==l&&o.t<1&&(o.sx*o.sz!==l.sx*l.sz)).length
    if(off>(speed>.3?.75:.32)&&!mates){l.from.copy(l.at);l.to.copy(a).setY(ground(a.x,a.z));l.t=0;l.lift=.45+speed*.03}
   }
  }
 }
 // Two bones from hip to ankle, the knee always above.
 function reach(){
  body.updateMatrixWorld(true);m4.copy(body.matrixWorld).invert()
  for(const l of legs){
   a.copy(l.at).setY(l.at.y+.24);root.localToWorld(a);a.applyMatrix4(m4).sub(l.hip.position);const turn=Math.atan2(a.x,a.z),out=Math.max(.3,Math.hypot(a.x,a.z)-.38),drop=a.y
   let d=Math.hypot(out,drop);const max=THIGH+ANKLE-.02;d=clamp(d,Math.abs(ANKLE-THIGH)+.05,max)
   const knee=Math.acos(clamp((THIGH*THIGH+d*d-ANKLE*ANKLE)/(2*THIGH*d),-1,1)),rise=Math.atan2(drop,out)+knee,bend=Math.acos(clamp((THIGH*THIGH+ANKLE*ANKLE-d*d)/(2*THIGH*ANKLE),-1,1))
   l.hip.rotation.y=turn;l.thigh.rotation.x=-rise;l.shin.rotation.x=Math.PI-bend
   l.foot.position.copy(l.at);l.foot.rotation.y=yaw+turn;l.hip.updateMatrixWorld(true)
   root.worldToLocal(l.shin.getWorldPosition(l.knee));root.worldToLocal(l.thigh.getWorldPosition(l.top??=new V()))
   if(l.t>=1&&l!==leg&&phase!=='hang'&&phase!=='drop'){l.foot.rotation.x=0}
  }
 }
 const plant=(out=1)=>{for(const l of legs){homeOf(l,out);l.at.copy(a);l.at.y=ground(a.x,a.z);l.t=1;l.raise=0;l.hold=null}}
 // Folded up under the crane
 const tuck=y=>{for(const l of legs){homeOf(l,.62);l.at.set(a.x,y-1.55,a.z);l.t=1}}
 // ---------------------------------------------------------------- rockets
 function fireShell(p,i){
  const s=shells[i];s.live=true;s.t=0;s.over=1.45/Math.min(1.2,S().pace)+i*.05;head.localToWorld(s.from.set(.95+(i%3)*.155,.18+(i>2?.18:0),.62));root.worldToLocal(s.from)
  const h=Math.random()*6.3,r=i?1+Math.random()*2.8:0,k=i%2?1.05:.25;s.to.set(clamp(p.x+drive.vx*k+Math.sin(h)*r,-19,19),0,clamp(p.z+drive.vz*k+Math.cos(h)*r,-34.5,-1));s.to.y=ground(s.to.x,s.to.z)
  s.m.visible=s.r.visible=true;s.r.position.copy(s.to).setY(s.to.y+.04);ctx.sound('walkerRocket',s.from,.7,.95+Math.random()*.15);puff(s.from,.7,.8,0x8a857c);flare(s.from.clone(),30,0xffa050,10,8)
 }
 function rockets(dt,p){
  for(const s of shells){
   if(!s.live)continue
   s.t+=dt;const k=Math.min(1,s.t/s.over),x=q=>c.lerpVectors(s.from,s.to,q).setY(lerp(s.from.y,s.to.y,q)+(7.2-Math.abs(s.to.x-s.from.x)*.05)*4*q*(1-q)*.8);x(Math.min(1,k+.02));way.copy(c);x(k);s.m.position.copy(c);way.sub(c);if(way.lengthSq()>1e-6)s.m.quaternion.setFromUnitVectors(up,way.normalize())
   if(Math.random()<dt*26)puff(s.m.position,.34,.55,0x9a948a);s.r.scale.setScalar(2.6-.9*k);s.r.material.opacity=.25+.75*k*(.7+.3*Math.sin(s.t*24))
   if(k>=1){s.live=s.m.visible=s.r.visible=false;blast(s.to,.45);ctx.sound('frag',s.to,.8,1.1);const d=s.to.distanceTo(p);ctx.kick(1.7*Math.max(0,1-d/14));ctx.smash?.(s.to,3);hurtNear(p,s.to,2.7,27)}
  }
 }
 // ---------------------------------------------------------------- the fight
 function fight(dt,p,time){
  const dx=p.x-e.p.x,dz=p.z-e.p.z,d=Math.hypot(dx,dz)||1,to=Math.atan2(dx,dz),pace=S().pace;t+=dt;since+=dt;near=d
  let vx=0,vz=0,turn=0,track=1;want=STAND
  const swing=(rate,at=to)=>{const w=turnTo(at-yaw);turn=clamp(w*3,-rate,rate)}
  if(act==='rest'){swing(.9*pace);if(t>left){if(Math.random()<.5&&d>5)go('walk',1.1+Math.random()*1.1);else next(p)}}
  else if(act==='walk'){
   // Round him at a distance it likes, always turning to look.
   swing(1.1*pace);const side=step%2?1:-1,keep=clamp((d-9)*.5,-1.5,2.2),v_=2.6*pace;vx=(dx/d*keep-dz/d*v_*side);vz=(dz/d*keep+dx/d*v_*side);if(t>left)next(p)
  }
  else if(act==='spin'){
   swing(.8*pace);spinV=damp(spinV,26,3,dt);beam.visible=true;hot=.4;if(t>left){go('stream',stage===2?2.9:2.2);shots=0}
  }
  else if(act==='stream'){
   // A stream of bolts swept across where he is and where he is going: cover, or a change of direction.
   swing(.55*pace);track=.42;spinV=26;hot=1;beam.visible=false;shots+=dt*(stage?14:12);e.power=8
   while(shots>1){shots--;ctx.fire(e,1.3,Math.random()*(.8+.25*stage));root.worldToLocal(pulse.getWorldPosition(b));flare(b.clone(),30,0xff8a40,16,8);if(Math.random()<.3)puff(b,.35,.4,0x6a6a6a)}
   if(t>left)vent(2.9/pace)
  }
  else if(act==='vent'){
   track=0;want=1.95;hot=1-t/left*.8;spinV=damp(spinV,0,2,dt)
   if((steamed-=dt)<0){steamed=.07;core(b);puff(b.addScaledVector(facing(),-.2),.9,1.1,0xb8b2a8);for(const s of [-1,1]){root.worldToLocal(body.localToWorld(b.set(s*.52,.8,-1.2)));puff(b,.6,1.2,0xc4beb2)}}
   if(t>left)rest()
  }
  else if(act==='rockets'){
   swing(.5);if(t>left){const n=stage?6:4;if(shots<n){fireShell(p,shots++);left+=.17}else if(t>left+.5)rest(S().rest*.7)}
  }
  else if(act==='raise'){
   const k=t/left;swing(.6);if(k<.72)goal.lerp(a.set(p.x-dx/d*.95,0,p.z-dz/d*.95),1-Math.exp(-dt*7));a.copy(goal).sub(e.p);const l_=a.length();if(l_>4.2)goal.copy(e.p).addScaledVector(a,4.2/l_);if(l_<1.1)goal.copy(e.p).addScaledVector(facing(),1.4)
   if(d>3)vx=dx/d*1.6,vz=dz/d*1.6;leg.at.lerpVectors(leg.from,goal,smoothstep(k,.1,.8)).setY(2.5*smoothstep(k,0,.65));fx.ring.visible=true;fx.ring.position.copy(goal).setY(.04);fx.ring.scale.setScalar(2.9-.8*k);fx.ring.material.opacity=.3+.6*k
   if(t>left){go('slam',.10);leg.from.copy(leg.at)}
  }
  else if(act==='slam'){
   const k=Math.min(1,t/left);leg.at.lerpVectors(leg.from,goal,k);leg.at.y=lerp(leg.from.y,ground(goal.x,goal.z),k*k);want=2.1
   if(k>=1){fx.ring.visible=false;leg.t=1;leg.lift=.5;const l=leg;leg=null;shockwave(l.at,false);if(!hurtNear(p,l.at,2.1,40))ctx.dodged?.();if(--shots>0&&d<7)go('again',.22);else rest(.8)}
  }
  else if(act==='again'){if(t>left){const n=shots;stomp(p,n)}}
  else if(act==='brace'){
   // The lane it will run down, which stops following him near the end
   if(t<left*.7)swing(2.6,Math.atan2(dx+drive.vx*.35,dz+drive.vz*.35));facing();want=1.6;hot=.5*t/left;fx.line.visible=true;fx.line.position.set(e.p.x,.04,e.p.z);fx.line.rotation.y=yaw;fx.line.scale.set(3.4,1,lane());fx.line.material.opacity=.10+.28*(t/left)
   if(Math.random()<dt*20){core(b);puff(b,.8,.7,0x8a857c)}
   if(t>left){fx.line.visible=false;go('charge',lane()/13);ctx.sound('walkerHorn',e.p,.8,1.3);ctx.kick(1)}
  }
  else if(act==='charge'){
   facing();const s=13*pace*Math.min(1,t*4+.3);vx=dir.x*s;vz=dir.z*s;track=.3;hot=1;want=1.9
   if(!hit&&Math.hypot(p.x-(e.p.x+dir.x*.8),p.z-(e.p.z+dir.z*.8))<2.05){hit=true;if(drive.dash>0)ctx.say('EVADED',.9);else{ctx.wound(42,e.p);ctx.kick(2.2);ctx.knock?.(dir)}}
   ctx.smash?.(e.p,2);if(t>left/pace||lane()<.3){ctx.kick(1.4*Math.max(0,1-d/18));vent(2.6/pace)}
  }
  else if(act==='stagger'){track=0;want=t<left-.35?LOW:STAND;tilt=.10*Math.sin(t*9)*Math.exp(-t*1.6);if(Math.random()<dt*20){b.set(e.p.x+(Math.random()-.5)*1.6,high+(Math.random()-.5),e.p.z+(Math.random()-.5)*1.6);burst(b,up,5,3,0xffb060)}if(t>left)rest(.5)}
  if(push.lengthSq()>.05){vx+=push.x;vz+=push.z;push.multiplyScalar(Math.exp(-dt*3))}
  yaw+=turn*dt;const ox=e.p.x,oz=e.p.z;e.p.x=clamp(e.p.x+vx*dt,AREA[0],AREA[1]);e.p.z=clamp(e.p.z+vz*dt,AREA[2],AREA[3]);stride(dt,(e.p.x-ox)/Math.max(dt,1e-4),(e.p.z-oz)/Math.max(dt,1e-4))
  // Turret and gun follow him apart from the hull
  root.worldToLocal(head.getWorldPosition(b));const at=turnTo(to-yaw);aim=damp(aim,track?clamp(at,-2.4,2.4):aim*.98,track*5*pace,dt);pitch=damp(pitch,track?clamp(Math.atan2(b.y-1.35,d),-.1,.62):.22,4,dt)
  // Not under its belly while it is down
  if(d<1.9&&high<1.9)ctx.move(p,dx/d*3.2*dt,dz/d*3.2*dt)
 }
 const lane=()=>{facing();const f=(pos,dv,lo,hi)=>Math.abs(dv)<.01?99:((dv>0?hi:lo)-pos)/dv;return clamp(Math.min(f(e.p.x,dir.x,AREA[0],AREA[1]),f(e.p.z,dir.z,AREA[2],AREA[3]),17),0,17)}
 const api={e,name:NAME,get phase(){return phase},get stage(){return stage},get act(){return act},hp:()=>e.hp/HP,shield:()=>plate.visible&&phase==='fight'?Math.max(0,coverHP/24):0,get down(){return phase==='down'},get awake(){return phase!=='hang'&&phase!=='quiet'},
  order:n=>next(ctx.player,n),
  clear(){phase='quiet';G.visible=dark.visible=false;clearMarks();fx.wave.visible=false;for(const s of shells)s.live=s.m.visible=s.r.visible=false;wave=null},
  // Asleep on the crane
  hang(){phase='hang';stage=step=0;e.hp=HP;e.stun=0;e.part=null;coverHP=24;plate.visible=true;taught=false;leg=null;high=want=HANG;yaw=0;aim=pitch=tilt=roll=hot=heat=spinV=lit=0;push.set(0,0,0);mat.u.burnt.value=0;e.p.set(HOME[0],0,HOME[1]);G.visible=true;G.position.set(0,0,0);tuck(HANG);if(!ctx.enemies.includes(e))ctx.enemies.push(e)},
  wake(){if(phase!=='hang')return;phase='wake';go('wake');ctx.sound('walkerHorn',e.p,1.1);ctx.say('RADIO  //  Release the walker.',2.4)},
  tick(dt,p,time){
   if(phase==='quiet')return
   e.flinch-=dt;mat.u.struck.value=Math.max(0,mat.u.struck.value-dt*7)
   if(phase==='hang'){lit=0}
   else if(phase==='wake'){t+=dt;lit=smoothstep(t,.3,1.1)*(t<.9&&Math.sin(t*50)>.3?.3:1);pitch=damp(pitch,.5,3,dt);if(t>1.7){phase='drop';t=0;fall=0;ctx.sound('serviceDoor',e.p,1);for(const s of [-1,1])burst(b.set(e.p.x+s,HANG+1,e.p.z),up,20,4,0xffb050)}}
   else if(phase==='drop'){
    t+=dt;fall+=22*dt;high-=fall*dt;const k=smoothstep(t,0,.55);for(const l of legs){homeOf(l,lerp(.62,1,k));l.at.set(a.x,Math.max(ground(a.x,a.z),high-1.55-.9*k),a.z)}
    fx.ring.visible=true;fx.ring.position.set(e.p.x,.04,e.p.z);fx.ring.scale.setScalar(3.6);fx.ring.material.opacity=.7
    if(high<=1.9){high=1.35;want=STAND;fx.ring.visible=false;plant();shockwave(e.p,true);for(const l of legs){puff(b.copy(l.at).setY(.2),1.5,1.6,0x6a665e);burst(b,up,16,5,0xffa050)}hurtNear(p,e.p,3.6,45);phase='roar';t=0;ctx.music();ctx.sound('walkerHorn',e.p,1,.9)}
   }
   else if(phase==='roar'){t+=dt;yaw+=clamp(turnTo(Math.atan2(p.x-e.p.x,p.z-e.p.z)-yaw),-1,1)*dt;pitch=damp(pitch,-.15,4,dt);stride(dt,0,0);if(t>1.5){phase='fight';ctx.began();rest(.35)}}
   else if(phase==='fight')fight(dt,p,time)
   else if(phase==='dying'){
    // Its legs go one after another, and it burns
    t+=dt;spinV=damp(spinV,0,1.5,dt);want=t<1.4?1.9-.4*Math.sin(t*6):.62;tilt=damp(tilt,t<1.4?.12*Math.sin(t*7):.10,5,dt);roll=damp(roll,t<1.4?.08*Math.sin(t*5):-.13,5,dt);lit=t<1.8?.3+.7*Math.random():0;pitch=damp(pitch,.5,2,dt);mat.u.burnt.value=Math.min(.62,.25+t*.2)
    if(t-since>.22&&t<2.6){since=t;b.set(e.p.x+(Math.random()-.5)*2.2,high+(Math.random()-.3)*.9,e.p.z+(Math.random()-.5)*2.4);burst(b,up,26,6,0xffa050);chip(b,up,6);flare(b.clone(),70,0xffa050,8,12);puff(b,1.4,1.6,0x3a3632);ctx.kick(.5)}
    if(!hit&&t>1.95){hit=true;blast(b.set(e.p.x,.5,e.p.z).clone(),1);ctx.sound('frag',e.p,1.1);ctx.kick(2.6);if(Math.hypot(p.x-e.p.x,p.z-e.p.z)<2.6)ctx.wound(8,e.p)}
    if(t>3){phase='down';lit=0;ctx.done()}
   }
   else if(phase==='down'){want=.62;if(Math.random()<dt*7){b.set(e.p.x+(Math.random()-.5)*1.2,1.1,e.p.z+(Math.random()-.5)*1.6);puff(b,1.3,2.4,0x26231f)}if(Math.random()<dt*2)burst(b.setY(.9),up,7,2.6,0xffb060)}
   if((phase==='dying'||phase==='down')&&high<1.6){const d=Math.hypot(p.x-e.p.x,p.z-e.p.z)||1;if(d<1.9)ctx.move(p,(p.x-e.p.x)/d*3.4*dt,(p.z-e.p.z)/d*3.4*dt)}
   rockets(dt,p)
   if(phase!=='drop'&&phase!=='hang'&&phase!=='wake'){const mean=legs.reduce((s,l)=>s+(l===leg?0:l.at.y),0)/4;high=damp(high,want+mean*.45,phase==='dying'&&t>1.4?7:act==='stagger'||phase==='roar'?9:5,dt)}
   if(phase==='fight'){lit=1;if(act!=='stagger')tilt=damp(tilt,0,5,dt);mat.u.burnt.value=damp(mat.u.burnt.value,.42*(1-e.hp/HP),2,dt);if(e.hp<HP*.4&&Math.random()<dt*7){b.set(e.p.x+(Math.random()-.5),high+.6,e.p.z+(Math.random()-.5));puff(b,.9,1.6,0x2c2925)}}
   bob+=dt;body.position.set(e.p.x,high+(phase==='hang'?.03*Math.sin(time*.8):.03*Math.sin(bob*2.1)),e.p.z);body.rotation.set(tilt+(act==='brace'?.10:0),yaw+(phase==='hang'?.02*Math.sin(time*.5):0),roll,'YXZ');head.rotation.set(pitch,aim,0);spin.rotation.z+=spinV*dt
   reach();if(phase==='hang'||phase==='wake'||phase==='drop')for(const l of legs)l.foot.rotation.x=.5*(phase==='drop'?1-smoothstep(high,HANG,2.4):1)
   heat=damp(heat,hot,act==='vent'?2:4,dt);if(act!=='vent')hot=damp(hot,act==='rest'||act==='walk'?.15:hot,2,dt)
   glow[1]=lit*(1.5+.5*Math.sin(time*6)+(act==='spin'||act==='stream'?1.4:0));glow[2]=lit*(1+.6*Math.sin(time*3.1));glow[3]=phase==='down'?.05:lit*(.35+1.9*heat*(.8+.2*Math.sin(time*31)));glow[4]=act==='stream'?Math.min(1,glow[4]+dt*.8):Math.max(0,glow[4]-dt*.25)
   dark.visible=high<8;dark.position.set(e.p.x,.02,e.p.z);dark.scale.setScalar(5.4-high*.35);dark.material.opacity=clamp(1.25-high*.16,.2,1)
   if(beam.visible){root.worldToLocal(pulse.getWorldPosition(b));c.set(p.x,p.y-.25,p.z).sub(b);const l=c.length();beam.position.copy(b);beam.quaternion.setFromUnitVectors(up,c.divideScalar(l));beam.scale.set(1,l,1);beam.material.opacity=.3+.6*Math.abs(Math.sin(time*20))}
   if(wave){waveR+=9*dt;const far=Math.hypot(p.x-wave.x,p.z-wave.z);if(!wave.hit&&Math.abs(far-waveR)<.55){wave.hit=true;if(drive.feet<.32&&!(drive.dash>0)){ctx.wound(18,wave);ctx.kick(1.2)}else ctx.say('CLEARED IT',.8)}fx.wave.visible=waveR<8;fx.wave.position.set(wave.x,.02,wave.z);fx.wave.scale.set(waveR,1,waveR);fx.wave.material.opacity=.7*(1-waveR/8);if(waveR>=8)wave=null}
  }}
 api.clear();return api
}
export const walkerReady=load
