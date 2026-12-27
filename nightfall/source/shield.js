import * as T from 'three'
import {mode} from './mode'
import {perk} from './gear'

// An energy shield over the hunter's health. Hits light up a hexagon ripple on
// the side they came from; an empty shield cracks; a sweep shows it recharging.
export const shield={value:100,wait:0,burst:0,sweep:0,duel:false} // duel: against a boss it comes back sooner
const hits=[0,1,2,3].map(()=>new T.Vector4(0,0,0,0))
let next=0
export const uniforms={shieldHits:{value:hits},shieldState:{value:new T.Vector4(0,0,0,0)}}
export function resetShield(){
 Object.assign(shield,{value:perk.shield,wait:0,burst:0,sweep:0});for(const h of hits)h.set(0,0,0,0)
}
// side: screen-space angle of the attacker, 0 ahead, positive to the right.
// Returns [damage that reaches health, whether the shield just broke].
export function absorb(damage,side){
 shield.wait=shield.duel?2.6*mode.boss:mode.wait;shield.sweep=0
 const had=shield.value,taken=Math.min(had,damage)
 shield.value=had-taken
 if(had>0){hits[next].set(Math.sin(side)*.98,Math.cos(side)*.86,1,0);next=(next+1)%hits.length}
 const broke=had>0&&shield.value<=0
 if(broke)shield.burst=1
 return [damage-taken,broke]
}
// Returns true on the frame a recharge starts.
export function tickShield(dt){
 let started=false
 for(const h of hits)if(h.z>0){h.z=Math.max(0,h.z-dt*1.75);h.w+=dt}else h.w=0
 shield.burst=Math.max(0,shield.burst-dt*1.5)
 const waiting=shield.wait>0
 shield.wait=Math.max(0,shield.wait-dt)
 if(!shield.wait&&shield.value<perk.shield){
 if(waiting){started=true;shield.sweep=1}
 shield.value=Math.min(perk.shield,shield.value+(shield.duel?42/mode.boss:mode.rate)*dt)
 }
 shield.sweep=Math.max(0,shield.sweep-dt*1.1)
 uniforms.shieldState.value.set(shield.burst,shield.sweep,shield.value/perk.shield,0)
 return started
}
export const shieldShader=`
 uniform vec4 shieldHits[4];uniform vec4 shieldState;
 vec4 hexCell(vec2 p){
 vec2 r=vec2(1.,1.7320508),h=r*.5,a=mod(p,r)-h,b=mod(p-h,r)-h;
 vec2 g=dot(a,a)<dot(b,b)?a:b;return vec4(g,p-g);
 }
 vec3 shieldGlow(vec2 q,float aspect,float r){
 vec2 p=vec2(q.x*aspect,q.y);
 vec4 cell=hexCell(p*6.5);
 vec2 g=abs(cell.xy);
 float edge=smoothstep(.36,.49,max(dot(g,vec2(.5,.8660254)),g.x));
 vec2 mid=cell.zw/6.5;
 float seed=fract(sin(dot(cell.zw,vec2(12.98,78.23)))*4375.5);
 vec3 col=vec3(0.);
 for(int i=0;i<4;i++){
 vec4 h=shieldHits[i];
 if(h.z<=0.)continue;
 float away=distance(mid,vec2(h.x*aspect,h.y));
 float ring=exp(-pow((away-h.w*3.1)*3.2,2.));
 float glow=exp(-away*1.55);
 col+=vec3(.10,.52,1.)*(glow*(.42+edge*1.5)+ring*edge*.85*exp(-away*.5))*h.z*(.75+.5*seed);
 }
 // Break: the lattice flares, then drops out tile by tile.
 float b=shieldState.x;
 if(b>0.){
 float alive=step(seed,b*1.25);
 col+=vec3(.35,.78,1.)*(edge*1.25+.16)*alive*b*smoothstep(.05,1.1,r);
 col+=vec3(.5,.8,1.)*smoothstep(.86,1.,b)*.5;
 }
 // Recharge: one sweep climbs the screen.
 float s=shieldState.y;
 if(s>0.){
 float line=mix(1.25,-1.25,s);
 col+=vec3(.12,.6,1.)*exp(-pow((mid.y-line)*3.4,2.))*(.1+edge*.8)*smoothstep(.1,.95,r);
 }
 return col*(.12+.72*smoothstep(.2,1.25,r)); // the middle stays clear to aim through
 }`
