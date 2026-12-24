import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {V,glow} from './city'
import {parts} from './detail'
import {arm,cryo,strand,ring} from './exhibits'
import {monitor} from './workspace'
import {glazing} from './glass'

// The research floors of the Sanei tower: a double-height hall of white
// concrete with glass laboratories down both sides, 28 m wide and 56 m long.
// The way through always runs from the lift at z 27 to the lift and stairs at z -28.
export const HALF=28,HALL=6.6,SIDE=14,TOP=7.2,STAIR=[3.2,-29,-38.6]
const white=0xdfe3e2,bone=0xc3c8c8,steel=0x2a3036,ink=0x101418,duct=0x34383c
const plain=new T.BoxGeometry()

function grimeMap(){
 const c=document.createElement('canvas');c.width=c.height=256
 const g=c.getContext('2d');let seed=11
 const r=()=>(seed=(seed*16807)%2147483647)/2147483647
 g.fillStyle='#c8c8c8';g.fillRect(0,0,256,256)
 for(let i=0;i<150;i++){
 const x=r()*256,y=r()*256,s=10+r()*52,k=r()>.5?255:70
 for(const ox of [-256,0,256])for(const oy of [-256,0,256]){
 const b=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,s)
 b.addColorStop(0,`rgba(${k},${k},${k},.09)`);b.addColorStop(1,`rgba(${k},${k},${k},0)`)
 g.fillStyle=b;g.fillRect(x+ox-s,y+oy-s,2*s,2*s)
 }}
 for(let i=0;i<900;i++){g.fillStyle=`rgba(40,42,44,${r()*.12})`;g.fillRect(r()*256,r()*256,1+r()*2,1)}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
function officeMap(){
 const c=document.createElement('canvas');c.width=512;c.height=192
 const g=c.getContext('2d'),b=g.createLinearGradient(0,0,0,192)
 b.addColorStop(0,'#1b2a30');b.addColorStop(1,'#0a1216');g.fillStyle=b;g.fillRect(0,0,512,192)
 g.save();g.shadowColor='#bff4ff';g.shadowBlur=14;g.strokeStyle='#d8f6fb';g.lineWidth=5
 for(const [x,y,l] of [[30,34,120],[210,52,90],[330,26,140]]){g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y+l*.22);g.stroke()}
 g.restore()
 g.fillStyle='#2b454c';for(let i=0;i<9;i++)g.fillRect(14+i*57,128+(i*37)%22,38,64)
 g.fillStyle='#5fd8e855';for(let i=0;i<6;i++)g.fillRect(40+i*83,112+(i*29)%18,22,12)
 g.fillStyle='#0b0f12';for(let i=0;i<=4;i++)g.fillRect(i*127-3,0,8,192)
 g.fillRect(0,0,512,7);g.fillRect(0,185,512,7)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
let grime,office,blob
function shadowBlob(){
 const c=document.createElement('canvas');c.width=c.height=64
 const g=c.getContext('2d');g.filter='blur(7px)';g.fillStyle='#000';g.fillRect(13,13,38,38)
 return new T.CanvasTexture(c)
}
// White concrete: world-space grime, panel seams and bevelled edges, lit by the
// long ceiling strips without needing dozens of point lights.
function concrete(u){
 const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.5,metalness:.06})
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,u)
 s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
 attribute float seam;uniform float base;
 varying vec3 wp,wn,lp,ln,sz;varying float sm;`).replace('#include <begin_vertex>',`#include <begin_vertex>
 mat3 inst=mat3(instanceMatrix);sz=vec3(length(inst[0]),length(inst[1]),length(inst[2]));
 lp=position*sz;ln=normal;sm=seam;
 wn=mat3(modelMatrix)*(inst*(normal/sz));
 wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;wp.y-=base;`)
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 uniform sampler2D grime;uniform vec3 accent;uniform float dim,alarm,clock;
 varying vec3 wp,wn,lp,ln,sz;varying float sm;
 float strip(vec3 p,vec3 n,float x,float y,float k){
 vec2 d=vec2(x-p.x,y-p.y);float r=length(d)+.35;
 return k*(max(0.,dot(n.xy,d/r))+.24*abs(n.z)+.1)/(r+.8);
 }
 vec3 labLight(vec3 p,vec3 n){
 float inside=1.-smoothstep(${HALL.toFixed(2)},${(HALL+.35).toFixed(2)},abs(p.x)),s=sign(p.x);
 if(p.z<-${HALF}.05)return vec3(.62,.86,.9)*(strip(p,n,3.2,7.5,2.2)+.06)+accent*.10;
 vec3 e=vec3(.93,1.,1.02)*strip(p,n,0.,7.1,3.1)*inside;
 e+=accent*strip(p,n,s*6.1,4.65,.34)*inside;
 e+=vec3(.86,.97,1.)*strip(p,n,s*10.2,3.2,1.75)*(1.-inside);
 e+=accent*strip(p,n,s*13.6,.8,.16)*(1.-inside);
 e+=vec3(.20,.17,.34)*exp((-${HALF}.-p.z)*.22)*inside;
 // Darker where walls meet the floor and under the fascia.
 float corner=mix(.6,1.,smoothstep(0.,.7,p.y+abs(n.y)*2.));
 corner*=mix(1.,.68,(1.-smoothstep(0.,1.1,abs(abs(p.x)-${HALL.toFixed(2)})))*step(.5,abs(n.y)));
 vec3 lit=e*corner*dim;
 float wave=pow(max(0.,sin(clock*4.6+floor(p.z/8.)*1.4)),3.);
 lit+=vec3(.75,.035,.02)*alarm*wave*inside*(.12+.5*exp(-abs(p.y-4.9)*.5));
 return lit;
 }`).replace('#include <color_fragment>',`#include <color_fragment>
 vec3 an=abs(wn);
 vec2 guv=an.y>.5?wp.xz:an.x>.5?wp.zy:wp.xy;
 float mott=texture2D(grime,guv*.17).r,fine=texture2D(grime,guv*.93).r;
 diffuseColor.rgb*=.62+.52*mott*(.72+.4*fine);
 vec3 ed=.5*sz-abs(lp)+step(.5,abs(ln))*9.;
 float eb=min(ed.x,min(ed.y,ed.z));
 float bevel=1.-smoothstep(.003,.013,eb);
 diffuseColor.rgb*=mix(.88,1.,smoothstep(0.,.09,eb))*(1.+.3*bevel);
 if(sm>.5){
 vec2 cell=an.y>.5?vec2(2.):vec2(2.,1.2);
 vec2 g=abs(fract(guv/cell+.5)-.5)*cell;
 float line=min(g.x,g.y),lineW=1.-smoothstep(.004,.012,line);
 diffuseColor.rgb*=1.-.48*lineW;
 vec2 id=floor(guv/cell+.5);
 diffuseColor.rgb*=.965+.07*fract(sin(dot(id,vec2(12.9,78.2)))*437.5);
 }`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 totalEmissiveRadiance+=diffuseColor.rgb*labLight(wp,normalize(wn));`)
 }
 return m
}
// Wet-look polished floor: the reflection grows towards the horizon.
function polish(root,strength){
 const sh=Reflector.ReflectorShader
 const floor=new Reflector(new T.PlaneGeometry(2*SIDE,2*HALF),{textureWidth:512,textureHeight:300,multisample:0,shader:{...sh,
 vertexShader:sh.vertexShader.replace('varying vec4 vUv;','varying vec4 vUv;varying vec3 vW;').replace('vUv = textureMatrix','vW=(modelMatrix*vec4(position,1.)).xyz;vUv = textureMatrix'),
 fragmentShader:sh.fragmentShader.replace('varying vec4 vUv;','varying vec4 vUv;varying vec3 vW;').replace(/vec4 base =[^]*?1\.0 \);/,`
 vec2 uv=vUv.xy/vUv.w;
 vec3 view=normalize(cameraPosition-vW);
 float far=distance(cameraPosition,vW);
 vec3 c=.34*texture2D(tDiffuse,uv).rgb;
 for(int j=1;j<=3;j++){
 vec2 d=vec2(.0011,.0052)*float(j);
 c+=.11*(texture2D(tDiffuse,uv+d).rgb+texture2D(tDiffuse,uv-d).rgb);
 }
 gl_FragColor=vec4(c,${strength.toFixed(2)}*(.16+.62*pow(1.-abs(view.y),2.6)));`)}})
 floor.material.transparent=true;floor.material.depthWrite=false
 floor.rotation.x=-Math.PI/2;floor.position.y=.006;root.add(floor)
 return floor
}
function chairModel(){
 const g=new T.Group()
 parts(g,(b,l,c)=>{
 b(0,.5,0,.5,.07,.48,0x1a1d20);b(0,.86,.235,.46,.6,.05,0x202428)
 for(let i=0;i<5;i++)b(0,.66+i*.1,.205,.42,.02,.02,0x33383c)
 b(0,.28,0,.06,.4,.06,0x565c61)
 for(let i=0;i<5;i++){const a=i*Math.PI*.4;b(Math.cos(a)*.15,.07,Math.sin(a)*.15,.3,.035,.05,0x3a4045);b(Math.cos(a)*.27,.035,Math.sin(a)*.27,.06,.07,.06,0x0d0f10)}
 for(const s of [-1,1]){b(s*.28,.68,.02,.05,.035,.3,0x15181a);b(s*.28,.59,.1,.03,.17,.04,0x3a4045)}
 })
 return g.children
}

export function buildLabs(n,f,helpers){
 const {pane:skyPane,rainTime,sign}=helpers,vault=n===5,c=f.color
 const world=new T.Scene(),root=new T.Group(),walls=[],updates=[]
 root.position.y=5*n;world.add(root)
 world.background=new T.Color(0x0c141b)
 world.fog=new T.FogExp2(vault?0x0a0f10:0x3d4a50,vault?.022:.011)
 world.add(new T.HemisphereLight(0xeaf6ff,0x7d8488,vault?.5:.5))
 for(const z of [17,0,-17]){
 const l=new T.PointLight(vault?0xffc97a:0xf4fbff,vault?16:15,17,1.7);l.position.set(0,5.4,z);root.add(l)
 }
 grime??=grimeMap();office??=officeMap();blob??=shadowBlob()
 const u={grime:{value:grime},accent:{value:new T.Color(c)},dim:{value:vault?.16:.36},alarm:{value:0},clock:{value:0},base:{value:5*n}}
 const solid=[],lit=[],dummy=new T.Object3D()
 function put(list,x,y,z,w,h,d,color,o={}){
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(o.rx||0,o.ry||0,o.rz||0);dummy.updateMatrix()
 list.push({m:dummy.matrix.clone(),c:color,s:o.seam?1:0})
 }
 const block=(x,y,z,w,h,d,color,o)=>put(solid,x,y,z,w,h,d,color,o)
 const lamp=(x,y,z,w,h,d,color=c,o)=>put(lit,x,y,z,w,h,d,color,o)
 const wall=(x0,x1,y0,y1,z0,z1)=>walls.push(new T.Box3(new V(x0,y0,z0),new V(x1,y1,z1)))
 const glass=glazing(root,walls),shades=[],chairs=[],screens=[[],[]],uppers=[],beacons=[]
 const shade=(x,z,w,d)=>{dummy.position.set(x,.012,z);dummy.rotation.set(-Math.PI/2,0,0);dummy.scale.set(w*1.7,d*1.7,1);dummy.updateMatrix();shades.push(dummy.matrix.clone())}
 // Something solid enough to hide behind, standing on the floor.
 function cover(x,z,w,d,h,color=white,o){block(x,h/2,z,w,h,d,color,o);wall(x-w/2,x+w/2,0,h,z-d/2,z+d/2);shade(x,z,w,d)}
 function screen(x,y,z,w,h,ry,kind=0,rx=0){dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,0,'YXZ');dummy.scale.set(w,h,1);dummy.updateMatrix();dummy.rotation.order='XYZ';screens[kind].push(dummy.matrix.clone())}

 // Shell
 block(0,-.1,0,2*SIDE,.2,2*HALF,vault?0x7d8486:0xd2d6d5,{seam:1})
 block(0,TOP+.4,0,2*SIDE,.2,2*HALF,0x24282b)
 for(const s of [-1,1]){
 block(s*(SIDE+.1),TOP/2,0,.2,TOP,2*HALF,white,{seam:1})
 // Everything above the laboratories
 block(s*10.35,3.42,0,7.3,.3,2*HALF,bone);wall(Math.min(s*6.5,s*14),Math.max(s*6.5,s*14),3.27,TOP,-HALF,HALF)
 block(s*6.86,TOP/2+2.1,0,.3,4.2-.2,2*HALF,white,{seam:1})
 // Slanted fascia, its light line and dark soffit
 block(s*6.28,3.86,0,.5,1.16,2*HALF,white,{rz:-s*.2,seam:1})
 block(s*6.3,3.22,0,.78,.1,2*HALF,ink)
 lamp(s*6.0,4.5,0,.05,.05,2*HALF,c);block(s*6.3,4.5,0,.62,.12,2*HALF,bone)
 // Ceiling services
 for(let k=0;k<3;k++)block(s*(2.05+k*1.15),7.02,0,.62,.42,2*HALF,duct)
 block(s*2.62,6.86,0,.1,.1,2*HALF,0x6d2a20)
 for(let i=0;i<7;i++){
 const z=24-i*8
 // vents let into the fascia
 block(s*6.02,3.78,z+1.7,.06,.3,1.9,ink,{rz:-s*.2})
 for(let k=0;k<4;k++)block(s*(5.985+k*.013),3.69+k*.066,z+1.7,.05,.022,1.84,0x4a5156,{rz:-s*.2})
 dummy.position.set(s*6.7,5.87,z);dummy.rotation.set(0,-s*Math.PI/2,0);dummy.scale.set(6.9,2.35,1);dummy.updateMatrix();uppers.push(dummy.matrix.clone())
 }
 }
 for(let i=0;i<7;i++)lamp(0,7.12,24-i*8,.26,.05,6.6,0xf7fdff);block(0,7.24,0,1.1,.12,2*HALF,ink)
 for(let i=0;i<=7;i++){
 const z=HALF-i*8,inner=i>0&&i<7
 block(0,6.95,z,13.2,.42,.5,bone)
 for(const s of [-1,1]){
 const zz=i===0?z-.3:i===7?z+.3:z
 block(s*6.4,TOP/2,zz,.95,TOP,.98,white,{seam:1});wall(Math.min(s*5.93,s*6.88),Math.max(s*5.93,s*6.88),0,TOP,zz-.49,zz+.49)
 block(s*6.4,.09,zz,1.03,.18,1.06,steel);shade(s*6.3,zz,1.3,1.3)
 lamp(s*5.9,1.5,zz-.3,.03,1.5,.05,c)
 block(s*5.9,1.72,zz+.12,.05,.44,.3,ink);lamp(s*5.87,1.78,zz+.12,.02,.16,.2,0x9feeff)
 if(inner){block(s*5.86,4.98,zz,.18,.14,.2,ink);beacons.push([s*5.78,5.1,zz])}
 }
 }
 // Laboratories: glass fronts, partitions with a way through, and equipment
 const doorBay=(s,i)=>(i+(s>0?1:0))%2===1
 const rand=k=>{const v=Math.sin(k*91.7+n*37.1)*4375.3;return v-Math.floor(v)}
 const anchors={lab:[],hall:[]}
 for(const s of [-1,1])for(let i=0;i<7;i++){
 const z=24-i*8,x=s*HALL
 const spans=doorBay(s,i)?[[-3.5,-1.2],[-1.2,1.05]]:[[-3.5,-1.17],[-1.17,1.17],[1.17,3.5]]
 block(x,.05,z,.16,.1,7,ink);block(x,3.12,z,.16,.14,7,ink)
 for(const [a,b] of spans){
 glass.pane(x,1.6,z+(a+b)/2,b-a-.08,2.95,true)
 block(x,1.6,z+a,.11,3,.09,ink);block(x,1.6,z+b,.11,3,.09,ink)
 }
 if(doorBay(s,i)){lamp(x-s*.09,1.6,z+1.12,.03,2.9,.04,c);lamp(x-s*.09,1.6,z+3.44,.03,2.9,.04,c);lamp(x-s*.09,3.03,z+2.28,.03,.04,2.32,c)}
 anchors.lab.push([s*10.3,z])
 lamp(s*10.2,3.25,z-1.7,2.6,.05,.75,0xeefbff);lamp(s*10.2,3.25,z+1.7,2.6,.05,.75,0xeefbff)
 lamp(s*13.93,2.6,z,.04,.05,7.6,c)
 if(i<6){
 // Partition: solid, then a gap near the outer wall for flanking
 const pz=z-4,gap=(i+(s>0?1:0))%3!==0
 const a=6.9,b=gap?11.4:SIDE
 block(s*(a+b)/2,1.63,pz,b-a,3.27,.18,white,{seam:1});wall(Math.min(s*a,s*b),Math.max(s*a,s*b),0,3.3,pz-.09,pz+.09)
 lamp(s*(a+b)/2,2.95,pz+.1,b-a,.03,.03,c)
 if(gap){block(s*13.75,1.63,pz,.5,3.27,.18,white);wall(Math.min(s*13.5,s*14),Math.max(s*13.5,s*14),0,3.3,pz-.09,pz+.09);block(s*12.45,3.05,pz,2.1,.45,.18,white)}
 screen(s*9.2,1.75,pz+.115,2.5,1.25,0,i%2)
 }
 // Wall units with lit shelves
 for(let k=-1;k<=1;k++){
 const uz=z+k*2.2;if(rand(i*7+k+s*3)<.22)continue
 cover(s*13.55,uz,.8,1.9,vault?2.6:2.15,vault?0x15191c:bone)
 for(let j=0;j<4;j++){block(s*13.13,.45+j*.46,uz,.05,.36,1.6,ink);lamp(s*13.1,.3+j*.46,uz,.02,.025,1.5,j%2?c:0xbdf6ff)}
 }
 const kind=vault?'rack':(['arm','tank','strand','arm','tank','arm'][(i+n*2+(s>0?3:0))%6])
 const theme=vault?'rack':n===2?(i%2?'tank':kind):n===4?(i%2?'strand':kind):n===1||n===3?(i%2?'arm':kind):kind
 const fx=s*8.7,fz=z-1.5
 if(theme==='arm'){
 cover(fx,fz,1.5,1.5,.62,white);block(fx,.66,fz,1.56,.06,1.56,steel);lamp(fx,.36,fz,1.52,.04,1.52,c)
 arm(root,fx,.68,fz,n===1?0xff8022:0xdfe5e6,updates)
 }else if(theme==='tank'){wall(fx-.75,fx+.75,0,2.9,fz-.75,fz+.75);shade(fx,fz,1.6,1.6);cryo(root,fx,fz,1.5,1.5,2.9,n===2?c:0x6ff0d8,updates)}
 else if(theme==='strand'){cover(fx,fz,1.25,1.25,.9);lamp(fx,.92,fz,1.0,.03,1.0,c);strand(root,fx,.98,fz,c,updates)}
 else for(let k=-1;k<=1;k++){
 const rx=s*(8.4+k*0),rz=z+k*2.1
 cover(rx,rz,1.1,1.25,2.55,0x14181b)
 for(let j=0;j<9;j++){lamp(rx-s*.56,.35+j*.25,rz-.3+.2*(j%3),.02,.035,.5,j%4===1?0xffc459:c);block(rx-s*.555,.35+j*.25,rz,.03,.16,1.1,0x23292d)}
 }
 if(!vault){
 // Lab bench with instruments
 const bx=s*10.7,bz=z+1.5
 cover(bx,bz,2.7,.85,.95,white);block(bx,.97,bz,2.8,.05,.95,0x3a4247)
 for(let k=0;k<3;k++){block(bx-.8+k*.8,.5,bz+.44,.7,.62,.03,bone);block(bx-.8+k*.8,.72,bz+.46,.24,.03,.03,steel)}
 screen(bx-.75,1.36,bz-.1,.8,.5,0,1);screen(bx+.5,1.3,bz-.15,.62,.42,.3,0)
 block(bx-.75,1.05,bz-.13,.3,.12,.2,ink);block(bx+1,1.13,bz,.3,.28,.3,bone);block(bx+1,1.33,bz-.04,.1,.24,.1,steel,{rx:.4});lamp(bx+1,1.1,bz+.16,.16,.04,.01,c)
 for(let k=0;k<4;k++)lamp(bx+.05+k*.09,1.06,bz+.25,.04,.13,.04,[0x6ff0d8,c,0xff9b5e,0x9fd8ff][k])
 }
 }
 // Desks down both sides of the hall
 if(!vault)for(const s of [-1,1])for(const i of f.desks||[1,2,4,5]){
 const z=24-i*8,x=s*4.35
 wall(x-.5,x+.5,0,1.02,z-1.75,z+1.75);shade(x,z,1.1,3.7)
 block(x,.99,z,1.04,.06,3.56,0xb4babb)
 for(const k of [-1,1]){
 block(x,.5,z+k*1.45,.96,.94,.58,white);block(x,.05,z+k*1.45,.9,.1,.52,ink)
 for(let j=0;j<3;j++){block(x-s*.485,.24+j*.27,z+k*1.45,.02,.245,.52,bone);block(x-s*.5,.31+j*.27,z+k*1.45,.02,.025,.2,steel)}
 }
 block(x+s*.45,.6,z,.05,.74,2.4,bone);lamp(x-s*.53,.965,z,.012,.018,3.5,c)
 for(const k of [-1,0,1]){
 const kz=z+k*1.05
 block(x+s*.12,1.05,kz,.2,.03,.3,ink);block(x+s*.16,1.15,kz,.05,.24,.06,steel)
 screen(x+s*.1,1.42,kz,.86,.48,-s*Math.PI/2+k*s*.12,(k+i)&1)
 block(x-s*.22,1.035,kz,.2,.02,.5,0x23282c)
 }
 block(x+s*.22,1.17,z+1.62,.28,.3,.22,0x39464d);block(x+s*.1,1.13,z-1.62,.3,.22,.3,bone)
 for(const k of [-.72,.62])chairs.push([x-s*.95,z+k,s*1.35+k*.9])
 anchors.hall.push([x,z])
 }
 // Free-standing cover in the middle, staggered so the hall never has one safe lane
 for(const [x,z,w,d,h=1.02,kind='bar'] of f.islands||[]){
 cover(x,z,w,d,h,white);block(x,h+.02,z,w+.08,.05,d+.08,0xb4babb)
 lamp(x,.16,z,w+.02,.035,d+.02,c)
 if(kind==='holo'){
 const halo=ring(root,x,h+1.15,z,.62,.012,c),inner=ring(root,x,h+1.15,z,.44,.008,0xc8fbff)
 updates.push(t=>{halo.rotation.set(Math.PI/2+.3*Math.sin(t),t*.7,0);inner.rotation.set(t*.9,.4,t*.5)})
 screen(x,h+1.15,z,1.5,.82,0,0);glow(root,x,h+.3,z,2.2,1.5,c).material.opacity=.35
 }else for(let k=0;k<3;k++)block(x+(k-1)*w*.3,h*.55,z+d/2+.012,w*.24,h*.5,.03,bone)
 }
 // Robot display cabinets
 const cabinets=[]
 for(const [x,z] of f.cabinets||[]){
 const s=Math.sign(x)
 block(x,.09,z,1.36,.18,1.36,steel);block(x,2.72,z,1.36,.34,1.36,white);block(x,2.52,z,1.3,.07,1.3,ink)
 lamp(x,2.47,z,1.0,.03,1.0,0xdffcff);lamp(x,.19,z,1.02,.025,1.02,0x8ff4ff)
 for(const a of [-1,1])for(const b of [-1,1]){block(x+a*.62,1.35,z+b*.62,.07,2.35,.07,ink);lamp(x+a*.6,1.35,z+b*.655,.02,2.2,.012,0x8ff4ff)}
 lamp(x-s*.69,2.72,z,.02,.08,.9,c)
 const box=new T.Box3(new V(x-.66,0,z-.66),new V(x+.66,2.5,z+.66));walls.push(box)
 for(const a of [-1,1]){glass.pane(x+a*.63,1.35,z,1.18,2.3,true,box);glass.pane(x,1.35,z+a*.63,1.18,2.3,false,box)}
 shade(x,z,1.5,1.5)
 const aura=glow(root,x,1.5,z,2.3,3.1,0x59e2ff);aura.material.opacity=.3
 cabinets.push({x,z,box,aura})
 }
 // Far end: skyline window over the lift and the stairwell
 const end=-HALF
 const wide=new T.Mesh(new T.PlaneGeometry(11.4,3.1),skyPane);wide.position.set(0,5.2,end+.16);root.add(wide)
 for(let k=0;k<=6;k++)block(-5.7+k*1.9,5.2,end+.2,.09,3.1,.1,ink)
 block(0,5.2,end+.2,11.4,.08,.1,ink);block(0,3.6,end+.18,13,.2,.3,white);lamp(0,3.47,end+.32,11.6,.04,.04,c)
 const open=!vault&&n<5
 if(open){
 block((-SIDE+1.8)/2,1.75,end,SIDE+1.8,3.5,.3,white,{seam:1});wall(-SIDE,1.8,0,TOP,end-.15,end+.15)
 block((SIDE+4.6)/2,1.75,end,SIDE-4.6,3.5,.3,white,{seam:1});wall(4.6,SIDE,0,TOP,end-.15,end+.15)
 block(3.2,3.35,end,2.8,.5,.3,white);wall(1.8,4.6,3.1,TOP,end-.15,end+.15)
 // Lift
 const lx=f.exit[0]
 block(lx,1.6,end+.2,2.9,3.2,.12,steel)
 for(const s of [-1,1]){block(lx+s*.63,1.5,end+.27,1.22,2.9,.08,0xaab3b6);lamp(lx+s*1.36,1.6,end+.3,.07,3.1,.06,c);block(lx+s*.09,1.5,end+.32,.03,2.5,.02,steel)}
 lamp(lx,3.12,end+.3,2.8,.07,.06,c);glow(root,lx,2.9,end+.5,3.4,1.5,c).material.opacity=.45
 sign(lx,3.32,end+.36,1.9,.4,'LIFT  ▲ '+(n+1)+'F',0xdffbff)
 // Stairwell: straight on and up
 const [sx,z0,z1]=STAIR,up=Math.min(5,n+2)
 block(sx,3.16,end+.2,3.1,.09,.12,ink);for(const s of [-1,1])lamp(sx+s*1.45,1.6,end+.2,.06,3.1,.06,0x9ff7d8)
 sign(sx,3.36,end+.36,1.9,.4,'STAIRS  ▲ '+up+'F',0x9ff7d8)
 const steps=28,run=(z0-z1)/steps
 for(let k=0;k<steps;k++){
 const h=(k+1)*5/steps
 block(sx,h/2-.0,z0-(k+.5)*run,2.8,h,run,0xb9c0c0);lamp(sx,h-.03,z0-k*run+.008,2.6,.018,.012,0x7fe6d2)
 }
 block(sx,2.5,z1-1.2,2.8,5,2.4,0xb9c0c0,{seam:1});block(sx,-.1,end-.6,2.8,.2,1.4,0xb9c0c0)
 for(const s of [-1,1]){
 block(sx+s*1.5,4.5,-34.6,.2,9.2,13,white,{seam:1});wall(Math.min(sx+s*1.4,sx+s*1.6),Math.max(sx+s*1.4,sx+s*1.6),0,10,-41.2,end)
 const slope=Math.atan2(5,z0-z1),len=Math.hypot(5,z0-z1)
 lamp(sx+s*1.34,3.45,(z0+z1)/2,.05,.05,len,0x9ff7d8,{rx:slope});block(sx+s*1.34,3.36,(z0+z1)/2,.09,.07,len,steel,{rx:slope})
 }
 const sideWin=new T.Mesh(new T.PlaneGeometry(9,3.2),skyPane);sideWin.position.set(sx+1.385,6.3,-34.6);sideWin.rotation.y=-Math.PI/2;root.add(sideWin)
 block(sx,9.1,-34.6,3.2,.2,13,0x24282b);lamp(sx,8.96,-34.6,.24,.04,12,0xeafcff)
 block(sx,7,-41.1,3.2,4.4,.2,white);block(sx,6.4,-40.96,1.7,2.7,.08,steel);lamp(sx,7.82,-40.9,1.8,.06,.05,0x9ff7d8)
 for(const s of [-1,1])lamp(sx+s*.9,6.4,-40.9,.05,2.8,.05,0x9ff7d8)
 sign(sx,8.2,-40.93,1.5,.5,up+'F',0x9ff7d8);glow(root,sx,6.6,-40.6,3.4,3.4,0x9ff7d8).material.opacity=.35
 const lampL=new T.PointLight(0xc9fff2,14,10,1.8);lampL.position.set(sx,6.5,-34);root.add(lampL)
 }else{
 block(0,1.75,end,2*SIDE,3.5,.3,vault?0x3a4042:white,{seam:1});wall(-SIDE,SIDE,0,TOP,end-.15,end+.15)
 const [ex,ez]=f.exit
 cover(ex,ez,1.49,1.28,1.03,0x2a2f33);lamp(ex,1.06,ez,1.54,.055,1.33,0xffc459)
 for(let k=0;k<4;k++){const r=2.1+k*.55;const w=ring(root,ex,2.6,end+1.4-k*.25,r,.03,k%2?0xffc459:c);updates.push(t=>{w.rotation.z=t*(k%2?.2:-.16)})}
 for(let k=0;k<16;k++){const a=k*Math.PI/8;lamp(ex+Math.cos(a)*1.7,.02,ez+Math.sin(a)*1.7,.34,.02,.07,0xffc459,{ry:-a})}
 sign(ex,3.2,end+.36,2.6,.6,'K-09  CORE',0xffc459);glow(root,ex,1.8,ez,5,4,0xffb84a).material.opacity=.4
 const gold=new T.PointLight(0xffb84a,60,16,1.6);gold.position.set(ex,3,ez+.6);root.add(gold)
 }
 // The lift you arrived in
 block(0,1.75,HALF,2*SIDE,3.5,.3,white,{seam:1});block(0,5.4,HALF,13,3.8,.3,white,{seam:1});wall(-SIDE,SIDE,0,TOP,HALF-.15,HALF+.15)
 for(const s of [-1,1]){block(s*.63,1.5,HALF-.2,1.22,2.9,.08,0xaab3b6);lamp(s*1.36,1.6,HALF-.22,.07,3.1,.06,c)}
 sign(0,5.6,HALF-.2,6,1.3,'0'+n+'  '+f.name.toUpperCase(),c,Math.PI)
 for(const s of [-1,1])for(const i of [1,4]){
 sign(s*5.9,2.62,HALF-i*8,.86,.34,'0'+n+' / '+f.jp,c,-s*Math.PI/2)
 }

 // Batches
 const m=concrete(u),geo=plain.clone()
 const mesh=new T.InstancedMesh(geo,m,solid.length),tint=new T.Color()
 geo.setAttribute('seam',new T.InstancedBufferAttribute(new Float32Array(solid.map(b=>b.s)),1))
 solid.forEach((b,i)=>{mesh.setMatrixAt(i,b.m);mesh.setColorAt(i,tint.set(b.c))})
 const lights=new T.InstancedMesh(plain,new T.MeshBasicMaterial(),lit.length)
 lit.forEach((b,i)=>{lights.setMatrixAt(i,b.m);lights.setColorAt(i,tint.set(b.c))})
 mesh.frustumCulled=lights.frustumCulled=false;root.add(mesh,lights)
 const plane=new T.PlaneGeometry(1,1)
 const flat=(list,material)=>{if(!list.length)return;const o=new T.InstancedMesh(plane,material,list.length);list.forEach((a,i)=>o.setMatrixAt(i,a));o.frustumCulled=false;root.add(o);return o}
 flat(uppers,new T.MeshBasicMaterial({map:office}))
 flat(shades,new T.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false,opacity:.62}))
 for(let k=0;k<2;k++){
 const src=monitor(k?0x7fefff:c,n);src.transparent=true;src.opacity=.86;src.blending=T.AdditiveBlending;src.side=T.DoubleSide;src.depthWrite=false
 flat(screens[k],src)
 }
 for(const child of chairModel()){
 const o=new T.InstancedMesh(child.geometry,child.material,chairs.length)
 chairs.forEach(([x,z,a],i)=>{dummy.position.set(x,0,z);dummy.rotation.set(0,a,0);dummy.scale.setScalar(1);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix)})
 o.frustumCulled=false;root.add(o)
 }
 const beaconMat=new T.MeshBasicMaterial({color:0x3a0805}),beacon=new T.InstancedMesh(plain,beaconMat,beacons.length)
 beacons.forEach(([x,y,z],i)=>{dummy.position.set(x,y,z);dummy.rotation.set(0,0,0);dummy.scale.set(.13,.2,.13);dummy.updateMatrix();beacon.setMatrixAt(i,dummy.matrix)})
 beacon.frustumCulled=false;root.add(beacon)
 polish(root,vault?.8:.72)
 glass.finish()

 // Walkable grid, half a metre to a cell: 0 free, 1 blocked.
 const COLS=58,ROWS=140,CELL=.5,X0=-14.5,Z0=-41.5
 const grid=new Uint8Array(COLS*ROWS),dist=new Uint16Array(COLS*ROWS),queue=new Int32Array(COLS*ROWS)
 const inside=(x,z)=>(Math.abs(x)<SIDE-.2&&Math.abs(z)<HALF-.35)||(open&&Math.abs(x-STAIR[0])<1.25&&z<0&&z>-40.6)
 function survey(){
 for(let j=0;j<ROWS;j++)for(let i=0;i<COLS;i++){
 const x=X0+(i+.5)*CELL,z=Z0+(j+.5)*CELL
 grid[j*COLS+i]=Math.abs(x)<SIDE-.5&&Math.abs(z)<HALF-.5?0:1
 }
 for(const w of walls){
 if(w.min.y>1||w.max.y<.2)continue
 const a=Math.max(0,Math.ceil((w.min.x-.4-X0)/CELL-.5)),b=Math.min(COLS-1,Math.floor((w.max.x+.4-X0)/CELL-.5))
 const e=Math.max(0,Math.ceil((w.min.z-.4-Z0)/CELL-.5)),g=Math.min(ROWS-1,Math.floor((w.max.z+.4-Z0)/CELL-.5))
 for(let j=e;j<=g;j++)grid.fill(1,j*COLS+a,j*COLS+b+1)
 }
 }
 const cellOf=p=>{const i=Math.floor((p.x-X0)/CELL),j=Math.floor((p.z-Z0)/CELL);return i<0||j<0||i>=COLS||j>=ROWS?-1:j*COLS+i}
 // Distance from every open cell to the player, so a whole squad can chase cheaply.
 function flow(p){
 fresh()
 dist.fill(65535);let head=0,tail=0
 const start=cellOf(p);if(start<0)return
 for(const o of [0,1,-1,COLS,-COLS])if(start+o>=0&&start+o<dist.length){dist[start+o]=o?1:0;queue[tail++]=start+o}
 while(head<tail){
 const k=queue[head++],next=dist[k]+1
 for(const o of [1,-1,COLS,-COLS]){const m=k+o;if(m>=0&&m<dist.length&&!grid[m]&&dist[m]>next){dist[m]=next;queue[tail++]=m}}
 }
 }
 function downhill(p,out){
 const k=cellOf(p);if(k<0)return false
 let best=dist[k],bx=0,bz=0
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
 const m=k+j*COLS+i;if(m<0||m>=dist.length||dist[m]>=best)continue
 if(i&&j&&(grid[k+i]||grid[k+j*COLS]))continue
 best=dist[m];bx=i;bz=j
 }
 if(!bx&&!bz)return false
 const i=k%COLS+bx,j=Math.floor(k/COLS)+bz
 out.set(X0+(i+.5)*CELL-p.x,0,Z0+(j+.5)*CELL-p.z).normalize();return true
 }
 const free=p=>{const k=cellOf(p);return k>=0&&!grid[k]}
 // Shortest way from one point to another as a list of corners, nearest first.
 const from=new Int32Array(COLS*ROWS)
 function route(a,b){
 fresh()
 const start=cellOf(a),goal=cellOf(b);if(start<0||goal<0||grid[goal])return null
 from.fill(-1);from[start]=start;let head=0,tail=0;queue[tail++]=start
 while(head<tail&&from[goal]<0){
 const k=queue[head++]
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
 const m=k+j*COLS+i
 if(m<0||m>=from.length||from[m]>=0||grid[m]||(i&&j&&(grid[k+i]||grid[k+j*COLS])))continue
 from[m]=k;queue[tail++]=m
 }}
 if(from[goal]<0)return null
 const path=[]
 for(let k=goal,step=0;k!==start;k=from[k]){const d=k-from[k];if(d!==step||path.length===0){path.push({x:X0+(k%COLS+.5)*CELL,z:Z0+(Math.floor(k/COLS)+.5)*CELL});step=d}}
 return path.reverse()
 }
 // Standing room beside anything a guard could crouch or step behind.
 const hides=[]
 for(const w of walls){
 if(w.glass||w.min.y>.1||w.max.y<.85||w.max.x-w.min.x>9||w.max.z-w.min.z>9)continue
 const cx=(w.min.x+w.max.x)/2,cz=(w.min.z+w.max.z)/2,low=w.max.y<1.3
 for(const [x,z] of [[cx,w.min.z-.55],[cx,w.max.z+.55],[w.min.x-.55,cz],[w.max.x+.55,cz],[w.min.x+.1,w.min.z-.55],[w.max.x-.1,w.min.z-.55],[w.min.x-.55,w.min.z+.2],[w.max.x+.55,w.min.z+.2]])
 if(Math.abs(x)<SIDE-.5&&Math.abs(z)<HALF-1.5)hides.push({x,z,low})
 }
 let alarm=0,stale=false
 const level={}
 glass.onBreak=p=>{stale=true;level.broken?.(p)}
 const fresh=()=>{if(stale){stale=false;survey()}}
 survey()
 return Object.assign(level,{world,root,walls,glass,cabinets,inside,flow,downhill,free,route,spots:hides,ceiling:TOP,stairs:open,
 heightAt(x,z){return open&&z<STAIR[1]&&Math.abs(x-STAIR[0])<1.5?T.MathUtils.clamp((STAIR[1]-z)/(STAIR[1]-STAIR[2])*5,0,5):0},
 raise(){alarm=1},calm(){alarm=0},alarmed:()=>alarm>0,
 reset(){glass.reset();cabinets.forEach(k=>k.aura.visible=true);survey();alarm=0;u.alarm.value=0},
 update(t,dt=0){
 rainTime.value=t;u.clock.value=t
 u.alarm.value=T.MathUtils.damp(u.alarm.value,alarm,2.5,dt)
 beaconMat.color.setRGB(.2+u.alarm.value*2.4*Math.max(0,Math.sin(t*4.6))**2,.03,.02)
 for(const fn of updates)fn(t);glass.update(dt)
 }})
}
