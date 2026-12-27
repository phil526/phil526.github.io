import * as T from 'three'
import {V} from './city'
import {lens,lensEye as eye} from './finale'
import {tickSparks,fork,puff,burst} from './sparks'

// The four scenes at the top of the spire, played with the game's own picture: the owner receives him, the
// growth takes the owner, the hunter takes back what is his (the shots of the betrayal, the other way round:
// this time it is the owner on his knees), and the morning after.
const {lerp,clamp,smoothstep}=T.MathUtils,ease=(t,a,b)=>smoothstep(t,a,b),at=new V(),look=new V(),up=new V(0,1,0)
const HUNTER='The Hunter',OWNER='Mikage',HANA='Hana',rand=k=>(Math.random()-.5)*k
const lamp=(ctx,x,y,z)=>ctx.cam.position.set(x+.55,y-.95,z-.25)
const once=()=>{const done={};return (n,f)=>{if(!done[n]){done[n]=1;f()}}}

// He has been waiting. ctx: see finale.js
export function meeting(level,boss,ctx){
 const {k}=boss,[px,pz]=level.plinth,p=ctx.cam.position.clone(),say=once(),me=new V(clamp(p.x,-1.6,1.6),1.62,-24.5),from=new V(1.6,0,pz-3.4),to=new V(.2,0,pz+4.6);let clock=ctx.clock()
 level.root.add(eye);boss.ready();k.p.copy(from);k.g.rotation.y=Math.PI
 return {length:29,subs:[
  [1.2,4.6,HUNTER,'I know this room.'],
  [5.2,8.6,OWNER,'I had it built again, stone for stone. It is the best night I ever had.'],
  [9,11.6,OWNER,'Look at you. Not a day.'],
  [12,14.6,HUNTER,'You were older, last time.'],
  [15,18.6,OWNER,'Fifty years. Every morning, a little of you, and I am forty again.'],
  [19,22.4,OWNER,'Sit down. The world is ours. Your blood and my name.'],
  [22.9,25.2,HUNTER,'I only came for the blood.'],
  [25.6,28.4,OWNER,'Then come and take it. I have had fifty years to learn your tricks.']],
 tick(t,dt){
  clock+=dt;level.update(clock,dt,me);level.tickRoom(dt,clock);level.grow.tick(dt,me);tickSparks(dt)
  // He stands at the glass with his back to the door, turns, and comes round the vault
  const go=clamp((t-9.6)/8.2,0,1),x=lerp(from.x,to.x,ease(go,.5,1))+1.5*Math.sin(Math.PI*go),z=lerp(from.z,to.z,go);k.g.visible=true
  if(t<8.4)k.play('idle',{fade:.3});else if(t<9.6)k.g.rotation.y=lerp(Math.PI,.15,ease(t,8.4,9.6));if(go>0&&go<1){k.g.rotation.y=Math.atan2(x-k.p.x,z-k.p.z)||0;k.p.set(x,0,z);k.travel('patrol',8.4/8.2)}else if(go>=1){k.g.rotation.y+=(Math.atan2(me.x-k.p.x,me.z-k.p.z)-k.g.rotation.y)*(1-Math.exp(-dt*5));if(t<25.4)k.play('talk',{fade:.5});else say('up',()=>{k.play('ready',{fade:.5});ctx.sound('slash',k.p,.7)})}
  k.tick(dt);let own=false
  if(t<5)lens(at.set(me.x,1.62,me.z+1.2-t*.24),look.set(lerp(-2,.4,ease(t,.3,4)),lerp(5.4,2.0,ease(t,.3,4)),pz),62),own=true
  else if(t<9)lens(at.set(from.x-1.1,1.5,from.z+2.5-(t-5)*.12),look.set(from.x+.1,1.5,from.z),40)
  else if(t<12)lens(at.set(k.p.x+.9,1.62,k.p.z+2.1),look.set(k.p.x-.1,1.52,k.p.z),38)
  else if(t<14.8)lens(at.set(-4.4,.5,pz+8.2),look.set(k.p.x,1.5,k.p.z),46)
  else if(t<18.8)lens(at.set(k.p.x-.8,1.58,k.p.z+1.75),look.set(k.p.x+.04,1.6,k.p.z),36)
  else if(t<22.7)lens(at.set(3.6-(t-18.8)*.25,1.0,k.p.z+3.4),look.set(k.p.x-.2,1.75,k.p.z-1),50)
  else if(t<25.4)lens(at.set(me.x,1.6,me.z),look.set(k.p.x,1.35,k.p.z),lerp(44,30,ease(t,22.7,25.4))),own=true
  else lens(at.set(k.p.x+.5,1.05,k.p.z+2.3-(t-25.4)*.15),look.set(k.p.x,1.5,k.p.z),42)
  ctx.hands(false);ctx.cam.rotation.set(0,0,0);lamp(ctx,k.p.x-.9,2.0,k.p.z+1.5);ctx.film(clock,{black:1-ease(t,.05,.9)+ease(t,28.6,29)*.9,glitch:own?.02:0})
 },
 end(){ctx.cam.position.copy(me);if(k.coat)k.coat.own.grown.value=0}}
}

// On his knees by the vault, and it reaches for him
export function rising(level,boss,ctx){
 const {k}=boss,[px,pz]=level.plinth,p=ctx.cam.position.clone(),say=once(),me=new V(clamp(p.x,-7,7),1.62,clamp(p.z,pz+7,-22));let clock=ctx.clock();if(Math.hypot(me.x,me.z-pz)<7)me.z=pz+8.5
 level.root.add(eye);k.play('kneel',{fade:0});k.g.rotation.y=0
 return {length:12.6,subs:[
  [.6,3.2,OWNER,'Not again. Not in this room.'],
  [3.8,6.6,OWNER,'It always wanted one of us. It can have me.'],
  [9,11.8,OWNER,'Do you see? This is what you were for.']],
 tick(t,dt){
  clock+=dt;level.update(clock,dt,me);level.tickRoom(dt,clock);level.grow.tick(dt,me);tickSparks(dt)
  const u=clamp((t-3.4)/5.4,0,1);boss.lift(u,dt,clock);if(t>4)say('up',()=>k.play('stunned',{fade:.5,rate:.6}));if(t>9)say('talk',()=>k.play('talk',{fade:.6}))
  if(t>3.4)say('groan',()=>ctx.sound('walkerGroan',{x:px,y:1,z:pz},1.2));if(t>6)say('two',()=>ctx.sound('walkerHorn',{x:px,y:3,z:pz},.8));if(t>3.4&&t<9&&Math.random()<dt*14)fork(at.set(px+rand(3),.3+Math.random()*3*u,pz+rand(3)),1.1,0x59ffb0)
  k.tick(dt)
  if(t<3.6)lens(at.set(1.3,.75,pz+3-(t*.12)),look.set(px,.95,pz),44)
  else if(t<6.4)lens(at.set(-3.8,.45,pz+4.4),look.set(px,lerp(.8,1.9,u),pz),50,.04)
  else if(t<9)lens(at.set(3.4-(t-6.4)*.8,.6,pz+6.4),look.set(px,2.0,pz),52,-.03)
  else lens(at.set(px+.5,k.p.y+1.35,pz+2.5-(t-9)*.12),look.set(px,k.p.y+1.45,pz),42)
  ctx.hands(false);ctx.cam.rotation.set(0,0,0);lamp(ctx,k.p.x-.9,k.p.y+2.0,k.p.z+1.5);ctx.film(clock,{black:1-ease(t,.03,.4)+ease(t,12.2,12.6)*.9})
 },
 end(){ctx.cam.position.copy(me)}}
}

// What is his. The same places as fifty years ago, with the two of them changed over.
export function taking(level,boss,ctx){
 const {k}=boss,[px,pz]=level.plinth,say=once(),me=new V(px+.2,1.66,pz+6.2),him=new V(px,0,pz+3.6),coat=k.coat?.own;let clock=ctx.clock()
 level.root.add(eye);k.g.visible=true;k.p.copy(him);k.g.rotation.y=0;k.play('kneel',{fade:0});level.nowMood(2)
 return {length:33.4,subs:[
  [1.4,4,OWNER,'Hold your fire.'],
  [4.6,7.4,HUNTER,'There is nobody left to hold it, Mikage.'],
  [8.2,11.2,OWNER,'I am a hundred and four. I only ever wanted one more day.'],
  [11.8,14.6,HUNTER,'You had fifty years of them. They were mine.'],
  [15.4,18.4,HUNTER,'You told me what you came for was in my blood.'],
  [18.8,21,HUNTER,'So did I.'],
  [27.4,29.8,HUNTER,'Goodnight.']],
 tick(t,dt){
  clock+=dt;level.update(clock,dt,me);level.tickRoom(dt,clock);level.grow.tick(dt,me);tickSparks(dt)
  const age=ease(t,21.2,26.2),dust=clamp((t-29.6)/2.6,0,1);if(coat){coat.age.value=age;coat.grown.value=.45*(1-ease(t,21,24.5));coat.melt.value=dust;coat.t.value=clock;coat.burn.value=1;coat.ghost.value=0}
  k.shade.visible=dust<.4;k.tick(dt)
  // It goes home along the light, into his arm
  if(t>21&&t<26.4){say('pull',()=>{ctx.sound('shock',k.p,1.1);ctx.sound('overdrive',k.p,.7)});if(Math.random()<dt*46){const u=Math.random();fork(at.set(lerp(k.p.x,me.x+.34,u)+rand(.25),lerp(1.05,1.28,u)+rand(.2),lerp(k.p.z,me.z-.5,u)),.5,0x59ffb0)}}
  if(t>29.6){say('dust',()=>ctx.sound('walkerVent',k.p,.5));if(dust<1&&Math.random()<dt*40)puff(at.set(k.p.x+rand(.7),.2+Math.random()*1.1,k.p.z+rand(.6)),.35,1.3,0x4a4640)}
  if(t<4.4)lens(at.set(1.9,.42,k.p.z+2.2),look.set(k.p.x,.95,k.p.z),44)
  else if(t<8)lens(at.set(me.x-.1,1.6,me.z-.3*ease(t,4.4,8)),look.set(k.p.x,.98,k.p.z),46)
  else if(t<11.6)lens(at.set(k.p.x+.46-.1*(t-8)/3,1.22,k.p.z+1.35),look.set(k.p.x,1.16,k.p.z),36)
  else if(t<15)lens(at.set(-2.6,.5,k.p.z+3.4),look.set(k.p.x+.2,.95,k.p.z+.3),46,.03)
  else if(t<21)lens(at.set(me.x-.1,1.6,me.z-.3-.6*ease(t,15,21)),look.set(k.p.x,1.02,k.p.z),lerp(46,34,ease(t,15,21)))
  else if(t<24.2)lens(at.set(1.5,1.2,k.p.z+2.0),look.set(k.p.x+.1,1.05,k.p.z+.35),44)
  else if(t<27.2)lens(at.set(k.p.x-.34,1.18,k.p.z+1.18),look.set(k.p.x,1.14,k.p.z),34)
  else lens(at.set(me.x-.1,1.58,me.z-.9+.7*ease(t,28,33)),look.set(k.p.x,.95,k.p.z),lerp(36,48,ease(t,28,33)))
  ctx.hands(false);ctx.cam.rotation.set(0,0,0);lamp(ctx,k.p.x-1,1.7,k.p.z+1.7);ctx.film(clock,{black:1-ease(t,.03,.7)+ease(t,32.7,33.4)})
 },
 end(){boss.over();ctx.cam.position.set(me.x,1.57,me.z)}}
}

// The switch goes over. Every light in the tower that was green goes out, and it gets light outside.
export function morning(level,boss,ctx){
 const say=once(),p=new V(0,1.62,-79);let clock=ctx.clock();level.root.add(eye);level.grow.want.fill(0)
 return {length:31,subs:[
  [3.4,6.4,'Radio','All units. All units. Who is giving the orders?'],
  [6.8,8.8,'Radio','Nobody is.'],
  [11.4,15,HANA,'The lights on the tower went out. All the way up. Was that you?'],
  [15.6,17.4,HUNTER,'That was me.'],
  [18,20.8,HANA,'There is a bowl getting cold down here.'],
  [21.2,23.4,HUNTER,'It has been fifty years.'],
  [23.8,26.2,HANA,'So we kept it warm. Come home.'],
  [26.8,29,HUNTER,'On my way down.']],
 tick(t,dt){
  clock+=dt;level.update(clock,dt,p);level.tickRoom(dt,clock);level.grow.tick(dt,p);tickSparks(dt)
  if(t<8.6){level.mood(2)}else level.mood(3)
  if(t>.4)say('off',()=>{ctx.sound('blastDoor',{x:0,z:-82},1);ctx.sound('walkerGroan',{x:0,z:-60},.9)})
  if(t<3.2)lens(at.set(1.5,1.35,-80.3),look.set(0,1.25,-82.4),42)
  else if(t<9){const u=ease(t,3.2,9);lens(at.set(-6+2*u,2.4,-26-6*u),look.set(0,4.6,-47),58)}
  else if(t<17.6){const u=ease(t,9,17.6);lens(at.set(-2.6+1.4*u,1.62,-74.4-2.4*u),look.set(.6,2.3,-85),54)}
  else{const u=ease(t,17.6,30);lens(at.set(.6*(1-u),1.62,-78.4-3.2*u-(u>.6?0:0)),look.set(.2,2.0+.5*u,-85),lerp(48,60,u))}
  ctx.hands(false);ctx.cam.rotation.set(0,0,0);lamp(ctx,0,2,-78);ctx.film(clock,{black:1-ease(t,.03,.5)+Math.max(0,1-Math.abs(t-9)/.3)+ease(t,29.4,31)})
 },end(){}}
}
