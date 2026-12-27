import {saves} from './dev'
import {V} from './city'
import {capture,clearCaptors,disarm,standing,tickCaptors} from './capture'
import {release,siren} from './battle'
import {burst,fork} from './sparks'
import {direct,present,utter} from './staff'
import {IMPACT} from './bare'
import {HATCH} from './facility'
import {breathe,hush} from './sound'
import * as journey from './journey'
import {torches} from './stealth'

// The way out of the laboratory, room by room: who comes when, what opens which door, where to go next
// and what the screen says. The rooms are in facility.js, who is in them in tower.js, and how the
// soldiers with the stun prods fight in capture.js.
export const FIRST=8
const near=(p,x,z,r)=>Math.hypot(p.x-x,p.z-z)<r
let level,floor=0,boss=null,did={},t=0,foes=[],hands='own',film=null,left=0
// What he has on him: 'none', 'army' (what he took from the soldiers) or 'own'.
export const gear=()=>hands
// Every place he can carry on from: which floor, and which start on it.
export const PLACES={wake:[8,'wake','The tank'],airlock:[8,'airlock','Airlock'],genes:[9,'','Gene lab'],store:[10,'','Evidence store'],source:[11,'','The Source'],hangar:[12,'','Hangar'],...journey.PLACES}
export const gifted=()=>floor>11
const KEY='nightfall.lab'
export const saved=()=>{try{const c=JSON.parse(saves.get(KEY));if(c?.v===1&&PLACES[c.at])return c}catch{}return null}
export const forget=()=>saves.remove(KEY)
let life=100
// What journey.js may see and do of this
const st={get level(){return level},get did(){return did},get foes(){return foes},get left(){return left},get t(){return t},keep:at=>keep(at),send:(...a)=>send(...a)}
const keep=at=>saves.set(KEY,JSON.stringify({v:1,at,life}))
// Called as he arrives. Returns where he stands: x, z and which way he looks.
export function arrive(l,n,enemies,at){
 journey.clear(st);torches(enemies,null);level=l;floor=n;did={};t=0;film=null;breathe(false);l.tank?.reset(!at||at==='wake');clearCaptors()
 hands=n>10?'own':n>8?'army':'none'
 foes=enemies.filter(e=>e.duty==='held');for(const e of foes){e.held=true;e.g.visible=false}
 for(const e of enemies)if(e.duty)disarm(e)
 if(l.grid)l.grid.open=true
 const [place,[,spot]]=Object.entries(PLACES).find(([k,[f,s]])=>f===n&&(!at||k===at));keep(place)
 // The talk is worth hearing once. After that it starts where they drain the tank.
 if(place==='wake'){film={again:heard,t:heard?SECOND:0,act:'under',blow:null,glow:0,flash:0,wet:1,off:0,burst:false,beep:1};film.from=film.t}
 if(place==='airlock'){did.out=true;siren(l,30)}
 return l.start[spot]
}
// ---------------------------------------------------------------- waking up
// While the film runs he floats in the tank: main.js holds the camera where eyes() says, bare.js moves his
// hands and mask.js has the mask. The doctors write him down as asleep and walk on by. Then his hands move,
// the readings over their heads run away, and they come back to the glass. He has to break it himself.
//  when, line, what the speaker does meanwhile
const LINES=[[.5,'okoro7','tablet'],[6.9,'ishii9','patrol'],[10.7,'okoro1','tablet'],[14,'okoro8','point'],[17.4,'ishii1'],[22.1,'mori1','folded'],[25.9,'ishii2','tablet'],[30.4,'mori3'],[35.6,'okoro2','point']]
// What they do, and when
const HIM=new V(0,1.62,-7.15)
const CUES=[[0,'okoro',{clip:'tablet'}],[0,'mori',{way:[[1.9,-13.9]],look:2.7,clip:'folded',at:true}],[0,'ishii',{way:[[-4.7,-11]],look:1.3,clip:'tablet',at:true}],[0,'voss',{way:[[5.6,-12.4]],look:-1.5,clip:'tablet',at:true}],
 [2.4,'voss',{way:[[1,-12.7],[-3.3,-12]],v:1.15,look:.3}],[3.4,'okoro',{gaze:HIM}],[5.6,'okoro',{gaze:null}],
 [4,'ishii',{way:[[-1.9,-10.2],[.2,-10],[1.06,-8.85]],v:1.2,look:-.62,clip:'tablet'}],[5.4,'ishii',{gaze:HIM}],[9.4,'ishii',{gaze:null}],
 [10.6,'okoro',{gaze:HIM}],[11,'ishii',{gaze:HIM}],[11.2,'voss',{gaze:HIM,clip:'idle',look:.6}],[11.3,'mori',{way:[[1,-11.8],[.1,-9.5]],v:1.8,look:0,gaze:HIM,clip:'stand'}],[13.9,'okoro',{clip:null}],[17,'ishii',{clip:'idle'}]]
// READY: his palms are on the glass. After it breaks: WET until the tank has emptied, then he steps out, and OUT ends it.
const READY=12.5,WET=1.35,OUT=5.3,SECOND=9.7
let heard=false
export const scene=()=>film
const ease=k=>{k=Math.min(1,Math.max(0,k));return k*k*(3-2*k)}
// Three blows: one hand, the other, then both. Returns whether the press was for the glass.
export function strike(){
 if(!film)return false
 if(film.act==='under'&&film.t>READY&&(!film.blow||film.blow.t>.42))film.blow={n:(film.blow?.n||0)+1,t:0,landed:false}
 return true
}
function land(n,p,ctx){
 const at=new V([0,.15,-.15,0][n],1.62,-8);ctx.sound('tankHit',at,n<3?1:.8);ctx.kick([0,.9,1.2,1.9][n]);film.flash=1;film.burst=true
 burst(at,new V(0,.2,-1),6+n*6,3,0xbfffe6)
 if(n<3){
 level.tank.crack(n)
 if(n===1){hush();utter('ishii10',ctx,{clip:null,tone:1300});direct('okoro',{way:[[-1.7,-9.9]],back:true,v:1.2,look:.5,clip:'look'});direct('ishii',{way:[[1.5,-9.8]],back:true,v:1.3,look:-.5,clip:'look'})}
 else direct('mori',{way:[[.3,-10.7]],back:true,v:1.1,look:0,clip:'look'})
 return
 }
 // Through. The glass goes first, then everything that was behind it.
 film.act='out';film.t=0;did.out=true;hush();level.tank.burst();level.glass.spray({x:0,y:1.72,z:-7.94,w:1.9,h:2.5},new V(0,0,-1),1.15,70)
 ctx.sound('glass',at,1.1);ctx.sound('tankFlood',at,1.2);for(let i=0;i<3;i++)burst(at,new V((i-1)*.5,.15,-1).normalize(),30,5.5,0xbfffe6);siren(level,26);ctx.say('ALARM  //  SUBJECT K IS AWAKE',2)
}
function waking(dt,p,ctx){
 // His eyes stay shut until there is somebody to see
 if(film.t===film.from&&!film.set){for(const [at,who,o] of CUES)if(at<=film.from)direct(who,{...o,at:true});film.set=true}
 if(film.t===film.from&&!present()&&(film.wait=(film.wait||0)+dt)<8)return
 const before=film.t;film.t+=dt;film.flash=Math.max(0,film.flash-dt*3)
 const under=film.act==='under';film.glow+=((under?film.blow&&film.blow.t<.34?.85:0:film.t<.3?.7:0)-film.glow)*(1-Math.exp(-dt*14))
 breathe(under||film.t<.9)
 // How alarming his readings are. The beeps keep time with them.
 const worry=under?ease((film.t-10)/5)*.8+(film.blow?.2:0):1;level.tank.tick(dt,film.from+film.t+(under?0:40),worry)
 if((film.beep-=dt)<0){film.beep=1.5-1.15*worry;ctx.pip(under?620+240*worry:1180,worry)}
 if(under){
 if(!film.blow)for(const [at,key,clip] of LINES)if(before<at&&film.t>=at)utter(key,ctx,{clip,tone:900})
 if(!film.blow)for(const [at,who,o] of CUES)if(before<at&&film.t>=at)direct(who,o)
 if(film.t>READY)heard=true
 if(film.blow){film.blow.t+=dt;if(!film.blow.landed&&film.blow.t>=IMPACT){film.blow.landed=true;land(film.blow.n,p,ctx)}}
 }else{
 film.wet=1-ease(film.t/WET);film.off=ease((film.t-1.05)/.42)
 if(film.t>OUT||film.again&&film.t>3.3&&ctx.going){film=null;breathe(false)}
 }
}
// Where his eyes are while it runs: x, y, z, and how far he may turn.
export function eyes(){
 if(film.act==='under'){
 // He comes round slowly: the lids open a crack, fall again, then open for good.
 const u=film.t-film.from,open=u<1.4?.35*ease(u/1.4):u<2.2?.35*(1-ease((u-1.4)/.8)):u<3.4?.8*ease((u-2.2)/1.2):u<3.8?.8-.6*Math.sin(Math.PI*Math.min(1,(u-3.4)/.4)):Math.min(1,.8+(u-3.8)*.3),b=film.blow,push=b?b.t<.15?-.05*ease(b.t/.15):.12*(1-ease((b.t-IMPACT)/.35)):0
 return {x:0,y:1.62+.012*Math.sin(u*1.1),z:-7.15-push,turn:.5,tilt:.3,under:true,lids:1-open,level:0,foam:film.flash*.32}
 }
 const t=film.t,k=ease((t-1.5)/1.4),look=ease((t-2.7)/.6)*(1-ease((t-4.5)/.7));return {x:0,y:1.62-.05*k-.11*Math.sin(Math.PI*k)-.03*Math.sin(Math.PI*2*k),z:-7.15-3.25*k,turn:.5,tilt:.4,nod:look?-.20*look:undefined,under:t<WET+.5,broken:true,lids:0,level:1-film.wet,foam:Math.max(film.flash*.9,.55*film.wet)}
}
// ---------------------------------------------------------------- where next
// A door: a place just short of it, and once he is there the far side
const by=(p,label,x,z,dx,dz)=>near(p,x-dx,z-dz,1.7)||near(p,x+dx*.5,z+dz*.5,2.1)?[label,x+dx*1.6,z+dz*1.6]:[label,x-dx,z-dz]
// The nearest soldier who has come in, or the place they come from
function closest(p,x,z){let best=null,d=1e9;for(const e of foes)if(e.hp&&!e.held){const q=Math.hypot(e.p.x-p.x,e.p.z-p.z);if(q<d){d=q;best=e}}return best?[best.p.x,best.p.z]:[x,z]}
const names={8:p=>film?film.act==='under'&&film.t>READY?['Break the glass',0,-8.2]:['Subject K',0,-8.2]:p.x<12.6&&p.z>-26?by(p,'Airlock',12.2,-20.8,1.1,0):level.brace.alive?['Take the door off its rails',18.5,-24]:p.x>11.8?by(p,'Recovery ward',12.2,-38,-1.1,0):hands==='none'?standing()||!did.drop?['Bring them down',...closest(p,-11.5,-46.6)]:['Take their guns',did.drop.x,did.drop.z]:p.z>-48.4?by(p,'Observation',-11.5,-48,0,-1.1):left?['Bring them down',...closest(p,5,-55.5)]:p.z>-63.4?by(p,'Stairs',7.5,-63,0,-1.1):['Gene lab',7.5,-81],
 9:p=>p.z>-46.6?by(p,'Cold store',-12,-46.2,0,-1.1):p.x<-4.4?by(p,'Records',-4.8,-55,1.1,0):p.z>-62.6?by(p,'Stairs',9.4,-62.2,0,-1.1):['Evidence store',9,-74],
 10:p=>!did.gear?['Get your own gear back',0,-7]:p.z>-16.4?by(p,'Hall of tanks',0,-16,0,-1.1):p.x<15.6?by(p,'Dissection',15.2,-48.6,1.1,0):p.z>-54.4?by(p,'The Source',24,-54,0,-1.1):['The Source',24,-60],
 11:p=>{if(!level.gates.out.locked)return ['Freight ramp',0,p.z>-40?-43:-85];const r=level.grid.next;return r?['Cut the power '+(level.grid.on+1)+' / '+level.grid.total,r.x,r.z]:['Hold them off  //  '+left+' left',0,-43]},
 12:p=>!level.blast.want?(boss?.awake?[boss.phase==='fight'||boss.phase==='roar'?boss.name:'Hangar',boss.e.p.x,boss.e.p.z]:['Blast door',0,-35]):p.z>-32?['Blast door',0,-35]:did.outside?['Service shaft',...HATCH]:['The city',0,-46]}
export const goal=p=>{const [label,x,z]=names[floor]?.(p)||journey.names[floor](p,st);return [x,z,label]}
// What the use key would do from here: the words on the button and what follows.
function offer(p){
 if(film)return film.act==='under'&&film.t>READY?['Punch the glass','glass']:null
 if(floor===8&&level.brace.alive&&Math.abs(p.x-18.5)<1.8&&p.z>-25&&p.z<-21.7)return ['Punch the door','door']
 if(floor===8&&did.drop&&hands==='none'&&near(p,did.drop.x,did.drop.z,2.2))return ['Take the rifle and pistol','arms']
 if(floor===10&&!did.gear&&near(p,0,-8.4,2.5))return ['Take your gear','gear']
 if(floor===11&&level.gates.out.locked&&level.grid.near(p))return ['Pull the lever','lever']
 if(floor===12&&did.outside&&near(p,...HATCH,2.4))return ['Drop into the shaft','shaft']
 return journey.offers[floor]?.(p,st)||null
}
// The last of its power goes somewhere: into him.
function taken(p,ctx){
 did.gift=t;ctx.gift();ctx.kick(1.6);ctx.sound('shock',p,1.2);const at=new V()
 for(let i=0;i<12;i++)fork(at.set(p.x+(Math.random()-.5)*1.4,.4+Math.random()*1.3,p.z-.5-Math.random()),1+Math.random(),0xb77aff);ctx.say('THE SOURCE  //  Its power is in your arm',3)
}
// Brings one of the held soldiers in with his rifle up.
function send(e,x,z,p){e.held=false;e.g.visible=true;e.p.set(x,0,z);e.memory=9;e.heat=1;e.lastSeen.copy(p);e.react=.3}
// ctx: use, hit (he threw a punch), time, low (crouched or sliding), hidden, life, enemies, player, clear, move,
// zap(e), hurt, sound(key,at,gain), say(text), kick(n), arm(what), gone(at): a flash where he stood, leave(to), end()
export function tick(dt,p,ctx){
 const {gates}=level;life=ctx.life
 for(const d of level.doors){const e=d.tick(dt,p);if(e==='start')ctx.sound('serviceDoor',new V(d.x,1,d.z),.7);if(e==='pass')level.changed()}
 tickCaptors(dt,p,ctx.time,{...ctx,level})
 left=ctx.enemies.filter(e=>e.hp&&!e.held&&!e.drone&&!e.turret&&!e.boss&&!(e.android&&e.dormant)).length
 if(film){if(ctx.use)strike();waking(dt,p,ctx);return offer(p)?.[0]||''}
 if(rooms[floor])rooms[floor](dt,p,ctx,gates);else{t+=dt;journey.rooms[floor](dt,p,st,ctx)}journey.always(dt,p,st,ctx)
 const now=offer(p),deed=now?.[1]
 if(deed==='door'&&(ctx.use||ctx.hit)&&level.brace.hit(p)){level.changed();ctx.sound('punchHit',new V(18.5,1.5,-25),1);ctx.sound('blastDoor',new V(18.5,1.5,-25),.7);burst(new V(18.5,1.5,-24.7),new V(0,0,1),40,6,0xffb545);ctx.kick(1.9);ctx.say('RADIO  //  He is out. Take him alive.',3.4);siren(level,30);keep('airlock')}
 else if(now&&ctx.use){
 if(deed==='arms'){hands='army';ctx.arm('army');ctx.sound('reloadDone',p,.9);ctx.say('RIFLE AND PISTOL',2.6);gates.ward.locked=false}
 if(deed==='gear'){did.gear=true;hands='own';ctx.arm('own');ctx.sound('cloak',p,.8);ctx.say('YOUR GUN, YOUR GRENADES, YOUR CLOAK',3.2);gates.store.locked=false}
 if(deed==='lever'){const r=level.grid.near(p);level.grid.throw(r);ctx.sound('liftButton',new V(r.x,1.4,r.z),1);ctx.kick(.8);level.source.power=1-level.grid.on/level.grid.total;if(level.grid.on===level.grid.total)taken(p,ctx);else ctx.say('POWER CUT '+level.grid.on+' / '+level.grid.total,3)}
 if(deed==='shaft'){ctx.leave(13,'DESCENDING');return ''}
 journey.deeds[deed]?.(p,st,ctx);if(!level)return ''
 }
 if(level.to&&p.z<level.leave){ctx.leave(level.to);return ''}
 return offer(p)?.[0]||''
}
const rooms={
 8(dt,p,ctx,gates){
 level.brace.tick(dt);t+=dt
 // They shout as they run
 if(did.out&&level.brace.alive&&!did.cried&&p.x<12.2&&t>.7){did.cried=true;did.guard=t+utter('ishii3',ctx,{clip:null})+.2}
 if(did.guard&&t>did.guard){did.guard=0;utter('mori4',ctx,{clip:null})}
 // The airlock washes him whether he likes it or not
 if(p.x>13.4&&p.z>-25&&!did.wash){did.wash=t;ctx.sound('cloak',p,.8);ctx.say('AIRLOCK  //  DECONTAMINATION',2.4);siren(level,20)}
 if(did.wash&&t<did.wash+1.5&&Math.random()<dt*26){const x=[13.8,17.2,20.8][Math.random()*3|0];burst(new V(x,3.4,-17.8-1.5*(Math.random()*5|0)),new V(0,-1,0),7,3.4,0xcfc4ff)}
 // The ward: five of them, in twos, through the door at the far end. It shuts behind the last.
 if(!level.brace.alive&&!did.ward&&p.x<7&&p.z<-32){did.ward=true;did.s=t;gates.ward.force=true;ctx.say('RADIO  //  Prods only. I want him breathing.',3.2);for(const [i,x] of [[0,-12.3],[1,-10.7]])capture(foes[i],{x,z:-50.3-i,wait:i*.3})}
 if(did.ward&&!did.drop){
 const up=standing(),s=t-did.s
 if(!did.two&&(up<2||s>11)){did.two=true;did.s=t;gates.ward.force=true;capture(foes[2],{x:-12.3,z:-50.3,shielded:true});capture(foes[3],{x:-10.7,z:-51.3,wait:.5})}
 else if(did.two&&!did.three&&(up<2||s>12)){did.three=true;did.s=t;gates.ward.force=true;capture(foes[4],{x:-11.5,z:-50.3,shielded:true})}
 if(gates.ward.force&&s>4.5&&!foes.some(e=>!e.held&&e.hp&&e.p.z<-46.5))gates.ward.force=false
 if(did.three&&!up){const e=foes[4];gates.ward.force=false;did.drop={x:e.p.x,z:e.p.z};ctx.drop?.(did.drop);ctx.say('He dropped his guns',2.6)}
 }
 // The corridor behind glass: four more come in by the far door as he turns into it, two behind shields.
 if(!did.hall&&p.z<-51.2){did.hall=true;did.s=t;gates.out.locked=gates.out.force=true;ctx.say('RADIO  //  He is armed. Shields up, close in.',3.2);foes.slice(5,9).forEach((e,i)=>capture(e,{x:i%2?8.3:6.7,z:-64.4-(i>>1)*1.2,shielded:i<2,wait:i*.4}))}
 if(did.hall&&gates.out.locked){const four=foes.slice(5,9).filter(e=>e.hp);if(gates.out.force&&t>did.s+2.5&&!four.some(e=>e.p.z<-61.6))gates.out.force=false;if(!four.length){gates.out.locked=gates.out.force=false;ctx.say('STAIRS OPEN',2.6)}}
 },
 9(dt,p,ctx){t+=dt;if(!did.word&&(t>9.5||p.z<-9)){did.word=true;ctx.say('RADIO  //  We cannot hold him. Kill him.',3.6)}},
 10(){},
 11(dt,p,ctx,gates){
 const {grid,source}=level;grid.tick(dt,ctx.time);source.tick(ctx.time,dt);t+=dt
 const side=(i,k)=>{const d=level.alcoves[k];d.force=true;did.shut=t+4;send(foes[i],Math.sign(d.x)*(Math.abs(d.x)-.2),d.z,p)}
 const robots=ctx.enemies.filter(e=>e.android),call=i=>robots[i]&&release(robots[i],{player:p})
 if(!did.one&&p.z<-5){did.one=true;ctx.say('RADIO  //  Seal it. Nobody leaves this room.',3.4);side(0,0);side(1,2);siren(level,20)}
 if(grid.on===1&&!did.two){did.two=true;side(2,1);side(3,3);call(0);call(1)}
 if(did.gift&&!did.taught&&t>did.gift+3.1){did.taught=true;ctx.teach()}
 if(grid.on===2&&!did.three&&t>did.gift+2.5){did.three=true;did.since=t;side(4,1);call(2);call(3)}
 if(did.shut&&t>did.shut){did.shut=0;for(const d of level.alcoves)d.force=false}
 if(did.three&&gates.out.locked&&t>did.since+3&&(!left||t>did.since+70)){gates.out.locked=false;ctx.say('SOURCE SHUT DOWN  //  RAMP OPEN',3.5)}
 // Each shutter starts to fall as he comes up to it, and stops low enough to need a slide or a crouch
 level.drop.shutters.forEach((q,i)=>{if(!did['s'+i]&&p.z<q.z+9&&p.z>q.z){did['s'+i]=1;ctx.sound('blastDoor',new V(0,q.y+2,q.z),.7);if(!i)ctx.say('SHUTTERS FALLING  //  SLIDE UNDER',3)}
 if(did['s'+i])q.set(Math.min(1,q.down+dt/1.3),ctx.low||Math.abs(p.z-q.z)<.7)})
 },
 12(dt,p,ctx){
 boss=ctx.walker
 if(!did.woke&&p.z<-6.5){did.woke=true;level.shut=true;siren(level,40);ctx.descend();return}
 if(boss.down&&!did.down){did.down=true;t=0}
 if(did.down&&!level.blast.want&&(t+=dt)>1.2){level.blast.want=1;level.shut=false;ctx.sound('blastDoor',new V(0,3,-36),1);ctx.say('LOCKDOWN LIFTED  //  BLAST DOOR OPENING',3)}
 if(level.blast.tick(dt))level.changed()
 if(did.outside)t+=dt
 if(!did.outside&&p.z<-42){did.outside=true;t=0;ctx.say('NEO TOKYO  //  2149',4);journey.talk(st,['',4.4],['RADIO  //  He is on the apron. Hunters, bring him back.',3.6])}
 }
}
