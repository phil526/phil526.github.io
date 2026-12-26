import * as T from 'three'
import {V} from './city'
import {HANG,HOME} from './spider'

// How the iron spider arrives, played with the game's own picture: the hangar shuts and goes dark, its
// ten eyes open under the roof, the crane lets go one clamp at a time, and it comes down between him and the
// way out. Once he has seen all of it, the next time it starts at the clamps.
const {lerp,smoothstep}=T.MathUtils,ease=(t,a,b)=>smoothstep(t,a,b),at=new V(),look=new V(),turn=new T.Matrix4(),VOICE='Hangar control'
export const descentEye=new T.PerspectiveCamera(60,1,.03,180),eye=descentEye
// Every place below is measured from the spot it hangs over
const Z=HOME[1]
const CLAMPS=9.15,FALL=11.15,END=16.6,CUT=14.9
// ctx: film(world time, options), hands(on), aim(at,dt,now), sound(key,at,gain), fx(dt), cam. again: the short one.
export function descent(level,iron,ctx,again){
 const from=again?CLAMPS-.5:0,p=ctx.cam.position.clone(),done={},me=new V(p.x,1.57,-4.8);let clock=ctx.clock(),shake=0,light=1,landed=0
 const once=(n,f)=>{if(!done[n]){done[n]=1;f()}},power=v=>{light=v},off=(n,t,v)=>once(n,()=>{power(v);shake=Math.max(shake,.25);ctx.sound('walkerClamp',new V(0,8,Z+1),1.1)})
 function lens(a,b,fov,roll=0){
  eye.position.copy(a);eye.fov=innerHeight>innerWidth?Math.min(84,fov*1.5):fov;eye.aspect=innerWidth/innerHeight;eye.updateProjectionMatrix();eye.up.set(0,1,0);eye.quaternion.setFromRotationMatrix(turn.lookAt(a,b,eye.up));if(roll)eye.rotateZ(roll)
  const s=shake*shake;eye.rotateX(.05*s*Math.sin(clock*61));eye.rotateY(.04*s*Math.sin(clock*47+1));eye.rotateZ(.05*s*Math.sin(clock*53+2));eye.position.y=Math.max(.15,eye.position.y+.12*s*Math.sin(clock*71))
  // His torch goes with the picture, a little to one side
  ctx.cam.position.copy(a).add(look.set(.8,.7,0));ctx.cam.rotation.set(0,0,0);ctx.cam.quaternion.copy(eye.quaternion)
 }
 const subs=again?[]:[[.7,2.9,VOICE,'He is in the hangar. Seal the doors. Kill the lights.'],[4.4,6.5,VOICE,'Let him see what fifty years bought us.'],[8.1,9.6,VOICE,'Release the spider.']]
 return {length:END-from,subs,
 tick(t0,dt){
  const t=t0+from,slow=landed&&t-landed<.55?.32:1,d=dt*slow;clock+=d;shake=Math.max(0,shake-dt*(shake>1?1.6:1.9))
  // Lights, a bank at a time; red ones after it has landed
  if(again)once('dark',()=>{power(.12);iron.stir(9,1,.4,.45)})
  else{if(t>.9)off(1,t,.5);if(t>1.45)off(2,t,.2);if(t>2)off(3,t,.12)}
  if(!again&&!landed){
   // The eyes open from the middle outwards, then the lamps catch
   const open=t<3.5?0:t<4.1?.28:t<4.6?.39:t<5?.5:9,k=ease(t,5,5.8),lamps=t<3.5?0:t<5?.75:.75+.35*k*(t<5.7&&Math.sin(t*60)>0?.2:1);iron.stir(open,lamps,t<6.5?0:.25+.75*ease(t,6.9,7.6)*(.7+.3*Math.sin(t*13)),lerp(.1,.62,ease(t,4.4,7)))
   for(const [i,s] of [3.5,4.1,4.6,5].entries())if(t>s)once('eye'+i,()=>ctx.sound('walkerBeep',iron.e.p,.8,.5+.08*i));if(t>5.1)once('spin',()=>ctx.sound('walkerSpin',iron.e.p,.6,.5));if(t>6.9)once('growl',()=>ctx.sound('walkerGroan',iron.e.p,1.6,.8))
  }
  ;[0,3,1,2].forEach((c,i)=>{if(t>CLAMPS+.42*i)once('clamp'+c,()=>{iron.unclamp(c);shake=Math.max(shake,.5)})})
  if(t>FALL-.3)once('drop',()=>iron.drop())
  iron.tick(d,me,clock);if(!landed&&iron.phase==='roar'){landed=t;shake=1.7;power(.14)}
  if(landed){const q=t-landed;if(q>.9)light=q<1.5?(Math.sin(q*70)>.2?.55:.12):.6;if(q>1.25)once('roar',()=>{iron.roar();shake=1.05;ctx.quake?.(1)});if(q>1.55)once('name',()=>ctx.card(true))}
  level.power(light);level.update(clock,d,me);ctx.fx(d)
  const high=iron.high,black=(again?1:0)*(1-ease(t0,0,.3))+ease(t,END-.18,END)
  if(t<3.1&&!again){ctx.hands(true);ctx.aim(at.set(p.x*.4,lerp(2.2,7.6,ease(t,1.9,3)),Z),dt,t<.05);ctx.film(clock,{black:1-ease(t,0,.35),open:.4});return}
  ctx.hands(false)
  if(t<6.6&&!again)lens(at.set(2.6-.7*ease(t,3.1,6.6),2.6,Z+11.4-1.5*ease(t,3.1,6.6)),look.set(0,HANG-.35,Z+2.2),33,.03)
  else if(t<CLAMPS-.45)lens(at.set(1.5-1.1*ease(t,6.6,8.8),HANG-.25+.35*ease(t,6.6,8.8),Z+6.1-.7*ease(t,6.6,8.8)),look.set(0,HANG+.18,Z+2.4),36,-.04)
  else if(t<FALL-.42)lens(at.set(2.1-.5*ease(t,CLAMPS,FALL),HANG+2.6,Z+7.6),look.set(0,HANG+.75,Z+0.2),47,.06)
  else if(t<CUT-1.7)lens(at.set(4.4-.6*ease(t,FALL,CUT-1.7),.45,Z+9.4),look.set(0,Math.max(1.9,high*.82),Z+0.6),47,-.03)
  else{const s=ease(t,CUT-1.7,END);lens(at.set(-3.4+1.5*s,1.0+.3*s,Z+10.6-1.2*s),look.set(0,3.75+.2*s,Z+1),53)}
  ctx.film(clock,{black,open:.55})
 },
 end(){ctx.card(false);level.power(.72);ctx.cam.position.copy(p)}}
}
