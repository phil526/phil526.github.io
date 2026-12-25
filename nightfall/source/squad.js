import {Vector3} from 'three'
import {trail} from './machines'

// Mercenaries on the research floors fight as a squad. Some pin the hunter down
// from cover while the rest dash round through the laboratories. The robots are
// there to be spent: they are sent in first and the men stay behind them.
const ROLES=['pin','flank','flank','rush','pin','flank','rush','pin']
const eye=new Vector3(),crouch=new Vector3(),step=new Vector3(),old=new Vector3(),A=new Vector3(),B=new Vector3()
// What a guard does until something happens. Posts are [x, z, duty, beat]:
//   walk: round his beat, stopping to look about    talk: with the man beside him
//   radio: reporting in now and then                rest: leaning on one leg, weapon low
//   stand: on guard. A walker with no beat of his own makes one up nearby.
const DUTIES=['walk','radio','walk','rest','stand','walk']
export function recruit(e,i,post=[]){
 Object.assign(e,{role:ROLES[i%ROLES.length],side:i%2?1:-1,memory:0,path:null,spot:null,hold:0,shots:0,think:.15*i,stun:0,seen:false,anchorX:e.p.x,anchorZ:e.p.z,searched:0,
 duty:post[2]||DUTIES[i%DUTIES.length],beat:post[3]?[[e.p.x,e.p.z],...post[3]]:null,leg:0,pause:1+i%3,way:null,heat:0,mood:'calm',heard:null,idle:'idle',gait:i%3===1?'march':'patrol',mate:null,home:post[4]??null})
 e.lastSeen=new Vector3();e.g.rotation.y=e.gaze=post[4]??(i*2.4)%6.28
}
// Men set to talk pair off with whoever stands nearest.
export function pairUp(men){
 for(const e of men)if(e.duty==='talk'&&!e.mate){
 const m=men.filter(o=>o!==e&&o.duty==='talk'&&!o.mate).sort((a,b)=>a.p.distanceTo(e.p)-b.p.distanceTo(e.p))[0]
 if(m){e.mate=m;m.mate=e}
 }
}
// Everyone near a sighting or an alarm knows where he is.
export function alert(enemies,at,reach,p){
 for(const e of enemies){
 if(!e.hp||e.drone||e.turret||e.p.distanceTo(at)>reach)continue
 e.memory=Math.max(e.memory||0,7);e.lastSeen?.copy(p);e.heat=1
 }
}
// A noise is only a noise: close by they know at once, further off they go and look.
export function hear(enemies,at,reach){
 for(const e of enemies){
 if(!e.hp||e.drone||e.turret||e.android||e.memory>0)continue
 const d=Math.hypot(e.p.x-at.x,e.p.z-at.z);if(d>reach)continue
 if(d<reach*.4){e.memory=5;e.lastSeen.copy(at);e.heat=1}
 else{e.heard={x:at.x,z:at.z,left:9,wait:.25+.5*Math.random()};e.way=null;e.heat=Math.max(e.heat,.45)}
 }
}
// How quickly an unsuspecting man takes in what he sees: a glance up close, a
// second or more across the hall, longer still if the hunter keeps low.
export function notice(e,seen,d,dt,p){
 if(!seen){e.heat=Math.max(0,e.heat-dt*(e.heard?.05:.22));return false}
 e.heat+=dt*(d<4?6:d<9?2.6:d<16?1.35:.8)*(p.y<1.2?.55:1)
 if(e.heat<1){e.heard={x:p.x,z:p.z,left:5,wait:.7};e.way=null;return false}
 e.heat=1;return true
}
// Walk a planned way at a given pace; true once he is there.
function follow(e,target,pace,dt,ctx){
 if(!e.way){e.way=ctx.level.route(e.p,target);if(!e.way)return true}
 while(e.way.length&&Math.hypot(e.way[0].x-e.p.x,e.way[0].z-e.p.z)<.3)e.way.shift()
 const n=e.way[0];if(!n){e.way=null;return true}
 const dx=n.x-e.p.x,dz=n.z-e.p.z,d=Math.hypot(dx,dz),l=Math.min(d,pace*dt),x=e.p.x,z=e.p.z
 ctx.move(e.p,dx/d*l,dz/d*l);e.gaze=Math.atan2(dx,dz)
 e.jam=Math.hypot(e.p.x-x,e.p.z-z)<l*.3?(e.jam||0)+dt:0
 if(e.jam>.6){e.jam=0;e.way=null;return true}
 return false
}
function makeBeat(e,ctx){
 const beat=[[e.p.x,e.p.z]],{level}=ctx
 for(let k=0;k<14&&beat.length<4;k++){
 const a=e.seed*3+k*2.4,r=4+((k*.618+e.seed)%1)*6,t={x:e.p.x+Math.cos(a)*r*.7,z:e.p.z+Math.sin(a)*r}
 if(!level.free(t)||beat.some(b=>Math.hypot(b[0]-t.x,b[1]-t.z)<3))continue
 const way=level.route(e.p,t);if(way&&way.length<14)beat.push([t.x,t.z])
 }
 e.beat=beat
}
function routine(e,dt,ctx){
 const t=ctx.time+e.seed*3
 e.spot=e.path=null;e.idle='idle'
 if(e.heard){
 // Something is there. Stop, turn, then go and see with the weapon up.
 const h=e.heard;e.mood='curious';h.left-=dt
 if((h.wait-=dt)>0||Math.hypot(h.x-e.p.x,h.z-e.p.z)<1.5){e.gaze=Math.atan2(h.x-e.p.x,h.z-e.p.z)+(h.wait>0?0:.8*Math.sin(t*1.3));e.idle='look'}
 else if(follow(e,h,1.7,dt,ctx)){h.wait=Math.min(h.left,2.4);h.x=e.p.x+Math.sin(e.gaze);h.z=e.p.z+Math.cos(e.gaze)}
 if(h.left<=0){e.heard=null;e.way=null}
 return
 }
 e.mood='calm'
 if(e.duty==='walk'){
 if(!e.beat)makeBeat(e,ctx)
 if(e.pause>0){
 e.pause-=dt;e.idle=e.pauseClip||'idle'
 if(!e.pauseClip)e.gaze=e.restGaze+.9*Math.sin((t%6)*1.05)
 return
 }
 const b=e.beat[(e.leg+1)%e.beat.length]
 if(e.beat.length<2)e.pause=4
 else if(follow(e,{x:b[0],z:b[1]},1.25,dt,ctx)){e.leg++;e.pause=1.6+2.6*Math.abs(Math.sin(e.leg*5.1+e.seed));e.restGaze=e.gaze;e.pauseClip=(e.leg+e.side)%3===0?'radio':null}
 return
 }
 // Back to his post first, if he was drawn away.
 if(Math.hypot(e.anchorX-e.p.x,e.anchorZ-e.p.z)>.6){follow(e,{x:e.anchorX,z:e.anchorZ},1.3,dt,ctx);return}
 e.way=null
 if(e.duty==='talk'&&e.mate?.hp&&!e.mate.memory){e.gaze=Math.atan2(e.mate.p.x-e.p.x,e.mate.p.z-e.p.z);e.idle=((ctx.time*.23+(e.side>0?.5:0)*1)%1)<.5?'talk':'rest';return}
 const own=e.home??e.seed*2.4
 e.gaze=own+.42*Math.sin(t*.37)+.2*Math.sin(t*.91)
 e.idle=e.duty==='rest'?'rest':e.duty==='radio'&&t%15<6?'radio':'idle'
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
 if(e.role==='flank')rank+=Math.min(1.3,Math.abs(angle))*5+(angle*e.side>0?1.6:0)+(Math.abs(s.x)>(ctx.level.hall||6.6)?1.2:0)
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
 if(visible){order(e,ctx);if(e.memory<7)alert(ctx.enemies,e.p,ctx.level.hall>6?11:14,p);e.memory=8;e.lastSeen.copy(p);e.searched=0}
 old.copy(e.p)
 let pace=0,shot=null,down=0
 const gap=Math.hypot(p.x-e.p.x,p.z-e.p.z)
 if(!e.memory){
 if(e.wary){e.wary=false;e.heard={x:e.lastSeen.x,z:e.lastSeen.z,left:8,wait:.4};e.heat=.5}
 routine(e,dt,ctx)
 }else{
 e.wary=true;e.heard=e.way=null;e.mood=visible?'fight':'hunt'
 e.gaze=Math.atan2(e.lastSeen.x-e.p.x,e.lastSeen.z-e.p.z)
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
