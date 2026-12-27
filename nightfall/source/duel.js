import * as T from 'three'
import {V} from './city'
import {actor,trooper,animateTroop,cast} from './troops'
import {trail} from './machines'
import {drive} from './drive'
import {burst,fork} from './sparks'
import {flare,scorch} from './shots'
import {shock,stunned} from './grenades'

// The fight at the top of the tower. Kurogane, Sanei's own cybernetic mercenary, has been sent
// for to find out how good the hunter is, and tries everything he has in turn: the blade, which
// has to be dodged; a cloak and a shield, which take a charged shot or a shock grenade; then
// overdrive. Just as he is beaten the soldiers storm the room and burn the hunter out with an EMP.
export const NAME='KUROGANE',KANJI='黒鋼',HP=200
const STAGES=[
 {name:'BLADE',pace:1,rest:1.0,menu:['lunge','cut','lunge','shoot','cut','slam']},
 {name:'GHOST',pace:1.08,rest:.9,menu:['vanish','shoot','lunge','cut','vanish','slam']},
 {name:'OVERDRIVE',pace:1.3,rest:.72,menu:['lunge','lunge','slam','cut','lunge','shoot','slam']}]
const angle=x=>Math.atan2(Math.sin(x),Math.cos(x)),a=new V(),b=new V(),c=new V(),up=new V(0,1,0)

// The light a blade leaves behind it. deep, pale: its colours, as GLSL.
export function ribbon(root,deep='1.,.05,.12',pale='1.,.72,.7'){
 const N=16,geo=new T.BufferGeometry(),pos=new Float32Array(N*6),heat=new Float32Array(N*2),ix=[];for(let i=0;i<N-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('heat',new T.BufferAttribute(heat,1));geo.setIndex(ix)
 const m=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,vertexShader:'attribute float heat;varying float h;void main(){h=heat;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying float h;void main(){gl_FragColor=vec4(mix(vec3(${deep}),vec3(${pale}),h*h)*h*.62,1.);}`}))
 m.frustumCulled=false;root.add(m);const past=[]
 return {mesh:m,tick(hilt,tip,hot){
  past.unshift([hilt.clone(),tip.clone(),hot]);past.length=Math.min(past.length,N)
  for(let i=0;i<N;i++){const s=past[Math.min(i,past.length-1)],k=i<past.length?(1-i/N)**1.6*s[2]:0;s[0].toArray(pos,i*6);s[1].toArray(pos,i*6+3);heat[i*2]=k*.12;heat[i*2+1]=k}
  geo.attributes.position.needsUpdate=geo.attributes.heat.needsUpdate=true}}
}
// Lines and rings on the floor that say where a blow is about to land.
export function marks(root){
 const mat=()=>new T.MeshBasicMaterial({color:0xff2a22,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})
 const line=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2).translate(0,0,.5),mat()),ring=new T.Mesh(new T.RingGeometry(.93,1,64).rotateX(-Math.PI/2),mat()),wave=new T.Mesh(new T.CylinderGeometry(1,1,.5,64,1,true).translate(0,.25,0),mat())
 for(const m of [line,ring,wave]){m.position.y=.03;m.visible=false;m.frustumCulled=false;root.add(m)}
 return {line,ring,wave}
}
function bubble(){
 const m=new T.Mesh(new T.SphereGeometry(1.42,40,26),new T.ShaderMaterial({uniforms:{t:{value:0},k:{value:0},hit:{value:0}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  vertexShader:'varying vec3 n,e,p;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-m.xyz;p=position;gl_Position=projectionMatrix*m;}',
  fragmentShader:`uniform float t,k,hit;varying vec3 n,e,p;void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(e))),2.2);vec2 q=vec2(atan(p.x,p.z)*5.,p.y*6.);q.x+=.5*mod(floor(q.y),2.);vec2 g=abs(fract(q)-.5);float cell=smoothstep(.40,.5,max(g.x,g.y));float sweep=pow(.5+.5*sin(p.y*7.-t*4.),6.);
  gl_FragColor=vec4(mix(vec3(1.,.08,.16),vec3(1.,.6,.6),hit)*(rim*.85+cell*(.10+.35*sweep)+hit*.5)*k,1.);}`}));m.scale.y=1.02;m.position.y=1.16;m.visible=false;return m
}

let men=null
// Eight soldiers for the end of it. They run to their marks and level their rifles.
const POSTS=[[-.62,4.4],[.62,4.4],[-1.15,4.2],[1.15,4.2],[-.3,6],[.3,6],[-1.75,3.7],[1.75,3.7]] // bearing off the line to Kurogane, distance

export function duel(level,ctx){
 const root=level.root,k=actor('kurogane'),fx=marks(root),shell=bubble(),blade=ribbon(root);k.g.add(shell);k.g.scale.set(1.12,1.05,1.12);k.g.position.set(0,0,level.far-4);k.g.visible=false;root.add(k.g)
 const e=Object.assign(k,{boss:true,hp:0,max:HP,down:0,flinch:0,duck:0,alert:true,timer:2,power:7,stun:0,look:null,pulse:new T.Object3D(),aura:new T.Object3D(),head:new T.Object3D(),memory:9})
 cast('owner')
 let phase='quiet',act='stand',t=0,left=0,stage=0,turnTo=0,step=0,hit=false,ghost=0,ghostTo=0,shield=0,shieldMax=0,combo=0,waveAt=null,waveR=0,circle=1,swap=2,hot=0,speech=0,guard=0,skin=null,burn=1,rush=0,emp=0,since=0
 const from=new V(),to=new V(),dir=new V()
 const facing=()=>{const h=k.g.rotation.y;return dir.set(Math.sin(h),0,Math.cos(h))}
 const go=(name,clip,o)=>{act=name;t=0;hit=false;if(clip)k.play(clip,o)}
 const face=(p,dt,rate)=>{k.g.rotation.y+=angle(Math.atan2(p.x-k.p.x,p.z-k.p.z)-k.g.rotation.y)*(1-Math.exp(-dt*rate))}
 const clearMarks=()=>{fx.line.visible=fx.ring.visible=false}
 const S=()=>STAGES[stage]
 function rest(time=S().rest){act='rest';t=0;left=time;k.play('ready',{fade:.25,rate:S().pace})}
 // A blow lands if he is near enough and in front of the blade.
 function strike(p,reach,arc,damage){
  const dx=p.x-k.p.x,dz=p.z-k.p.z,d=Math.hypot(dx,dz);facing()
  if(hit||d>reach||(dx*dir.x+dz*dir.z)/Math.max(.01,d)<arc)return false
  hit=true;if(drive.dash>0||drive.slide>0&&damage>30){ctx.say('EVADED',.9);return false}
  ctx.wound(damage,k.p);ctx.kick(1.4);ctx.sound('clank',k.p,1);return true
 }
 function next(p){
  const m=S().menu,far=Math.hypot(p.x-k.p.x,p.z-k.p.z);let n=m[step++%m.length]
  if(n==='cut'&&far>9)n='lunge';if(n==='lunge'&&!ctx.clear(a.set(k.p.x,1.2,k.p.z),b.set(p.x,1.2,p.z)))n=far>6?'slam':'cut'
  if(n==='lunge'){go('wind','ready',{fade:.12,rate:.5});left=.62/S().pace;combo=stage===2?1:0;ctx.sound('android',k.p,.8)}
  else if(n==='cut'){go('chase');combo=stage?3:2;left=2.4}
  else if(n==='shoot'){go('shoot','shoot',{fade:.15});left=.5;combo=stage?10:7}
  else if(n==='slam'){go('leap','heavy',{fade:.08,once:true,again:true,rate:.95*S().pace});from.copy(k.p);to.copy(p);const d=from.distanceTo(to);if(d>1.4)to.lerp(from,1.4/d);if(!ctx.free(to))to.copy(from);left=.54/S().pace;fx.ring.visible=true;ctx.sound('dash',k.p,.9)}
  else{go('vanish','ready',{fade:.15});left=1.15;ghostTo=1;ctx.sound('cloak',k.p,1);ctx.puffs(k.p)}
 }
 function stageUp(n){
  stage=n;step=0;clearMarks();ctx.kick(1);ctx.life(20)
  if(n===1){shield=shieldMax=26;ctx.say('SHIELD UP  //  Charged shot or shock grenade breaks it',5);ctx.sound('serviceDoor',k.p,1)}
  if(n===2){ctx.say('KUROGANE IS IN OVERDRIVE  //  Keep moving, jump the shockwaves',5);ctx.over()}
  go('rouse','salute',{fade:.2,once:true,from:.3,again:true,rate:1.25});left=1.35;flare(a.set(k.p.x,1.2,k.p.z),90,0xff2a30,4,14);burst(a,up,30,5,0xff5a4a)
 }
 // ctx.hurt sends every hit here. kind: 'heavy' charged, 'cannon', 'blast' or nothing for a rifle bolt.
 e.take=(amount,kind)=>{
  if(phase!=='fight')return 0
  const shocked=e.stun>0,p=ctx.player;e.flinch=.12
  if(act==='rouse')amount*=.3
  if(shield>0){
   shell.material.uniforms.hit.value=1
   shield-=shocked?99:kind==='heavy'?14:kind==='punch'?11:kind==='kick'?5:kind==='blast'?12:kind==='cannon'?4:.35;ctx.sound('clank',k.p,.5)
   if(shield<=0){shield=0;ctx.say('SHIELD DOWN  //  Hit him now',2.4);ctx.sound('glass',k.p,1.1);burst(a.set(k.p.x,1.2,k.p.z),up,60,8,0xff6a70);flare(a,140,0xff4a50,4,16);clearMarks();ghostTo=0;go('stun','stunned',{fade:.1});left=3.2;stunned(e)}
   e.stun=0;return 0
  }
  if(shocked){e.stun=0;if(act!=='stun'){clearMarks();ghostTo=0;go('stun','stunned',{fade:.1});left=2.6;stunned(e);amount=5}}
  // On his guard he turns rifle bolts aside with the blade.
  const open=act==='rest'||act==='stun'||act==='land'||act==='shoot',front=Math.cos(Math.atan2(p.x-k.p.x,p.z-k.p.z)-k.g.rotation.y)>.45
  if(!open&&front&&!kind&&(act==='stand'||act==='wind'||act==='chase')){guard=.35;ctx.sound('clank',k.p,.7);burst(a.set(k.p.x+Math.sin(k.g.rotation.y)*.5,1.3,k.p.z+Math.cos(k.g.rotation.y)*.5),dir.subVectors(p,k.p).normalize(),7,5,0xffd0a0);amount*=.25}
  if(kind==='heavy')amount*=2.6;if(kind==='blast')amount*=1.4;if(act==='stun')amount*=1.35
  e.hp=Math.max(1,e.hp-amount);since=0
  if((kind==='heavy'||kind==='cannon')&&act==='rest'){k.play('hit',{fade:.05,once:true,again:true})}
  if(e.hp<=HP*.12){finish();return amount}
  if(e.hp<=HP*.4&&stage<2)stageUp(2);else if(e.hp<=HP*.7&&stage<1)stageUp(1)
  return amount
 }
 // The charged arm: whatever he was doing stops, and he goes sliding back across the floor.
 const push=new V()
 e.open=()=>phase==='fight'&&act!=='rouse'&&ghost<.5
 e.shove=way=>{
  if(!e.open())return
  const covered=shield>0;push.copy(way).multiplyScalar(covered?5:9.5);k.p.y=0;fx.line.visible=fx.ring.visible=false
  e.take(15,'punch');if(phase!=='fight'||act==='rouse'||act==='stun')return
  ghostTo=0;go('stun','stunned',{fade:.06});left=covered?.55:1.15
 }
 // Beaten down on one knee: the gates blow and everybody comes in.
 function finish(){
  phase='storm';clearMarks();fx.wave.visible=false;waveAt=null;ghostTo=0;shield=0;rush=0;e.hp=Math.max(1,Math.ceil(HP*.1));act='down';k.p.y=0;k.play('kneel',{fade:.35});ctx.sound('android',k.p,1);ctx.say('KUROGANE IS DOWN',2.2);burst(a.set(k.p.x,1.1,k.p.z),up,40,5,0xff8a6a)
 }
 function soldiers(){
  men??=POSTS.map((_,i)=>trooper(i));const p=ctx.player
  // Somewhere clear of pillars around the pair of them, facing him.
  men.forEach((m,i)=>{const g=level.gates[i%2];root.add(m.g);m.g.visible=true;m.p.set(g.x+g.s*(1.6+Math.floor(i/2)*1.1),0,g.z+(i%4<2?-.6:.6));Object.assign(m,{hp:3,max:3,down:0,flinch:0,stun:0,duck:0,lean:0,alert:true,mood:'fight',burst:1,timer:9,blink:0,gun:null,settle:0,die:'die1',wait:.1+Math.floor(i/2)*.28,power:5,extra:true,memory:9,heading:undefined})
   const [turn,far]=POSTS[i],h=Math.atan2(k.p.x-p.x,k.p.z-p.z)+turn;m.post=new V(p.x+Math.sin(h)*far,0,p.z+Math.cos(h)*far);for(let q=0;q<10&&!level.free(m.post);q++)m.post.lerp(p,.12);m.way=level.route(a.set(g.x-g.s*1.4,0,g.z),m.post)||[m.post]
   if(!m.beam){m.beam=new T.Mesh(new T.CylinderGeometry(.006,.006,1,5).translate(0,.5,0),new T.MeshBasicMaterial({color:0xff2016,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}))}root.add(m.beam);m.beam.visible=false;ctx.enemies.push(m)})
 }
 const spot=new V()
 function march(dt,time,p){
  for(const m of men){
   if(m.thrown)continue
   if(!m.hp){m.beam.visible=false;m.down=Math.min(1,m.down+dt/1.05);animateTroop(m,dt,0,time);continue}
   m.flinch=Math.max(0,m.flinch-dt)
   let went=0;if((m.wait-=dt)<=0){
    const w=m.way[0]||m.post,dx=w.x-m.p.x,dz=w.z-m.p.z,d=Math.hypot(dx,dz),v=m.way.length?6.2:0
    if(d>.3&&m.way.length){const s=Math.min(d,v*dt);m.p.x+=dx/d*s;m.p.z+=dz/d*s;went=s;m.g.rotation.y+=angle(Math.atan2(dx,dz)-m.g.rotation.y)*(1-Math.exp(-dt*9))}
    else if(m.way.length)m.way.shift()
   }
   const set=!m.way.length;m.burst=set?0:1;if(set)m.g.rotation.y+=angle(Math.atan2(p.x-m.p.x,p.z-m.p.z)-m.g.rotation.y)*(1-Math.exp(-dt*9))
   m.duck=T.MathUtils.damp(m.duck,set&&men.indexOf(m)%4>1?.62:0,6,dt);m.timer=9;animateTroop(m,dt,went,time)
   m.beam.visible=set&&emp<2.4;if(set){m.pulse.getWorldPosition(spot);root.worldToLocal(spot);b.set(p.x+.12*Math.sin(time*2+m.slot||0),1.15-(emp?.5:0),p.z).sub(spot);const l=b.length();m.beam.position.copy(spot);m.beam.quaternion.setFromUnitVectors(up,b.divideScalar(l));m.beam.scale.set(1,l,1)}
  }
 }
 function fight(dt,p,time){
  if(push.lengthSq()>.04){for(let i=0;i<3;i++)ctx.move(k.p,push.x*dt/3,push.z*dt/3);push.multiplyScalar(Math.exp(-dt*3.4));if(Math.random()<dt*50)burst(a.set(k.p.x+(Math.random()-.5)*.4,.03,k.p.z+(Math.random()-.5)*.4),up,3,2.6,0xffb060)}
  const d=Math.hypot(p.x-k.p.x,p.z-k.p.z),pace=S().pace;t+=dt;since+=dt;hot=0;guard=Math.max(0,guard-dt)
  if(act==='rouse'){face(p,dt,6);if(t>left)rest(.4)}
  else if(act==='rest'){face(p,dt,5);if(t>left){act='stand';t=0;swap=.9+Math.random()*.8;circle=Math.random()<.5?-1:1}}
  else if(act==='stand'){
   // Circling, just out of reach.
   face(p,dt,10);const h=k.g.rotation.y,v=(stage===2?4.4:3)*circle,near=T.MathUtils.clamp((d-6.4)*.8,-2.4,3.4);const x=(Math.cos(h)*v+Math.sin(h)*near)*dt,z=(-Math.sin(h)*v+Math.cos(h)*near)*dt;a.copy(k.p);ctx.move(k.p,x,z)
   if(a.distanceTo(k.p)<Math.hypot(x,z)*.4)circle*=-1
   if(guard>0)k.play('deflect',{fade:.08});else k.travel(near>2.6?'jog':circle>0?'strafeL':'strafeR',Math.hypot(v,near))
   if(t>swap)next(p)
  }
  else if(act==='wind'){
   // The lunge is drawn on the floor before it comes; the line stops following him near the end.
   if(t<left*.86){face(p,dt,14);to.set(p.x,0,p.z)}
   facing();fx.line.visible=true;fx.line.position.set(k.p.x,.03,k.p.z);fx.line.rotation.y=k.g.rotation.y;fx.line.scale.set(.5+.5*(1-t/left),1,13);fx.line.material.opacity=.25+.5*(t/left);hot=t/left
   if(t>left){fx.line.visible=false;from.copy(k.p);go('dash','lunge',{fade:.05,again:true});left=13/(27*pace);ctx.sound('dash',k.p,1.1)}
  }
  else if(act==='dash'){
   hot=1;if(d>2.2){const w=angle(Math.atan2(p.x-k.p.x,p.z-k.p.z)-k.g.rotation.y);k.g.rotation.y+=T.MathUtils.clamp(w,-1.5*dt,1.5*dt)}facing();a.copy(k.p);const v=27*pace*dt;for(let i=0;i<4;i++)ctx.move(k.p,dir.x*v/4,dir.z*v/4)
   for(const y of [.5,1.1,1.6])trail(b.set(a.x,y,a.z),c.set(k.p.x,y,k.p.z),y>1?0xff2030:0x8a0a18,.05,.05,.32);strike(p,1.75,-.2,44)
   if(t>left||a.distanceTo(k.p)<v*.35){if(combo-->0){go('wind','ready',{fade:.1,rate:.6});left=.44}else rest()}
  }
  else if(act==='chase'){
   face(p,dt,12);level.flow(p);const v=6.8*pace;if(level.downhill(k.p,a)&&d>1.9)ctx.move(k.p,a.x*v*dt,a.z*v*dt);k.travel('sprint',v)
   if(d<2.3){go('slash','slashA',{fade:.07,once:true,again:true,rate:1.05*pace})}else if(t>left)next(p)
  }
  else if(act==='slash'){
   const len=k.length('slashA')/(1.05*pace),u=t/len;hot=u>.22&&u<.62?1:.15;if(u<.35){face(p,dt,9);facing();if(d>1.7)ctx.move(k.p,dir.x*4.4*dt,dir.z*4.4*dt)}
   if(u>.3&&t-dt<=.3*len)ctx.sound('dash',k.p,.5);if(u>.36&&u<.55)strike(p,2.6,.2,27)
   if(u>.78){if(--combo>0&&d<4.4)go('slash',combo%2?'slashB':'slashA',{fade:.07,once:true,again:true,rate:1.05*pace});else rest(S().rest*.85)}
  }
  else if(act==='shoot'){
   face(p,dt,8);if(t>left&&combo>0){left+=.14/pace;combo--;e.power=9;if(ctx.clear(a.set(k.p.x,1.35,k.p.z),b.set(p.x,1.4,p.z)))ctx.fire(e,.55);flare(a.set(k.p.x+Math.sin(k.g.rotation.y)*.7,1.4,k.p.z+Math.cos(k.g.rotation.y)*.7),26,0xff4030,14,6)}
   if(!combo&&t>left+.35)rest(S().rest*.6)
  }
  else if(act==='leap'){
   const u=Math.min(1,t/left);k.p.lerpVectors(from,to,u*u*(3-2*u));k.p.y=2.5*4*u*(1-u);face(p,dt,8);hot=1;fx.ring.position.set(to.x,.03,to.z);fx.ring.scale.setScalar(2.4-.9*u);fx.ring.material.opacity=.3+.5*u
   if(u>=1){k.p.y=0;fx.ring.visible=false;go('land');left=.95/pace;waveAt=to.clone();waveR=.5;hit=false;strike(p,2.3,-1,40);ctx.kick(2.2);ctx.sound('frag',k.p,.7);burst(a.set(to.x,.2,to.z),up,44,7,0xff8a5a);scorch(a,up,1.6);flare(a.set(to.x,.7,to.z).clone(),120,0xff3a30,5,16);ctx.puffs(k.p)}
  }
  else if(act==='land'){if(t>left)rest(.5)}
  else if(act==='stun'){if(t>left)rest(.35)}
  else if(act==='vanish'){
   // Gone from sight he crosses the floor to come at the hunter's back.
   if(t>.35){const h=ctx.yaw()+Math.PI+.7*circle;a.set(p.x-Math.sin(h)*6.2,0,p.z-Math.cos(h)*6.2);if(!level.free(a))a.set(p.x+Math.sin(h)*5.4,0,p.z+Math.cos(h)*5.4);const way=level.route(k.p,a),w=way?.find(q=>Math.hypot(q.x-k.p.x,q.z-k.p.z)>.7)
    if(w){b.set(w.x-k.p.x,0,w.z-k.p.z).normalize();k.g.rotation.y+=angle(Math.atan2(b.x,b.z)-k.g.rotation.y)*(1-Math.exp(-dt*12));ctx.move(k.p,b.x*11*dt,b.z*11*dt);k.travel('sprint',9);if(Math.random()<dt*14)ctx.puffs(k.p,.4)}
    else if(t>1)left=0}
   if(t>left+.9||t>.8&&k.p.distanceTo(a)<1.2){ghostTo=0;circle*=-1;go('wind','ready',{fade:.1,rate:.6});left=.66;combo=0;ctx.sound('cloak',k.p,1.1)}
  }
  if(waveAt){waveR+=8.5*dt;const far=Math.hypot(p.x-waveAt.x,p.z-waveAt.z);if(!waveAt.hit&&Math.abs(far-waveR)<.5){waveAt.hit=true;if(drive.feet<.32&&!(drive.dash>0)){ctx.wound(30,waveAt);ctx.kick(1.2)}else ctx.say('CLEARED IT',.8)}if(waveR>9)waveAt=null}
  if(stage===2&&(act==='chase'||act==='stand')){trail(a.set(k.last.x,1.7,k.last.z),b.set(k.p.x,1.7,k.p.z),0xff2030,.03,.03,.3);trail(a.setY(1),b.setY(1),0xa01020,.03,.03,.3)}
  if(shield<=0&&stage===1&&shieldMax&&since>11&&act==='stand'){shield=shieldMax=18;since=0;ctx.say('SHIELD UP  //  Charged shot or shock grenade breaks it',3)}
 }
 k.last=new V()
 const api={e,k,men:()=>men,get phase(){return phase},get stage(){return stage},get act(){return act},get emp(){return emp},hp:()=>e.hp/HP,shield:()=>shieldMax?shield/shieldMax:0,
  // The chip has been lifted: everything seals and the far door starts to open.
  start(){phase='seal';level.hold=true;level.raise();k.g.visible=true},
  // After the entrance film (or straight away): the fight itself.
  fight(){k.p.set(0,0,level.far+4.4);k.g.rotation.y=0;k.g.visible=true;phase='fight';stage=step=0;e.hp=HP;shield=shieldMax=ghost=ghostTo=0;level.release(0);if(!ctx.enemies.includes(e))ctx.enemies.push(e);rest(.7)},
  over(){phase='over'},
  tick(dt,p,time){
   if(phase==='quiet')return
   if(k.muzzle&&e.pulse.parent!==k.muzzle)k.muzzle.add(e.pulse)
   if(k.coat&&!skin)skin=k.coat
   k.last.copy(k.p);if(phase==='fight')fight(dt,p,time)
   if(phase==='storm'){
    if(rush<=0&&dt)soldiers(),level.storm(1),ctx.sound('blastDoor',{x:0,z:5},1.2),ctx.say('SECURITY  //  All units, take him now',3)
    rush+=dt;march(dt,time,p);if(rush>4.6){phase='emp';emp=.001;shock(a.set(p.x,.35,p.z-1.6).clone(),[]);ctx.pulse()}
   }else if(phase==='emp'){emp+=dt;march(dt,time,p);if(Math.random()<dt*16)fork(a.set(p.x+(Math.random()-.5)*1.6,.3+Math.random()*.9,p.z-.5-Math.random()*1.2).clone(),.5,0x9fe8ff);if(emp>3.1){phase='over';ctx.done()}}
   else if(phase==='over'&&men)march(dt,time,p)
   k.tick(dt);k.g.updateMatrixWorld(true)
   // The stacks on his back breathe: a wisp while he waits, hard steam as a blow builds, black smoke once he is beaten.
   if(k.spine&&k.g.visible&&ghost<.5&&Math.random()<dt*(act==='down'?9:4+12*hot)){k.spine.getWorldPosition(a);root.worldToLocal(a);const h=k.g.rotation.y,s=Math.random()<.5?-.17:.17,o=-.30;level.fog.puff(a.x+Math.cos(h)*s+Math.sin(h)*o,a.y+.42,a.z-Math.sin(h)*s+Math.cos(h)*o,{vx:0,vy:1.1+hot,vz:0,life:1.1,size:.5,color:act==='down'?0x2a2224:0x6e5852,wide:.05})}
   ghost=T.MathUtils.damp(ghost,ghostTo,8,dt);if(skin){for(const m of skin.all){m.opacity=1-.965*ghost;m.depthWrite=ghost<.5}
    // His lamps burn with the fight: low when he waits, hard before a blow, guttering when he is beaten.
    burn=T.MathUtils.damp(burn,phase==='fight'?(act==='stun'?.25+.5*Math.random():1+.8*stage*.5+1.2*hot):act==='down'?.12+.35*Math.max(0,Math.sin(time*9)*Math.sin(time*3.7)):1,9,dt);skin.led.color.setRGB(1.5*burn,.09*burn,.05*burn);skin.p_eyes.color.setRGB(1.7*burn,.16*burn,.09*burn)}k.shade.visible=ghost<.5;e.g.visible=true;e.alert=ghost<.5
   if(k.hilt){k.hilt.getWorldPosition(a);k.tip.getWorldPosition(b);root.worldToLocal(a);root.worldToLocal(b);blade.tick(a,b,hot*(1-ghost));if((act==='stand'||act==='chase')&&phase==='fight'&&b.y<.12&&Math.random()<dt*20)burst(b.setY(.03),up,2,2.4,0xffb060)}
   const u=shell.material.uniforms;u.t.value=time;u.k.value=T.MathUtils.damp(u.k.value,shield>0?(1-ghost):0,8,dt);u.hit.value=Math.max(0,u.hit.value-dt*4);shell.visible=u.k.value>.01
   fx.wave.visible=!!waveAt;if(waveAt){fx.wave.position.set(waveAt.x,.02,waveAt.z);fx.wave.scale.set(waveR,1,waveR);fx.wave.material.opacity=.75*(1-waveR/9)}
   if(e.flinch>0)e.flinch-=dt;if(e.stun>0&&act!=='stun'&&phase==='fight')e.stun=0
  },
  clear(){phase='quiet';act='stand';emp=rush=0;push.set(0,0,0);k.g.visible=false;k.g.position.set(0,0,level.far-4);clearMarks();waveAt=null;fx.wave.visible=false;ghost=ghostTo=0;level.hold=false;if(men)for(const m of men){m.g.visible=false;m.beam.visible=false}}}
 return api
}
