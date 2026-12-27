import * as T from 'three'
import {V} from './city'
import {roadX} from './route'
import {siren} from './battle'
import {burst} from './sparks'

// After the laboratory: the old street, the night train, the spire and the owner. breakout.js runs the
// clock, the doors and the checkpoints; here is what is particular to each of these places: who comes
// when, what opens which door, what is said and where to go next.
// st: level, did (what has happened here), t, foes (those who wait), left, send(e,x,z,p)
const near=(p,x,z,r)=>Math.hypot(p.x-x,p.z-z)<r
const on=(x,z)=>[roadX(z)+x,z]
export const PLACES={street:[13,'','The old street'],alley:[13,'alley','The alley'],market:[14,'','The lower market'],station:[15,'','Old Shinjuku station'],platform:[15,'platform','Platform 10']}
// ---------------------------------------------------------------- things more than one of them needs
// Lines, one after the other, whatever he does meanwhile
export function talk(st,...lines){(st.did.lines??=[]).push(...lines)}
export const talking=st=>!!(st.did.lines?.length||st.did.pause>0)
function speech(dt,st,ctx){
 const d=st.did;if((d.pause=(d.pause||0)-dt)>0||!d.lines?.length)return
 const [text,secs,act]=d.lines.shift();if(text)ctx.say(text,secs+.3);d.pause=secs;act?.()
}
// Lamps on their guns. A cone of light each; on a drone it hangs from the eye.
const coneGeo=new T.CylinderGeometry(.05,1.25,8,20,1,true).translate(0,-4,0).rotateX(-Math.PI/2)
const coneMat=color=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color(color)}},
 vertexShader:'varying float a;varying vec3 e,n;void main(){a=uv.y;vec4 q=modelViewMatrix*vec4(position,1.);e=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',
 fragmentShader:'varying float a;varying vec3 e,n;uniform vec3 c;void main(){float f=pow(abs(dot(normalize(e),normalize(n))),1.5);gl_FragColor=vec4(c*f*(.02+.36*a*a*a)*smoothstep(.4,2.4,length(e)),1.);}'})
const white=coneMat(0xcfe9ff),red=coneMat(0xff5a34)
export function torches(enemies,level){
 for(const e of enemies){
  if(e.boss||e.turret)continue
  if(!level?.torches){if(e.torch)e.torch.visible=false;continue}
  if(!e.torch){e.torch=new T.Mesh(coneGeo,e.drone||e.android?red:white);e.g.add(e.torch);if(e.drone){e.torch.position.set(0,-.2,.2);e.torch.rotation.x=.32}else{e.torch.position.set(-.1,1.42,.35);e.torch.rotation.x=.09}}
  e.torch.visible=!!e.hp&&!(e.android&&e.dormant)
 }
}
// Down on a rope out of the dark
const FALL=.95
const rope=new T.BoxGeometry(.03,1,.03).translate(0,.5,0),hemp=new T.MeshBasicMaterial({color:0x0a0d0e})
function drop(st,e,x,z,wait=0){(st.did.ropes??=[]).push({e,x,z,t:-wait})}
function ropes(dt,p,st,ctx){
 for(const o of st.did.ropes||[]){
  if(o.done||(o.t+=dt)<0)continue
  const {e}=o,top=st.level.ceiling-1
  if(!o.line){o.line=new T.Mesh(rope,hemp);o.line.scale.y=top;o.line.position.set(o.x,0,o.z);st.level.root.add(o.line);e.g.visible=true;e.g.rotation.y=Math.atan2(p.x-o.x,p.z-o.z);ctx.sound('dash',new V(o.x,6,o.z),.5)}
  const k=Math.min(1,o.t/FALL);e.p.set(o.x,top*(1-k*k*(1.6-.6*k)),o.z)
  if(k>=1){o.done=true;e.p.y=0;st.send(e,o.x,o.z,p);burst(new V(o.x,.3,o.z),new V(0,1,0),14,3.4,0x9fd8e6);ctx.sound('wallSlam',new V(o.x,.3,o.z),.35)}
 }
}
export function clear(st){for(const o of st.did.ropes||[])o.line?.removeFromParent()}
const alive=(st,...n)=>n.some(i=>st.foes[i]?.hp)
// Whoever wades leaves rings on the water
const waders=[]
function wade(p,ctx){waders.length=0;waders.push({x:p.x,z:p.z,k:ctx.moving?1:.15});for(const e of ctx.enemies)if(waders.length<6&&e.hp&&!e.held&&!e.drone&&!e.turret&&!e.dormant&&Math.hypot(e.p.x-p.x,e.p.z-p.z)<14)waders.push({x:e.p.x,z:e.p.z,k:e.travel>.004?.8:.12});return waders}
export function always(dt,p,st,ctx){
 speech(dt,st,ctx);ropes(dt,p,st,ctx);torches(ctx.enemies,st.level);if(st.level.pool)st.level.pool.ripple(wade(p,ctx));st.level.folk?.tick(ctx.time,dt,p,!!st.did.fright)
}
// The nearest of those who are after him
const hunt=(p,ctxFoes,x,z)=>{let best=[x,z],d=1e9;for(const e of ctxFoes)if(e.hp&&!e.held){const q=near2(e.p,p);if(q<d){d=q;best=[e.p.x,e.p.z]}}return best}
const near2=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
// Brings more of them down on ropes: [index, x, z]
const fall=(st,list,gap=.4)=>list.forEach(([i,x,z],j)=>st.foes[i]&&drop(st,st.foes[i],x,z,j*gap))
// ---------------------------------------------------------------- where next
export const names={
 13:(p,st)=>{const z=p.z;if(z>64)return ['Down the old street',...on(-3.4,Math.max(60,z-12))];if(z>36)return ['The alley',...on(z>50?-4:0,Math.max(33,z-10))];return z>27&&p.x>-12?['The alley',-14.4,29]:['The door you blew in',-14.48,-7]},
 14:(p,st)=>st.did.told?!st.did.raid?['Hana',0,-34]:st.level.gates.gate.locked?['Hold them off  //  '+st.left+' left',...hunt(p,st.foes,0,-40)]:['Old station',0,p.z>-60?-63:-81]:st.did.boy?['Talk to Hana',0,-30.2]:['The lanterns',0,-13],
 15:(p,st)=>{const {grid,train}=st.level;if(p.z>-27)return ['Platform 10',4,-31];if(grid.next)return ['Set the signal  '+(grid.on+1)+' / 2',grid.next.x,grid.next.z];return train.ready?['Board the train',-4,train.door]:['The night train',-3,train.door+8]}
}
// What the use key would do from here: the words on the button and a name for it.
export const offers={
 14:(p,st)=>st.did.boy&&!st.did.told&&near(p,0,-30.4,2.6)?['Talk to Hana','hana']:null,
 15:(p,st)=>{const {grid,train}=st.level;return grid.near(p)?['Pull the lever','signal']:train.ready&&near(p,-4,train.door,2.2)?['Board the train','board']:null}
}
export const deeds={
 hana(p,st,ctx){st.did.told=st.t;const f=st.level.folk;f.say('hana','talk');ctx.sound('liftButton',p,.4)
  talk(st,['HANA  //  My father kept your picture by the bowls. He said you would come back.',4.6],['HANA  //  He sold noodles on this street. I was seven, the night you went up that tower.',4.8],['HANA  //  The man who sent you there owns everything over our heads now. MIKAGE.',4.6],['HANA  //  He is a hundred and four and looks forty. That is your blood in him.',4.6],['HANA  //  Tonight a train takes him more of it. It goes through the old station and never stops.',4.8],['HANA  //  The signal levers down there still work. Make it stop.',3.8,()=>{st.did.raid=st.t}])},
 signal(p,st,ctx){const {grid}=st.level,r=grid.near(p);if(!r)return;grid.throw(r);ctx.sound('liftButton',new V(r.x,1.4,r.z),1);ctx.kick(.8);st.did['lever'+grid.on]=st.t;ctx.say(grid.on<2?'SIGNAL ONE AT DANGER':'BOTH SIGNALS AT DANGER  //  HERE IT COMES',3)},
 board(p,st,ctx){ctx.sound('serviceDoor',p,.9);if(ctx.next)ctx.leave(16,'BOARDING');else ctx.end('He is on the night train, and it is going to the tower of the man who sold him. That part of the story comes next.',true)}
}
// ---------------------------------------------------------------- the rooms
export const rooms={
 13(dt,p,st,ctx){
  const {did,foes}=st
  if(!did.hello){did.hello=true;talk(st,['SHINJUKU  //  2149',4],['The street you walked down last night. Fifty years ago.',4.6])}
  if(!did.stall&&near(p,...on(-5,111),4.6)){did.stall=true;talk(st,['The noodle stall. Somebody still keeps a candle here.',4])}
  if(!did.radio&&p.z<106){did.radio=true;talk(st,['RADIO  //  He went down the shaft. Lights on. Find him.',3.6])}
  if(!did.one&&p.z<59&&p.x<roadX(p.z)+2){did.one=true;ctx.say('RADIO  //  There! In the water! Drop on him!',3.2);siren(st.level,14);[[-4,52],[3,50.6],[-5,46],[1.6,46]].forEach(([x,z],i)=>drop(st,foes[i],...on(x,z),i*.45))}
  if(!did.alley&&p.z<34&&p.x<-6){did.alley=true;st.keep('alley');talk(st,['Lanterns. People live down here.',3.4])}
 },
 14(dt,p,st,ctx){
  const {did,level}=st,{folk,gates}=level
  if(!did.boy&&p.z<-5.6){did.boy=true;talk(st,['BOY  //  It is him! The man in the picture! Hana!',3.6],['A market. Fifty years of people nobody came back for.',4]);const o=folk.of('boy');if(o){o.haste=true;o.to=[[.6,-17],[3.6,-24],[3.4,-31]];o.stay='idle';o.then=-1.9}}
  if(did.told&&!did.raid)return
  if(did.raid&&!did.one){did.one=true;did.s=st.t;did.fright=true;level.torches=true;siren(level,60);ctx.sound('klaxon',new V(0,8,-30),.8);ctx.say('BOY  //  Hunters! They are coming through the roof!',3.4);fall(st,[[0,-4.6,-20],[1,4.6,-21.4],[2,-3.4,-24.6],[3,3.4,-27.4]])}
  if(did.one&&!did.two&&(st.left<2&&st.t>did.s+3||st.t>did.s+26)){did.two=true;did.s=st.t;ctx.say('RADIO  //  He is protecting them. Good. Second team, drop.',3.6);fall(st,[[4,-5,-41],[5,5,-43],[8,0,-44.6],[6,-3.4,-53],[7,4,-56]])}
  if(did.two&&gates.gate.locked&&st.t>did.s+4&&!st.left){gates.gate.locked=false;did.fright=false;level.calm();talk(st,['HANA  //  Is everyone breathing? Then get up, all of you.',3.6],['HANA  //  The gate is open. Finish it this time.',3.8,()=>folk.say('hana','idle')])}
 },
 15(dt,p,st,ctx){
  const {did,level}=st,{grid,train}=level;grid.tick(dt,ctx.time);train.tick(dt);level.torches=true
  if(!did.hello){did.hello=true;talk(st,['SHINJUKU, PLATFORM 10  //  23:51',3.6],['RADIO  //  Train is nine minutes out. Keep the platform clear.',3.8])}
  if(!did.platform&&p.z<-29){did.platform=true;st.keep('platform')}
  if(grid.on===1&&!did.one){did.one=true;ctx.say('RADIO  //  Who touched that signal? Get down there!',3.2);siren(level,18);fall(st,[[0,9,-62],[1,-1,-60]])}
  if(grid.on===2&&!did.two){did.two=true;did.s=st.t;level.signal();siren(level,40);ctx.sound('walkerHorn',new V(-7,3,p.z+30),1);talk(st,['',2.6],['RADIO  //  Signal at danger. Brakes! Brakes!',3])}
  if(did.two&&!did.come&&st.t>did.s+1.6){did.come=true;train.call();ctx.sound('mainRide',new V(-7,2,-50),1);ctx.sound('blastDoor',new V(-7,2,-40),.8)}
  if(train.t>0&&train.t<9){ctx.kick(.05+.35*Math.max(0,1-Math.abs(train.t-4)/4)*dt*20);if(Math.random()<dt*26&&train.speed>2)burst(new V(-5.4,.1,p.z-14+Math.random()*28),new V(.3,.5,-1),8,6,0xffb545)}
  if(train.t>8.9&&!did.stop){did.stop=true;ctx.sound('walkerVent',new V(-6,1,-78),1);ctx.sound('serviceDoor',new V(-5,1,train.door),1);ctx.say('IT STOPPED  //  GET ON BOARD',3.2);[2,3,4].forEach((i,j)=>st.foes[i]&&st.send(st.foes[i],-3.6,[-70,-58,-92][j],p))}
 }
}
