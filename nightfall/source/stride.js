// How a person carries themselves: weight that takes a moment to get going and to
// stop, feet that turn before the body follows, eyes and shoulders that turn first.
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x))
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const ahead={x:0,z:0}
export const WALK=1.25,MARCH=1.45,STALK=1.75,JOG=3.1,RUN=4.7
export function settle(e){
 Object.assign(e,{vx:0,vz:0,wx:0,wz:0,turning:0,twist:0,nod:0,glance:0,glanceIn:1+Math.random()*3,glanceAt:0,aimed:false,heading:e.g.rotation.y,face:null})
}
// Asks for a velocity; carry() works out how fast legs can give it to him.
export function want(e,x,z){e.wx=x;e.wz=z}
// Is the way from one point to another clear for a man's shoulders?
export function straight(level,a,b){
 const dx=b.x-a.x,dz=b.z-a.z,n=Math.ceil(Math.hypot(dx,dz)/.3)
 for(let i=1;i<=n;i++){ahead.x=a.x+dx*i/n;ahead.z=a.z+dz*i/n;if(!level.free(ahead))return false}
 return true
}
// Walks a list of corners, cutting across wherever the floor allows and slowing for
// the last step. True once he has arrived.
export function along(e,way,pace,level){
 while(way.length>1&&(Math.hypot(way[0].x-e.p.x,way[0].z-e.p.z)<.35||straight(level,e.p,way[1])))way.shift()
 const n=way[0];if(!n)return true
 const dx=n.x-e.p.x,dz=n.z-e.p.z,d=Math.hypot(dx,dz)
 if(way.length===1&&d<.16){way.shift();return true}
 const v=way.length===1?Math.min(pace,.35+Math.sqrt(2*3.4*d)*.8):pace
 want(e,dx/d*v,dz/d*v);return false
}
// One frame of moving and turning. e.gaze is where he wants to look; e.aimed means the
// weapon is up, so shoulders and rifle go with the eyes.
export function carry(e,dt,ctx){
 // Room for one another: nobody walks through his mate.
 let wx=e.wx,wz=e.wz
 for(const o of ctx.enemies)if(o!==e&&o.hp&&!o.drone&&!o.turret&&!o.dormant){
 const x=e.p.x-o.p.x,z=e.p.z-o.p.z,d=x*x+z*z
 if(d<.81&&d>1e-4){const k=(1-Math.sqrt(d)/.9)*2.2/Math.sqrt(d);wx+=x*k;wz+=z*k;if(wx*x+wz*z<0){wx+=z*k;wz-=x*k}}
 }
 const ax=wx-e.vx,az=wz-e.vz,a=Math.hypot(ax,az),pull=(Math.hypot(wx,wz)<Math.hypot(e.vx,e.vz)?8.5:5.6)*dt
 if(a>pull){e.vx+=ax/a*pull;e.vz+=az/a*pull}else{e.vx=wx;e.vz=wz}
 const x=e.p.x,z=e.p.z;let speed=Math.hypot(e.vx,e.vz)
 if(speed>.02)ctx.move(e.p,e.vx*dt,e.vz*dt)
 // Walls take the speed out of him.
 if(dt>0){const k=Math.min(1,Math.hypot(e.p.x-x,e.p.z-z)/dt/Math.max(speed,.01));if(k<.6){e.vx*=.5+k*.5;e.vz*=.5+k*.5;speed*=.5+k*.5}e.blocked=speed>.02&&k<.35?(e.blocked||0)+dt:0}
 e.travel=Math.hypot(e.p.x-x,e.p.z-z)
 // Eyes wander when there is nothing to look at.
 if((e.glanceIn-=dt)<=0){e.glanceIn=1.1+Math.random()*3.4;e.glanceAt=e.aimed?0:(Math.random()-.5)*(Math.random()<.35?1.9:.8)}
 e.glance+=(e.glanceAt-e.glance)*(1-Math.exp(-dt*3.6))
 // Which way the hips should point
 const going=Math.atan2(e.vx,e.vz),off=wrap(e.gaze-e.heading);let to=e.heading,rate=0
 if(speed>.45){
 const run=speed>2.5
 if(run||!e.aimed)to=going
 else{                                              // weapon up: hips split the difference, or he backs away
 const between=wrap(going-e.gaze),back=Math.abs(between)>2.1
 to=e.gaze+(back?wrap(between+Math.PI)*.5:clamp(between,-1.2,1.2)*.42)
 }
 rate=run?6.5:4.6;e.turning=0
 }else{
 // Standing: the shoulders do small turns, the feet only shuffle round for big ones.
 if(Math.abs(off)>(e.aimed?.62:.85))e.shuffle=true
 if(Math.abs(off)<.08)e.shuffle=false
 if(e.shuffle){to=e.gaze;rate=e.aimed?4.2:2.5}
 }
 const turn=wrap(to-e.heading),step=clamp(turn*(1-Math.exp(-dt*rate)),-rate*.62*dt,rate*.62*dt)
 e.heading=wrap(e.heading+step);e.g.rotation.y=e.heading
 e.turning=speed<=.45?e.turning+((dt>0?step/dt:0)-e.turning)*(1-Math.exp(-dt*9)):0
 const look=clamp(wrap(e.gaze-e.heading)+e.glance,-1.35,1.35)
 e.twist+=(look-e.twist)*(1-Math.exp(-dt*(e.aimed?10:5)))
 // Seen from his own hips: + ahead, + to his left
 const c=Math.cos(e.heading),s=Math.sin(e.heading)
 e.ahead=e.vx*s+e.vz*c;e.across=e.vx*c-e.vz*s
}
