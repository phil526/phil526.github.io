import * as T from 'three'

// The hunter's cybernetic legs: momentum, a burst dash, a slide out of a sprint
// and a jump with one thruster boost in the air.
const {damp}=T.MathUtils
export const drive={vx:0,vz:0,vy:0,feet:0,ground:0,air:false,dash:0,slide:0,charges:2,land:0,boosted:false,coyote:0,speed:0}
const d=drive
let refill=0,dirX=0,dirZ=-1
const DASH=.17,SLIDE=.85,REFILL=1.35
export function resetDrive(){
 Object.assign(d,{vx:0,vz:0,vy:0,feet:0,ground:0,air:false,dash:0,slide:0,charges:2,land:0,boosted:false,coyote:0,speed:0});refill=0
}
// Dash where the stick points, or straight ahead when it rests.
export function dash(wx,wz,yaw){
 if(!d.charges||d.dash>0)return false
 const n=Math.hypot(wx,wz)
 if(n>.2){dirX=wx/n;dirZ=wz/n}else{dirX=-Math.sin(yaw);dirZ=-Math.cos(yaw)}
 d.charges--;d.dash=DASH;d.slide=0
 return true
}
export function slide(){
 const v=Math.hypot(d.vx,d.vz)
 if(d.air||d.slide>0||v<8.2)return false
 dirX=d.vx/v;dirZ=d.vz/v;d.slide=SLIDE
 d.vx=dirX*Math.max(v,15.5);d.vz=dirZ*Math.max(v,15.5)
 return true
}
// Returns 1 for a jump, 2 for the boosted second jump, 0 when neither can happen.
export function jump(yaw){
 if(!d.air||d.coyote>0){d.vy=5.7;d.air=true;d.coyote=0;d.boosted=false;d.slide=0;return 1}
 if(d.boosted)return 0
 d.boosted=true;d.vy=6.3
 const v=Math.hypot(d.vx,d.vz)
 if(v>1){d.vx+=d.vx/v*3.2;d.vz+=d.vz/v*3.2}
 return 2
}
// Height of the solid surface under the feet: the floor, or the top of a crate or desk.
function groundAt(p,walls,floorAt){
 let h=floorAt(p.x,p.z)
 for(const w of walls)if(w.max.y<=d.feet+.32&&w.max.y>h&&p.x>w.min.x-.22&&p.x<w.max.x+.22&&p.z>w.min.z-.22&&p.z<w.max.z+.22)h=w.max.y
 return h
}
const probe=new T.Vector3(),ahead=new T.Vector3()
// floorAt gives the height of ramps and stairs; crash breaks glass in the way of a fast body.
export function advance(dt,p,wx,wz,top,walls,canStand,floorAt,crash){
 const n=Math.max(1,Math.hypot(wx,wz)),tx=wx/n*top,tz=wz/n*top
 refill=d.charges<2?refill+dt:0
 if(refill>=REFILL){refill=0;d.charges++}
 if(d.dash>0){
 d.dash-=dt;d.vx=dirX*25;d.vz=dirZ*25;d.vy=Math.max(d.vy,0)
 if(d.dash<=0){d.dash=0;d.vx=dirX*13;d.vz=dirZ*13}
 }else if(d.slide>0){
 d.slide-=dt
 d.vx=damp(d.vx,dirX*6+tx*.25,1.6,dt);d.vz=damp(d.vz,dirZ*6+tz*.25,1.6,dt)
 }else{
 const rate=d.air?2.2:tx||tz?13:8.5
 d.vx=damp(d.vx,tx,rate,dt);d.vz=damp(d.vz,tz,rate,dt)
 }
 // Small steps stop a dash from crossing a thin wall inside one slow frame.
 const pace=Math.hypot(d.vx,d.vz)
 if(pace>8.5)crash(probe.set(p.x,d.feet+1,p.z),ahead.set(d.vx/pace,0,d.vz/pace),.62+pace*dt)
 const steps=Math.max(1,Math.ceil(Math.hypot(d.vx,d.vz)*dt/.14))
 for(let i=0;i<steps;i++)for(const [axis,key] of [['x','vx'],['z','vz']]){
 const old=p[axis];p[axis]+=d[key]*dt/steps
 if(!canStand(probe.set(p.x,d.feet+.5,p.z),.38)){p[axis]=old;d[key]=0}
 }
 d.ground=groundAt(p,walls,floorAt)
 d.coyote=Math.max(0,d.coyote-dt);d.land=damp(d.land,0,9,dt)
 if(!d.air&&d.feet>d.ground+.34){d.air=true;d.vy=0;d.boosted=false;d.coyote=.11}
 if(d.air){
 d.vy-=15.5*dt;d.feet+=d.vy*dt
 const cap=floorAt(p.x,p.z)+2.35
 if(d.feet>cap){d.feet=cap;d.vy=Math.min(0,d.vy)}
 if(d.feet<=d.ground&&d.vy<=0){d.land=Math.min(1,-d.vy/8);d.feet=d.ground;d.vy=0;d.air=false}
 }else d.feet=d.ground
 d.speed=Math.hypot(d.vx,d.vz)
}
