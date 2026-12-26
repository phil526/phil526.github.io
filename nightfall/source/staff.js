import * as T from 'three'
import {actor} from './troops'
import {middle,GROW} from './labs'

// The people who work here. They are at their benches, comparing notes or on their way between the
// laboratories when the hunter arrives. They are not fighters: once they see him or hear shooting
// they run for the nearest corner and stay down, and when it has been quiet for a while they go back.
const CREW=['chemist','analyst','chemist','analyst','chemist','analyst'],pool=[]
// [side, bay, what they do]: 'bench' types, 'unit' reads off a tablet, 'pair' talks to the one before, 'round' walks.
const SHIFT={
 1:[[-1,1,'bench'],[1,2,'unit'],[1,2,'pair'],[-1,4,'round',5],[1,5,'bench']],
 2:[[1,0,'bench'],[-1,2,'unit'],[-1,3,'bench'],[1,4,'round',5],[-1,5,'unit']],
 3:[[-1,0,'unit'],[-1,0,'pair'],[1,3,'bench'],[-1,4,'round',5],[1,5,'unit']],
 4:[[1,1,'bench'],[-1,2,'round',3],[1,4,'unit'],[1,4,'pair'],[-1,5,'bench']]}
const turn=x=>Math.atan2(Math.sin(x),Math.cos(x)),eye=new T.Vector3()
const at=(s,i,what)=>{const z=middle(i);return what==='bench'?{x:s*15.1-.75,z:z+2.62,look:Math.PI}:what==='pair'?{x:s*16.4,z:z-.9,look:Math.PI}:{x:s*16.4,z:z-1.95,look:-s*Math.PI/2}}
let crew=[]
export function shift(level,n){
 for(const w of pool)w.g.visible=false
 if(level.crew){
  // The military laboratory says where its people stand and where they run to.
  crew=level.crew.map((post,k)=>{const w=pool[k]??(pool[k]=actor(CREW[k]));level.root.add(w.g);Object.assign(w,{s:1,bay:0,does:post.does,post,other:null,pair:false,leg:0,mood:'work',way:null,hide:null,wait:3+k*1.7,calm:0,told:false});w.p.set(post.x,0,post.z);w.g.rotation.y=post.look;return w});return
 }
 crew=(SHIFT[n]||[]).map(([s,i,does,to],k)=>{
  const w=pool[k]??(pool[k]=actor(CREW[k])),post=at(s,i,does);level.root.add(w.g)
  Object.assign(w,{s,bay:i,does,post,other:does==='round'?at(s,to,'unit'):null,leg:0,mood:'work',way:null,hide:null,wait:1+k*1.7,calm:0,told:false});w.p.set(post.x,0,post.z);w.g.rotation.y=post.look;return w
 })
 crew.forEach((w,k)=>{if(w.does==='pair'){const m=crew[k-1];w.post.look=Math.atan2(m.p.x-w.p.x,m.p.z-w.p.z);m.post.look=w.post.look+Math.PI;m.pair=true}else w.pair=false})
}
function walk(w,level,clip,v,dt){
 const q=w.way?.[0];if(!q){w.way=null;return true}
 const dx=q.x-w.p.x,dz=q.z-w.p.z,d=Math.hypot(dx,dz);if(d<.28){w.way.shift();return !w.way.length}
 const off=turn(Math.atan2(dx,dz)-w.g.rotation.y);w.g.rotation.y+=off*(1-Math.exp(-dt*7));const s=Math.min(d,v*dt*Math.max(.15,Math.cos(off)));w.p.x+=dx/d*s;w.p.z+=dz/d*s;w.travel(clip,v);return false
}
const face=(w,a,dt,k=6)=>{w.g.rotation.y+=turn(a-w.g.rotation.y)*(1-Math.exp(-dt*k))}
// Somewhere low and out of the way in their own laboratory, as far from him as it gets.
function refuge(w,level,p){
 const z=middle(w.bay);let best=null,far=-1
 if(level.refuges){
  // The nearest corner that is not past him
  let near=1e9;for(const [x,z] of level.refuges){const q={x,z};if(crew.some(o=>o!==w&&o.hide&&Math.hypot(o.hide.x-x,o.hide.z-z)<1.2))continue;const d=Math.hypot(x-w.p.x,z-w.p.z)-.5*Math.min(8,Math.hypot(x-p.x,z-p.z));if(d<near){near=d;best=q}}
  return w.hide=best||w.post
 }
 for(const [x,dz] of [[12.55,-.3],[12.6,3.2],[8,3.1],[12.5,-3.2],[7.6,.2]]){const q={x:w.s*x*GROW,z:z+dz};if(!level.free(q)||crew.some(o=>o!==w&&o.hide&&Math.hypot(o.hide.x-q.x,o.hide.z-q.z)<1))continue;const d=Math.hypot(q.x-p.x,q.z-p.z);if(d>far){far=d;best=q}}
 return w.hide=best||w.post
}
// ctx: level, player, hidden, clear(a,b), shout(at)
export function staff(dt,p,time,ctx){
 const {level}=ctx
 for(const w of crew){
  const d=Math.hypot(p.x-w.p.x,p.z-w.p.z);w.g.visible=d<34&&!level.split?.(w.p,p);if(!w.g.visible)continue
  const sees=!ctx.hidden&&d<9&&Math.abs(turn(Math.atan2(p.x-w.p.x,p.z-w.p.z)-w.g.rotation.y))<1.3&&ctx.clear(eye.set(w.p.x,1.5,w.p.z),p)
  const danger=level.alarmed()||sees;w.calm=danger?9+w.wait%2:w.calm-dt
  if(danger&&w.mood==='work'){w.g.rotation.x=0;w.mood='fright';w.left=.25+Math.random()*.4;w.way=null;if(sees&&!w.told){w.told=true;ctx.shout(w.p)}}
  if(w.mood==='fright'){w.play('look',{fade:.12,rate:1.6});if((w.left-=dt)<=0){w.mood='run';w.way=level.route(w.p,refuge(w,level,p))}}
  else if(w.mood==='run'){
   if(sees&&d<2.4){w.mood='yield'}
   else if(walk(w,level,'sprint',5.1,dt))w.mood='down'
  }
  else if(w.mood==='down'||w.mood==='yield'){
   // Hands up when he is standing over them; otherwise small, and facing away.
   const near=!ctx.hidden&&d<(w.mood==='yield'?4.2:3);if(near)w.mood='yield';else if(w.mood==='yield')w.mood='down'
   if(near){face(w,Math.atan2(p.x-w.p.x,p.z-w.p.z),dt);w.play('yield',{fade:.3})}else w.play('cower',{fade:.4})
   if(w.calm<0&&!near&&!level.lab){w.mood='back';w.way=level.route(w.p,w.post)}
  }
  else if(w.mood==='back'){if(walk(w,level,'patrol',1.35,dt)){w.mood='work';w.wait=3;w.hide=null}}
  else if(w.other){
   if(w.way){if(walk(w,level,'patrol',1.25,dt)){w.way=null;w.wait=5+Math.random()*4}}
   else{face(w,w.post.look,dt,4);w.play('tablet',{fade:.4});if((w.wait-=dt)<0){w.leg^=1;w.way=level.route(w.p,w.leg?w.other:w.post)}}
  }
  else{
   const post=w.post;face(w,post.look,dt,4);const off=Math.hypot(post.x-w.p.x,post.z-w.p.z);if(off>.05){w.p.x+=(post.x-w.p.x)*Math.min(1,dt*3);w.p.z+=(post.z-w.p.z)*Math.min(1,dt*3)}
   if(w.does==='pair'||w.pair){if((w.wait-=dt)<0){w.wait=3.5+Math.random()*3;w.turn=!w.turn}w.play((w.does==='pair')===!!w.turn?'talk':'idle',{fade:.5})}
   else{if((w.wait-=dt)<0){w.wait=w.pausing?7+Math.random()*6:3;w.pausing=!w.pausing}w.g.rotation.x=w.does==='lean'?.10:0;w.play(w.does==='lean'?w.pausing?'look':'tablet':w.pausing?w.does==='bench'?'look':'idle':w.does==='bench'?'type':'tablet',{fade:.45})}
  }
  w.tick(dt)
 }
}
export const people=()=>crew
