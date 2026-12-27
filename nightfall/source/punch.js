import * as T from 'three'
import {V} from './city'
import {burst,fork,puff,strike} from './sparks'
import {smash as pulp} from './gore'
import {chip,flare,strikeAt} from './shots'
import {ripple,shed,stunned} from './grenades'
import {unaware} from './stealth'
import {perk} from './gear'

// The charged punch. His cybernetic arm stores a blow and shows it: light runs from the elbow to
// the knuckles as it fills. With somebody in reach he winds back, steps in and lets go. Time all
// but stops as it lands, then runs on as they fly, backs first, into whatever wall is behind them.
export const REACH=3.3,REFILL=4.2
const SPEED=14.5
// Three blows. The punch needs the arm charged and nobody gets up from it. Press again and the kick and
// the slash follow in turn, as fast as he keeps pressing: each cuts the end of the last one short.
//   wind, jab, hold, back: seconds of each part    cut: how much of the hold must pass before the next
const MOVES={punch:{wind:.23,jab:.085,hold:.98,back:.40,cut:.36},kick:{wind:.17,jab:.085,hold:.46,back:.32,cut:.40},slash:{wind:.15,jab:.12,hold:.46,back:.30,cut:.42}},HURT=2
// On somebody who has not seen him: a hand round the throat and the current through it. Nobody hears.
const QUIET={wind:.18,jab:.10,hold:.52,back:.34,cut:.5}
// move: which blow, no: its number, side: 1 when a slash throws them right, -1 left, next: pressed again already.
// act: '' ready or filling, 'wind', 'jab', 'hold' (time stands still), 'back'. u: how far the arm is
// through its track. slow: how fast the world runs. mix: the look of slowed time, 0 to 1.
// The blast is what the Source leaves in the arm: the same blow let go in every direction at once.
// got: whether he has it. wave: how full it is. wide: this blow is a blast and not a punch.
export const BLAST=8.5,FLING=5.6,REST=14
export const fist={move:'punch',no:0,side:1,next:false,light:'slash',got:false,wave:0,wide:false,act:'',t:0,u:0,charge:1,slow:1,mix:0,glow:0,near:null,target:null,zoom:0,roll:0,flash:0,fill:1}
const flying=[],cracks=[],CRACKS=6
const a=new V(),b=new V(),dir=new V(),up=new V(0,1,0),axis=new V(0,0,1),lateral=new V(),turnBy=new T.Quaternion()
const {damp,clamp,smoothstep}=T.MathUtils
let crackTurn=0,root,crackMaps

// Broken plaster: a crushed middle, long forked cracks and flakes lifted off round it.
function crackMap(seed){
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d')
 const r=()=>(seed=(seed*16807)%2147483647)/2147483647
 g.translate(256,256)
 const soot=g.createRadialGradient(0,0,10,0,0,190);soot.addColorStop(0,'rgba(10,11,12,.78)');soot.addColorStop(.35,'rgba(16,17,18,.42)');soot.addColorStop(1,'rgba(20,20,20,0)');g.fillStyle=soot;g.fillRect(-256,-256,512,512)
 for(let i=0;i<46;i++){
 const at=r()*6.283,far=18+r()*r()*120,s=6+r()*22;g.save();g.translate(Math.cos(at)*far,Math.sin(at)*far);g.rotate(r()*6)
 const chunk=[];for(let k=0;k<5;k++){const q=k/5*6.283+r()*.7;chunk.push([Math.cos(q)*s*(.6+r()*.5),Math.sin(q)*s*(.5+r()*.4)])}
 const face=(dx,dy,fill)=>{g.fillStyle=fill;g.beginPath();chunk.forEach(([x,y],k)=>k?g.lineTo(x+dx,y+dy):g.moveTo(x+dx,y+dy));g.closePath();g.fill()}
 face(-1.6,-2,'rgba(196,204,208,.5)');face(1.4,2,'rgba(0,0,0,.75)');face(0,0,`rgba(${30+r()*36|0},${32+r()*36|0},${35+r()*36|0},.92)`);g.restore()
 }
 const crack=(x,y,h,len,w)=>{
 const pts=[[x,y]];while(len>0){const s=8+r()*16;h+=(r()-.5)*.75;x+=Math.cos(h)*s;y+=Math.sin(h)*s;pts.push([x,y]);len-=s;if(w>1.4&&r()<.24)crack(x,y,h+(r()<.5?-1:1)*(.5+r()*.6),len*.55,w*.55)}
 for(const [ox,oy,style,k] of [[1.3,1.6,'rgba(214,222,226,.42)',1.1],[0,0,'rgba(4,5,6,.95)',1]])for(let i=1;i<pts.length;i++){g.strokeStyle=style;g.lineWidth=Math.max(.7,w*k*(1-i/pts.length*.85));g.beginPath();g.moveTo(pts[i-1][0]+ox,pts[i-1][1]+oy);g.lineTo(pts[i][0]+ox,pts[i][1]+oy);g.stroke()}
 }
 for(let i=0;i<13;i++){const h=i/13*6.283+(r()-.5)*.4;crack(Math.cos(h)*20,Math.sin(h)*20,h,110+r()*120,3.6+r()*2.6)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
export function setupPunch(){
 crackMaps=[crackMap(11),crackMap(271)]
 for(let i=0;i<CRACKS;i++){const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:crackMaps[i%2],transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));m.visible=false;cracks.push(m)}
}
export function resetPunch(r){
 root=r;for(const m of cracks){m.visible=false;root.add(m)}
 for(const f of flying)f.e.thrown=null
 flying.length=0;Object.assign(fist,{move:'punch',next:false,light:'slash',got:false,wave:0,wide:false,act:'',t:0,u:0,charge:1,slow:1,mix:0,glow:.4,near:null,target:null,zoom:0,roll:0,flash:0})
}
const flyer=e=>e.drone&&!e.turret
const chest=e=>flyer(e)?e.p.y:1.22-(e.duck||0)*.8
// Where on him the fist lands: the walker is hit on the nearest leg.
export const spot=(e,p)=>e.limb?e.limb(p):e.p
// Whoever is nearest the middle of his view and close enough to hit.
// loose: he is in the middle of it already and will turn further to find the next one.
export function inReach(ctx,loose=false){
 const p=ctx.player,hx=-Math.sin(ctx.yaw),hz=-Math.cos(ctx.yaw);let best=null,score=9
 for(const e of ctx.enemies){
 if(!e.hp||!e.g.visible||e.dormant||e.turret||e.thrown||e.boss&&!e.shove||e.boss&&!e.open())continue
 const at=spot(e,p),dx=at.x-p.x,dz=at.z-p.z,d=Math.hypot(dx,dz);if(d>REACH+perk.reach+(e.boss?.5:0)||flyer(e)&&e.p.y>3)continue
 const facing=(dx*hx+dz*hz)/Math.max(.01,d);if(facing<(loose?.1:.72)&&!(d<1&&facing>.2))continue
 const s=d+4*(1-facing);if(s<score&&ctx.clear(a.copy(p),b.set(at.x,chest(e),at.z))){score=s;best=e}
 }
 return best
}
// The blow that a press would bring now.
export const upcoming=()=>fist.quiet&&fist.act||!fist.act&&unaware(fist.near)?'take down':fist.charge>=1?'punch':fist.light==='kick'?'slash':'kick'
// Throws it. With nobody in reach it is a plain swing, good for glass. Pressed during a blow, it comes straight after.
export function swing(ctx){
 if(fist.act){if(fist.wide)return false;fist.next=true;return true}
 begin(ctx,inReach(ctx));return true
}
function begin(ctx,target){
 const f=fist;f.quiet=unaware(target);f.move=f.quiet?'punch':f.charge>=1?'punch':f.light==='kick'?'slash':'kick';f.target=target;f.act='wind';f.t=0;f.u=.001;f.no++;f.next=false
 if(f.quiet){target.stun=1.2;return}
 if(f.move==='punch'){f.charge=0;f.light='slash';ctx.sound('punchCharge',.8);return}
 f.light=f.move;if(f.move==='slash'){f.side=sideFor(target,ctx);ctx.sound('slash',.9)}
}
const across=(yaw,side,ahead)=>new V(Math.cos(yaw)*side-Math.sin(yaw)*ahead,0,-Math.sin(yaw)*side-Math.cos(yaw)*ahead).normalize()
// How far he would go that way, and the wall that would stop him.
function room(e,d,ctx){const w=strikeAt(a.set(e.p.x,1.1,e.p.z),d,ctx.walls,0);return {dir:d,far:w.distance,normal:w.solid?w.normal:null}}
// Into whichever wall is handy; otherwise one way and then the other.
function sideFor(e,ctx){
 if(!e)return -fist.side
 const worth=side=>{const {far,normal}=room(e,across(ctx.yaw,side,.25),ctx);return (normal&&far>.7&&far<4?3:far<.7?-2:0)+(side===-fist.side?1:0)}
 return worth(1)>=worth(-1)?1:-1
}
export function gift(){fist.got=true;fist.wave=1}
export function blow(ctx){
 if(fist.act||!fist.got||fist.wave<1)return false
 fist.target=null;fist.quiet=false;fist.wide=true;fist.move='punch';fist.no++;fist.next=false;fist.act='wind';fist.t=0;fist.wave=0;ctx.sound('punchCharge',1.1);return true
}
// Is there anybody a blast would reach? Worth lighting the button for.
export const anyoneNear=ctx=>fist.got&&fist.wave>=1&&!fist.act&&ctx.enemies.some(e=>e.hp&&e.g.visible&&!e.dormant&&!e.thrown&&Math.hypot(e.p.x-ctx.player.x,e.p.z-ctx.player.z)<BLAST+perk.wave)
// Everybody near goes flying the way they stand from him; those further off are knocked silly.
function letLoose(ctx){
 const p=ctx.player;let got=0;ctx.kick(2);fist.flash=1;ctx.sound('punchHit',1.2);ctx.at('frag',p,.8);ctx.at('shock',p,1.1);shed(a.set(p.x,.4,p.z))
 for(let i=0;i<8;i++){const h=i*.785+Math.random()*.5;ctx.smash(a.set(p.x,1.3,p.z),dir.set(Math.sin(h),0,Math.cos(h)),4.5)}
 for(const e of ctx.enemies){
 const d=Math.hypot(e.p.x-p.x,e.p.z-p.z);if(!e.hp||!e.g.visible||e.dormant||e.thrown||d>BLAST+perk.wave||!ctx.clear(a.copy(p),b.set(e.p.x,flyer(e)?e.p.y:1.3,e.p.z)))continue
 got++;stunned(e)
 if(e.boss){if(e.open())e.shove(new V(e.p.x-p.x,0,e.p.z-p.z).normalize(),'blast');continue}
 if(e.turret){ctx.hurt(e,4,'blast');e.stun=4;continue}
 if(e.sturdy){sturdy(e,5,ctx);continue}
 if(e.guard)ctx.hurt(e,99,'punch') // the shield goes, the man goes after it
 if(d>FLING+perk.wave){e.stun=Math.max(e.stun||0,2.4);ctx.hurt(e,1.5,'blast');continue}
 fling(e,line(e,ctx))
 }
 return got
}
// The way they go: roughly where he is looking, bent towards a wall that is near enough to matter.
function line(e,ctx){
 const h=Math.atan2(e.p.x-ctx.player.x,e.p.z-ctx.player.z);let best=null,score=1e9
 for(const turn of [0,.12,-.12,.25,-.25,.4,-.4,.56,-.56,.72,-.72]){
 const d=new V(Math.sin(h+turn),0,Math.cos(h+turn));let far=60,normal=null
 for(const [y,s] of [[.5,-.26],[1.2,.26]]){const w=strikeAt(a.set(e.p.x+d.z*s,y,e.p.z-d.x*s),d,ctx.walls,0);if(w.distance<far){far=w.distance;normal=w.solid?w.normal:null}}
 const room=far<1.6?5+(1.6-far)*4:far>9.5?9:Math.abs(far-3.6)*.42,square=normal?1-Math.abs(normal.dot(d)):0
 const s=room+7*Math.abs(turn)+2.5*square;if(s<score){score=s;best={dir:d,far,normal}}
 }
 return best
}
// Too heavy to throw. A full punch only rocks him, for long enough to run round behind him.
function sturdy(e,amount,ctx){
 ctx.sound(amount>3?'punchHit':'kickHit',1);ctx.kick(1.5);fist.flash=.7;burst(a.set(e.p.x,1.35,e.p.z),up,22,5,0xffc873);if(amount>3){e.stun=1.5;stunned(e)}ctx.hurt(e,amount,'kick')
}
function land(ctx){
 const e=fist.target,p=ctx.player;ctx.kick(1.7);fist.flash=1
 if(e?.hp&&e.sturdy){sturdy(e,6,ctx);return}
 if(e?.hp&&e.guard){ctx.sound('punchHit',1);ctx.hurt(e,5,'punch');return} // the shield goes first
 if(!e||!e.hp){ctx.smash(a.set(p.x,1.3,p.z),dir.set(-Math.sin(ctx.yaw),0,-Math.cos(ctx.yaw)),1.9)&&ctx.kick(1.2);ctx.sound('dash',.6);return}
 const way=line(e,ctx),hit=spot(e,p),at=new V(hit.x,chest(e),hit.z).addScaledVector(dir.set(p.x-hit.x,0,p.z-hit.z).normalize(),flyer(e)?.24:.2)
 ctx.sound('punchHit',1.15);ripple(at);strike(at,way.dir,false);burst(at,way.dir,30,6.5,0x7fe6ff);chip(at,way.dir,9)
 for(let i=0;i<4;i++)fork(at,.4+Math.random()*.4,0x6fd8ff);flare(at.clone().addScaledVector(dir,.8).setY(at.y+.55),9,0x62dcff,3.6,8);stunned(e)
 if(e.boss){e.shove(way.dir);return}
 fling(e,way)
}
// The boot in the middle of the chest: straight back, off his feet, and down unless there is a wall.
function boot(ctx){
 const e=fist.target,p=ctx.player
 if(!e||!e.hp){ctx.smash(a.set(p.x,1.2,p.z),dir.set(-Math.sin(ctx.yaw),0,-Math.cos(ctx.yaw)),1.9)&&ctx.kick(1);ctx.sound('dash',.5);return}
 const hit=spot(e,p),way=line(e,ctx),at=new V(hit.x,flyer(e)?e.p.y:1.16,hit.z).addScaledVector(dir.set(p.x-hit.x,0,p.z-hit.z).normalize(),.22)
 ctx.kick(1.3);ctx.sound('kickHit',1.1);burst(at,way.dir,16,4.6,0xffc873);chip(at,way.dir,6);for(let i=0;i<3;i++)puff(a.copy(at).addScaledVector(dir,.05),.35,.8,0x8a8d8f)
 if(e.boss){e.part='punch';ctx.hurt(e,5,'kick');return}
 if(e.sturdy){sturdy(e,1.6,ctx);return}
 if(e.guard){ctx.hurt(e,5,'kick');return}
 fling(e,way,{speed:11,room:4.2,reach:4.4,style:'kick'})
}
// The blade goes right across, so everybody standing in front of him goes with it.
function sweep(ctx){
 const p=ctx.player,hx=-Math.sin(ctx.yaw),hz=-Math.cos(ctx.yaw);let got=0
 for(const e of ctx.enemies){
 if(!e.hp||!e.g.visible||e.dormant||e.turret||e.thrown||e.boss&&!e.open())continue
 const hit=spot(e,p),dx=hit.x-p.x,dz=hit.z-p.z,d=Math.hypot(dx,dz)||.01
 if(e!==fist.target&&(d>2.5||(dx*hx+dz*hz)/d<.35||flyer(e)&&e.p.y>2.6||!ctx.clear(a.copy(p),b.set(hit.x,chest(e),hit.z))))continue
 const way=room(e,across(ctx.yaw,fist.side,.25),ctx),at=new V(hit.x-dx/d*.22,chest(e),hit.z-dz/d*.22);got++
 burst(at,way.dir,26,6,0x7fe6ff);burst(at,way.dir,9,4,0xffc873);chip(at,way.dir,5);for(let i=0;i<2;i++)fork(at,.35,0x6fd8ff);if(got===1)flare(at.clone().setY(at.y+.4),7,0x62dcff,3.4,9)
 if(e.boss){e.part='punch';ctx.hurt(e,5,'kick')}else if(e.sturdy)sturdy(e,1.6,ctx);else if(e.guard)ctx.hurt(e,5,'kick');else fling(e,way,{speed:10,room:3.6,reach:4,style:'slash'})
 }
 ctx.smash(a.set(p.x,1.25,p.z),dir.set(hx,0,hz),1.9)
 if(got){ctx.kick(1.1);ctx.sound('slashHit',1.05);fist.flash=.7}
}
// Out like a light, where he stands.
function choke(ctx){
 const e=fist.target,p=ctx.player;if(!e?.hp)return
 const at=new V(e.p.x,1.42,e.p.z).addScaledVector(dir.set(p.x-e.p.x,0,p.z-e.p.z).normalize(),.16)
 ctx.sound('takedown',1);ctx.kick(.5);for(let i=0;i<5;i++)fork(at,.22+Math.random()*.3,0x6fd8ff);flare(at.clone(),4,0x62dcff,2.4,7);stunned(e);fist.flash=.6;e.die='die2';ctx.hurt(e,99,'silent')
}
const DO={punch:land,kick:boot,slash:sweep}
// style: how he flies    room: how far when nothing stops him    reach: how near a wall has to be to stop him
function fling(e,way,{speed=SPEED,room=7.5,reach=9.5,style='punch'}={}){
 const wall=!!way.normal&&way.far<reach
 e.thrown={dir:way.dir,normal:way.normal};e.strike=e.flinch=0;e.alert=false
 if(e.pulse)e.pulse.visible=false
 flying.push({e,dir:way.dir,normal:way.normal,speed,style,yaw:e.g.rotation.y,room:wall?Math.max(.12,way.far-.30):Math.min(room,Math.max(.3,way.far-.4)),wall,went:0,t:0,from:e.p.y,act:'fly',spin:Math.random()<.5?-1:1,pose:0,passed:new Set([e])})
}
function slam(f,ctx){
 const e=f.e,y=flyer(e)?e.p.y:1.15+e.p.y*.6,n=f.normal,at=new V(e.p.x,y,e.p.z)
 if(n){
 // Back out along the way he came to the face of the wall itself.
 const w=strikeAt(a.copy(at),f.dir,ctx.walls,0);if(w.solid&&w.distance<1.2)at.addScaledVector(f.dir,w.distance)
 const m=cracks[crackTurn=(crackTurn+1)%CRACKS];m.visible=true;m.age=0;m.position.copy(at).addScaledVector(n,.014);m.quaternion.setFromUnitVectors(axis,n).multiply(turnBy.setFromAxisAngle(axis,Math.random()*6.3));
 // Cracks stop at the edge of what they are in, so measure how much wall there is either side.
 let half=1;for(const s of [-1,1])for(let r=.3;r<half;r+=.1){const q=strikeAt(a.set(m.position.x+n.z*s*r,m.position.y,m.position.z+n.x*s*r).addScaledVector(n,.25),b.copy(n).negate(),ctx.walls,0);if(!q.solid||q.distance>.34){half=r;break}}
 m.scale.setScalar(2*half*(.92+Math.random()*.08))
 at.addScaledVector(n,.12);burst(at,n,46,6.2,0xffb545);chip(at,n,16);for(let i=0;i<4;i++)fork(at,.6);flare(at.clone().addScaledVector(n,.4),15,0xffb060,7,9)
 for(let i=0;i<9;i++)puff(a.set(at.x+(Math.random()-.5)*.9,at.y+(Math.random()-.6)*1.1,at.z+(Math.random()-.5)*.9).addScaledVector(n,.1),.95,1.5+Math.random(),0x6d7174)
 }else for(let i=0;i<5;i++)puff(a.set(at.x+(Math.random()-.5)*.8,.15,at.z+(Math.random()-.5)*.8),.7,1.3,0x5b6064)
 if(n)pulp(e,a.copy(at).addScaledVector(n,-.12),n);ctx.at('wallSlam',at,n?1.25:.7);const near=at.distanceTo(ctx.player);ctx.kick(n?2.1*Math.max(.25,1-near/16):.8);f.hit=.16
}
// Limbs trail behind a body that has been hit in the middle, and open out against the wall.
const bones=new WeakMap()
function limbs(e){
 let L=bones.get(e.model);if(L)return L
 const find=n=>{let f;e.model.root.traverse(o=>{if(!f&&o.isBone&&(o.name===n||new RegExp('^'+n+'_\\d+$').test(o.name)))f=o});return f};L={}
 for(const n of ['thigh_l','thigh_r','calf_l','calf_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','neck_01','spine_02'])L[n]=find(n)
 bones.set(e.model,L);return L
}
function bend(bone,angle,yaw){
 if(!bone||!angle)return
 // The body's own left-to-right axis, seen from the bone's parent.
 const m=bone.parent.matrixWorld.elements,x=Math.cos(yaw),z=-Math.sin(yaw)
 lateral.set(m[0]*x+m[2]*z,m[4]*x+m[6]*z,m[8]*x+m[10]*z).normalize();bone.quaternion.premultiply(turnBy.setFromAxisAngle(lateral,angle));bone.updateWorldMatrix(false,false)
}
//         spine thighs calves arms forearms neck
const FLUNG=[.42,-1.25,.55,-1.15,-.25,.55],SPREAD=[-.16,-.22,.5,.55,-.5,-.35]
function pose(f,dt){
 const e=f.e;if(!e.model)return
 const L=limbs(e),k=f.pose,h=e.g.rotation.y,w=f.open||0,v=i=>k*(FLUNG[i]*(1-w)+SPREAD[i]*w),s=f.spin*.16*k
 e.g.updateMatrixWorld(true)
 bend(L.spine_02,v(0),h);bend(L.neck_01,v(5),h)
 bend(L.thigh_l,v(1)+s,h);bend(L.thigh_r,v(1)-s,h);bend(L.calf_l,v(2)-s,h);bend(L.calf_r,v(2)+s,h)
 bend(L.upperarm_l,v(3)-s,h);bend(L.upperarm_r,v(3)+s*.6,h);bend(L.lowerarm_l,v(4),h);bend(L.lowerarm_r,v(4),h)
}
// world: seconds as the world counts them. animate(e,dt): plays their own body underneath.
function tickFlying(world,ctx){
 for(let i=flying.length-1;i>=0;i--){
 const f=flying[i],e=f.e,man=!flyer(e);f.t+=world
 if(f.act==='fly'){
 const v=f.speed*(f.wall?1:Math.max(.18,1-f.went/f.room*.8)),step=Math.min(v*world,f.room-f.went);f.went+=step
 e.p.x+=f.dir.x*step;e.p.z+=f.dir.z*step
 const k=Math.min(1,f.went/f.room)
 if(man)e.p.y=f.wall?.34*smoothstep(f.went,0,1.3):(f.style==='punch'?.62:.42)*Math.sin(Math.PI*Math.pow(k,.75));else e.p.y=f.from+(f.wall?.1:-(f.from-.3)*k*k)
 ctx.smash(a.set(e.p.x,1.2,e.p.z),f.dir,.55)
 f.pose=Math.min(1,f.pose+world*26);e.g.rotation.y=man?Math.atan2(-f.dir.x,-f.dir.z):e.g.rotation.y+world*14*f.spin
 let tilt=0
 if(man&&f.style==='slash'){
 // Bowled over sideways: feet left behind, turning as he goes, back first by the time he lands.
 const to=e.g.rotation.y-f.yaw;e.g.rotation.y=f.yaw+Math.atan2(Math.sin(to),Math.cos(to))*smoothstep(k,.25,1);tilt=-.75*Math.sin(Math.PI*Math.min(1,k*1.15+.12))*(f.dir.x*Math.cos(e.g.rotation.y)-f.dir.z*Math.sin(e.g.rotation.y))
 }
 // Anybody he is thrown into goes down with him, or is knocked off balance.
 for(const o of ctx.enemies)if(o.hp&&!o.thrown&&!o.turret&&!o.dormant&&!o.boss&&!f.passed.has(o)&&Math.hypot(o.p.x-e.p.x,o.p.z-e.p.z)<.85&&Math.abs((flyer(o)?o.p.y-1.1:0)-e.p.y)<1){f.passed.add(o);ctx.hurt(o,2,'thrown');o.stun=Math.max(o.stun||0,1.4)}
 if(man){ctx.animate(e,world);e.body.rotation.x=f.style==='slash'?.08:.1+.25*f.pose;e.body.rotation.z=tilt;pose(f,world)}
 else{e.g.rotation.z+=world*9*f.spin;if(Math.random()<world*30)fork(a.copy(e.p),.4)}
 if(f.went>=f.room-.001){if(man)e.body.rotation.z=0;slam(f,ctx);f.act='stuck';f.t=0}
 }else if(f.act==='stuck'){
 f.open=Math.min(1,f.t/.05)
 if(man){ctx.animate(e,world);e.body.rotation.x=.35*(1-f.open)-.04;pose(f,world)}
 if(f.t>.02&&!f.wall&&man&&f.style!=='punch'&&e.hp>HURT){
 // Hurt and flat on his back, but not done: he gets up again, slowly.
 e.die='die2';ctx.hurt(e,HURT,'kick');f.act='floor';f.t=0;e.p.y=0;e.down=.45
 }else if(f.t>(f.wall?.24:.02)){e.thrown=null;e.stun=0;if(man)e.die='die2';ctx.hurt(e,99,'punch');f.act='slide';f.t=0;f.from=e.p.y}
 }else if(f.act==='floor'){
 if(e.hp){e.down=f.t<.28?.45+.55*smoothstep(f.t,0,.28):1-smoothstep(f.t,.95,2);ctx.animate(e,world)}
 if(!e.hp||f.t>=2){if(e.hp){e.down=0;e.stun=.35}e.thrown=null;flying.splice(i,1)}
 }else{
 // Down the wall; the fall itself is theirs again.
 if(!man){flying.splice(i,1);continue}
 e.p.y=Math.max(0,f.from-4.6*f.t*f.t);if(e.p.y<=0){e.p.y=0;flying.splice(i,1)}
 }
 }
}
// dt: real seconds. Runs before the world moves, and says how fast it may.
export function tickFist(dt,ctx){
 const f=fist,M=f.quiet?QUIET:MOVES[f.move],big=f.move==='punch'&&!f.quiet,aimed=f.wide||!!f.target;f.t+=dt;f.flash=Math.max(0,f.flash-dt*2.2)
 let slow=1,look=0
 if(f.act==='wind'){
 f.u=.32*Math.min(1,f.t/M.wind)||.001;if(aimed){slow=1-(big?.72:.55)*smoothstep(f.t,0,M.wind);look=big?.5:.2}
 if(f.t>=M.wind){f.act='jab';f.t=0}
 }else if(f.act==='jab'){
 const k=Math.min(1,f.t/M.jab);f.u=.32+.12*(big?k*k:Math.pow(k,1.4));if(aimed){slow=big?.28:.4;look=big?.8:.35}
 if(f.t>=M.jab){const got=f.wide?letLoose(ctx):f.target?.hp;f.wide||(f.quiet?choke:DO[f.move])(ctx);f.act=got?'hold':'back';f.t=0;f.hit=!!got}
 }else if(f.act==='hold'){
 const k=f.t/(f.wide?.6:M.hold);f.u=.44+.14*smoothstep(k,0,big?1:.6)
 // A dead stop, a long breath, and then all of it at once. The quick blows only catch for a moment.
 if(big){look=1-smoothstep(k,.72,1);slow=f.t<.075?.004:.06+.07*smoothstep(k,.05,.5)+.9*smoothstep(k,.74,1)**2}
 else{look=.45*(1-smoothstep(k,.2,.8));slow=f.t<.05?.01:.22+.78*smoothstep(k,.18,.75)}
 if(k>=1){f.act='back';f.t=0}
 }else if(f.act==='back'){
 const from=f.hit?.58:.44,k=Math.min(1,f.t/M.back);f.u=from+(1-from)*k;if(k>=1){f.act='';f.u=0;f.target=null;f.wide=f.quiet=false}
 }
 // Pressed again: on to the next man, or the next swing if this one was at nobody.
 if(f.next&&!f.wide&&(f.act==='hold'&&f.t>M.hold*M.cut||f.act==='back'||!f.act)){
 const to=inReach(ctx,true),had=f.hit;f.next=false;if(to||!had)begin(ctx,to)
 }
 if(!f.act){
 const before=f.charge;f.charge=Math.min(1,f.charge+dt*perk.charge*(1+ctx.surge)/REFILL);if(before<1&&f.charge>=1)ctx.full()
 }
 if(f.got&&!f.wide&&f.wave<1){f.wave=Math.min(1,f.wave+dt*(1+.2*perk.wave)*(1+ctx.surge)/REST);if(f.wave>=1)ctx.full()}
 f.near=f.act&&f.act!=='back'?null:inReach(ctx)
 f.slow=slow;f.mix=damp(f.mix,look,look>f.mix?22:9,dt)
 const now=f.act,hold=now==='hold'
 f.zoom=damp(f.zoom,!aimed?0:now==='wind'?-3:now==='jab'?4:hold?(big?13*(1-smoothstep(f.t/M.hold,.6,1)):3):0,hold?5:14,dt)
 // He leans back from the kick and rolls with the slash.
 f.roll=damp(f.roll,big?now==='wind'?.035:now==='jab'||hold&&f.t<.5?-.05:0:f.move==='kick'?now&&now!=='back'?.055:0:now==='wind'?.05*f.side:now&&now!=='back'?-.075*f.side:0,12,dt)
 // What the arm shows: a slow burn while it waits, bright with somebody in reach, white hot as it lands.
 const arm=now&&f.move!=='kick';f.fill=arm&&now!=='back'?1:f.charge
 const lit=big?1:.62,want=arm&&now==='wind'?1.15*lit:arm&&now==='jab'?1.3*lit:arm&&hold?(1.2-.8*smoothstep(f.t/M.hold,.2,1))*lit:arm?.15:f.charge<1?.42:f.near?.85:.24
 f.glow=damp(f.glow,want,arm&&now==='wind'?16:7,dt)
 return slow
}
export function tickThrown(world,ctx){
 tickFlying(world,ctx)
 for(const m of cracks)if(m.visible){m.age+=world;m.material.opacity=Math.min(1,Math.max(0,(40-m.age)/4));if(m.age>40)m.visible=false}
}
