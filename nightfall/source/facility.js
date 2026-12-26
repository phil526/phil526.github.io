import * as T from 'three'
import {V,glow} from './city'
import {ring,strand} from './exhibits'
import {floorVault} from './vaults'
import {mist} from './mist'
import {sculpt} from './machines'
import {relay} from './grid'
import {kit,pathing,polish,room,glazing,white,bone,steel,ink,STONE,STEEL,RAW,PAINT} from './kit'

// Fifty years on: the military laboratory he breaks out of, ten rooms in a line from the tank he
// wakes in to the street. It is put up as five levels cut where the stairs and ramps already part
// them. In each he comes in at z 0 and the way on is always towards -z. The rules of each room,
// who comes when and what opens what, are in breakout.js.
const g2=v=>v.toFixed(2)
// Every room has tubes of its own, so the light changes as he goes through a door.
// tubes: x of each row; tone and k: their colour and strength; climb: a floor that rises.
const lit=(rooms,extra='')=>`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 vec3 e=vec3(.10);gloss=0.;float low=1.;
 ${rooms.map((o,i)=>{const [cz,cr]=o.climb||[0,0],y=o.h-.12,c=`vec3(${o.tone.map(g2)})`,k=g2((o.k||.55)*(o.h+.8))
 return `${i?'else ':''}if(p.z>${g2(o.z1)}){vec3 q=p;${cr?`q.y-=clamp((${g2(o.z0)}-p.z)/${g2(o.z0-o.z1)},0.,1.)*${g2(cr)};`:''}low=q.y;
 float s=q.x<0.?-1.:1.;e=vec3(${g2(o.fill||.05)})+${c}*(${o.tubes.map(x=>`strip(q,n,${g2(x)},${g2(y)},${k})`).join('+')})+accent*strip(q,n,s*${g2(o.w/2)},.2,.12);
 gloss=(${o.tubes.map(x=>`sheen(q,r,${g2(x)},${g2(y)},.2)`).join('+')})*dim*1.8;}`}).join('\n ')}
 ${extra}
 return e*mix(.55,1.,smoothstep(0.,.9,low+abs(n.y)*2.))*dim+vec3(.75,.035,.02)*alarm*(.3+.3*pow(max(0.,sin(clock*4.6)),3.))*(.1+.35*exp(-abs(low-4.)*.5));
 }`
function plot(f,rooms,{dim=.46,fog=0x20272a,density=.016,sky=0xeaf6ff,ground=0x5c6466,lights,extra}){
 const world=new T.Scene(),root=new T.Group();world.add(root)
 world.background=new T.Color(fog);world.fog=new T.FogExp2(fog,density);world.add(new T.HemisphereLight(sky,ground,.6))
 for(const [x,y,z,c,i,d] of lights){const l=new T.PointLight(c,i,d,1.7);l.position.set(x,y,z);root.add(l)}
 const k=kit(root,{recipe:lit(rooms,extra),accent:f.color,dim}),areas=[],doors=[],beacons=[]
 // Where he may stand: each room, and the gap in the wall at each door.
 const area=(x0,x1,z0,z1)=>areas.push([x0,x1,z1,z0])
 return {world,root,k,areas,area,doors,beacons,glass:glazing(root,k.walls),fog:mist(root)}
}
const halfOpen=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
// One room's floor, roof and side walls, with the panels, ribs, pipes and vents that run along them.
function cell(s,o){
 const {k,beacons}=s,{block,lamp,wall,sticker,grille,shade}=k,{z0,z1,w,h}=o,L=z0-z1,m=(z0+z1)/2,S=w/2,c=o.paint||{},climb=o.climb?.[1]||0
 s.area(-S+.2,S-.2,z0,z1)
 const up=z=>climb*(z0-z)/L,tilt=Math.atan2(climb,L),long=Math.hypot(L,climb),slope=climb?{rx:tilt}:{}
 block(0,climb/2-.1*Math.cos(tilt),m,w,.2,long,c.floor||0x9da4a4,{seam:true,coat:o.rough?RAW:STONE,...slope})
 block(0,h+climb/2+.1,m,w+.4,.2,long,c.roof||0x4a5256,{coat:PAINT,...slope})
 for(const x of o.tubes){const n=Math.max(1,Math.round(L/4.2));for(let i=0;i<n;i++){const z=z0-(i+.5)*L/n,y=h+up(z)-.1;block(x,y,z,.5,.14,L/n-.7,steel,slope);lamp(x,y-.08,z,.3,.03,L/n-.9,o.lamp||0xf2fdff,slope)}}
 for(const e of [-1,1]){
 const ry=-e*Math.PI/2,X=e*S
 wall(X,e*(S+.5),0,h+climb+1,z1,z0)
 block(e*(S+.1),(h+climb)/2,m,.2,h+climb,L,c.wall||0xc4cac9,{seam:true,coat:o.rough?RAW:PAINT})
 if(!climb){
 block(e*(S-.03),.55,m,.06,1.1,L,c.dado||0x59646b,{coat:STEEL});lamp(e*(S-.07),1.12,m,.02,.03,L,k.u.accent.value.getHex());lamp(e*(S-.07),.06,m,.02,.03,L,k.u.accent.value.getHex())
 for(let j=0;j<3;j++)block(e*(S-.18-j*.2),h-.45+(j%2)*.1,m,[.16,.1,.07][j],[.16,.1,.07][j],L,[0x7f8b90,0x9a3324,0xc8a03a][j],{coat:STEEL})
 }else for(let i=0;i<Math.round(L/2);i++){const z=z0-(i+.5)*2;block(e*(S-.04),up(z)+.5,z,.08,1.0,2.02,c.dado||0x59646b,{coat:STEEL,...slope});lamp(e*(S-.09),up(z)+1.04,z,.02,.03,1.96,k.u.accent.value.getHex(),slope)}
 const n=Math.max(1,Math.floor(L/4))
 for(let i=0;i<=n;i++){const z=z0-L*i/n;if(i&&i<n)block(e*(S-.12),up(z)+h/2,z,.26,h,.34,c.rib||0x8b969c,{coat:STEEL})
 if(i===n||o.bare?.includes(e))continue
 const q=z-L/n/2,b=up(q),j=(i*3+(e>0?1:0))%6
 if(j===0)grille('louvre',e*(S-.012),b+h-1.1,q,1.6,.6,ry);else if(j===1){grille('fan',e*(S-.012),b+h-1.2,q,1.5,.9,ry);sticker('drip',e*(S-.01),b+h-2.2,q,1.6,1.4,ry)}
 else if(j===2)sticker(['notice','laser','bio','notes'][i%4],e*(S-.01),b+1.75,q,.8,.8,ry);else if(j===3){block(e*(S-.12),b+1.55,q,.24,1.1,.8,0x59646b,{coat:STEEL});sticker('breakers',e*(S-.245),b+1.55,q,.6,.8,ry)}
 else if(j===4){grille('slot',e*(S-.012),b+.55,q,1.4,.4,ry);sticker('labels',e*(S-.01),b+1.8,q,.6,.6,ry)}else{sticker('rust',e*(S-.01),b+2.0,q,1.5,1.7,ry);sticker('keep',e*(S-.01),b+1.8,q-.9,.6,.6,ry)}
 }
 }
 for(let i=1;i<Math.floor(L/4);i++){const z=z0-i*L/Math.floor(L/4);block(0,h+up(z)-.16,z,w,.3,.3,c.rib||0x6c777d,{coat:STEEL})}
}
// The wall between two rooms, as wide and tall as the larger, with a framed opening for a door.
function front(s,z,W,H,{x=0,w=3.2,h=3.1,y=0,color=0xb9c0c0,label,tone,back,rough}={}){
 const {k}=s,{block,wall,lamp,sticker,grille}=k,o={seam:true,coat:rough?RAW:PAINT}
 for(const e of [-1,1]){const a=x+e*w/2,b=e*W;block((a+b)/2,y+H/2,z,Math.abs(b-a),H,.4,color,o);wall(a,b,0,y+H+1,z-.2,z+.2)
 block(x+e*(w/2+.12),y+h/2,z,.24,h+.1,.62,steel);for(const f of [-1,1]){lamp(x+e*(w/2+.12),y+h/2,z+f*.32,.04,h-.3,.02);sticker('stripes',x+e*(w/2+.8),y+.6,z+f*.21,1,.4,f>0?0:Math.PI)
 if(W>w){grille(W>6?'fan':'louvre',e*W*.68,y+H*.72,z+f*.212,Math.min(2.2,W*.3),.8,f>0?0:Math.PI);sticker(e>0?'exit':'evac',e*Math.min(W*.5,w/2+2.6),y+1.9,z+f*.21,.8,.8,f>0?0:Math.PI)}}}
 block(x,y+(h+H)/2,z,w,H-h,.4,color,o);wall(x-w/2,x+w/2,y+h,y+H+1,z-.2,z+.2)
 block(x,y+h+.12,z,w+.5,.26,.62,steel);sticker('stripes',x,y+.012,z+.8,w,.4,0,!y)
 if(label)s.sign(x,y+Math.min(h+.75,H-.4),z+.21,Math.min(5,w+1.4),.6,label,tone||k.u.accent.value.getHex());if(back)s.sign(x,y+h+.7,z-.21,3.4,.5,back,tone||k.u.accent.value.getHex(),Math.PI)
 s.area(x-w/2+.1,x+w/2-.1,z+.7,z-.7)
}
const RED=0xff3418,GREEN=0x5dffb0
// Two steel leaves that slide into the walls. side: the door is in a wall along the route.
export function door(s,x,z,w,h,{y=0,side=false,auto=true,locked=false,color=0x8d979c}={}){
 const {k}=s,g=new T.Group();g.position.set(x,y,z);if(side)g.rotation.y=Math.PI/2;k.root.add(g)
 const leaves=[-1,1].map(e=>{const o=new T.Group();g.add(o);const q=kit(o,{material:k.material}),c=e*w/4
 q.block(c,h/2,0,w/2-.012,h,.16,color,{coat:STEEL});for(const f of [-1,1]){q.block(c,h*.5,f*.09,w/2-.3,h-.5,.03,0x6c777d,{coat:STEEL});q.block(c,h*.72,f*.11,w/2-.5,.34,.02,0x10181d,{coat:STEEL});for(let i=0;i<4;i++)q.block(c,h*.16+i*.18,f*.11,w/2-.4,.05,.03,0x3b454c,{coat:STEEL});q.sticker('stripes',c,h*.46,f*.112,w/2-.32,.3,f>0?0:Math.PI);q.sticker('hazard',c+e*.1,h*.58,f*.113,.34,.34,f>0?0:Math.PI)}q.finish();return [o,e]})
 const lamps=[-1,1].map(f=>{const m=new T.Mesh(new T.BoxGeometry(w*.7,.07,.03),new T.MeshBasicMaterial());m.position.set(0,h+.12,f*.33);g.add(m);return m})
 const box=side?k.wall(x-.1,x+.1,y,y+h,z-w/2,z+w/2):k.wall(x-w/2,x+w/2,y,y+h,z-.1,z+.1),home=[box.min.y,box.max.y]
 const d={x,z,w,open:0,locked,auto,force:false,start:locked,
 reset(){d.locked=d.start;d.force=false;d.open=0;place()},
 // Returns 'start' as it begins to move and 'pass' as the way opens or shuts.
 tick(dt,p){
 const want=d.force||!d.locked&&d.auto&&p&&Math.hypot(p.x-x,p.z-z)<5?1:0,was=d.open;for(const m of lamps)m.material.color.setHex(d.locked?RED:GREEN)
 if(was===want)return null
 d.open=want?Math.min(1,was+dt/.55):Math.max(0,was-dt/.7);place();if((was>.6)!==(d.open>.6))return 'pass';return was===0||was===1?'start':null}}
 function place(){for(const [o,e] of leaves)o.position.x=e*halfOpen(d.open)*(w/2-.08);const off=d.open>.6?-90:0;box.min.y=home[0]+off;box.max.y=home[1]+off}
 d.reset();s.doors.push(d);return d
}
// ---------------------------------------------------------------- things that stand about
const bodyMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:0})
function figure(){
 const g=new T.Group();sculpt(g,({cap,ball,hose})=>{const c=0x9c8672,d=0x7f6a5a
 cap(c,.145,.30,0,.18,0,1.15,.78);cap(c,.125,.16,0,-.12,0,1.18,.85);ball(c,.105,0,.62,.03,.88,1.15,1,.35);ball(0x2b2420,.108,0,.65,-.005,.9,1.02,1);cap(d,.05,.06,0,.46,0)
 for(const s of [-1,1]){ball(c,.07,s*.2,.36,0);cap(c,.046,.24,s*.27,.20,.03,1,1,-.2,s*.28);cap(d,.038,.24,s*.30,-.08,.13,1,1,-.75,-s*.12);cap(c,.074,.34,s*.09,-.42,.05,1,1,-.28,s*.04);cap(d,.052,.36,s*.10,-.80,.02,1,1,.35)}
 hose(0x15181b,.02,[[0,.58,.12],[.05,.55,.4],[.02,1.1,.45],[0,1.7,.2]])})
 return g.children.map(m=>m.geometry)
}
const liquid=(color,deep)=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:{value:0},c:{value:new T.Color(color)},deep:{value:deep}},
 vertexShader:'attribute float seed;varying vec3 w,n;varying vec2 v;varying float s;void main(){v=uv;s=seed;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}',
 fragmentShader:`uniform float t,deep;uniform vec3 c;varying vec3 w,n;varying vec2 v;varying float s;
 float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}
 void main(){vec3 e=normalize(cameraPosition-w);float f=abs(dot(e,normalize(n))),rim=pow(1.-f,2.4);
 vec2 g=vec2(v.x*22.,v.y*9.-t*(.35+.2*s));vec2 id=floor(g),q=fract(g)-.5;float r=h(id+s*17.),b=smoothstep(.16,.10,length(q-vec2(r-.5,.3*sin(t*2.+r*9.))*.5))*step(.86,r);
 float wave=.5+.5*sin(w.y*5.+t*.9+s*8.+sin(w.x*3.+t)),glowUp=pow(1.-v.y,2.)*.9+pow(v.y,5.)*.7;
 gl_FragColor=vec4(c*(.10+.22*wave*.5+glowUp*.55+rim*.85)+vec3(.5,.8,.7)*b*.35+vec3(.6,.8,.8)*rim*.12,deep+rim*.45+b*.3);}`})
const tube=new T.CylinderGeometry(1,1,1,28,1,true)
// Tanks of liquid with somebody in them. at: [x, z, turn, empty?]
function tanks(s,at,{r=.82,h=3,color=0x59ffb0,deep=.40}={}){
 const {k}=s,{block,lamp,wall,shade}=k,mat=liquid(color,deep),o=new T.Object3D(),n=at.length
 const glass=new T.InstancedMesh(tube.clone(),mat,n);glass.geometry.setAttribute('seed',new T.InstancedBufferAttribute(new Float32Array(at.map((a,i)=>(i*.618)%1)),1));glass.frustumCulled=false;glass.renderOrder=2
 const who=at.map((a,i)=>[a,i]).filter(([a])=>!a[3]),people=figure().slice(0,1).map(geo=>{const m=new T.InstancedMesh(geo,bodyMat,who.length);m.frustumCulled=false;k.root.add(m);return m})
 at.forEach(([x,z,ry=0],i)=>{
 o.position.set(x,.55+h/2,z);o.rotation.set(0,0,0);o.scale.set(r,h,r);o.updateMatrix();glass.setMatrixAt(i,o.matrix)
 const side=2*(r+.12)*Math.tan(Math.PI/8);for(let j=0;j<4;j++){const a=j*Math.PI/4;block(x,.28,z,side,.56,2*(r+.12),0x4a555b,{ry:a,coat:STEEL});block(x,h+.75,z,side,.42,2*(r+.10),0x8b969c,{ry:a,coat:STEEL});lamp(x,.575,z,side*.9,.03,2*(r+.02),color,{ry:a});lamp(x,h+.53,z,side*.8,.02,2*(r-.05),0xdffff0,{ry:a})}
 for(let j=0;j<4;j++){const a=ry+j*Math.PI/2+Math.PI/4;block(x+Math.sin(a)*(r+.06),.55+h/2,z+Math.cos(a)*(r+.06),.09,h,.09,steel,{ry:a});block(x+Math.sin(a)*(r-.25),h+1.5,z+Math.cos(a)*(r-.25),.08,1.4,.08,[0x15181b,0x9a3324,0x15181b,0xc8a03a][j],{coat:RAW})}
 k.screen(x+Math.sin(ry)*(r+.2),1.02,z+Math.cos(ry)*(r+.2),.62,.36,ry,1,-.5);block(x+Math.sin(ry)*(r+.12),.72,z+Math.cos(ry)*(r+.12),.7,.5,.26,0x59646b,{ry,coat:STEEL})
 wall(x-r*.82,x+r*.82,0,h+1,z-r-.1,z+r+.1);wall(x-r-.1,x+r+.1,0,h+1,z-r*.82,z+r*.82);shade(x,z,2.6*r,2.6*r)})
 s.k.root.add(glass)
 k.updates.push(t=>{mat.uniforms.t.value=t;who.forEach(([[x,z,ry=0],i],j)=>{o.position.set(x+.03*Math.sin(t*.4+i),.55+h*.46+.07*Math.sin(t*.55+i*1.7),z);o.rotation.set(.12+.05*Math.sin(t*.3+i),ry+.25*Math.sin(t*.22+i*2.3),.04*Math.sin(t*.5+i));o.scale.setScalar(1.06);o.updateMatrix();for(const m of people)m.setMatrixAt(j,o.matrix)});for(const m of people)m.instanceMatrix.needsUpdate=true})
 return {glass,mat}
}
function bed(k,x,z,ry=0,made=true){
 const {block,lamp,cover,screen,sticker}=k
 cover(x,z,1.05,2.2,.62,0x6c777d,{coat:STEEL});block(x,.70,z,.98,.16,2.1,made?0xdfe6e6:0x9fb4b0,{coat:PAINT});block(x,.80,z+(ry?-.8:.8),.7,.12,.42,0xf0f4f4,{coat:PAINT});block(x,.79,z-(ry?-.25:.25),1.0,.05,1.3,made?0x4f7f86:0xb9c8c6,{coat:RAW})
 for(const s of [-1,1]){block(x+s*.54,.86,z,.04,.05,1.5,0xc3cacd,{coat:STEEL});for(const a of [-.7,0,.7])block(x+s*.54,.76,z+a,.03,.2,.03,0xc3cacd,{coat:STEEL})}
 lamp(x,.1,z,1.0,.02,2.1);block(x+.8,1.0,z+(ry?-.9:.9),.05,2,.05,0xc3cacd,{coat:STEEL});block(x+.8,2.0,z+(ry?-.9:.9),.4,.04,.04,0xc3cacd,{coat:STEEL});lamp(x+.95,1.8,z+(ry?-.9:.9),.12,.22,.05,0x8fffd0);sticker('code',x,.36,z+(ry?1.11:-1.11),.4,.3,ry?0:Math.PI)
}
function bench(k,x,z,w,d,ry=0){
 const {block,lamp,cover,screen}=k;cover(x,z,w,d,.96,0xb9c0c0);block(x,.98,z,w+.06,.05,d+.06,0x2b3338,{coat:STEEL});lamp(x,.1,z,w+.02,.03,d+.02)
 const long=w>d;for(let i=0;i<3;i++){const u=(i-1)*(long?w:d)*.3,a=x+(long?u:0),b=z+(long?0:u);if(i===1){screen(a,1.42,b,.8,.46,ry,1);block(a,1.12,b,.08,.24,.08,steel)}else{block(a,1.12,b,.34,.24,.3,i?0xdfe3e2:0x59646b,{coat:STEEL});lamp(a,1.27,b,.2,.02,.14,i?0x7fefff:0xffc060)}}
}
function crate(k,x,z,w,d,h,c=0x4f6656){const {block,cover,sticker}=k;cover(x,z,w,d,h,c,{coat:RAW});for(const a of [-1,1]){block(x+a*(w/2-.06),h/2,z,.1,h+.02,d+.03,ink,{coat:STEEL});block(x,h/2+a*(h/2-.06),z,w+.03,.1,d+.03,ink,{coat:STEEL})}for(const f of [-1,1]){sticker('code',x-.1,h*.6,z+f*(d/2+.02),.5,.34,f>0?0:Math.PI);sticker('hazard',x+w*.28,h*.4,z+f*(d/2+.02),.3,.3,f>0?0:Math.PI)}}
// Stairs drawn over a floor that rises evenly.
function steps(k,z0,z1,w,rise,n){for(let i=0;i<n;i++){const z=z0-(i+.5)*(z0-z1)/n,y=rise*(i+1)/n;k.block(0,y-.16,z,w,.30,(z0-z1)/n+.05,0x7d878b,{coat:STEEL});k.block(0,y+.004,z+(z0-z1)/n/2-.03,w,.02,.07,0xd9a21c);if(i%2)k.lamp(0,y-.06,z+(z0-z1)/n/2+.03,w-.4,.02,.02)}}
const within=(areas,x,z,pad=0)=>areas.some(a=>x>a[0]+pad&&x<a[1]-pad&&z>a[2]-(pad?.0:0)&&z<a[3])
// Ties the rooms up for the game. climb: [z0, z1, rise, half width] of the way up at the end.
function finish(s,f,n,{ceiling,hall,climb,fight,start,leave,to,shine,rainTime,sight=60,extra={}}){
 const {world,root,k,glass,areas,doors,fog,beacons}=s
 k.finish({n:3,color:f.color});glass.finish();if(shine)polish(root,...shine)
 const [z0,z1,rise]=climb||[0,0,0],far=Math.min(...areas.map(a=>a[2])),wide=Math.max(...areas.map(a=>a[1]))
 const flat=(x,z)=>within(areas,x,z,.25)&&!(climb&&z<z0+.4)
 const nav=pathing(k.walls,{x0:-wide-1,x1:wide+1,z0:far-1,z1:1,region:flat})
 return room({world,root,k,glass,nav,cabinets:extra.cabinets||[],beacons,fog,ceiling,hall,half:0,sight,start,leave,to,doors,lab:true,sealed:()=>true,
 inside:(x,z)=>within(areas,x,z),
 heightAt:(x,z)=>climb?Math.min(1,Math.max(0,(z0-z)/(z0-z1)))*rise:0,
 update(t,dt,at){if(rainTime)rainTime.value=t;fog.time.value=t;this.tick(t,dt,at)},...extra})
}
// ---------------------------------------------------------------- 1 to 4: the tank, the airlock, the ward, the glass corridor
export function buildConfinement(n,f,helpers){
 const pale=[.86,1,.94],cold=[.92,.98,1]
 const s=plot(f,[{z0:0,z1:-26,w:24,h:6.4,tubes:[-6.5,6.5],tone:pale,k:.42},{z0:-26,z1:-38,w:8,h:4,tubes:[0],tone:[1,.82,.62],k:.7},{z0:-38,z1:-68,w:22,h:5,tubes:[-5.2,5.2],tone:cold,k:.5},{z0:-68,z1:-100,w:24,h:4.4,tubes:[-8.5,0,8.5],tone:cold,k:.42},{z0:-100,z1:-114,w:5,h:4.4,tubes:[0],tone:[1,.86,.66],k:.7,climb:[1,7.5]}],
 {lights:[[0,5,-10,0x9fffd4,34,26],[0,4,-52,0xe6f6ff,34,30],[0,3.6,-84,0xe6f6ff,30,30]],fog:0x1a2422,density:.014})
 s.sign=helpers.sign;const {k,root}=s,{block,lamp,wall,cover,shade,screen,sticker,grille}=k
 cell(s,{z0:0,z1:-26,w:24,h:6.4,tubes:[-6.5,6.5],lamp:0xdffff0});cell(s,{z0:-26,z1:-38,w:8,h:4,tubes:[0],lamp:0xffdca8,paint:{wall:0x9aa3a5,floor:0x7d8587}});cell(s,{z0:-38,z1:-68,w:22,h:5,tubes:[-5.2,5.2]});cell(s,{z0:-68,z1:-100,w:24,h:4.4,tubes:[-8.5,0,8.5]});cell(s,{z0:-100,z1:-114,w:5,h:4.4,tubes:[0],climb:[1,7.5],lamp:0xffdca8})
 // ---- the waking room. His own tank leans back on a cradle in the middle, open towards the way out.
 block(0,3.2,.1,24.4,6.4,.3,0xc4cac9,{seam:true});wall(-12,12,0,7,0,.4);s.sign(0,4.7,-.08,7,1.1,'被験体 K  //  SUBJECT K',0x8fffd0,Math.PI);screen(-4.6,2.5,-.1,3.4,2,Math.PI,1);screen(4.6,2.5,-.1,3.4,2,Math.PI,0);grille('fan',-9,4.9,-.06,2,1.1,Math.PI);grille('fan',9,4.9,-.06,2,1.1,Math.PI)
 const T0=-7
 for(const a of [0,1,2,3])block(0,.16,T0,1.9,.32,4.4,0x4a555b,{ry:a*Math.PI/4,coat:STEEL});lamp(0,.335,T0,3.2,.02,3.2,0x59ffb0);shade(0,T0,5,5)
 block(0,.62,T0+.75,1.7,.9,2.2,0x59646b,{coat:STEEL,rx:-.35});block(0,1.0,T0+1.0,1.5,.34,2.4,0xb9c0c0,{coat:STEEL,rx:-.55});for(const e of [-1,1]){block(e*.82,1.15,T0+.55,.12,.42,2.7,0x8b969c,{coat:STEEL,rx:-.55});lamp(e*.89,1.25,T0+.55,.02,.05,2.5,0x59ffb0,{rx:-.55});block(e*1.25,1.9,T0+1.7,.3,3.8,.34,0x8b969c,{coat:STEEL});for(let i=0;i<4;i++)block(e*(1.0-.12*i),3.1+.2*i,T0+1.35,.07,3.4,.07,[0x15181b,0x9a3324,0xc8a03a,0x15181b][i],{coat:RAW,rz:e*.12})}
 block(0,3.9,T0+1.7,3,.4,.6,0x8b969c,{coat:STEEL});lamp(0,3.68,T0+1.7,2.2,.03,.3,0xdffff0);wall(-1,1,0,2.4,T0+.2,T0+2.2);wall(-1.5,-1,0,4,T0+1.4,T0+2);wall(1,1.5,0,4,T0+1.4,T0+2)
 grille('grate',0,.012,T0-2.6,3.2,1.2,0,1);sticker('stripes',0,.013,T0-3.6,3.6,.4,0,true)
 for(const e of [-1,1]){bench(k,e*4.2,T0+.6,.9,2.6,-e*Math.PI/2);bench(k,e*4.4,-14.2,2.6,.9,0);bed(k,e*8.6,-17.5,1,false);cover(e*8.4,-22.6,2.4,.7,1.9,0xb9c0c0);for(let i=0;i<4;i++)lamp(e*8.4-.8+i*.5,1.4,-22.22,.3,.5,.01,[0x59ffb0,0xffc060,0x59ffb0,0x7fefff][i]);sticker('labels',e*8.4,.7,-22.23,.7,.5)}
 tanks(s,[[-10,-4.5,Math.PI/2],[-10,-9,Math.PI/2],[-10,-13.5,Math.PI/2,1],[10,-4.5,-Math.PI/2],[10,-9,-Math.PI/2,1],[10,-13.5,-Math.PI/2]])
 // The alarm he cannot stop them reaching
 block(3.4,1.45,-25.72,.5,.7,.16,0xd9a21c,{coat:STEEL});lamp(3.4,1.5,-25.62,.22,.22,.05,0xff3418);sticker('fire',3.4,2.15,-25.79,.5,.5);s.beacons.push([-8,4.6,-25.75,0,1.4],[8,4.6,-25.75,0,1.4],[0,3.3,-37.75,0,1.1],[-7,3.9,-67.75,0,1.4],[7,3.9,-67.75,0,1.4],[0,3.7,-99.75,0,1.1])
 front(s,-26,12.2,6.4,{label:'気密室  AIRLOCK'});const first=door(s,0,-26,3.2,3.1)
 // ---- the airlock
 for(const e of [-1,1]){for(let i=0;i<3;i++){block(e*3.7,1.4,-28.5-i*3.2,.5,2.8,1.1,0x59646b,{coat:STEEL});for(let j=0;j<6;j++)lamp(e*3.44,.5+j*.4,-28.5-i*3.2,.01,.06,.8,j%3?0xffb04a:0xfff0d8)}wall(e*3.45,e*4,0,2.8,-35.6,-27.8)}
 for(const z of [-29.5,-34.5])sticker('stripes',0,.013,z,6.4,.5,0,true);sticker('arrow',0,.014,-32,.9,1.2,0,true,0xc79a30)
 front(s,-38,11.2,5,{h:3,label:'施錠  LOCKED',tone:0xff6a4a,back:'気密室  AIRLOCK'})
 // The slab he takes off its rails
 const slab=new T.Group();root.add(slab);{const q=kit(slab,{material:k.material,accent:0xff3418});q.block(0,1.5,0,3.18,3,.24,0x7d878d,{coat:STEEL});for(const y of [.5,1.5,2.5])for(const f of [-1,1])q.block(0,y,f*.15,3,.22,.08,0x3b454c,{coat:STEEL});for(const f of [-1,1]){for(const e of [-1,1]){q.block(e*1.1,1.5,f*.15,.26,2.9,.09,0x59646b,{coat:STEEL});q.sticker('hazard',e*.55,2.0,f*.13,.5,.5,f>0?0:Math.PI)}q.sticker('stripes',0,1.0,f*.13,2,.4,f>0?0:Math.PI);q.lamp(0,2.86,f*.17,2.2,.05,.02)}q.finish()}
 const slabBox=k.wall(-1.6,1.6,0,3,-38.16,-37.84),fly={t:-1}
 const brace={x:0,z:-38,alive:true,glow:glow(root,0,1.6,-37.5,3,3,0xff4a28),
 reset(){this.alive=true;fly.t=-1;slab.position.set(0,0,-38);slab.rotation.set(0,0,0);slabBox.min.y=0;slabBox.max.y=3;this.glow.visible=true},
 ready:(p,yaw)=>brace.alive&&Math.abs(p.x)<2&&p.z<-34.6&&p.z>-38&&Math.cos(yaw)>.6,
 hit(p){if(!brace.alive||Math.abs(p.x)>2||p.z>-34.2||p.z<-38)return false;brace.alive=false;brace.glow.visible=false;fly.t=0;slabBox.min.y=-90;slabBox.max.y=-87;return true},
 tick(dt){if(fly.t<0||fly.t>1.3)return;fly.t+=dt;const u=fly.t;slab.position.set(.5*u,Math.max(.14,1.4*u-2.6*u*u),-38-Math.min(5.4,9*u-3.2*u*u));slab.rotation.set(-Math.min(Math.PI/2,u*3.4),u*.5,0);if(u>1.3)slab.position.y=.14}};brace.reset()
 // ---- the recovery ward: beds down both sides, a nurse's desk, glass screens
 for(const e of [-1,1])for(let i=0;i<4;i++){const z=-43-i*6;bed(k,e*7.6,z,0,(i+(e>0))%3!==0);block(e*10.7,1.5,z+.6,.5,1.6,.9,0xb9c0c0,{coat:STEEL});screen(e*10.42,1.7,z+.6,.7,.5,-e*Math.PI/2,i%2);if(i<3){s.glass.pane(e*8.3,1.35,z-3,3.6,2.1,false);block(e*8.3,.2,z-3,3.7,.12,.12,steel);block(e*8.3,2.44,z-3,3.7,.08,.1,steel)}}
 bench(k,0,-52.5,3.4,1,0);cover(-2.9,-59.5,1.3,1.3,1.05,0xb9c0c0);lamp(-2.9,1.07,-59.5,1,.02,1);cover(3.1,-46.4,1.2,.8,.95,0x8b969c,{coat:STEEL});cover(2.7,-61.8,1.5,.9,1.05,0x59646b,{coat:STEEL})
 for(const z of [-41,-65])sticker('floor1',0,.013,z,1.5,1.5,0,true,0x7a8488)
 front(s,-68,12.2,5,{label:'観察廊下  OBSERVATION',back:'回復室  RECOVERY'});const ward=door(s,0,-68,3.2,3.1,{locked:true})
 // ---- the corridor, laboratories behind glass on either side
 for(const e of [-1,1]){
 for(let i=0;i<8;i++){const z=-70-i*4;if(i===3){block(e*5,3.6,z,.14,1.6,4,0xb9c0c0,{seam:true});wall(e*4.93,e*5.07,2.9,5,z-2,z+2);continue}s.glass.pane(e*5,1.95,z,3.8,2.3,true);block(e*5,.4,z,.16,.8,4,0x8b969c,{coat:STEEL});wall(e*4.92,e*5.08,0,.8,z-2,z+2);block(e*5,3.75,z,.16,1.3,4,0xb9c0c0,{seam:true});lamp(e*4.9,.84,z,.02,.03,3.8);block(e*5,1.95,z-2,.16,2.4,.14,steel)}
 for(const z of [-74.5,-90,-95.5])bench(k,e*8.4,z,1.1,3,-e*Math.PI/2);cover(e*11.2,-81,1,3,2,0xb9c0c0);for(let i=0;i<5;i++)lamp(e*10.68,1.5,-79.9-i*.5,.01,.8,.3,i%2?0x7fefff:0xffc060);block(e*8.5,2.2,-86,6.6,4.4,.2,0xb9c0c0,{seam:true});wall(e*5.1,e*12,0,4.4,-86.1,-85.9)
 }
 for(const [x,z] of [[-3,-77],[2.9,-84],[-2.7,-91.5]])crate(k,x,z,1.5,1,1.08,0x59646b)
 block(1.7,4.0,-88,.5,.8,.5,steel)
 front(s,-100,12.2,4.4,{label:'階段  STAIRS ▲',back:'階段  STAIRS'});const out=door(s,0,-100,3.2,3.1)
 steps(k,-100,-114,5,7.5,30);block(0,9.6,-114.6,5.4,5,.3,0xb9c0c0,{seam:true});s.sign(0,10.6,-114.4,3.2,.7,'遺伝子研究  GENE LAB',0x8fe9ff)
 const l=finish(s,f,n,{ceiling:0,hall:9,climb:[-100,-114,7.5],start:{wake:[0,-10.4,0],airlock:[0,-31.5,0]},leave:-113.4,to:9,shine:[22,30,.5,0,-53],rainTime:helpers.rainTime,extra:{gates:{first,ward,out},brace,
 crew:[{x:-.92,z:-8.45,look:.62,does:'lean'},{x:.95,z:-8.5,look:-.6,does:'lean'},{x:.12,z:-9.5,look:-.05,does:'run'},{x:-7.4,z:-74.5,look:-Math.PI/2,does:'bench'},{x:7.4,z:-90,look:Math.PI/2,does:'unit'},{x:-7.4,z:-95.5,look:-Math.PI/2,does:'bench'}],
 refuges:[[3.2,-24.6],[-10.6,-24.6],[10.6,-20],[-10.4,-20],[-10.2,-72],[10.6,-87.6],[-10.5,-98],[10.4,-98],[-9.8,-92.6]]}})
 const reset=l.reset;l.reset=function(){reset.call(l);doorsReset(l);brace.reset()}
 return l
}
const doorsReset=l=>{for(const d of l.doors)d.reset();l.changed()}
// ---------------------------------------------------------------- 5: the gene lab
export function buildGenes(n,f,helpers){
 const s=plot(f,[{z0:0,z1:-46,w:36,h:9.4,tubes:[-9,9],tone:[.9,.98,1],k:.62},{z0:-46,z1:-58,w:6,h:4.4,tubes:[0],tone:[1,.86,.66],k:.7,climb:[1,4]}],
 {lights:[[0,8,-10,0xdff4ff,44,34],[0,7,-24,0x9fe4ff,46,34],[0,8,-38,0xdff4ff,44,34]],fog:0x222b30,density:.011});s.sign=helpers.sign
 const {k,root}=s,{block,lamp,wall,cover,shade,screen,sticker,grille}=k
 cell(s,{z0:0,z1:-46,w:36,h:9.4,tubes:[-9,9]});cell(s,{z0:-46,z1:-58,w:6,h:4.4,tubes:[0],climb:[1,4],lamp:0xffdca8})
 block(0,4.7,.1,36.4,9.4,.3,0xb9c0c0,{seam:true});wall(-18,18,0,9,0,.4);block(0,1.6,-.1,3.2,3.2,.1,0x6c777d,{coat:STEEL});lamp(0,3.3,-.16,3.2,.06,.03);sticker('stripes',0,.6,-.16,2.8,.4,Math.PI)
 // Galleries down both sides and a bridge across the middle
 for(const e of [-1,1]){
 block(e*15.6,4.3,-23,4.8,.36,46,0x8b969c,{coat:STEEL});wall(e*13.2,e*18,4.1,4.5,-46,0);block(e*13.24,4.3,-23,.1,.42,46,steel);lamp(e*13.17,4.2,-23,.02,.05,46);block(e*13.3,5.5,-23,.06,.06,46,0xc3cacd,{coat:STEEL});for(let i=0;i<16;i++)block(e*13.3,4.98,-1.5-i*2.9,.05,1,.05,steel)
 const r=new T.Mesh(new T.PlaneGeometry(46,.86),new T.MeshBasicMaterial({color:0x9fd4e0,transparent:true,opacity:.14,side:T.DoubleSide,depthWrite:false}));r.position.set(e*13.3,4.95,-23);r.rotation.y=Math.PI/2;root.add(r)
 for(let i=0;i<5;i++){const z=-5-i*9;block(e*13.4,2.05,z,.5,4.1,.5,0xb9c0c0,{coat:STEEL});wall(e*13.4-.25,e*13.4+.25,0,4.1,z-.25,z+.25);lamp(e*13.13,2.2,z,.012,3,.06);block(e*17.2,5.5,z-4.5,1,2,3,0x59646b,{coat:STEEL});screen(e*16.66,5.7,z-4.5,2.4,1.2,-e*Math.PI/2,i%2);lamp(e*15.6,4.08,z-4.5,.5,.03,6)}
 for(const z of [-9.5,-27.5,-36.5]){bench(k,e*15.6,z,1.1,4,-e*Math.PI/2)}
 // Glass rooms under the galleries
 for(const z of [-14.5,-32]){s.glass.pane(e*15.7,1.7,z,4.4,3.2,false);block(e*15.7,3.4,z,4.5,.1,.12,steel)}
 }
 block(0,4.3,-23,26.4,.36,3,0x8b969c,{coat:STEEL});wall(-13.2,13.2,4.1,4.5,-24.5,-21.5);for(const f_ of [-1,1]){block(0,5.5,-23+f_*1.45,26.4,.06,.06,0xc3cacd,{coat:STEEL});lamp(0,4.2,-23+f_*1.52,26,.05,.02);for(let i=0;i<10;i++)block(-12+i*2.65,4.98,-23+f_*1.45,.05,1,.05,steel)}s.sign(0,4.95,-21.42,7,.8,'遺伝子融合  GENE FUSION',0x8fe9ff)
 // Under the bridge the gene itself, his, turning in a column of light, and in front the machines that read it
 for(let i=0;i<4;i++){block(0,.3,-12.6,1.9,.6,4.6,0x59646b,{ry:i*Math.PI/4,coat:STEEL});lamp(0,.62,-12.6,1.7,.03,4.2,f.color,{ry:i*Math.PI/4})}wall(-2,2,0,1.1,-14.6,-10.6);wall(-2.3,2.3,0,1.1,-14,-11.2);shade(0,-12.6,5,5)
 const helix=new T.Group();helix.position.set(0,.7,-12.6);helix.scale.setScalar(1.5);root.add(helix);strand(helix,0,.2,0,f.color,k.updates);glow(root,0,3.4,-12.6,8,8,f.color).material.opacity=.3;s.sign(0,1.0,-10.2,2.8,.42,'SUBJECT K  //  61%',0xffc870)
 for(const [x,z,w,d] of [[-6.4,-6.5,3,1],[6.4,-6.5,3,1],[-8.6,-14,1,3.2],[8.6,-14,1,3.2],[-5,-20,3,1],[5,-20,3,1],[0,-27.6,3.6,1.1],[-8,-29.5,1.1,3],[8,-29.5,1.1,3],[-4.4,-34.6,3,1],[4.4,-34.6,3,1],[-9.6,-39,2.6,1],[9.6,-39,2.6,1]])bench(k,x,z,w,d,0)
 for(const [x,z] of [[-3.4,-40.6],[3.4,-40.6],[10.2,-22],[-10.2,-22]])crate(k,x,z,1.5,1.1,1.1,0x59646b)
 s.beacons.push([-6,3.6,-45.75,0,1.6],[6,3.6,-45.75,0,1.6],[-6,6.4,-.1,Math.PI,1.6],[6,6.4,-.1,Math.PI,1.6]);s.sign(0,7,-45.75,12,1.8,'遺伝子研究  GENE LAB',0x8fe9ff)
 front(s,-46,18.2,9.4,{label:'保管庫  EVIDENCE ▲',back:'遺伝子研究  GENE LAB'});const out=door(s,0,-46,3.2,3.1)
 steps(k,-46.4,-58,6,4,18);block(0,6.2,-58.6,6.4,5,.3,0xb9c0c0,{seam:true});s.sign(0,7.2,-58.4,3.2,.7,'保管庫  EVIDENCE',0xffc870)
 const cabinets=f.vaults.map(([x,z])=>floorVault(k,x,z))
 const l=finish(s,f,n,{ceiling:9.4,hall:13,climb:[-46.4,-58,4],start:{'':[0,-2,0]},leave:-57.4,to:10,shine:[36,46,.6,0,-23],rainTime:helpers.rainTime,extra:{gates:{out},cabinets,
 crew:[{x:-6.4,z:-5.4,look:Math.PI,does:'bench'},{x:7.4,z:-14,look:Math.PI/2,does:'unit'},{x:-4.4,z:-33.4,look:Math.PI,does:'bench'}],refuges:[[-16,-3],[16,-3],[-16.6,-20],[16.6,-20],[-16.6,-40],[16.6,-40]]}})
 const reset=l.reset;l.reset=function(){reset.call(l);doorsReset(l)}
 return l
}
// ---------------------------------------------------------------- 6 and 7: the evidence store and the hall of tanks
export function buildTanks(n,f,helpers){
 const s=plot(f,[{z0:0,z1:-16,w:18,h:4.6,tubes:[-4.5,4.5],tone:[1,.86,.66],k:.6},{z0:-16,z1:-64,w:30,h:7.6,tubes:[0],tone:[.42,1,.74],k:.20,fill:.03}],
 {dim:.44,lights:[[0,4,-8,0xffdca8,26,18],[-8,3,-32,0x4dffa8,34,26],[8,3,-50,0x4dffa8,34,26]],fog:0x0b1814,density:.022,sky:0xa8d8c8,ground:0x24332e});s.sign=helpers.sign
 const {k,root}=s,{block,lamp,wall,cover,shade,screen,sticker,grille}=k
 cell(s,{z0:0,z1:-16,w:18,h:4.6,tubes:[-4.5,4.5],lamp:0xffdca8,rough:true,paint:{wall:0x9a9a92,floor:0x7d7f7a}});cell(s,{z0:-16,z1:-64,w:30,h:7.6,tubes:[0],lamp:0x4a8f74,paint:{wall:0x5d6b68,floor:0x5a6664,roof:0x232b2a,dado:0x2b3338,rib:0x3b454c}})
 block(0,2.3,.1,18.4,4.6,.3,0x9a9a92,{seam:true,coat:RAW});wall(-9,9,0,5,0,.4);block(0,1.6,-.1,3.2,3.2,.1,0x6c777d,{coat:STEEL});lamp(0,3.3,-.16,3.2,.06,.03,GREEN)
 // Racks of boxes, a cage, and his own things on the table in the middle
 for(const e of [-1,1])for(const z of [-3.6,-8,-12.4]){const x=e*7.4;for(const y of [.1,1.1,2.1,3.1])block(x,y,z,1.5,.06,3.4,0x59646b,{coat:STEEL});for(const a of [-1,1])for(const b of [-1,1])block(x+a*.72,1.7,z+b*1.66,.07,3.4,.07,0xc9a227,{coat:PAINT});for(let i=0;i<9;i++){const h=.42+.3*((i*.37+z)%1+1)%1*.6;block(x,(.13+Math.floor(i/3))+h/2,z-1.1+(i%3)*1.1,1.1,h,.85,[0x6b5136,0x4f6656,0x59646b,0x7a6a4a][(i+Math.round(-z))%4],{coat:RAW});sticker('code',x-e*.56,.13+Math.floor(i/3)+h/2,z-1.1+(i%3)*1.1,.36,.26,-e*Math.PI/2)}wall(x-.75,x+.75,0,3.4,z-1.7,z+1.7);shade(x,z,1.6,3.5)}
 for(const e of [-1,1])for(let i=0;i<9;i++)block(e*2.6,1.4,-6.2-i*.55,.03,2.8,.03,0x8b969c,{coat:STEEL});for(const e of [-1,1]){wall(e*2.56,e*2.64,0,2.8,-10.7,-6.1);block(e*2.6,2.82,-8.4,.08,.08,4.6,0xc9a227)}
 cover(0,-8.4,2.4,1.1,.92,0x59646b,{coat:STEEL});block(0,.94,-8.4,2.5,.05,1.2,0x2b3338,{coat:STEEL});lamp(0,2.86,-8.4,2.2,.04,.5,0xfff0d8);for(const e of [-1,1])block(e*1,3.7,-8.4,.03,1.7,.03,ink)
 s.sign(0,.5,-7.82,2.3,.62,'K  /  SEALED 14.11.2099',0xffc870);s.sign(0,3.9,-15.78,5,.7,'2149.11.14  //  保管 50年',0xffc870)
 front(s,-16,15.2,7.6,{color:0x8b9593,label:null,back:'保管庫  EVIDENCE'});const store=door(s,0,-16,3.2,3.1,{locked:true})
 // ---- the hall: four rows of tanks either side of a raised causeway of light
 const list=[];for(let i=0;i<7;i++)for(const x of [-12.4,-7.6,7.6,12.4])list.push([x,-21-i*6.2+(Math.abs(x)>10?1.6:0),x<0?Math.PI/2:-Math.PI/2,(i*4+Math.round(x))%7===0]);tanks(s,list,{r:.95,h:3.4,color:0x3dffa0,deep:.36})
 lamp(-2.4,.006,-40,.05,.012,46);lamp(2.4,.006,-40,.05,.012,46);for(let i=0;i<8;i++){grille('grate',0,.012,-20-i*5.6,3.4,1,0,1);for(const e of [-1,1])block(e*10,6.9,-20-i*5.6,8,.5,.3,0x3b454c,{coat:STEEL})}
 for(const e of [-1,1])for(let j=0;j<3;j++)block(e*(9.4+j*.4),6.3-j*.2,-40,.22-.04*j,.22-.04*j,46,[0x4a555b,0x15181b,0x6a2a20][j],{coat:STEEL})
 for(const [x,z,w,d] of [[-3.4,-24,1.1,2.4],[3.6,-30,1.1,2.4],[-3.8,-37,1.1,2.4],[3.4,-43,1.1,2.4],[-3.2,-50,1.1,2.4],[3.6,-56,1.1,2.4]])bench(k,x,z,w,d,x>0?-Math.PI/2:Math.PI/2)
 s.beacons.push([-6,4.6,-63.75,0,1.5],[6,4.6,-63.75,0,1.5],[-6,4.6,-16.25,Math.PI,1.5],[6,4.6,-16.25,Math.PI,1.5])
 front(s,-64,15.2,7.6,{color:0x5d6b68,label:'源  THE SOURCE',tone:0xc27aff});const out=door(s,0,-64,3.2,3.1);cell(s,{z0:-64,z1:-70,w:5,h:4,tubes:[0],lamp:0xb48aff,paint:{wall:0x5d6b68}});block(0,2,-70.2,5.4,4,.3,0x3b454c,{seam:true})
 const l=finish(s,f,n,{ceiling:7.6,hall:12,start:{'':[0,-2,0]},leave:-68.4,to:11,shine:[30,48,.75,0,-40],rainTime:helpers.rainTime,extra:{gates:{store,out},gear:[0,.98,-8.4]}})
 const reset=l.reset;l.reset=function(){reset.call(l);doorsReset(l)}
 return l
}
// ---------------------------------------------------------------- 8 and 9: the Source, and the freight ramp out
const CORE=-22
export function buildSource(n,f,helpers){
 const s=plot(f,[{z0:0,z1:-44,w:42,h:13,tubes:[-13,13],tone:[.62,.66,1],k:.44},{z0:-44,z1:-86,w:14,h:6.4,tubes:[-4,4],tone:[1,.80,.52],k:.52,climb:[1,15]}],
 {dim:.46,lights:[[0,6,CORE,0xb06aff,90,36],[0,9,-6,0xbfc8ff,34,30],[0,12,-64,0xffc37a,44,34]],fog:0x15121f,density:.0125,sky:0xc8c4ff,ground:0x342f45,
 extra:`{vec3 d=vec3(0.,5.,${g2(CORE)})-p;float r=length(d);e+=vec3(.62,.30,1.)*(max(0.,dot(n,d/r))*.9+.12)*26./(r*r+22.)*(.86+.14*sin(clock*2.3));}`});s.sign=helpers.sign
 const {k,root}=s,{block,lamp,wall,cover,shade,screen,sticker,grille}=k
 cell(s,{z0:0,z1:-44,w:42,h:13,tubes:[-13,13],lamp:0xdcd8ff,paint:{wall:0x8a8f9a,floor:0x6d7078,roof:0x24242c}});cell(s,{z0:-44,z1:-86,w:14,h:6.4,tubes:[-4,4],climb:[1,15],lamp:0xffd9a0,rough:true,paint:{wall:0x8d8f8a,floor:0x7a7c78}})
 block(0,6.5,.1,42.4,13,.3,0x8a8f9a,{seam:true});wall(-21,21,0,13,0,.4);block(0,1.6,-.1,3.2,3.2,.1,0x6c777d,{coat:STEEL});lamp(0,3.3,-.16,3.2,.06,.03,RED)
 // Side doors the soldiers come through: alcoves with a door in front of each
 const alcoves=[]
 for(const e of [-1,1])for(const z of [-9,-35]){const x=e*21;block(e*20.86,2.9,z,.5,5.8,4.6,0x59606b,{coat:STEEL});s.sign(e*20.55,4.3,z,2.6,.5,e<0?'警備  A':'警備  B',0xff6a4a,-e*Math.PI/2);alcoves.push(door(s,e*20.5,z,3,3,{side:true,auto:false,locked:true}));block(e*20.52,1.5,z,.3,3,3,ink)}
 // The machine. Nobody here built it: black ribs that lean in round a light with no lamp in it.
 const src=new T.Group();src.position.set(0,0,CORE);root.add(src)
 sculpt(src,({wedge,ring:hoop,ball,hose})=>{for(let i=0;i<9;i++){const a=i*Math.PI*2/9,sx=Math.sin(a),cz=Math.cos(a);hose(0x15121d,.30,[[sx*4.6,-.2,cz*4.6],[sx*4.9,1.8,cz*4.9],[sx*3.9,4.6,cz*3.9],[sx*2.2,7.0,cz*2.2],[sx*1.5,8.8,cz*1.5]]);hose(0x3b3350,.10,[[sx*4.35,.1,cz*4.35],[sx*4.55,1.9,cz*4.55],[sx*3.55,4.6,cz*3.55],[sx*1.9,6.9,cz*1.9]]);ball(0x1b1626,.55,sx*4.7,.25,cz*4.7,1.2,.7,1.2)}hoop(0x15121d,4.7,.32,0,.3,0,Math.PI/2);hoop(0x241d33,1.6,.24,0,8.8,0,Math.PI/2)})
 const heart=new T.Mesh(new T.IcosahedronGeometry(1.25,4),new T.ShaderMaterial({uniforms:{t:{value:0},on:{value:1}},vertexShader:'uniform float t;varying vec3 n,e;varying float w;void main(){float a=sin(position.x*4.+t*2.1)*sin(position.y*5.-t*1.7)*sin(position.z*4.+t*1.3);w=a;vec4 m=modelViewMatrix*vec4(position*(1.+a*.24),1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}',
 fragmentShader:'uniform float t,on;varying vec3 n,e;varying float w;void main(){float f=1.-abs(dot(normalize(n),normalize(e)));vec3 c=mix(vec3(.10,.03,.20),vec3(.78,.42,1.),pow(f,1.5));c+=vec3(1.,.85,1.)*smoothstep(.12,.5,w);gl_FragColor=vec4(c*(.18+1.25*on),1.);}'}));heart.position.y=4.6;src.add(heart)
 const halo=glow(src,0,4.6,0,13,13,0xa060ff);halo.material.opacity=.5
 const shards=new T.InstancedMesh(new T.OctahedronGeometry(.22,0).scale(.5,1.8,.5),new T.MeshBasicMaterial({color:0xd9b4ff}),34),so=new T.Object3D();shards.frustumCulled=false;src.add(shards)
 const beam=new T.Mesh(new T.CylinderGeometry(.7,1.5,13,28,1,true),new T.MeshBasicMaterial({color:0x9a5cff,transparent:true,opacity:.12,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));beam.position.y=6.5;src.add(beam)
 const rings=[0,1,2].map(i=>ring(src,0,4.6,0,2.1+i*.35,.04,i===1?0xffffff:0xb47aff))
 // The pulse it gives off, low across the floor
 const pulse=new T.Mesh(new T.TorusGeometry(1,.012,8,90).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:0xc48aff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));pulse.position.y=.35;pulse.visible=false;src.add(pulse)
 const wash=new T.Mesh(new T.RingGeometry(.82,1,90).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x8a4cff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));wash.position.y=.03;wash.visible=false;src.add(wash)
 wall(-3.4,3.4,0,9,CORE-4.9,CORE+4.9);wall(-4.9,4.9,0,9,CORE-3.4,CORE+3.4);shade(0,CORE,13,13)
 const source={on:1,power:1,r:0,charge:0,reset(){source.on=source.power=1;source.r=source.charge=0},
 tick(t,dt){source.on+=(source.power-source.on)*(1-Math.exp(-dt*3));const o=source.on,swell=1+.5*source.charge;heart.material.uniforms.t.value=t*(1+source.charge);heart.material.uniforms.on.value=o*swell;heart.scale.setScalar(.6+.4*o+.22*source.charge);halo.material.opacity=(.42+.06*Math.sin(t*2.3))*o*swell;beam.material.opacity=.12*o
 for(let i=0;i<34;i++){const a=i*2.4+t*(.35+.02*(i%5))*(i%2?1:-1)*(.2+.8*o),y=1.4+((i*.37)%1)*6.6*o+.2*Math.sin(t+i),r=1.9+1.5*((i*.61)%1);so.position.set(Math.sin(a)*r,o<.3?.2+y*o:y,Math.cos(a)*r);so.rotation.set(a,t*.6+i,0);so.updateMatrix();shards.setMatrixAt(i,so.matrix)}shards.instanceMatrix.needsUpdate=true
 rings.forEach((m,i)=>m.rotation.set(t*(.5+i*.2)*o+i,t*(.3-.2*i)*o,0))
 pulse.visible=wash.visible=source.r>0;if(source.r>0){const k_=Math.max(0,1-source.r/24);pulse.scale.set(source.r,14,source.r);pulse.material.opacity=k_;wash.scale.setScalar(source.r);wash.material.opacity=.4*k_}}}
 k.updates.push(()=>{})
 // Pillars and plant to get behind
 for(const [x,z] of [[-9,-11],[9,-11],[-13,-22],[13,-22],[-9,-33],[9,-33]]){block(x,6.5,z,1.5,13,1.5,0x59606b,{coat:STEEL});wall(x-.75,x+.75,0,13,z-.75,z+.75);shade(x,z,2,2);for(const e of [-1,1]){lamp(x+e*.76,2.4,z,.012,3.6,.08);lamp(x,2.4,z+e*.76,.08,3.6,.012);sticker('stripes',x,.5,z+e*.76,1.4,.4,e>0?0:Math.PI);grille('slot',x,1.4,z+e*.762,.9,.3,e>0?0:Math.PI)}}
 for(const [x,z,w,d] of [[-5,-7,3,1],[5,-7,3,1],[-15.5,-14,1.1,3],[15.5,-14,1.1,3],[-15.5,-29,1.1,3],[15.5,-29,1.1,3],[-5.4,-37.4,3,1],[5.4,-37.4,3,1]])bench(k,x,z,w,d,0)
 for(const e of [-1,1])for(let i=0;i<5;i++){const a=(i-2)*.32+(e>0?Math.PI/2:-Math.PI/2),r=5.2;block(Math.sin(a)*(r+4),.07,CORE+Math.cos(a)*(r+4),.16,.12,8,[0x15181b,0x4a2a6a][i%2],{ry:a,coat:RAW})}
 for(const x of [-7,7])block(x,9.2,-16,.24,7.8,.24,steel)
 s.beacons.push([-7,4.4,-43.75,0,1.7],[7,4.4,-43.75,0,1.7],[-10,6,-.1,Math.PI,1.7],[10,6,-.1,Math.PI,1.7])
 // Two throws on the far wall cut its power
 const relays=[-1,1].map((e,i)=>{const r=relay(k,s.sign,e*13,-43.7,i,2,f.color);r.x=e*13;return r})
 const grid={quiet:true,relays,total:2,on:0,open:false,vault:null,get live(){return grid.on>=2},get next(){return relays.find(r=>!r.on)},reset(){grid.on=0;grid.open=false;relays.forEach(r=>r.set(false))},
 near:p=>grid.open?relays.find(r=>!r.on&&Math.abs(p.x-r.x)<1.35&&Math.abs(p.z-r.z)<1.7)||null:null,throw(r){r.set(true);grid.on++},tick(dt,t){relays.forEach(r=>r.tick(dt,t))}}
 s.sign(0,8.6,-43.75,13,2,'源  THE SOURCE',0xd0a6ff)
 front(s,-44,21.2,13,{w:4.4,h:3.8,color:0x8a8f9a,label:'貨物斜路  FREIGHT RAMP ▲',tone:0xffc870});const out=door(s,0,-44,4.4,3.8,{locked:true})
 // ---- the ramp and its three falling shutters
 const H=z=>(-44-z)/42*15,shutters=[-54,-65,-76].map(z=>{const y=H(z),g=new T.Group();g.position.set(0,y,z);root.add(g);const q=kit(g,{material:k.material,accent:RED});q.block(0,3.2,0,14,6.4,.16,0x6d7475,{coat:STEEL});for(let i=0;i<20;i++)for(const e of [-1,1])q.block(0,.2+i*.31,e*.09,13.9,.06,.04,0x4c5253,{coat:STEEL});for(const e of [-1,1]){q.block(0,.1,e*.1,14,.2,.1,ink);q.sticker('stripes',0,.5,e*.12,13.6,.5,e>0?0:Math.PI);q.lamp(0,.24,e*.16,12,.05,.02)}q.finish()
 block(0,y+6.2,z,14,.5,.7,steel);for(const e of [-1,1]){block(e*6.8,y+3.2,z,.4,6.4,.6,0xc9a227);lamp(e*6.58,y+2.4,z,.02,3,.2,0xffa030)}
 const box=k.wall(-7,7,y+6,y+7,z-.1,z+.1);return {z,y,g,box,down:0,set(v,low){this.down=v;const gap=6-v*(6-1.12);g.position.y=y+gap;box.min.y=y+(v>.72&&!low?.3:gap);box.max.y=y+gap+6.4}}})
 const drop={shutters,reset(){for(const q of shutters)q.set(0)}}
 for(let i=0;i<9;i++){const z=-47-i*4.4;sticker('stripes',0,H(z)+.02,z,0,0,0,true)}for(const [x,z] of [[-4.4,-51],[4.6,-59],[-4.6,-70],[4.4,-73]]){const y=H(z);block(x,y+.55,z,1.7,1.5,1.5,0x4f6656,{coat:RAW});wall(x-.85,x+.85,y-.6,y+1.3,z-.75,z+.75)}
 block(0,17.6,-86.2,14.4,6,.3,0x8d8f8a,{seam:true,coat:RAW});s.sign(0,19.4,-86,6,1,'格納庫  HANGAR',0xffc870)
 const cabinets=f.vaults.map(([x,z])=>floorVault(k,x,z))
 const l=finish(s,f,n,{ceiling:0,hall:9.6,climb:[-44,-86,15],start:{'':[0,-2.2,0],ramp:[0,-41,0]},leave:-84.8,to:12,shine:[42,44,.7,0,-22],rainTime:helpers.rainTime,extra:{gates:{out},cabinets,grid,source,drop,alcoves,core:[0,4.6,CORE]}})
 const reset=l.reset;l.reset=function(){reset.call(l);doorsReset(l);source.reset();drop.reset()}
 return l
}
// ---------------------------------------------------------------- 10: the hangar, and the city he left
export const NAME='MIKAGE',KANJI='御影'
export function buildHangar(n,f,helpers){
 const s=plot(f,[{z0:0,z1:-36,w:42,h:13.6,tubes:[-13,0,13],tone:[1,.92,.8],k:.46}],{dim:.46,lights:[[-10,11,-10,0xffe2b8,60,38],[10,11,-26,0xffe2b8,60,38],[0,8,-44,0x7fb8ff,70,40]],fog:0x1d2126,density:.009,sky:0xffeedd,ground:0x4b4a48});s.sign=helpers.sign
 const {k,root}=s,{block,lamp,wall,cover,shade,screen,sticker,grille}=k
 cell(s,{z0:0,z1:-36,w:42,h:13.6,tubes:[-13,0,13],lamp:0xffeccc,rough:true,paint:{wall:0x8f918c,floor:0x777a78,roof:0x2a2d30}})
 block(0,6.8,.1,42.4,13.6,.3,0x8f918c,{seam:true,coat:RAW});wall(-21,21,0,14,0,.4);block(0,2,-.1,6,4,.1,0x6c777d,{coat:STEEL});for(let i=0;i<14;i++)block(0,.2+i*.28,-.16,5.9,.06,.04,0x4c5253,{coat:STEEL});sticker('stripes',0,.6,-.19,5.4,.5,Math.PI)
 // Cover: containers, crates, trucks, loading frames
 for(const [x,z,w,d,h,c] of [[-13.5,-9,6,2.5,2.6,0x7a3a2a],[13.5,-12,2.5,6,2.6,0x2f4f5a],[-14,-25,2.5,6,2.6,0x4f6656],[13,-27.5,6,2.5,2.6,0xb58a2a]]){cover(x,z,w,d,h,c,{coat:RAW});for(let i=0;i<Math.max(w,d)/.35;i++)for(const e of [-1,1])w>d?block(x-w/2+.2+i*.35,h/2,z+e*(d/2+.02),.1,h-.3,.05,c,{coat:RAW}):block(x+e*(w/2+.02),h/2,z-d/2+.2+i*.35,.05,h-.3,.1,c,{coat:RAW});for(const e of [-1,1])w>d?sticker('code',x+1.6,h*.6,z+e*(d/2+.06),1,.7,e>0?0:Math.PI):sticker('code',x+e*(w/2+.06),h*.6,z+1.6,1,.7,e*Math.PI/2)}
 for(const [x,z] of [[-6,-7],[6,-7],[-5.4,-15],[5.6,-19.5],[-6.4,-28],[5,-30]])crate(k,x,z,2,1.2,1.12,[0x4f6656,0x6b5136,0x59646b][Math.abs(x*2|0)%3])
 for(const e of [-1,1])for(const z of [-6,-18,-30]){block(e*19.6,6.8,z,.7,13.6,.9,0x59646b,{coat:STEEL});sticker('stripes',e*19.24,.8,z,.8,.7,-e*Math.PI/2)}
 for(let i=0;i<5;i++)block(0,12.9,-4-i*7,42,.7,.5,0x4a4f52,{coat:STEEL});for(const x of [-7,7])block(x,12.2,-18,.4,.5,35,0xc9a227)
 for(const e of [-1,1]){block(e*4,.004,-18,.14,.012,34,0xd9a21c,{coat:RAW});for(let i=0;i<4;i++)sticker('arrow',0,.014,-5-i*8,1.2,1.6,0,true,0xc79a30)}
 s.beacons.push([-14,6,-35.6,0,2],[14,6,-35.6,0,2],[-12,6,-.1,Math.PI,2],[12,6,-.1,Math.PI,2])
 // The blast door: 14 m of it, that parts from the middle
 for(const e of [-1,1]){block(e*14.2,6.8,-36,13.6,13.6,.6,0x8f918c,{seam:true,coat:RAW});wall(e*7.4,e*21,0,14,-36.4,-35.6);block(e*7.5,5,-36,.8,10,1.1,0xc9a227);sticker('stripes',e*9.4,1,-35.68,3,.7)}block(0,11.8,-36,14.8,3.6,.6,0x8f918c,{seam:true,coat:RAW});block(0,9.9,-36,15.6,.7,1.1,0xc9a227);s.sign(0,11.6,-35.68,8,1.3,'地上  SURFACE',0xffc870)
 const leaves=[-1,1].map(e=>{const g=new T.Group();g.position.z=-36.25;root.add(g);const q=kit(g,{material:k.material});q.block(e*3.6,4.8,0,7.2,9.6,.4,0x7d878d,{coat:STEEL});for(let i=0;i<5;i++)for(const a of [-1,1])q.block(e*3.6,1+i*1.9,a*.24,7,.4,.12,0x3b454c,{coat:STEEL});for(const a of [-1,1]){q.sticker('stripes',e*3.6,2,a*.22,6.6,.7,a>0?0:Math.PI);q.sticker('badge',e*3.4,5.6,a*.22,2,2,a>0?0:Math.PI)}q.finish();return [g,e]})
 const box=k.wall(-7.2,7.2,0,10,-36.5,-36),blast={open:0,want:0,reset(){this.open=this.want=0;this.place()},place(){for(const [g,e] of leaves)g.position.x=e*halfOpen(this.open)*7;const o=this.open>.5?-90:0;box.min.y=o;box.max.y=o+10},tick(dt){if(this.open===this.want)return false;const w=this.open;this.open=Math.min(this.want,w+dt/5);this.place();return (w>.5)!==(this.open>.5)}};blast.reset()
 // Outside: an apron, a rail, and Neo Tokyo fifty years on
 s.area(-6.9,6.9,-35,-37.4);s.area(-11,11,-37,-48);block(0,-.12,-42.5,24,.24,12,0x5a5e60,{seam:true,coat:RAW});for(const e of [-1,1])wall(e*11,e*12,0,3,-49,-36.4);wall(-12,12,0,1.1,-48.3,-48);block(0,1.05,-48.1,24,.1,.12,0xc9a227);for(let i=0;i<13;i++)block(-12+i*2,.5,-48.1,.08,1,.08,steel);lamp(0,.1,-48,24,.04,.04,0xff5a30)
 const sky=city(root);k.updates.push(sky)
 const l=finish(s,f,n,{ceiling:13.6,hall:15,start:{'':[0,-3,0]},leave:-1e3,to:0,shine:[42,36,.55,0,-18],rainTime:helpers.rainTime,extra:{gates:{},blast}})
 const reset=l.reset;l.reset=function(){reset.call(l);blast.reset()}
 return l
}
// Towers with one man's name on every one of them.
function city(root){
 const geo=new T.BoxGeometry(1,1,1).translate(0,.5,0),n=206,o=new T.Object3D(),r=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77)
 const m=new T.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:'attribute vec4 info;varying vec3 p,q,n;varying vec4 i;void main(){i=info;vec4 w=instanceMatrix*vec4(position,1.);q=(position+vec3(.5,0.,.5))*info.xyz;p=w.xyz;n=normal;gl_Position=projectionMatrix*modelViewMatrix*w;}',
 fragmentShader:`uniform float t;varying vec3 p,q,n;varying vec4 i;float h(vec2 a){return fract(sin(dot(a,vec2(12.98,78.23)))*4375.5);}
 void main(){vec2 u=abs(n.x)>.5?q.zy:q.xy;vec2 c=vec2(.62,.55);vec2 id=floor(u/c),f=fract(u/c);float on=step(.62,h(id+i.w*91.))*step(.16,f.x)*step(f.x,.84)*step(.24,f.y)*step(f.y,.8);
 float hue=h(id.yy+i.w*7.);vec3 lit=mix(vec3(1.,.72,.42),vec3(.5,.85,1.),step(.62,hue))*(.35+.65*h(id+3.));
 vec3 b=vec3(.016,.021,.030)*(.7+.6*abs(n.x))+lit*on*.85*step(abs(n.y),.5);float d=length(p.xz-vec2(0.,-40.));
 vec3 air=mix(vec3(.10,.055,.095),vec3(.030,.045,.075),smoothstep(-10.,60.,p.y));gl_FragColor=vec4(mix(b,air,1.-exp(-d*d*.000085)),1.);
 #include <colorspace_fragment>
 }`}),info=new Float32Array(n*4),mesh=new T.InstancedMesh(geo,m,n),big=[]
 // Ten rows ahead of him, then 28 more towers down each side, so the city closes round whichever way he turns.
 for(let i=0;i<n;i++){const side=i-150,ahead=side<0,row=ahead?Math.floor(i/15):Math.floor(side/8),z=ahead?-66-row*11-r()*6:-22-(side>>1)%4*12-r()*4,x=ahead?(i%15-7)*(9+row*1.4)+r()*4:(side%2?1:-1)*(29+row*12+r()*4),w=5+r()*5,d=5+r()*4,h=18+r()*r()*62+row*3.4;o.position.set(x,-26,z);o.scale.set(w,h,d);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);info.set([w,h,d,r()],i*4);if(ahead&&row<6&&(i*7)%3!==0&&Math.abs(x)<60)big.push([x,-26+h,z+d/2+.06,w,h])}
 geo.setAttribute('info',new T.InstancedBufferAttribute(info,4));mesh.frustumCulled=false;root.add(mesh)
 const back=new T.Mesh(new T.CylinderGeometry(180,180,150,40,1,true),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){vec3 c=mix(vec3(.14,.075,.12),vec3(.018,.026,.045),smoothstep(.05,.75,v.y));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'}));back.position.set(0,40,-10);back.renderOrder=1;root.add(back)
 // The name, drawn twice: standing up a tower's edge, and across the crown of the widest
 const plate=(tall,color)=>{const c=document.createElement('canvas');c.width=tall?128:1024;c.height=tall?1024:256;const g=c.getContext('2d');g.fillStyle='#05070a';g.fillRect(0,0,c.width,c.height);g.fillStyle=color;g.shadowColor=color;g.shadowBlur=22;g.textAlign='center';g.textBaseline='middle'
 if(tall){g.font="900 104px 'Noto Sans JP','Yu Gothic',sans-serif";[...KANJI].forEach((q,i)=>g.fillText(q,64,80+i*122));g.font='400 104px Anton,Impact,sans-serif';[...NAME].forEach((q,i)=>g.fillText(q,64,360+i*112))}else{g.font='400 190px Anton,Impact,sans-serif';g.fillText(NAME+' '+KANJI,512,136,960)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshBasicMaterial({map:t,fog:false})}
 const mats=[plate(1,'#ff4a38'),plate(1,'#ffd9b0'),plate(1,'#7fefff'),plate(0,'#ff4a38'),plate(0,'#eafcff')]
 big.forEach(([x,top,z,w,h],i)=>{const wide=i%3===0,q=new T.Mesh(new T.PlaneGeometry(wide?w*.94:Math.min(2,w*.3),wide?w*.24:Math.min(h*.5,Math.min(2,w*.3)*8)),mats[wide?3+i%2:i%3]);q.position.set(wide?x:x-w*.32,top-(wide?w*.2+.5:Math.min(h*.5,Math.min(2,w*.3)*8)/2+1),z);root.add(q);if(z>-100)glow(root,q.position.x,q.position.y,z+1.2,wide?w*1.5:5,wide?w*.8:12,[0xff4a38,0xffd9b0,0x7fefff][wide?0:i%3]).material.opacity=.13})
 return t=>{m.uniforms.t.value=t}
}
