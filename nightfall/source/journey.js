import * as T from 'three'
import {V} from './city'
import {roadX} from './route'
import {release,siren} from './battle'
import {burst,fork} from './sparks'
import {meeting,rising,taking,morning} from './reunion'

// After the laboratory: the old street, the night train, the spire and the owner. breakout.js runs the
// clock, the doors and the checkpoints; here is what is particular to each of these places: who comes
// when, what opens which door, what is said and where to go next.
// st: level, did (what has happened here), t, foes (those who wait), left, send(e,x,z,p)
const near=(p,x,z,r)=>Math.hypot(p.x-x,p.z-z)<r
const on=(x,z)=>[roadX(z)+x,z]
export const PLACES={street:[13,'','The old street'],alley:[13,'alley','The alley'],market:[14,'','The lower market'],station:[15,'','Old Shinjuku station'],platform:[15,'platform','Platform 10'],
 train:[16,'','The night train'],lounge:[16,'lounge','The observation car'],roof:[17,'','The roof'],karasu:[17,'arena','Gunship'],gene:[18,'','The gene car'],
 spire:[19,'','The spire'],hearts:[19,'hearts','The door that grew shut'],grown:[20,'','The grown laboratories'],heart:[20,'heart','The heart'],nursery:[21,'','The nursery'],copies:[21,'room','The copies'],
 owner:[22,'','The top floor'],mikage:[22,'room','The owner']}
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
// Up through a hatch in the roof
function climb(st,e,x,z,wait=0){(st.did.rungs??=[]).push({e,x,z,t:-wait})}
function hatches(dt,p,st){for(const o of st.did.rungs||[]){if(o.done||(o.t+=dt)<0)continue;const k=Math.min(1,o.t/.7);o.e.g.visible=true;o.e.g.rotation.y=Math.atan2(p.x-o.x,p.z-o.z);o.e.p.set(o.x,-1.75*(1-k*(2-k)),o.z);if(k>=1){o.done=true;st.send(o.e,o.x,o.z,p)}}}
const alive=(st,...n)=>n.some(i=>st.foes[i]?.hp)
// Whoever wades leaves rings on the water
const waders=[]
function wade(p,ctx){waders.length=0;waders.push({x:p.x,z:p.z,k:ctx.moving?1:.15});for(const e of ctx.enemies)if(waders.length<6&&e.hp&&!e.held&&!e.drone&&!e.turret&&!e.dormant&&Math.hypot(e.p.x-p.x,e.p.z-p.z)<14)waders.push({x:e.p.x,z:e.p.z,k:e.travel>.004?.8:.12});return waders}
export function always(dt,p,st,ctx){
 speech(dt,st,ctx);ropes(dt,p,st,ctx);hatches(dt,p,st);torches(ctx.enemies,st.level);if(st.level.pool)st.level.pool.ripple(wade(p,ctx));st.level.folk?.tick(ctx.time,dt,p,!!st.did.fright)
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
 15:(p,st)=>{const {grid,train}=st.level;if(p.z>-27)return ['Platform 10',4,-31];if(grid.next)return ['Set the signal  '+(grid.on+1)+' / 2',grid.next.x,grid.next.z];return train.ready?['Board the train',-4,train.door]:['The night train',-3,train.door+8]},
 16:(p,st)=>{const {ladder}=st.level;for(const [at,label] of [[-21,'Barracks car'],[-45.6,'Observation car'],[-73.2,'Machine car']])if(p.z>at-1.3)return [label,0,p.z>at+1.8?at+.9:at-2.2];return ['The ladder',0,ladder+.6]},
 17:(p,st)=>p.z>-66?['Forward along the roof',0,Math.max(p.z-14,-67)]:st.level.won?['The hatch',0,st.level.down]:st.did.met?[st.did.met,...st.did.at]:['Forward along the roof',0,-72],
 18:(p,st)=>!st.did.gene?['Your gene',0,-13.2]:p.z>-25.3?['The engine',0,p.z>-22.2?-23.1:-26.2]:['The brake',0,-46.2],
 19:(p,st)=>{const g=st.level.grow;if(!g.dead(0)){const h=g.next(0,p),n=g.left(0);return p.z>-13?['The hall',0,-15]:p.z>-43?['The upper floors',0,-45]:['Shoot the hearts  //  '+n+' left',h.p.x*.6,Math.min(-49,h.p.z+6)]}return ['Up the stairs',0,p.z>-64?-64.4:-83.4]},
 20:(p,st)=>{const g=st.level.grow;if(p.z>-12)return ['Laboratory 9',0,p.z>-10.8?-11.6:-14.6];if(p.z>-41)return g.dead(0)?['Culture',0,p.z>-38.2?-38.8:-42.6]:['Shoot the hearts  //  '+g.left(0)+' left',g.next(0,p).p.x*.7,-35.8];if(p.z>-59)return ['The heart',0,-61];if(!g.dead(1)){const h=g.next(1,p);return ['Shoot what feeds it  //  '+g.left(1)+' left',h.p.x*.62,Math.max(-85,h.p.z+(h.p.x?0:5))]}return ['Up the stairs',0,p.z>-88.2?-88.6:-105.4]},
 21:(p,st)=>p.z>-11?['The nursery',0,p.z>-9.8?-10.6:-13.6]:p.z>-39?['The proving room',0,p.z>-36.2?-36.7:-40.6]:!st.level.won?st.did.met?[st.did.met,...st.did.at]:['The proving room',0,-46]:['His lift',0,p.z>-72.2?-72.7:-81.2],
 22:(p,st)=>st.did.took?p.z>-70.4?['His window',0,p.z>-68.4?-69:-72.6]:['The master switch',0,-81.2]:st.did.met?[st.did.knees?'What is yours':st.did.met,...st.did.at]:['The owner',0,p.z>-16.2?-16.9:-22]
}
// What the use key would do from here: the words on the button and a name for it.
export const offers={
 14:(p,st)=>st.did.boy&&!st.did.told&&near(p,0,-30.4,2.6)?['Talk to Hana','hana']:null,
 15:(p,st)=>{const {grid,train}=st.level;return grid.near(p)?['Pull the lever','signal']:train.ready&&near(p,-4,train.door,2.2)?['Board the train','board']:null},
 16:(p,st)=>near(p,0,st.level.ladder+.7,1.5)?['Climb to the roof','ladder']:null,
 17:(p,st)=>st.level.won&&near(p,0,st.level.down,1.7)?['Down into the gene car','hatch']:null,
 18:(p,st)=>!st.did.gene&&near(p,0,-13.4,1.9)?['Take back what is yours','gene']:st.did.gene&&!st.did.brake&&near(p,0,-46.2,1.7)?['Pull the brake','brake']:null,
 21:(p,st)=>st.level.won&&near(p,0,-81.4,1.8)?['Go up','lift']:null,
 22:(p,st)=>st.did.knees&&!st.did.took&&near(p,...st.did.at,2.6)?['Take it back','take']:st.level.won&&!st.did.dark&&near(p,0,-81.2,1.8)?['Turn it all off','dark']:null
}
export const deeds={
 hana(p,st,ctx){st.did.told=st.t;const f=st.level.folk;f.say('hana','talk');ctx.sound('liftButton',p,.4)
  talk(st,['HANA  //  My father kept your picture by the bowls. He said you would come back.',4.6],['HANA  //  He sold noodles on this street. I was seven, the night you went up that tower.',4.8],['HANA  //  The man who sent you there owns everything over our heads now. MIKAGE.',4.6],['HANA  //  He is a hundred and four and looks forty. That is your blood in him.',4.6],['HANA  //  Tonight a train takes him more of it. It goes through the old station and never stops.',4.8],['HANA  //  The signal levers down there still work. Make it stop.',3.8,()=>{st.did.raid=st.t}])},
 signal(p,st,ctx){const {grid}=st.level,r=grid.near(p);if(!r)return;grid.throw(r);ctx.sound('liftButton',new V(r.x,1.4,r.z),1);ctx.kick(.8);st.did['lever'+grid.on]=st.t;ctx.say(grid.on<2?'SIGNAL ONE AT DANGER':'BOTH SIGNALS AT DANGER  //  HERE IT COMES',3)},
 board(p,st,ctx){ctx.sound('serviceDoor',p,.9);if(ctx.next)ctx.leave(16,'BOARDING');else ctx.end('He is on the night train, and it is going to the tower of the man who sold him. That part of the story comes next.',true)},
 ladder(p,st,ctx){ctx.sound('serviceDoor',p,.8);ctx.leave(17,'CLIMBING')},
 hatch(p,st,ctx){ctx.sound('serviceDoor',p,.8);ctx.leave(18,'CLIMBING DOWN')},
 // Fifty years of his blood goes home
 gene(p,st,ctx){const {did,level}=st;did.gene=st.t;level.taken=true;ctx.fill();ctx.kick(1.6);ctx.sound('shock',p,1.1);ctx.sound('overdrive',p,.8);for(let i=0;i<14;i++)fork(new V(p.x+(Math.random()-.5)*1.6,.5+Math.random()*1.4,p.z-.6-Math.random()*1.2),1+Math.random(),0x59ffb0)
  talk(st,['Fifty years of my blood, in a jar. It knows me.',3.4],['RADIO  //  He has the gene! Engine crew, stop him!',3.2,()=>{level.pass.locked=false;level.pass.force=true;did.crew=st.t}])},
 brake(p,st,ctx){st.did.brake=st.t;st.did.lines=[];st.did.pause=0;ctx.sound('liftButton',p,1);ctx.sound('blastDoor',new V(0,0,-46),1);ctx.kick(2.4);ctx.say('EMERGENCY BRAKE',2.2)},
 lift(p,st,ctx){ctx.sound('liftButton',p,1);ctx.sound('serviceDoor',p,.9);if(ctx.next)ctx.leave(22,'THE TOP FLOOR');else ctx.end('He has been through everything the owner made out of him. One floor is left.',true)},
 // The last two things he does
 take(p,st,ctx){const {did,level}=st;did.took=true;did.lines=[];ctx.film(taking,()=>{level.won=true;level.grow.want.fill(0);level.mood(1.9);level.gates.out.locked=false;ctx.fill();ctx.sound('serviceDoor',new V(0,2,-70),1);talk(st,['',1.2],['The tower is still running on me. There will be a switch.',4])})},
 dark(p,st,ctx){const {did,level}=st;did.dark=true;did.lines=[];level.pull();ctx.sound('liftButton',p,1);ctx.film(morning,()=>{level.nowMood(3);ctx.credits(()=>ctx.end('The owner is dust, the tower is dark, and it is morning in Neo Tokyo. Hana has kept the bowl warm.',false,'The end'))})}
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
 },
 16(dt,p,st,ctx){
  const {did,foes,level}=st;ctx.shake(1)
  if(!did.hello){did.hello=true;if(p.z>-10)talk(st,['THE NIGHT TRAIN  //  00:07',3.4],['The gene is in the front car. Through them, or over them.',3.8]);else talk(st,['THE OBSERVATION CAR',2.6])}
  if(!did.city&&p.z<-49.5){did.city=true;st.keep('lounge');talk(st,['Neo Tokyo. Fifty years older. I never saw it from up here.',4])}
  if(!did.one&&p.z<-36&&p.z>-46){did.one=true;ctx.say('RADIO  //  He is on the train! Barracks car!',3);[0,1].forEach(i=>st.send(foes[i],i?.5:-.5,-47-i*.9,p))}
  if(!did.two&&p.z<-57){did.two=true;ctx.say('RADIO  //  Lounge! Do not mind the windows!',3);siren(level,20);[2,3].forEach((i,j)=>st.send(foes[i],j?.5:-.5,-74.4-j*.9,p))}
  if(!did.units&&p.z<-76.5){did.units=true;siren(level,26);ctx.say('RADIO  //  Wake the units. All of them.',3);const u=ctx.enemies.filter(e=>e.android);[0,1,2,3].forEach(i=>u[i]&&(did.wake??=[]).push([st.t+.4+i*2.6,u[i]]))}
  for(const w of did.wake||[])if(w[1]&&st.t>w[0]){release(w[1],{player:p});w[1]=null}
 },
 17(dt,p,st,ctx){
  const {did,foes,level}=st,boss=ctx.boss;ctx.shake(1.5);level.tickRoof(dt,ctx.time)
  if(!did.hello){did.hello=true;did.next=st.t+4.5;if(p.z>-20)talk(st,['THE ROOF  //  160 KM/H',2.8],['RADIO  //  He is on the roof. Shake him off.',3])}
  if(!did.one&&p.z<-22.6){did.one=true;[0,1].forEach(i=>climb(st,foes[i],0,-30.2,i*1.1))}
  if(!did.two&&p.z<-44.8){did.two=true;[2,3].forEach((i,j)=>climb(st,foes[i],0,-52.6,j*1.1))}
  bridges(dt,p,st,ctx)
  if(!did.boss&&p.z<-68.6){did.boss=st.t;st.keep('karasu');ctx.meet();talk(st,['RADIO  //  KARASU is with you. Clear the roof.',3])}
  if(did.boss){if(!level.won&&p.z>-66.9)ctx.move(p,0,Math.max(-.4,-66.9-p.z));did.met=boss.name;did.at=[boss.e.p.x,boss.e.p.z]}
  if(boss.down&&!level.won&&(did.won??=st.t)<st.t-1.6){level.won=true;ctx.sound('serviceDoor',new V(0,0,level.down),1);talk(st,['The hatch. My blood is under it.',3])}
 },
 18(dt,p,st,ctx){
  const {did,foes,level}=st,{city,folk}=level;level.tickCab(dt,ctx.time)
  if(!did.hello){did.hello=true;talk(st,['THE GENE CAR',2.4],['They have made something with it. It is alive.',3.6])}
  if(did.crew&&!did.sent){did.sent=true;siren(level,24);[0,1].forEach(i=>st.send(foes[i],i?.45:-.45,-25.7-i*.8,p))}
  if(did.sent&&level.pass.force&&st.t>did.crew+3)level.pass.force=false
  if(!did.driver&&p.z<-37.5){did.driver=true;folk.say('driver','idle');talk(st,['DRIVER  //  Do not shoot! I only drive it.',3],['DRIVER  //  It never stops at his tower. It goes under, and nobody comes back up.',3.8],['DRIVER  //  The red lever. Pull it and hold on.',3])}
  // It takes a kilometre to stop, screaming all the way
  const k=did.brake?Math.min(1,(st.t-did.brake)/6.4):0;level.brake=did.brake?Math.min(1,(st.t-did.brake)/.35):0;city.speed=46*(1-k)*(1-k*.3);level.near=k*(2-k);ctx.shake(did.brake?Math.max(0,1.6*(1-k)):1)
  if(did.brake&&k<1){ctx.kick(.5*(1-k));if((did.screech??=0)<st.t){did.screech=st.t+1.1;ctx.sound('walkerGroan',new V(0,0,-44),.8*(1-k*.6))}if(Math.random()<dt*60*(1-k))burst(new V((Math.random()<.5?-1:1)*3.6,-.6,-40-Math.random()*8),new V(0,.6,1),6,7,0xffb545)}
  if(k>=1&&!did.stop){did.stop=true;ctx.sound('walkerVent',new V(0,0,-46),1);talk(st,['THE SPIRE  //  00:19',2.8],['DRIVER  //  He is at the top. He is always at the top.',3.2,()=>{if(ctx.next)ctx.leave(19,'THE SPIRE');else ctx.end('The gene is his again, and the train has stopped at the foot of the owner’s tower. The climb comes next.',true)}])}
 },
 19(dt,p,st,ctx){
  const {did,level}=st,g=level.grow;g.tick(dt,p);waking(st,p);if(!did.armed){did.armed=true;g.arm(ctx.enemies);g.onBurst=e=>{ctx.sound('tankFlood',e.p,.9,1.3);ctx.sound('robotDie',e.p,.7,.5);ctx.kick(.8);if(g.left(0)===2&&!did.call){did.call=true;siren(level,30);ctx.say('RADIO  //  The lobby! He is cutting it back! All teams!',3.2);fall(st,[[12,-6,-54],[13,6,-54],[14,-3,-50],[15,3,-50]])}if(g.left(0)===1)wake(st,ctx,[0,1])}}
  if(!did.hello){did.hello=true;if(p.z>-20)talk(st,['THE SPIRE  //  00:24',2.8],['OWNER  //  Fifty years, and you came up my own private line. Welcome home.',4],['OWNER  //  Do you know what your blood is worth? This is what it is worth. Look up.',4.2])}
  if(!did.tree&&p.z<-27){did.tree=true;talk(st,['It is the thing from the vessel. It has grown through the whole tower.',3.8])}
  if(!did.door&&p.z<-46){did.door=true;st.keep('hearts');talk(st,['It has sealed the door. Those hearts are feeding it.',3.6])}
  if(wither(st,ctx,0,level.gates.up,level.skin,'THE DOOR LETS GO  //  STAIRS OPEN'))talk(st,['',3.4],['OWNER  //  It feels that, you know. So do I.',3.4])
 },
 20(dt,p,st,ctx){
  const {did,level}=st,g=level.grow;g.tick(dt,p);level.tickHeart(dt,ctx.time);waking(st,p);if(!did.armed){did.armed=true;g.arm(ctx.enemies);g.onBurst=e=>{ctx.sound('tankFlood',e.p,.9,1.3);ctx.sound('robotDie',e.p,.7,.5);ctx.kick(.8)
   if(e.part===0&&g.left(0)===1){siren(level,20);ctx.say('RADIO  //  Laboratory nine! Wake the units!',3);wake(st,ctx,[0,1])}
   if(e.part===1){const n=g.left(1);if(n===3){siren(level,40);wake(st,ctx,[2,3]);ctx.say('OWNER  //  Get him away from it!',2.8)}if(n===2){fall(st,[[11,-5,-65],[12,5,-67]]);ctx.say('RADIO  //  Down the ropes! Go, go!',2.8)}if(n===1){fall(st,[[13,-6,-80],[14,6,-82],[15,3.4,-85]]);wake(st,ctx,[4])}}}}
  if(!did.hello){did.hello=true;if(p.z>-20)talk(st,['THE GROWN LABORATORIES  //  31ST FLOOR',3],['OWNER  //  It fell out of the sky before you were born. It would grow in nothing we had.',4.4],['OWNER  //  Then we gave it you.',3])}
  if(!did.throat&&p.z<-43){did.throat=true;talk(st,['Nobody built this part.',2.8])}
  if(!did.heart&&p.z<-55){did.heart=true;st.keep('heart');talk(st,['The heart of it. Four smaller ones are keeping it alive.',3.8])}
  wither(st,ctx,0,level.gates.d0,level.skin0,'IT LETS GO  //  WAY OPEN')
  if(wither(st,ctx,1,level.gates.d1,level.skin1,'THE HEART HAS STOPPED  //  STAIRS OPEN'))talk(st,['',3.4],['OWNER  //  You have no idea what you have just cost me.',3.4])
 },
 21(dt,p,st,ctx){
  const {did,level}=st,g=level.grow,boss=ctx.boss;g.tick(dt,p)
  if(!did.hello){did.hello=true;if(p.z>-20)talk(st,['THE NURSERY  //  52ND FLOOR',2.8],['OWNER  //  A gene is only a recipe. I have had fifty years to practise.',4])}
  if(!did.rows&&p.z<-15){did.rows=true;talk(st,['They are me. All of them.',3.2],['OWNER  //  Most never wake up. The ones who did are waiting for you.',4])}
  if(!did.near&&p.z<-30){did.near=true;boss.ready()}
  if(!did.boss&&p.z<-43.4){did.boss=st.t;st.keep('copies');level.gates.into.locked=true;ctx.sound('blastDoor',new V(0,2,-38),.9);siren(level,8);ctx.meet();talk(st,['OWNER  //  Number forty. Say hello to your father.',3])}
  if(did.boss){did.met=boss.name;const e=boss.e;did.at=[e.p.x,e.p.z]}
  if(boss.down&&!level.won&&(did.won??=st.t)<st.t-1.2){level.won=true;g.want[0]=0;level.gates.out.locked=false;ctx.fill();ctx.sound('serviceDoor',new V(0,2,-74),1);talk(st,['There is nobody else like me. There never should have been.',4],['OWNER  //  Come up, then. We should do this face to face.',3.8])}
 },
 // The top of it. The three scenes that belong to the fight are asked for here; mikage.js says when.
 22(dt,p,st,ctx){
  const {did,level}=st,g=level.grow,boss=ctx.boss;level.tickRoom(dt,ctx.time);g.tick(dt,p)
  if(!did.armed){did.armed=true;boss.ready();g.arm(ctx.enemies);g.onBurst=e=>{ctx.sound('tankFlood',e.p,.9,1.3);ctx.sound('walkerGroan',e.p,.5,1.4);ctx.kick(.8);const n=g.left(e.part);if(n)ctx.say('ONE MORE',1.6)}}
  if(!did.hello){did.hello=true;if(p.z>-12)talk(st,['THE TOP FLOOR  //  99F',2.8])}
  if(!did.bowl&&p.z<-7.4){did.bowl=true;talk(st,['He kept everything. The chip, my gun, his swordsman’s blade.',4],['And a bowl from the stall. He never knew whose it was.',4])}
  if(!did.boss&&p.z<-20.4){
   did.boss=true;did.lines=[];st.keep('mikage');level.gates.into.locked=true;ctx.fill()
   const start=()=>{ctx.meet();if(level.reached)boss.rise();ctx.sound('blastDoor',new V(0,2,-18),.9);did.met=boss.name;did.at=[boss.e.p.x,boss.e.p.z]}
   if(level.seen)start();else ctx.film(meeting,()=>{level.seen=true;start()});return
  }
  if(did.met){const h=boss.act==='feed'&&g.list.map(o=>o.e).filter(e=>e.hp&&!e.asleep).sort((a,b)=>a.p.distanceTo(p)-b.p.distanceTo(p))[0],e=h||boss.e;did.met=h?'HEART':boss.name;did.at=[e.p.x-Math.sign(e.p.x)*(h?1.2:0),e.p.z]}
  if(boss.phase==='rise'&&!did.rise&&(did.fell??=st.t)<st.t-1.8){did.rise=true;ctx.fill();const go=()=>{level.reached=true;boss.rise();ctx.sound('walkerHorn',boss.e.p,.9)};ctx.film(rising,go);return}
  if(boss.down&&!did.knees&&(did.end??=st.t)<st.t-1.4){did.knees=true;talk(st,['OWNER  //  Wait. Wait. I can make you anything you like.',3.6])}
 }
}
// The hearts on one part of a floor: the light goes out of what they fed, and the way it held opens
function wither(st,ctx,part,gate,skin,words){
 const g=st.level.grow,key='wither'+part;if(st.did[key]||!g.dead(part))return false
 st.did[key]=st.t;g.want[part]=0;gate.locked=false;skin.go=true;ctx.sound('walkerGroan',new V(gate.x,2,gate.z),1,.7);ctx.sound('serviceDoor',new V(gate.x,2,gate.z),.8);ctx.kick(1.2);ctx.say(words,3.2);return true
}
const wake=(st,ctx,list,gap=2.2)=>{const u=ctx.enemies.filter(e=>e.android);list.forEach((i,j)=>u[i]&&(st.did.wake??=[]).push([st.t+.3+j*gap,u[i]]))}
const waking=(st,p)=>{for(const w of st.did.wake||[])if(w[1]&&st.t>w[0]){release(w[1],{player:p});w[1]=null}}
// Signal bridges, too low for a man on his feet. They come out of the dark with their red lamps on, and take off
// the roof whoever is still standing there, soldiers and drones too.
function bridges(dt,p,st,ctx){
 const {did,level}=st,free=!did.boss&&p.z<-3&&p.z>-62
 if(free&&st.t>did.next){const b=level.bars.find(q=>!q.on);if(b){b.on=true;b.done=false;b.z=p.z-46*3.1;b.g.visible=true;did.next=st.t+6.5+Math.random()*2.5;ctx.sound('walkerHorn',new V(0,2,p.z-20),.7,1.7);ctx.say('LOW BRIDGE  //  GET DOWN',2.6)}}
 for(const b of level.bars){
  if(!b.on)continue
  const was=b.z;b.z+=46*dt;b.g.position.z=b.z
  for(const e of ctx.enemies)if(e.hp&&!e.held&&!e.boss&&!e.turret&&e.g.visible&&was<e.p.z&&b.z>=e.p.z&&(e.drone?e.p.y>1.2&&e.p.y<3.4:!e.duck||e.duck<.5)){ctx.sound('wallSlam',e.p,.9);ctx.hurt(e,1e3,'cannon',new V(e.p.x,1.7,e.p.z),new V(0,.25,1))}
  if(!b.done&&b.z>=p.z){b.done=true;ctx.sound('dash',p,1);ctx.kick(.8);if(!ctx.low){ctx.wound(38,new V(p.x,1.8,p.z-1));ctx.kick(2.6);ctx.sound('wallSlam',p,1)}}
  if(b.z>40){b.on=false;b.g.visible=false}
 }
}
