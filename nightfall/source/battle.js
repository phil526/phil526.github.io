import * as T from 'three'
import {V} from './city'
import {roadX} from './route'
import {fly} from './tower'
import {dev} from './dev'
import {trooper,combatAndroid,animateTroop as animate} from './troops'
import {mode} from './mode'
import {recruit,squad,alert,hear,pairUp} from './squad'
import {notice,looks,bodies,torches} from './stealth'
import {record} from './record'
import {enlist,foe} from './foes'
import {resetAndroid,think,turret,resetTurret,watch,trail} from './machines'

// One research floor's fight: who is on it, what they can see and what they do.
const men=[],androids=[],turrets=[]
const eye=new V(),was=new V(),a=new V(),b=new V(),out=new V()
let flowIn=0,calmIn=0
// Fewer of them on an easier setting, always the same ones. Whoever is held back for later still comes.
const onDuty=(post,i,n)=>post[2]==='held'||n<5||Math.floor((i+1)*mode.men+.001)>Math.floor(i*mode.men+.001)
const reuse=(pool,i,make)=>pool[i]??(pool[i]=make())
export function muster(data,level,bots,enemies){
 flowIn=calmIn=0;Object.assign(camp,{t:0,next:6,arm:null})
 for(const e of [...men,...bots,...androids,...turrets])e.g.visible=false
 const join=e=>{level.root.add(e.g);e.g.visible=true;e.stun=0;e.zap=0;e.held=e.extra=false;e.ward?.(0);enemies.push(e)}
 data.guards.filter((post,i)=>onDuty(post,i,data.guards.filter(g=>g[2]!=='held').length)).forEach((post,i)=>{
 const [x,z]=post
 const e=reuse(men,i,()=>Object.assign(trooper(i),{slot:i}))
 e.p.set(x,0,z);e.g.rotation.set(0,0,0);e.body.rotation.set(0,0,0);e.head.visible=e.aura.visible=true;e.pulse.visible=false
 Object.assign(e,{down:0,weight:0,lean:0,duck:0,burst:0,seed:i*2.17,alert:false,phase:i,hp:3*mode.hp,max:3*mode.hp,timer:1,flinch:0,strike:0,power:5,gaze:0})
 recruit(e,i,post);join(e)
 })
 pairUp(enemies.filter(e=>e.duty))
 data.bots.forEach(([x,z],i)=>{
 const e=bots[i]
 if(!e)return
 e.origin=[x,z];e.p.set(x,2.6,z);e.g.rotation.set(0,0,0)
 Object.assign(e,{patrol:!!data.beatDrones&&i>=data.beatDrones,hp:2,max:2,down:0,phase:2.5*i,timer:2+i*.8,flinch:0,bank:0,alert:false,power:6,memory:0,heat:0,callIn:0});join(e)
 })
 arrived=0
 level.cabinets.forEach((c,i)=>{const e=reuse(androids,i,()=>Object.assign(combatAndroid(),{android:true,slot:i}));resetAndroid(e,i,c);e.wakeIn=0;e.power=5;e.memory=e.heat=0;e.found=false;c.unit=e;join(e)})
 ;(data.turrets||[]).forEach(([x,z,y],i)=>{const e=reuse(turrets,i,turret);resetTurret(e,i,x,z,y);e.power=4;join(e)})
 enlist(data.foes,level,enemies)
}
// The vaults beside the lift stay shut until the hunter has his bearings.
let arrived=0
// Calls an android up out of the floor. It turns to face him as it comes.
export function release(e,ctx){
 if(!e.dormant||!e.hp||e.cabinet.called)return
 const {x,z}=e.cabinet,p=ctx.player;e.cabinet.call(Math.atan2(p.x-x,p.z-z))
}
// Hatches part, capsules rise, and what is inside steps out.
function vaults(dt,p,time,ctx){
 for(const v of ctx.level.cabinets){
 const e=v.unit;if(!v.called||!e)continue
 const event=v.tick(dt,time,p,ctx.enemies,ctx.level.fog?.puff)
 if(event==='part'){ctx.sound('serviceDoor',v,.8);ctx.vault(v)}
 if(event==='up')ctx.sound('android',v,.7)
 if(e.dormant&&v.t>=0){e.g.visible=v.lift>-1.8;e.p.y=v.lift+.16;e.g.rotation.y=v.yaw}
 if(event==='open'&&e.hp&&e.dormant){e.dormant=false;e.wake=.6;e.memory=ctx.loud?12:0;ctx.sound('mainDoor',v,.5)}
 if(!v.out&&v.t>2.2&&(!e.hp||Math.hypot(e.p.x-v.x,e.p.z-v.z)>1.12)&&Math.hypot(p.x-v.x,p.z-v.z)>1.1&&v.clear())ctx.level.changed()
 }
}
// The red lights turn and the klaxon sounds on every floor that has them.
function redLights(ctx,hold=12){
 calmIn=Math.max(calmIn,hold)
 if(!ctx.level.alarmed())ctx.level.raise()
}
// The alarm for a set time, whoever has or has not seen him.
export function siren(level,seconds){calmIn=Math.max(calmIn,seconds);level.raise()}
export function raiseAlarm(at,p,ctx){
 const {enemies}=ctx
 if(!ctx.level.alarmed())record.alarms++
 redLights(ctx,14)
 alert(enemies,at,24,p)
 for(const e of enemies)if(e.android&&e.dormant&&Math.hypot(e.p.x-at.x,e.p.z-at.z)<19&&!e.cabinet.called&&!e.wakeIn)e.wakeIn=.5+Math.random()*2.6
}
// A loud noise brings people to where it was heard.
export function noiseAt(at,reach,ctx){
 hear(ctx.enemies,at,reach)
 for(const e of ctx.enemies)if(e.android&&!e.dormant&&e.p.distanceTo(at)<reach)e.memory=Math.max(e.memory,4)
}
const turn=x=>Math.atan2(Math.sin(x),Math.cos(x))
// He cannot sit behind one box all day: stay in one spot too long and somebody lobs a grenade over it.
const camp={t:0,next:6,x:0,z:0,arm:null},goes=new V(),lands=new V()
function flush(dt,p,ctx){
 if(!mode.frag||ctx.level.vault||ctx.level.boss)return
 camp.next-=dt
 if(Math.hypot(p.x-camp.x,p.z-camp.z)>2.6){camp.x=p.x;camp.z=p.z;camp.t=0}
 const near=ctx.enemies.filter(e=>e.duty&&!e.extra&&!e.held&&!e.thrown&&e.hp&&e.g.visible&&e.memory>0&&!(e.stun>0)&&!(e.react>0)&&!e.guard)
 if(near.length&&!ctx.hidden)camp.t+=dt;else camp.t=Math.max(0,camp.t-dt)
 if(camp.arm){
  const e=camp.arm.e;if(!e.hp||e.stun>0){camp.arm=null;return}
  e.signal=Math.max(e.signal||0,.3);if((camp.arm.t-=dt)>0)return
  camp.arm=null;goes.set(e.p.x,1.85+(e.p.y||0),e.p.z);lands.set(p.x+(Math.random()-.5)*1.5,ctx.floorAt(p.x,p.z),p.z+(Math.random()-.5)*1.5);ctx.lob(goes,lands);return
 }
 if(camp.t<3.6||camp.next>0)return
 // Whoever has a way to get it over there: nothing between them above head height.
 const e=near.filter(e=>{const d=Math.hypot(e.p.x-p.x,e.p.z-p.z);return d>6&&d<21&&ctx.clear(goes.set(e.p.x,2.25,e.p.z),lands.set(p.x,2.3,p.z))}).sort((a,b)=>a.p.distanceTo(p)-b.p.distanceTo(p))[0]
 if(!e){camp.next=.5;return}
 camp.arm={e,t:.75};camp.next=mode.frag*(.8+.5*Math.random());camp.t=0;ctx.warn(e)
}
export function battle(world,p,time,ctx){
 const {level,clear,move,enemies,hidden,floorAt}=ctx
 let dt=world
 arrived=ctx.sheltered?0:arrived+dt
 if((flowIn-=dt)<=0){flowIn=.22;level.flow(p)}
 if(level.alarmed()&&(calmIn-=dt)<=0)level.calm()
 const hooks={time,slam:ctx.slam,hunting:e=>!hidden&&e.memory>0}
 vaults(dt,p,time,ctx)
 flush(world,p,ctx)
 ctx.loud=level.alarmed()||enemies.some(e=>e.hp&&!e.held&&e.memory>0&&!(e.callIn>0))
 // Somebody has got it out over the radio: the lights go red and those near him come.
 ctx.call=e=>{ctx.sound(e.drone?'droneAlert':'hostile',e.p,1.1);if(!level.alarmed())record.alarms++;redLights(ctx);alert(enemies,e.p,level.hall>6?11:14,p)}
 bodies(world,enemies,clear,(e,b)=>{ctx.say('RADIO  //  Man down! Find him!',2.8);ctx.sound('hostile',e.p,1.1);record.alarms++;redLights(ctx);for(const o of enemies)if(o.duty&&o.hp&&!o.held&&!(o.memory>0)&&o.p.distanceTo(e.p)<26){o.heat=Math.max(o.heat,.5);o.heard={x:b.p.x+(Math.random()-.5)*8,z:b.p.z+(Math.random()-.5)*8,left:14,wait:.4+Math.random()};o.way=null}})
 torches(enemies,level)
 ctx.fodder=enemies.filter(e=>e.android&&e.hp&&!e.dormant)
 for(const e of enemies){
 if(e.boss||e.extra||e.thrown||e.held)continue
 dt=e.hp?world*dev.foeSpeed:world
 // Whoever is shut away behind a bulkhead waits, unseen and undrawn.
 if(level.split&&!e.dormant&&!(e.drone&&!e.hp)){const cut=level.split(e.p,p);e.g.visible=!cut;if(cut){if(e.drone)ctx.hum(e,dt,false);continue}}
 if(!e.hp){
 if(e.foe)foe(e,p,false,dt,ctx,time,animate)
 else if(e.turret)watch(e,p,time,dt,true,clear,floorAt,ctx.reach)
 else if(e.drone){
 ctx.hum(e,dt,false);if(!e.g.visible)continue
 e.p.y=Math.max(.16,e.p.y-dt*5);e.g.rotation.z+=dt*9
 if(e.p.y<=.16){e.g.visible=false;ctx.crash(e)}
 }else if(e.settle!==1){e.down=Math.min(1,e.down+dt/1.05);animate(e,dt,0,time);if(e.down>=1&&(e.settle=(e.settle||0)+dt)>.5)e.settle=1}
 continue
 }
 const d=p.distanceTo(e.p)
 if(dev.freeze){e.flinch=0;e.alert=false;if(level.sight&&!e.dormant)e.g.visible=d<46;if(e.drone)ctx.hum(e,dt,false);continue}
 e.settle=0;e.blink=Math.max(0,(e.blink||0)-dt)
 if(e.turret){
 const event=watch(e,p,time,dt,hidden,clear,floorAt,ctx.reach)
 if(event==='lock'){ctx.sound('sentryLock',e.p,1);raiseAlarm(e.p,p,ctx)}
 if(event==='fire')ctx.fire(e,.5)
 if(e.lock)calmIn=Math.max(calmIn,8)
 continue
 }
 if(e.drone){
 // It scans the room in a slow circle until its light falls on him, then takes a moment to send it.
 let seen=!hidden&&d<(e.memory?22:17)&&(e.memory>0||e.patrol||looks(e,p,d,.5))&&clear(e.p,p)
 if(!e.memory&&!e.patrol)seen=notice(e,seen,d,dt,p)
 if(seen&&!e.memory){ctx.spotted?.(e);e.callIn=ctx.loud?.01:1;e.timer=Math.max(e.timer,.9)}
 if(e.callIn>0&&(e.callIn-=dt)<=0){e.callIn=0;ctx.call(e)}
 e.memory=seen?6:Math.max(0,e.memory-dt)
 // Drones close in along the hall, then dart about in front of him.
 if(e.patrol){
 // Street drones fly up and down the road over the crowd.
 const [side,center]=e.origin,phase=time*.54+e.phase+2.4,z=center+7*Math.sin(phase),x=roadX(z)+side*(3.8+.72*Math.sin(phase*2.3))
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
 const facing=Math.abs(turn(Math.atan2(p.x-e.p.x,p.z-e.p.z)-e.g.rotation.y-(e.twist||0)))
 const aware=e.memory>0
 let visible=!hidden&&!(e.stun>0)&&d<(level.sight||(e.foe==='sniper'&&aware?46:27))&&(aware||(e.duty?looks(e,p,d):facing<1.15||d<2.4))&&clear(eye,p)
 was.copy(e.p)
 if(level.sight){e.g.visible=d<46;if(!e.g.visible)continue}
 if(e.duty&&!aware){
 // He has not been made out yet. It takes a moment, and that moment is his.
 const before=e.heat;visible=notice(e,visible,d,dt,p)
 if(before<.02&&e.heat>.02)ctx.curious?.(e)
 if(visible)ctx.spotted?.(e)
 }else if(e.duty&&level.alarmed()&&visible)redLights(ctx)
 if(e.foe){
 if(visible&&!e.duty&&e.foe==='husk')e.memory=9
 foe(e,p,visible,dt,ctx,time,animate);continue
 }
 if(e.android){
 if(e.dormant){
 if(!e.cabinet.called){if(arrived>1.5&&(e.wakeIn>0&&(e.wakeIn-=dt)<=0||!hidden&&Math.hypot(p.x-e.cabinet.x,p.z-e.cabinet.z)<(ctx.loud?7.2:2.2)&&clear(eye.set(e.cabinet.x,1.6,e.cabinet.z),p)))release(e,ctx)}
 else if(e.g.visible)animate(e,dt,0,time)
 continue
 }
 if(!e.memory&&!ctx.loud)visible=notice(e,visible,d,dt,p)
 if(visible&&!e.memory||e.wake>0&&!e.called){e.called=true;ctx.spotted?.(e);if(visible)redLights(ctx)}
 e.memory=visible?9:Math.max(0,e.memory-dt)
 const swing=e.strike>0,travel=think(e,p,visible,dt,level,move,hooks),fast=travel/dt>5
 if(!swing&&e.strike>0)ctx.sound('droidSwing',e.p,.9)
 // Steel feet, one stride at a time
 if((e.stride=(e.stride||0)+travel)>(fast?1.25:.78)){e.stride=0;if(d<19)ctx.sound('droidStep',e.p,fast?.62:.42)}
 if(fast){
 trail(a.set(was.x,1.72,was.z),b.set(e.p.x,1.72,e.p.z),0xff2412,.05,.035,.34)
 trail(a.setY(1.1),b.setY(1.1),0xff5a2a,.03,.03,.26)
 }
 face(e,!hidden&&e.memory?Math.atan2(p.x-e.p.x,p.z-e.p.z):e.g.rotation.y+.6*dt*Math.sin(time*.7+e.seed),dt,11)
 e.burst=T.MathUtils.damp(e.burst,fast?1:0,9,dt);e.alert=visible
 animate(e,dt,travel,time)
 if(!e.rusher&&visible&&!(e.wake>0)&&e.flinch<=0){
 // Its rifle can be heard charging just before the first shot of a pair.
 if(e.timer>.42&&e.timer-dt<=.42)ctx.sound('droidCharge',e.p,.5)
 if((e.timer-=dt)>0)continue
 e.salvo=(e.salvo||0)+1;e.timer=e.salvo%2?.16:(1.7+Math.random()*.6)/mode.tempo;ctx.fire(e,.5);e.blink=.1
 }
 continue
 }
 if(e.flinch>0)e.flinch-=dt
 const shot=squad(e,p,visible,dt,ctx)
 e.alert=visible&&!e.want
 if(!(e.stun>0))e.duck=T.MathUtils.damp(e.duck,e.want,6.5,dt)
 animate(e,dt,e.travel,time)
 if(shot&&d>1){ctx.fire(e,.5*e.wild);e.blink=.1}
 }
}
function face(e,look,dt,rate){e.g.rotation.y+=turn(look-e.g.rotation.y)*(1-Math.exp(-dt*rate))}
