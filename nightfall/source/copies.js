import * as T from 'three'
import {V,glow} from './city'
import {actor,cast,tailors} from './troops'
import {trail} from './machines'
import {drive} from './drive'
import {burst,fork,puff} from './sparks'
import {flare} from './shots'
import {stunned} from './grenades'
import {marks,ribbon} from './duel'

// The copies. For fifty years the owner has been growing the hunter again and again out of his own gene, and
// these are the ones that lived: his face without the hair, his armour, green light in the veins, and everything
// he can do himself. They dash out of the way of his fire, come at him with a blade, throw blasts from the arm
// and go behind his back under a cloak. First one, then two together, then the oldest. (tools/make_copy.mjs)
export const NAME='THE COPIES',KANJI='複製体'
const GREEN=0x59ffb0,WAVES=[[[0,46]],[[0,42],[1,42]],[[1,120]]],TOTAL=WAVES.flat().reduce((n,w)=>n+w[1],0)
export const TELL={lunge:['DASH CUT','Dash aside when the line stops moving',0x59ffb0],blast:['ARM BLAST','Dash, or get behind something',0x7fe6ff],ghost:['CLOAKED','It is coming from behind you',0xb0ffd8]}
const {damp,clamp,smoothstep}=T.MathUtils,angle=x=>Math.atan2(Math.sin(x),Math.cos(x)),a=new V(),b=new V(),c=new V(),up=new V(0,1,0),rand=k=>(Math.random()-.5)*k
// ---------------------------------------------------------------- how they look
const maps=import.meta.glob('./models/troops/copy_*.webp',{query:'?url',import:'default',eager:true}),pictures={},tl=new T.TextureLoader()
const load=(n,srgb)=>{if(!pictures[n]){const t=pictures[n]=tl.load(maps[`./models/troops/copy_${n}.webp`]);t.flipY=false;t.anisotropy=4;if(srgb)t.colorSpace=T.SRGBColorSpace}return pictures[n]}
let room=null
export function copyCoat(){
 const own={t:{value:0},ghost:{value:0},melt:{value:0},burn:{value:1},old:{value:0},hurt:{value:0},span:{value:.0001167}}
 const dress=(m,kind)=>{m.customProgramCacheKey=()=>'copy'+kind;m.envMap=room;m.onBeforeCompile=s=>{Object.assign(s.uniforms,own)
  s.vertexShader='varying vec3 own;uniform float span;\n'+(kind==='gear'?'attribute vec2 uv1;varying vec2 vKind,vShade;\n':'')+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n own=position*span;'+(kind==='gear'?'vKind=uv;vShade=uv1;':''))
  s.fragmentShader=`varying vec3 own;uniform float t,ghost,melt,burn,old,hurt;${kind==='gear'?'varying vec2 vKind,vShade;float group;':''}
  float wob(vec3 p){return sin(p.x*17.+sin(p.y*13.)*1.7)*sin(p.y*19.+sin(p.z*11.)*1.9)*.5+.25*sin(p.z*41.+p.x*37.)*sin(p.y*43.);}\n`+s.fragmentShader
  .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
  float left_=wob(own*1.6)*.5+.5+own.y*.10;if(melt>0.&&left_<melt*1.35)discard;`)
  .replace('#include <color_fragment>',`#include <color_fragment>
  ${kind==='skin'?'diffuseColor.rgb=mix(vec3(.88,1.,.95)*dot(diffuseColor.rgb,vec3(.4,.45,.15))*1.35,diffuseColor.rgb,.28);':''}`)
  .replace('#include <opaque_fragment>',`
  {vec3 eye=normalize(vViewPosition),upw=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float rim=pow(1.-abs(dot(normal,eye)),2.8);
  outgoingLight+=diffuseColor.rgb*vec3(.20,.25,.23)*(.55+.5*dot(normal,upw))+vec3(.10,.34,.24)*rim*(.35+.65*max(0.,dot(normal,upw)+.3));
  ${kind==='skin'||kind==='cloth'?`float v=1.-smoothstep(0.,${kind==='skin'?'.10':'.055'},abs(wob(own*${kind==='skin'?'2.6':'1.25'})));float beat=.55+.45*sin(t*3.1-own.y*7.);
  outgoingLight+=mix(vec3(.10,1.,.50),vec3(1.,.16,.07),old)*v*beat*burn*${kind==='skin'?'.55':'.42*smoothstep(.2,1.5,own.y)'};`:''}
  outgoingLight+=vec3(.5,1.,.8)*hurt*rim;
  // Where it is coming apart it burns green
  if(melt>0.)outgoingLight+=vec3(.15,1.,.55)*(1.-smoothstep(0.,.14,left_-melt*1.35))*1.6;
  outgoingLight=mix(outgoingLight,vec3(.10,.40,.28)*rim*1.6,ghost);diffuseColor.a=mix(1.,.05+.5*rim,ghost);}
  #include <opaque_fragment>`)
  if(kind==='gear')s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb*=vColor.rgb*vColor.rgb*vec3(.86,.95,.92);').replace('#include <roughnessmap_fragment>','group=floor(vKind.x+.001);float roughnessFactor=clamp((vKind.x-group)/.95,.08,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vKind.y;')
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n if(group>.5){totalEmissiveRadiance+=mix(vec3(.12,1.3,.62),vec3(1.5,.16,.06),old)*burn;diffuseColor.rgb*=.1;}else{diffuseColor.rgb*=.35+.65*vShade.x;}')
 };m.transparent=true;return m}
 const S=o=>new T.MeshStandardMaterial(o),n=v=>new T.Vector2(v,v),cloth=load('cloth_orm'),metal=load('metal_orm'),out={
  'p_skin.001':dress(S({map:load('skin_base',true),color:0xb9d2c8,normalMap:load('skin_normal'),normalScale:n(1.2),roughnessMap:load('skin_rough'),roughness:.75,envMapIntensity:.8}),'skin'),
  'p_cloth.001':dress(S({map:load('cloth_base',true),color:0x8fa39c,normalMap:load('cloth_normal'),normalScale:n(1.3),aoMap:cloth,roughnessMap:cloth,metalnessMap:cloth,roughness:.7,metalness:1,envMapIntensity:1.1,side:T.DoubleSide}),'cloth'),
  'p_metal.001':dress(S({map:load('metal_base',true),normalMap:load('metal_normal'),aoMap:metal,roughnessMap:metal,metalnessMap:metal,roughness:1,metalness:1,envMapIntensity:1.6}),'metal'),
  p_gear:dress(S({vertexColors:true,envMapIntensity:1.4}),'gear'),
  p_eyes:new T.MeshBasicMaterial({color:0x8fffd0,transparent:true}),led:new T.MeshBasicMaterial({color:0x4dffa8,transparent:true})}
 out.all=Object.values(out).filter(m=>m.isMaterial);out.own=own;return out
}
tailors.copy=copyCoat
export const copyReady=()=>cast('copy')
// ---------------------------------------------------------------- one of them
// o makes him somebody else with the same skills: actor (model), color, edge (his blade), pace(), harm, moves(), and
// fall(), called instead of dying.
export function body(level,ctx,slot,fight,o={}){
 const TINT=o.color||GREEN
 const root=level.root,k=actor(o.actor||'copy'),fx=marks(root),blade=ribbon(root,...(o.ribbon||['.04,.75,.38','.75,1.,.9'])),orb=new T.Group(),palm=new T.Object3D();for(const m of [fx.line,fx.ring,fx.wave])m.material.color.setHex(TINT)
 k.g.visible=false;root.add(k.g);root.add(orb);const core=new T.Mesh(new T.IcosahedronGeometry(.15,2),new T.MeshBasicMaterial({color:0xd8fff0}));orb.add(core);const halo=glow(orb,0,0,0,1.5,1.5,GREEN);orb.visible=false
 const edge=new T.Mesh(new T.BoxGeometry(.012,.05,1).translate(0,0,.5),new T.MeshBasicMaterial({color:0xa8ffdc,transparent:true}));root.add(edge);edge.visible=false
 const e=Object.assign(k,{boss:true,name:o.name||NAME,hp:0,max:1,down:0,flinch:0,duck:0,alert:true,timer:2,power:6,stun:0,look:null,pulse:new T.Object3D(),aura:new T.Object3D(),head:new T.Object3D(),memory:9})
 const st={act:'off',t:0,left:0,ghost:0,ghostTo:0,hot:0,swap:1,circle:slot?-1:1,step:slot,combo:0,calm:0,hit:false,scale:1},from=new V(),to=new V(),dir=new V(),push=new V(),shot={live:false,v:new V(),t:0}
 const go=(n,clip,o)=>{st.act=n;st.t=0;st.hit=false;if(clip)k.play(clip,o)},turn=(p,dt,rate)=>{k.g.rotation.y+=angle(Math.atan2(p.x-k.p.x,p.z-k.p.z)-k.g.rotation.y)*(1-Math.exp(-dt*rate))},ahead=()=>dir.set(Math.sin(k.g.rotation.y),0,Math.cos(k.g.rotation.y))
 const alone=()=>fight.solo&&fight.old!==e,pace=()=>o.pace?o.pace():fight.old===e?1.22:alone()?1.12:1,calm=()=>{fx.line.visible=fx.ring.visible=false;if(fight.lead===e){fight.lead=null}},rest=(s=.9)=>{calm();go('rest','ready',{fade:.22});st.left=s/pace()*(alone()?.5:1)}
 const blades=()=>['wind','dash','chase','slash'].includes(st.act)
 function strike(p,reach,arc,damage){const dx=p.x-k.p.x,dz=p.z-k.p.z,d=Math.hypot(dx,dz);ahead();if(st.hit||d>reach||(dx*dir.x+dz*dir.z)/Math.max(.01,d)<arc)return;st.hit=true;if(drive.dash>0||drive.slide>0&&damage>24){ctx.say('EVADED',.9);return}ctx.wound(damage*(o.harm??(fight.old===e||fight.solo?1.25:1)),k.p);ctx.kick(1.3);ctx.sound('clank',k.p,1)}
 // Whoever has the lead may close in; the other keeps his distance and shoots
 function next(p){
  const d=Math.hypot(p.x-k.p.x,p.z-k.p.z),old=fight.old===e,see=ctx.clear(a.set(k.p.x,1.2,k.p.z),b.set(p.x,1.2,p.z));let n
  if(!fight.lead||fight.lead===e){const own=o.moves?.();n=own?own[st.step++%own.length]:(old?['lunge','blast','cut','ghost','lunge','lunge','blast']:['lunge','cut','blast','ghost'])[st.step++%(old?7:4)];if(n!=='blast')fight.lead=e}else n=st.step++%3===1?'blast':'shoot'
  if((n==='lunge'||n==='blast'||n==='shoot')&&!see){n=n==='lunge'?'cut':'hold'}
  if(n==='lunge'){go('wind','ready',{fade:.12,rate:.5});st.left=.68/pace();st.combo=old?1:0;ctx.sound('punchCharge',k.p,.7)}
  else if(n==='cut'){go('chase');st.combo=old?3:2;st.left=2.6}
  else if(n==='blast'){go('charge','shoot',{fade:.18});st.left=.95/pace();ctx.sound('punchCharge',k.p,1)}
  else if(n==='shoot'){go('shoot','shoot',{fade:.15});st.left=.5;st.combo=5}
  else if(n==='ghost'){go('ghost','ready',{fade:.15});st.left=1.2;st.ghostTo=1;ctx.sound('cloak',k.p,1);for(let i=0;i<5;i++)puff(a.set(k.p.x+rand(.6),.4+Math.random()*1.2,k.p.z+rand(.6)),.5,.8,0x2f6a50)}
  else{go('stand');st.swap=.7}
 }
 const spark=(n,color=0x9fffd8)=>burst(a.set(k.p.x,1.25,k.p.z),up,n,5,color)
 e.open=()=>st.act!=='off'&&st.act!=='tank'&&st.act!=='dead'&&st.ghost<.5&&e.hp>0
 e.take=(amount,kind)=>{
  if(!e.hp||st.act==='tank'||st.act==='rouse')return 0
  e.flinch=.12;if(k.coat)k.coat.own.hurt.value=1
  if(e.stun>0){e.stun=0;if(st.act!=='stun'){calm();st.ghostTo=0;go('stun','stunned',{fade:.08});st.left=2.2;stunned(e);amount=Math.max(amount,4)}}
  // Out of the way, as he would do it himself
  else if(!kind&&st.calm<=0&&(st.act==='stand'||st.act==='rest'||st.act==='chase')&&Math.random()<.34){const h=Math.atan2(ctx.player.x-k.p.x,ctx.player.z-k.p.z)+(st.circle=-st.circle)*Math.PI/2;from.set(Math.sin(h),0,Math.cos(h));a.copy(k.p).addScaledVector(from,2.6);if(ctx.free(a)){calm();go('step',st.circle>0?'strafeL':'strafeR',{fade:.05,rate:2.2});st.left=.20;st.calm=fight.old===e?1.5:2.4;ctx.sound('dash',k.p,.9);amount*=.3}}
  if(kind==='heavy')amount*=2.2;if(kind==='blast')amount*=1.5;if(st.act==='stun')amount*=1.35
  if(st.ghostTo&&kind){st.ghostTo=0}
  e.hp=Math.max(0,e.hp-amount);if(!e.hp){die();return amount}
  if((kind==='heavy'||kind==='cannon')&&(st.act==='rest'||st.act==='stand'))k.play('hit',{fade:.05,once:true,again:true})
  return amount
 }
 e.shove=(way,how)=>{if(!e.open())return;push.copy(way).multiplyScalar(how==='blast'?10:9);k.p.y=0;e.take(12,'punch');if(!e.hp)return;calm();st.ghostTo=0;go('stun','stunned',{fade:.06});st.left=1.0}
 function die(){calm();orb.visible=shot.live=false;st.ghostTo=0;if(o.fall){st.act='held';edge.visible=false;o.fall(e);return}go('dead','die1',{fade:.1,once:true,again:true,rate:1.25});ctx.sound('robotDie',k.p,.6,.55);spark(30);for(let i=0;i<4;i++)puff(a.set(k.p.x+rand(.5),.7+Math.random()*.8,k.p.z+rand(.5)),.6,.9,0x2f8a5c);fight.fell(e)}
 // The palm the blast comes from
 const hand=o=>{if(k.muzzle){k.muzzle.getWorldPosition(o);root.worldToLocal(o)}else o.set(k.p.x,1.35,k.p.z);return o}
 function loose(p){hand(orb.position);shot.live=true;shot.t=0;shot.v.set(p.x+drive.vx*.22,p.y-.15,p.z+drive.vz*.22).sub(orb.position).normalize().multiplyScalar(17*pace());ctx.sound('punchHit',k.p,.9,1.3);flare(orb.position.clone(),70,GREEN,8,9)}
 function fly(dt,p){
  shot.t+=dt;a.copy(orb.position);orb.position.addScaledVector(shot.v,dt);trail(a,orb.position,0x3fe0a0,.06,.06,.3);const d=orb.position.distanceTo(b.set(p.x,p.y-.2,p.z)),wall=!ctx.clear(a,orb.position)
  if(d<.8||wall||shot.t>3){shot.live=orb.visible=false;burst(orb.position,up,26,6,0x8fffd0);flare(orb.position.clone(),120,GREEN,6,12);for(let i=0;i<3;i++)fork(orb.position,.7,0x9fffe0);ctx.sound('shock',orb.position,.7,1.2)
   if(d<1.5&&!(drive.dash>0)){ctx.wound((d<.8?32:16)*(o.harm??1),orb.position);ctx.kick(1.6);const l=Math.hypot(shot.v.x,shot.v.z)||1;ctx.knock(shot.v.x/l*6,shot.v.z/l*6)}else if(d<2&&drive.dash>0)ctx.say('EVADED',.9)}
 }
 function run(dt,p,time){
  const d=Math.hypot(p.x-k.p.x,p.z-k.p.z),q=pace();st.t+=dt;st.hot=0;st.calm-=dt;const {t}=st
  if(push.lengthSq()>.04){for(let i=0;i<3;i++)ctx.move(k.p,push.x*dt/3,push.z*dt/3);push.multiplyScalar(Math.exp(-dt*3.4))}
  switch(st.act){
  case 'tank':k.g.position.y=.55+.05*Math.sin(time*1.1);k.g.rotation.y=Math.atan2(p.x-k.p.x,p.z-k.p.z);break
  // Down out of the glass and on to his feet
  case 'rouse':{const u=smoothstep(t,.05,.75);k.p.lerpVectors(from,to,u);k.p.y=.55*(1-u)+.5*Math.sin(Math.PI*u);turn(p,dt,6)}if(t>st.left){k.p.y=0;rest(.3)}break
  case 'rest':turn(p,dt,6);if(t>st.left){st.act='stand';st.t=0;st.swap=.6+Math.random()*.9;if(Math.random()<.5)st.circle*=-1}break
  case 'stand':{
   turn(p,dt,10);const mine=!fight.lead||fight.lead===e,v=3.4*st.circle*q,close=clamp((d-(mine?5.6:9))*.9,-2.8,3.8),h=k.g.rotation.y,x=(Math.cos(h)*v+Math.sin(h)*close)*dt,z=(-Math.sin(h)*v+Math.cos(h)*close)*dt;a.copy(k.p);ctx.move(k.p,x,z);if(a.distanceTo(k.p)<Math.hypot(x,z)*.4)st.circle*=-1
   k.travel(close>2.8?'jog':st.circle>0?'strafeL':'strafeR',Math.hypot(v,close));if(t>st.swap)next(p);break}
  case 'step':{const v=15*dt;for(let i=0;i<3;i++)ctx.move(k.p,from.x*v/3,from.z*v/3);streak();if(t>st.left){st.act='stand';st.t=0;st.swap=.25+Math.random()*.5}break}
  case 'wind':
   if(t<st.left*.84){turn(p,dt,14)}ahead();fx.line.visible=true;fx.line.position.set(k.p.x,.03,k.p.z);fx.line.rotation.y=k.g.rotation.y;fx.line.scale.set(.5+.4*(1-t/st.left),1,11);fx.line.material.opacity=.2+.5*t/st.left;st.hot=t/st.left
   if(t>st.left){fx.line.visible=false;from.copy(k.p);go('dash','lunge',{fade:.05,again:true});st.left=11/(25*q);ctx.sound('dash',k.p,1.1)}break
  case 'dash':{
   st.hot=1;if(d>2.2)k.g.rotation.y+=clamp(angle(Math.atan2(p.x-k.p.x,p.z-k.p.z)-k.g.rotation.y),-1.3*dt,1.3*dt);ahead();a.copy(k.p);const v=25*q*dt;for(let i=0;i<4;i++)ctx.move(k.p,dir.x*v/4,dir.z*v/4);streak();strike(p,1.7,-.2,40)
   if(t>st.left||a.distanceTo(k.p)<v*.35){if(st.combo-->0){go('wind','ready',{fade:.1,rate:.6});st.left=.46}else rest(1.1)}break}
  case 'chase':{
   turn(p,dt,12);level.flow(p);const v=6.6*q;if(level.downhill(k.p,a)&&d>1.8)ctx.move(k.p,a.x*v*dt,a.z*v*dt);k.travel('sprint',v);if(d<2.2)go('slash','slashA',{fade:.07,once:true,again:true,rate:1.1*q});else if(t>st.left){calm();next(p)}break}
  case 'slash':{
   const len=k.length('slashA')/(1.1*q),u=t/len;st.hot=u>.22&&u<.62?1:.15;if(u<.35){turn(p,dt,9);ahead();if(d>1.6)ctx.move(k.p,dir.x*4.2*dt,dir.z*4.2*dt)}if(u>.3&&t-dt<=.3*len)ctx.sound('slash',k.p,.8);if(u>.36&&u<.55)strike(p,2.4,.2,27)
   if(u>.78){if(--st.combo>0&&d<4)go('slash',st.combo%2?'slashB':'slashA',{fade:.07,once:true,again:true,rate:1.1*q});else rest(1)}break}
  // The arm: light gathers in the palm, and then it goes
  case 'charge':{turn(p,dt,9);const u=Math.min(1,t/st.left);if(!st.hit){orb.visible=true;hand(orb.position);orb.scale.setScalar(.25+.95*u);if(Math.random()<dt*20)fork(orb.position,.35,0x9fffe0);if(u>=1){st.hit=true;loose(p)}}else if(t>st.left+.5)rest(.8);break}
  case 'shoot':turn(p,dt,8);if(t>st.left&&st.combo>0){st.left+=.15;st.combo--;e.power=8;if(ctx.clear(a.set(k.p.x,1.35,k.p.z),b.set(p.x,1.4,p.z)))ctx.fire(e,.7);hand(a);flare(a.clone(),20,GREEN,14,6)}if(!st.combo&&t>st.left+.35)rest(.9);break
  case 'stun':if(t>st.left)rest(.3);break
  case 'ghost':
   if(t>.35){const h=ctx.yaw()+Math.PI+.7*st.circle;a.set(p.x-Math.sin(h)*5.4,0,p.z-Math.cos(h)*5.4);if(!ctx.free(a))a.set(p.x+Math.sin(h)*5,0,p.z+Math.cos(h)*5);const w=level.route(k.p,a)?.find(q=>Math.hypot(q.x-k.p.x,q.z-k.p.z)>.7);if(w){b.set(w.x-k.p.x,0,w.z-k.p.z).normalize();k.g.rotation.y+=angle(Math.atan2(b.x,b.z)-k.g.rotation.y)*(1-Math.exp(-dt*12));ctx.move(k.p,b.x*10*dt,b.z*10*dt);k.travel('sprint',8);if(Math.random()<dt*14)puff(b.set(k.p.x,.1,k.p.z),.5,.7,0x3f6a58)}else if(t>1)st.left=0}
   if(t>st.left+1||t>.8&&k.p.distanceTo(a)<1.2){st.ghostTo=0;go('wind','ready',{fade:.1,rate:.6});st.left=.74;st.combo=0;ctx.sound('cloak',k.p,1.1)}break
  }
 }
 k.last=new V();function streak(){for(const y of [.5,1.05,1.55])trail(b.set(k.last.x,y,k.last.z),c.set(k.p.x,y,k.p.z),y>1?0x3fe0a0:0x0f5a3c,.05,.05,.3)}
 return {e,k,st,shot,
  // Standing in its tank, watching him
  wait(x,z){k.g.visible=true;k.g.position.set(x,.55,z);k.g.scale.setScalar(1);st.act='tank';st.ghost=st.ghostTo=0;e.hp=0;e.stun=0;push.set(0,0,0);k.play('idle',{fade:0,rate:.5});if(k.coat){k.coat.own.melt.value=0;k.coat.own.old.value=0}},
  wake(hp,old){e.hp=e.max=hp;e.down=0;st.calm=0;k.g.scale.setScalar(old?1.07:1);if(k.coat)k.coat.own.old.value=old?1:0;go('rouse','salute',{fade:.3,once:true,from:.2,again:true,rate:1.2});st.left=1.5;from.copy(k.p);to.copy(ctx.player).setY(0).sub(a.copy(k.p).setY(0)).normalize();to.set(k.p.x+to.x*2.3,0,k.p.z+Math.max(.2,to.z)*2.3);if(!ctx.enemies.includes(e))ctx.enemies.push(e)},
  // Straight into it from where he stands
  begin(hp,max=hp){e.hp=hp;e.max=max;e.stun=0;st.calm=0;st.ghost=st.ghostTo=0;st.step=0;push.set(0,0,0);k.g.visible=true;if(!ctx.enemies.includes(e))ctx.enemies.push(e);rest(.6)},
  hold(){calm();orb.visible=shot.live=edge.visible=false;st.act='held';st.t=0;st.ghostTo=0},go,
  tick(dt,p,time){
   if(!k.g.visible)return
   if(k.muzzle&&e.pulse.parent!==k.muzzle)k.muzzle.add(e.pulse);if(k.coat&&room&&!k.coat.lit){k.coat.lit=true;for(const m of k.coat.all)if(m.isMeshStandardMaterial){m.envMap=room;m.needsUpdate=true}}
   k.last.copy(k.p);if(st.act==='dead'){st.t+=dt;if(st.t>1.5&&k.coat)k.coat.own.melt.value=Math.min(1,(st.t-1.5)/1.5);if(st.t>1.6&&st.t<3&&Math.random()<dt*22)puff(a.set(k.p.x+rand(1),.15,k.p.z+rand(1)),.3,.9,0x2f8a5c);if(st.t>3.1)k.g.visible=false}else run(dt,p,time)
   if(shot.live)fly(dt,p);k.tick(dt);k.g.updateMatrixWorld(true);st.ghost=damp(st.ghost,Math.max(st.ghostTo,o.pale||0),8,dt);e.alert=st.ghost<.5;k.shade.visible=st.ghost<.5&&st.act!=='tank'
   if(k.coat){const o=k.coat.own;o.t.value=time;o.ghost.value=st.ghost;o.hurt.value=Math.max(0,o.hurt.value-dt*6);o.burn.value=damp(o.burn.value,st.act==='dead'?.2:.8+1.3*st.hot,8,dt);const lit=(1-st.ghost)*(st.act==='dead'?Math.max(0,1-st.t):1),old=o.old.value,b_=o.burn.value*lit;k.coat.led.opacity=k.coat.p_eyes.opacity=lit;k.coat.led.color.setRGB(old?1.6*b_:.25*b_,old?.15*b_:1.35*b_,.75*b_*(1-.9*old));k.coat.p_eyes.color.setRGB(old?1.9:.7,old?.35:1.8,old?.15:1.3);for(const m of k.coat.all)m.depthWrite=st.ghost<.5}
   if(k.hilt){k.hilt.getWorldPosition(a);k.tip.getWorldPosition(b);root.worldToLocal(a);root.worldToLocal(b);blade.tick(a,b,st.hot*(1-st.ghost)*(blades()?1:0));edge.visible=!o.bare?.()&&st.act!=='tank'&&st.act!=='held'&&st.act!=='dead'&&st.ghost<.6;if(edge.visible){edge.position.copy(a);c.copy(b).sub(a);const l=c.length();edge.quaternion.setFromUnitVectors(from_,c.divideScalar(l));edge.scale.set(1,1,l*(blades()?1:.35));edge.material.color.setHex(o.edge||(fight.old===e?0xffb09a:0xa8ffdc))}}
   if(e.flinch>0)e.flinch-=dt
  },
  clear(){calm();k.g.visible=orb.visible=edge.visible=shot.live=false;st.act='off';st.ghost=st.ghostTo=0;e.hp=0;push.set(0,0,0)}}
}
const from_=new V(0,0,1)
// What the most pressing of them is about to do, for the strip under his name
export function telling(list){const o=list.find(o=>o.st.act==='wind')||list.find(o=>o.st.act==='charge'&&!o.st.hit)||list.find(o=>o.st.act==='ghost');if(!o)return null;const n={wind:'lunge',charge:'blast',ghost:'ghost'}[o.st.act];return [...TELL[n],n==='ghost'?1:Math.min(1,o.st.t/o.st.left)]}
// ---------------------------------------------------------------- the three rounds of it
// level.births: [x, z] of the tanks they come out of; level.crack(i) breaks one open
export function copies(level,ctx,env){
 room=env;let phase='quiet',wave=0,t=0,gone=0;const fight={lead:null,old:null,fell(){ctx.life(wave?14:8)}},two=[0,1].map(i=>body(level,ctx,i,fight)),spare=[]
 const sum=()=>WAVES.slice(wave+1).flat().reduce((n,w)=>n+w[1],0)+(phase==='come'?WAVES[wave].reduce((n,w)=>n+w[1],0):two.reduce((n,o)=>n+o.e.hp,0))
 function set(n){wave=n;fight.solo=n===0;phase='come';t=0;fight.lead=null;fight.old=null;for(const [i] of WAVES[n])two[i].wait(...level.births[n===0?0:n===1?1+i:3])}
 const api={get e(){return two.find(o=>o.e.hp)?.e||two[0].e},two,name:NAME,kanji:KANJI,get phase(){return phase},get stage(){return wave},get act(){return two.map(o=>o.st.act).join()},get down(){return phase==='down'},hp:()=>sum()/TOTAL,shield:()=>0,
  tell:()=>telling(two),
  orders:[],order(){},
  ready(){set(0)},
  come(){if(phase!=='come'||wave)set(0);t=0;api.go=true},
  clear(){phase='quiet';wave=0;t=0;api.go=false;for(const o of two)o.clear()},
  tick(dt,p,time){
   if(phase==='quiet')return
   if(api.go||phase==='fight')t+=dt
   if(phase==='come'&&api.go){
    const each=wave===1?.9:0,first=wave?1.2:1.9;WAVES[wave].forEach(([i,hp],j)=>{const at=first+j*each;if(t>=at&&two[i].st.act==='tank'&&!two[i].e.hp){const n=wave===0?0:wave===1?1+i:3;level.crack(n,ctx);if(wave===2)fight.old=two[i].e;two[i].wake(hp,wave===2)}})
    if(WAVES[wave].every(([i])=>two[i].e.hp)){phase='fight';t=0;ctx.say(['IT HAS YOUR FACE','TWO MORE','THE FIRST COPY  //  FIFTY YEARS OLD'][wave],3)}
   }
   if(phase==='fight'&&!two.some(o=>o.e.hp)){phase='gap';gone=0}
   if(phase==='gap'&&(gone+=dt)>(wave===2?2.4:3.4)){if(wave===2)phase='down';else set(wave+1)}
   for(const o of two)o.tick(dt,p,time)
  }}
 api.clear();return api
}
