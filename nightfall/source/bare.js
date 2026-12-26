import * as T from 'three'
import {aimed} from './melee'
import {JOINTS,shapes} from './hands'

// His two bare metal hands, from the moment he opens his eyes in the tank until he picks up a gun:
// what they do in the waking scene (breakout.js says how far it has got) and the guard he fights from.
// A pose is measured from the eye and written for the left hand; the right one is its mirror image.
//      x y z of the fist     the way the forearm points     the way the back of the hand faces     fingers     wrist bent back
// Palm towards him: the thumb is on the outside. Back towards him: the thumb is on the inside.
const POSE={
 low:[-.26,-.62,-.42,.10,.62,-.78,-.6,.6,.4,'loose',0],
 drift:[-.24,-.24,-.50,.16,.62,-.77,-.90,.40,.15,'loose',.1],
 palms:[-.125,-.075,-.43,.07,.80,-.60,.12,-.60,-.79,'loose',.12],
 turn:[-.135,-.070,-.43,.10,.80,-.59,-1,.10,0,'loose',.05],
 backs:[-.125,-.075,-.43,.12,.78,-.61,-.06,.62,.78,'open',.10],
 fists:[-.125,-.075,-.43,.14,.72,-.68,-.10,.70,.70,'fist',0],
 glass:[-.205,-.075,-.60,.12,.58,-.80,0,.80,.58,'flat',.80],
 cock:[-.215,-.150,-.36,.10,.30,-.95,-.40,.88,.25,'fist',0],
 hit:[-.080,-.060,-.70,.14,.16,-1,-.12,1,.15,'fist',0],
 frame:[-.33,-.17,-.52,-.08,.55,-.83,-.55,.70,.45,'loose',.35],
 mask:[-.085,-.235,-.33,.40,.88,-.25,-.25,-.10,-1,'loose',.1],
 guard:[-.155,-.115,-.47,-.03,.36,-.93,-.24,.92,.33,'fist',0],
 tuck:[-.170,-.115,-.40,.0,.48,-.87,-.36,.86,.38,'fist',0],
 pump:[-.180,-.110,-.47,.08,.48,-.87,-.62,.74,.20,'fist',0],
 swing:[-.205,-.205,-.40,.08,.36,-.93,-.62,.74,.15,'fist',0]}
// Seconds into each part of the scene, then what the left and the right hand are doing.
const UNDER=[[0,'low','low'],[4.3,'low','low'],[5.6,'drift','drift'],[6.7,'palms','palms'],[7.7,'palms','palms'],[8.05,'turn','turn'],[8.45,'backs','backs'],[8.9,'backs','backs'],[9.4,'fists','fists'],[10.1,'fists','fists'],[11.0,'glass','glass'],[999,'glass','glass']]
const AFTER=[[0,'hit','hit'],[.35,'hit','hit'],[.8,'frame','frame'],[1.0,'mask','frame'],[1.25,'mask','frame'],[1.65,'low','drift'],[2.5,'low','low'],[3.1,'palms','palms'],[3.65,'palms','palms'],[3.95,'turn','turn'],[4.3,'backs','backs'],[4.55,'backs','backs'],[4.9,'fists','fists'],[5.3,'guard','guard'],[99,'guard','guard']]
export const IMPACT=.22
const m=new T.Matrix4(),f=new T.Vector3(),n=new T.Vector3(),back=new T.Vector3(),ease=k=>k*k*(3-2*k),clamp=T.MathUtils.clamp
const turns={};for(const [k,p] of Object.entries(POSE)){f.set(p[3],p[4],p[5]).normalize();back.set(p[6],p[7],p[8]);turns[k]=aimed(f,n.crossVectors(f,back),new T.Quaternion(),m)}
const hand=()=>({p:new T.Vector3(0,-.6,-.4),q:new T.Quaternion(),fingers:Object.fromEntries(JOINTS.map(j=>[j,new T.Quaternion()])),wrist:0})
const between=(o,a,b,k)=>{
 const A=POSE[a],B=POSE[b],u=shapes[A[9]],v=shapes[B[9]];o.p.set(A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k);o.q.copy(turns[a]).slerp(turns[b],k);o.wrist=A[10]+(B[10]-A[10])*k
 for(const j of JOINTS)o.fingers[j].copy(u[j]).slerp(v[j],k);return o
}
function along(rows,t,side,o){let i=0;while(i<rows.length-2&&t>=rows[i+1][0])i++;const a=rows[i],b=rows[i+1];return between(o,a[side],b[side],ease(clamp((t-a[0])/(b[0]-a[0]),0,1)))}
// One blow at the glass: back, through, and home to the glass.
const BLOW=[[0,'glass'],[.15,'cock'],[IMPACT,'hit'],[.33,'hit'],[.62,'glass'],[9,'glass']]
export function bareHands(){
 const l=hand(),r=hand(),want=hand();let phase=0,sprint=0,up=0
 return {l,r,
 // film: {act, t, blow:{n,t}}, or nothing once he is on his feet. punch: fist, move: metres a second, run
 tick(dt,t,{film,punch,move=0,run=false}){
 phase+=dt*(run?10.5:5+move*.9)*Math.min(1,move/1.5);sprint+=((run&&!punch.u?1:0)-sprint)*(1-Math.exp(-dt*9))
 for(const [side,o] of [[1,l],[2,r]]){
 let quick=26
 if(film){
 const b=film.blow,mine=b&&(b.n===3||(b.n===1?side===2:side===1))
 if(film.act==='under'&&mine){along(BLOW.map(x=>[x[0],x[1],x[1]]),b.t,side,want);quick=60}
 else along(film.act==='under'?UNDER:AFTER,film.t-(side===2?.12:0),side,want)
 // In the water nothing keeps still.
 const calm=film.act==='under'?1:.35;want.p.y+=.006*calm*Math.sin(t*1.25+side*1.7);want.p.x+=.004*calm*Math.sin(t*.9+side)
 }else{
 // On guard: elbows in, the left hand a little ahead, breathing. The free hand comes in when the other goes out.
 const busy=punch.u?ease(Math.min(1,punch.u*6,(1-punch.u)*5)):0,stride=Math.sin(phase+(side===2?Math.PI:0))
 between(want,'guard','tuck',side===2?busy:0)
 if(sprint>.01){const s=between(spare,'pump','swing',.5+.5*stride);want.p.lerp(s.p,sprint);want.q.slerp(s.q,sprint)}
 else quick=16
 const go=Math.min(1,move/3)*(1-sprint);want.p.y+=.005*Math.sin(t*2+side*.6)+go*.010*Math.abs(Math.sin(phase));want.p.x+=go*.006*Math.sin(phase);if(side===1)want.p.z-=.035*(1-sprint);else want.p.y-=.018
 }
 const k=1-Math.exp(-dt*quick);o.p.lerp(want.p,k);o.q.slerp(want.q,k);o.wrist+=(want.wrist-o.wrist)*k;for(const j of JOINTS)o.fingers[j].slerp(want.fingers[j],k)
 }
 },
 // Straight to where they should be, for a fresh start.
 reset(){for(const o of [l,r])between(o,'low','low',0)}
 }
}
const spare=hand()
