// Going unseen. Nobody makes him out at once: how fast depends on how far off he is, whether he keeps low and
// whether he runs. A man who does has to call it in before the rest know. One who has not can be taken from
// behind without a sound, and a man lying on the floor is found by whoever walks past.
import * as T from 'three'
import {mode} from './mode'
import {perk} from './gear'

// k: how much of him there is to see just now. grace: seconds before anyone looks up as he arrives.
export const me={k:1,grace:0,low:false,tread:0}
const CONE=1,turn=x=>Math.atan2(Math.sin(x),Math.cos(x))
export const heading=e=>e.g.rotation.y+(e.twist||0)
export const facing=(e,p)=>Math.abs(turn(Math.atan2(p.x-e.p.x,p.z-e.p.z)-heading(e)))
// Could this one see him at all? Up close even the corner of an eye will do, unless he is crouching.
export const looks=(e,p,d,cone=CONE)=>{const f=facing(e,p);return f<cone||d<(me.low?1.1:3)&&f<cone+.6}
// low: crouched or sliding    speed: metres a second. Says when a running step is heard.
export function presence(dt,{low,speed,air}){
 me.low=low;me.grace=Math.max(0,me.grace-dt)
 me.k=perk.steps*(low?.42:1)*(speed>6.4?1.5:speed<.4?.8:1)
 if(speed<6.4||low||air){me.tread=0;return false}
 if((me.tread+=dt)<.42)return false
 me.tread=0;return true
}
// Takes in what it sees. True once he has been made out.
export function notice(e,seen,d,dt,p){
 e.heat??=0
 if(!seen||me.grace){e.heat=Math.max(0,e.heat-dt*(e.heard?.06:.25));return false}
 e.heat+=dt*mode.wits*me.k*(d<3?6:d<7?2.1:d<12?1.05:d<18?.42:.18)
 if(e.heat>=1){e.heat=1;return true}
 if(e.duty&&e.heat>.35){e.heard={x:p.x,z:p.z,left:5,wait:.8};e.way=null}
 return false
}
// Nobody is looking at the door he comes in by.
export function hush(enemies,p,clear,time){
 me.grace=2.2
 for(const e of enemies){
  if(e.held||e.turret||e.boss||e.dormant)continue
  const d=Math.hypot(e.p.x-p.x,e.p.z-p.z),away=Math.atan2(e.p.x-p.x,e.p.z-p.z)
  if(d>24)continue
  if(e.drone){if(!e.patrol)e.phase=away-time*.5;continue}
  if(!e.duty||facing(e,p)>1.25)continue
  const to=away+(e.side||1)*.55;e.g.rotation.y=e.gaze=to;if(e.duty==='walk'){e.pause=3+2*Math.random();e.restGaze=to;e.pauseClip='radio'}else if(e.duty!=='talk')e.home=to
 }
}
// Can he be taken without a sound? Whoever has not seen him, hangs on nobody's wall and is not behind a shield.
export const unaware=e=>!!e&&(e.duty||e.android)&&!e.dormant&&!e.boss&&!e.guard&&!e.asleep&&!e.sturdy&&!(e.memory>0)&&!(e.heat>=1)&&!(e.stun>0)
// Somebody on the floor who should not be. Whoever sees him walks over; when he gets there he calls it in.
let look=0
export function bodies(dt,enemies,clear,found){
 if((look-=dt)>0)return
 look=.3
 for(const e of enemies){
  if(!e.duty||!e.hp||e.held||e.memory>0||e.stun>0||!e.g.visible)continue
  if(e.finds){const b=e.finds;if(b.found){e.finds=null;continue}if(Math.hypot(b.p.x-e.p.x,b.p.z-e.p.z)<2.6){b.found=true;e.finds=null;found(e,b)}else if(!e.heard)e.heard={x:b.p.x,z:b.p.z,left:9,wait:0};continue}
  for(const b of enemies)if(!b.hp&&(b.duty||b.android)&&!b.found&&b.g.visible&&b.down>.9){
   const d=Math.hypot(b.p.x-e.p.x,b.p.z-e.p.z)
   if(d<13&&facing(e,b.p)<CONE&&clear(at.set(e.p.x,1.6,e.p.z),to.set(b.p.x,.4,b.p.z))){e.finds=b;e.heard={x:b.p.x,z:b.p.z,left:12,wait:.5};e.way=null;e.heat=Math.max(e.heat,.4);break}
  }
 }
}
const at=new T.Vector3(),to=new T.Vector3()
// ---------------------------------------------------------------- lamps
// A cone of light from a gun or an eye. On a drone it hangs from the chin and shows where it is looking.
const cone=new T.CylinderGeometry(.05,1.25,8,20,1,true).translate(0,-4,0).rotateX(-Math.PI/2)
const lamp=color=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color(color)}},
 vertexShader:'varying float a;varying vec3 e,n;void main(){a=uv.y;vec4 q=modelViewMatrix*vec4(position,1.);e=-q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',
 fragmentShader:'varying float a;varying vec3 e,n;uniform vec3 c;void main(){float f=pow(abs(dot(normalize(e),normalize(n))),1.5);gl_FragColor=vec4(c*f*(.02+.36*a*a*a)*smoothstep(.4,2.4,length(e)),1.);}'})
const white=lamp(0xcfe9ff),red=lamp(0xff5a34),amber=lamp(0xffb24e)
export function torches(enemies,level){
 for(const e of enemies){
  if(e.boss||e.turret)continue
  if(!level?.torches&&!e.drone){if(e.torch)e.torch.visible=false;continue}
  if(!e.torch){e.torch=new T.Mesh(cone,white);e.g.add(e.torch);if(e.drone){e.torch.position.set(0,-.2,.2);e.torch.rotation.x=.32}else{e.torch.position.set(-.1,1.42,.35);e.torch.rotation.x=.09}}
  e.torch.material=e.drone?e.memory>0?red:amber:e.android?red:white
  e.torch.visible=!!e.hp&&!(e.android&&e.dormant)&&!e.patrol
 }
}
// ---------------------------------------------------------------- on the screen
// Round the sights: an arc towards each one who is starting to notice, filling as he makes him out.
const box=document.getElementById('eyes'),arcs=box?[...box.children]:[],was=arcs.map(()=>'')
export function eyes(enemies,p,yaw,on){
 const list=on?enemies.filter(e=>e.hp&&e.g.visible&&!e.held&&!e.dormant&&(e.callIn>0||e.heat>.04&&!(e.memory>0)&&!e.lock)).sort((a,b)=>(b.callIn>0)-(a.callIn>0)||b.heat-a.heat):[]
 arcs.forEach((el,i)=>{
  const e=list[i],key=e?(Math.round((Math.atan2(e.p.x-p.x,p.z-e.p.z)+yaw)*50)/50)+' '+(e.callIn>0?2:Math.round(e.heat*30)/30):''
  if(key===was[i])return
  was[i]=key;el.style.display=e?'':'none';if(!e)return
  const [a,h]=key.split(' ');el.style.setProperty('--turn',a+'rad');el.classList.toggle('call',+h>1);el.lastElementChild.style.strokeDashoffset=100-100*Math.min(1,+h)
 })
}
