import {Vector3} from 'three'

// Search nearby walkable cells. Each route uses the actor's collision radius,
// and diagonal steps require both adjacent cells to be clear.
function plan(e,target,flank,canStand,clear,guards){
 const size=.46,limit=21,span=limit*2+1
 const first={x:e.p.x,z:e.p.z,y:.5,steps:0,prev:null}
 const queue=[first],seen=new Map(),v=new Vector3()
 function cell(i,j){
 if(Math.abs(i)>limit||Math.abs(j)>limit)return null
 const key=i+span*j
 if(!seen.has(key)){
 v.set(first.x+i*size,.5,first.z+j*size)
 seen.set(key,canStand(v,.405)?{x:v.x,z:v.z,i,j}:null)
 }
 return seen.get(key)
 }
 first.i=first.j=0;seen.set(0,first)
 let best=null,score=-Infinity
 const ax=e.p.x-target.x,az=e.p.z-target.z,start=Math.hypot(ax,az)||1
 for(let k=0;k<queue.length;k++){
 const c=queue[k]
 if(c.steps<limit){
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 const next=cell(c.i+i,c.j+j)
 if(!next||next.steps!==undefined)continue
 if(i&&j&&(!cell(c.i+i,c.j)||!cell(c.i,c.j+j)))continue
 next.steps=c.steps+1;next.prev=c;queue.push(next)
 }
 }
 if(c.steps<2||c.steps%2||(!flank&&c.steps>14))continue
 const dx=c.x-target.x,dz=c.z-target.z,d=Math.hypot(dx,dz)
 if(d<2.7||d>13)continue
 const angle=(ax*dz-az*dx)/(start*d)
 if(flank&&Math.abs(angle)<.42)continue
 const open=clear(v.set(c.x,1.23,c.z),target)
 if(!open)continue
 const protectedSpot=!clear(v.set(c.x,.75,c.z),target)
 if(!flank&&!protectedSpot)continue
 const crowded=guards.some(g=>g!==e&&g.hp&&!g.drone&&Math.hypot((g.goal||g.p).x-c.x,(g.goal||g.p).z-c.z)<1.65)
 const rank=(flank?Math.abs(angle)*9+(angle*e.bias>0?1:0):0)+(protectedSpot?2:0)-c.steps*.165-Math.abs(d-5)*.29-(crowded?6:0)
 if(rank>score){best=c;best.cover=protectedSpot;score=rank}
 }
 if(!best)return null
 const path=[]
 for(let c=best;c.prev;c=c.prev)path.push(c)
 return {path,x:best.x,z:best.z,cover:best.cover,flank}
}

export function resetGuard(e,i){
 e.memory=0;e.lastSeen=new Vector3();e.goal=null;e.bias=i%2?1:-1
 e.flanker=i%2===1;e.wait=.35+.17*(i%3);e.hold=0;e.hidden=0
}
export function tactics(e,p,visible,dt,guards,canStand,clear,move){
 if(visible||e.flinch>0){
 e.memory=6;e.lastSeen.copy(p)
 // A squad can react to a nearby guard's sighting without seeing through walls.
 for(const ally of guards){
 if(ally.drone||ally===e||!ally.hp||ally.memory>3||e.p.distanceTo(ally.p)>10)continue
 ally.memory=3.8;ally.lastSeen.copy(p)
 }
 }else e.memory=Math.max(0,e.memory-dt)
 e.wait-=dt
 if(!e.memory||e.p.distanceTo(p)<1.85){e.goal=null;return false}
 if(!e.goal&&e.wait<=0){
 e.goal=plan(e,e.lastSeen,e.flanker,canStand,clear,guards)||plan(e,e.lastSeen,!e.flanker,canStand,clear,guards)
 e.flanker=!e.flanker;e.bias*=-1
 e.wait=1.45;e.hold=0;e.hidden=0;e.stuck=0
 }
 const goal=e.goal
 if(!goal)return false
 const next=goal.path.at(-1)
 if(next){
 const dx=next.x-e.p.x,dz=next.z-e.p.z,d=Math.hypot(dx,dz)
 const step=Math.min(d,dt*(goal.flank?3.35:2.85))
 const x=e.p.x,z=e.p.z
 if(d>.001)move(e.p,dx/d*step,dz/d*step)
 if(d<=step+.002)goal.path.pop()
 e.stuck=Math.hypot(e.p.x-x,e.p.z-z)<.001?e.stuck+dt:0
 if(e.stuck>.22){e.goal=null;e.wait=.55}
 }else{
 if(!e.hold){
 e.hidden=goal.cover?.94:0
 e.timer=Math.min(e.timer,.55)
 }
 e.hold+=dt
 if(e.hold>4.1||(!visible&&e.hold>1.7&&e.hidden<=0)){e.goal=null;e.wait=.23}
 }
 e.hidden=Math.max(0,e.hidden-dt)
 return true
}
