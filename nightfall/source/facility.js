import * as T from 'three'
import {V,glow} from './city'
import {ring,strand} from './exhibits'
import {floorVault} from './vaults'
import {mist} from './mist'
import {sculpt} from './machines'
import {relay} from './grid'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import sleeperURL from './models/sleeper.glb?url'
import {fittings,scans} from './clinic'
import {kit,pathing,polish,room,glazing,white,bone,steel,ink,STONE,STEEL,RAW,PAINT,TILE,VINYL,QUILT,HEX,SLAB,PANELS,DECK,CORRUGATED,CRATE,PLATE} from './kit'
import {tank} from './tank'
import {HOME} from './spider'
import {stores} from './props'

// Fifty years on: the military laboratory he breaks out of, ten rooms in a line from the tank he
// wakes in to the street. It is put up as five levels cut where the stairs and ramps already part
// them. In each he comes in at z 0 and the way on is always towards -z. The rules of each room,
// who comes when and what opens what, are in breakout.js.
const g2=v=>v.toFixed(2)
// Every room has tubes of its own, so the light changes as he goes through a door.
// tubes: x of each row; tone and k: their colour and strength; climb: a floor that rises.
// x: the middle of a room that is not on the line of the others.
const lit=(rooms,extra='',more='')=>`
 ${more}
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 vec3 e=vec3(.10),a=p+n*.25;gloss=0.;float low=1.;
 ${rooms.map((o,i)=>{const [cz,cr]=o.climb||[0,0],y=o.h-.12,c=`vec3(${o.tone.map(g2)})`,k=g2((o.k||.55)*(o.h+.8)),x=o.x||0,last=i===rooms.length-1
 return `${i?'else ':''}${last?'':`if(a.z>${g2(o.z1)}&&a.z<${g2(o.z0+.2)}&&abs(a.x-(${g2(x)}))<${g2(o.w/2+.2)})`}{vec3 q=p;q.x-=${g2(x)};${cr?`q.y-=clamp((${g2(o.z0)}-p.z)/${g2(o.z0-o.z1)},0.,1.)*${g2(cr)};`:''}low=q.y;
 float s=q.x<0.?-1.:1.;e=vec3(${g2(o.fill||.05)})+${c}*(${o.tubes.map(x=>`strip(q,n,${g2(x)},${g2(y)},${k})`).join('+')})+accent*strip(q,n,s*${g2(o.w/2)},.2,.12);
 gloss=(${o.tubes.map(x=>`sheen(q,r,${g2(x)},${g2(y)},.2)`).join('+')})*dim*1.8;}`}).join('\n ')}
 ${extra}
 return e*mix(.55,1.,smoothstep(0.,.9,low+abs(n.y)*2.))*dim+vec3(.75,.035,.02)*alarm*(.3+.3*pow(max(0.,sin(clock*4.6)),3.))*(.1+.35*exp(-abs(low-4.)*.5));
 }`
// Three lamps light the people. Where there are more places than that they go to the three nearest him.
// lights: [x, y, z, colour, strength, reach]
export function bulbs(root,lights){
 const list=lights.slice(0,3).map(l=>{const b=new T.PointLight(l[3],l[4],l[5],1.7);b.position.set(l[0],l[1],l[2]);b.at=l;root.add(b);return b})
 return (dt,p)=>{if(lights.length<4||!p)return;const near=lights.map(l=>[Math.hypot(l[0]-p.x,l[2]-p.z),l]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(q=>q[1])
  for(const b of list){const stay=near.includes(b.at);b.intensity+=((stay?b.at[4]:0)-b.intensity)*(1-Math.exp(-dt*(stay?5:9)));if(!stay&&b.intensity<1.5){const l=near.find(l=>!list.some(o=>o.at===l));if(l){b.at=l;b.position.set(l[0],l[1],l[2]);b.color.setHex(l[3]);b.distance=l[5];b.intensity=0}}}}
}
export function plot(f,rooms,{dim=.46,fog=0x20272a,density=.016,sky=0xeaf6ff,ground=0x5c6466,lights,extra,more,skins}){
 const world=new T.Scene(),root=new T.Group();world.add(root)
 world.background=new T.Color(fog);world.fog=new T.FogExp2(fog,density);world.add(new T.HemisphereLight(sky,ground,.6))
 const shine=bulbs(root,lights)
 const k=kit(root,{recipe:lit(rooms,extra,more),accent:f.color,dim,skins}),areas=[],doors=[],beacons=[]
 // Where he may stand: each room, and the gap in the wall at each door.
 const area=(x0,x1,z0,z1)=>areas.push([x0,x1,z1,z0])
 return {world,root,k,areas,area,doors,beacons,shine,things:fittings(root),stock:stores(k,root),glass:glazing(root,k.walls),fog:mist(root)}
}
const halfOpen=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
// One room's floor, roof and side walls, with the panels, ribs, pipes and vents that run along them.
// x: its middle. gaps: openings in the side walls, {[-1 or 1]:[[z, width, height]]}. clinic: tiled to
// shoulder height with a rail, sheet floor and lit panels; quilt: padded steel from floor to roof.
export function cell(s,o){
 const {k,beacons}=s,{block,lamp,wall,sticker,grille,shade}=k,{z0,z1,w,h,x:cx=0,clinic,quilt}=o,L=z0-z1,m=(z0+z1)/2,S=w/2,c=o.paint||{},climb=o.climb?.[1]||0
 s.area(cx-S+.2,cx+S-.2,z0,z1)
 const up=z=>climb*(z0-z)/L,tilt=Math.atan2(climb,L),long=Math.hypot(L,climb),slope=climb?{rx:tilt}:{}
 block(cx,climb/2-.1*Math.cos(tilt),m,w,.2,long,c.floor||0x9da4a4,{seam:!o.ground,coat:o.ground??(o.rough?RAW:STONE),...slope})
 block(cx,h+climb/2+.1,m,w+.4,.2,long,c.roof||0x4a5256,{coat:o.roof??PAINT,...slope})
 for(const x of o.tubes){const n=Math.max(1,Math.round(L/4.2));for(let i=0;i<n;i++){const z=z0-(i+.5)*L/n,y=h+up(z)-.1;block(cx+x,y,z,.5,.14,L/n-.7,steel,slope);lamp(cx+x,y-.08,z,.3,.03,L/n-.9,o.lamp||0xf2fdff,slope)}}
 for(const e of [-1,1]){
 const ry=-e*Math.PI/2,X=cx+e*S,gaps=(o.gaps?.[e]||[]).slice().sort((a,b)=>b[0]-a[0]),runs=[];let from=z0
 for(const [z,gw,gh] of gaps){runs.push([from,z+gw/2]);from=z-gw/2;block(X+e*.1,(h+gh)/2,z,.2,h-gh,gw,c.wall||0xc4cac9,{coat:PAINT});wall(X,X+e*.2,gh,h+1,z-gw/2,z+gw/2)}runs.push([from,z1])
 const clear=(z,r)=>gaps.every(g=>Math.abs(z-g[0])>g[1]/2+r)
 for(const [a,b] of runs){const l=a-b,mid=(a+b)/2;if(l<.05)continue
 wall(X,X+e*(climb?.5:.2),0,h+climb+1,b,a)
 block(X+e*.1,(h+climb)/2,mid,.2,h+climb,l,c.wall||0xc4cac9,{seam:!quilt&&!o.sides,coat:o.sides??(quilt?QUILT:o.rough?RAW:PAINT)})
 if(!climb){
 if(clinic){block(X-e*.02,1.02,mid,.05,2.04,l,c.tile||0xdfe9e6,{coat:TILE});block(X-e*.03,2.07,mid,.07,.06,l,c.band||0x3f7f84,{coat:STEEL});block(X-e*.05,.06,mid,.12,.12,l,0x59646b,{coat:STEEL});block(X-e*.11,1.02,mid,.05,.10,l,0xb9a37c,{coat:RAW});for(let i=0,n=Math.max(1,Math.round(l/2.4));i<n;i++)block(X-e*.07,1.02,a-(i+.5)*l/n,.09,.05,.05,steel);lamp(X-e*.06,.135,mid,.02,.02,l,k.u.accent.value.getHex())}
 else if(quilt){block(X-e*.03,.16,mid,.07,.32,l,0x59646b,{coat:STEEL});lamp(X-e*.07,.34,mid,.02,.03,l,k.u.accent.value.getHex());block(X-e*.03,h*.52,mid,.05,.10,l,0x59646b,{coat:STEEL})}
 else{block(X-e*.03,.55,mid,.06,1.1,l,c.dado||0x59646b,{coat:o.trim??STEEL});lamp(X-e*.07,1.12,mid,.02,.03,l,k.u.accent.value.getHex());lamp(X-e*.07,.06,mid,.02,.03,l,k.u.accent.value.getHex())}}}
 if(!climb)for(let j=0;j<3;j++)block(X-e*(.18+j*.2),h-.45+(j%2)*.1,m,[.16,.1,.07][j],[.16,.1,.07][j],L,[0x7f8b90,0x9a3324,0xc8a03a][j],{coat:STEEL})
 else for(let i=0;i<Math.round(L/2);i++){const z=z0-(i+.5)*2;block(X-e*.04,up(z)+.5,z,.08,1.0,2.02,c.dado||0x59646b,{coat:STEEL,...slope});lamp(X-e*.09,up(z)+1.04,z,.02,.03,1.96,k.u.accent.value.getHex(),slope)}
 const n=Math.max(1,Math.floor(L/4))
 for(let i=0;i<=n;i++){const z=z0-L*i/n;if(i&&i<n&&clear(z,.4))clinic||quilt?block(X-e*.05,h/2+(clinic?1.05:0),z,.14,h-(clinic?2.1:0),.12,c.rib||0x9aa5a9,{coat:STEEL}):block(X-e*.12,up(z)+h/2,z,.26,h,.34,c.rib||0x8b969c,{coat:o.trim??STEEL})
 if(i===n||o.bare?.includes(e))continue
 const q=z-L/n/2,b=up(q),j=(i*3+(e>0?1:0))%6;if(!clear(q,1))continue
 if(clinic){// Above the tiles: a lit panel of frosted glass, a vent, a cupboard, a notice
 if(j%3===0){block(X-e*.04,2.95,q,.08,1.1,2.2,steel,{coat:STEEL});for(const a of [-.52,.52])lamp(X-e*.085,2.95,q+a,.01,.92,.96,0x9fbcbc)}
 else if(j===1){block(X-e*.17,2.62,q,.34,.86,2.0,0xdfe5e4,{coat:PAINT});for(const a of [-.5,.5]){block(X-e*.35,2.62,q+a,.02,.78,.94,0xc6d0d0,{coat:STEEL});block(X-e*.37,2.34,q+a*.2,.02,.16,.03,steel)}lamp(X-e*.18,2.17,q,.22,.02,1.8,0xeafcff);sticker('labels',X-e*.365,2.7,q+.5,.4,.4,ry)}
 else if(j===4){grille('fan',X-e*.012,h-1,q,1.3,.8,ry);sticker('bio',X-e*.052,1.55,q,.5,.5,ry)}else if(j===2)sticker(['notice','laser','bio','notes'][i%4],X-e*.052,1.58,q,.7,.7,ry)
 else{grille('louvre',X-e*.012,h-.95,q,1.5,.5,ry);sticker('goggles',X-e*.052,1.55,q,.5,.5,ry)}continue}
 if(quilt){if(j%2)grille('slot',X-e*.012,h-1,q,1.5,.4,ry);else{sticker('frost',X-e*.01,1.4,q,1.6,1.8,ry)}continue}
 if(j===0)grille('louvre',X-e*.012,b+h-1.1,q,1.6,.6,ry);else if(j===1){grille('fan',X-e*.012,b+h-1.2,q,1.5,.9,ry);sticker('drip',X-e*.01,b+h-2.2,q,1.6,1.4,ry)}
 else if(j===2)sticker(['notice','laser','bio','notes'][i%4],X-e*.01,b+1.75,q,.8,.8,ry);else if(j===3){block(X-e*.12,b+1.55,q,.24,1.1,.8,0x59646b,{coat:STEEL});sticker('breakers',X-e*.245,b+1.55,q,.6,.8,ry)}
 else if(j===4){grille('slot',X-e*.012,b+.55,q,1.4,.4,ry);sticker('labels',X-e*.01,b+1.8,q,.6,.6,ry)}else{sticker('rust',X-e*.01,b+2.0,q,1.5,1.7,ry);sticker('keep',X-e*.01,b+1.8,q-.9,.6,.6,ry)}
 }
 }
 for(let i=1;i<Math.floor(L/4);i++){const z=z0-i*L/Math.floor(L/4);block(cx,h+up(z)-.16,z,w,.3,clinic||quilt?.16:.3,c.rib||0x6c777d,{coat:STEEL})}
}
// The frame round a doorway: jambs, lintel, lamps, stripes on the floor and the names over it. side: it is in
// a wall that runs along the route. from: which side he comes to it from, 1 or -1.
export function portal(s,{x,z,w=3.2,h=3.1,y=0,side=false,from=1,label,back,tone,H=9,wide=4}){
 const {k}=s,{block,lamp,sticker}=k,hue=tone||k.u.accent.value.getHex()
 const B=(u,yy,n,a,b,c,color,o)=>side?block(x+n,yy,z+u,c,b,a,color,o):block(x+u,yy,z+n,a,b,c,color,o),L=(u,yy,n,a,b,c,color)=>side?lamp(x+n,yy,z+u,c,b,a,color):lamp(x+u,yy,z+n,a,b,c,color)
 const face=f=>side?f*Math.PI/2:f>0?0:Math.PI,St=(name,u,yy,f,a,b)=>side?sticker(name,x+f*.21,yy,z+u,a,b,face(f)):sticker(name,x+u,yy,z+f*.21,a,b,face(f))
 for(const e of [-1,1]){B(e*(w/2+.12),y+h/2,0,.24,h+.1,.62,steel);for(const f of [-1,1]){L(e*(w/2+.12),y+h/2,f*.32,.04,h-.3,.02);if(wide>w/2+1.4)St('stripes',e*(w/2+.8),y+.6,f,1,.4)}}
 B(0,y+h+.12,0,w+.5,.26,.62,steel);if(side)for(const f of [-1,1])sticker('stripes',x+f*.8,y+.012,z,w,.4,Math.PI/2,!y);else sticker('stripes',x,y+.012,z+.8,w,.4,0,!y)
 const sign=(f,text,size)=>side?s.sign(x+f*.23,y+Math.min(h+.75,H-.4),z,Math.min(5,w+1.4),size,text,hue,face(f)):s.sign(x,y+Math.min(h+.75,H-.4),z+f*.23,Math.min(5,w+1.4),size,text,hue,face(f))
 if(label)sign(from,label,.6);if(back)sign(-from,back,.5)
 side?s.area(x-.7,x+.7,z+w/2-.1,z-w/2+.1):s.area(x-w/2+.1,x+w/2-.1,z+.7,z-.7)
}
// A wall across, from x a to x b, with doorways in it: [{x, w, h, label, back, tone}].
export function across(s,z,a,b,H,holes=[],{color=0xb9c0c0,rough,coat,clinic,tile=0xdfe9e6}={}){
 const {k}=s,{block,wall}=k,o={seam:!coat,coat:coat??(rough?RAW:PAINT)};let from=a
 const run=(p,q)=>{if(q-p<.05)return;const m=(p+q)/2;block(m,H/2,z,q-p,H,.4,color,o);wall(p,q,0,H+1,z-.2,z+.2);if(clinic)for(const f of [-1,1]){block(m,1.02,z+f*.215,q-p,2.04,.05,tile,{coat:TILE});block(m,2.07,z+f*.225,q-p,.06,.07,0x3f7f84,{coat:STEEL});block(m,.06,z+f*.235,q-p,.12,.10,0x59646b,{coat:STEEL})}}
 for(const g of holes.slice().sort((p,q)=>p.x-q.x)){const {x,w=3.2,h=3.1}=g;run(from,x-w/2);from=x+w/2;block(x,(h+H)/2,z,w,H-h,.4,color,o);wall(x-w/2,x+w/2,h,H+1,z-.2,z+.2);if(!g.bare)portal(s,{...g,z,H,wide:Math.min(x-a,b-x)})}
 run(from,b)
}
// The wall between two rooms, as wide and tall as the larger, with a framed opening for a door.
export function front(s,z,W,H,{x=0,w=3.2,h=3.1,color=0xb9c0c0,label,tone,back,rough}={}){
 const {sticker,grille}=s.k;across(s,z,-W,W,H,[{x,w,h,label,back,tone}],{color,rough})
 if(W>w)for(const e of [-1,1])for(const f of [-1,1]){grille(W>6?'fan':'louvre',e*W*.68,H*.72,z+f*.212,Math.min(2.2,W*.3),.8,f>0?0:Math.PI);if(Math.abs(e*Math.min(W*.5,w/2+2.6)-x)>w/2+.8)sticker(e>0?'exit':'evac',e*Math.min(W*.5,w/2+2.6),1.9,z+f*.21,.8,.8,f>0?0:Math.PI)}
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
const bodyMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:0}),hoseMat=new T.MeshStandardMaterial({color:0x15181b,roughness:.4})
// A copy of him, breathing through a mask (tools/make_sleeper.py). Loaded once, when the first tank is built.
let sleeper=null
const figure=()=>sleeper??=(()=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);return l.loadAsync(sleeperURL).then(g=>{let geo;g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(o.isMesh)geo=o.geometry.clone().applyMatrix4(o.matrixWorld)})
 const hose=new T.TubeGeometry(new T.CatmullRomCurve3([[0,.29,.21],[.03,.24,.36],[.07,.50,.44],[.03,1.1,.34],[0,1.7,.2]].map(p=>new T.Vector3(...p))),18,.017,6);return [geo,hose]}).catch(e=>{console.warn('sleeper',e);return []})})()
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
export function tanks(s,at,{r=.82,h=3,color=0x59ffb0,deep=.40,solid=true}={}){
 const {k}=s,{block,lamp,wall,shade}=k,mat=liquid(color,deep),o=new T.Object3D(),n=at.length
 const glass=new T.InstancedMesh(tube.clone(),mat,n);glass.geometry.setAttribute('seed',new T.InstancedBufferAttribute(new Float32Array(at.map((a,i)=>(i*.618)%1)),1));glass.frustumCulled=false;glass.renderOrder=2
 const who=at.map((a,i)=>[a,i]).filter(([a])=>!a[3]),people=[];figure().then(geos=>geos.forEach((geo,i)=>{const m=new T.InstancedMesh(geo,i?hoseMat:bodyMat,who.length);m.frustumCulled=false;k.root.add(m);people.push(m)}))
 at.forEach(([x,z,ry=0],i)=>{
 o.position.set(x,.55+h/2,z);o.rotation.set(0,0,0);o.scale.set(r,h,r);o.updateMatrix();glass.setMatrixAt(i,o.matrix)
 const side=2*(r+.12)*Math.tan(Math.PI/8);for(let j=0;j<4;j++){const a=j*Math.PI/4;block(x,.28,z,side,.56,2*(r+.12),0x4a555b,{ry:a,coat:STEEL});block(x,h+.75,z,side,.42,2*(r+.10),0x8b969c,{ry:a,coat:STEEL});lamp(x,.575,z,side*.9,.03,2*(r+.02),color,{ry:a});lamp(x,h+.53,z,side*.8,.02,2*(r-.05),0xdffff0,{ry:a})}
 for(let j=0;j<4;j++){const a=ry+j*Math.PI/2+Math.PI/4;block(x+Math.sin(a)*(r+.06),.55+h/2,z+Math.cos(a)*(r+.06),.09,h,.09,steel,{ry:a});block(x+Math.sin(a)*(r-.25),h+1.5,z+Math.cos(a)*(r-.25),.08,1.4,.08,[0x15181b,0x9a3324,0x15181b,0xc8a03a][j],{coat:RAW})}
 k.screen(x+Math.sin(ry)*(r+.2),1.02,z+Math.cos(ry)*(r+.2),.62,.36,ry,1,-.5);block(x+Math.sin(ry)*(r+.12),.72,z+Math.cos(ry)*(r+.12),.7,.5,.26,0x59646b,{ry,coat:STEEL})
 if(solid){wall(x-r*.82,x+r*.82,0,h+1,z-r-.1,z+r+.1);wall(x-r-.1,x+r+.1,0,h+1,z-r*.82,z+r*.82)}shade(x,z,2.6*r,2.6*r)})
 s.k.root.add(glass)
 k.updates.push(t=>{mat.uniforms.t.value=t;who.forEach(([[x,z,ry=0],i],j)=>{o.position.set(x+.03*Math.sin(t*.4+i),.55+h*.46+.07*Math.sin(t*.55+i*1.7),z);o.rotation.set(.12+.05*Math.sin(t*.3+i),ry+.25*Math.sin(t*.22+i*2.3),.04*Math.sin(t*.5+i));o.scale.setScalar(1.06);o.updateMatrix();for(const m of people)m.setMatrixAt(j,o.matrix)});for(const m of people)m.instanceMatrix.needsUpdate=true})
 return {glass,mat}
}
export function bed(k,x,z,ry=0,made=true){
 const {block,lamp,wall,sticker,shade}=k,f=ry?1:-1,rail=0xc3cacd
 wall(x-.52,x+.52,0,.95,z-1.1,z+1.1);shade(x,z,1.3,2.5)
 // A frame on castors with a motor box under it, the mattress, a sheet turned down, and the boards at each end
 block(x,.46,z,.92,.07,2.06,0x8b969c,{coat:STEEL});block(x,.30,z-f*.1,.5,.24,.9,0x59646b,{coat:STEEL});lamp(x,.41,z,.7,.015,1.7)
 for(const a of [-1,1])for(const b of [-1,1]){block(x+a*.40,.27,z+b*.86,.05,.36,.05,rail,{coat:STEEL});block(x+a*.40,.06,z+b*.86,.05,.12,.12,0x15181b,{coat:RAW})}
 block(x,.59,z,.92,.18,2.0,0xa9bab8,{coat:RAW});block(x,.705,z-f*.72,.64,.12,.36,0xe9eeee,{coat:RAW})
 if(made){block(x,.70,z+f*.28,.98,.05,1.42,0x4f7f86,{coat:RAW});block(x,.715,z-f*.40,.98,.06,.20,0xe3e9e9,{coat:RAW});for(const a of [-1,1])block(x+a*.485,.60,z+f*.28,.03,.24,1.40,0x44727a,{coat:RAW})}
 else{block(x-.05,.70,z+f*.5,.9,.06,.8,0xc9d3d2,{coat:RAW,ry:.12});block(x+.42,.52,z+f*.6,.12,.34,.6,0xbcc8c7,{coat:RAW,rz:.18})}
 for(const e of [-1,1])block(x,.80,z+e*1.05,.9,.46,.05,0xd5dcdb,{coat:PAINT});for(const a of [-1,1]){block(x+a*.5,.98,z-f*.2,.03,.035,.95,rail,{coat:STEEL});block(x+a*.5,.80,z-f*.2,.02,.02,.95,rail,{coat:STEEL});for(const q of [-.45,.0,.45])block(x+a*.5,.80,z-f*.2+q,.02,.36,.02,rail,{coat:STEEL})}
 sticker('code',x,.82,z+f*1.085,.34,.24,ry?0:Math.PI)
}
// A cupboard with a glass front, and what is on its shelves.
export function cupboard(k,x,z,w,ry,tone=0x1f3f47,h=2.25){
 const {block,lamp,wall}=k,c=Math.cos(ry),n=Math.sin(ry),B=(u,y,o,a,b,d,color,opt)=>block(x+u*c+o*n,y,z-u*n+o*c,a,b,d,color,{ry,...opt}),L=(u,y,o,a,b,d,color)=>lamp(x+u*c+o*n,y,z-u*n+o*c,a,b,d,color,{ry})
 const X=Math.abs(c)*w/2+Math.abs(n)*.3,Z=Math.abs(n)*w/2+Math.abs(c)*.3;wall(x-X,x+X,0,h,z-Z,z+Z)
 B(0,h/2,-.24,w,h,.06,0xdfe5e4,{coat:PAINT});for(const e of [-1,1])B(e*(w/2-.03),h/2,0,.06,h,.54,0xdfe5e4,{coat:PAINT});B(0,h-.04,0,w,.08,.54,0xdfe5e4,{coat:PAINT});B(0,.38,0,w,.76,.54,0xdfe5e4,{coat:PAINT});for(const e of [-1,1]){B(e*w/4,.38,.28,w/2-.05,.68,.02,0xc6d0d0,{coat:STEEL});B(e*.10,.38,.30,.02,.2,.02,steel)}
 L(0,h/2+.36,-.20,w-.12,h-.90,.01,tone);L(0,h-.10,.05,w-.2,.02,.2,0xeafcff);B(0,h/2+.38,.26,.05,h-.8,.03,0xc3cacd,{coat:STEEL})
 const colors=[0xe3e9e9,0x2f6f78,0xc79a30,0x8fb7bd,0x9a3324,0xd9dfe0,0x3f5f8a]
 for(let j=0;j<3;j++){const y=.80+j*(h-.95)/3;B(0,y,0,w-.12,.025,.46,0xaebabd,{coat:STEEL});for(let i=0,m=Math.round(w*3.4);i<m;i++){const r=Math.sin(i*12.9+j*78.2+x*3.1+z)*43758.5,q=r-Math.floor(r);if(q<.16)continue;const t=.10+.17*q;B(-w/2+.2+i*(w-.4)/(m-1),y+t/2+.012,.02+.1*(q-.5),.09+.08*((q*7)%1),t,.12,colors[Math.floor(q*70)%7],{coat:PAINT})}}
}
export function bench(k,x,z,w,d,ry=0){
 const {block,lamp,cover,screen}=k;cover(x,z,w,d,.96,0xb9c0c0);block(x,.98,z,w+.06,.05,d+.06,0x2b3338,{coat:STEEL});lamp(x,.1,z,w+.02,.03,d+.02)
 const long=w>d;for(let i=0;i<3;i++){const u=(i-1)*(long?w:d)*.3,a=x+(long?u:0),b=z+(long?0:u);if(i===1){screen(a,1.42,b,.8,.46,ry,1);block(a,1.12,b,.08,.24,.08,steel)}else{block(a,1.12,b,.34,.24,.3,i?0xdfe3e2:0x59646b,{coat:STEEL});lamp(a,1.27,b,.2,.02,.14,i?0x7fefff:0xffc060)}}
}
export function crate(k,x,z,w,d,h,c=0x4f6656){const {block,cover,sticker}=k;cover(x,z,w,d,h,c,{coat:RAW});for(const a of [-1,1]){block(x+a*(w/2-.06),h/2,z,.1,h+.02,d+.03,ink,{coat:STEEL});block(x,h/2+a*(h/2-.06),z,w+.03,.1,d+.03,ink,{coat:STEEL})}for(const f of [-1,1]){sticker('code',x-.1,h*.6,z+f*(d/2+.02),.5,.34,f>0?0:Math.PI);sticker('hazard',x+w*.28,h*.4,z+f*(d/2+.02),.3,.3,f>0?0:Math.PI)}}
// Stairs drawn over a floor that rises evenly.
export function steps(k,z0,z1,w,rise,n,x=0){for(let i=0;i<n;i++){const z=z0-(i+.5)*(z0-z1)/n,y=rise*(i+1)/n;k.block(x,y-.16,z,w,.30,(z0-z1)/n+.05,0x7d878b,{coat:STEEL});k.block(x,y+.004,z+(z0-z1)/n/2-.03,w,.02,.07,0xd9a21c);if(i%2)k.lamp(x,y-.06,z+(z0-z1)/n/2+.03,w-.4,.02,.02)}}
const within=(areas,x,z,pad=0)=>areas.some(a=>x>a[0]+pad&&x<a[1]-pad&&z>a[2]-(pad?.0:0)&&z<a[3])
// Ties the rooms up for the game. climb: [z0, z1, rise, half width] of the way up at the end.
export function finish(s,f,n,{ceiling,hall,climb,fight,start,leave,to,shine,rainTime,sight=60,extra={}}){
 const {world,root,k,glass,areas,doors,fog,beacons}=s
 s.things.finish();s.stock.finish();if(s.films)scans(root,k.updates,s.films);k.finish({n:3,color:f.color});glass.finish();if(shine)polish(root,...shine)
 const [z0,z1,rise]=climb||[0,0,0],far=Math.min(...areas.map(a=>a[2])),wide=Math.max(...areas.map(a=>a[1])),left=Math.min(...areas.map(a=>a[0]))
 const flat=(x,z)=>within(areas,x,z,.25)&&!(climb&&z<z0+.4)
 const nav=pathing(k.walls,{x0:left-1,x1:wide+1,z0:far-1,z1:1,region:flat})
 return room({world,root,k,glass,nav,cabinets:extra.cabinets||[],beacons,fog,ceiling,hall,half:0,sight,start,leave,to,doors,lab:true,sealed:()=>true,
 inside:(x,z)=>within(areas,x,z),
 heightAt:(x,z)=>climb?Math.min(1,Math.max(0,(z0-z)/(z0-z1)))*rise:0,
 update(t,dt,at){if(rainTime)rainTime.value=t;fog.time.value=t;s.shine(dt,at);this.tick(t,dt,at)},...extra})
}
// A partition of glass over a low sill, that somebody without time to go round it can go through.
export function glazed(s,z,x0,x1,top=3){
 const {block,lamp,wall,sticker}=s.k,n=Math.max(1,Math.round((x1-x0)/3.6)),w=(x1-x0)/n
 for(let i=0;i<=n;i++)block(x0+i*w,top/2,z,.14,top,.2,steel);block((x0+x1)/2,top,z,x1-x0+.14,.14,.24,0x59646b,{coat:STEEL});block((x0+x1)/2,.35,z,x1-x0,.7,.16,0x8b969c,{coat:STEEL});wall(x0,x1,0,.7,z-.08,z+.08);for(const e of [-1,1])lamp((x0+x1)/2,.73,z+e*.1,x1-x0-.1,.03,.02)
 for(let i=0;i<n;i++){s.glass.pane(x0+(i+.5)*w,.72+(top-.8)/2,z,w-.16,top-.8,false);for(const e of [-1,1])sticker(['laser','bio','notice','goggles'][(i+(e>0))%4],x0+(i+.5)*w+w*.36,.4,z+e*.09,.4,.4,e>0?0:Math.PI)}
}
// Cabinets of machines with their lights blinking, from z0 to z1.
export function racks(s,x,z0,z1,h=2.5){
 const {block,lamp,wall,shade}=s.k,n=Math.round((z0-z1)/.8),d=(z0-z1)/n;wall(x-.5,x+.5,0,h,z1,z0);shade(x,(z0+z1)/2,1.3,z0-z1+.3);block(x,.06,(z0+z1)/2,.94,.12,z0-z1,ink,{coat:STEEL})
 for(let i=0;i<n;i++){const z=z0-(i+.5)*d;block(x,h/2+.06,z,1,h-.12,d-.05,0x2b3338,{coat:STEEL})
 for(const e of [-1,1]){block(x+e*.505,h/2+.06,z,.02,h-.34,d-.16,0x11171b,{coat:RAW});for(let j=0;j<7;j++){const q=Math.abs(Math.sin(i*7.1+j*3.7+x+e)*917.3)%1,y=.34+j*(h-.5)/7;block(x+e*.52,y,z,.02,.20,d-.2,j%3===(i%3)?0x3b454c:0x232a30,{coat:STEEL});lamp(x+e*.535,y+.03,z-.2+.24*q,.01,.03,.05+.16*q,[0x59ffb0,0x7fefff,0x59ffb0,0xffb85a,0x7fefff,0xff5a3a][Math.floor(q*60)%6])}}}
}
// ---------------------------------------------------------------- 1 to 4: the tank, the airlock, the theatre, the ward, the glass corridor
// He goes right through the airlock, on into the operating theatre, left through the ward, on, right along
// the corridor between the glass laboratories, and only then up.
const caustics=(tanks,color,k)=>`{float w_=0.;${tanks.map(([x,z])=>`w_+=1./(1.+.5*dot(p.xz-vec2(${g2(x)},${g2(z)}),p.xz-vec2(${g2(x)},${g2(z)})));`).join('')}
 if(w_>.04){vec2 q=p.xz*.22+p.y*vec2(.13,.17);float a_=texture2D(cloud,q+clock*vec2(.013,.009)).r,b_=texture2D(cloud,q*1.13+.4-clock*vec2(.011,-.012)).r;e+=${color}*min(w_,1.2)*(.14+1.5*pow(1.-smoothstep(0.,.11,abs(a_-b_)),2.))*${g2(k)};}}`
export function buildConfinement(n,f,helpers){
 const pale=[.86,1,.94],cold=[.92,.98,1],warm=[1,.84,.62],TANKS=[[-10,-4.5],[-10,-9],[-10,-13.5],[10,-4.5],[10,-9],[10,-13.5]]
 const A={z0:0,z1:-26,w:24,h:6.4,tubes:[-6.5,6.5],tone:pale,k:.42},W={z0:-26.2,z1:-31.4,w:14,h:3.9,tubes:[-3.5,3.5],tone:[.55,.80,1],k:.34},B={x:18.4,z0:-16.6,z1:-25,w:12,h:4,tubes:[-3.4,3.4],tone:warm,k:.62},C={x:21.2,z0:-25,z1:-43,w:17.6,h:5.6,tubes:[-6.2,6.2],tone:[.84,.96,1],k:.34},D={x:-2,z0:-32,z1:-48,w:28,h:5,tubes:[-9,0,9],tone:cold,k:.40},E={x:-2,z0:-48,z1:-63,w:28,h:4.4,tubes:[-9.4,-3.1,3.1,9.4],tone:cold,k:.36},F={x:7.5,z0:-63,z1:-67,w:6,h:4.4,tubes:[0],tone:warm,k:.7},G={x:7.5,z0:-67,z1:-81,w:5,h:4.4,tubes:[0],tone:warm,k:.7,climb:[1,7.5]}
 const s=plot(f,[A,W,B,C,D,E,F,G],{lights:[[0,5,-9,0x9fffd4,34,24],[0,3.4,-29,0x7fc4ff,14,14],[18.4,3.5,-21,0xffd9a0,20,16],[21.2,4.4,-34,0xf4fbff,44,22],[6,4,-40,0xe6f6ff,30,24],[-9,4,-41,0xe6f6ff,30,24],[-9,3.6,-55,0xe6f6ff,26,22],[6,3.6,-56,0xe6f6ff,26,22]],fog:0x1a2422,density:.013,
 more:`float wetAt(vec3 p){return 1.1*(1.-smoothstep(1.6,4.6,length((p.xz-vec2(0.,-9.2))*vec2(.8,1.))))+.85*step(12.4,p.x)*step(-25.,p.z);}`,
 // The lamp over the table, and light through the liquid on the walls beside the tanks
 extra:`${caustics(TANKS,'vec3(.20,1.,.60)',.75)}
 if(p.x>12.4&&p.z<-25.&&p.z>-43.){vec3 d=vec3(21.2,3.7,-34.)-p;float r=length(d);d/=r;e+=vec3(1.,.98,.92)*(max(0.,dot(n,d))+.05)*smoothstep(.62,.93,d.y)*24./(r*r+3.);}`})
 s.sign=helpers.sign;const {k,root,things}=s,{block,lamp,wall,cover,shade,screen,sticker,grille}=k,put=things.put
 cell(s,{...A,lamp:0xdffff0,gaps:{1:[[-20.8,3.2,3.1]]}})
 cell(s,{...W,lamp:0xbfe4ff,bare:[-1,1],paint:{wall:0x6d7c86,floor:0x4c565c},ground:VINYL});s.areas.pop()
 cell(s,{...B,lamp:0xffdca8,bare:[-1,1],quilt:true,paint:{wall:0xaab2b4,floor:0x8d9594},gaps:{[-1]:[[-20.8,3.2,3.1]]}})
 cell(s,{...C,clinic:true,ground:HEX,paint:{floor:0xa9b8b6,wall:0xc9d3d2,tile:0xcfe4df},gaps:{[-1]:[[-38,3.2,3.1]]}})
 cell(s,{...D,clinic:true,ground:VINYL,paint:{floor:0x9fb0ae,wall:0xd0d7d5},gaps:{1:[[-38,3.2,3.1]]}})
 cell(s,{...E,ground:VINYL,paint:{floor:0x93a1a3},bare:[-1,1]});cell(s,{...F,lamp:0xffdca8,paint:{wall:0x9aa3a5}});cell(s,{...G,lamp:0xffdca8})
 s.films=[]
 // ---- the waking room. His own tank leans back on a cradle in the middle, open towards the way out.
 block(0,3.2,.1,24.4,6.4,.3,0xc4cac9,{seam:true});wall(-12,12,0,7,0,.4);s.sign(0,4.7,-.08,7,1.1,'被験体 K  //  SUBJECT K',0x8fffd0,Math.PI);s.films.push(['chest',-5.8,2.5,-.1,2,2,Math.PI],['arm',-3.5,2.5,-.1,2,2,Math.PI],['spine',3.5,2.5,-.1,2,2,Math.PI],['head',5.8,2.5,-.1,2,2,Math.PI]);grille('fan',-9,4.9,-.06,2,1.1,Math.PI);grille('fan',9,4.9,-.06,2,1.1,Math.PI)
 const T0=-7,front=tank(root,glow)
 for(const a of [0,1,2,3])block(0,.16,T0,1.9,.32,4.4,0x4a555b,{ry:a*Math.PI/4,coat:STEEL});lamp(0,.335,T0,3.2,.02,3.2,0x59ffb0);shade(0,T0,5,5)
 block(0,.62,T0+.75,1.7,.9,2.2,0x59646b,{coat:STEEL,rx:-.35});block(0,1.0,T0+1.0,1.5,.34,2.4,0xb9c0c0,{coat:STEEL,rx:-.55});for(const e of [-1,1]){block(e*.82,1.15,T0+.55,.12,.42,2.7,0x8b969c,{coat:STEEL,rx:-.55});lamp(e*.89,1.25,T0+.55,.02,.05,2.5,0x59ffb0,{rx:-.55});block(e*1.25,1.9,T0+1.7,.3,3.8,.34,0x8b969c,{coat:STEEL});for(let i=0;i<4;i++)block(e*(1.0-.12*i),3.1+.2*i,T0+1.35,.07,3.4,.07,[0x15181b,0x9a3324,0xc8a03a,0x15181b][i],{coat:RAW,rz:e*.12})}
 block(0,3.9,T0+1.7,3,.4,.6,0x8b969c,{coat:STEEL});lamp(0,3.68,T0+1.7,2.2,.03,.3,0xdffff0);wall(-1,1,0,2.4,T0+.2,T0+2.2);wall(-1.5,-1,0,4,T0+1.4,T0+2);wall(1,1.5,0,4,T0+1.4,T0+2)
 grille('grate',0,.012,T0-2.9,3.2,1.2,0,1);sticker('stripes',0,.013,T0-4,3.6,.4,0,true)
 for(const e of [-1,1]){bench(k,e*4.2,T0+.6,.9,2.6,-e*Math.PI/2);bench(k,e*4.8,-13.6,2.6,.9,0);put('monitor',e*2.7,-8.7,e*-.7);put('drip',e*2.35,-6.4);put('microscope',e*4.2,-7.4,-e*1.4,1);put('tubes',e*4.2,-5.7,Math.PI/2,1);put('stool',e*3.3,-14.6)}
 put('trolley',1.95,-10.4,.5);put('trolley',-6.6,-10.2,1.2);put('gas',-3.4,-10.2,2.3);wall(-3.75,-3.05,0,1.7,-10.5,-9.9);bed(k,-8.6,-18.5,1,false);cupboard(k,-9.8,-25.5,2.6,0,0x1d4f40);put('bottles',-6.6,-25.2);put('chair',6.2,-17.2,2.2)
 put('dewar',7.6,-15.4);put('dewar',8.4,-16.1,1)
 tanks(s,TANKS.map(([x,z],i)=>[x,z,x<0?Math.PI/2:-Math.PI/2,i===2||i===4]))
 // The way out is on his right. Lines on the floor lead to it.
 for(let i=0;i<4;i++)sticker('arrow',3.4+i*2.3,.014,-20.8,1.1,1.1,-Math.PI/2,true,0xc79a30);portal(s,{x:12.2,z:-20.8,side:true,from:-1,H:6.4,label:'気密室  AIRLOCK ▶',back:'覚醒室'});const first=door(s,12.2,-20.8,3.2,3.1,{side:true})
 // ---- the watch room: people behind glass who have been looking at him all along
 across(s,-26,-12.2,12.2,6.4,[{x:0,w:11,h:3.3,bare:true}],{color:0xc4cac9});s.sign(0,4.1,-25.77,5,.6,'監視室  OBSERVERS',0x9fd4ff)
 block(0,.5,-26,11,1,.4,0x8b969c,{coat:STEEL});wall(-5.5,5.5,0,1,-26.2,-25.8);wall(-5.5,5.5,0,3.3,-26.35,-26.2);lamp(0,1.02,-25.82,11,.03,.03,0x7fc4ff);for(let i=0;i<4;i++)s.glass.pane(-4.125+i*2.75,2.15,-26,2.65,2.3,false);for(let i=0;i<5;i++)block(-5.5+i*2.75,2.15,-26,.1,2.3,.2,steel)
 across(s,-31.6,-7.2,7.2,3.9);cover(0,-27.6,9.4,.8,.92,0x59646b,{coat:STEEL});for(let i=0;i<5;i++){screen(-3.8+i*1.9,1.2,-27.5,1.5,.5,Math.PI,i%2,-.5);screen(-3.8+i*1.9,1.2,-27.72,1.5,.5,0,i%2,-.5);lamp(-3.8+i*1.9,.95,-27.24,1.3,.02,.05,i%2?0xffb85a:0x7fefff)}s.films.push(['gene',-4.6,2.3,-31.34,2.1,2.1],['skull',-2.2,2.3,-31.34,2.1,2.1],['cells',2.2,2.3,-31.34,2.1,2.1],['gel',4.6,2.3,-31.34,2.1,2.1])
 s.beacons.push([-8,4.6,-25.75,0,1.4],[8,4.6,-25.75,0,1.4],[21.6,3.4,-24.75,0,1.0],[28,4.4,-42.75,0,1.0],[-7,4.1,-47.75,0,1.0],[2,3.7,-62.75,0,1.0])
 // ---- the airlock: he is washed, and stopped
 for(const z of [-16.6]){across(s,z,12.2,24.6,4,[],{coat:QUILT,color:0xaab2b4})}
 for(const e of [0,1,2]){const x=14.2+e*2.6;block(x,2.0,-17.1,1.2,3.8,.5,0x59646b,{coat:STEEL});for(let j=0;j<7;j++)lamp(x,.5+j*.45,-16.84,.9,.06,.01,j%3?0xb48aff:0xf0e4ff)}wall(13.6,20,0,3.8,-17.4,-16.8)
 for(const x of [13.8,17.2,20.8]){block(x,3.72,-20.8,.16,.16,8,0x8b969c,{coat:STEEL});for(let i=0;i<5;i++)block(x,3.55,-17.8-i*1.5,.10,.2,.10,0xc79a30,{coat:STEEL})}
 grille('grate',16.2,.012,-20.8,1.4,3,0,1);grille('grate',19.6,.012,-20.8,1.4,3,0,1);put('bottles',23.5,-18.4,-Math.PI/2);put('bottles',23.5,-20.2,-Math.PI/2);wall(23,24.4,0,1.6,-21,-17.6);sticker('stripes',18.5,.013,-23.2,3,.4,0,true);sticker('arrow',18.5,.014,-22,1.0,1.2,0,true,0xc79a30)
 // The slab he takes off its rails
 across(s,-25,12.2,30.2,5.6,[{x:18.5,w:3.2,h:3,label:'施錠  LOCKED',tone:0xff6a4a}],{clinic:true})
 const slab=new T.Group();root.add(slab);{const q=kit(slab,{material:k.material,accent:0xff3418});q.block(0,1.5,0,3.18,3,.24,0x7d878d,{coat:STEEL});for(const y of [.5,1.5,2.5])for(const f of [-1,1])q.block(0,y,f*.15,3,.22,.08,0x3b454c,{coat:STEEL});for(const f of [-1,1]){for(const e of [-1,1]){q.block(e*1.1,1.5,f*.15,.26,2.9,.09,0x59646b,{coat:STEEL});q.sticker('hazard',e*.55,2.0,f*.13,.5,.5,f>0?0:Math.PI)}q.sticker('stripes',0,1.0,f*.13,2,.4,f>0?0:Math.PI);q.lamp(0,2.86,f*.17,2.2,.05,.02)}q.finish()}
 const BX=18.5,BZ=-25,slabBox=k.wall(BX-1.6,BX+1.6,0,3,BZ-.16,BZ+.16),fly={t:-1}
 const brace={x:BX,z:BZ,alive:true,glow:glow(root,BX,1.6,BZ+.5,3,3,0xff4a28),
 reset(){this.alive=true;fly.t=-1;slab.position.set(BX,0,BZ);slab.rotation.set(0,0,0);slabBox.min.y=0;slabBox.max.y=3;this.glow.visible=true},
 ready:(p,yaw)=>brace.alive&&Math.abs(p.x-BX)<2&&p.z<BZ+3.4&&p.z>BZ&&Math.cos(yaw)>.6,
 hit(p){if(!brace.alive||Math.abs(p.x-BX)>2||p.z>BZ+3.8||p.z<BZ)return false;brace.alive=false;brace.glow.visible=false;fly.t=0;slabBox.min.y=-90;slabBox.max.y=-87;return true},
 tick(dt){if(fly.t<0||fly.t>1.3)return;fly.t+=dt;const u=fly.t;slab.position.set(BX+.5*u,Math.max(.14,1.4*u-2.6*u*u),BZ-Math.min(5.4,9*u-3.2*u*u));slab.rotation.set(-Math.min(Math.PI/2,u*3.4),u*.5,0);if(u>1.3)slab.position.y=.14}};brace.reset()
 // ---- the operating theatre: the eleventh is on the table, and the machine that was working on him has stopped
 put('table',21.2,-34);put('covered',21.2,-34);wall(20.6,21.8,0,1.15,-35.2,-32.8);shade(21.2,-34,1.2,2.6);put('lamp',21.2,-33.4,.4,5.6);put('surgeon',21.2,-35.6,.3,5.0);block(21.2,5.2,-34.6,.5,.36,12,0x8b969c,{coat:STEEL});for(const e of [-1,1])block(21.2+e*.32,5.0,-34.6,.06,.1,12,0xc79a30,{coat:STEEL})
 put('gas',23.6,-32.6,-.9);wall(23.2,24,0,1.7,-33,-32.2);put('trolley',19.2,-33.2,1.5);put('trolley',19.4,-35.2,.2);put('monitor',22.9,-36.1,-2.5);put('drip',20,-31.7);put('stool',22.4,-31);put('stool',18.4,-36.6)
 for(let i=0;i<3;i++)put('sink',29.7,-27.6-i*1.9,-Math.PI/2);wall(29.3,30,0,1.4,-32.2,-26.6);put('bottles',13,-26.4,Math.PI/2);put('bottles',13,-28.2,Math.PI/2);wall(12.4,13.4,0,1.5,-29.2,-25.4)
 for(const z of [-31,-33.8])cupboard(k,12.72,z,2.5,Math.PI/2)
 s.films.push(['chest',29.92,2.9,-34.95,1.5,1.5,-Math.PI/2],['spine',29.92,2.9,-36.6,1.5,1.5,-Math.PI/2],['arm',29.92,2.9,-39.45,1.5,1.5,-Math.PI/2],['head',29.92,2.9,-41.05,1.5,1.5,-Math.PI/2]);bench(k,29.1,-37.2,1.1,4.6,-Math.PI/2);put('microscope',29.2,-39,-1.5,1);put('centrifuge',29.2,-35.6,-1.6,1)
 across(s,-43,12.2,30.2,5.6,[],{clinic:true});s.films.push(['gene',16.2,3.1,-42.75,1.6,1.6],['gel',18,3.1,-42.75,1.6,1.6]);for(let i=0;i<3;i++)cupboard(k,20.5+i*2.8,-42.48,2.6,0,[0x1f3f47,0x33494e,0x264539][i]);s.sign(26.5,4.7,-42.75,4.4,.7,'手術室  THEATRE',0x9fe9ff)
 for(let i=0;i<3;i++)sticker('arrow',18.4-i*2,.014,-38,1.1,1.1,Math.PI/2,true,0xc79a30);portal(s,{x:12.2,z:-38,side:true,from:1,H:5,label:'◀ 回復室  RECOVERY',back:'手術室  THEATRE ▶'});const second=door(s,12.2,-38,3.2,3.1,{side:true})
 // ---- the recovery ward, going left: beds along both walls, curtains between them, the nurses' island
 across(s,-32,-16.2,12.2,5,[],{clinic:true})
 for(let i=0;i<6;i++)for(const e of [-1,1]){const x=8.6-i*4,z=e>0?-34.4:-45.6;if(e<0&&(i===0||i===5))continue;bed(k,x,z,e>0?0:1,(i+(e>0))%3!==0);const back=e>0?-32.28:-47.72,out=e>0?0:Math.PI
  block(x,1.75,back-e*.05,2.4,.5,.12,0xc6d0d0,{coat:STEEL});for(let j=0;j<3;j++)lamp(x-.7+j*.5,1.75,back-e*.12,.12,.12,.02,[0x8fffd0,0xffb85a,0x9fe9ff][j]);lamp(x,2.6,back-e*.06,1.8,.1,.06,0xfff2dc);put('drip',x-.9,z+e*.7);if(i%2===(e>0?0:1))put('monitor',x+1.0,z+e*.9,(e>0?Math.PI:0)+.5);if(i<5&&!(e<0&&i===4)){block(x-2,2.62,z,.05,.05,3.6,0xc3cacd,{coat:STEEL});things.curtain(x-2,2.6,z+(i%2?.5:0)*e,i%2?1.5:3.0,2.05,Math.PI/2,i%2?0x86b2ae:0x9ebfc0)}}
 put('scanner',8.2,-45.6,Math.PI);wall(7,9.4,0,2.5,-46.2,-45);wall(7.9,8.5,0,.9,-45,-42.6);shade(8.2,-44.8,2.4,3.4)
 bench(k,-1.6,-40,3.6,1.1,0);put('stool',-1.2,-41.3);put('stool',-2.4,-38.9);cupboard(k,4.4,-41.6,1.6,0,0x1f3f47,1.5);put('trolley',2.2,-37.6,.3);put('trolley',-6.4,-42.0,1.8);cupboard(k,-7.4,-38.4,1.8,Math.PI,0x1f3f47,1.5);put('chair',-12.8,-36.8,.7);put('chair',11,-34,-1.9);put('gas',-15,-33.4,.6)
 for(const x of [8,-9])sticker('floor1',x,.013,-40,1.5,1.5,Math.PI/2,true,0x7a8488);for(let i=0;i<3;i++)sticker('arrow',5.6-i*5.2,.014,-39.2,1.1,1.1,Math.PI/2,true,0xc79a30)
 across(s,-48,-16.2,12.2,5,[{x:-11.5,label:'観察廊下  OBSERVATION',back:'回復室  RECOVERY'}],{clinic:true});const ward=door(s,-11.5,-48,3.2,3.1,{locked:true})
 // ---- the corridor, going right, laboratories behind glass on either side
 const run=(z,x0,x1,e)=>{const n=Math.round((x1-x0)/3.9),w=(x1-x0)/n;for(let i=0;i<n;i++){const x=x0+(i+.5)*w;s.glass.pane(x,1.95,z,w-.14,2.3,false);block(x,.4,z,w,.8,.16,0x8b969c,{coat:STEEL});block(x,3.75,z,w,1.3,.16,0xb9c0c0,{seam:true});lamp(x,.84,z+e*.1,w-.1,.03,.02);block(x-w/2,1.95,z,.14,2.4,.16,steel);sticker(['bio','laser','notice','goggles'][i%4],x+w/2-.5,.45,z+e*.09,.4,.4,e>0?0:Math.PI)}wall(x0,x1,0,.8,z-.08,z+.08);wall(x0,x1,3.1,5,z-.08,z+.08)}
 run(-52.5,-7.5,11.9,-1);run(-58.5,-15.9,3.5,1);for(const [x,z0,z1] of [[-7.5,-48.2,-52.5],[3.5,-58.5,-62.8]]){block(x,2.2,(z0+z1)/2,.2,4.4,z0-z1,0xb9c0c0,{seam:true});wall(x-.1,x+.1,0,4.4,z1,z0)}
 for(const [x,z,e] of [[2.2,-50.2,1],[-5.9,-60.8,-1]]){block(x,2.2,z,.16,4.4,4.2,0xb9c0c0,{seam:true});wall(x-.08,x+.08,0,4.4,z-2.1,z+2.1)}
 // North side: tissue culture and the fume hoods. South side: the cold store and the readers.
 bench(k,-3,-49.2,4.6,1.0,Math.PI);bench(k,7,-49.2,4.6,1.0,Math.PI);for(const x of [-5,-1.4,5.4,8.6])put('microscope',x,-49.3,Math.PI,1);put('tubes',-4,-49.4,0,1);put('tubes',7.8,-49.4,.1,1);put('centrifuge',9.0,-49.2,Math.PI,1);put('dewar',10.9,-51.4);put('dewar',10.6,-50.6);put('stool',-2.4,-50.6);put('stool',6.2,-50.5)
 for(let i=0;i<4;i++){const x=-14.5+i*2;cupboard(k,x,-62.45,1.9,0,[0x1d4f40,0x1d4452,0x33494e,0x362a55][i])}bench(k,-1.4,-62.1,4.4,1.0,0);put('tubes',-2.8,-62,0,1);put('microscope',-.2,-62,0,1);put('centrifuge',.4,-62,0,1);put('stool',-1,-60.7);put('trolley',2.6,-60.4,1.5);put('dewar',-7,-60)
 s.films.push(['cells',-3,2.5,-48.27,1.9,1.9,Math.PI],['gel',-.9,2.5,-48.27,1.9,1.9,Math.PI],['gene',6,2.5,-48.27,1.9,1.9,Math.PI],['cells',8.1,2.5,-48.27,1.9,1.9,Math.PI],['gene',-2.6,2.6,-62.73,1.9,1.9],['skull',-.5,2.6,-62.73,1.9,1.9])
 // ---- and what the staff left standing
 for(const a of [['wheelchair',-6.3,-18.9,0.6],['waste_bin',-5.9,-14.4,0.4],['waste_bin',5.9,-12.8,-0.3],['lab_cabinet',7,-25.42],['lab_cabinet',7.8,-25.42],['cardboard_box',7.4,-25.45,0.1,0.78,0.75],['fire_extinguisher',11.83,-18.4,-Math.PI/2,1],['plastic_tote',23.3,-24.1,0.2],['plastic_tote',23.35,-24.1,0.35,0.25],['lab_cabinet',28.5,-42.42],['lab_cabinet',29.3,-42.42],['waste_bin',23.4,-30.1],['waste_bin',17.4,-42.6],['fire_extinguisher',12.6,-40.6,Math.PI/2,1],['gas_cylinder',24.5,-32.1,0.5],['cable_reel',24.7,-33.8,-0.8],['wheelchair',6.6,-36.7,0.5],['wheelchair',10.6,-43.6,-1],['wheelchair',-14.6,-41.4,1.3],['waste_bin',-1.4,-32.4],['waste_bin',6.9,-47.5,Math.PI],['waste_bin',-9.2,-47.5,Math.PI],['lab_cabinet',0.7,-40,Math.PI],['hospital_bed',-14.7,-44.7,Math.PI/2],['lab_cabinet',0.2,-48.62,Math.PI],['lab_cabinet',1.6,-62.28],['lab_cabinet',2.4,-62.28],['plastic_tote',2,-62.3,0.1,0.78],['cardboard_box',-15.5,-48.7,0.05],['cardboard_box',-15.5,-48.72,0.15,0.51],['cardboard_box',-15.5,-49.5,0.12],['hospital_bed',-14.3,-57.8],['fire_extinguisher',11.83,-57,-Math.PI/2,1],['cardboard_box',11.4,-62.3,0.1],['cardboard_box',11.42,-62.32,-0.08,0.51],['cardboard_box',11.35,-61.6,0.06],['hand_truck',10.4,-62.5,0.15]])s.stock.put(...a)
 for(const [x,z] of [[-5,-54.2],[1.4,-56.9],[7.6,-54.1]])crate(k,x,z,1.5,1,1.08,0x59646b);block(0,4.0,-55.5,.5,.8,.5,steel);for(let i=0;i<4;i++)sticker('arrow',-9+i*5,.014,-55.5,1.1,1.1,-Math.PI/2,true,0xc79a30)
 sticker('exit',-15.9,2.6,-55.5,.9,.9,Math.PI/2)
 across(s,-63,-16.2,12.2,4.4,[{x:7.5,label:'階段  STAIRS ▲',back:'観察廊下'}]);const out=door(s,7.5,-63,3.2,3.1)
 steps(k,-67,-81,5,7.5,30,7.5);block(7.5,9.6,-81.6,5.4,5,.3,0xb9c0c0,{seam:true});s.sign(7.5,10.6,-81.4,3.2,.7,'遺伝子研究  GENE LAB',0x8fe9ff);for(const e of [-1,1]){block(7.5+e*2.75,2.2,-67,.5,4.4,.3,0xb9c0c0,{coat:STEEL});wall(7.5+e*2.5,7.5+e*3,0,4.4,-67.2,-66.9)}
 const calm=p=>p.z>-26&&p.x<12.4,l=finish(s,f,n,{ceiling:0,hall:9,climb:[-67,-81,7.5],start:{wake:[0,-10.4,0],airlock:[18.5,-21,0]},leave:-80.4,to:9,shine:[46.4,63,.5,7,-31.5],rainTime:helpers.rainTime,extra:{gates:{first,second,ward,out},brace,tank:front,
 crew:[{who:'okoro',x:-1.02,z:-8.75,look:.66,does:'unit',flee:[{x:10.6,z:-20.2},first,{x:18,z:-20.4},p=>p.x>11.6,{x:24.8,z:-38.6,look:-.6,does:'stand',mood:'down',deaf:true,near:'okoro5'}]},
  {who:'ishii',x:1.06,z:-8.8,look:-.62,does:'unit',flee:[{x:10.4,z:-21.4},first,{x:17,z:-21.6},p=>p.x>11.6,{x:26.2,z:-40.2,look:-.9,does:'stand',mood:'down',deaf:true,near:'ishii7'}]},
  {who:'mori',x:.10,z:-9.5,look:.0,does:'stand',near:'mori7'},
  {who:'voss',x:-3.3,z:-12,look:.6,does:'unit',flee:[{x:9.6,z:-20.6},first,{x:17,z:-20.8},p=>p.x>11.6,{x:-2.9,z:-50.4,look:0,does:'bench',deaf:true,seen:p=>p.z<-40,near:'voss3'}]},
  {who:'tanaka',x:1.9,z:-29.2,look:-.1,does:'unit',deaf:true,seen:calm,later:{when:p=>p.z<-30,x:-1.2,z:-50.5,look:-.5,does:'unit',deaf:true,seen:p=>p.z<-40,sight:'tanaka4'}}],
 chats:[{lines:['okoro3','ishii4'],when:p=>p.x>12.4&&p.z>-25,tone:900,hushed:true},{lines:['tanaka1','voss1','tanaka2'],when:p=>p.z<-48.6&&p.z>-62,tone:2600}],
 refuges:[[3.4,-24.8],[-10.8,-21.6],[-4.6,-24.8],[9.6,-24.6],[-6.8,-51.6],[1.4,-51.6],[11.2,-49],[3.2,-49.2]]}})
 const reset=l.reset;l.reset=function(){reset.call(l);doorsReset(l);brace.reset()}
 return l
}
const doorsReset=l=>{for(const d of l.doors)d.reset();l.changed()}
// ---------------------------------------------------------------- 5: the gene lab
export function buildGenes(n,f,helpers){
 // Out of the hall by the left, through the cold store, right, through the records, and up
 const ice=[.62,.84,1],A={z0:0,z1:-46,w:36,h:9.4,tubes:[-9,9],tone:[.9,.98,1],k:.62},B={x:-11.25,z0:-46.4,z1:-60,w:12.5,h:4.8,tubes:[-3,3],tone:ice,k:.44},C={x:4.2,z0:-47,z1:-62,w:17.6,h:4.8,tubes:[-6.4,-2,2.4,6.8],tone:[.70,.84,1],k:.22,fill:.04},D={x:9,z0:-62.4,z1:-74,w:6,h:4.4,tubes:[0],tone:[1,.86,.66],k:.7,climb:[1,4]}
 const s=plot(f,[A,B,C,D],{lights:[[0,8,-10,0xdff4ff,44,34],[0,7,-24,0x9fe4ff,46,34],[0,8,-38,0xdff4ff,44,34],[-11.2,3.8,-53,0x9fd8ff,30,20],[3,3.8,-54.5,0xa8c8ff,28,20]],fog:0x222b30,density:.011,
 extra:`{float r=length(p.xz-vec2(0.,-12.6));e+=accent*.55*(max(0.,dot(n.xz,normalize(vec2(0.,-12.6)-p.xz+1e-3)))+.25)/(1.+.10*r*r)*(.85+.15*sin(p.y*3.-clock*2.4));}`});s.sign=helpers.sign
 const {k,root}=s,{block,lamp,wall,cover,shade,screen,sticker,grille}=k
 cell(s,{...A,ground:VINYL,paint:{floor:0x98a5a6}});cell(s,{...B,quilt:true,lamp:0xbfe4ff,paint:{wall:0xa4b2ba,floor:0x8b979c},gaps:{1:[[-55,3.2,3.1]]}});cell(s,{...C,ground:VINYL,lamp:0xa8c4e6,paint:{wall:0x7d8990,floor:0x59646b},gaps:{[-1]:[[-55,3.2,3.1]]}});cell(s,{...D,lamp:0xffdca8});s.films=[]
 const put=s.things.put
 block(0,4.7,.1,36.4,9.4,.3,0xb9c0c0,{seam:true});wall(-18,18,0,9,0,.4);block(0,1.6,-.1,3.2,3.2,.1,0x6c777d,{coat:STEEL});lamp(0,3.3,-.16,3.2,.06,.03);sticker('stripes',0,.6,-.16,2.8,.4,Math.PI)
 // Galleries down both sides and a bridge across the middle
 for(const e of [-1,1]){
 block(e*15.6,4.3,-23,4.8,.36,46,0x8b969c,{coat:STEEL});wall(e*13.2,e*18,4.1,4.5,-46,0);block(e*13.24,4.3,-23,.1,.42,46,steel);lamp(e*13.17,4.2,-23,.02,.05,46);block(e*13.3,5.5,-23,.06,.06,46,0xc3cacd,{coat:STEEL});for(let i=0;i<16;i++)block(e*13.3,4.98,-1.5-i*2.9,.05,1,.05,steel)
 const r=new T.Mesh(new T.PlaneGeometry(46,.86),new T.MeshBasicMaterial({color:0x9fd4e0,transparent:true,opacity:.14,side:T.DoubleSide,depthWrite:false}));r.position.set(e*13.3,4.95,-23);r.rotation.y=Math.PI/2;root.add(r)
 for(let i=0;i<5;i++){const z=-5-i*9;block(e*13.4,2.05,z,.5,4.1,.5,0xb9c0c0,{coat:STEEL});wall(e*13.4-.25,e*13.4+.25,0,4.1,z-.25,z+.25);lamp(e*13.13,2.2,z,.012,3,.06);block(e*17.2,5.5,z-4.5,1,2,3,0x59646b,{coat:STEEL});screen(e*16.66,5.7,z-4.5,2.4,1.2,-e*Math.PI/2,i%2);lamp(e*15.6,4.08,z-4.5,.5,.03,6)}
 for(const z of [-9.5,-27.5,-36.5]){bench(k,e*15.6,z,1.1,4,-e*Math.PI/2)}
 // Glass rooms under the galleries
 for(const z of e>0?[-14.5]:[-14.5,-32]){s.glass.pane(e*15.7,1.7,z,4.4,3.2,false);block(e*15.7,3.4,z,4.5,.1,.12,steel)}
 }
 block(0,4.3,-23,26.4,.36,3,0x8b969c,{coat:STEEL});wall(-13.2,13.2,4.1,4.5,-24.5,-21.5);for(const f_ of [-1,1]){block(0,5.5,-23+f_*1.45,26.4,.06,.06,0xc3cacd,{coat:STEEL});lamp(0,4.2,-23+f_*1.52,26,.05,.02);for(let i=0;i<10;i++)block(-12+i*2.65,4.98,-23+f_*1.45,.05,1,.05,steel)}s.sign(0,4.95,-21.42,7,.8,'遺伝子融合  GENE FUSION',0x8fe9ff)
 // Under the bridge the gene itself, his, turning in a column of light, and in front the machines that read it
 for(let i=0;i<4;i++){block(0,.3,-12.6,1.9,.6,4.6,0x59646b,{ry:i*Math.PI/4,coat:STEEL});lamp(0,.62,-12.6,1.7,.03,4.2,f.color,{ry:i*Math.PI/4})}wall(-2,2,0,1.1,-14.6,-10.6);wall(-2.3,2.3,0,1.1,-14,-11.2);shade(0,-12.6,5,5)
 const helix=new T.Group();helix.position.set(0,.7,-12.6);helix.scale.setScalar(1.5);root.add(helix);strand(helix,0,.2,0,f.color,k.updates);glow(root,0,3.4,-12.6,8,8,f.color).material.opacity=.3;s.sign(0,1.0,-10.2,2.8,.42,'SUBJECT K  //  61%',0xffc870)
 for(const [x,z,w,d] of [[-6.4,-6.5,3,1],[6.4,-6.5,3,1],[-8.6,-14,1,3.2],[8.6,-14,1,3.2],[-5,-20.2,3,1],[7.4,-20.4,3,1],[0,-27.6,3.6,1.1],[-8,-29.5,1.1,3],[8,-29.5,1.1,3],[-4.4,-34.6,3,1],[4.4,-34.6,3,1],[-9.6,-39,2.6,1],[9.6,-39,2.6,1]])bench(k,x,z,w,d,0)
 for(const a of [['lab_cabinet',17.5,-5.6,-Math.PI/2],['lab_cabinet',17.5,-6.4,-Math.PI/2],['lab_cabinet',17.5,-7.2,-Math.PI/2],['lab_cabinet',-17.5,-23.6,Math.PI/2],['lab_cabinet',-17.5,-24.4,Math.PI/2],['cardboard_box',-17.5,-24.4,Math.PI/2,0.78,0.7],['storage_rack',17.15,-42.9,-Math.PI/2],['cardboard_box',17.2,-43.65,Math.PI/2,0.05,0.95],['plastic_tote',17.2,-42.7,Math.PI/2,0.05,1],['cardboard_box',17.2,-42.15,Math.PI/2,0.64,0.9],['plastic_tote',17.2,-43.6,Math.PI/2,0.64,1],['plastic_tote',17.2,-42.9,Math.PI/2,1.22,1],['cardboard_box',17.2,-43.7,Math.PI/2,1.22,0.8],['cardboard_box',17.2,-42.35,Math.PI/2,1.77,0.85],['storage_rack',-17.15,-6.4,Math.PI/2],['cardboard_box',-17.2,-7.15,-Math.PI/2,0.05,0.95],['plastic_tote',-17.2,-6.2,-Math.PI/2,0.05,1],['cardboard_box',-17.2,-5.65,-Math.PI/2,0.64,0.9],['plastic_tote',-17.2,-7.1,-Math.PI/2,0.64,1],['plastic_tote',-17.2,-6.4,-Math.PI/2,1.22,1],['cardboard_box',-17.2,-7.2,-Math.PI/2,1.22,0.8],['cardboard_box',-17.2,-5.85,-Math.PI/2,1.77,0.85],['step_ladder',12.2,-57.6,-Math.PI/2],['storage_rack',12.35,-60.4,-Math.PI/2],['cardboard_box',12.4,-61.15,Math.PI/2,0.05,0.95],['plastic_tote',12.4,-60.2,Math.PI/2,0.05,1],['cardboard_box',12.4,-59.65,Math.PI/2,0.64,0.9],['plastic_tote',12.4,-61.1,Math.PI/2,0.64,1],['plastic_tote',12.4,-60.4,Math.PI/2,1.22,1],['cardboard_box',12.4,-61.2,Math.PI/2,1.22,0.8],['cardboard_box',12.4,-59.85,Math.PI/2,1.77,0.85],['cardboard_box',-4.1,-61.7,0.06],['cardboard_box',-4.12,-61.72,0.2,0.51],['cardboard_box',-3.35,-61.75,-0.05],['plastic_tote',1,-47.35],['plastic_tote',1.02,-47.36,0.12,0.25],['gas_cylinder',-9.5,-59.4,0.4],['gas_cylinder',-9.1,-59.4,0.4],['wheelchair',-11.6,-7.6,0.8],['waste_bin',-8.2,-6],['waste_bin',8.2,-7.3],['waste_bin',9.2,-20.2],['fire_extinguisher',13.4,-22.65,0,1],['fire_extinguisher',-13.4,-22.65,0,1]])s.stock.put(...a)
 for(const [x,z] of [[-3.4,-40.6],[3.4,-40.6],[10.2,-22],[-10.2,-22]])crate(k,x,z,1.5,1.1,1.1,0x59646b)
 s.beacons.push([-6,3.6,-45.75,0,1.6],[6,3.6,-45.75,0,1.6],[-6,6.4,-.1,Math.PI,1.6],[6,6.4,-.1,Math.PI,1.6]);s.sign(0,7,-45.75,12,1.8,'遺伝子研究  GENE LAB',0x8fe9ff)
 // Two partitions: open on the right, then open on the left
 glazed(s,-18.7,-13.2,4.8);glazed(s,-31.9,-4.6,13.2)
 for(const [n_,x,z,ry,y] of [['microscope',-7.2,-6.4,Math.PI,1],['tubes',-5.6,-6.4,Math.PI,1],['centrifuge',6.4,-6.4,Math.PI,1],['tubes',7.4,-6.3,0,1],['tubes',-5.6,-20.1,0,1],['microscope',8.2,-20.3,0,1],['centrifuge',.8,-27.5,0,1],['microscope',-1,-27.5,.3,1],['tubes',4.8,-34.5,0,1],['microscope',-3.6,-34.5,Math.PI,1],['stool',-6.2,-7.6,0],['stool',5.4,-7.7,0],['stool',-4.2,-21.3,0],['stool',1,-29,0],['stool',5,-36,0],['stool',-9.4,-40.2,0],['dewar',12.2,-4,0],['dewar',12.4,-4.9,1],['dewar',-12.2,-17.6,0],['dewar',11.8,-30.7,0],['bottles',-12.4,-33.6,Math.PI/2],['trolley',2.6,-6,.4],['trolley',10.6,-26.6,1.2],['trolley',-10.2,-30,1.8],['monitor',-3.2,-12.6,-1.2],['monitor',3.2,-13.4,1.4],['trolley',6.2,-41.6,.2]])put(n_,x,z,ry,y)
 for(let i=0;i<4;i++)cupboard(k,5+i*2.6,-45.45,2.4,0,[0x1f3f47,0x264539,0x33494e,0x362a55][i]);s.films.push(['gene',-4.6,2.6,-45.72,2.2,2.2],['cells',-2.1,2.6,-45.72,2.2,2.2],['gel',.4,2.6,-45.72,2.2,2.2],['gene',-3,3,-.1,2.4,2.4,Math.PI],['cells',3,3,-.1,2.4,2.4,Math.PI])
 for(const [x,z,a] of [[6.6,-17.2,0],[-3,-25.8,Math.PI/2],[-8.4,-30.8,0],[-12,-38.6,0],[-12,-43,0]])sticker('arrow',x,.014,z,1.1,1.1,a,true,0xc79a30)
 across(s,-46.2,-18.2,18.2,9.4,[{x:-12,label:'極低温庫  COLD STORE',back:'遺伝子研究  GENE LAB'}]);const cold=door(s,-12,-46.2,3.2,3.1)
 // ---- the cold store: everyone they grew from him, kept
 tanks(s,[[-16,-49.5,Math.PI/2],[-16,-53,Math.PI/2],[-16,-56.5,Math.PI/2],[-7.4,-49.2,-Math.PI/2],[-7.6,-59,-Math.PI/2+.4]],{r:.72,h:2.5,color:0x7fcfff,deep:.46})
 for(const [x,z,i] of [[-13.6,-58.9,0],[-12.6,-59.2,1],[-11.6,-58.9,0],[-9,-47.4,1],[-14.4,-47.6,0]])put('dewar',x,z,i);put('gas',-10.4,-58.6,.3);for(const [x,z] of [[-12,-50.6],[-11.2,-53.4],[-8.4,-55]])grille('grate',x,.012,z,1.6,1,0,1)
 across(s,-60.2,-17.8,-4.8,4.8,[],{coat:QUILT,color:0xa4b2ba});for(const x of [-16.4,-14,-9])sticker('frost',x,1.3,-59.98,1.9,2,0);s.sign(-11.2,3.7,-59.95,4.6,.7,'複製体 1 – 214  //  COPIES',0x9fd8ff);s.films.push(['chest',-15.6,2.6,-59.96,1.4,1.4],['spine',-6.6,2.6,-59.96,1.4,1.4])
 for(let i=0;i<2;i++)sticker('arrow',-9.6+i*2.4,.014,-55,1,1,-Math.PI/2,true,0xc79a30)
 portal(s,{x:-4.8,z:-55,side:true,from:-1,H:4.8,label:'記録室  RECORDS ▶',back:'極低温庫  COLD STORE'});const files=door(s,-4.8,-55,3.2,3.1,{side:true})
 // ---- the records: fifty years of him, in rows
 across(s,-46.8,-4.8,13.2,4.8,[]);racks(s,-.6,-47.2,-52.6);racks(s,-.6,-57.6,-61.8);racks(s,3.4,-50.2,-58.6);racks(s,7.2,-47.2,-51.6);racks(s,7.2,-54.8,-61.8)
 bench(k,11.9,-51.6,1.1,4,-Math.PI/2);put('chair',10.4,-50.4,1.4);s.films.push(['gene',12.92,2.7,-48.6,1.9,1.9,-Math.PI/2],['skull',12.92,2.7,-50.7,1.9,1.9,-Math.PI/2],['arm',12.92,2.7,-53.3,1.9,1.9,-Math.PI/2],['cells',12.92,2.7,-55.5,1.9,1.9,-Math.PI/2])
 for(let i=0;i<4;i++){block(4.2,4.35,-49-i*3.6,17.2,.12,.5,0x3b454c,{coat:STEEL});block(4.2,4.45,-49-i*3.6,17.2,.06,.3,[0x9a3324,0x15181b,0xc8a03a,0x15181b][i],{coat:RAW})}
 across(s,-62.2,-4.8,13.2,4.8,[{x:9.4,w:3,label:'階段  STAIRS ▲',back:'記録室  RECORDS'}]);const out=door(s,9.4,-62.2,3,3.1)
 steps(k,-62.4,-74,6,4,18,9);block(9,6.2,-74.6,6.4,5,.3,0xb9c0c0,{seam:true});s.sign(9,7.2,-74.4,3.2,.7,'保管庫  EVIDENCE',0xffc870);s.beacons.push([4,3.9,-61.95,0,1],[-13.8,3.9,-59.9,0,1])
 const cabinets=f.vaults.map(([x,z])=>floorVault(k,x,z))
 const l=finish(s,f,n,{ceiling:9.4,hall:13,climb:[-62.4,-74,4],start:{'':[0,-2,0]},leave:-73.4,to:10,shine:[36,46,.6,0,-23],rainTime:helpers.rainTime,extra:{gates:{cold,files,out},cabinets,
 crew:[{who:'ishii',x:-7,z:-5.3,look:Math.PI-.4,does:'unit',sight:'ishii8',later:{when:p=>p.z<-46.4,x:10.6,z:-52.2,look:Math.PI/2+.5,does:'unit',near:'ishii7'}},
  {who:'mori',x:-5.4,z:-5.2,look:Math.PI+.5,does:'stand',near:'mori7',later:{when:p=>p.z<-46.4,x:10.7,z:-53.6,look:Math.PI/2-.7,does:'stand',near:'mori7'}},
  {who:'voss',x:7.4,z:-14,look:Math.PI/2,does:'unit'},{who:'tanaka',x:-4.4,z:-33.4,look:Math.PI,does:'bench',near:'tanaka3'},{who:'okoro',x:-14.6,z:-52.6,look:-Math.PI/2,does:'unit',deaf:p=>p.z>-46,sight:'okoro6',near:'okoro5'}],
 chats:[{lines:['ishii5','mori5'],when:p=>p.z<-2.4},{lines:['ishii6','mori6'],when:p=>p.x>-4&&p.z<-47}],
 refuges:[[-16,-3],[16,-3],[-16.6,-20],[16.6,-20],[-16.6,-40],[16.6,-40],[-6.2,-47.6],[-16.6,-47.8],[12.4,-47.6],[5,-61.4]]}})
 const reset=l.reset;l.reset=function(){reset.call(l);doorsReset(l)}
 return l
}
// ---------------------------------------------------------------- 6 and 7: the evidence store and the hall of tanks
export function buildTanks(n,f,helpers){
 // The store, then the hall: in by the middle, left past the first bulkhead, right past the second, out by the right
 const O={z0:0,z1:-16,w:18,h:4.6,tubes:[-4.5,4.5],tone:[1,.86,.66],k:.6},H={z0:-16,z1:-52,w:30,h:7.6,tubes:[0],tone:[.42,1,.74],k:.20,fill:.03},M={x:22.7,z0:-36,z1:-54,w:14.6,h:4.6,tubes:[-4.6,0,4.6],tone:[.88,.97,1],k:.42},P={x:24,z0:-54,z1:-60,w:5,h:4,tubes:[0],tone:[.70,.46,1],k:.5}
 const s=plot(f,[O,H,M,P],{dim:.44,lights:[[0,4,-8,0xffdca8,26,18],[-8,3,-24,0x4dffa8,34,26],[8,3,-36,0x4dffa8,34,26],[0,3,-47,0x4dffa8,30,24],[22.7,3.7,-44,0xf0f8ff,34,22]],fog:0x0b1814,density:.022,sky:0xa8d8c8,ground:0x24332e,
 more:'float wetAt(vec3 p){return step(p.z,-16.)*step(p.x,15.)*(.35+.55*smoothstep(.42,.62,texture2D(cloud,p.xz*.045).r));}',
 extra:`if(p.x<15.&&p.z<-16.){float w_=(1.-smoothstep(1.,4.2,abs(abs(p.x)-10.)))*smoothstep(5.,1.,p.y)+.10;vec2 q=p.xz*.20+p.y*vec2(.12,.16);float a_=texture2D(cloud,q+clock*vec2(.013,.009)).r,b_=texture2D(cloud,q*1.13+.4-clock*vec2(.011,-.012)).r;e+=vec3(.16,1.,.58)*w_*(.10+1.2*pow(1.-smoothstep(0.,.11,abs(a_-b_)),2.))*.8;}
 if(p.x>15.4&&p.z>-54.)for(int i=0;i<2;i++){vec3 d=vec3(i==0?20.4:25.4,3.3,-44.4)-p;float r=length(d);d/=r;e+=vec3(1.,.98,.92)*(max(0.,dot(n,d))+.05)*smoothstep(.60,.93,d.y)*13./(r*r+3.);}`});s.sign=helpers.sign
 const {k,root}=s,{block,lamp,wall,cover,shade,screen,sticker,grille}=k
 cell(s,{...O,lamp:0xffdca8,rough:true,paint:{wall:0x9a9a92,floor:0x7d7f7a}});s.films=[];const put=s.things.put;cell(s,{...M,clinic:true,ground:HEX,paint:{wall:0xc4cfce,floor:0x9fb0ad,tile:0xcfe0dc},gaps:{[-1]:[[-48.6,3.2,3.1]]}});cell(s,{...H,gaps:{1:[[-48.6,3.2,3.1]]},lamp:0x4a8f74,paint:{wall:0x5d6b68,floor:0x5a6664,roof:0x232b2a,dado:0x2b3338,rib:0x3b454c}})
 block(0,2.3,.1,18.4,4.6,.3,0x9a9a92,{seam:true,coat:RAW});wall(-9,9,0,5,0,.4);block(0,1.6,-.1,3.2,3.2,.1,0x6c777d,{coat:STEEL});lamp(0,3.3,-.16,3.2,.06,.03,GREEN)
 // Racks of boxes, a cage, and his own things on the table in the middle
 for(const e of [-1,1])for(const z of [-3.6,-8,-12.4]){const x=e*7.4;for(const y of [.1,1.1,2.1,3.1])block(x,y,z,1.5,.06,3.4,0x59646b,{coat:STEEL});for(const a of [-1,1])for(const b of [-1,1])block(x+a*.72,1.7,z+b*1.66,.07,3.4,.07,0xc9a227,{coat:PAINT});for(let i=0;i<9;i++){const q=(i*5+Math.round(-z*3)+(e>0?1:0))%7,y=.13+Math.floor(i/3),at=z-1.1+(i%3)*1.1;if(q===5)continue;s.stock.put(q===2||q===6?'plastic_tote':q===4?'wooden_crate':'cardboard_box',x-e*.1,at,-e*Math.PI/2+.09*Math.sin(i*7+z),y,q===4?.8:q===2||q===6?1.25:1.18);if(q===2)s.stock.put('plastic_tote',x-e*.1,at,e*Math.PI/2,y+.31,1.25)}wall(x-.75,x+.75,0,3.4,z-1.7,z+1.7);shade(x,z,1.6,3.5)}
 for(const e of [-1,1])for(let i=0;i<9;i++)block(e*2.6,1.4,-6.2-i*.55,.03,2.8,.03,0x8b969c,{coat:STEEL});for(const e of [-1,1]){wall(e*2.56,e*2.64,0,2.8,-10.7,-6.1);block(e*2.6,2.82,-8.4,.08,.08,4.6,0xc9a227)}
 cover(0,-8.4,2.4,1.1,.92,0x59646b,{coat:STEEL});block(0,.94,-8.4,2.5,.05,1.2,0x2b3338,{coat:STEEL});lamp(0,2.86,-8.4,2.2,.04,.5,0xfff0d8);for(const e of [-1,1])block(e*1,3.7,-8.4,.03,1.7,.03,ink)
 s.sign(0,.5,-7.82,2.3,.62,'K  /  SEALED 14.11.2099',0xffc870);s.sign(0,3.9,-15.78,5,.7,'2149.11.14  //  保管 50年',0xffc870)
 front(s,-16,15.2,7.6,{color:0x8b9593,label:null,back:'保管庫  EVIDENCE'});const store=door(s,0,-16,3.2,3.1,{locked:true})
 // ---- the hall: four rows of tanks either side of a raised causeway of light
 const list=[];for(let i=0;i<5;i++)for(const x of [-12.4,-7.6,7.6,12.4])list.push([x,-21-i*6.2+(Math.abs(x)>10?1.6:0),x<0?Math.PI/2:-Math.PI/2,(i*4+Math.round(x))%7===0]);tanks(s,list,{r:.95,h:3.4,color:0x3dffa0,deep:.36})
 lamp(-2.4,.006,-34,.05,.012,34);lamp(2.4,.006,-34,.05,.012,34);for(let i=0;i<6;i++){grille('grate',0,.012,-20-i*5.6,3.4,1,0,1);for(const e of [-1,1])block(e*10,6.9,-20-i*5.6,8,.5,.3,0x3b454c,{coat:STEEL})}
 for(const e of [-1,1])for(let j=0;j<3;j++)block(e*(9.4+j*.4),6.3-j*.2,-34,.22-.04*j,.22-.04*j,35,[0x4a555b,0x15181b,0x6a2a20][j],{coat:STEEL})
 for(const [x,z,w,d] of [[-3.4,-22.6,1.1,2.4],[3.6,-25.4,1.1,2.4],[-3.8,-35,1.1,2.4],[3.4,-37.4,1.1,2.4],[-3.2,-47.6,1.1,2.4]])bench(k,x,z,w,d,x>0?-Math.PI/2:Math.PI/2)
 // Bulkheads across it, each with one way through
 for(const [z,x,t] of [[-29.6,-10,'検体 101 – 160'],[-42.0,10,'検体 161 – 214']]){across(s,z,-15.2,15.2,7.6,[{x,w:2.6,h:3.1,label:t,back:t,tone:0x3dffa0}],{color:0x5d6b68});for(const e of [-1,1])for(const f_ of [-1,1]){const q=e*5.2-Math.sign(x)*2;grille('fan',q,4.9,z+f_*.212,2.4,1.1,f_>0?0:Math.PI);sticker('drip',q,3.2,z+f_*.21,1.6,1.8,f_>0?0:Math.PI);block(q,1.1,z+f_*.3,2.6,2.2,.24,0x2b3338,{coat:STEEL});for(let j=0;j<5;j++)lamp(q-1+j*.5,1.7,z+f_*.43,.3,.05,.01,[0x3dffa0,0x7fefff,0xffb85a][(j+(e>0))%3])}}
 for(const a of [['pallet',4.7,-1.3,0.05],['wooden_crate',4.7,-1.3,0.1,0.21,0.8],['pallet',-4.7,-1.3,-0.06],['cardboard_box',-4.95,-1.3,1.5,0.21],['cardboard_box',-4.35,-1.32,1.6,0.21],['cardboard_box',-4.65,-1.3,0.1,0.72],['hand_truck',-3.4,-0.6,Math.PI],['step_ladder',5.3,-10.4,Math.PI/2],['cardboard_box',-5,-15.3,0.05],['cardboard_box',-5.02,-15.32,0.15,0.51],['cardboard_box',-4.2,-15.35,-0.04],['plastic_tote',4.4,-15.4],['plastic_tote',4.42,-15.4,0.1,0.25],['waste_bin',1.6,-7.4],['tool_chest',-13.6,-28.95],['cable_reel',5.7,-28.9,0.4],['step_ladder',13.9,-28.7],['gas_cylinder',-6.2,-50.6,1],['gas_cylinder',-6.0,-51.2,1.2],['oil_drum',13.9,-17.2],['oil_drum',13.2,-17,0.7],['oil_drum',13.7,-17.9,1.6],['lab_cabinet',18.3,-53.42],['lab_cabinet',19.1,-53.42],['plastic_tote',18.7,-53.45,0.1,0.78],['waste_bin',22.2,-42.9],['waste_bin',27.6,-46.4],['fire_extinguisher',15.62,-51,Math.PI/2,1]])s.stock.put(...a)
 for(const [x,z,a] of [[-2,-26.6,Math.PI/2],[-6.4,-27.9,Math.PI/2],[-1,-31.6,-Math.PI/2],[5,-40.4,-Math.PI/2],[10,-45.6,0],[12.6,-48.6,-Math.PI/2]])sticker('arrow',x,.014,z,1.1,1.1,a,true,0xc79a30)
 for(const [n_,x,z,ry,y] of [['dewar',-1.6,-18,0],['dewar',2.4,-18.2,1],['monitor',-5.9,-23.4,1.2],['monitor',5.8,-36.4,-1.2],['trolley',-1.8,-33.4,.3],['trolley',1,-44.6,1.3],['microscope',-3.7,-35.4,1.5,1],['tubes',3.4,-37,1.5,1],['tubes',-3.4,-22.2,1.5,1],['bottles',-14.5,-50.6,Math.PI/2],['bottles',-14.5,-18,Math.PI/2],['gas',-7,-49.6,1]])put(n_,x,z,ry,y)
 s.beacons.push([-6,4.6,-51.75,0,1.4],[6,4.6,-29.35,0,1.2],[-6,4.6,-16.25,Math.PI,1.5],[18.6,3.9,-53.75,0,1]);across(s,-52.2,-15.2,15.2,7.6,[],{color:0x5d6b68});s.sign(-4,5.2,-51.95,9,1.4,'失敗作  //  214 FAILURES',0x3dffa0)
 portal(s,{x:15.2,z:-48.6,side:true,from:-1,H:4.6,label:'解剖室  DISSECTION ▶',back:'水槽室  TANKS'});const cut=door(s,15.2,-48.6,3.2,3.1,{side:true})
 // ---- the dissection room: the drawers, two tables, one of them in use
 across(s,-36,15.2,30.2,4.6,[],{clinic:true});for(let i=0;i<7;i++)for(let j=0;j<3;j++){const x=17+i*1.5,y=.46+j*.86;block(x,y,-36.42,1.42,.8,.5,0x9aa5a9,{coat:STEEL});block(x,y+.1,-36.69,.5,.05,.05,ink);lamp(x+.56,y+.26,-36.68,.08,.05,.01,(i*3+j)%5?0x59ffb0:0xff5a3a);sticker('code',x-.42,y+.2,-36.675,.36,.24,Math.PI)}wall(16.2,26.8,0,2.7,-36.7,-36.1);block(21.5,2.72,-36.42,10.6,.1,.54,0x59646b,{coat:STEEL})
 for(const x of [20.4,25.4]){put('table',x,-44.4);put('lamp',x,-44,.3,4.6);wall(x-.6,x+.6,0,1.15,-45.6,-43.2);shade(x,-44.4,1.2,2.6)}put('covered',20.4,-44.4);for(let i=0;i<3;i++)cover(25.1+.3*(i%2),-43.8-i*.5,.16,.12,.02,0x9a3324,{coat:RAW})
 put('trolley',18.8,-43.6,1.5);put('trolley',27,-44.8,1.7);put('monitor',22.6,-45.8,.4);put('drip',21.5,-43,0);put('stool',23.6,-46);for(const z of [-38.6,-40.5])put('sink',29.7,z,-Math.PI/2);wall(29.3,30,0,1.4,-41.4,-37.8);for(const z of [-44,-46.8])cupboard(k,29.6,z,2.5,-Math.PI/2,0x264539);bench(k,16.2,-42.2,1.1,4,Math.PI/2);put('microscope',16.2,-41.2,1.5,1);put('tubes',16.2,-43.2,1.5,1);put('centrifuge',16.2,-42.2,1.5,1);put('dewar',29,-52.4);put('dewar',28.1,-52.9,1)
 s.films.push(['spine',29.92,3.3,-43.2,1.3,1.3,-Math.PI/2],['chest',29.92,3.3,-46.6,1.3,1.3,-Math.PI/2],['arm',29.92,2.6,-50.6,1.7,1.7,-Math.PI/2],['gene',28.4,3.2,-36.24,1.5,1.5,Math.PI])
 for(let i=0;i<2;i++)sticker('arrow',18.6+i*2.4,.014,-49.6,1,1,-Math.PI/2,true,0xc79a30);sticker('arrow',24,.014,-51.8,1,1.2,0,true,0xc79a30)
 across(s,-54,15.2,30.2,4.6,[{x:24,label:'源  THE SOURCE',back:'解剖室',tone:0xc27aff}],{clinic:true});const out=door(s,24,-54,3.2,3.1);cell(s,{...P,lamp:0xb48aff,bare:[-1,1],paint:{wall:0x5d6b68}});block(24,2,-60.2,5.4,4,.3,0x3b454c,{seam:true});lamp(24,1.6,-60.02,2.6,.05,.02,0xc27aff)
 const outside=p=>p.x<15.6,l=finish(s,f,n,{ceiling:7.6,hall:12,start:{'':[0,-2,0]},leave:-58.4,to:11,shine:[45,44,.75,7.5,-34],rainTime:helpers.rainTime,extra:{gates:{store,cut,out},crew:[{who:'okoro',x:18.9,z:-45.2,look:Math.PI/2+.3,does:'unit',deaf:outside,sight:'okoro6',near:'okoro5'},{who:'voss',x:21.9,z:-44.9,look:-Math.PI/2-.2,does:'stand',deaf:outside,near:'voss3'},{who:'tanaka',x:27.6,z:-39.8,look:Math.PI/2,does:'unit',deaf:outside,near:'tanaka3'}],
 chats:[{lines:['okoro4','voss2'],when:p=>p.x>11.4&&p.z<-44,tone:3000}],refuges:[[17,-38],[28.8,-49],[16.4,-52.8],[28.6,-38]],gear:[0,.98,-8.4]}})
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
 cell(s,{z0:0,z1:-44,w:42,h:13,tubes:[-13,13],lamp:0xdcd8ff,ground:HEX,paint:{wall:0x8a8f9a,floor:0x5f6370,roof:0x24242c}});cell(s,{z0:-44,z1:-86,w:14,h:6.4,tubes:[-4,4],climb:[1,15],lamp:0xffd9a0,rough:true,paint:{wall:0x8d8f8a,floor:0x7a7c78}})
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
 {const put=s.things.put;for(const e of [-1,1]){put('monitor',e*6.6,-16.6,-e*2.4);put('monitor',e*7,-27.4,-e*.8);put('tubes',e*5.6,-6.9,0,1);put('microscope',e*4.4,-6.9,Math.PI,1);put('centrifuge',e*15.5,-13.2,e*1.5,1);put('stool',e*14.2,-14.6,0);put('stool',e*14.2,-28.6,0);put('dewar',e*11.6,-4.6,0);put('dewar',e*12.4,-5,1);put('trolley',e*8.4,-38.6,.4);put('bottles',e*20.4,-26,-e*Math.PI/2);racks(s,e*19.6,-15.4,-20.2,2.9)}
 s.films=[['gene',-8.4,3.2,-.1,2.6,2.6,Math.PI],['cells',-5.4,3.2,-.1,2.6,2.6,Math.PI],['spine',5.4,3.2,-.1,2.6,2.6,Math.PI],['chest',8.4,3.2,-.1,2.6,2.6,Math.PI]]}
 s.beacons.push([-7,4.4,-43.75,0,1.7],[7,4.4,-43.75,0,1.7],[-10,6,-.1,Math.PI,1.7],[10,6,-.1,Math.PI,1.7])
 for(const a of [['tool_chest',-20.2,-3.2,Math.PI/2],['storage_rack',-20.15,-40.4,Math.PI/2],['cardboard_box',-20.2,-41.15,Math.PI/2,0.05,0.95],['plastic_tote',-20.2,-40.2,Math.PI/2,0.05,1],['cardboard_box',-20.2,-39.65,Math.PI/2,0.64,0.9],['plastic_tote',-20.2,-41.1,Math.PI/2,0.64,1],['plastic_tote',-20.2,-40.4,Math.PI/2,1.22,1],['cardboard_box',-20.2,-41.2,Math.PI/2,1.22,0.8],['cardboard_box',-20.2,-39.85,Math.PI/2,1.77,0.85],['oil_drum',-20.2,-29.4],['oil_drum',-19.5,-29.7,0.8],['cable_reel',-7.2,-30.4,-0.6],['traffic_cone',-7.4,-19.6],['traffic_cone',-7.4,-24.4],['traffic_cone',-4.2,-15.6],['traffic_cone',-4.2,-28.4],['fire_extinguisher',-9,-10.12,0,1.9],['tool_chest',20.2,-3.2,-Math.PI/2],['storage_rack',20.15,-40.4,-Math.PI/2],['cardboard_box',20.2,-41.15,-Math.PI/2,0.05,0.95],['plastic_tote',20.2,-40.2,-Math.PI/2,0.05,1],['cardboard_box',20.2,-39.65,-Math.PI/2,0.64,0.9],['plastic_tote',20.2,-41.1,-Math.PI/2,0.64,1],['plastic_tote',20.2,-40.4,-Math.PI/2,1.22,1],['cardboard_box',20.2,-41.2,-Math.PI/2,1.22,0.8],['cardboard_box',20.2,-39.85,-Math.PI/2,1.77,0.85],['oil_drum',20.2,-29.4],['oil_drum',19.5,-29.7,0.8],['cable_reel',7.2,-30.4,0.6],['traffic_cone',7.4,-19.6],['traffic_cone',7.4,-24.4],['traffic_cone',4.2,-15.6],['traffic_cone',4.2,-28.4],['fire_extinguisher',9,-10.12,0,1.9],['step_ladder',-17.4,-42.4],['wooden_crate',17.4,-43,0.05],['wooden_crate',16.3,-43.05,-0.04],['wooden_crate',17,-43,0.12,1.01,0.8],['hand_truck',15.3,-43.2],['jerry_can',-16.6,-43.2,0.4],['jerry_can',-16.4,-43.3,0.7]])s.stock.put(...a)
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
 for(const z of [-52.6,-63.6,-74.6])for(const e of [-1,1])s.stock.put('traffic_cone',e*5.9,z,e,H(z)-.06)
 for(let i=0;i<9;i++){const z=-47-i*4.4;sticker('stripes',0,H(z)+.02,z,0,0,0,true)}for(const [x,z] of [[-4.4,-51],[4.6,-59],[-4.6,-70],[4.4,-73]]){const y=H(z);block(x,y+.55,z,1.7,1.5,1.5,0x4f6656,{coat:RAW});wall(x-.85,x+.85,y-.6,y+1.3,z-.75,z+.75)}
 block(0,17.6,-86.2,14.4,6,.3,0x8d8f8a,{seam:true,coat:RAW});s.sign(0,19.4,-86,6,1,'格納庫  HANGAR',0xffc870)
 const cabinets=f.vaults.map(([x,z])=>floorVault(k,x,z))
 const l=finish(s,f,n,{ceiling:0,hall:9.6,climb:[-44,-86,15],start:{'':[0,-2.2,0],ramp:[0,-41,0]},leave:-84.8,to:12,shine:[42,44,.7,0,-22],rainTime:helpers.rainTime,extra:{gates:{out},cabinets,grid,source,drop,alcoves,core:[0,4.6,CORE]}})
 const reset=l.reset;l.reset=function(){reset.call(l);doorsReset(l);source.reset();drop.reset()}
 return l
}
// ---------------------------------------------------------------- 10: the hangar, and the city he left
export const NAME='MIKAGE',KANJI='御影'
// The hatch in the apron, and the shaft under it that goes down to the old city
export const HATCH=[5.4,-44.6]
export function buildHangar(n,f,helpers){
 const s=plot(f,[{z0:0,z1:-36,w:42,h:13.6,tubes:[-13,0,13],tone:[1,.92,.8],k:.46}],{dim:.46,more:`float wetAt(vec3 p){float w_=smoothstep(.50,.66,texture2D(cloud,p.xz*.031+.3).r);return w_*.7+smoothstep(-26.,-37.,p.z)*.7;}`,lights:[[-10,11,-10,0xffe2b8,60,38],[10,11,-26,0xffe2b8,60,38],[0,8,-44,0x7fb8ff,70,40]],fog:0x1d2126,density:.009,sky:0xffeedd,ground:0x4b4a48,skins:true});s.sign=helpers.sign
 const {k,root}=s,{block,lamp,wall,cover,shade,screen,sticker,grille}=k
 // Walls, floor, roof, containers, crates and door wear the pictures of tools/make_hangar.py
 const WALL=0xaeb9bd
 cell(s,{z0:0,z1:-36,w:42,h:13.6,tubes:[-13,0,13],lamp:0xffeccc,rough:true,ground:SLAB,sides:PANELS,roof:DECK,trim:PLATE,paint:{wall:WALL,floor:0xc4c4c2,roof:0xc8c8c8,dado:0x9aa0a4,rib:0xa8aeb2}})
 block(0,6.8,.1,42.4,13.6,.3,WALL,{coat:PANELS});wall(-21,21,0,14,0,.4);block(0,2,-.1,6,4,.1,0xa8aeb2,{coat:PLATE});for(let i=0;i<14;i++)block(0,.2+i*.28,-.16,5.9,.06,.04,0x4c5253,{coat:STEEL});sticker('stripes',0,.6,-.19,5.4,.5,Math.PI)
 // Cover: containers, crates, trucks, loading frames
 for(const [x,z,w,d,h,c] of [[-13.5,-9,6,2.5,2.6,0xc06048],[13.5,-12,2.5,6,2.6,0x5c93a6],[-14,-25,2.5,6,2.6,0x7f9f82],[13,-27.5,6,2.5,2.6,0xe0b04a]]){
 cover(x,z,w,d,h,c,{coat:CORRUGATED});const edge={coat:PLATE}
 for(const a of [-1,1])for(const b of [-1,1])block(x+a*(w/2-.05),h/2,z+b*(d/2-.05),.17,h+.04,.17,c,edge)
 for(const y of [.08,h-.06])for(const e of [-1,1]){block(x,y,z+e*(d/2),w,.16,.07,c,edge);block(x+e*(w/2),y,z,.07,.16,d,c,edge)}
 for(const e of [-1,1])w>d?sticker('code',x+1.6,h*.6,z+e*(d/2+.02),1,.7,e>0?0:Math.PI):sticker('code',x+e*(w/2+.02),h*.6,z+1.6,1,.7,e*Math.PI/2)}
 for(const [x,z] of [[-6,-7],[6,-7],[-5.4,-15],[5.6,-19.5],[-6.4,-28],[5,-30]])cover(x,z,2,1.2,1.12,[0x8fa58c,0xb9b09a,0xa9b4bb][Math.abs(x*2|0)%3],{coat:CRATE})
 for(const a of [['oil_drum',20.3,-1],['oil_drum',19.6,-1.05,0.5],['oil_drum',20.2,-1.75,1.2],['oil_drum',18.9,-0.95,2],['oil_drum',19.95,-1.35,0.9,0.87],['pallet',16.8,-1.2,0.04],['wooden_crate',16.8,-1.2,0.08,0.21],['wooden_crate',15.5,-1.1,-0.05],['storage_rack',-17.4,-0.95,Math.PI],['cardboard_box',-18.15,-0.95,Math.PI,0.05,1],['jerry_can',-17.3,-0.95,Math.PI,0.05,1.2],['jerry_can',-17.05,-0.95,Math.PI,0.05,1.2],['plastic_tote',-16.6,-0.95,Math.PI,0.05,1.1],['plastic_tote',-18.2,-0.95,Math.PI,0.64,1.1],['cable_reel',-17.4,-0.95,Math.PI,0.64,1],['cardboard_box',-16.6,-0.95,Math.PI,0.64,0.95],['cardboard_box',-17.8,-0.95,Math.PI,1.22,0.9],['gas_cylinder',-16.9,-0.95,Math.PI,1.22,1.1],['gas_cylinder',-16.55,-0.95,Math.PI,1.22,1.1],['plastic_tote',-16.8,-0.95,Math.PI,1.77,1.1],['storage_rack',-14.7,-0.95,Math.PI],['cardboard_box',-15.45,-0.95,Math.PI,0.05,0.95],['plastic_tote',-14.5,-0.95,Math.PI,0.05,1],['cardboard_box',-13.95,-0.95,Math.PI,0.64,0.9],['plastic_tote',-15.4,-0.95,Math.PI,0.64,1],['plastic_tote',-14.7,-0.95,Math.PI,1.22,1],['cardboard_box',-15.5,-0.95,Math.PI,1.22,0.8],['cardboard_box',-14.15,-0.95,Math.PI,1.77,0.85],['hand_truck',-12.9,-0.7,Math.PI],['tool_chest',-20.3,-3,Math.PI/2],['fire_extinguisher',-19.6,-5.42,0,1.1],['fire_extinguisher',19.6,-5.42,0,1.1],['tool_chest',-20.3,-11.4,Math.PI/2],['tool_chest',-20.3,-12.5,Math.PI/2],['step_ladder',-19.9,-14.4,Math.PI/2],['cable_reel',-19.8,-9.9,0.7],['jerry_can',-20.4,-15.7,0.2],['jerry_can',-20.4,-16,-0.1],['jerry_can',-20.1,-15.85,0.5],['pallet',-14.6,-11,0.03],['cardboard_box',-14.9,-11,1.52,0.21],['cardboard_box',-14.3,-11.02,1.6,0.21],['cardboard_box',-14.62,-11,0.06,0.72],['pallet',19.7,-21.6,Math.PI/2],['wooden_crate',19.7,-21.6,0.05,0.21],['wooden_crate',19.8,-23,0.02],['wooden_crate',19.85,-24.2,-0.04],['wooden_crate',19.8,-23.6,0.1,1.01],['hand_truck',19.9,-25.3,-Math.PI/2],['oil_drum',-19.9,-33.6],['oil_drum',-19.2,-33.9,0.6],['oil_drum',-19.8,-34.4,1.4],['oil_drum',-18.5,-34.6,2.2],['oil_drum',-20.3,-32.9,0.3],['gas_cylinder',-17.6,-34.9,0.3],['gas_cylinder',-17.2,-34.9,0.25],['wooden_crate',18.6,-34.7,0.04],['wooden_crate',17.4,-34.75,-0.06],['wooden_crate',18,-34.7,0.12,1.01,0.85],['cardboard_box',19.6,-34.8,0.1],['cable_reel',16.2,-34.9,1],['traffic_cone',-9.2,-34.7],['traffic_cone',9.2,-34.7,0.5],['traffic_cone',-11.4,-34.9,0.3],['traffic_cone',11.4,-34.9,0.9],['step_ladder',13.6,-34.6,0.2],['traffic_cone',13.2,-8.4,0.2],['traffic_cone',-12.4,-21.4,0.2]])s.stock.put(...a)
 for(const e of [-1,1])for(const z of [-6,-18,-30]){block(e*19.6,6.8,z,.7,13.6,.9,0xa8aeb2,{coat:PLATE});sticker('stripes',e*19.24,.8,z,.8,.7,-e*Math.PI/2)}
 for(let i=0;i<5;i++)block(0,12.9,-4-i*7,42,.7,.5,0x8e9498,{coat:PLATE});for(const x of [-7,7])block(x,12.2,-18,.4,.5,35,0xe8be3c,{coat:PLATE});for(const z of [HOME[1]-1.05,HOME[1]+1.05])block(0,12.45,z,14.6,.42,.34,0xe8be3c,{coat:PLATE});block(0,12.62,HOME[1],3,.5,2.6,0x3b454c,{coat:STEEL});for(const e of [-1,1]){block(e*1.9,12.7,HOME[1],.7,.6,1.2,0x59646b,{coat:STEEL});lamp(e*1.26,12.2,HOME[1],.1,.06,.5,0xffa030)}
 for(const e of [-1,1]){block(e*4,.004,-18,.14,.012,34,0xd9a21c,{coat:RAW});for(let i=0;i<4;i++)sticker('arrow',0,.014,-5-i*8,1.2,1.6,0,true,0xc79a30)}
 s.beacons.push([-14,6,-35.6,0,2],[14,6,-35.6,0,2],[-12,6,-.1,Math.PI,2],[12,6,-.1,Math.PI,2])
 // The blast door: 14 m of it, that parts from the middle
 for(const e of [-1,1]){block(e*14.2,6.8,-36,13.6,13.6,.6,WALL,{coat:PANELS});wall(e*7.4,e*21,0,14,-36.4,-35.6);block(e*7.5,5,-36,.8,10,1.1,0xe8be3c,{coat:PLATE});sticker('stripes',e*9.4,1,-35.68,3,.7)}block(0,11.8,-36,14.8,3.6,.6,WALL,{coat:PANELS});block(0,9.9,-36,15.6,.7,1.1,0xe8be3c,{coat:PLATE});s.sign(0,11.6,-35.68,8,1.3,'地上  SURFACE',0xffc870)
 const leaves=[-1,1].map(e=>{const g=new T.Group();g.position.z=-36.25;root.add(g);const q=kit(g,{material:k.material});q.block(e*3.6,4.8,0,7.2,9.6,.4,0xb4bcc2,{coat:PLATE});for(let i=0;i<5;i++)for(const a of [-1,1])q.block(e*3.6,1+i*1.9,a*.24,7,.4,.12,0x7c868d,{coat:PLATE});for(const a of [-1,1]){q.sticker('stripes',e*3.6,2,a*.22,6.6,.7,a>0?0:Math.PI);q.sticker('badge',e*3.4,5.6,a*.22,2,2,a>0?0:Math.PI)}q.finish();return [g,e]})
 const box=k.wall(-7.2,7.2,0,10,-36.5,-36),blast={open:0,want:0,reset(){this.open=this.want=0;this.place()},place(){for(const [g,e] of leaves)g.position.x=e*halfOpen(this.open)*7;const o=this.open>.5?-90:0;box.min.y=o;box.max.y=o+10},tick(dt){if(this.open===this.want)return false;const w=this.open;this.open=Math.min(this.want,w+dt/5);this.place();return (w>.5)!==(this.open>.5)}};blast.reset()
 // Lockdown: a net of light across the way out until whatever guards it is dead
 const net=new T.Mesh(new T.PlaneGeometry(14.2,9.6).translate(0,4.8,-35.55),new T.ShaderMaterial({uniforms:{t:{value:0},on:{value:0}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;uniform float t,on;void main(){vec2 d=vec2(q.x+q.y,q.x-q.y)*.72,g=abs(fract(d)-.5);float l=.5-max(g.x,g.y),w=fwidth(d.x)+.012,a=(1.-smoothstep(w*.5,w*1.4,l))+.22*exp(-l*14.),s=.55+.45*pow(.5+.5*sin(q.y*1.3-t*5.),4.),b=1.-smoothstep(on*10.4-.5,on*10.4,q.y);gl_FragColor=vec4(vec3(1.,.09,.05)*a*s*b*1.5,1.);}'}));net.visible=false;net.frustumCulled=false;root.add(net)
 k.updates.push(t=>{const u=net.material.uniforms;u.t.value=t;u.on.value+=((l.shut?1:0)-u.on.value)*.06;net.visible=u.on.value>.02})
 // How much of the light is on: tubes, what they throw on the walls, and the lamps that light people
 const bulbs=root.children.filter(o=>o.isPointLight).map(o=>[o,o.intensity]),sky_=s.world.children.find(o=>o.isHemisphereLight),power=v=>{k.u.dim.value=.46*v;k.lit?.color.setScalar(.03+.97*v);for(const [o,n] of bulbs)o.intensity=n*v;sky_.intensity=.6*(.16+.84*v)}
 // Outside: an apron, a rail, and Neo Tokyo fifty years on
 s.area(-6.9,6.9,-35,-37.4);s.area(-11,11,-37,-48);block(0,-.12,-42.5,24,.24,12,0xb0b2b2,{coat:SLAB});for(const e of [-1,1])wall(e*11,e*12,0,3,-49,-36.4);wall(-12,12,0,1.1,-48.3,-48);block(0,1.05,-48.1,24,.1,.12,0xc9a227);for(let i=0;i<13;i++)block(-12+i*2,.5,-48.1,.08,1,.08,steel);lamp(0,.1,-48,24,.04,.04,0xff5a30)
 {const [x,z]=HATCH;block(x,.02,z,2.3,.06,2.3,ink,{coat:RAW});for(const e of [-1,1]){block(x+e*1.15,.1,z,.14,.2,2.5,0xe8be3c,{coat:PLATE});block(x,.1,z+e*1.15,2.5,.2,.14,0xe8be3c,{coat:PLATE});block(x+e*.32,.55,z-1.02,.05,1.1,.05,steel);lamp(x+e*1.24,.12,z,.03,.05,2.2,0xffa030)}for(let i=0;i<3;i++)block(x,.28+i*.3,z-1.02,.64,.04,.04,steel);block(x,.72,z+1.75,2.3,1.5,.1,0xb4bcc2,{coat:PLATE,rx:.35});sticker('stripes',x,.036,z+2.6,2.4,.4,0,true);s.sign(x,1.75,z+1.5,1.9,.4,'縦坑  SHAFT −40 M',0xffc870,Math.PI);glow(root,x,.4,z,3,1.6,0x7fc4ff).material.opacity=.35}
 const sky=city(root);k.updates.push(sky)
 const l=finish(s,f,n,{ceiling:13.6,hall:15,start:{'':[0,-3,0]},leave:-1e3,to:0,shine:[42,36,.55,0,-18],rainTime:helpers.rainTime,extra:{gates:{},blast,power,shut:false}})
 const reset=l.reset;l.reset=function(){reset.call(l);blast.reset();l.shut=false;power(1)}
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
