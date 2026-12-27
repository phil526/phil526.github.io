import * as T from 'three'
import {V} from './city'
import {actor} from './troops'
import {tickSparks} from './sparks'

// Two scenes on the top floor, played with the game's own picture: the blast door opens on
// Kurogane, and, once the EMP has put the hunter on his knees, the owner of Sanei walks out.
const {lerp,clamp,smoothstep}=T.MathUtils,HUNTER='The Hunter',BOSS='The Benefactor',SWORD='Kurogane'
const ease=(t,a,b)=>smoothstep(t,a,b),at=new V(),look=new V(),turn=new T.Matrix4()
const eye=new T.PerspectiveCamera(60,1,.03,180)
const lamp=(ctx,x,y,z)=>ctx.cam.position.set(x+.55,y-.95,z-.25)
export function lens(from,to,fov,roll=0){eye.position.copy(from);eye.fov=fov;eye.aspect=innerWidth/innerHeight;eye.updateProjectionMatrix();eye.up.set(0,1,0);eye.quaternion.setFromRotationMatrix(turn.lookAt(from,to,eye.up));if(roll)eye.rotateZ(roll)}
export const steam=(level,z,k)=>{for(const s of [-1,1])if(Math.random()<k)level.fog.puff(s*(1.2+Math.random()*1.5),.2+Math.random()*4.6,z+.4,{vx:s*.5,vy:.2,vz:1.7,life:2.4,size:2.1,color:0xc49a92,wide:.3})}

// ctx: show(world,eye,opts), hands(on), sound(key,at,gain), cam, clock()
export function entrance(level,duel,ctx){
 const k=duel.k,z0=level.far-4.3,z1=level.far+4.4,p=ctx.cam.position.clone(),done={};let clock=ctx.clock()
 const once=(n,f)=>{if(!done[n]){done[n]=1;f()}}
 level.root.add(eye)
 return {length:12.4,subs:[
  [.5,2.9,'SANEI SECURITY','Vault sealed. Target contained.'],
  [3.3,5.6,HUNTER,'No guards. No alarms. I should have known.'],
  [6.1,8.7,SWORD,'They sent for me to find out what you can do.'],
  [9.3,11.6,SWORD,'So show me. All of it.']],
 tick(t,dt){
  clock+=dt;level.update(clock,dt,p)
  if(t>.35)level.release(1);if(t>.4)once('door',()=>ctx.sound('blastDoor',{x:0,z:level.far},1.4))
  if(t>.4&&t<4.5)steam(level,level.far,dt*26)
  k.g.visible=true;k.p.set(0,0,lerp(z0,z1,clamp((t-1.6)/7.6,0,1)));k.g.rotation.y=0
  if(t<9)k.travel('patrol',(z1-z0)/7.6);else if(t<9.4)k.play('ready',{fade:.35});else once('bow',()=>k.play('salute',{fade:.3,once:true,again:true,rate:.9}))
  if(t>11.4)once('up',()=>k.play('ready',{fade:.5}))
  duel.tick(dt,p,clock)
  tickSparks(dt)
  if(t<2.7){
   // His own eyes: red light, and the far door grinding open.
   ctx.hands(true);ctx.aim(at.set(0,2.3,level.far),dt,t<.1);ctx.film(clock,{black:1-ease(t,.05,.7)+ease(t,2.55,2.7)*.6});return
  }
  ctx.hands(false);ctx.cam.rotation.set(0,0,0);lamp(ctx,1.2,2.95,k.p.z+1.7)
  if(t<4.5){
   // Low on the floor beside the blade as it drags.
   lens(at.set(-1.15,.16,k.p.z+1.9),look.set(.2,.75,k.p.z-.3),46,.05)
  }else if(t<6){
   // Out through the steam, the whole of him.
   lens(at.set(.9,.75,k.p.z+4.3-(t-4.5)*.5),look.set(0,1.22,k.p.z),43)
  }else if(t<8.9){
   const s=(t-6)/2.9;lens(at.set(.46-.34*s,1.78,k.p.z+1.55-.26*s),look.set(0,1.95,k.p.z),36,-.02)
  }else{
   const s=ease(t,8.9,11);lens(at.set(-2.5+.9*s,.85,k.p.z+4.2-.5*s),look.set(0,1.28,k.p.z),44)
  }
  ctx.film(clock,{black:ease(t,12.1,12.4)*.9})
 },
 // The hunter has not moved.
 end(){ctx.cam.position.copy(p)}}
}

const MARK=[0,-8.6]
export function verdict(level,duel,ctx){
 const boss=actor('owner'),k=duel.k,men=duel.men(),done={};let clock=ctx.clock()
 const once=(n,f)=>{if(!done[n]){done[n]=1;f()}},me=new V(MARK[0],.92,MARK[1])
 boss.g.visible=false;level.root.add(boss.g);boss.p.set(0,0,level.far-4)
 // Everyone on their marks behind the black.
 k.p.set(-2.35,0,-12.7);k.g.rotation.y=.75;k.play('kneel',{fade:0})
 const row=[[-3.6,-10.4],[3.6,-10.6],[-4.6,-8.4],[4.6,-8.2],[-4.7,-13.4],[2.7,-14.2],[-3.4,-6],[3.4,-6]]
 men.forEach((m,i)=>{m.hp=3;m.down=0;m.way=[];m.wait=0;m.p.set(row[i][0],0,row[i][1]);m.g.rotation.y=Math.atan2(me.x-m.p.x,me.z-m.p.z);m.duck=0})
 level.release(0);level.storm(1)
 const HALT=-11.05
 level.root.add(eye)
 return {length:33.6,boss,subs:[
  [2,4.8,'SANEI SECURITY','Hunter is down. His arm is dead.'],
  [6,8.4,BOSS,'That will do. Hold your fire.'],
  [10.2,13,BOSS,'Nobody has ever put Kurogane on his knees.'],
  [13.5,16.3,HUNTER,'So you are the one who does not give names.'],
  [16.7,20,BOSS,'My people only make the calls. I own Sanei. All of it.'],
  [20.5,23.6,BOSS,'The chip was bait, hunter. The tower was the test.'],
  [24.1,27.2,BOSS,'What I came for is in your blood.'],
  [30.2,32.4,BOSS,'Goodnight.']],
 tick(t,dt){
  clock+=dt;level.update(clock,dt,me);duel.tick(dt,me,clock);tickSparks(dt)
  if(t>4.4)once('door',()=>{level.release(1);ctx.sound('blastDoor',{x:0,z:level.far},1.2)});if(t>4.6&&t<8)steam(level,level.far,dt*18)
  const go=clamp((t-5.4)/7,0,1);boss.g.visible=t>4.6;boss.p.set(.35*ease(t,8,12),0,lerp(level.far-.8,HALT,go));boss.g.rotation.y=Math.atan2(me.x-boss.p.x,me.z-boss.p.z)*ease(t,9,12.4)
  if(t<12.3)boss.travel('patrol',(HALT-level.far+.8)/7);else if(t<28)boss.play('talk',{fade:.5});else once('gun',()=>{boss.play('level',{fade:.35});ctx.sound('serviceDoor',boss.p,.25)})
  boss.tick(dt)
  // His eyes keep failing: static, then the picture steadies.
  let glitch=.9*(1-ease(t,.4,3.4))+.05+.3*Math.max(0,Math.sin(t*1.9)-.93)*14*(t<24?1:0)
  const blink=Math.max(1-ease(t,.15,1),Math.exp(-((t-1.7)**2)*26),Math.exp(-((t-3.1)**2)*40)*.9)
  const sway=.012*Math.sin(t*1.1),face=1.71
  let own=true
  if(t<8.6)lens(me,look.set(.1+sway*8,lerp(.55,1.45,ease(t,1.4,4.6)),-16),64,.12*(1-ease(t,.8,4))+sway)
  else if(t<10.2){own=false;lens(at.set(1.5,.22,boss.p.z+2.6),look.set(boss.p.x,.7,boss.p.z),44)}
  else if(t<13.4)lens(me,look.set(lerp(-1.4,boss.p.x*.6,ease(t,11.4,12.8)),lerp(1.05,1.4,ease(t,11.2,12.8)),-12.4),52,sway)
  else if(t<16.6)lens(me,look.set(boss.p.x,1.42,boss.p.z),46,sway)
  else if(t<20.3){own=false;const s=(t-16.6)/3.7;lens(at.set(-.62+.25*s,1.5,boss.p.z+1.5-.12*s),look.set(boss.p.x-.02,face-.05,boss.p.z),34)}
  else if(t<23.9)lens(me,look.set(boss.p.x-.15,1.36,boss.p.z),lerp(50,42,(t-20.3)/3.6),sway)
  else if(t<27.6){own=false;const s=(t-23.9)/3.7;lens(at.set(.95-.14*s,1.52,boss.p.z+1.02),look.set(boss.p.x,face-.03,boss.p.z),32,.02)}
  else lens(me,look.set(boss.p.x+.03,1.38,boss.p.z),lerp(48,34,ease(t,28,32.6)),sway)
  if(!own)glitch=0
  ctx.hands(false);ctx.cam.rotation.set(0,0,0);lamp(ctx,boss.p.x-1.1,2.05,boss.p.z+1.7);ctx.film(clock,{black:blink,glitch,damage:own?.12:0})
 },
 end(){boss.g.removeFromParent()}}
}
export const lensEye=eye
