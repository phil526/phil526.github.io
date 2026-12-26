import * as T from 'three'
import {V,glow} from './city'
import {sculpt} from './machines'
import {animateTroop as animate} from './troops'
import {along,carry,want,settle} from './stride'
import {burst,fork} from './sparks'

// The first soldiers in the laboratory are under orders to take him alive. They leave their triggers
// alone and come at him with stun prods clipped under the barrel, two at a time while the rest circle.
// Each one stops, the prod lights up, and then he lunges: that half second is the chance to get out of
// the way or to hit him first. Some carry a shield, which takes the first blow for them.
const men=[],ATTACKERS=2,REACH=1.55,WIND=.5,LUNGE=.24
const a=new V(),dir=new V()
const steel=new T.MeshBasicMaterial({color:0x7fdcff})
function kit(e){
 if(e.prod)return
 const g=e.prod=new T.Group();sculpt(g,({rod,box})=>{rod(0x15181b,.016,.5,0,0,0,Math.PI/2);rod(0xc79a30,.021,.09,0,0,-.05,Math.PI/2);box(0x2a2f35,.07,.05,.06,0,.01,-.2);for(const x of [-.022,.022])rod(0xcfe6ee,.005,.11,x,0,.29,Math.PI/2)})
 g.arc=new T.Mesh(new T.BoxGeometry(.05,.012,.012),steel);g.arc.position.z=.34;g.add(g.arc);g.light=glow(g,0,0,.34,.5,.5,0x5fd0ff);mount(e)
 const s=e.screen=new T.Group();sculpt(s,({box})=>{box(0x1c2126,.66,.05,.05,0,.53,0);box(0x1c2126,.66,.05,.05,0,-.53,0);for(const x of [-1,1])box(0x1c2126,.05,1.1,.05,x*.31,0,0);box(0x1c2126,.66,.16,.04,0,-.12,0);box(0xc79a30,.5,.05,.05,0,-.12,.01)})
 s.pane=new T.Mesh(new T.PlaneGeometry(.6,1.04),new T.MeshBasicMaterial({color:0x9fdcf0,transparent:true,opacity:.17,side:T.DoubleSide,depthWrite:false}));s.add(s.pane);s.position.set(.12,1.14,.5);s.rotation.y=.1;e.body.add(s)
}
// Under the muzzle of the rifle he is holding, once his model has loaded
function mount(e){const m=e.model?.muzzle;if(e.prod.parent&&e.prod.parent===(m||e.body))return;if(m){m.add(e.prod);e.prod.position.set(0,.06,.034);e.prod.rotation.set(Math.PI/2,0,Math.PI)}else{e.body.add(e.prod);e.prod.position.set(-.12,1.2,.62);e.prod.rotation.set(0,0,0)}}
export function clearCaptors(){men.length=0}
// Sends a soldier in to bring him down. shielded: carries a riot shield in front of him.
export function capture(e,{x,z,shielded=false,wait=0}){
 e.p.set(x,0,z);settle(e);kit(e);e.held=false;e.extra=true;e.g.visible=true;e.g.rotation.y=e.heading=Math.PI*(z<0?0:1);e.stun=0;e.memory=9;e.mood='fight';e.aimed=true;e.flinch=0;e.duck=0
 e.guard=shielded?{hp:5}:null;e.screen.visible=shielded;e.prod.visible=true
 e.captor={act:'come',t:-wait,rest:0,side:men.length%2?1:-1,way:null,look:0};men.push(e)
}
// Puts the prod and shield away again, for a floor where the same man carries a rifle.
export function disarm(e){e.guard=null;if(e.prod)e.prod.visible=e.screen.visible=false}
export const standing=()=>men.filter(e=>e.hp).length
// A blow or a bullet from the front meets the shield first. True if it stopped it.
export function shielded(e,amount,from){
 if(!e.guard||e.stun>0)return false
 const to=Math.atan2(from.x-e.p.x,from.z-e.p.z)-e.g.rotation.y;if(Math.cos(to)<.35)return false
 e.guard.hp-=amount;a.set(e.p.x,1.2,e.p.z).addScaledVector(dir.set(Math.sin(e.g.rotation.y),0,Math.cos(e.g.rotation.y)),.5);burst(a,dir,9,3,0xbfeaff)
 if(e.guard.hp<=0){e.guard=null;e.screen.visible=false;e.stun=1.5;e.captor.act='rest';e.captor.t=0;burst(a,dir,34,5,0xbfeaff)}
 return true
}
// ctx: level, enemies, move, clear, hidden, sound(key,at,gain), zap(e)
export function tickCaptors(dt,p,time,ctx){
 for(let i=men.length;i--;){
 const e=men[i],c=e.captor;if(e.thrown)continue
 if(!e.hp){e.extra=false;e.prod.visible=e.screen.visible=false;e.guard=null;men.splice(i,1);continue}
 const dx=p.x-e.p.x,dz=p.z-e.p.z,d=Math.hypot(dx,dz)||.01,ux=dx/d,uz=dz/d
 c.t+=dt;e.flinch=Math.max(0,e.flinch-dt);e.memory=9;e.gaze=Math.atan2(dx,dz);want(e,0,0);e.aimed=true;e.running=false;e.alert=false
 let hot=.12
 if(e.stun>0){e.stun-=dt;e.vx=e.vz=e.travel=0;c.act='rest';c.t=0}
 else{
 const busy=men.filter(o=>o!==e&&o.hp&&/close|wind|lunge/.test(o.captor.act)).length
 if(c.act==='come'){
 if(c.t<0){/* waits his turn at the door */}
 else if(d<3.8&&ctx.clear(a.set(e.p.x,1.4,e.p.z),p)){c.act='ring';c.t=0}
 else{
 if((c.look-=dt)<=0||!c.way){c.look=.35;c.way=ctx.level.route(e.p,p)}
 e.running=d>6;e.aimed=!e.running;if(c.way)along(e,c.way,d>6?4.6:3.1,ctx.level);else want(e,ux*3,uz*3)
 if(e.running)e.gaze=Math.atan2(e.wx,e.wz)
 }
 }else if(c.act==='ring'){
 // Round him at arm's length and a half, waiting for a turn.
 const out=T.MathUtils.clamp(d-3.1,-1,1)*2.4;want(e,ux*out-uz*c.side*1.3,uz*out+ux*c.side*1.3)
 if(e.blocked>.3){c.side*=-1;e.blocked=0}
 if(d>5)c.act='come',c.t=0,c.way=null
 else if(c.t>c.rest&&busy<ATTACKERS){c.act='close';c.t=0}
 }else if(c.act==='close'){
 want(e,ux*3.4,uz*3.4);if(d<2.3){c.act='wind';c.t=0;ctx.sound('droidCharge',e.p,.8)}else if(c.t>2.5){c.act='come';c.t=0}
 }else if(c.act==='wind'){
 hot=.5+.5*c.t/WIND;if(d<1.5)want(e,-ux*1.4,-uz*1.4)
 if(Math.random()<dt*16)fork(e.prod.arc.getWorldPosition(a),.22,0x6fd8ff)
 if(c.t>WIND){c.act='lunge';c.t=0;c.ux=ux;c.uz=uz;c.hit=false;ctx.sound('droidSwing',e.p,.7)}
 }else if(c.act==='lunge'){
 hot=1;if(d>.95)ctx.move(e.p,c.ux*dt*7.5,c.uz*dt*7.5)
 if(!c.hit&&d<REACH&&(ux*c.ux+uz*c.uz)>.55){c.hit=true;ctx.zap(e)}
 if(c.t>LUNGE){c.act='rest';c.t=0}
 }else if(c.act==='rest'){
 if(d<2.7)want(e,-ux*1.9,-uz*1.9)
 if(c.t>.9){c.act='ring';c.t=0;c.rest=.35+Math.random()*.9;c.side=Math.random()<.5?-1:1}
 }
 carry(e,dt,ctx)
 }
 mount(e);const jab=c.act==='lunge'?Math.sin(Math.PI*Math.min(1,c.t/LUNGE)):c.act==='wind'?-.35*Math.min(1,c.t/WIND):0
 animate(e,dt,e.travel,time);e.body.rotation.x=.26*jab;e.body.position.z=.16*jab
 const f=hot*(.7+.3*Math.random());e.prod.light.material.opacity=f;e.prod.light.scale.setScalar(.15+.55*f);e.prod.arc.scale.x=.6+.8*Math.random();e.prod.arc.visible=hot>.3||Math.random()<.2
 }
}
