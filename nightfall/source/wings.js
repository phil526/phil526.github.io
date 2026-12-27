import * as T from 'three'
import {V,glow} from './city'
import {plain} from './quality'
import {kit,grown,pathing,polish,room,glazing,white,bone,steel,ink,STONE,STEEL,RAW,PAINT,HEX,VINYL} from './kit'
import {ends,masts,GROW,HALF,HALL,SIDE,TOP,LIFT,STAIR} from './labs'
import {tanks,racks} from './facility'
import {powerGrid,powered,relay,lampOf} from './grid'
import {ring} from './exhibits'
import {floorVault} from './vaults'
import {mist} from './mist'
import {piece,carriers} from './life'
import {stores} from './props'

// Floors 2 to 4 of the Sanei tower. They have the lifts, the stairs and the size of the research floor (labs.js)
// but no two are laid out alike, and each has its own work to do before the lift opens:
//  2 Cryogenics     the cold store, the well and the archive. Three coolant valves; each one fills the next room
//                   with fog that hides him, and freezes whoever stands at the vents.
//  3 Robotics       one open test range with cover that rises and sinks. Three reactor cores hold up the force
//                   walls: shoot them, or reach in and draw them out without a sound.
//  4 Neural link    a library of machines in the dark. Three uplinks, each copied while he stays beside it.
// The way always goes on towards -z.
const g2=v=>v.toFixed(2),seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647
const END=-HALF
// Light: long tubes (x, y, k) all the way down, lights of their own (x, y, z, colour, strength), a wash on the walls
const lit=({tubes,tone,base=.03,spots=[],extra='',trim=1})=>`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 gloss=0.;
 if(p.z<-${HALF}.05||p.x>${g2(HALL)}&&p.z<-25.&&p.y<5.)return vec3(.93,1.,1.02)*(strip(p,n,${g2(STAIR.x)},${p_()},3.4)+.07)*dim*2.2+accent*.12;
 vec3 e=vec3(${tone.map(g2)})*(${g2(base)}+${tubes.map(([x,y,k])=>`strip(p,n,${g2(x)},${g2(y)},${g2(k)})`).join('+')});
 e+=accent*(strip(p,n,-${g2(SIDE)},.4,.5)+strip(p,n,${g2(SIDE)},.4,.5))*${g2(trim)};
 ${spots.map(([x,y,z,c,k])=>`{vec3 d=vec3(${g2(x)},${g2(y)},${g2(z)})-p;float q=length(d);e+=vec3(${c.map(g2)})*(max(0.,dot(n,d/q))*.85+.15)*${g2(k)}/(q*q+7.);}`).join('\n ')}
 ${extra}
 float wave=pow(max(0.,sin(clock*4.6+floor(p.z/8.)*1.4)),3.);
 gloss=(${tubes.map(([x,y])=>`sheen(p,r,${g2(x)},${g2(y)},.2)`).join('+')})*dim*1.9;
 return e*mix(.6,1.,smoothstep(0.,.9,p.y+abs(n.y)*2.))*dim+vec3(.5,.02,.012)*alarm*(.16+.16*wave);
 }`
const p_=()=>g2(8.8*GROW)

function frame(n,f,helpers,{light,dim=.46,fog,density,sky=0xdceeff,ground=0x3a4248,bulbs,paint,floor,floorCoat=STONE,roof=0x1b2025}){
 const world=new T.Scene(),root=new T.Group();root.position.y=5*n;world.add(root)
 world.background=new T.Color(fog);world.fog=new T.FogExp2(fog,density);world.add(new T.HemisphereLight(sky,ground,.5))
 for(const [x,y,z,c,i,d] of bulbs){const l=new T.PointLight(c,i,d,1.7);l.position.set(x,y,z);root.add(l)}
 const k=kit(root,{recipe:lit(light),accent:f.color,dim,origin:[0,5*n,0]}),{block,wall,lamp,sticker}=k,s={k,root,world,n,f,sign:helpers.sign,big:grown(k,GROW),glass:glazing(root,k.walls),fog:mist(root),stock:stores(k,root),beacons:[],jobs:[],helpers,density,area(){},paint}
 block(0,-.1,0,2*SIDE,.2,2*HALF,floor,{seam:1,coat:floorCoat});block(0,TOP+.6,0,2*SIDE,.2,2*HALF,roof)
 for(const e of [-1,1]){block(e*(SIDE+.15),TOP/2,0,.3,TOP+1,2*HALF,paint,{seam:1});wall(e*SIDE,e*(SIDE+.3),0,TOP,-HALF,HALF)
  block(0,(5.5+TOP+.6)/2,e*(HALF+.03),2*SIDE,TOP-4.9,.2,paint,{seam:1})}
 ends(k,{n,f,root,skyPane:helpers.pane,sign:helpers.sign,wall:paint})
 // The stairs have a room of their own in the corner
 block((HALL+SIDE)/2,TOP/2-1.2,-25,SIDE-HALL,TOP-2.4+2.4,.3,paint,{seam:1});wall(HALL,SIDE,0,TOP,-25.15,-24.85);block((HALL+SIDE)/2,5.02,-30,SIDE-HALL,.2,10,0x2a3036);block(HALL,(5+TOP)/2,-30,.24,TOP-4.6,10,paint,{seam:1});wall(HALL-.12,HALL+.12,4.9,TOP,-35,-25)
 lamp((HALL+SIDE)/2,3.2,-24.82,SIDE-HALL,.04,.03);sticker('evac',14,1.7,-24.84,.9,.9);sticker('exit',12.6,1.7,-24.84,.9,.9)
 return s
}
// A wall from side to side at z with one way through it, at door, and the control for it at at (both x). Over it a
// long window high up, so that the next room shows its light.
function bar(s,z,{door,win=[-9,5],tall=[4.9,7.6],color,name,next}){
 const {k,f}=s,{block,lamp,wall,sticker,grille}=k,c=color??s.paint,w=1.72,H=4.42,[a,b]=win,[lo,hi]=tall
 const slab=(x0,x1,y0,y1)=>x1-x0>.02&&y1-y0>.02&&block((x0+x1)/2,(y0+y1)/2,z,x1-x0,y1-y0,.4,c,{seam:1})
 slab(-SIDE,door-w,0,lo);slab(door+w,SIDE,0,lo);slab(door-w,door+w,H,lo);slab(-SIDE,a,lo,hi);slab(b,SIDE,lo,hi);slab(-SIDE,SIDE,hi,TOP+.6)
 wall(-SIDE,door-w,0,TOP,z-.2,z+.2);wall(door+w,SIDE,0,TOP,z-.2,z+.2);wall(door-w,door+w,H,TOP,z-.2,z+.2)
 const pane=new T.Mesh(new T.PlaneGeometry(b-a,hi-lo),new T.MeshBasicMaterial({color:f.color,transparent:true,opacity:.07,depthWrite:false,side:T.DoubleSide}));pane.position.set((a+b)/2,(lo+hi)/2,z);s.root.add(pane)
 for(let i=0,m=Math.round((b-a)/2);i<=m;i++)block(a+(b-a)*i/m,(lo+hi)/2,z,.12,hi-lo,.3,ink);for(const y of [lo,hi])block((a+b)/2,y,z,b-a+.3,.18,.62,steel)
 for(const e of [-1,1]){const ry=e>0?0:Math.PI,Z=z+e*.215;block(0,.09,Z,2*SIDE,.18,.08,steel);lamp(0,.24,z+e*.22,2*SIDE,.03,.02);lamp(0,4.62,z+e*.24,2*SIDE,.05,.03);block(0,4.5,z+e*.23,2*SIDE,.14,.08,0x59646b,{coat:STEEL})
  for(let x=-18;x<=18;x+=4.5)if(Math.abs(x-door)>2.6){block(x,2.3,z+e*.24,.28,4.5,.12,0x59646b,{coat:STEEL});sticker('drip',x+1.3,3.4,Z+e*.004,1.4,1.7,ry)}
  for(const x of [-16,16])if(Math.abs(x-door)>2.6){grille('fan',x,8.8,z+e*.212,2.6,1.2,ry);sticker(e>0?'keep':'evac',x+1.6,1.8,Z+e*.006,.8,.8,ry)}
  sticker('stripes',door,.013,z+e*1.1,3.2,.4,0,true)}
 s.sign(door,5.6,z+.23,3.6,.7,next,f.color);s.beacons.push([door-2.6,5.4,z+.2,0,1.5]);if(name)s.sign((a+b)/2,8.7,z+.23,9,1.3,name,f.color)
}
// The rest of what every floor needs, and the floor itself for the game. zones: z of each wall nobody sees through
function close(s,{way,words,zones=[],walk=()=>true,shine=.72,extra={},tick,reset}){
 const {k,f,n,root,world}=s,{pane,rainTime,sign}=s.helpers,up=Math.min(5,n+2)
 const cabinets=(f.vaults||[]).map(([x,z])=>floorVault(k,x,z))
 masts(k,f)
 const grid=powerGrid(k,sign,{way,words,lift:[LIFT,END],stair:{x:HALL,z:-HALF+3.6,w:2.6,label:'階段  STAIRS ▲ '+up+'F'},accent:f.color,n})
 s.grid=grid;s.stock.finish();k.finish({n,color:f.color});polish(root,2*SIDE,2*HALF,shine);if(!plain)polish(root,2*STAIR.half,1.4,.4,STAIR.x,END-.5);s.glass.finish()
 const inside=(x,z)=>(Math.abs(x)<SIDE-.2&&Math.abs(z)<HALF-.35)||(Math.abs(x-STAIR.x)<STAIR.half-.15&&z<0&&z>-HALF-12.6*GROW)
 const nav=pathing(k.walls,{x0:-SIDE-.5,x1:SIDE+.5,z0:-HALF-.5,z1:HALF+.5,region:(x,z)=>Math.abs(x)<SIDE-.5&&Math.abs(z)<HALF-.5&&!(z<1.4-HALF&&Math.abs(x)<4.2)&&!(x>HALL-.3&&z<-24.4)&&walk(x,z)})
 const l=room({world,root,k,glass:s.glass,nav,cabinets,beacons:s.beacons,inside,grid,fog:s.fog,ceiling:TOP,hall:14,stairs:{...STAIR,top:-HALF-10.4*GROW,room:p=>p.x>HALL+.4&&p.z<-25.3||p.z<-HALF-.6&&p.x>HALL-1},half:HALF,sealed:()=>grid.vault.open<.95,crew:s.crew||[],refuges:s.refuges||[],chats:[],
 split:(a,b)=>zones.some((z,j)=>a.z<z!==b.z<z&&!grid.passed(j)),
 entry:{x:0,z:HALF},exits:[{x:LIFT,z:-HALF,kind:'main',to:n+1}],
 heightAt(x,z){return z<STAIR.z0&&Math.abs(x-STAIR.x)<STAIR.half+.1?T.MathUtils.clamp((STAIR.z0-z)/(STAIR.z0-STAIR.z1),0,1)*STAIR.rise:0},
 update(t,dt,at){rainTime.value=t;s.fog.time.value=t;for(const j of s.jobs)j(t,dt,at,this.alarmed());tick?.(t,dt,at,this);this.tick(t,dt,at)},...extra})
 if(reset){const was=l.reset;l.reset=function(){was.call(l);reset(l)}}
 return l
}
// ---------------------------------------------------------------- 2: the cold
// A valve instead of a breaker: the same handle, on a manifold white with frost, the pipe it feeds going up the wall.
function valve(k,sign,x,z,i,total,accent){
 const {block,lamp,sticker}=k
 for(const e of [-1,1]){block(x+e*1.15,2.3,z+.34,.42,4.6,.42,0xb9c6ca,{coat:STEEL});for(const y of [.5,1.7,2.9,4.1])block(x+e*1.15,y,z+.34,.6,.14,.6,0x7d8f96,{coat:STEEL});sticker('frost',x+e*1.15,1.2,z+.56,.5,1.2);sticker('flow',x+e*1.15,2.3,z+.56,.4,.4)}
 block(x,3.4,z+.34,2.6,.36,.36,0xb9c6ca,{coat:STEEL});lamp(x,3.18,z+.53,2.0,.03,.02,accent)
 const r=relay(k,(X,Y,Z,w,h,t,c)=>sign(X,Y,Z,w,h,'冷却弁  VALVE '+(i+1)+' / '+total,0x9feeff),x,z,i,total,accent);return r
}
export function buildCryo(n,f,helpers){
 const POOL=[0,-.5],R=6.6
 const s=frame(n,f,helpers,{fog:0x16303c,density:.016,sky:0xcdf3ff,ground:0x24414c,paint:0xa9b9be,floor:0x8fa3aa,roof:0x18242a,dim:.44,
 bulbs:[[0,6,23,0xbfefff,46,26],[0,5.5,-.5,0x6fe6ff,90,24],[-6,6,-24,0xbfefff,46,26]],
 light:{tubes:[[-9.5,10.3,1.9],[9.5,10.3,1.9]],tone:[.74,.95,1.04],base:.05,spots:[[POOL[0],4.6,POOL[1],[.22,.85,1.],34],[POOL[0],.9,POOL[1],[.10,.55,.75],12]],
  extra:`{vec2 q=p.xz*.24+p.y*vec2(.13,.17);float a_=texture2D(cloud,q+clock*vec2(.011,.008)).r,b_=texture2D(cloud,q*1.13+.4-clock*vec2(.010,-.011)).r,w_=exp(-dot(p.xz-vec2(0.,-.5),p.xz-vec2(0.,-.5))*.006);e+=vec3(.2,.8,1.)*w_*(.02+.55*pow(1.-smoothstep(0.,.10,abs(a_-b_)),2.));}`}})
 const {k,root}=s,{block,lamp,cover,wall,shade,sticker,screen,grille}=k,c=f.color,r=seeded(22)
 for(const x of [-9.5,9.5])for(let i=0;i<8;i++){block(x,10.5,30.6-i*8.7,.7,.18,7.4,steel);lamp(x,10.38,30.6-i*8.7,.32,.04,7.0,0xe4fbff)}
 // ---- the store: great flasks in rows, set so that the way through them bends
 const flasks=[];for(const [z,xs] of [[29,[-14.5,-9.5,-5.2,6.2,11,16]],[23.6,[-17,-11.6,-2.4,2.4,8.4,14.4]],[18.2,[-14,-8,-3.4,5.6,17]]])for(const x of xs)flasks.push([x,z,0,true])
 tanks(s,flasks,{r:1.05,h:4.1,color:c,deep:.5})
 for(const [x,z] of flasks){block(x,6.6,z,.3,2.6,.3,0xb9c6ca,{coat:STEEL});sticker('frost',x,.02,z,4,4,0,true,0xcfeaf2);if(r()>.4)s.jobs.push(vapour(s,x+(r()-.5)*2,.2,z+1.3*(r()>.5?1:-1),1.6+r()))}
 for(const z of [29,23.6,18.2]){block(0,7.9,z,40,.34,.34,0x8ea2a9,{coat:STEEL});block(0,7.5,z+.4,40,.16,.16,0x3f7fa0,{coat:STEEL});for(let x=-18;x<19;x+=6)block(x,9.3,z,.08,3,.08,steel)}
 for(const [x,z] of [[-19.4,32],[-19.4,15.5],[19.4,20.6],[19.4,32]]){cover(x,z,2.6,1.6,1.1,0x9fb0b6);screen(x,1.6,z,1.4,.7,x<0?Math.PI/2:-Math.PI/2,1);sticker('bio',x,.7,z+.82,.5,.5)}
 bar(s,13,{door:13.5,name:'冷却  THE WELL',next:'冷凍井  WELL  ▶'})
 // ---- the well: a pool of coolant under a column as thick as a house, and a walk all round it
 const [X,Z]=POOL;s.jobs.push(piece(k,'reservoir',Z,{root,updates:k.updates,color:c,fog:s.fog}))
 for(let i=0;i<24;i++){const a=i*Math.PI/12,x=X+Math.sin(a)*(R+.25),z=Z+Math.cos(a)*(R+.25);block(x,.52,z,1.82,1.04,.5,0x93a5ab,{ry:a});block(x,1.08,z,1.9,.08,.62,steel,{ry:a});lamp(X+Math.sin(a)*(R+.52),.3,Z+Math.cos(a)*(R+.52),1.7,.04,.02,c,{ry:a});if(i%2)block(X+Math.sin(a)*(R+.53),.62,Z+Math.cos(a)*(R+.53),.5,.4,.05,0x59646b,{ry:a,coat:STEEL})}
 for(let i=0;i<7;i++){const q=(i-3)*2*(R+.5)/7,h=Math.sqrt(Math.max(0,(R+.5)**2-(Math.max(0,Math.abs(q)-(R+.5)/7))**2));wall(X-h,X+h,0,1.1,Z+q-(R+.5)/7,Z+q+(R+.5)/7).pool=true}
 const pool=new T.Mesh(new T.CircleGeometry(R,48).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:{t:{value:0},c:{value:new T.Color(c)}},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float t;uniform vec3 c;varying vec2 q;void main(){float r=length(q),w=sin(r*3.-t*1.6)*.5+sin(q.x*2.1+t*.9+sin(q.y*1.7-t*.6)*1.6)*.5,k=pow(.5+.5*w,5.);gl_FragColor=vec4(c*(.16+.5*k+.5*exp(-r*.42))+vec3(.5)*k*k*.5,1.);\n#include <colorspace_fragment>\n}'}));pool.position.set(X,.72,Z);root.add(pool);k.updates.push(t=>pool.material.uniforms.t.value=t)
 for(let i=0;i<6;i++){const a=i*Math.PI/3+.26,x=X+Math.sin(a)*(R+.25),z=Z+Math.cos(a)*(R+.25);block(X+Math.sin(a)*4.6,8.9,Z+Math.cos(a)*4.6,.36,.36,9,0xb9c6ca,{ry:a,coat:STEEL});block(x,5,z,.3,7.9,.3,0x8ea2a9,{coat:STEEL});for(const y of [2.2,5,7.8])block(x,y,z,.46,.12,.46,steel);s.jobs.push(vapour(s,x,1.2,z,1.2,Math.sin(a)*.8,Math.cos(a)*.8))}
 // Compressors in the corners, good to stand behind
 for(const [x,z,w,d] of [[-16.5,8.6,3.4,2.2],[-10.6,8.2,2.2,2.2],[16.8,3.4,3,2.2],[11.2,-8.6,3,2],[-16.8,-2.2,2.6,3],[17,-8.4,3,2.4],[-11.4,-6.8,2.4,1.8],[10.6,6.8,2.2,1.6]]){cover(x,z,w,d,1.5,0x93a5ab,{coat:STEEL});block(x,1.54,z,w+.1,.08,d+.1,steel);grille('fan',x,1.585,z,Math.min(w,d)*.75,Math.min(w,d)*.75,0,1);for(const e of [-1,1])grille('louvre',x,.8,z+e*(d/2+.005),w*.7,.8,e>0?0:Math.PI);lamp(x,.12,z,w+.02,.03,d+.02,c);sticker('frost',x-w*.2,1.0,z+d/2+.02,1.2,1.2)}
 bar(s,-13.5,{door:-13.5,win:[-5,9],name:'保管庫  ARCHIVE',next:'◀  保管庫  ARCHIVE'})
 // ---- the archive: walls of drawers in the frost, long lanes with gaps, and the last valve before the lift
 for(const [x,z0,z1] of [[-17.2,-17.4,-23.4],[-12.4,-20.6,-28],[-7.2,-16.8,-22.6],[-2.2,-19.4,-25.2],[3,-16.8,-22],[7.6,-19.6,-25.6],[14,-16.4,-22.4]]){const l=z0-z1,m=(z0+z1)/2;block(x,1.75,m,1.3,3.5,l,0xa9b9be);wall(x-.65,x+.65,0,3.5,z1,z0);shade(x,m,1.8,l+.6);block(x,3.55,m,1.4,.1,l+.1,steel);
  for(const e of [-1,1]){const X_=x+e*.66;for(let j=0;j<5;j++)for(let i=0,q=Math.round(l/1.0);i<q;i++){const zz=z0-(i+.5)*l/q;block(X_,.42+j*.66,zz,.03,.58,l/q-.08,r()<.16?0x7f939a:0xc6d4d8,{coat:STEEL});block(X_+e*.03,.58+j*.66,zz,.03,.03,.3,steel);if(r()<.5)lamp(X_+e*.02,.28+j*.66,zz+.3,.012,.035,.07,r()<.12?0xff5a3a:c)}lamp(X_,3.42,m,.03,.03,l,c);sticker('frost',X_+e*.03,.8,z0-1.2,1.8,1.8,e*Math.PI/2);sticker('frost',X_+e*.03,2.2,z1+1.3,1.6,2,e*Math.PI/2)}}
 for(const [x,z,w] of [[-17.5,-30.6,3],[5.4,-30.2,2.8],[-3.2,-28.6,2.4]]){cover(x,z,w,1.1,1.05,0x9fb0b6);screen(x,1.5,z,1.2,.6,0,1);lamp(x,.1,z,w+.02,.03,1.12,c)}
 // The last one hangs on a block of its own beside the lift
 block(-9.6,2.4,-29.6,4.2,4.8,1,0xa9b9be,{seam:1});wall(-11.7,-7.5,0,4.8,-30.1,-29.1);block(-9.6,4.84,-29.6,4.4,.1,1.2,steel);lamp(-9.6,.12,-29.08,4.2,.04,.02,c);sticker('three',-9.6,3.9,-29.07,1,1)
 for(const [x,z] of [[-19,14.4],[19.6,-11.6],[18.6,28.6]])s.stock.put('gas_cylinder',x,z,r()*3);s.stock.put('hand_truck',19.4,-15.2,.4);s.stock.put('step_ladder',-19.2,-11.8,.8)
 s.beacons.push([-20.9,6.4,24,Math.PI/2,1.6],[20.9,6.4,0,-Math.PI/2,1.6],[-20.9,6.4,-20,Math.PI/2,1.6])
 s.crew=[{who:'voss',x:-19.4,z:14.2,look:Math.PI,does:'unit'},{who:'tanaka',x:14.6,z:-6.4,look:2.6,does:'unit'}];s.refuges=[[-19.6,30],[19.6,24],[19.4,-3],[-19.6,-9],[-19.4,-15]]
 // The fog a valve lets out: it fills the room beyond and thins again. While it hangs there he is hard to make out.
 const HOLD=26,vents=[[[8,9],[-8,8.6],[14,-4],[-14,-4]],[[-9.8,-18],[.4,-17.6],[11,-17.4],[-14.6,-24]],[[-4,-31],[4,-32]]],veil={t:0,j:0,k:0},night=s.world.fog.color.clone(),pale=new T.Color(0x5f8a99)
 for(const list of vents)for(const [x,z] of list){block(x,10.0,z,.5,1.4,.5,0xb9c6ca,{coat:STEEL});block(x,9.3,z,.9,.16,.9,steel);for(let i=0;i<4;i++)lamp(x,9.2,z,.8-.16*i,.02,.05,c,{ry:i*.785})}
 const l=close(s,{zones:[13,-13.5],shine:.8,words:{goal:'Open the coolant',take:'Open the valve',step:'VALVE',open:'THE FOG HIDES YOU',done:'COOLANT GONE  //  LIFT AND STAIRS THAWING'},
 way:[{make:valve,at:[8.4,13.2],door:[13.5,13],run:[[8.8,.02,13.5],[8.8,.02,13.9],[11.6,.02,13.9],[11.6,.02,13.4],[11.6,4.4,13.3]]},{make:valve,at:[-8.4,-13.3],door:[-13.5,-13.5],run:[[-8.8,.02,-13],[-8.8,.02,-12.6],[-11.6,.02,-12.6],[-11.6,.02,-13.1],[-11.6,4.4,-13.2]]},{make:valve,at:[-9.6,-29.1],run:[[-9.2,.02,-28.7],[-9.2,.02,-28.3],[-6.4,.02,-28.3],[-6.4,.02,-33.4],[-5.8,.02,-33.4],[-5.8,5,-33.6]]}],
 extra:{veil,vented(j,enemies){veil.t=HOLD;veil.j=j;const out=[];for(const e of enemies)if(e.hp&&!e.dormant&&!e.drone&&!e.turret&&vents[j]?.some(([x,z])=>Math.hypot(e.p.x-x,e.p.z-z)<4.6)){e.stun=Math.max(e.stun||0,6);out.push(e)}return out}},
 reset(){veil.t=veil.k=0;s.world.fog.density=s.density;s.world.fog.color.copy(night);s.world.background.copy(night)},
 tick(t,dt,at){
  veil.t=Math.max(0,veil.t-dt);const want=Math.min(1,veil.t/5);veil.k+=(want-veil.k)*(1-Math.exp(-dt*1.2));s.world.fog.density=s.density*(1+2.2*veil.k);s.world.fog.color.copy(night).lerp(pale,.8*veil.k);s.world.background.copy(s.world.fog.color)
  if(veil.t>HOLD-6)for(const [x,z] of vents[veil.j]||[])if(Math.random()<dt*14){const a=Math.random()*6.3;s.fog.puff(x,9,z,{vx:Math.sin(a)*1.4,vy:-4.6,vz:Math.cos(a)*1.4,life:2.6,size:4.2,color:0xbfe6f2,wide:.4})}
  if(veil.k>.1&&at&&Math.random()<dt*9*veil.k){const a=Math.random()*6.3,d=3+Math.random()*7;s.fog.puff(at.x+Math.sin(a)*d,.5+Math.random(),at.z+Math.cos(a)*d,{vx:.3,vy:.1,vz:.2,life:4,size:5.5,color:0x9fcad8})}
 }})
 return l
}
// A wisp that comes off something cold, now and then
function vapour(s,x,y,z,size=1.5,vx=0,vz=0){let next=Math.random()*3;return (t,dt,at)=>{if(at&&Math.hypot(at.x-x,at.z-z)>18)return;if((next-=dt)<0){next=.35+Math.random()*.6;s.fog.puff(x,y,z,{vx:vx+(Math.random()-.5)*.5,vz:vz+(Math.random()-.5)*.5,vy:.04,life:3,size:size*1.4,color:0x9cc6d4})}}}

// ---------------------------------------------------------------- 3: the test range
// A reactor core on its stand: it can be shot to pieces, or drawn out by hand
function reactor(s){return (k,sign,x,z,i,total,accent)=>{
 const {block,lamp,sticker,wall,shade}=k,y=1.55,g=new T.Group();g.position.set(x,y,z);k.root.add(g)
 block(x,.3,z,2.5,.6,2.5,0x3a4248,{coat:STEEL});block(x,.64,z,2.6,.08,2.6,0x9aa4a9,{coat:STEEL});lamp(x,.4,z,2.52,.05,2.52,accent);wall(x-1.25,x+1.25,0,.7,z-1.25,z+1.25);shade(x,z,3,3);for(const e of [-1,1])sticker('stripes',x,.014,z+e*1.75,2.8,.4,0,true)
 for(const a of [-1,1])for(const b of [-1,1]){block(x+a*1.05,1.75,z+b*1.05,.2,2.3,.2,0x59646b,{coat:STEEL});wall(x+a*.95,x+a*1.15,0,2.9,z+b*.95,z+b*1.15);lamp(x+a*.93,1.7,z+b*.93,.05,1.6,.05,accent)}block(x,2.95,z,2.5,.16,2.5,0x3a4248,{coat:STEEL});block(x,3.6,z,.5,1.2,.5,0x59646b,{coat:STEEL});for(let q=0;q<3;q++)block(x+(q-1)*.3,6.9,z,.09,6,.09,[0x9a3324,0x15181b,0xc8a03a][q],{coat:RAW})
 for(const e of [-1,1])sign(x,3.3,z+e*1.27,1.7,.36,'炉心  CORE '+(i+1)+' / '+total,0xffb8a0,e>0?0:Math.PI)
 const hot=new T.MeshBasicMaterial({color:0xffd9c8}),ball=new T.Mesh(new T.IcosahedronGeometry(.36,3),hot);g.add(ball)
 const hoops=[ring(g,0,0,0,.58,.03,accent),ring(g,0,0,0,.70,.018,0xffa070)],halo=glow(k.root,x,y,z,4.2,4.2,accent)
 const r={x,z:z+1.7,i,on:false,t:9,grip:ball,core:true,pull(q){g.position.z=z+q*.9;g.position.y=y-.15*q},
 set(on){r.on=on;r.t=on?0:9;e.hp=on?0:e.max;g.visible=!on;g.position.set(x,y,z);halo.material.opacity=on?.0:.5},
 tick(dt,t){r.t+=dt;if(r.on)return;hit=Math.max(0,hit-dt*6);const b=1+.1*Math.sin(t*9+i)+.4*hit;ball.scale.setScalar(b);hot.color.setHex(hit>.3?0xffffff:0xffd9c8);hoops[0].rotation.set(t*1.3,t*.7,0);hoops[1].rotation.set(.6,-t*1.9,t);halo.material.opacity=.42*b}}
 let hit=0
 const ray=new T.Ray(),at=new V(),near=new V(),R=.74,mid=new V(x,y,z)
 const e={boss:true,heart:true,turret:true,reactor:true,name:'CORE',g,p:mid,hp:16,max:16,down:0,flinch:0,duck:0,stun:0,alert:true,memory:0,pulse:new T.Object3D(),aura:new T.Object3D(),head:new T.Object3D(),part:i}
 e.open=()=>false
 e.probe=(from,d)=>{if(!e.hp)return null;e.far=from.distanceTo(mid)>34;const q=at.copy(mid).sub(from).dot(d);if(q<0)return null;ray.set(from,d).closestPointToPoint(mid,near);const o=near.distanceToSquared(mid);if(o>R*R)return null;const l=Math.max(0,q-Math.sqrt(R*R-o));return {dist:l,point:from.clone().addScaledVector(d,l)}}
 // Only the one whose wall he stands at: the others are behind theirs
 e.take=(amount,kind)=>{if(!e.hp||e.far||s.grid.next!==r)return 0;hit=1;e.hp=Math.max(0,e.hp-amount*(kind==='heavy'?1.6:1));if(!e.hp)s.burst?.(r);return amount}
 r.e=e;s.cores.push(r);return r
}}
// A wall of force from side to side, held up by one of them
function field(s,z,H=6.4){
 const {k,f,root}=s,{block,lamp,sticker,wall}=k,mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:{value:0},on:{value:1},c:{value:new T.Color(f.color)}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float t,on;uniform vec3 c;varying vec2 q;void main(){vec2 r=vec2(1.,1.7320508),h=r*.5,p=q*1.15,a=mod(p,r)-h,b=mod(p-h,r)-h,g=abs(dot(a,a)<dot(b,b)?a:b);float line=smoothstep(.42,.5,max(g.x,dot(g,r*.5))),sweep=pow(.5+.5*sin(q.y*1.7-t*2.6+sin(q.x*.4+t)*.6),6.);float top=smoothstep(on*${g2(H)}-${g2(H/2)},on*${g2(H)}-${g2(H/2)}-.7,q.y);gl_FragColor=vec4(c*(.05+.30*line+.14*sweep*(.35+line))*top,1.);}`})
 const m=new T.Mesh(new T.PlaneGeometry(2*SIDE,H),mat);m.position.set(0,H/2,z);m.renderOrder=3;root.add(m);k.updates.push(t=>mat.uniforms.t.value=t)
 block(0,.05,z,2*SIDE,.1,.5,steel);lamp(0,.11,z,2*SIDE,.03,.14);for(const e of [-1,1])sticker('stripes',0,.013,z+e*.7,2*SIDE,.5,0,true)
 for(let x=-21;x<=21;x+=7){block(x,H/2,z,.36,H,.5,0x2b3338,{coat:STEEL});for(const e of [-1,1])lamp(x,H/2,z+e*.26,.1,H-.6,.02);wall(x-.2,x+.2,0,H,z-.25,z+.25)}block(0,H+.1,z,2*SIDE,.24,.5,0x2b3338,{coat:STEEL})
 return powered(.9,o=>{mat.uniforms.on.value=1-o;m.visible=o<1},[wall(-SIDE,SIDE,0,H,z-.12,z+.12)],{wait:.35})
}
export function buildRange(n,f,helpers){
 const Z1=12,Z2=-12
 const s=frame(n,f,helpers,{fog:0x1c1a1b,density:.0105,sky:0xffe9df,ground:0x3c3634,paint:0x585e64,floor:0x6d7276,floorCoat:STONE,roof:0x121518,dim:.5,
 bulbs:[[0,8,23,0xfff0e6,60,30],[0,8,0,0xffd8c8,60,30],[-3,8,-24,0xfff0e6,60,30]],
 light:{tubes:[[-7.5,10.4,2.9],[7.5,10.4,2.9]],tone:[1.,.95,.90],base:.04,spots:[[-9,1.8,17.5,[1.,.30,.16],9],[9,1.8,-6.5,[1.,.30,.16],9],[-6,1.8,-26,[1.,.30,.16],9]],
  extra:`e+=accent*(exp(-abs(p.z-${g2(Z1)})*.7)+exp(-abs(p.z-${g2(-Z2)}*-1.)*.7))*.05*(1.-smoothstep(4.,8.,p.y));`}})
 s.cores=[]
 const {k,root}=s,{block,lamp,cover,wall,shade,sticker,screen,grille}=k,c=f.color,r=seeded(33)
 for(const x of [-7.5,7.5])for(let i=0;i<8;i++){block(x,10.6,30.6-i*8.7,.9,.2,7.6,steel);lamp(x,10.47,30.6-i*8.7,.42,.04,7.2,0xfff4ea)}
 for(let i=0;i<8;i++)block(0,10.2,35-i*10,2*SIDE,.5,.36,0x2b3338,{coat:STEEL})
 // Lanes and distances on the floor, as on any range
 for(let i=0;i<7;i++){const z=29-i*9.4;sticker(['one','two','three','four','one','two','three'][i],i%2?6.4:-6.4,.014,z,3.4,3.4,0,true,0xb9b2ac);block(0,.006,z,25,.012,.12,0xd9a21c,{coat:PAINT})}
 for(const e of [-1,1]){
  // A service trench down each side behind a wall of armour plates: the quiet way
  block(e*12.9,.012,0,.16,.02,68,0xd9a21c,{coat:PAINT})
  for(const [a,b] of e<0?[[33,27],[23,14.6],[9.6,1.6],[-2.4,-10],[-14.4,-20],[-24,-31]]:[[33,25],[21,14.6],[9.6,4],[0,-9],[-14.4,-22.4]]){const l=a-b,m=(a+b)/2;block(e*14.4,1.35,m,.5,2.7,l,0x454c52,{coat:STEEL});wall(e*14.15,e*14.65,0,2.7,b,a);block(e*14.4,2.74,m,.7,.1,l+.1,steel);shade(e*14.4,m,1,l+.4);for(const q of [-1,1]){lamp(e*14.4+q*.27,2.5,m,.02,.04,l-.3,c);for(let i=0,w=Math.round(l/1.6);i<w;i++){block(e*14.4+q*.27,1.2,a-(i+.5)*l/w,.05,2.1,l/w-.16,0x59646b,{coat:STEEL});if(r()<.35)sticker(['hazard','keep','laser','rust'][Math.floor(r()*4)],e*14.4+q*.302,1.5,a-(i+.5)*l/w,.7,.7,q*Math.PI/2)}}}
  // Where the engineers watch from, over the trench
  block(e*17.9,4.75,2,6.4,.3,58,0x4a5157,{coat:STEEL});block(e*14.6,4.75,2,.2,.6,58,0xc9a227,{coat:PAINT});wall(e*14.7,e*SIDE,4.6,4.9,-27,31);for(let i=0;i<9;i++){block(e*15,2.3,30-i*7,.3,4.6,.3,0x3a4248,{coat:STEEL});wall(e*14.85,e*15.15,0,4.6,29.85-i*7,30.15-i*7)}
  for(let i=0;i<8;i++){const z=26.5-i*7;block(e*14.8,6.4,z,.1,3,.12,ink);screen(e*20.6,6.4,z,3.2,1.8,-e*Math.PI/2,i%2);lamp(e*17.9,4.57,z,4.6,.03,.3,0xfff0e2);block(e*17.4,5.5,z+1.4,1.2,1.2,2.4,0x59646b,{coat:STEEL});grille('louvre',e*20.96,2.4,z,2.4,1.4,-e*Math.PI/2);for(let j=0;j<3;j++)block(e*20.8,3.6+j*.24,z,.16,.14,7,[0x9a3324,0xb9c0c2,0x2b3338][j],{coat:STEEL})}
  const pane=new T.Mesh(new T.PlaneGeometry(58,2.8),new T.MeshBasicMaterial({color:0x7a5048,transparent:true,opacity:.12,depthWrite:false,side:T.DoubleSide}));pane.rotation.y=-e*Math.PI/2;pane.position.set(e*14.75,6.4,2);root.add(pane);block(e*14.75,7.9,2,.2,.3,58,steel);block(e*14.75,9.5,2,.2,3,58,0x4a5157,{coat:STEEL})
 }
 // The machine under test hangs in the middle of it
 s.jobs.push(piece(k,'walker',0,{root,updates:k.updates,color:c,fog:s.fog}))
 // Cover that rises out of the floor and sinks again
 const rising=[[-3.4,25.6,3,.8],[4.6,26.8,2.6,.8],[8.4,20.2,.8,3],[1.2,18.8,3.2,.8],[-8.6,6.4,3,.8],[8.6,5.4,3,.8],[-9.4,-5.8,.8,3],[2.4,-8.9,3,.8],[3.2,-17.6,3.2,.8],[-9.8,-17.2,3,.8],[8.4,-20.6,.8,3],[1.6,-25.4,3,.8]].map(([x,z,w,d],i)=>{
  const g=new T.Group();g.position.set(x,0,z);root.add(g);const q=kit(g,{material:k.material});q.block(0,-.62,0,w,1.24,d,0x4a5157,{coat:STEEL});q.block(0,-.02,0,w+.06,.06,d+.06,0x9aa4a9,{coat:STEEL});q.lamp(0,-.2,0,w+.02,.05,d+.02,c);for(const e of [-1,1])w>d?q.sticker('stripes',0,-.75,e*(d/2+.012),w-.2,.4,e>0?0:Math.PI):q.sticker('stripes',e*(w/2+.012),-.75,0,d-.2,.4,e*Math.PI/2);q.finish()
  block(x,.012,z,w+.3,.024,d+.3,steel);lamp(x,.026,z,w+.22,.01,d+.22,c)
  const box=wall(x-w/2,x+w/2,0,1.24,z-d/2,z+d/2),o={x,z,w,d,g,box,up:i%3!==1,k:0,next:4+i*1.3}
  o.place=()=>{g.position.y=.03+1.24*o.k;box.max.y=1.24*o.k;box.min.y=o.k<.3?-3:0};o.k=o.up?1:0;o.place();return o})
 // Blast screens as tall as a man and more, so that nobody can shoot from one end of it to the other
 for(const [x,z,w] of [[-4.4,8.8,6.6],[5.2,-4.2,5],[3.2,-14,7],[-7.2,-20.6,5]]){block(x,1.4,z,w,2.8,.44,0x4a5157,{coat:STEEL});wall(x-w/2,x+w/2,0,2.8,z-.22,z+.22);shade(x,z,w+.6,1);block(x,2.86,z,w+.14,.12,.6,steel);for(const e of [-1,1]){const ry=e>0?0:Math.PI;lamp(x,.14,z+e*.235,w,.04,.02,c);sticker('stripes',x,2.5,z+e*.232,w-.4,.36,ry);for(let i=0,q=Math.round(w/1.6);i<q;i++)block(x-w/2+(i+.5)*w/q,1.3,z+e*.24,w/q-.16,1.9,.06,0x59646b,{coat:STEEL});for(let i=0;i<4;i++)sticker('crack',x+(r()-.5)*w*.8,.8+r()*1.3,z+e*.275,.5+r()*.6,.5+r()*.6,ry)}}
 // What has been shot at: burnt targets on stands along the walls of armour
 for(const [x,z,a] of [[-11.8,29,.5],[11.6,16.4,-.4],[11.8,-1.4,-.5],[-12,-9.4,.4],[11,-15.6,-.6],[-12,-22,.5]]){block(x,1.1,z,.1,2.2,.1,steel);block(x,1.5,z,.7,1.3,.08,0xb9b2ac,{ry:a});block(x,2.35,z,.34,.4,.08,0xb9b2ac,{ry:a});sticker('crack',x+Math.sin(a)*.06,1.5,z+Math.cos(a)*.06,.7,.9,a);block(x,.05,z,.9,.1,.6,steel,{ry:a});wall(x-.3,x+.3,0,2.4,z-.2,z+.2)}
 for(const [name,x,z,a] of [['tool_chest',-18.6,29,1.57],['oil_drum',19,27,0],['oil_drum',19.2,25.9,1],['wooden_crate',-19,5,.3],['storage_rack',19.4,-4,1.57],['tool_chest',19,-16,-1.57],['cable_reel',-18.8,-13.6,.6],['step_ladder',-19,-26,.7],['pallet',18.4,9.4,.2]])s.stock.put(name,x,z,a)
 s.sign(0,8.6,END+.5,9,1.2,'機械  TEST RANGE',c)
 s.beacons.push([-14.5,8.6,22,Math.PI/2,1.6],[14.5,8.6,2,-Math.PI/2,1.6],[-14.5,8.6,-18,Math.PI/2,1.6])
 s.crew=[{who:'ishii',x:-19,z:27.4,look:Math.PI/2,does:'unit'}];s.refuges=[[-19.4,20],[-19.4,8],[19.4,12]]
 const d1=field(s,Z1),d2=field(s,Z2),make=reactor(s)
 const l=close(s,{shine:.5,words:{goal:'Take out the core',take:'Draw the core out  (quiet)',step:'CORE',open:'FORCE WALL DOWN',done:'NO POWER TO THE LOCKS  //  LIFT AND STAIRS OPEN'},
 way:[{make,at:[-9,17.5],door:d1,run:[[-9,.02,16.1],[-9,.02,12.6]]},{make,at:[9,-6.5],door:d2,run:[[9,.02,-7.9],[9,.02,-11.4]]},{make,at:[-6,-26],run:[[-4.7,.02,-26],[-3.4,.02,-26],[-3.4,.02,-33.4],[-5.8,.02,-33.4],[-5.8,5,-33.6]]}],
 extra:{rising,arm(enemies,burst){l.crowd=enemies;s.burst=burst;for(const q of s.cores)if(!enemies.includes(q.e))enemies.push(q.e)}},
 reset(){rising.forEach((o,i)=>{o.up=i%3!==1;o.k=o.up?1:0;o.next=4+i*1.3;o.place()})},
 tick(t,dt,at,level){for(const o of rising){
  if((o.next-=dt)<0){const near=q=>Math.abs(q.x-o.x)<o.w/2+.8&&Math.abs(q.z-o.z)<o.d/2+.8;if(!o.up&&at&&(near(at)||level.crowd?.some(e=>e.hp&&near(e.p)))){o.next=1;continue}o.up=!o.up;o.next=o.up?9+5*r():5+3*r();o.go=true}
  if(o.go){const w=o.up?1:0;o.k+=Math.sign(w-o.k)*Math.min(Math.abs(w-o.k),dt*1.4);o.place();if(o.k===w){o.go=false;level.changed()}}}}})
 return l
}

// ---------------------------------------------------------------- 4: the library
// A console he copies from: started with a press, it runs while he stays inside the ring on the floor
function uplink(s){return (k,sign,x,z,i,total,accent)=>{
 const {block,lamp,sticker,screen,cover,shade}=k,NEED=11,REACH=4.6
 cover(x,z,1.9,.8,1.0,0x20262d,{coat:STEEL});block(x,1.05,z+.1,2.0,.07,.9,0x59646b,{coat:STEEL,rx:.18});lamp(x,.3,z,1.92,.04,.82,accent);block(x,1.95,z-.12,2.24,1.14,.06,0x15181d,{coat:STEEL});screen(x,1.95,z-.08,2.2,1.1,0,0);screen(x,1.95,z-.16,2.2,1.1,Math.PI,1);for(const e of [-1,1])block(x+e*1.16,1.6,z-.12,.08,2.4,.1,0x59646b,{coat:STEEL});for(let q=0;q<3;q++)block(x+(q-1)*.4,.02,z-1.4,.1,.04,2.2,[0x15181b,0x9a3324,0x15181b][q],{coat:RAW})
 sign(x,2.85,z-.1,2.3,.4,'複写  UPLINK '+(i+1)+' / '+total,accent)
 const m=new T.Mesh(new T.RingGeometry(REACH-.16,REACH,72).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{k:{value:0},live:{value:0},t:{value:0},c:{value:new T.Color(accent)}},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float k,live,t;uniform vec3 c;varying vec2 q;void main(){float a=fract(atan(q.x,-q.y)/6.2832+1.),d=step(a,k);vec3 o=mix(c*.35*(.6+.4*sin(a*160.-t*4.)),vec3(.55,1.,.78),d);gl_FragColor=vec4(o*(.25+.75*live),1.);}'}));m.position.set(x,.03,z);k.root.add(m)
 const grip=new T.Object3D();grip.position.set(x+.1,1.16,z+.3);k.root.add(grip)
 const beam=new T.Mesh(new T.CylinderGeometry(.22,.5,8,20,1,true),new T.MeshBasicMaterial({color:accent,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));beam.position.set(x,5.2,z);k.root.add(beam)
 const u=m.material.uniforms,r={x,z:z+1.0,i,on:false,t:9,grip,uplink:true,k:0,live:false,reach:REACH,cx:x,cz:z,pull(){},
 start(){r.live=true},
 // How far on it is. False while he is too far away for it to go on.
 copy(dt,p){const near=Math.hypot(p.x-x,p.z-z)<REACH;if(near)r.k=Math.min(1,r.k+dt/NEED);return near},
 set(on){r.on=on;r.t=on?0:9;r.k=on?1:0;r.live=false},
 tick(dt,t){r.t+=dt;u.t.value=t;u.k.value=r.k;u.live.value+=((r.live?1:r.on?.35:.12)-u.live.value)*Math.min(1,dt*4);beam.material.opacity=(r.live?.16+.06*Math.sin(t*22):0)+.3*Math.exp(-r.t*2)*(r.on?1:0)}}
 return r
}}
export function buildLibrary(n,f,helpers){
 const s=frame(n,f,helpers,{fog:0x0b0912,density:.017,sky:0xd9c8ff,ground:0x1a1622,paint:0x24232c,floor:0x2c2b36,floorCoat:STONE,roof:0x0c0b11,dim:.5,
 bulbs:[[0,6,24,0xc9a8ff,46,24],[0,4,0,0xc27aff,90,26],[-4,6,-24,0xc9a8ff,46,24]],
 light:{tubes:[[0,10.3,1.2]],tone:[.82,.74,1.05],base:.085,trim:1.5,spots:[[0,4.8,0,[.70,.38,1.],40],[-10,2.2,19.6,[.62,.36,1.],8],[10,2.2,-9.4,[.62,.36,1.],8],[-6,2.2,-28,[.62,.36,1.],8]],
  extra:`{float g_=smoothstep(.93,1.,sin(p.z*1.2566+1.57))*step(.5,n.y)*step(p.y,.1);e+=accent*g_*(.05+.6*pow(.5+.5*sin(p.x*.5-clock*3.+floor(p.z*.2)*2.),10.));}`}})
 const {k,root}=s,{block,lamp,cover,wall,shade,sticker,screen,grille}=k,c=f.color,r=seeded(44)
 block(0,10.5,0,1.2,.2,68,steel);lamp(0,10.38,0,.2,.04,67,0xd9c4ff)
 // A shelf of machines as tall as three men, lights running along it. along x from a to b
 const shelf=(z,a,b,h=4.6)=>{const l=b-a,m=(a+b)/2;block(m,h/2,z,l,h,1.3,0x15161c,{coat:STEEL});wall(a,b,0,h,z-.65,z+.65);shade(m,z,l+.6,2);block(m,h+.08,z,l+.14,.16,1.46,0x3a3a48,{coat:STEEL});lamp(m,.1,z,l+.02,.05,1.33,c)
  for(const e of [-1,1]){const Z=z+e*.655,q=Math.max(1,Math.round(l/1.25));for(let i=0;i<q;i++){const x=a+(i+.5)*l/q,w=l/q;block(x-w/2+.03,h/2,Z,.06,h-.2,.05,0x4c4c5c,{coat:STEEL});for(let j=0;j<6;j++){const y=.45+j*(h-.6)/6,v=r();block(x+.02,y,Z,w-.14,.5,.03,v<.3?0x2a2a36:0x1c1d26,{coat:STEEL});const n_=1+Math.floor(r()*3);for(let t=0;t<n_;t++)lamp(x-w*.34+r()*w*.6,y+.14-t*.12,Z+e*.02,.05+.22*r(),.028,.01,[c,0x7fefff,c,0xf0e2ff,0xff5a7a][Math.floor(r()*r()*5)])}}
   if(l>3)sticker('code',a+.8,1.7,Z+e*.03,.5,.4,e>0?0:Math.PI)}}
 // ---- the stacks: rows across, two gaps in each, never in line
 for(const [z,runs] of [[30,[[-17.5,-9.6],[-6.4,-3.2],[3.4,11],[14.4,21]]],[25.4,[[-21,-14.2],[-11,-1.8],[1.8,7.2],[10.6,17.6]]],[20.8,[[-17.8,-13.4],[-6.6,3.4],[6.8,13.6],[16.8,21]]]])for(const [a,b] of runs)shelf(z,a,b)
 bar(s,14,{door:-15.5,win:[-8,8],name:'神経  THE MIND',next:'◀  中枢  THE MIND'})
 // ---- the mind, in a round room of light: shelves on their ends point at it
 s.jobs.push(piece(k,'mind',0,{root,updates:k.updates,color:c,fog:s.fog}))
 for(let i=0;i<48;i++){const a=i*Math.PI/24;if(i%2)lamp(Math.sin(a)*8.6,.02,Math.cos(a)*8.6,.8,.02,.1,c,{ry:a});block(Math.sin(a)*11.2,.012,Math.cos(a)*11.2,1.4,.02,.2,0x4c4c5c,{ry:a,coat:STEEL})}
 for(const [x,z,w,d,h] of [[-11.8,6.6,1.4,3.2,4.6],[11.8,7,1.4,3.4,4.6],[-15.8,.6,3,1.4,4.6],[15.8,-.4,3,1.4,4.6],[-11,-7,1.4,3,4.6],[5.6,10.2,3.2,.9,1.1],[-5.2,10.4,3,.9,1.1],[-4.8,-9.8,3.2,.9,1.1],[17.6,8.6,2.6,1.2,1.1],[-17.8,-6.4,2.6,1.2,1.1]]){if(h<2){cover(x,z,w,d,h,0x24262f,{coat:STEEL});block(x,h+.03,z,w+.1,.06,d+.1,0x59596b,{coat:STEEL});lamp(x,.12,z,w+.02,.04,d+.02,c);screen(x,h+.5,z,1.2,.6,0,0);continue}
  block(x,h/2,z,w,h,d,0x15161c,{coat:STEEL});wall(x-w/2,x+w/2,0,h,z-d/2,z+d/2);shade(x,z,w+.8,d+.8);block(x,h+.08,z,w+.14,.16,d+.14,0x3a3a48,{coat:STEEL});for(let j=0;j<7;j++)lamp(x,.5+j*.6,z,w+.02,.03,d+.02,j%3?0x3b2a55:c);for(let j=0;j<14;j++){const e=r()<.5?-1:1;r()<.5?lamp(x+e*(w/2+.01),.4+r()*3.9,z+(r()-.5)*d*.8,.02,.04,.1+.3*r(),0xd9c4ff):lamp(x+(r()-.5)*w*.8,.4+r()*3.9,z+e*(d/2+.01),.1+.3*r(),.04,.02,0x7fefff)}}
 for(const e of [-1,1])for(let i=0;i<5;i++){const z=10-i*5;block(e*20.7,3.4,z,.5,6.8,1.1,0x3a3a48,{coat:STEEL});lamp(e*20.42,3.4,z,.03,6,.14,c);screen(e*20.8,3.4,z-2.5,3.2,2,-e*Math.PI/2,i%2)}
 bar(s,-14,{door:15.5,win:[-10,8],name:'記憶  MEMORY',next:'記憶  MEMORY  ▶'})
 // ---- memory: long lanes the other way, with a cross lane half way down
 for(const [x,z0,z1] of [[-17,-17,-22.4],[-12.6,-18.6,-24],[-8.2,-17,-21.6],[-3.4,-18.6,-24.2],[1.4,-17,-22.2],[6.2,-18.8,-24],[11.4,-17,-22],[-17,-26,-31],[4.8,-27,-30.6],[-11.8,-27.2,-31.6]]){const l=z0-z1,m=(z0+z1)/2;racks(s,x,z0,z1,3.4);block(x,3.52,m,1.2,.18,l+.1,0x3a3a48,{coat:STEEL});lamp(x,3.4,m,1.06,.04,l,c)}
 for(const [x,z] of [[-19.6,33],[19.4,17],[19.2,-12],[-19.4,-15.4]])s.stock.put('lab_cabinet',x,z,x<0?1.57:-1.57);s.stock.put('step_ladder',18.6,33,.4);s.stock.put('hand_truck',-19.4,12.4,.5)
 s.beacons.push([-20.9,7.4,22,Math.PI/2,1.6],[20.9,7.4,2,-Math.PI/2,1.6],[-20.9,7.4,-24,Math.PI/2,1.6])
 s.crew=[{who:'okoro',x:-19.2,z:17.4,look:1.2,does:'unit'},{who:'voss',x:18.6,z:4.6,look:-1.6,does:'unit'}];s.refuges=[[-19.4,28],[19.4,28.4],[19.4,12],[-19.4,10],[-19.4,-24.6]]
 const make=uplink(s)
 const l=close(s,{zones:[14,-14],shine:1,words:{goal:'Copy the memory',take:'Start the copy',step:'UPLINK',open:'THE WAY ON IS OPEN',done:'YOU HAVE ALL OF IT  //  LIFT AND STAIRS UNLOCKING'},
 way:[{make,at:[-10,17],door:[-15.5,14],run:[[-10,.02,16.4],[-10,.02,14.9],[-13.6,.02,14.9],[-13.6,.02,14.4],[-13.6,4.4,14.3]]},{make,at:[10,-10],door:[15.5,-14],run:[[10,.02,-10.6],[10,.02,-13.1],[13.6,.02,-13.1],[13.6,.02,-13.6],[13.6,4.4,-13.7]]},{make,at:[-6,-28.4],run:[[-6,.02,-29],[-6,.02,-33.4],[-5.8,.02,-33.5],[-5.8,5,-33.6]]}]})
 return l
}
