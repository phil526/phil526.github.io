import * as T from 'three'
import {actor} from './troops'
import {middle,GROW} from './labs'
import {fetchLines,speak} from './voices'

// The people who work here. They are at their benches, comparing notes or on their way between the
// laboratories when the hunter arrives. They are not fighters: once they see him or hear shooting
// they run for the nearest corner and stay down, and when it has been quiet for a while they go back.
const pool={},used={}
// Someone with this face who is not already somewhere else on this floor
function hire(name){const list=pool[name]??=[],i=used[name]=(used[name]??-1)+1;return list[i]??(list[i]=actor(name))}
const NIGHT=['tanaka','voss','okoro','ishii','voss']
// [side, bay, what they do]: 'bench' types, 'unit' reads off a tablet, 'pair' talks to the one before, 'round' walks.
const SHIFT={
 1:[[-1,1,'bench'],[1,2,'unit'],[1,2,'pair'],[-1,4,'round',5],[1,5,'bench']],
 2:[[1,0,'bench'],[-1,2,'unit'],[-1,3,'bench'],[1,4,'round',5],[-1,5,'unit']],
 3:[[-1,0,'unit'],[-1,0,'pair'],[1,3,'bench'],[-1,4,'round',5],[1,5,'unit']],
 4:[[1,1,'bench'],[-1,2,'round',3],[1,4,'unit'],[1,4,'pair'],[-1,5,'bench']]}
const turn=x=>Math.atan2(Math.sin(x),Math.cos(x)),eye=new T.Vector3()
const at=(s,i,what)=>{const z=middle(i);return what==='bench'?{x:s*15.1-.75,z:z+2.62,look:Math.PI}:what==='pair'?{x:s*16.4,z:z-.9,look:Math.PI}:{x:s*16.4,z:z-1.95,look:-s*Math.PI/2}}
let crew=[],chats=[],talking=null
const settle=(w,post)=>{Object.assign(w,{post,mood:'work',way:null,hide:null,told:false,begged:false,calm:0,out:null,holds:null,gaze:null,back:false,cue:{sight:post.sight,near:post.near}});w.p.set(post.x,0,post.z);w.g.rotation.y=post.look}
export function shift(level,n){
 for(const list of Object.values(pool))for(const w of list){w.g.visible=false;w.saying=null}
 for(const k in used)delete used[k]
 talking=null;chats=(level.chats||[]).map(c=>({...c,next:0,wait:0}))
 if(level.crew){
  // The military laboratory says who works where, where they turn up later and where they run to.
  fetchLines()
  crew=level.crew.map((post,k)=>{const w=hire(post.who);level.root.add(w.g);Object.assign(w,{s:1,bay:0,does:post.does,other:null,pair:false,leg:0,wait:3+k*1.7,moved:0});settle(w,post);return w});return
 }
 crew=(SHIFT[n]||[]).map(([s,i,does,to],k)=>{
  const w=hire(NIGHT[(k+n)%5]),post=at(s,i,does);level.root.add(w.g)
  Object.assign(w,{s,bay:i,does,other:does==='round'?at(s,to,'unit'):null,leg:0,wait:1+k*1.7});settle(w,post);return w
 })
 crew.forEach((w,k)=>{if(w.does==='pair'){const m=crew[k-1];w.post.look=Math.atan2(m.p.x-w.p.x,m.p.z-w.p.z);m.post.look=w.post.look+Math.PI;m.pair=true}else w.pair=false})
}
function walk(w,level,clip,v,dt){
 const q=w.way?.[0];if(!q){w.way=null;return true}
 const dx=q.x-w.p.x,dz=q.z-w.p.z,d=Math.hypot(dx,dz);if(d<(w.back?.06:.28)){w.way.shift();return !w.way.length}
 // Backing away from something: he keeps facing it
 if(w.back){face(w,w.post.look,dt);const s=Math.min(d,v*dt);w.p.x+=dx/d*s;w.p.z+=dz/d*s;w.travel(clip,-v);return false}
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
// One of them says a line. Whoever is speaking uses his hands, unless he was told to do something else.
export function utter(key,ctx,o){
 const w=crew.find(w=>w.name===key.replace(/\d+/,''));if(!w)return 0
 const s=speak(key,w,{...ctx,...o});w.busy=s;w.as=o?.clip||'talk';talking={w,left:s+.25};return s
}
// Stage directions, for as long as they are at work: where to walk (way), at what pace, backwards or not, which way to
// look at the end of it, which clip to hold and what to keep their eyes on. at: be there already.
export function direct(name,{way,v=1.25,back=false,look,clip,gaze,does,at=false}){
 const w=crew.find(w=>w.name===name);if(!w||w.mood!=='work')return
 if(way){const [x,z]=way.at(-1);w.post={...w.post,x,z};w.back=back;w.pace=v;if(at){w.way=null;w.p.set(x,0,z)}else w.way=way.map(([x,z])=>({x,z}))}
 if(look!==undefined){w.post={...w.post,look};if(at)w.g.rotation.y=look}
 if(clip!==undefined)w.holds=clip
 if(gaze!==undefined)w.gaze=gaze
 if(does)w.does=does
}
// Pairs who talk to each other until something interrupts them
function gossip(dt,p,ctx){
 if(talking&&(talking.left-=dt)<=0)talking=null
 for(const c of chats){
  if(c.next>=c.lines.length||talking||!c.when(p)||(c.wait-=dt)>0)continue
  const key=c.lines[c.next],w=crew.find(w=>w.name===key.replace(/\d+/,''));if(!w||!w.g.visible&&!c.tone||w.mood!=='work'&&!c.hushed)  {c.next=99;continue}
  c.next++;c.wait=.3;utter(key,ctx,{tone:c.tone})
 }
}
// ctx: level, player, hidden, clear(a,b), shout(at), and yaw, p and say for speaking
export function staff(dt,p,time,ctx){
 const {level}=ctx;ctx.p=p;gossip(dt,p,ctx)
 for(const w of crew){
  const next=w.post.later,f=w.post.flee;if(next&&w.mood==='work'&&next.when(p)){settle(w,next);w.does=next.does}
  // He carries on from past the door they ran through: they are already where they were going
  if(f&&w.mood==='work'&&f[3](p)){settle(w,f[4]);w.does=f[4].does;w.mood=f[4].mood}
  const d=Math.hypot(p.x-w.p.x,p.z-w.p.z);w.busy=Math.max(0,(w.busy||0)-dt);w.g.visible=d<34&&!level.split?.(w.p,p)&&(!w.post.seen||w.post.seen(p));if(!w.g.visible)continue
  const sees=!ctx.hidden&&d<9&&Math.abs(turn(Math.atan2(p.x-w.p.x,p.z-w.p.z)-w.g.rotation.y))<1.3&&ctx.clear(eye.set(w.p.x,1.5,w.p.z),p)
  const danger=level.alarmed()&&!(typeof w.post.deaf==='function'?w.post.deaf(p):w.post.deaf)||sees;w.calm=danger?9+w.wait%2:w.calm-dt
  if(danger&&w.mood==='work'){w.g.rotation.x=0;w.mood='fright';w.left=.25+Math.random()*.4;w.way=null;if(w.cue.sight&&!talking){utter(w.cue.sight,ctx);w.cue.sight=null}if(sees&&!w.told){w.told=true;ctx.shout(w.p)}}
  if(w.mood==='fright'){w.play('look',{fade:.12,rate:1.6});if((w.left-=dt)<=0){w.mood='run';w.way=w.post.flee?level.route(w.p,w.post.flee[0]):level.route(w.p,refuge(w,level,p))}}
  else if(w.mood==='run'){
   if(sees&&d<2.4){w.mood='yield'}
   else if(walk(w,level,'sprint',5.1,dt)){
    // Out through a door, if they have one to make for, and gone before he gets there
    const f=w.post.flee;if(f&&!w.out){w.out=true;f[1].force=true;w.way=[f[2]]}
    else if(f){f[1].force=false;if(f[3](p))w.mood='down';else{settle(w,f[4]);w.does=f[4].does;w.mood=f[4].mood||'work'}}
    else w.mood='down'}
  }
  else if(w.mood==='down'||w.mood==='yield'){
   // Hands up when he is standing over them; otherwise small, and facing away.
   const near=!ctx.hidden&&d<(w.mood==='yield'?4.2:3);if(near)w.mood='yield';else if(w.mood==='yield')w.mood='down'
   if(near&&w.cue.near&&!talking){utter(w.cue.near,ctx,{clip:'yield'});w.cue.near=null}
   if(near){face(w,Math.atan2(p.x-w.p.x,p.z-w.p.z),dt);w.play('yield',{fade:.3})}else w.play('cower',{fade:.4})
   if(w.calm<0&&!near&&!level.lab){w.mood='back';w.way=level.route(w.p,w.post)}
  }
  else if(w.mood==='back'){if(walk(w,level,'patrol',1.35,dt)){w.mood='work';w.wait=3;w.hide=null}}
  else if(w.other){
   if(w.way){if(walk(w,level,'patrol',1.25,dt)){w.way=null;w.wait=5+Math.random()*4}}
   else{face(w,w.post.look,dt,4);w.play('tablet',{fade:.4});if((w.wait-=dt)<0){w.leg^=1;w.way=level.route(w.p,w.leg?w.other:w.post)}}
  }
  else if(w.way){if(walk(w,level,'patrol',w.pace,dt))w.way=null}
  else{
   const post=w.post;face(w,post.look,dt,4);const off=Math.hypot(post.x-w.p.x,post.z-w.p.z);if(off>.05){w.p.x+=(post.x-w.p.x)*Math.min(1,dt*3);w.p.z+=(post.z-w.p.z)*Math.min(1,dt*3)}
   if(w.busy>0)w.play(w.as,{fade:.35})
   else if(w.holds)w.play(w.holds,{fade:.5})
   else if(w.does==='stand'){if((w.wait-=dt)<0){w.wait=w.pausing?4+Math.random()*4:5;w.pausing=!w.pausing}w.play(w.pausing?'folded':'stand',{fade:.6})}
   else if(w.does==='pair'||w.pair){if((w.wait-=dt)<0){w.wait=3.5+Math.random()*3;w.turn=!w.turn}w.play((w.does==='pair')===!!w.turn?'talk':'idle',{fade:.5})}
   else{if((w.wait-=dt)<0){w.wait=w.pausing?7+Math.random()*6:3;w.pausing=!w.pausing}w.play(w.pausing?w.does==='bench'?'look':'idle':w.does==='bench'?'type':'tablet',{fade:.45})}
  }
  if(w.mood!=='work'&&w.mood!=='fright')w.gaze=null
  w.tick(dt)
 }
}
export const people=()=>crew
// Have all of them loaded?
export const present=()=>crew.every(w=>w.ready)
