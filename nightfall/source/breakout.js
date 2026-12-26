import {V} from './city'

// The way out of the laboratory, room by room: what opens which door, where to go next and what the
// screen says. The rooms themselves are in facility.js. For now this is the walk-through: every
// room is there and every door, lever and shutter works, and nobody is in them yet.
export const FIRST=8,LAST=12
const near=(p,x,z,r)=>Math.hypot(p.x-x,p.z-z)<r
let level,floor,did,timer
// Called as he arrives. Returns where he stands: x, z and which way he looks.
export function arrive(l,n){
 level=l;floor=n;did={};timer=0;if(l.grid)l.grid.open=true
 return Object.values(l.start)[0]
}
const names={8:p=>p.z>-23?['Airlock',0,-25]:level.brace.alive?['Take the door off its rails',0,-36.8]:p.z>-65?['Recovery ward',0,-67]:p.z>-97?['Stairs',0,-99]:['Gene lab',0,-114],
 9:p=>p.z>-42?['Evidence store',0,-45]:['Evidence store',0,-58],
 10:p=>!did.gear?['Get your own gear back',0,-7]:p.z>-12.5?['Hall of tanks',0,-15]:['The Source',0,-68.6],
 11:p=>{if(!level.gates.out.locked)return ['Freight ramp',0,p.z>-40?-43:-85];const r=level.grid.next;return r?['Cut the power '+(level.grid.on+1)+' / '+level.grid.total,r.x,r.z]:['Freight ramp',0,-43]},
 12:p=>p.z>-32?['Blast door',0,-35]:['The city',0,-46]}
// His own gun is in the evidence store; before that his hands are empty.
export const armed=()=>floor>10||!!did?.gear
export const goal=p=>{const [label,x,z]=names[floor](p);return [x,z,label]}
// What the use key would do from here: the words on the button and what follows.
function offer(p){
 if(floor===8&&level.brace.alive&&near(p,0,-38,3.2)&&p.z>-38)return ['Punch the door','door']
 if(floor===10&&!did.gear&&near(p,0,-8.4,2.5))return ['Take your gear','gear']
 if(floor===11&&level.gates.out.locked&&level.grid.near(p))return ['Pull the lever','lever']
 if(floor===12&&timer>4)return ['End the walk-through','end']
 return null
}
// ctx: use, time, low (crouched or sliding), sound(key,at,gain), say(text), kick(n), leave(to), end()
export function tick(dt,p,ctx){
 const {gates}=level
 for(const d of level.doors){const e=d.tick(dt,p);if(e==='start')ctx.sound('serviceDoor',new V(d.x,1,d.z),.7);if(e==='pass')level.changed()}
 if(floor===8){
 level.brace.tick(dt)
 if(gates.ward.locked&&p.z<-56){gates.ward.locked=false;ctx.say('LOCK RELEASED')}
 }
 if(floor===10&&did.gear&&gates.store.locked){gates.store.locked=false;ctx.say('GEAR RECOVERED  //  DOOR OPEN')}
 if(floor===11){
 level.grid.tick(dt,ctx.time);level.source.tick(ctx.time,dt)
 if(level.grid.on===level.grid.total&&gates.out.locked){if((timer+=dt)>1.6){gates.out.locked=false;ctx.say('SOURCE SHUT DOWN  //  RAMP OPEN',3.5)}}
 // Each shutter starts to fall as he comes up to it, and stops low enough to need a slide or a crouch
 level.drop.shutters.forEach((q,i)=>{if(!did['s'+i]&&p.z<q.z+9&&p.z>q.z){did['s'+i]=1;ctx.sound('blastDoor',new V(0,q.y+2,q.z),.7);if(!i)ctx.say('SHUTTERS FALLING  //  SLIDE UNDER',3)}
 if(did['s'+i])q.set(Math.min(1,q.down+dt/1.3),ctx.low||Math.abs(p.z-q.z)<.7)})
 }
 if(floor===12){
 if(!level.blast.want&&p.z<-14){level.blast.want=1;ctx.sound('blastDoor',new V(0,3,-36),1);ctx.say('BLAST DOOR OPENING',3)}
 if(level.blast.tick(dt))level.changed()
 if(did.outside)timer+=dt
 if(!did.outside&&p.z<-42){did.outside=true;ctx.say('NEO TOKYO  //  2149',5)}
 }
 const now=offer(p)
 if(now&&ctx.use){
 if(now[1]==='door'&&level.brace.hit(p)){level.changed();ctx.sound('blastDoor',new V(0,1.5,-38),.8);ctx.kick(1.2);ctx.say('ALARM  //  SUBJECT K IS LOOSE',3);level.raise()}
 else if(now[1]==='gear')did.gear=true
 else if(now[1]==='lever'){const r=level.grid.near(p);level.grid.throw(r);ctx.sound('liftButton',new V(r.x,1.4,r.z),1);ctx.kick(.8);level.source.power=1-level.grid.on/level.grid.total;ctx.say('POWER CUT '+level.grid.on+' / '+level.grid.total,3)}
 else if(now[1]==='end'){ctx.end();return ''}
 }
 if(level.to&&p.z<level.leave){ctx.leave(level.to);return ''}
 return offer(p)?.[0]||''
}
