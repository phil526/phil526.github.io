import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {V,glow} from './city'
import {drive} from './drive'
import {flyingCar} from './car'
import {blast} from './grenades'
import {flare} from './shots'
import {burst,fork,puff} from './sparks'
import {fumes} from './wreck'

// KARASU, the crow: the owner's gunship. It keeps up with the train and will not let him reach the gene car.
// Four things it does, each with a name and a strip under its health bar and a mark on the roof: its gun (get
// behind something), rockets (step out of the rings), a run low along the whole train (get down) and rockets
// down one side of the roof (cross over). Its four thrusters are the weak points; when one is shot out it burns,
// and after every run it hangs there overheated.
export const NAME='KARASU',KANJI='鴉',HP=230
const SIZE=1.9,ENGINE=26,FRONT=-66,BACK=-90
const STAGES=[{pace:1,rest:1.1,menu:['gun','rockets','run','gun','lane']},{pace:1.22,rest:.7,menu:['run','rockets','gun','lane','run','gun','rockets']}]
const TELL={gun:['NOSE GUN','Get behind something',0xff2a18],rockets:['ROCKETS','Keep moving, watch the rings',0xffcf30],run:['LOW PASS','Get down, crouch or slide',0xff1c30],lane:['ROCKET LINE','Cross to the other side',0xff8a18]}
const PODS=[[-1.06,.46,-1.5],[1.06,.46,-1.5],[-1.06,.46,1.5],[1.06,.46,1.5]]
const {clamp,damp,lerp,smoothstep}=T.MathUtils,turnTo=x=>Math.atan2(Math.sin(x),Math.cos(x)),up=new V(0,1,0),rand=k=>(Math.random()-.5)*k,a=new V(),b=new V(),c=new V(),way=new V()

// What has been bolted to the car: a chin gun, stub wings, rocket boxes, a tail fin, plates over the doors
function arsenal(){
 const parts=[],put=(geo,x,y,z,hex,rx=0,ry=0,rz=0)=>{const g=geo.index?geo.toNonIndexed():geo;g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz))).translate(x,y,z);const k=new T.Color(hex),n=g.attributes.position.count,d=new Float32Array(n*3);for(let i=0;i<n;i++)k.toArray(d,i*3);g.setAttribute('color',new T.BufferAttribute(d,3));g.deleteAttribute('uv');parts.push(g)}
 const box=(w,h,d,...r)=>put(new T.BoxGeometry(w,h,d),...r),rod=(r,l,...q)=>put(new T.CylinderGeometry(r,r,l,14),...q),dark=0x14181b,mid=0x3a4248,pale=0x6d777d,red=0x8a1c12
 for(const s of [-1,1]){
  box(1.05,.07,.62,s*1.5,.74,.1,mid,0,0,s*.10);box(1.05,.03,.12,s*1.5,.79,-.18,red,0,0,s*.10);box(.05,.30,.7,s*2.03,.82,.12,pale,0,0,s*.2)
  box(.46,.34,.92,s*1.72,.50,.05,dark);box(.50,.05,.96,s*1.72,.69,.05,pale);for(let i=0;i<6;i++)rod(.058,.06,s*1.72+(i%3-1)*.14,.42+(i>2?.15:0),-.43,i%2?0x6a2a10:0x050607,Math.PI/2)
  box(.10,.40,1.5,s*1.0,.62,.0,mid);box(.12,.05,1.3,s*1.03,.76,.0,red);box(.05,.62,.7,s*.62,1.18,2.0,mid,-.35,0,s*.24);box(.055,.10,.5,s*.71,1.44,2.12,red,-.35,0,s*.24)
  box(.36,.09,.7,s*.44,.98,1.25,dark,.14);rod(.05,.7,s*.30,1.1,1.6,pale,Math.PI/2)
 }
 box(.62,.22,.8,0,.12,-1.9,mid);box(.5,.10,.5,0,.0,-2.0,dark);rod(.17,.34,0,-.06,-2.2,pale,Math.PI/2)
 const body=mergeGeometries(parts);parts.length=0
 for(let i=0;i<6;i++){const h=i*Math.PI/3;rod(.026,1.0,Math.cos(h)*.085,Math.sin(h)*.085,-.5,dark,Math.PI/2)}for(const z of [-.2,-.62,-.96])rod(.125,.05,0,0,z,pale,Math.PI/2)
 return {body,barrels:mergeGeometries(parts)}
}
export function gunship(level,ctx,env){
 const G=new T.Group(),car=flyingCar(env),{body,barrels}=arsenal(),steel=new T.MeshStandardMaterial({vertexColors:true,metalness:.7,roughness:.42,envMap:env,envMapIntensity:1.5}),kit=new T.Mesh(body,steel),spin=new T.Mesh(barrels,steel)
 spin.position.set(0,-.06,-2.35);G.add(car,kit,spin);G.scale.setScalar(SIZE);level.root.add(G)
 const lamps=[glow(G,-.5,.42,-2.72,.9,.35,0xff2a14),glow(G,.5,.42,-2.72,.9,.35,0xff2a14),glow(G,0,-.02,-2.5,1.3,1.3,0xfff0d0)],pulse=new T.Object3D();pulse.position.set(0,-.06,-3.4);G.add(pulse)
 // The cone of its lamp, the thread it aims with, the marks on the roof
 const add=(geo,hex,o=0)=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:hex,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));m.visible=false;m.frustumCulled=false;level.root.add(m);return m}
 const beam=add(new T.CylinderGeometry(.018,.018,1,6,1,true).translate(0,.5,0),0xff2a18,.7),lane=add(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),0xff2a18,.3),shaft=new T.Mesh(new T.CylinderGeometry(.10,1.9,15,24,1,true).translate(0,-7.5,0),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:'varying float a;varying vec3 e,n;void main(){a=uv.y;vec4 q=modelViewMatrix*vec4(position,1.);e=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',fragmentShader:'varying float a;varying vec3 e,n;void main(){float f=pow(abs(dot(normalize(e),normalize(n))),1.6);gl_FragColor=vec4(vec3(1.,.86,.66)*f*.30*a*a*smoothstep(.5,3.,length(e)),1.);}'}));shaft.frustumCulled=false;level.root.add(shaft)
 lane.position.y=.05
 const shells=[...Array(10)].map(()=>{const m=new T.Mesh(new T.ConeGeometry(.09,.62,10),new T.MeshBasicMaterial({color:0xffc070})),r=add(new T.RingGeometry(.80,1,40).rotateX(-Math.PI/2),0xffcf30);m.visible=false;level.root.add(m);return {m,r,from:new V(),to:new V(),t:0,over:1,live:false}})
 const fume=fumes(level.root),e={boss:true,name:NAME,g:G,p:new V(0,30,FRONT-40),hp:0,max:HP,down:0,flinch:0,duck:0,alert:true,timer:2,power:6,stun:0,look:null,pulse,aura:new T.Object3D(),head:new T.Object3D(),memory:9,part:null}
 let phase='quiet',act='',t=0,left=0,stage=0,step=0,side=1,yaw=0,pitch=0,roll=0,warned='',warnK=0,shots=0,hit=false,since=0,turn=0,heat=0,beep=0;const v=new V(),to=new V(),engines=[0,0,0,0]
 const S=()=>STAGES[stage],go=(n,s=0)=>{act=n;t=0;left=s;hit=false},spot=(o,x,y,z)=>o.set(x,y,z).applyQuaternion(G.quaternion).multiplyScalar(SIZE).add(G.position)
 const calm=()=>{warned='';warnK=0;beam.visible=lane.visible=false}
 const warn=(n,k,dt)=>{if(warned!==n){warned=n;beep=0}warnK=k;if((beep-=dt)<0){beep=lerp(.34,.10,k);ctx.sound('walkerBeep',e.p,.6,1+.4*k)}}
 const rest=(s=S().rest)=>{calm();go('rest',s);if(Math.random()<.6)side=-side}
 function next(n){
  const s=S().pace;n??=S().menu[step++%S().menu.length];shots=0;calm()
  if(n==='gun'){go('aim',1.15/s);ctx.sound('walkerSpin',e.p,.9)}
  if(n==='rockets'){go('rockets',.95/s);ctx.sound('sentryLock',e.p,.8)}
  if(n==='run'){go('line',1.75/s);ctx.sound('walkerHorn',e.p,.8,1.4)}
  if(n==='lane'){side=ctx.player.x<0?-1:1;go('lane',1.35/s);ctx.sound('sentryLock',e.p,.8,.8)}
 }
 function shell(x,z,over){const s=shells.find(q=>!q.live);if(!s)return;s.live=true;s.t=0;s.over=over;spot(s.from,(shots%2?1:-1)*1.72,.5,-.5);s.to.set(clamp(x,-2.6,2.6),0,clamp(z,BACK-3.5,FRONT+4));s.m.visible=s.r.visible=true;s.r.position.copy(s.to).setY(.05);ctx.sound('walkerRocket',s.from,.7,.95+Math.random()*.15);flare(s.from.clone(),26,0xffa050,10,8)}
 function rockets(dt,p){
  for(const s of shells){
   if(!s.live)continue
   s.t+=dt;const k=Math.min(1,s.t/s.over),x=q=>c.lerpVectors(s.from,s.to,q).setY(lerp(s.from.y,s.to.y,q)+4.4*4*q*(1-q)*.7);x(Math.min(1,k+.02));way.copy(c);x(k);s.m.position.copy(c);way.sub(c);if(way.lengthSq()>1e-6)s.m.quaternion.setFromUnitVectors(up,way.normalize());if(Math.random()<dt*24)puff(s.m.position,.3,.5,0x9a948a)
   s.r.scale.setScalar(2.1-.5*k);s.r.material.opacity=.25+.75*k*(.7+.3*Math.sin(s.t*24))
   if(k>=1){s.live=s.m.visible=s.r.visible=false;blast(s.to,.42,false);ctx.sound('frag',s.to,.8,1.1);const d=s.to.distanceTo(b.set(p.x,0,p.z));ctx.kick(1.6*Math.max(0,1-d/12));if(d<1.9&&!(drive.dash>0)&&ctx.clear(a.copy(s.to).setY(.4),b.set(p.x,.8,p.z)))ctx.wound(24*(1-d/3.4),s.to)}
  }
 }
 function fight(dt,p){
  t+=dt;const k=left?Math.min(1,t/left):1,pace=S().pace,ahead=clamp(p.z-11,BACK-12,FRONT);let want=null,rate=2.2,face=true;heat=damp(heat,0,.6,dt)
  if(act==='rest'){to.set(side*7.6,2.5+.5*Math.sin(t*1.7),clamp(p.z-5+4*Math.sin(t*.9+step),BACK-6,FRONT+3));if(t>left)next()}
  else if(act==='aim'){warn('gun',k,dt);to.set(side*8.2,2.7,clamp(p.z-6,BACK-6,FRONT+3));beam.visible=true;turn=lerp(turn,34,dt*2);if(t>left){go('stream',1.7);ctx.kick(.6)}}
  else if(act==='stream'){
   warned='gun';warnK=1;beam.visible=false;turn=40;to.set(side*8.2,2.6,clamp(p.z-6+3*Math.sin(t*2.4),BACK-6,FRONT+3))
   const n=Math.floor(t/.095);if(n>shots){shots=n;ctx.fire(e,.30,.35);flare(pulse.getWorldPosition(a).clone(),50,0xffb060,20,9)}if(t>left)rest(1.3/pace)
  }
  else if(act==='rockets'){to.set(side*5,4.2,ahead-2);if(!shots)warn('rockets',k,dt);const n=stage?7:5;if(t>left){if(shots<n){const h=Math.random()*6.3,r=shots?.8+Math.random()*2.6:0;shell(p.x+Math.sin(h)*r,p.z+drive.vz*.6+Math.cos(h)*r*1.6,1.5/pace);shots++;left+=.16;if(shots===n)calm()}else if(t>left+.7)rest()}}
  else if(act==='lane'){
   // One half of the roof, front to back
   warn('lane',k,dt);to.set(-side*4,4.4,p.z-13);lane.visible=t<left;lane.material.color.setHex(0xff8a18);lane.material.opacity=.10+.22*k*(.7+.3*Math.sin(t*22));lane.scale.set(2.6,1,15);lane.position.set(side*1.4,.05,p.z-1.5)
   if(t>left){if(!shots)to.z=p.z;lane.visible=false;if(shots<8){shell(side*1.5,p.z-9+shots*2.1,.75);shots++;left+=.10}else{calm();if(t>left+.9)rest()}}
  }
  else if(act==='line'){
   // Out ahead of him, level with the roof, with its lamp on him: then straight down the train
   warn('run',k,dt);to.set(0,lerp(3.4,1.9,k),Math.max(p.z-27,-124));rate=2.8;lane.visible=k>.25;lane.material.color.setHex(0xff1c30);lane.material.opacity=.08+.24*k*(.7+.3*Math.sin(t*26));lane.scale.set(5.2,1,34);lane.position.set(0,.05,p.z-14)
   if(t>left){calm();go('run',1.9);v.set(0,0,0);ctx.sound('walkerHorn',e.p,1.1,1.6);ctx.sound('dash',e.p,1,.6)}
  }
  else if(act==='run'){
   face=false;to.set(0,1.72,e.p.z+30);const s=30*pace*Math.min(1,.4+t*2);e.p.z+=s*dt;e.p.y=damp(e.p.y,t>.25&&e.p.z>p.z+3?5:1.78,5,dt);e.p.x=damp(e.p.x,0,6,dt);want=e.p
   if(!hit&&Math.abs(e.p.z-p.z)<3){hit=true;ctx.kick(2.6);if(!ctx.low()&&drive.feet<4){ctx.wound(36,e.p);ctx.knock(rand(4),7)}else ctx.say('UNDER IT',.9)}
   if(Math.random()<dt*50)burst(a.set(rand(4),.08,e.p.z+rand(3)),b.set(0,.5,1),5,6,0xffb050)
   if(e.p.z>p.z+20){go('vent',2.6/pace);side=Math.random()<.5?-1:1;ctx.sound('walkerVent',e.p,1);ctx.say('OVERHEATED  //  SHOOT ITS THRUSTERS',1.8)}
  }
  else if(act==='vent'){heat=1;to.set(side*6.2,2.0+.3*Math.sin(t*5),clamp(p.z-5.5,BACK-6,FRONT+3));rate=1.9;if(Math.random()<dt*16){const q=PODS[Math.floor(Math.random()*4)];wind(spot(a,...q),.5)}if(t>left)rest(.4)}
  if(!want){a.copy(to).sub(e.p);v.x=damp(v.x,a.x*rate,3.2,dt);v.y=damp(v.y,a.y*rate,3.2,dt);v.z=damp(v.z,a.z*rate,3.2,dt);const m=v.length();if(m>26)v.multiplyScalar(26/m);e.p.addScaledVector(v,dt);if(Math.abs(e.p.z-p.z)<5&&Math.abs(e.p.x)<4.2)e.p.y=Math.max(e.p.y,4.2)}
  const aim=face?Math.atan2(p.x-e.p.x,p.z-e.p.z)+Math.PI:Math.PI;yaw+=turnTo(aim-yaw)*(1-Math.exp(-dt*(act==='stream'?3:5)))
  const local=v.x*Math.cos(yaw)-v.z*Math.sin(yaw),fore=-(v.x*Math.sin(yaw)+v.z*Math.cos(yaw)),d=Math.hypot(p.x-e.p.x,p.z-e.p.z);roll=damp(roll,clamp(-local*.045,-.5,.5),4,dt);pitch=damp(pitch,act==='run'?-.10:clamp(-fore*.03,-.3,.3)-(face?Math.atan2(e.p.y-p.y,d)*.7:0),4,dt)
 }
 // Smoke goes back along the train, as everything does
 const wind=(at,bad)=>fume.add(at,b.set(rand(.8),.3+Math.random()*.5,9+Math.random()*4),{size:.34+.4*bad,grow:3,life:1.0+.6*bad,pale:lerp(.18,.02,bad),solid:.5+.3*bad,lift:.4,drag:.2}),fire=(at,k)=>fume.add(at,b.set(rand(.5),.4,5+Math.random()*4),{size:.24*k,grow:1,life:.42,heat:1,cool:1.6,solid:.85,lift:1,pale:.02,drag:.3})
 function bleed(dt){
  const bad=1-e.hp/HP;since-=dt;if(since>0)return;since=.07
  engines.forEach((n,i)=>{if(n>0)return;spot(a,...PODS[i]);wind(a,.8);fire(a,1.3);if(Math.random()<.12){fork(a,.8,0xffe0b0);burst(a,b.set(0,.2,1),8,4,0xffb850)}})
  if(bad>.35&&Math.random()<bad){spot(a,rand(1),.7,1.6);wind(a,bad);if(bad>.6)fire(a,1.1)}
 }
 const ray=new T.Ray(),ball=(from,d,mid,r,part,best)=>{const s=b.copy(mid).sub(from).dot(d);if(s<0)return best;ray.set(from,d).closestPointToPoint(mid,c);const off=c.distanceToSquared(mid);if(off>r*r)return best;const at=s-Math.sqrt(r*r-off);return best&&best.dist<at?best:{dist:at,point:from.clone().addScaledVector(d,at),part}}
 e.probe=(from,d)=>{if(!G.visible||phase!=='fight')return null;let h=null;PODS.forEach((q,i)=>{h=ball(from,d,spot(a,...q),.40*SIZE,'pod'+i,h)});for(const [x,y,z,r] of [[0,.55,-1.7,.55],[0,.75,-.5,.70],[0,.75,.7,.72],[0,.65,1.8,.6],[-1.6,.6,.05,.42],[1.6,.6,.05,.42]])h=ball(from,d,spot(a,x,y,z),r*SIZE,'hull',h);return h}
 e.open=()=>false
 e.take=(amount,kind)=>{
  if(phase!=='fight')return 0
  const part=e.part||'hull';e.part=null;e.flinch=.12;if(kind==='heavy')amount*=1.8;if(e.stun){e.stun=0;if(act!=='run'){go('vent',2.8);calm();for(let i=0;i<6;i++)fork(spot(a,rand(2),.6,rand(4)),1.4,0x7fdcff)}}
  if(part.startsWith('pod')){const i=+part[3];amount*=2;if(engines[i]>0&&(engines[i]-=amount)<=0){spot(a,...PODS[i]);fume.pop(a.clone(),1.3);ctx.sound('frag',a,.9,1.2);ctx.kick(1.2);roll+=PODS[i][0]*.5;v.y-=3;ctx.say(engines.every(n=>n<=0)?'ALL ITS THRUSTERS ARE BURNING':'THRUSTER OUT',1.4);amount+=9;if(act==='aim'||act==='rockets')rest(1.2)}}
  if(heat>.5)amount*=1.5
  e.hp=Math.max(0,e.hp-amount);if(e.hp<=0){die();return amount}if(!stage&&e.hp<HP*.5){stage=1;step=0;ctx.say('KARASU IS BURNING  //  AND ANGRY',2);ctx.sound('walkerHorn',e.p,1,1.2);fume.pop(spot(a,0,.8,1.4).clone(),1.6);rest(.8)}
  return amount
 }
 function die(){phase='dying';calm();t=0;hit=false;e.alert=false;for(const s of shells)s.live=s.m.visible=s.r.visible=false;ctx.slow(.9,.3);ctx.sound('walkerGroan',e.p,1.2,1.3);v.set((e.p.x<0?-1:1)*2,2.5,-3)}
 // It loses the train: rolls away over the side with everything on fire, and meets a tower
 function dying(dt){
  t+=dt;const s=e.p.x<0?-1:1;v.x=damp(v.x,s*(t>1.1?9:3),1.6,dt);v.y-=dt*(t>.9?7.5:1);v.z+=dt*(t>1.2?9:-1);e.p.addScaledVector(v,dt);yaw+=dt*s*(1+t*2.6);roll+=dt*s*(-.4-t*1.2);pitch=damp(pitch,-.35,1.5,dt)
  since-=dt;if(since<0){since=.10;for(let i=0;i<3;i++){spot(a,rand(2.4),.6,rand(4));fire(a,2);wind(a,1)}if(Math.random()<.35){fume.pop(spot(a,rand(1.6),.6,rand(3)).clone(),1);ctx.sound('robotDie',a,.7,.8);ctx.kick(.7)}}
  if(!hit&&(t>2.9||e.p.y<-8)){hit=true;G.visible=shaft.visible=false;fume.explode(a.copy(e.p));for(let i=0;i<4;i++)flare(e.p.clone(),400,0xff9440,1.6,60);ctx.sound('walkerSlam',e.p,1.5,.7);ctx.sound('frag',e.p,1.5,.6);ctx.kick(3.4);ctx.quake(1.3);ctx.say(NAME+' IS DOWN',3);phase='down';t=0}
 }
 const api={e,name:NAME,kanji:KANJI,get phase(){return phase},get stage(){return stage},get act(){return act},get down(){return phase==='down'},hp:()=>e.hp/HP,shield:()=>0,tell:()=>warned?[...TELL[warned],warnK]:null,order:n=>next(n),orders:Object.entries(TELL).map(([k,q])=>[q[0].toLowerCase(),k]),
  clear(){phase='quiet';G.visible=shaft.visible=false;calm();fume.clear();e.hp=0;for(const s of shells)s.live=s.m.visible=s.r.visible=false},
  // Comes up out of the city on his right, crosses over him, and turns
  come(){phase='come';t=0;stage=step=0;e.hp=HP;e.stun=0;e.part=null;e.alert=true;engines.fill(ENGINE);heat=turn=roll=pitch=0;yaw=-1.2;v.set(0,0,0);e.p.set(30,-16,ctx.player.z-10);G.visible=true;if(!ctx.enemies.includes(e))ctx.enemies.push(e);ctx.sound('walkerHorn',e.p,1.2,1.25)},
  tick(dt,p,now){
   if(phase==='quiet')return
   if(phase==='come'){t+=dt;const k=smoothstep(t,0,2.1),q=smoothstep(t,1.9,3.4);e.p.set(lerp(30,-7,k),lerp(-16,6.4,Math.sin(Math.min(1,k*1.1)*Math.PI/2))-3.4*q,p.z-10-2*Math.sin(k*3)+5*q);yaw+=turnTo((t<1.5?1.2:Math.atan2(p.x-e.p.x,p.z-e.p.z)+Math.PI)-yaw)*(1-Math.exp(-dt*3.4));roll=damp(roll,t<1.6?.7*(1-k):0,4,dt);if(t>3.6){phase='fight';side=-1;rest(.5)}}
   else if(phase==='fight')fight(dt,p)
   else if(phase==='dying')dying(dt,p)
   G.position.copy(e.p).setY(e.p.y-.6*SIZE);G.rotation.set(pitch,yaw,roll+.03*Math.sin(now*3.1),'YXZ');G.updateMatrixWorld();car.time(now);const push=phase==='dying'?.4+Math.random()*.6:act==='run'?1:.62;car.pose(0,push,act==='run'?.8:.15);turn=damp(turn,act==='aim'||act==='stream'?turn:0,1.4,dt);spin.rotation.z+=turn*dt
   for(const [i,l] of lamps.entries())l.material.opacity=i<2?.7+.3*Math.sin(now*9):.9
   if(phase==='fight')bleed(dt);if(phase==='fight'||phase==='come')rockets(dt,p)
   // Its lamp stays on him
   shaft.visible=G.visible&&(phase==='fight'||phase==='come');if(shaft.visible){spot(shaft.position,0,-.02,-2.4);c.set(p.x,p.y-.6,p.z).sub(shaft.position).normalize();shaft.quaternion.setFromUnitVectors(a.set(0,-1,0),c)}
   if(beam.visible){pulse.getWorldPosition(a);c.set(p.x,p.y-.25,p.z).sub(a);const l=c.length();beam.position.copy(a);beam.quaternion.setFromUnitVectors(up,c.divideScalar(l));beam.scale.set(1,l,1);beam.material.opacity=.3+.6*Math.abs(Math.sin(now*20))}
   fume.tick(dt,p)
  }}
 api.clear();return api
}
