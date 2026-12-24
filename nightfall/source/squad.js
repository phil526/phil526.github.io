import {Vector3} from 'three'
import {trail} from './machines'

// Mercenaries on the research floors fight as a squad. Some pin the hunter down
// from cover while the rest dash round through the laboratories. The robots are
// there to be spent: they are sent in first and the men stay behind them.
const ROLES=['pin','flank','flank','rush','pin','flank','rush','pin']
const eye=new Vector3(),crouch=new Vector3(),step=new Vector3(),old=new Vector3(),A=new Vector3(),B=new Vector3()
export function recruit(e,i){
 Object.assign(e,{role:ROLES[i%ROLES.length],side:i%2?1:-1,memory:0,path:null,spot:null,hold:0,shots:0,think:.15*i,stun:0,seen:false,anchorX:e.p.x,anchorZ:e.p.z,searched:0})
 e.lastSeen=new Vector3()
}
// Everyone near a sighting, a shot or an alarm turns to where it came from.
export function alert(enemies,at,reach,p){
 for(const e of enemies){
 if(!e.hp||e.drone||e.turret||e.p.distanceTo(at)>reach)continue
 e.memory=Math.max(e.memory||0,7);e.lastSeen?.copy(p)
 }
}
function choose(e,p,ctx){
 const taken=ctx.enemies.filter(o=>o!==e&&o.hp&&o.spot)
 const bearing=Math.atan2(e.p.x-p.x,e.p.z-p.z)
 // While there are machines to hide behind, nobody in a uniform goes first.
 const front=ctx.fodder.filter(r=>Math.hypot(r.p.x-p.x,r.p.z-p.z)<19),back=front.length?4:0
 let best=null,score=-1e9
 for(const s of ctx.level.spots){
 const go=Math.hypot(s.x-e.p.x,s.z-e.p.z),d=Math.hypot(s.x-p.x,s.z-p.z)
 if(go>17||d<4||d>21||!ctx.level.free(s))continue
 if(taken.some(o=>Math.hypot(o.spot.x-s.x,o.spot.z-s.z)<1.7))continue
 const turn=Math.atan2(s.x-p.x,s.z-p.z)-bearing,angle=Math.atan2(Math.sin(turn),Math.cos(turn))
 const want=(e.role==='pin'?11:e.role==='flank'?8.5:6)+(e.role==='flank'?back*.4:back)
 let rank=-Math.abs(d-want)*.5-go*.16
 if(e.role==='flank')rank+=Math.min(1.3,Math.abs(angle))*5+(angle*e.side>0?1.6:0)+(Math.abs(s.x)>6.6?1.2:0)
 if(e.role!=='flank')for(const r of front)if(screened(r.p,s,p)){rank+=2.6;break}
 if(rank<=score)continue
 // Worth taking only if it hides a crouching man and opens a line when he stands.
 if(ctx.clear(crouch.set(s.x,.72,s.z),p))rank-=4.5
 if(rank<=score||!ctx.clear(eye.set(s.x,1.52,s.z),p))continue
 score=rank;best=s
 }
 return best
}
// Is this machine standing between the cover and the hunter?
function screened(r,s,p){
 const x=s.x-p.x,z=s.z-p.z,l=x*x+z*z,k=((r.x-p.x)*x+(r.z-p.z)*z)/l
 return k>.12&&k<.92&&Math.hypot(r.x-p.x-x*k,r.z-p.z-z*k)<1.7
}
// The first man to see him sends every machine within call.
function order(e,ctx){
 if(ctx.time<(e.ordered||0))return
 e.ordered=ctx.time+7;let n=0
 for(const r of ctx.enemies)if(r.android&&r.hp&&r.p.distanceTo(e.p)<24){
 if(r.dormant&&n++<3&&!r.wakeIn)r.wakeIn=.25+n*.35
 if(!r.dormant)r.memory=12
 }
}
// Moves one guard. Returns 'fire' whenever he looses a shot.
export function squad(e,p,visible,dt,ctx){
 const {level,move,time}=ctx
 if(e.stun>0){e.stun-=dt;e.path=null;e.travel=0;return null}
 e.memory=Math.max(0,e.memory-dt);e.think-=dt
 if(visible){order(e,ctx);if(e.memory<7)alert(ctx.enemies,e.p,15,p);e.memory=8;e.lastSeen.copy(p);e.searched=0}
 old.copy(e.p)
 let pace=0,shot=null,down=0
 const gap=Math.hypot(p.x-e.p.x,p.z-e.p.z)
 if(!e.memory){
 // Slow patrol near his post
 e.spot=e.path=null
 const x=e.anchorX+1.1*Math.sin(time*.33+e.seed),z=e.anchorZ+1.5*Math.cos(time*.27+e.seed*2),d=Math.hypot(x-e.p.x,z-e.p.z)
 if(d>.12)move(e.p,(x-e.p.x)/d*Math.min(d,1.15*dt),(z-e.p.z)/d*Math.min(d,1.15*dt))
 e.look=Math.atan2(e.p.x-old.x,e.p.z-old.z)
 if(Math.hypot(e.p.x-old.x,e.p.z-old.z)<.002)e.look=e.g.rotation.y+.4*dt*Math.sin(time*.5+e.seed)
 }else{
 e.look=Math.atan2(e.lastSeen.x-e.p.x,e.lastSeen.z-e.p.z)
 if(!e.path&&!e.spot&&e.think<=0){
 e.think=.5+Math.random()*.4
 const s=choose(e,e.lastSeen,ctx),route=s&&level.route(e.p,s)
 if(route){e.spot=s;e.path=route;e.hold=0}
 else if(!visible){
 // Nobody has eyes on him: walk to the last place he was seen.
 const go=level.route(e.p,e.lastSeen);if(go&&e.searched<2){e.path=go;e.searched++}
 }
 }
 if(e.path?.length){
 const n=e.path[0],dx=n.x-e.p.x,dz=n.z-e.p.z,d=Math.hypot(dx,dz)
 // Bursts of cyber speed with a breath between them
 const surge=e.spot&&Math.sin(time*2.3+e.seed)>-.35
 pace=e.flinch>0?1.4:!e.spot?2.4:surge?(e.role==='pin'?6:8.2):3.6
 const l=Math.min(d,pace*dt);if(d>.001)move(e.p,dx/d*l,dz/d*l)
 if(d<.22||l>=d-.01)e.path.shift()
 e.stuck=Math.hypot(e.p.x-old.x,e.p.z-old.z)<l*.25?(e.stuck||0)+dt:0
 if(e.stuck>.3){e.path=e.spot=null;e.think=.2;e.stuck=0}
 if(pace>5){
 A.set(old.x,1.02,old.z);B.set(e.p.x,1.02,e.p.z);trail(A,B,0xff4a1c,.05,.05,.4)
 A.y=B.y=1.55;trail(A,B,0xff2a12,.025,.03,.3);A.y=B.y=.35;trail(A,B,0xff6a30,.03,.03,.26)
 }else if(visible&&e.role!=='flank'&&gap<17)shot=burst(e,dt,.55)
 }else if(e.path){e.path=null;e.hold=0;e.shots=3;e.timer=.75;if(!e.spot)e.think=.8}
 else if(e.spot){
 e.hold+=dt
 const cycle=e.hold%3.1,hiding=cycle<(e.role==='pin'?.9:.65)
 down=hiding&&e.spot.low?.77:0
 if(hiding){e.timer=.55;e.shots=e.role==='pin'?4:3}
 else if(visible)shot=burst(e,dt,.35)
 const exposed=hiding&&ctx.clear(crouch.set(e.p.x,.72,e.p.z),p)&&visible
 if(e.hold>(e.role==='pin'?9.3:6.2)+(ctx.fodder.length&&e.role!=='flank'?5:0)||(exposed&&gap<6)||(!visible&&e.hold>3.4)){e.spot=null;e.think=.1;e.side*=-1;if(Math.random()<.4)e.role=e.role==='pin'?'flank':'pin'}
 }else if(visible){
 // Caught in the open: strafe and shoot.
 const s=Math.sin(time*1.7+e.seed)>0?1:-1,k=2.6*dt/Math.max(gap,.1)
 step.set((p.z-e.p.z)*s,0,-(p.x-e.p.x)*s);move(e.p,step.x*k,step.z*k)
 shot=burst(e,dt,.5)
 }
 if(gap<1.1&&gap>.01)move(e.p,(e.p.x-p.x)/gap*dt*3,(e.p.z-p.z)/gap*dt*3)
 }
 e.want=down;e.travel=Math.hypot(e.p.x-old.x,e.p.z-old.z);e.sprinting=pace>5
 return shot
}
function burst(e,dt,wait){
 if(e.flinch>0)return null
 e.timer-=dt
 if(e.timer>0)return null
 if(e.shots<=0)e.shots=3
 e.shots--;e.timer=e.shots>0?.17:wait+1.1+Math.random()*.5
 return 'fire'
}
