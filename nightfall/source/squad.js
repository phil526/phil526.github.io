import {Vector3} from 'three'
import {mode} from './mode'
import {settle,want,along,carry,straight,WALK,MARCH,STALK,JOG,RUN} from './stride'

// Mercenaries on the research floors fight as a squad. Some pin the hunter down
// from cover while the rest work round through the laboratories. They are people:
// they take a moment to react, move one or two at a time while the others cover them,
// back off when he gets too close, and put their heads down when they are hit. The robots are
// there to be spent: they are sent in first and the men stay behind them.
const ROLES=['pin','flank','flank','rush','pin','flank','rush','pin']
const eye=new Vector3(),crouch=new Vector3()
// What a guard does until something happens. Posts are [x, z, duty, beat]:
//   walk: round his beat, stopping to look about    talk: with the man beside him
//   radio: reporting in now and then                rest: leaning on one leg, weapon low
//   stand: on guard. A walker with no beat of his own makes one up nearby.
const DUTIES=['walk','radio','walk','rest','stand','walk']
export function recruit(e,i,post=[]){
 Object.assign(e,{role:ROLES[i%ROLES.length],side:i%2?1:-1,memory:0,path:null,spot:null,hold:0,shots:0,think:.15*i,stun:0,seen:false,anchorX:e.p.x,anchorZ:e.p.z,searched:0,
 duty:post[2]||DUTIES[i%DUTIES.length],beat:post[3]?[[e.p.x,e.p.z],...post[3]]:null,leg:0,pause:1+i%3,way:null,heat:0,mood:'calm',heard:null,idle:'idle',gait:i%3===1?'march':'patrol',mate:null,home:post[4]??null})
 e.lastSeen=new Vector3();e.g.rotation.y=e.gaze=post[4]??(i*2.4)%6.28;e.react=0;e.shy=0;e.callIn=0;e.finds=null;e.found=false;e.rounds=18;e.tread=.94+.12*((i*.618)%1);settle(e)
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
 if(d<reach*.3){e.memory=5;e.lastSeen.copy(at);e.heat=1}
 else{e.heard={x:at.x,z:at.z,left:9,wait:.25+.5*Math.random()};e.way=null;e.heat=Math.max(e.heat,.45)}
 }
}
// Walk a planned way at a given pace; true once he is there.
function follow(e,target,pace,ctx){
 if(!e.way){e.way=ctx.level.route(e.p,target);if(!e.way)return true}
 if(e.blocked>.7){e.blocked=0;e.way=null;return true}
 if(along(e,e.way,pace*e.tread,ctx.level)){e.way=null;return true}
 e.gaze=Math.atan2(e.wx,e.wz);return false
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
 else if(follow(e,h,STALK,ctx)){h.wait=Math.min(h.left,2.4);h.x=e.p.x+Math.sin(e.gaze);h.z=e.p.z+Math.cos(e.gaze)}
 if(h.left<=0){e.heard=null;e.way=null}
 return
 }
 e.mood='calm'
 if(e.duty==='walk'){
 if(!e.beat)makeBeat(e,ctx)
 if(e.pause>0){
 e.pause-=dt;e.idle=e.pauseClip||'idle'
 // Stops, has a look one way, then the other.
 if(!e.pauseClip)e.gaze=e.restGaze+(e.pause%2.6<1.3?.7:-.6)*(e.leg%2?1:-1)
 return
 }
 const b=e.beat[(e.leg+1)%e.beat.length]
 if(e.beat.length<2)e.pause=4
 else if(follow(e,{x:b[0],z:b[1]},e.gait==='march'?MARCH:WALK,ctx)){e.leg++;e.pause=1.6+2.6*Math.abs(Math.sin(e.leg*5.1+e.seed));e.restGaze=e.gaze;e.pauseClip=(e.leg+e.side)%3===0?'radio':null}
 return
 }
 // Back to his post first, if he was drawn away.
 if(Math.hypot(e.anchorX-e.p.x,e.anchorZ-e.p.z)>.6){follow(e,{x:e.anchorX,z:e.anchorZ},WALK,ctx);return}
 e.way=null
 if(e.duty==='talk'&&e.mate?.hp&&!e.mate.memory){e.gaze=Math.atan2(e.mate.p.x-e.p.x,e.mate.p.z-e.p.z);e.idle=((ctx.time*.23+(e.side>0?.5:0)*1)%1)<.5?'talk':'rest';return}
 const own=e.home??e.seed*2.4
 e.gaze=own+[0,.5,0,-.6][Math.floor(t*.16)%4]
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
// How many of them are already between two pieces of cover
const crossing=(e,ctx)=>ctx.enemies.reduce((n,o)=>n+(o!==e&&o.hp&&o.spot&&o.path?.length?1:0),0)
// Moves one guard. Returns 'fire' whenever he looses a shot.
export function squad(e,p,visible,dt,ctx){
 const {level}=ctx
 want(e,0,0);e.reload=Math.max(0,(e.reload||0)-dt);e.shy=Math.max(0,e.shy-dt)
 if(e.stun>0){e.stun-=dt;e.path=null;e.vx=e.vz=e.travel=0;e.want=0;return null}
 e.memory=Math.max(0,e.memory-dt);e.think-=dt
 let shot=null,down=0;e.wild=1
 const gap=Math.hypot(p.x-e.p.x,p.z-e.p.z)
 if(visible){
 // The first sight of him costs a heartbeat before anyone moves.
 if(!e.wary){e.react=(.22+.4*Math.random())/mode.wits;e.timer=.2;if(Math.random()<.65)e.think=1.2;e.callIn=ctx.loud?.01:1.15/mode.wits}
 if((e.react-=dt)<=0&&!(e.callIn>0))order(e,ctx)
 if(!(e.callIn>0)&&e.memory<7)alert(ctx.enemies,e.p,level.hall>6?11:14,p);e.memory=8;e.lastSeen.copy(p);e.searched=0
 }
 // Until he has got it out over the radio, nobody else knows.
 if(e.callIn>0){e.signal=Math.max(e.signal||0,.2);if((e.callIn-=dt)<=0){e.callIn=0;ctx.call(e)}}
 if(!e.memory){
 if(e.wary){e.wary=false;e.heard={x:e.lastSeen.x,z:e.lastSeen.z,left:8,wait:.4};e.heat=.5;e.path=e.spot=null}
 e.aimed=!!e.heard;routine(e,dt,ctx);carry(e,dt,ctx);e.want=0
 return null
 }
 e.wary=true;e.heard=e.way=null;e.mood=visible?'fight':'hunt';e.aimed=true
 e.gaze=Math.atan2(e.lastSeen.x-e.p.x,e.lastSeen.z-e.p.z)
 if(e.react>0){carry(e,dt,ctx);e.want=0;return null}
 // A hit sends him down behind whatever is there, or makes him flinch away.
 if(e.flinch>.1&&!e.stung){e.stung=true;if(Math.random()<.45/mode.wits)e.shy=Math.max(e.shy,.7+Math.random()*.7)}else if(e.flinch<=0)e.stung=false
 if(e.rounds<=0&&!e.reload){e.reload=1.7;e.rounds=18+Math.floor(Math.random()*8)}
 if(!e.path&&!e.spot&&e.think<=0){
 e.think=.5+Math.random()*.5
 const s=choose(e,e.lastSeen,ctx),near=s&&Math.hypot(s.x-e.p.x,s.z-e.p.z)<3,route=s&&(near||crossing(e,ctx)<mode.pack)&&level.route(e.p,s)
 if(route){e.spot=s;e.path=route;e.hold=0}
 else if(!visible){
 // Nobody has eyes on him: walk to the last place he was seen.
 const go=level.route(e.p,e.lastSeen);if(go&&e.searched<2){e.path=go;e.searched++}
 }
 }
 if(e.path?.length){
 // Run for cover; walk with the weapon up when it is only a few steps, or when searching.
 const n=e.path.at(-1),left=Math.hypot(n.x-e.p.x,n.z-e.p.z),run=e.spot&&(left>2.2||e.running)
 e.running=run;e.aimed=!run
 const pace=(e.flinch>0?1.5:!e.spot?STALK:run?(e.role==='pin'&&left<6?JOG:RUN):STALK)*e.tread
 if(along(e,e.path,pace,level)){e.path=null;e.running=false;e.hold=0;e.shots=mode.burst;e.timer=(.4+Math.random()*.3)/mode.tempo;if(!e.spot)e.think=.8}
 else if(e.blocked>.5){e.path=e.spot=null;e.think=.2;e.blocked=0}
 else if(run&&!(visible&&gap<15&&mode.level))e.gaze=Math.atan2(e.wx,e.wz)
 else if(visible&&gap<17){shot=burst(e,dt,.4,ctx);if(shot&&run)e.wild=1.7}
 }else if(e.spot){
 e.path=null;e.running=false;e.hold+=dt
 const beat=(e.role==='pin'?3.6:3)+.8*Math.sin(e.seed),cycle=e.hold%beat,hiding=cycle<(e.role==='pin'?1.05:.8)/mode.tempo||e.shy>0||e.reload>0
 down=hiding&&e.spot.low?.77:0
 if(hiding){e.timer=.35+.3*Math.random();e.shots=mode.burst+(e.role==='pin'?1:0)}
 else if(visible)shot=burst(e,dt,.35,ctx)
 const exposed=hiding&&ctx.clear(crouch.set(e.p.x,.72,e.p.z),p)&&visible
 if(e.hold>(e.role==='pin'?9.3:6.2)+(ctx.fodder.length&&e.role!=='flank'?5:0)||(exposed&&gap<6)||(!visible&&e.hold>3.4)){e.spot=null;e.think=.1;e.side*=-1;if(Math.random()<.4)e.role=e.role==='pin'?'flank':'pin'}
 }else if(visible){
 // Caught in the open: give ground if he is close, otherwise side-step, stop, shoot.
 e.path=null;const dx=(e.p.x-p.x)/Math.max(gap,.1),dz=(e.p.z-p.z)/Math.max(gap,.1)
 if((e.sway=(e.sway||0)-dt)<=0){e.sway=.7+Math.random()*1.3;e.drift=Math.random()<.3?0:(e.drift||e.side)>0?-1:1}
 const v=e.shy>0?2:1.45,back=gap<6?1:0
 let x=dx*back*1.6-dz*e.drift*v,z=dz*back*1.6+dx*e.drift*v
 if(!straight(level,e.p,{x:e.p.x+x*.5,z:e.p.z+z*.5})){e.sway=0;x=z=0}
 want(e,x,z);shot=burst(e,dt,.5,ctx)
 }
 if(gap<1.1&&gap>.01)want(e,(e.p.x-p.x)/gap*2.2,(e.p.z-p.z)/gap*2.2)
 carry(e,dt,ctx)
 e.want=down
 return shot
}
function burst(e,dt,wait,ctx){
 if(e.flinch>0||e.reload>0)return null
 e.timer-=dt
 if(e.timer>0)return null
 // Only so many of them shoot in the same breath; the others keep their aim and wait for a gap
 if(ctx.enemies.reduce((n,o)=>n+(o!==e&&o.hp>0&&ctx.time-(o.shotAt??-9)<.45),0)>=mode.guns){e.timer=.12+.2*Math.random();return null}
 e.shotAt=ctx.time
 if(e.shots<=0)e.shots=mode.burst+(Math.random()<.4?1:0)
 e.shots--;e.rounds--;e.timer=e.shots>0?.15+.05*Math.random():wait*.6+(.75+Math.random()*.6)/mode.tempo
 return 'fire'
}
