import * as T from 'three'
import {V} from './city'
import {roadX} from './route'
import {fly} from './tower'
import {trooper,combatAndroid,animateTroop as animate} from './troops'
import {recruit,squad,alert,hear,notice,pairUp} from './squad'
import {resetAndroid,think,turret,resetTurret,watch,trail} from './machines'

// One research floor's fight: who is on it, what they can see and what they do.
const men=[],androids=[],turrets=[]
const eye=new V(),was=new V(),a=new V(),b=new V(),out=new V()
let flowIn=0,calmIn=0
const reuse=(pool,i,make)=>pool[i]??(pool[i]=make())
export function muster(data,level,bots,enemies){
 flowIn=calmIn=0
 for(const e of [...men,...bots,...androids,...turrets])e.g.visible=false
 const join=e=>{level.root.add(e.g);e.g.visible=true;e.stun=0;e.zap=0;enemies.push(e)}
 data.guards.forEach((post,i)=>{
 const [x,z]=post
 const e=reuse(men,i,()=>Object.assign(trooper(i),{slot:i}))
 e.p.set(x,0,z);e.g.rotation.set(0,0,0);e.body.rotation.set(0,0,0);e.head.visible=e.aura.visible=true;e.pulse.visible=false
 Object.assign(e,{down:0,weight:0,lean:0,duck:0,burst:0,seed:i*2.17,alert:false,phase:i,hp:3,max:3,timer:1,flinch:0,strike:0,power:5,gaze:0})
 recruit(e,i,post);join(e)
 })
 pairUp(enemies.filter(e=>e.duty))
 data.bots.forEach(([x,z],i)=>{
 const e=bots[i]
 if(!e)return
 e.origin=[x,z];e.p.set(x,2.6,z);e.g.rotation.set(0,0,0)
 Object.assign(e,{patrol:!!data.beatDrones&&i>=data.beatDrones,hp:2,max:2,down:0,phase:2.5*i,timer:2+i*.8,flinch:0,bank:0,alert:false,power:6,memory:0});join(e)
 })
 arrived=0
 level.cabinets.forEach((c,i)=>{const e=reuse(androids,i,()=>Object.assign(combatAndroid(),{android:true,slot:i}));resetAndroid(e,i,c);e.wakeIn=0;e.power=5;e.memory=0;c.unit=e;join(e)})
 ;(data.turrets||[]).forEach(([x,z],i)=>{const e=reuse(turrets,i,turret);resetTurret(e,i,x,z);e.power=4;join(e)})
}
// The cabinets beside the lift stay shut until the hunter has his bearings.
let arrived=0
// Opens a cabinet: the front glass goes and the machine steps out.
export function release(e,ctx){
 if(!e.dormant||!e.hp)return
 e.dormant=false;e.wake=.62;e.memory=12;e.cabinet.aura.visible=false
 const pane=e.cabinet.box.glass.find(g=>g.alive)
 if(pane)ctx.level.glass.smash(pane,out.set(-Math.sign(e.cabinet.x),0,0),1.2)
 ctx.sound('android',e.p,.8)
}
export function raiseAlarm(at,p,ctx){
 const {level,enemies}=ctx
 calmIn=14
 if(!level.alarmed()){level.raise();ctx.klaxon()}
 alert(enemies,at,24,p)
 for(const e of enemies)if(e.android&&e.dormant&&e.p.distanceTo(at)<19&&!e.wakeIn)e.wakeIn=.5+Math.random()*2.6
}
// A loud noise brings people to where it was heard.
export function noiseAt(at,reach,ctx){
 hear(ctx.enemies,at,reach)
 for(const e of ctx.enemies)if(e.android&&!e.dormant&&e.p.distanceTo(at)<reach)e.memory=Math.max(e.memory,4)
}
const turn=x=>Math.atan2(Math.sin(x),Math.cos(x))
export function battle(dt,p,time,ctx){
 const {level,clear,move,enemies,hidden,floorAt}=ctx
 arrived=ctx.sheltered?0:arrived+dt
 if((flowIn-=dt)<=0){flowIn=.22;level.flow(p)}
 if(level.alarmed()&&(calmIn-=dt)<=0)level.calm()
 const hooks={time,slam:ctx.slam,hunting:e=>!hidden&&e.memory>0}
 ctx.fodder=enemies.filter(e=>e.android&&e.hp&&!e.dormant)
 for(const e of enemies){
 if(!e.hp){
 if(e.turret)watch(e,p,time,dt,true,clear,floorAt,ctx.reach)
 else if(e.drone){
 ctx.hum(e,dt,false);if(!e.g.visible)continue
 e.p.y=Math.max(.16,e.p.y-dt*5);e.g.rotation.z+=dt*9
 if(e.p.y<=.16){e.g.visible=false;ctx.crash(e)}
 }else if(e.settle!==1){e.down=Math.min(1,e.down+dt/1.05);animate(e,dt,0,time);if(e.down>=1&&(e.settle=(e.settle||0)+dt)>.5)e.settle=1}
 continue
 }
 const d=p.distanceTo(e.p);e.settle=0;e.blink=Math.max(0,(e.blink||0)-dt)
 if(e.turret){
 const event=watch(e,p,time,dt,hidden,clear,floorAt,ctx.reach)
 if(event==='lock'){ctx.sound('turret',e.p,.75);raiseAlarm(e.p,p,ctx)}
 if(event==='fire')ctx.fire(e,.5)
 if(e.lock)calmIn=Math.max(calmIn,8)
 continue
 }
 if(e.drone){
 const seen=!hidden&&d<22&&clear(e.p,p)
 e.memory=seen?6:Math.max(0,e.memory-dt)
 // Drones close in along the hall, then dart about in front of him.
 if(e.patrol){
 // Street drones fly up and down the road over the crowd.
 const [side,center]=e.origin,phase=time*.54+e.phase+2.4,z=center+7*Math.sin(phase),x=roadX(z)+side*(2.98+.58*Math.sin(phase*2.3))
 e.bank=T.MathUtils.damp(e.bank,T.MathUtils.clamp((e.p.x-x)*.17,-.37,.37),8,dt);e.p.set(x,3.07+.21*Math.cos(phase*3),z);e.g.visible=d<40
 }
 else if(e.memory&&d>8.5){const k=dt*3.4/d;e.origin[0]+=T.MathUtils.clamp(p.x-e.origin[0],-1,1)*k*2;e.origin[1]+=(p.z-e.p.z)*k}
 const dart=time*1.75+e.phase,lastX=e.p.x,wide=(level.hall||6.6)-3
 const hover=T.MathUtils.clamp(e.origin[0],-wide,wide)+1.5*Math.tanh(1.9*Math.sin(dart))
 if(!e.patrol)move(e.p,(hover-e.p.x)*dt*4,(e.origin[1]+.8*Math.cos(dart*.83)-e.p.z)*dt*4,true)
 if(!e.patrol)e.bank=T.MathUtils.damp(e.bank,(lastX-e.p.x)/dt*.16,9,dt)
 e.alert=seen
 if(Math.abs(e.p.x-lastX)>dt*3.4)trail(was.set(lastX,e.p.y,e.p.z),e.p,0xff4218,.03,.03,.22)
 // Nothing to look at: it scans the room.
 fly(e,e.memory?p:out.set(e.p.x+Math.sin(time*.5+e.phase)*4,0,e.p.z+Math.cos(time*.5+e.phase)*4),time,dt,seen);ctx.hum(e,dt,d<30)
 if(seen&&e.flinch<=0&&(e.timer-=dt)<=0){ctx.fire(e,.35);e.timer=2.7}
 continue
 }
 eye.set(e.p.x,1.6-e.duck,e.p.z)
 const facing=Math.abs(turn(Math.atan2(p.x-e.p.x,p.z-e.p.z)-e.g.rotation.y))
 const aware=e.memory>0
 let visible=!hidden&&!(e.stun>0)&&d<(level.sight||27)&&(aware||facing<1.15||d<2.4)&&clear(eye,p)
 was.copy(e.p)
 if(level.sight){e.g.visible=d<46;if(!e.g.visible)continue}
 if(e.duty&&!aware){
 // He has not been made out yet. It takes a moment, and that moment is his.
 const before=e.heat;visible=notice(e,visible,d,dt,p)
 if(before<.02&&e.heat>.02)ctx.curious?.(e)
 if(visible)ctx.spotted?.(e)
 }
 if(e.android){
 if(e.dormant){
 if(arrived>1.5&&(e.wakeIn>0&&(e.wakeIn-=dt)<=0||visible&&d<8.5))release(e,ctx)
 else{e.head.rotation.y=.12*Math.sin(time*.6+e.seed);e.aura.scale.setScalar(.1+.05*Math.sin(time*2+e.seed));continue}
 }
 e.memory=visible?9:Math.max(0,e.memory-dt)
 const travel=think(e,p,visible,dt,level,move,hooks),fast=travel/dt>5
 if(fast){
 trail(a.set(was.x,1.72,was.z),b.set(e.p.x,1.72,e.p.z),0xff2412,.05,.035,.34)
 trail(a.setY(1.1),b.setY(1.1),0xff5a2a,.03,.03,.26)
 }
 face(e,!hidden&&e.memory?Math.atan2(p.x-e.p.x,p.z-e.p.z):e.g.rotation.y+.6*dt*Math.sin(time*.7+e.seed),dt,11)
 e.burst=T.MathUtils.damp(e.burst,fast?1:0,9,dt);e.alert=visible
 animate(e,dt,travel,time)
 if(!e.rusher&&visible&&!(e.wake>0)&&e.flinch<=0&&(e.timer-=dt)<=0){
 e.salvo=(e.salvo||0)+1;e.timer=e.salvo%2?.16:1.7+Math.random()*.6;ctx.fire(e,.5);e.blink=.1
 }
 continue
 }
 const shot=squad(e,p,visible,dt,ctx)
 e.alert=visible&&!e.want
 if(!(e.stun>0)){
 e.duck=T.MathUtils.damp(e.duck,e.want,10,dt)
 e.burst=T.MathUtils.damp(e.burst,e.sprinting?1:0,9,dt)
 face(e,e.gaze,dt,9)
 const side=((e.p.x-was.x)*Math.cos(e.g.rotation.y)-(e.p.z-was.z)*Math.sin(e.g.rotation.y))/dt
 e.lean=T.MathUtils.damp(e.lean,T.MathUtils.clamp(side*.22,-1,1),11,dt)
 }
 animate(e,dt,e.travel,time)
 if(shot&&d>1){ctx.fire(e,.55);e.blink=.1}
 }
}
function face(e,look,dt,rate){e.g.rotation.y+=turn(look-e.g.rotation.y)*(1-Math.exp(-dt*rate))}
