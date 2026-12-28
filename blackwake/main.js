import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const $=id=>document.getElementById(id),V=T.Vector3,pi=Math.PI,sin=Math.sin,cos=Math.cos,rand=Math.random
const renderer=new T.WebGLRenderer({antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(51,1,.15,1100)
document.body.prepend(renderer.domElement)
let limit=1.5,slow=0,fast=0;function resize(){renderer.setPixelRatio(Math.min(limit,devicePixelRatio,1600/innerWidth));renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
onresize=resize;resize()
scene.fog=new T.FogExp2(0xc2b5a9,.0075)
const ambient=new T.HemisphereLight(0xcde3ff,0xa2bace,1.27)
scene.add(ambient)
let sun=new T.DirectionalLight(0xffdfa8,2.05);sun.position.set(12,40,-90);scene.add(sun,sun.target)
renderer.shadowMap.enabled=true
renderer.shadowMap.autoUpdate=false
renderer.shadowMap.type=T.PCFShadowMap
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-15,right:15,bottom:-15,top:15,near:50,far:145})
sun.shadow.camera.updateProjectionMatrix()
sun.shadow.mapSize.set(1024,1024)
sun.shadow.normalBias=.033;sun.shadow.bias=-.00023;sun.shadow.intensity=.69
const lightOffset=sun.position.clone()
const deckLight=new T.PointLight(0xffa347,8,7)
const blaze=new T.PointLight(0xff6219,0,20)
scene.add(deckLight,blaze)
const aura=document.createElement('canvas');aura.width=aura.height=128
let ac=aura.getContext('2d'),glow=ac.createRadialGradient(64,64,0,64,64,64)
for(let [k,a] of [[0,1],[.11,.68],[.24,.25],[.55,.08],[1,0]])glow.addColorStop(k,'rgba(255,255,255,'+a+')')
ac.fillStyle=glow;ac.fillRect(0,0,128,128)
const auraMap=new T.CanvasTexture(aura)
function gleam(g,x,y,z,size){
const m=new T.Sprite(new T.SpriteMaterial({map:auraMap,color:0xffad47,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
m.scale.setScalar(size);m.position.set(x,y,z);g.add(m)}

const skyMap=new T.TextureLoader().load('sky.jpg')
skyMap.wrapS=T.RepeatWrapping
// An offscreen mirrored camera isolates the ships for wave-distorted reflections.
const reflected=new T.PerspectiveCamera(),mirror=new T.WebGLRenderTarget(512,288)
const storm={value:0},heat={value:new V()},burn={value:0}
const tracks=[],ripples=[],trackCanvas=document.createElement('canvas')
trackCanvas.width=trackCanvas.height=512
const ink=trackCanvas.getContext('2d'),historyMap=new T.CanvasTexture(trackCanvas)
historyMap.generateMipmaps=false;historyMap.minFilter=T.LinearFilter
function trace(o,dt){
let x=o.position.x+5.4*sin(o.rotation.y),z=o.position.z+5.4*cos(o.rotation.y)
let a=o.userData.lastWake
if(!a||Math.hypot(x-a.x,z-a.z)>.72){
let q={x,z,yaw:o.rotation.y,born:time.value}
o.userData.lastWake=q;tracks.push(q)
}}
function wash(dt){
const now=time.value
ink.setTransform(1,0,0,1,0,0);ink.fillStyle='#000';ink.fillRect(0,0,512,512)
ink.setTransform(4,0,0,4,256-4*hero.position.x,256-4*hero.position.z)
ink.globalCompositeOperation='lighter'
while(tracks.length&&now-tracks[0].born>10)tracks.shift()
for(let a of tracks){
let life=now-a.born
ink.fillStyle='rgba(255,0,0,'+(.31*Math.exp(-life*.44))+')'
ink.beginPath();ink.ellipse(a.x,a.z,2.5+life*.83,1.85,-a.yaw,0,pi*2);ink.fill()
for(let d of [-1,1]){
let w=d*(2.3+life*1.36)
ink.beginPath();ink.ellipse(a.x+cos(a.yaw)*w,a.z-sin(a.yaw)*w,1.1+life*.36,2,-a.yaw,0,pi*2);ink.fill()}}
while(ripples.length&&now-ripples[0].born>3.5)ripples.shift()
for(let a of ripples){
let life=now-a.born
ink.beginPath();ink.lineWidth=1.15+life*.23;ink.arc(a.x,a.z,life*3.66+.2,0,pi*2)
ink.strokeStyle='rgba(0,255,0,'+Math.pow(1-life/3.5,1.4)+')';ink.stroke()}
ink.globalCompositeOperation='source-over';historyMap.needsUpdate=true
storm.value+=((level===2?(phase==="combat"?1:.5):level===3?.24:0)-storm.value)*(1-Math.exp(-dt*.72))
ambient.intensity=1.36-.38*storm.value
sun.intensity=2.35-1.59*storm.value
const fire=foes.find(e=>!e.boss&&e.hp<e.max)||debris.find(e=>e.section&&!e.mast&&e.age<2)
if(fire){
blaze.position.copy((fire.o||fire.m).position);blaze.position.y+=3.9
blaze.intensity=123+45*sin(now*19)+14*cos(now*23)
}else blaze.intensity=0
deckLight.position.set(0,4.46,6.54).applyQuaternion(hero.quaternion).add(hero.position)
deckLight.intensity=9+sin(now*8)+storm.value*6
sun.target.position.copy(hero.position)
sun.position.copy(hero.position).add(lightOffset)
scene.fog.color.set(0xc6b9a9).lerp(new T.Color(0x758696),storm.value)
const hot=flash.intensity>blaze.intensity*.32?flash:blaze
heat.value.copy(hot.position);burn.value=Math.min(1,hot.intensity/(hot===blaze?250:85))
}
const fleet=Array.from({length:4},()=>new V(1e5,1e5,0))
const boat={value:new V},time={value:0},glsl=`
uniform float t,storm,burn,underway;
uniform vec3 heat;
uniform sampler2D mirrorTex,washMap;
uniform mat4 mirrorVP;
uniform vec3 boat;
uniform vec3 ships[4];
uniform sampler2D skyMap;
varying vec3 p;
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 q){float v=0.,a=.5;for(int i=0;i<5;i++){v+=noise(q)*a;q=mat2(1.6,1.2,-1.2,1.6)*q+12.;a*=.52;}return v;}
vec3 light=normalize(vec3(.044,.132,-1.));
vec3 clouds(vec3 d){
float r=distance(d,light);
vec2 uv=vec2(.703+atan(d.x,-d.z)*.159155,asin(clamp(d.y,0.,1.))*.71+.018);
vec3 c=textureLod(skyMap,uv,0.6).rgb;
c=pow(c,vec3(1.72))*vec3(.82,.91,.98);
c=mix(c,c*vec3(.48,.62,.81),storm);
c=mix(c,vec3(.11,.17,.235),.36*smoothstep(.14,.52,d.y));
c=mix(c,vec3(.68,.61,.54),.54*exp(-d.y*11.));
c+=(1.-.89*storm)*vec3(1.,.69,.37)*(.24*exp(-3.4*r)+.4*exp(-12.*r)+.35*exp(-24.*r));
return mix(c,vec3(1.,.99,.91),(1.-.97*storm)*(1.-smoothstep(.019,.027,r)));
}
`
function shader(geo,vert,frag){let m=new T.Mesh(geo,new T.ShaderMaterial({uniforms:{t:time,boat,storm,burn,underway:{value:1},heat,mirrorVP:{value:new T.Matrix4()},mirrorTex:{value:mirror.texture},washMap:{value:historyMap},ships:{value:fleet},skyMap:{value:skyMap}},side:T.DoubleSide,vertexShader:glsl+vert,fragmentShader:glsl+frag}));scene.add(m);return m}
const sky=shader(new T.SphereGeometry(770,48,32),`void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,`
void main(){vec3 d=normalize(p);d.y=max(0.,d.y);vec3 col=clouds(d);
vec2 delta=d.xy-light.xy;
float ray=atan(delta.x,-delta.y);
float fade=(1.-smoothstep(.04,.52,length(delta)))*smoothstep(-.05,.095,-delta.y)*max(0.,-d.z);
float beams=noise(vec2(ray*10.,t*.032))*.6+noise(vec2(ray*28.,t*.021))*.4;
col+=vec3(1.,.8,.5)*fade*(beams-.19)*.113*(1.-storm);
float layer=fb(vec2(d.x*3.+t*.009,d.y*14.+d.z));
float veil=smoothstep(.40,.70,layer)*smoothstep(.01,.19,d.y);
col=mix(col,vec3(.115,.155,.215),veil*(.24+.71*storm)*smoothstep(.015,.18,length(delta)));
col=mix(col,vec3(.16,.22,.29),.4*storm);
col+=vec3(1.,.85,.57)*.39*exp(-length(d-light)*15.)*(1.-storm);
gl_FragColor=vec4(col,1.);}`)
const sea=shader(new T.PlaneGeometry(860,860,320,320).rotateX(-pi/2),`
varying vec2 slope;
void wave(vec2 q,float h,float f){
float a=dot(p.xz,q)+f*t+.64*sin(dot(p.xz,q.yx)*.61+t*f*.29);
float s=sin(a);
p.y+=h*(s+.24*s*s-.12);
vec2 grad=q+.3904*q.yx*cos(dot(p.xz,q.yx)*.61+t*f*.29);
slope+=grad*h*cos(a)*(1.+.48*s);
}
void main(){
vec3 v=position;v.xz*=.077+abs(v.xz)*.002;
p=(modelMatrix*vec4(v,1.)).xyz;slope=vec2(0.);
wave(vec2(.15,-.115),.34,1.13);
wave(vec2(.29,.21),.62,1.46);
wave(vec2(-.18,.52),.38,-1.77);
wave(vec2(.56,.68),.185,2.12);
wave(vec2(-1.02,.67),.113,2.62);
wave(vec2(.42,1.49),.073,-2.91);
wave(vec2(-1.33,-1.61),.055,3.4);
wave(vec2(2.52,-.47),.041,3.71);
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,`
varying vec2 slope;
float foam=0.,shade=0.;
void trail(vec3 ship,float scale,float grain){
vec2 delta=p.xz-ship.xy;
if(dot(delta,delta)>2500.)return;
vec2 local=mat2(cos(ship.z),sin(ship.z),-sin(ship.z),cos(ship.z))*delta/scale;
float x=abs(local.x),z=local.y+7.;
shade=max(shade,1.-smoothstep(1.,5.,length(local*vec2(1.,.45))));
float edge=abs(x+grain*.9-.65-min(.56*z,1.48+.17*z));
float froth=1.-smoothstep(.04,1.22+.058*z,edge);
froth=max(froth,.81*(1.-smoothstep(.7,2.7+.114*z,x))*smoothstep(10.,14.,z));
foam=max(foam,smoothstep(1.045,1.67,grain+froth*.74+.14*noise(delta*4.8))*smoothstep(-.5,3.,z)*(1.-smoothstep(11.,20.,z)));
}
void main(){
vec3 eye=normalize(cameraPosition-p);float dist=distance(cameraPosition,p);
vec2 q=p.xz*vec2(.67,1.14);
vec2 drift=vec2(noise(q*.26+t*.23),noise(q.yx*.37-t*.34));
float w=fb(q*.81+drift*1.74+vec2(t*.33,-t*.56))+.48*fb(q*2.15+drift*3.1+t*.51);
float fine=w*min(.145,dist*.007);
vec2 dx=dFdx(p.xz),dy=dFdy(p.xz);
vec2 grad=vec2(dFdx(fine)*dy.y-dFdy(fine)*dx.y,dFdy(fine)*dx.x-dFdx(fine)*dy.x)/(dx.x*dy.y-dx.y*dy.x);
vec2 g=slope+grad*(1.-smoothstep(12.,85.,dist));
vec3 n=normalize(vec3(-g.x,1.,-g.y));
float fr=pow(1.-max(0.,dot(n,eye)),3.5);
vec3 refl=reflect(-eye,n);float s=max(0.,dot(refl,light));
float facing=max(0.,dot(eye.xz,-light.xz));
float crest=smoothstep(-.65,1.35,p.y+dot(g,light.xz)*.64);
vec3 water=mix(vec3(.011,.051,.084),vec3(.028,.39,.43),crest*crest);
water+=vec3(.05,.17,.16)*max(0.,p.y-.53)*facing;
vec3 env=clouds(normalize(vec3(refl.x,abs(refl.y)*.7+.015,refl.z)));
vec4 proj=mirrorVP*vec4(p.x,0.,p.z,1.);
vec2 uv=proj.xy/proj.w*.5+.5;
uv+=vec2(g.x*.034+g.y*.026,g.y*.077)*min(1.,33./dist);
vec4 reflection=texture2D(mirrorTex,uv);
float spec=reflection.a*smoothstep(.0,.04,min(min(uv.y,1.-uv.y),min(uv.x,1.-uv.x)));
env=mix(env,pow(max(reflection.rgb,vec3(0.)),vec3(.4545)),spec*.86);
vec3 col=mix(water,env,.115+fr*.61);
col*=1.-spec*.32;
col+=(1.-storm*.94)*(1.-spec)*vec3(1.,.86,.69)*(.36*pow(s,25.)+.82*pow(s,270.)+2.5*pow(s,1600.));
float grain=w+.16*noise(q*13.);
vec2 markUV=.5+(p.xz-boat.xy+(drift-.5)*2.9+g*.39)/128.;
vec2 marks=texture2D(washMap,markUV).rg*(1.-smoothstep(.43,.49,max(abs(markUV.x-.5),abs(markUV.y-.5))));
foam=smoothstep(.83,1.32,grain+marks.r*.56+marks.g*.63)*min(1.,4.*(marks.r+marks.g));
float filaments=abs(noise(q*.29+drift+vec2(.17*t,0.))-.52);
float lace=(1.-smoothstep(.01,.046,filaments))*smoothstep(.63,1.05,grain);
foam=max(foam,lace*.21);
if(underway>0.)trail(boat,1.,grain);
for(int i=0;i<4;i++)trail(ships[i],.75,grain);
col*=1.-shade*.68;
float cap=smoothstep(.77,1.48,p.y+.24*g.y);
foam=max(foam,cap*smoothstep(.65,1.19,grain+.26*(noise(q*5.4)-.5))*.85);
float bubbles=noise(q*5.8+drift*3.);
foam*=.49+.51*bubbles;
foam*=smoothstep(.38,.88,grain+.35*(bubbles-.38)+.12*noise(q*15.));
col=mix(col,vec3(.68,.81,.84)+vec3(.24,.17,.14)*w*.88,foam*.96);
col*=mix(vec3(1.),vec3(.56,.71,.79),storm);
vec3 l=heat-p;
col+=burn*vec3(1.,.44,.075)*(.7+3.*pow(max(0.,dot(normalize(l),refl)),7.))/(1.+dot(l,l)*.036);
col=mix(col,mix(vec3(.71,.64,.58),vec3(.41,.47,.52),storm),smoothstep(46.,270.,dist)*.86);
gl_FragColor=vec4(col,1.);}`)
function group(parent=scene){let g=new T.Group;parent.add(g);return g}
function mesh(g,geo,c,x=0,y=0,z=0){let o=new T.Mesh(geo,c.isMaterial?c:new T.MeshStandardMaterial({color:c,side:T.DoubleSide,flatShading:true}));g.add(o);o.position.set(x,y,z);return o}
function box(g,c,x,y,z,a,b,d){return mesh(g,new T.BoxGeometry(a,b,d),c,x,y,z)}
function rod(g,c,a,b,r=.035,r2=r){let v=new V(...a),u=new V(...b),m=mesh(g,new T.CylinderGeometry(r2,r,v.distanceTo(u),7),c);m.position.lerpVectors(v,u,.5);m.quaternion.setFromUnitVectors(new V(0,1,0),u.sub(v).normalize());return m}
function bake(g){let sets=new Map;for(let o of [...g.children]){if(o.name==='pennant')continue;o.updateMatrix();let k=o.material.map||o.material.userData.keep?o.material:o.material.color.getHex();if(!sets.has(k))sets.set(k,[]);sets.get(k).push(o.geometry.applyMatrix4(o.matrix));g.remove(o)}
for(let [k,arr] of sets)mesh(g,mergeGeometries(arr.map(a=>a.index?a.toNonIndexed():a)),k)}
let seed=55;function random(){seed=seed*16807%2147483647;return seed/2147483647}
let land=group()
for(let i=0;i<14;i++){let angle=i*.47+.36;if(i===12||i===13)continue
for(let j=-25;j<=25;j++){let a=angle+j*.009,r=135+random()*60,h=(26-Math.abs(j))*(.42+random()*.52)
let o=mesh(land,new T.DodecahedronGeometry(1,1),0x1d2836,sin(a)*r,-3,-cos(a)*r);o.scale.set(5+random()*7,h,9);o.rotation.z=random()*.6-.3}}
bake(land)
function fabric(color,logo,opacity=1){
let c=document.createElement('canvas');c.width=512;c.height=384;let ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,512,384)
for(let x=0;x<512;x+=32){let gr=ctx.createLinearGradient(x,0,x+32,0);gr.addColorStop(0,'#160e0a55');gr.addColorStop(.3,'#0000');gr.addColorStop(1,'#ffe3ad16');ctx.fillStyle=gr;ctx.fillRect(x,0,32,384)}
for(let i=0;i<32000;i++){ctx.fillStyle=random()>.5?'#33110022':'#ffddaa22';ctx.fillRect(random()*512,random()*384,2,3)}
ctx.strokeStyle='#b18344';ctx.lineWidth=5;ctx.strokeRect(8,7,496,370)
for(let i=0;i<340;i++){
let x=random()*512,y=random()*384,r=random()*56+6,gr=ctx.createRadialGradient(x,y,0,x,y,r)
gr.addColorStop(0,i%2?'#2b221a1c':'#fffbe50d');gr.addColorStop(1,'#ffffff00');ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,r*2,r*2)}
for(let y of [0,384]){
let gr=ctx.createLinearGradient(0,y,0,y?315:69);gr.addColorStop(0,'#211718ab');gr.addColorStop(1,'#21171800');ctx.fillStyle=gr;ctx.fillRect(0,y,512,y?-69:69)}
if(logo){ctx.globalAlpha=opacity;ctx.fillStyle=ctx.strokeStyle=opacity<1?'#262026':'#fff1ce';ctx.translate(256,186)
function circle(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
for(let d of [-1,1]){ctx.save();ctx.rotate(d*.62);ctx.lineWidth=19;ctx.beginPath();ctx.moveTo(-156,0);ctx.lineTo(156,0);ctx.stroke();for(let x of [-156,156])for(let y of [-10,10])circle(x,y,13);ctx.restore()}
circle(0,-25,93);ctx.fillRect(-58,15,116,73);for(let i=-2;i<=2;i++)ctx.fillRect(i*21-8,82,16,26)
ctx.fillStyle=color;for(let d of [-1,1]){ctx.save();ctx.rotate(-d*.24);circle(d*39,11,26);ctx.restore()}circle(0,35,10)}
let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
let mat=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffe6b8,emissiveIntensity:.3,side:T.DoubleSide})
mat.onBeforeCompile=shader=>{
shader.uniforms.wind=time
shader.vertexShader='uniform float wind;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
vec3 transformed=position;
float billow=sin(uv.x*3.14159)*sin(uv.y*3.14159);
transformed.z+=billow*(.13*sin(wind*2.+position.y*.7)+.031*sin(position.x*12.-wind*3.));
transformed.y+=.056*sin(wind*3.+position.x*3.)*(1.-uv.y);
`)}
return mat}
const dark=0x291617,gold=0xc29956,wood=0x653821,rope=0x21171b,linen=fabric('#e3dbbf'),black=fabric('#e6dec7',true,.36),red=fabric('#832026'),crimson=fabric('#982b32',true,.52),flag=fabric('#17293e',true)
function timber(base,rows){
let canvas=document.createElement('canvas');canvas.width=512;canvas.height=256
let ctx=canvas.getContext('2d');ctx.fillStyle=base;ctx.fillRect(0,0,512,256)
for(let i=0;i<rows;i++){
let y=256*i/rows
ctx.fillStyle='rgba(15,12,18,'+random()*.29+')';ctx.fillRect(0,y,512,256/rows)
ctx.fillStyle='#110e14aa';ctx.fillRect(0,y,512,3)
ctx.fillStyle='#ffc78655';ctx.fillRect(0,y+3,512,2)
for(let x of [7,504]){ctx.fillStyle='#cfac7a';ctx.fillRect(x,y+7,3,4)}
}
for(let i=0;i<4800;i++){ctx.fillStyle=random()>.5?'#00000023':'#ffd5a319';ctx.fillRect(random()*512,random()*256,random()*65,1)}
let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
return new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.76})}
let planks=timber('#693d2c',10),bulwark=timber('#29313a',4),deck=timber('#956340',16)
let lamp=new T.MeshBasicMaterial({color:0xffdf8d});lamp.userData.keep=true
function canvasSail(g,mat,corners,depth){
let a=corners.map(x=>new V(...x))
let geo=new T.PlaneGeometry(1,1,24,16),p=geo.attributes.position
for(let i=0;i<p.count;i++){let u=p.getX(i)+.5,v=p.getY(i)+.5
let q=a[0].clone().lerp(a[1],u).lerp(a[2].clone().lerp(a[3],u),v)
q.x+=sin(u*pi)*sin(v*pi)*depth
q.y+=.24*sin(u*pi)*(1-v)
q.z+=.035*sin(52*u)*sin(pi*v)
p.setXYZ(i,q.x,q.y,q.z)}
geo.computeVertexNormals();mesh(g,geo,mat)
for(let [i,j] of [[0,1],[0,2],[1,3],[2,3]])rod(g,rope,corners[i],corners[j],.03)}
function stern(g,enemy){
box(g,dark,0,1.8,6.74,3.69,2.56,.39)
for(let i=-8;i<=8;i++){
let x=i*.21,z=7.23-x*x*.082
box(g,i%2?wood:0x543128,x,1.1,z-.14,.21,1.52,.19)
box(g,lamp,x,2.43,z,.2,.68,.1)
box(g,dark,x+.10,2.42,z+.07,.034,.8,.09)
for(let y of [2.23,2.45,2.67])box(g,dark,x,y,z+.06,.23,.029,.06)
for(let y of [.63,1.02,1.77,1.92,2.01,2.84,3.03,3.37]){
box(g,y===1.92||y===2.84?dark:gold,x,y,z+.09,.24,y===2.84?.16:.066,.15)}
box(g,dark,x,3.17,z+.04,.066,.41,.1)
}
for(let d of [-1,1]){
let x=d*1.74
for(let y of [1.3,1.52,1.71])rod(g,gold,[0,.63,7.33],[d*(y-.21),y,7.17],.052)
rod(g,gold,[x,2,7.02],[x,3.63,7.02],.075)
rod(g,lamp,[x,3.65,7],[x,4.12,7],.14,.2)
rod(g,gold,[x,4.12,7],[x,4.32,7],.23,.04)
for(let j=0;j<4;j++)rod(g,dark,[x+.14*sin(j*1.57),3.6,7+.14*cos(j*1.57)],[x+.2*sin(j*1.57),4.13,7+.2*cos(j*1.57)],.02)
}
box(g,wood,0,-.19,7.24,.39,3.43,.57)
for(let y of [.62,1.02,1.42])box(g,dark,0,y,7.5,.45,.105,.2)
rod(g,gold,[0,1.34,7.54],[0,1.34,7.69],.41,.34)
rod(g,dark,[0,1.34,7.69],[0,1.34,7.73],.29)
for(let i=0;i<8;i++)rod(g,gold,[0,1.34,7.74],[.29*sin(i*pi/4),1.34+.29*cos(i*pi/4),7.74],.032)
if(enemy)return
for(let i=0;i<14;i++){
let z=-5.5+i*.86,x=(i%3===1?-1:1)*(1.1+random()*.57),y=2+Math.max(0,(z-2)*.21,(-z-3)*.12)
for(let d of [-1,1]){
rod(g,dark,[x+.1*d,y,z],[x+.06*d,y+.37,z],.067)
rod(g,0x234967,[x+.13*d,y+.64,z],[x+.21*d,y+.43,z-.09],.061)}
rod(g,0x24567d,[x,y+.32,z],[x,y+.69,z],.115,.178)
rod(g,0xe8c497,[x,y+.63,z],[x,y+.87,z],.1,.119)
rod(g,i%3?0x9c3322:dark,[x,y+.81,z],[x,y+.95,z],.17,.09)
rod(g,0xe8dab7,[x,y+.39,z],[x,y+.45,z],.15)}
for(let i=0;i<9;i++){
let x=(i%2?1:-1)*.65,z=i-4
rod(g,wood,[x,2,z],[x,2.62,z],.31)
for(let y of [2.15,2.53])rod(g,dark,[x,y,z],[x,y+.05,z],.32)}
}

function ship(enemy,cutter=false){
let g=group(),sections=[[-8,0,1],[-6,1.55,.35],[-3,2.12,0],[2,2.18,0],[5,1.99,.57],[6.9,1.84,1.05]]
const body=g
function segment(name,z){if(!enemy)return body
let piece=group(body);piece.name=name;piece.userData.pivot=z;return piece}
const bow=segment("bow",-5),middle=segment("waist",0),aft=segment("stern",4.6)
function hull(z){return z<-3?bow:z<2?middle:aft}
function panel(a,b,c,d,col){let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));geo.computeVertexNormals();geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));mesh(g,geo,col)}
for(let i=1;i<sections.length;i++){
let [z,w,h]=sections[i-1],[Z,W,H]=sections[i]
g=hull(z)
let point=(side,y,end=0)=>[side*(end?W:w)*(y<0?.51:1),y+(end?H:h),end?Z:z]
panel(point(-1,2),point(1,2),point(1,2,1),point(-1,2,1),deck)
for(let d of [-1,1]){
let last=-3
for(let [y,col] of [[.51,planks],[.61,gold],[1.46,bulwark],[1.55,gold],[1.97,planks],[2.05,dark],[2.12,gold]]){
if(y===.51||y===1.46||y===1.97)rod(g,dark,point(d,y),point(d,y,1),.082)
panel(point(d,last),point(d,last,1),point(d,y,1),point(d,y),col);last=y}
rod(g,gold,point(d,2.55),point(d,2.55,1),.05)
for(let j=0;j<9;j++){let f=j/9;rod(g,dark,[d*(w+(W-w)*f),2+h+(H-h)*f,z+(Z-z)*f],[d*(w+(W-w)*f),2.55+h+(H-h)*f,z+(Z-z)*f],.045)}
}}
g=aft
panel([-1.84,1.56,6.91],[1.84,1.56,6.91],[.93,-1.95,6.91],[-.93,-1.95,6.91],planks)
for(let y of [-.86,-.49,-.12,.21,.46]){
let x=1.445+y*.253
rod(g,dark,[-x,y,6.955],[x,y,6.955],.046)}
stern(g,enemy)
for(let d of [-1,1]){
for(let i=0;i<9;i++){
let z=-4+i*1.1,x=d*(2.16-Math.max(0,Math.abs(z)-2)*.052),y=1.06+Math.max(0,z-2)*.175
g=hull(z)
box(g,dark,x,y,z,.18,.59,.64)
box(g,wood,x+d*.12,y+.36,z,.43,.085,.63).rotation.z=d*.3
rod(g,0x34353b,[x,y,z],[x+d*.63,y,z],.194,.167)
rod(g,0x12131b,[x+d*.63,y,z],[x+d*.675,y,z],.122)
}
for(let z of [-4,0,4.6]){
g=hull(z)
box(g,dark,d*2.06,2.04,z,.56,.11,2.2)
for(let j=-2;j<=2;j++)rod(g,gold,[d*2,1.41,z+j*.44],[d*2.29,2.14,z+j*.44],.037)
}}
g=bow
rod(g,wood,[0,2,-6],[0,4.2,-11],.18,.08)
for(let [z,h,w] of (cutter?[[-3,10,5],[1.8,12,6]]:[[-4,12,7.4],[0,15,8.6],[4.6,10.4,5]])){
g=segment("mast",z)
rod(g,wood,[0,2,z],[0,h+1.04,z],.21,.085)
rod(g,dark,[0,h-2.2,z],[0,h-1.8,z],.35,.62)
for(let d of [-1,1]){
for(let j=-2;j<=2;j++)rod(g,rope,[0,h-2,z],[d*1.96,2.1,z+j*.63],.022)
for(let j=1;j<=14;j++){let t=j*.045;rod(g,rope,[d*1.96*(1-t),2.1+(h-4.1)*t,z-1.26*(1-t)],[d*1.96*(1-t),2.1+(h-4.1)*t,z+1.26*(1-t)],.016)}}
for(let i=0;i<8;i++){
let x=.56*sin(i*pi/4),a=.56*cos(i*pi/4)
rod(g,dark,[x,h-1.9,z+a],[x,h-1.35,z+a],.035)
rod(g,dark,[x,h-1.35,z+a],[a*.707+x*.707,h-1.35,z+a*.707-x*.707],.037)}
if(cutter){
canvasSail(g,z>0?crimson:red,[[0,3,z],[0,3,z+5.9],[0,h-.7,z],[0,4,z+5.9]],1.4)
}else if(z>4){
canvasSail(g,enemy?red:linen,[[0,4,z],[0,3.4,10],[0,9.4,z],[0,8.4,10]],1.3)
rod(g,wood,[0,9.4,z],[0,8.4,10],.08)
}else{
let bottom=3.6
for(let j=0;j<3;j++){
let top=bottom+(h-3.6)*[.415,.305,.22][j],width=w*(1-j*.19)
rod(g,dark,[-width*.56,top,z+.82],[width*.56,top,z-.82],.082)
let geo=new T.PlaneGeometry(1,1,24,14),pos=geo.attributes.position
for(let i=0;i<pos.count;i++){let u=pos.getX(i),v=pos.getY(i)+.5
pos.setXYZ(i,width*u*(1-.09*v),bottom+(top-bottom)*v+.36*(1-v)*(1-4*u*u),z-u*1.64-sin(v*pi)*(.98-j*.22)-.28*(1-4*u*u)+.034*sin(80*u))}
geo.computeVertexNormals();mesh(g,geo,enemy?red:z===0&&j===0?black:linen)
for(let d of [-1,1])rod(g,rope,[d*width*.55,top,z-d*.82],[0,h+.48,z],.021)
for(let d of [-1,1]){
rod(g,rope,[d*width*.53,top,z-d*.8],[-d*width*.44,bottom,z+d*.75],.014)
rod(g,rope,[d*width*.53,top,z-d*.8],[d*1.7,2.42,z+2.4],.018)}
bottom=top+.17}
}
let banner=new T.PlaneGeometry(1,1,12,3),p=banner.attributes.position
for(let i=0;i<p.count;i++){let u=p.getX(i)+.5;p.setXYZ(i,-3*u,h+.48+p.getY(i)*1.06-.23*u,z+.33*sin(9*u)+u)}
banner.userData.mast=z;banner.computeVertexNormals();let pennant=mesh(g,banner,enemy?red:flag)
pennant.name="pennant"
}
g=bow
canvasSail(g,enemy?red:linen,[[0,4.1,-10.8],[0,3.4,-4],[0,4.3,-10.8],[0,cutter?9.7:11.4,-4]],1.1)
g=segment("stays",0)
if(!cutter)for(let a of [[-11,4, -4,12],[-4,12,0,15],[0,15,4.6,10.4],[4.6,10.4,7,3]])rod(g,rope,[0,a[1],a[0]],[0,a[3],a[2]],.032)
if(enemy){
for(let piece of body.children)bake(piece)
}else bake(body)
scene.remove(body);return body}
const hero=ship(false),brig=ship(true),sloop=ship(true,true);scene.add(hero)
hero.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true})
for(let d of [-1,1])gleam(hero,d*1.74,3.92,7.19,2.02)
gleam(hero,0,2.5,7.52,3.73)
const gulls=group(),wingGeo=new T.BufferGeometry()
wingGeo.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.83,.44,.05,1.58,.13,.37,0,0,.27,.83,.44,.21],3))
wingGeo.setIndex([0,1,3,1,4,3,1,2,4])
let feather=new T.MeshBasicMaterial({color:0x302833,side:T.DoubleSide})
for(let i=0;i<13;i++){
let bird=group(gulls)
for(let d of [-1,1])mesh(bird,wingGeo,feather).scale.x=d
bird.position.set(random()*27-10,random()*5+13,-random()*18-77)
bird.scale.setScalar(.32+random()*.36)}
function view(yaw=0){
let t=time.value
gulls.position.copy(hero.position)
gulls.position.x+=Math.sin(.074*t)*37-8
gulls.children.forEach((b,i)=>{b.rotation.y=sin(i+t*.44);b.children.forEach(m=>m.rotation.z=m.scale.x*.61*sin(3*i+t*5.3))})
let l=(cam.aspect<1?46:31)+(cd[2]>8?1.8*sin((cd[2]-8)*pi/3):0)
cam.position.set(hero.position.x+l*sin(yaw+(cam.aspect<1?.33:.65)),9.68+.13*sin(t*1.3),hero.position.z+l*cos(yaw+(cam.aspect<1?.33:.65)))
cam.rotation.order='YXZ';cam.rotation.y=yaw+(cam.aspect<1?.225:.39);cam.rotation.x=-.119+.003*sin(t*.85)
if(phase==='departure')departureShot()
sky.position.copy(cam.position);sea.position.set(Math.round(cam.position.x),0,Math.round(cam.position.z));land.position.copy(hero.position)
fleet.forEach((v,i)=>{const e=foes[i];if(!e&&escorts[i]?.vessel.visible){let a=escorts[i].vessel;v.set(a.position.x,a.position.z,a.rotation.y)}
else if(!e||e.boss)v.set(1e5,1e5,0);else v.set(e.o.position.x,e.o.position.z,e.o.rotation.y)})
reflected.copy(cam)
reflected.position.y*=-1;reflected.rotation.x*=-1
reflected.updateMatrixWorld()
sea.material.uniforms.mirrorVP.value.multiplyMatrices(reflected.projectionMatrix,reflected.matrixWorldInverse)
sky.visible=sea.visible=particles.visible=land.visible=gulls.visible=false
renderer.shadowMap.needsUpdate=true
renderer.setRenderTarget(mirror)
renderer.setClearColor(0x000000,0);renderer.render(scene,reflected)
renderer.setRenderTarget(null)
sky.visible=sea.visible=particles.visible=land.visible=gulls.visible=true
renderer.render(scene,cam)}
$('spokes').innerHTML=Array.from({length:8},(_,i)=>'<path transform="rotate('+i*45+')" d="M0 8V32m0 0v5" stroke-width="4"/>').join('')
let focus=0,taps={},angle=0,orbit=0,speed=12,hp=100,level=1,sunk=0,foes=[],fx=[],shots=[],keys={},cd=[0,0,0],running=false,paused=false,muted=false,audio,notice=0,shake=0,delay=0,drag=null,grip=0
const actions=[...document.querySelectorAll('#action button')],labels=['Q','SPACE','E']
function tell(s){$('tip').textContent=s;notice=2}
function boom(vol=1){
if(!audio||muted)return
let n=audio.sampleRate,b=audio.createBuffer(1,n,n),a=b.getChannelData(0)
for(let i=0;i<n;i++)a[i]=(rand()-.5)*Math.exp(-6*i/n)
let src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
src.buffer=b;filter.frequency.value=390;filter.frequency.exponentialRampToValueAtTime(52,audio.currentTime+.7);gain.gain.value=vol*3
src.connect(filter).connect(gain).connect(audio.destination);src.start()}
function kraken(){
let g=group()
let skin=new T.ShaderMaterial({uniforms:{t:time},vertexShader:`
varying vec3 N,p,v;
void main(){N=normalMatrix*normal;v=position;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:glsl+`
varying vec3 N,v;
void main(){
vec3 e=normalize(cameraPosition-p);
vec2 q=vec2(v.x+v.z*.38,v.y+v.z*.66);
float b=fb(q*2.6)+.38*fb(q*12.);
vec3 n=normalize(N+.25*vec3(b-.68,noise(q*8.)-.5,0.));
float rim=pow(1.-abs(n.z),2.);
float bright=max(0.,dot(n,vec3(.55,.63,.51)));
float glint=pow(max(0.,dot(n,normalize(vec3(.56,.55,.95)))),39.);
vec3 c=mix(vec3(.036,.061,.117),vec3(.36,.21,.32),b*.83);
c+=vec3(.41,.6,.72)*(.43*bright*bright+rim*.84)+vec3(1.,.81,.6)*glint*.75;
c+=vec3(.76,.46,.16)*smoothstep(.97,1.1,b);
gl_FragColor=vec4(c,1.);}`})
skin.userData.keep=true
function ball(g,c,x,y,z,a,b,d,tilt=0){
let o=mesh(g,new T.SphereGeometry(1,18,14),c,x,y,z);o.scale.set(a,b,d);o.rotation.z=tilt}
function tentacle(parent,points,radius,material,suckers=false){
let path=new T.CatmullRomCurve3(points.map(a=>new V(...a)))
let geo=new T.TubeGeometry(path,48,1,14,false),pos=geo.attributes.position
for(let i=0;i<=48;i++){
let u=i/48,center=path.getPointAt(u),r=radius*(.027+.98*Math.pow(1-u,.74))*(1+.035*sin(u*100))
for(let j=0;j<=14;j++){
let ix=i*15+j,v=new V().fromBufferAttribute(pos,ix).sub(center).multiplyScalar(r).add(center)
pos.setXYZ(ix,v.x,v.y,v.z)}
if(suckers&&i%2===0&&i>6&&i<46){
let tangent=path.getTangentAt(u),dir=new V(0,0,1)
dir.addScaledVector(tangent,-tangent.z).normalize()
let v=center.clone().addScaledVector(dir,r*.95)
let o=mesh(parent,new T.TorusGeometry(.34*r,.09*r,6,13),0xd6a596,v.x,v.y,v.z)
o.quaternion.setFromUnitVectors(new V(0,0,1),dir)
let cup=mesh(parent,new T.CircleGeometry(.33*r,12),0x612e46,v.x,v.y,v.z);cup.quaternion.copy(o.quaternion)
}}
geo.computeVertexNormals();mesh(parent,geo,material)}
ball(g,skin,0,5.9,0,8,9.4,7)
for(let d of [-1,1]){
for(let j=0;j<6;j++){
let x=d*(j+.5)
tentacle(g,[[x*.65,7.9,6.7],[x,10,6.4-j*.38],[x*.97,13.9-j*.25,4.3],[x*.62,15.43-j*.24,0],[x*.85,12,-4]],.76,skin)}
ball(g,0x130e20,d*3.6,7,6,2.47,1.58,1.46,d*.3)
ball(g,lamp,d*3.65,7.07,6.56,1.83,1,1.22,d*.34)
ball(g,0x441305,d*3.6,7.04,7.72,.22,.94,.18)
for(let i=0;i<3;i++){
let h=i*.6
tentacle(g,[[d*.12,7.2+h,7],[d*2.4,7.55+h,7.48],[d*5,8.63+h,6.66],[d*8.45,10.64+h,1.65]],.79-i*.1,skin)}
for(let j=0;j<5;j++){
let x=d*(j+1)
tentacle(g,[[x*.86,6.4,6.6],[x,5,8.2-j*.48],[x*1.37,2.4,9-j*.25],[x*1.67,-.45,11.5-j*.52],[x*2.6,-2,12]],1.01,skin)}
for(let i=0;i<20;i++){
let x=1+random()*5.8,y=8+random()*5.7
let z=7*Math.sqrt(Math.max(.02,1-(x/8)**2-((y-6)/9.4)**2))
if(z>1.1)ball(g,skin,x*d,y,z,.36,.45,.39)}}
bake(g)
for(let d of [-1,1])gleam(g,d*3.65,7.1,7.77,6)
for(let j=0;j<10;j++){
let arm=group(g),d=j%2?1:-1,k=Math.floor(j/2),x=8+k*3.3,z=9-k*4.6,h=[9,13,20,11,15][k]+(j%2?2:-2)
tentacle(arm,[[d*4,-5,z],[d*(x+1),-1,z],[d*(x+2),h*.55,z+2],[d*x,h,z],[d*(x-4),h-1,z+1],[d*(x-4.6),h-4,z+3.6],[d*(x-2.6),h-5,z+5]],2.72,skin,true)
bake(arm);arm.userData.arm=j}
return g}
// Departure is a real-time camera sequence in the same world as the voyage.
const duration=13, departure=76, escorts=[], shores=[], pickups=[]
let phase='departure',clock=0,legOrigin=new V(),bearing=0,contact=new V(),helm=false,clearance=0
const seaNames=['','Red Corsairs','Storm Fleet','Kraken waters']
const clamp01=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp01(x);return x*x*(3-2*x)}
function island(x,z,r,port=false){
const isle=group(),stone=0x49484a,sand=0xd3aa72
isle.position.set(x,0,z)
for(let j=0;j<28;j++){
let a=j*2.4,w=r*(.38+random()*.42)
let rock=mesh(isle,new T.DodecahedronGeometry(1,0),j%4?stone:sand,w*sin(a),-.68,w*cos(a))
rock.scale.set(r*.35,1.5+random()*3.1,r*.34);rock.rotation.y=a}
rod(isle,sand,[0,-3,0],[0,2.9,0],r*1.04,r*.8)
rod(isle,0x52633c,[0,2.85,0],[0,3.24,0],r*.8,r*.69)
for(let i=0;i<10;i++){
let a=i*2.38,u=r*.6*sin(a),v=r*.6*cos(a),h=6+random()*4
rod(isle,wood,[u,2,v],[u+.7,h,v],.25,.12)
for(let k=0;k<7;k++){
let f=k*2*pi/7+a
let leaf=mesh(isle,new T.OctahedronGeometry(1),k%2?0x416032:0x617c3b,u+.7+sin(f)*1.5,h-.2,v+cos(f)*1.5)
leaf.scale.set(.6,.24,2.1);leaf.rotation.set(.27,f,0,'YXZ')}}
if(port){
for(let j=0;j<7;j++){
let u=6*cos(j*.9),v=6*sin(j*.9)
box(isle,0xcda26d,u,4.55,v,3.6,3.1,3.6)
let roof=mesh(isle,new T.ConeGeometry(3.3,2.35,4),0x81341f,u,7.17,v);roof.rotation.y=pi/4
for(let d of [-1,1])box(isle,lamp,u+1.81*d,4.7,v,.1,.94,.8)}
rod(isle,0xe3cda1,[0,3,0],[0,16,0],3.35,1.8)
rod(isle,0x8d3925,[0,10,0],[0,12.5,0],2.56,2.28)
rod(isle,dark,[0,15.95,0],[0,16.58,0],2.62)
rod(isle,lamp,[0,16.6,0],[0,19.2,0],1.53)
for(let j=0;j<8;j++)rod(isle,dark,[1.53*sin(j*pi/4),16,1.53*cos(j*pi/4)],[1.53*sin(j*pi/4),19.2,1.53*cos(j*pi/4)],.087)
rod(isle,0x492d24,[0,19.2,0],[0,21.33,0],2.18,.1)
for(let j=0;j<14;j++){
box(isle,wood,Math.sign(-x)*(r+j*.56-1),1.66,0,.52,.22,3)
if(j%3===0)for(let d of [-1,1])rod(isle,dark,[Math.sign(-x)*(r+j*.56-1),-2,d*1.36],[Math.sign(-x)*(r+j*.56-1),2.55,d*1.36],.16)}
}
bake(isle)
if(port)gleam(isle,0,18,1.6,11)
shores.push({isle,r:r+(port?9:4)})
return isle}
island(-41,43,14,true);island(48,68,16,true)
const firstCay=island(53,-78,11)
shores.push({isle:firstCay.clone(),r:15})
scene.add(shores[3].isle);shores[3].isle.position.set(-81,0,-129)
const cays=[]
for(let j=0;j<9;j++){
let isle=firstCay.clone();scene.add(isle);cays.push(isle);shores.push({isle,r:15})}
const chest=group()
box(chest,wood,0,.56,0,2.35,1.45,1.46)
for(let x of [-.83,.83])box(chest,gold,x,.56,0,.18,1.53,1.56)
box(chest,gold,0,.65,0,2.42,.14,1.54);bake(chest);gleam(chest,0,1.7,0,4)
scene.remove(chest)
for(let j=0;j<9;j++){let o=chest.clone();scene.add(o);pickups.push(o)}
const salvaged=new Set()
function chart(){
const pos=hero.position
let i=0
for(let x=Math.round(pos.x/290)-1;x<=Math.round(pos.x/290)+1;x++)
for(let z=Math.round(pos.z/290)-1;z<=Math.round(pos.z/290)+1;z++){
let isle=cays[i],o=pickups[i++],id=x+','+z
let a=x*132.7+z*81.3
isle.position.set(x*290+89*cos(a),0,z*290+73*sin(a))
isle.visible=!!(x||z)&&isle.position.distanceTo(pos)<240
o.position.set(isle.position.x-26,o.position.y,isle.position.z+9)
if(!x&&!z)o.position.set(2,o.position.y,-80)
o.userData.id=id;o.visible=!salvaged.has(id)&&o.position.distanceTo(pos)<145
if(!o.visible)continue
o.position.y=swell(o.position.x,o.position.z,time.value)+.28;o.rotation.y=time.value*.53
if(phase==='sailing'&&o.position.distanceTo(pos)<8){
salvaged.add(id);o.visible=false;hp=Math.min(100,hp+18);cd[0]=cd[2]=0
tell('Salvage collected • Repairs and boost ready')}}
for(let {isle,r} of shores){
if(!isle.visible)continue
let dx=pos.x-isle.position.x,dz=pos.z-isle.position.z,d=Math.hypot(dx,dz)
if(d<r+6&&phase!=='departure'){
let push=(r+6-d)/(d||1);pos.x+=push*dx;pos.z+=push*dz
if(d<r+5.93)tell('Shallows • Steer away from shore')}}
}
for(let side of [-1,1]){
let vessel=hero.clone()
vessel.scale.setScalar(.72);vessel.traverse(m=>{m.castShadow=false;m.receiveShadow=false})
scene.add(vessel);escorts.push({vessel,side})}
function convoy(dt){
for(let {vessel,side} of escorts){
let travel=clamp01(clock/duration)
let spread=Math.max(0,clock-duration)
vessel.position.set(side*(14+4*travel+spread*6),0,departure*(1-travel)-13-side*5-spread*4)
floatShip(vessel,side*(-.08-.88*ease(spread/3)),time.value,0,dt)
vessel.visible=spread<32&&vessel.position.distanceTo(hero.position)<210
if(spread>=32)scene.remove(vessel)}}
function departureShot(){
let t=clock,wide=cam.aspect>=1,zoom=wide?1:1.52
let pos=hero.position,look=new V(),offset=new V()
if(t<4.5){
let u=t/4.5
offset.set((8-11*u)*zoom,14.5-6*u,wide?-(52-9*u):-(109-8*u))
look.set(0,4.6,-3)
}else if(t<8.65){
let u=(t-4.5)/4.15
offset.set(-31*zoom,6.8+2.6*u,(-3+21*u)*zoom)
look.set(0,5.9,-2)
}else{
let u=ease((t-8.65)/4.35),a=.98+((wide?.65:.33)-.98)*u
let l=zoom*44*(1-u)+(wide?31:46)*u
offset.set(l*sin(a),24-14.32*u,l*cos(a))
look.set(4*u,5.6,-4*u)}
cam.position.copy(pos).setY(0).add(offset)
cam.lookAt(look.x+pos.x,look.y,look.z+pos.z)
if(t>10.5){
let u=ease((t-10.5)/2.5)
cam.rotation.y+=((wide?.39:.225)-cam.rotation.y)*u
cam.rotation.x+=(-.119-cam.rotation.x)*u}
$('legend').style.opacity=String(ease((t-.12)/.9)*(1-ease((t-3.25)/1.22)))
$('cinema').style.opacity=String(1-ease((t-duration+.9)/.9))
}
function sail(){
phase='sailing';clock=duration;hero.position.set(0,0,0);speed=0;tracks.length=0;parts.length=0
$('cinema').hidden=true;$('hud').hidden=false
$('tip').textContent='';notice=0
beginLeg()
showTitle()
}
// Title card (Monday check, 28 Dec 2026): after the departure the ship waits under a small title menu with
// Set sail, Back to arcade (on the arcade's addresses only) and the full screen button at the top right.
const ARCADE=['phil526.github.io','trocaderoarcade.com','www.trocaderoarcade.com'].includes(location.hostname)||/[?&]arcade\b/.test(location.search)
const goArcade=()=>setTimeout(()=>{location.href=(/trocaderoarcade\.com$/.test(location.hostname) ? location.origin + '/' : 'https://www.trocaderoarcade.com/')},200)
let titleUp=false
for(const id of ['toArcade','menuArcade'])$(id).hidden=!ARCADE
$('toArcade').onclick=$('menuArcade').onclick=goArcade
$('setSail').onclick=()=>hideTitle()
function showTitle(){if(titleUp)return;titleUp=true;keys={};taps={};$('hud').hidden=true;$('title').hidden=false;$('setSail').focus()}
function hideTitle(){if(!titleUp)return;titleUp=false;$('title').hidden=true;$('hud').hidden=false;helmPad.block=true}
function titleButtons(){return [...$('title').querySelectorAll('button')].filter(b=>!b.hidden)}
function titleMove(d){const b=titleButtons(),i=b.indexOf(document.activeElement);b[(i<0?0:i+d+b.length)%b.length].focus()}
function titleChoose(){const b=titleButtons();(b.includes(document.activeElement)?document.activeElement:b[0]).click()}
globalThis.FSB?.when(()=>titleUp)
function beginLeg(){
phase='sailing';legOrigin.copy(hero.position);bearing=angle
$('boss').hidden=true;$('wave').textContent='0'+level
$('route').hidden=false
}
function patrol(dt){
let forward=new V(-sin(bearing),0,-cos(bearing))
let right=new V(cos(bearing),0,-sin(bearing))
let offset=hero.position.clone().sub(legOrigin),span=460
let x=Math.round(offset.dot(right)/span),z=Math.floor(offset.dot(forward)/span)
if(offset.length()<36){x=0;z=0}
let dest=legOrigin.clone().addScaledVector(forward,(z+.5)*span).addScaledVector(right,x*span+19*sin(time.value*.09))
if(foes.length&&dest.distanceTo(contact)>120){
for(let e of foes){scene.remove(e.o);e.bar.remove()}
foes=[]}
let shift=dest.clone().sub(contact);contact.copy(dest)
for(let e of foes)e.o.position.add(shift)
let d=hero.position.distanceTo(contact)
if(level<3&&!foes.length&&d<178)spawn()
let range=foes.length?Math.min(...foes.map(distance)):d
if(helm&&(range<78||((keys[' ']||taps[' ']||helmPad.fire)&&range<145&&foes.length))){
phase='combat';$('route').hidden=true
if(!foes.length)spawn()
tell(level===3?'The Kraken rises':seaNames[level]+' • Battle stations')
return}
let delta=(foes.length?foes.reduce((a,b)=>distance(a)<distance(b)?a:b).o.position:contact).clone().sub(hero.position),a=Math.atan2(-delta.x,-delta.z)-angle
let deg=Math.round(Math.atan2(sin(a),cos(a))*180/pi)
$('route').textContent=!helm?(helmPad.using?'Push the left stick forward to sail':'Take the helm  •  Press W or ▲ to sail'):(Math.abs(deg)<7?'◆ ':deg>0?'‹ ':'› ')+seaNames[level]+'  ·  '+Math.round(range)+' m'+(Math.abs(deg)<7?'  ·  Ahead':'  ·  '+Math.abs(deg)+'° '+(deg>0?'left':'right'))
if(range<145&&level<3&&clearance!==level){clearance=level;tell('Sails sighted • Close in or turn away')}
}

function spawn(){
$('wave').textContent='0'+level;$('boss').hidden=level!==3
let coords=level===1?[[0,0],[30,-25],[-34,-32]]:level===2?[[0,0],[29,-20],[-30,-17],[-10,-44]]:[[0,0]]
coords.forEach(([x,z],i)=>{
let boss=level===3,o=boss?kraken():(i===0||i===3?sloop:brig).clone();scene.add(o);o.position.copy(contact).add(new V(x,0,z).applyAxisAngle(new V(0,1,0),bearing))
o.rotation.y=bearing+(i%2?-1:1)*(i===0?1.38:1.11);o.scale.setScalar(boss?1:i===0?.84:.94)
let bar=document.createElement('div');bar.style.cssText='position:absolute;width:80px;transform:translate(-50%,-100%);text-align:center;color:#ffe1a0;font: bold 11px Arial;white-space:nowrap;letter-spacing:1px'
bar.innerHTML='<span></span><div style="margin:5px auto;border:1px solid #ffdf98;background:#321a18;height:6px"><div style="height:100%;background:#f25739"></div></div>'
$('hud').append(bar)
let max=boss?360:level===1?60:90;foes.push({o,bar,hp:max,max,boss,emerge:0,reload:3+i*1.3,dir:i%2?-1:1})})}
hero.position.z=departure
let orb=new T.IcosahedronGeometry(1,1),colors=[0xfff3a1,0xff8a19,0xff3b08,0x493b38,0x828181,0xbdecff].map(color=>new T.MeshBasicMaterial({color}))
// Billboards for foam plumes, black powder smoke, glowing splinters and flame.
const count=2900,parts=[],pg=new T.BufferGeometry(),attrs={}
for(let [key,n] of Object.entries({position:3,particle:4})){
attrs[key]=new T.BufferAttribute(new Float32Array(count*n),n).setUsage(T.DynamicDrawUsage)
pg.setAttribute(key,attrs[key])}
let particles=new T.Points(pg,new T.ShaderMaterial({
transparent:true,depthWrite:false,uniforms:{scale:{value:1}},
vertexShader:`uniform float scale;
attribute vec4 particle;varying vec4 info;
void main(){info=particle;vec4 mv=modelViewMatrix*vec4(position,1.);
gl_Position=projectionMatrix*mv;gl_PointSize=clamp(scale*info.x/-mv.z,1.,450.);}`,
fragmentShader:glsl+`
varying vec4 info;
void main(){
vec2 uv=gl_PointCoord-.5;
float r=length(uv)*2.,life=info.y,k=info.z;
if(r>1.)discard;
if(k==2.){gl_FragColor=vec4(1.,.68,.16,life*(1.-r*r));return;}
if(k==4.){gl_FragColor=vec4(1.,.64,.18,pow(1.-r,2.)*.65*life);return;}
float f=fb(uv*6.+info.w+vec2(0.,life*1.9));
float a=1.-smoothstep(.12,.99,r+(.53-f)*1.4);
vec3 col=vec3(.69,.82,.89)+f*.26;
if(k==1.)col=mix(vec3(.108,.099,.112),vec3(.66,.64,.635),f*.95-uv.y*.5);
if(k==3.)col=mix(vec3(1.,.21,.01),vec3(1.,1.,.82),smoothstep(.22,.84,f+life*.38-r*.4));
gl_FragColor=vec4(col,a*min(life*1.6,1.)*(k==0.?.63:1.));}`}))
particles.frustumCulled=false;particles.renderOrder=4;scene.add(particles)
function emit(pos,v,size,life,k){
if(parts.length<count)parts.push({pos:pos.clone(),v,size,life,total:life,k,seed:rand()*100})}
function burst(pos,size,water=false){
ripples.push({x:pos.x,z:pos.z,born:time.value})
if(!water){flash.position.copy(pos);flash.position.y+=2;flash.intensity=125*size;emit(pos,new V(),9*size,.5,4)}
for(let i=0;i<92;i++){
let k=water?0:i<18?1:i<46?3:2
let v=new V(rand()-.5,rand()*.82,rand()-.5).multiplyScalar(size*[11,4.6,13,6][k])
if(k===1)v.y+=2
let r=size*[1.16,2.55,.088,1.87][k]*(rand()+.5)
emit(pos,v,r,[.97,2.6,1.25,.84][k]*(.4+rand()*.65),k)}}
const flash=new T.PointLight(0xff8c32,0,18);scene.add(flash)
function swell(x,z,t){
let h=0
for(let [a,b,c,d] of [[.15,-.115,.34,1.13],[.29,.21,.62,1.46],[-.18,.52,.38,-1.77],[.56,.68,.185,2.12],[-1.02,.67,.113,2.62],[.42,1.49,.073,-2.91],[-1.33,-1.61,.055,3.4],[2.52,-.47,.041,3.71]]){
let s=sin(a*x+b*z+t*d+.64*sin((x*b+z*a)*.61+t*d*.29));h+=c*(s+.24*s*s-.12)}
return h}
function floatShip(o,yaw,t,lean,dt){
if(o!==hero||phase==='departure'||speed>0)trace(o,dt)
let {x,z}=o.position,s=sin(yaw),c=cos(yaw)
let fore=swell(x-6*s,z-6*c,t),aft=swell(x+6*s,z+6*c,t)
o.position.y=(fore+aft)*.32+.36*swell(x,z,t)-.37
o.rotation.set((fore-aft)*.082,yaw,.035*sin(t*1.4)+(swell(x+2*c,z-2*s,t)-swell(x-2*c,z+2*s,t))*.078+lean,'YXZ')
for(let i=0;i<dt*(o===hero&&speed===0?9:110);i++){
let d=rand()<.5?1:-1,w=(2+rand()*.52)*d*o.scale.x,l=(rand()*11-5.2)*o.scale.x
let a=x+w*c+l*s,b=z-w*s+l*c
emit(new V(a,swell(a,b,t),b),new V(d*c+2*s,rand()*3.1,-d*s+2*c),.46+rand()*.93,.35+rand()*.52,0)}
}
function updatePlumes(dt){
flash.intensity*=Math.exp(-dt*8)
for(let i=parts.length-1;i>=0;i--){
let q=parts[i]
if((q.life-=dt)<=0){parts.splice(i,1);continue}
q.pos.addScaledVector(q.v,dt)
q.v.y-=dt*[6,.13,11,1.1,0][q.k]
if(q.k===1)q.v.x-=dt
}
parts.forEach((q,i)=>{
let f=q.life/q.total
attrs.position.setXYZ(i,q.pos.x,q.pos.y,q.pos.z)
attrs.particle.setXYZW(i,q.size*(q.k===1?2.4-1.7*f:q.k===3?.6+f:1),f,q.k,q.seed)})
attrs.position.needsUpdate=attrs.particle.needsUpdate=true
pg.setDrawRange(0,parts.length);particles.material.uniforms.scale.value=renderer.domElement.height*1.1}
function distance(e){return hero.position.distanceTo(e.o.position)}
function shoot(enemy,own){
let from=own?hero:enemy.o,to=own?enemy.o:hero
let end=to.position.clone()
if(!own&&grip<=0){
let lead=(enemy.boss?1.25:.7+rand()*.46)*speed*.46
end.x-=sin(angle)*lead;end.z-=cos(angle)*lead
}
end.y=own&&enemy.boss?6:1.5
let start=from.position.clone();start.y=own?2:enemy.boss?7:2
if(own){start.add(new V(2,0,0).applyAxisAngle(new V(0,1,0),angle).multiplyScalar(Math.sign((end.x-start.x)*cos(angle)-(end.z-start.z)*sin(angle))));shake=.27}
burst(start,.83);boom(own?.95:.36)
let balls=[]
let spread=new V(0,0,1).applyQuaternion(from.quaternion)
if(!own&&enemy.boss)spread.set(.56,0,0)
for(let i=-2;i<=2;i++){let b=mesh(scene,orb,colors[own?0:1]);b.scale.setScalar(own?.27:.46);b.position.copy(start).addScaledVector(spread,i*1.48)
b.userData.origin=b.position.clone()
if(own||!enemy.boss){
for(let j=0;j<9;j++){
let v=end.clone().sub(start).normalize().multiplyScalar(3+rand()*5)
v.y+=rand()*1.55
emit(b.position,v,1.29+rand(),.66+rand()*.82,1)
emit(b.position,v.clone().multiplyScalar(.63),1.43,.19+rand()*.15,3)}
emit(b.position,new V(),3.34,.4,4)}
balls.push(b)}
shots.push({balls,start,end,own,enemy,t:0,duration:own?.6:1.45})}
// A burst releases the actual ship sections, then rolls each about its own center.
const timberGeo=new T.BoxGeometry(1,1,1)
const lumber=[0x321e1a,0x955632,0x532c1e,0xbf8045].map(color=>new T.MeshStandardMaterial({color}))
const debris=[],scarred=new Map()
function scorch(o){
o.traverse(m=>{
if(!m.isMesh||!m.material.emissiveMap||m.name==='pennant')return
const original=m.material
if(!scarred.has(original)){
const canvas=document.createElement('canvas');canvas.width=512;canvas.height=384
const ctx=canvas.getContext('2d');ctx.drawImage(original.map.image,0,0)
for(let j=0;j<25;j++){
const x=random()*512,y=j<6?380:random()*384,r=j<9?25+random()*36:4+random()*17
let stain=ctx.createRadialGradient(x,y,0,x,y,r*1.9)
stain.addColorStop(0,'#120d0b');stain.addColorStop(.52,'#24130af0');stain.addColorStop(1,'#27191300')
ctx.fillStyle=stain;ctx.fillRect(x-r*2,y-r*2,r*4,r*4)
ctx.globalCompositeOperation='destination-out';ctx.fillStyle='#000';ctx.beginPath()
for(let k=0;k<19;k++){let a=k*pi*2/19,h=r*(.6+random()*.57);ctx.lineTo(x+cos(a)*h,y+sin(a)*h*.86)}
ctx.fill();ctx.globalCompositeOperation='source-over'}
let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
let torn=original.clone();torn.map=torn.emissiveMap=map;torn.alphaTest=.46;torn.onBeforeCompile=original.onBeforeCompile
scarred.set(original,torn)}
m.material=scarred.get(original)})
}
function splinters(point,n,power){
for(let i=0;i<n;i++){
let b=new T.Mesh(timberGeo,lumber[i%4])
scene.add(b);b.position.copy(point)
let a=rand()*pi*2,k=power*(.32+rand()*.78)
b.scale.set(.065+.13*rand(),.055+.09*rand(),.38+rand()*1.76)
b.rotation.set(rand()*pi,rand()*pi,rand()*pi)
debris.push({m:b,v:new V(sin(a)*k,power*(.39+rand()),cos(a)*k),spin:new V(rand()*10-5,rand()*10-5,rand()*10-5),age:0,ttl:5+rand()*4})
}}
function wreck(e){
const o=e.o
if(e.boss){fx.push({m:o,life:3});return}
scorch(o)
o.updateMatrixWorld(true)
const dir=new V(0,0,1).applyQuaternion(o.quaternion)
for(let section of [...o.children]){
if(section.name==='stays')continue
const mast=section.name==='mast',z=section.userData.pivot
const pivot=group()
pivot.position.copy(o.localToWorld(new V(0,mast?2.1:0,z)))
pivot.quaternion.copy(o.quaternion)
pivot.attach(section)
const v=dir.clone().multiplyScalar(z*.56-2.25)
v.x+=rand()*3-1.5;v.y=mast?1.5:1.18+rand()*2.4
const spin=new V(mast?rand()-.5:z*.103,rand()*.46-.23,mast?(z>0?1.24:-1.28):rand()*.9-.45)
debris.push({m:pivot,v,spin,age:0,ttl:mast?6:6.8,section:true,mast})}
scene.remove(o)
splinters(o.position.clone().setY(2.3),56,10)
shake=.32
}
function driftWrecks(dt){
for(let i=debris.length-1;i>=0;i--){
let b=debris[i],{m,v,spin}=b
b.age+=dt
if(b.age>=b.ttl){scene.remove(m);debris.splice(i,1);continue}
let pos=m.position
let surface=swell(pos.x,pos.z,time.value)
if(!b.wet){
v.y-=dt*(b.section?6.2:12)
if(pos.y<=surface&&v.y<0){
b.wet=true
if(b.section)burst(pos,1.3,true)
else for(let j=0;j<4;j++)emit(pos,new V(rand()*2-1,rand()*4,rand()*2-1),.54,.63,0)
v.y*=-.16
}}
if(b.wet){
let sink=b.section?Math.max(0,b.age-1.34)**1.65:Math.max(0,b.age-b.ttl+1)*4
v.y+=(surface-sink-pos.y)*dt*17
v.y*=Math.exp(-dt*5.4)
v.x*=Math.exp(-dt*.81);v.z*=Math.exp(-dt*.81)
spin.multiplyScalar(Math.exp(-dt*(b.section?.54:2.4)))
}
if(b.section&&!b.mast&&b.age<2.3){
let hot=pos.clone();hot.y+=1.55
if(rand()<dt*18)emit(hot,new V(-1,3.4,rand()-.5),2.2,2.5,1)
if(rand()<dt*34)emit(hot,new V(rand()*2-1,rand()*4,rand()*2-1),2.65,.94,3)}
pos.addScaledVector(v,dt)
m.rotateX(spin.x*dt);m.rotateY(spin.y*dt);m.rotateZ(spin.z*dt)
}}
function damage(n){splinters(hero.position.clone().setY(2),9,5);hp=Math.max(0,hp-n);shake=.45;burst(hero.position,1.4);boom();if(!hp)menu('Ship lost')}
function step(dt){
let t=time.value
for(let model of [hero,brig,sloop])model.traverse(m=>{if(m.name!=='pennant')return
let p=m.geometry.attributes.position
for(let i=0;i<p.count;i++){let u=-p.getX(i)/3
p.setZ(i,m.geometry.userData.mast+u*(.69+.49*sin(10*u-5*t+p.getY(i)*.78)))}
p.needsUpdate=true})
if(clock<duration+32){clock+=dt;convoy(dt)}
if(phase==='departure'){
hero.position.z=departure*(1-clock/duration)
if(clock>=duration)sail()}
let steer=T.MathUtils.clamp((keys.a||taps.a?1:0)-(keys.d||taps.d?1:0)+helmPad.steer,-1,1)
if(running){
angle+=steer*dt*.72
speed=T.MathUtils.clamp(speed+T.MathUtils.clamp((keys.w?1:0)-(keys.s?1:0)+helmPad.throttle,-1,1)*dt*10,0,24)
let motion=dt*(cd[2]>8?19:speed*.46);hero.position.x-=motion*sin(angle);hero.position.z-=motion*cos(angle)
if(drag===null){if(helmPad.orbit)orbit+=helmPad.orbit*dt*2.5;else orbit*=Math.exp(-dt*1.6)}
cd=cd.map(n=>Math.max(0,n-dt))
if((keys.q||taps.q)&&!cd[0]){if(hp<100){hp=Math.min(100,hp+36);cd[0]=18;tell('Hull repaired')}else tell('Hull at full strength')}
if((keys.e||taps.e)&&!cd[2]){grip=0;cd[2]=11;tell('Full sail')}
if(grip>0){grip-=dt;hero.position.add(new V(sin(angle)*motion,0,cos(angle)*motion));if(grip<=0)damage(10);else tell('Kraken grip • Boost to escape')}
if(phase==='combat'&&!foes.length&&(delay-=dt)<=0){if(level===3){menu('Seas conquered');return}level++;hp=Math.min(100,hp+20);beginLeg();tell('Waters clear • Hull repaired')}
}
chart()
if(phase==='sailing')patrol(dt)
floatShip(hero,angle,t,-steer*.085,dt)
sea.material.uniforms.underway.value=phase==="departure"||cd[2]>8?1:speed
boat.value.set(hero.position.x,hero.position.z,angle)
foes.sort((a,b)=>distance(a)-distance(b))
let target=foes[0]
if(phase==='combat'&&(!target?.boss||target.emerge>.47)&&(keys[' ']||taps[' ']||helmPad.fire)&&!cd[1]&&target){if(distance(target)<160){shoot(target,true);cd[1]=1.55}else tell('Close to within 160 m')}
for(let e of foes){
let {o,boss}=e,d=distance(e),v=o.position.clone().sub(hero.position),a=Math.atan2(v.x,v.z)
o.position.y=.35*sin(t*1.6+v.x)
if(boss){o.rotation.y=a+pi
e.emerge=Math.min(1,e.emerge+dt*.45);o.position.y-=18*(1-ease(e.emerge))
if(e.emerge<1)shake=Math.max(shake,.18)
for(let j=0;j<dt*192;j++){
let u=rand()*pi*2
emit(o.position.clone().add(new V(sin(u)*12,0,cos(u)*10)),new V(sin(u)*4,rand()*7,cos(u)*5),2.25,.83,0)
}
for(let arm of o.children)if(arm.userData.arm!=null)arm.rotation.z=.19*sin(t*1.9+arm.userData.arm);$('monster').value=e.hp}
else {
floatShip(o,o.rotation.y,t,0,dt)
if(e.hp/e.max<=.51&&running){
let a=o.position.clone();a.y+=2.35
for(let i=0;i<Math.ceil(dt*45);i++)emit(a,new V(rand()-.5,rand()*4,rand()*4-2),2.13,rand()*.95+.41,3)
if(rand()<dt*17)emit(a,new V(-1,3.2,rand()-.5),2.23,2.43,1)
}}
if(phase!=='combat')continue
let heading=a+e.dir*Math.max(0,1.7-(d-27)*.038)
if(!boss)o.rotation.y+=Math.atan2(sin(heading-o.rotation.y),cos(heading-o.rotation.y))*dt*1.6
let move=boss?Math.min(13,(d-32)*.6):d>65?12:4.8
o.position.x-=sin(boss?a:o.rotation.y)*move*dt;o.position.z-=cos(boss?a:o.rotation.y)*move*dt
if(d<15)o.position.addScaledVector(v.normalize(),dt*12)
if((e.reload-=dt)<=0&&d<90){shoot(e,false);e.reload=boss?2.7:5+rand()*2;if(boss&&d<45&&!cd[2]&&!grip&&rand()<.35)grip=2.6}
}
shots=shots.filter(s=>{
let u=s.t+=dt/s.duration,{enemy:e,own,end}=s
if(own)end.copy(e.o.position).y=e.boss?Math.max(.5,e.o.position.y+6):2
s.balls.forEach((m,i)=>{m.position.lerpVectors(m.userData.origin,end,u);m.position.y+=sin(u*pi)*(own?3:8);m.position.z+=(i-2)*u*1.04;if(u>=1)scene.remove(m);else emit(m.position,new V(0,.48,0),.44,.29,4)})
if(u<1)return true
if(own&&e.hp>0){e.hp-=30;burst(end,2);boom(.75)
if(e.hp>0&&!e.boss){scorch(e.o);splinters(end,18,6)}
if(e.hp<=0){e.bar.remove();foes.splice(foes.indexOf(e),1);sunk++;delay=3;wreck(e);burst(end,2.7);tell(e.boss?'Kraken defeated':'Enemy sunk');grip=0}}
else if(!own&&hp>0){if(end.distanceTo(hero.position)<6)damage(e.boss?12:7);else burst(end,1.2,true)}
return false})
fx=fx.filter(f=>{f.life-=dt;if(f.life<=0){scene.remove(f.m);return false}
f.m.position.y-=dt*5;f.m.rotation.z+=dt*.5
if(f.life>2)emit(f.m.position.clone().setY(2),new V(rand()*4-2,rand()*6,rand()*4-2),3,1.3,1)
return true})
driftWrecks(dt)
shake=Math.max(0,shake-dt)
updatePlumes(dt)
wash(dt)
taps={}
if(phase==="combat"&&target&&drag===null&&(!debris.some(b=>b.section&&b.age<1.42))){
let v=target.o.position.clone().sub(hero.position)
let a=Math.atan2(-v.x,-v.z)-angle-focus+(cam.aspect<1?-.06:target.boss?.236:.025)
focus+=Math.atan2(sin(a),cos(a))*Math.min(1,dt*2.1)
}else if(drag===null&&(!target||phase!=="combat"))focus*=Math.exp(-dt*1.7)
view(angle+focus+orbit+shake*(rand()-.5)*.085)
if(phase==='departure')return
if((notice-=dt)<=0)$('tip').textContent=''
$('health').value=hp;$('hp').textContent=hp+'%';$('speed').textContent=(grip>0?0:cd[2]>8?38:speed).toFixed(1);$('sunk').textContent=String(sunk).padStart(2,'0')
actions.forEach((b,i)=>{b.style.opacity=cd[i]?.62:1;b.lastElementChild.textContent=cd[i]?cd[i].toFixed(1)+'s':labels[i]})
for(let e of foes){let b=e.bar,p=e.o.position.clone();p.y+=e.o.scale.x<.9?11.8:15.7;p.project(cam);b.hidden=phase!=="combat"||e.boss||(iHidden(p,e,target))||p.z>1||Math.abs(p.x)>.96||p.y>.68
b.style.left=(p.x+1)*50+'%';b.style.top=(1-p.y)*50+'%';b.firstChild.textContent=(e===target?'◆  ':'')+Math.round(distance(e))+' m';b.lastChild.firstChild.style.width=e.hp/e.max*100+'%'}
instruments()}
function iHidden(p,e,target){return e!==target&&e.hp===e.max&&distance(e)>50}
function instruments(){
let c=$('heading').getContext('2d'),deg=-(cam.rotation.y)*180/pi
c.clearRect(0,0,900,130);c.textAlign='center';c.fillStyle='#ffdc91';c.font='bold 29px Georgia'
for(let i=Math.floor(deg/5)-14;i<=deg/5+14;i++){
let x=450+(i*5-deg)*6.4;c.globalAlpha=Math.min(1,Math.max(0,(450-Math.abs(x-450))/109))
if(i%9===0)c.fillText(['N','NE','E','SE','S','SW','W','NW'][((i/9)%8+8)%8],x,32)
c.fillRect(x,45,2,i%3?10:19)}
c.globalAlpha=1;c.fillText('▲',450,89)
for(let e of foes){
let v=e.o.position.clone().sub(hero.position),a=Math.atan2(v.x,-v.z)+cam.rotation.y
let x=450+Math.atan2(sin(a),cos(a))*367
if(x>22&&x<878){c.fillStyle=e===foes[0]?'#ffcd74':'#ec5d43';c.fillText('◆',x,63)}}
c=$('map').getContext('2d');c.clearRect(0,0,360,360);c.save();c.translate(180,180)
function ring(x,y,r,fill,line,width=2){c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=fill;c.fill();c.strokeStyle=line;c.lineWidth=width;c.stroke()}
ring(0,0,169,'#031822cb','#f0cb81',4);ring(0,0,160,'transparent','#b19660');ring(0,0,84,'transparent','#e7cc8a44')
c.fillStyle='#ffdd90';c.font='bold 23px Georgia';c.textAlign='center'
for(let i=0;i<32;i++){if(i%8===0)c.fillText('NESW'[i/8],0,-128);else c.fillRect(-1,-157,2,i%4?7:16);c.rotate(pi/16)}
let scale=phase==='sailing'?.53:1.67
for(let {isle,r} of shores){
let v=isle.position.clone().sub(hero.position).multiplyScalar(scale)
if(isle.visible&&v.length()<124)ring(v.x,v.z,r*scale,'#957940','#f3d38e')}
for(let m of pickups){let v=m.position.clone().sub(hero.position).multiplyScalar(scale)
if(m.visible&&v.length()<126)ring(v.x,v.z,5,'#ffda65','#fff9c3')}
if(phase==='sailing'){let v=contact.clone().sub(hero.position).multiplyScalar(scale).clampLength(0,126)
ring(v.x,v.z,12,'#fb532440','#ff7550')}
for(let e of foes){let v=e.o.position.clone().sub(hero.position).multiplyScalar(scale).clampLength(0,128);ring(v.x,v.z,8,'#ff5036','#ffb568');if(e===foes[0])ring(v.x,v.z,15,'transparent','#ffd58a')}
c.rotate(-angle);c.fillStyle='#fff3c9';c.fill(new Path2D('M0 -20 L12 14 L0 8 L-12 14 Z'));c.restore()}
// Keyboard / touch and gamepad state are independent. Losing a pad must
// never cancel a key that is still held or leave the helm turning.
const helmPad={index:-1,using:false,prev:[],steer:0,throttle:0,orbit:0,fire:false,block:false}
const helmHints=$('controls').innerHTML
function helmStyle(yes){
 if(helmPad.using===yes)return
 helmPad.using=yes
 $('controls').innerHTML=yes?'<span><kbd>LS</kbd> Steer / speed</span><span><kbd>RT</kbd> Fire</span><span><kbd>LT</kbd> Slow</span><span><kbd>X</kbd> Repair</span><span><kbd>A</kbd> Boost</span><span><kbd>RS</kbd> Look</span>':helmHints
 for(const el of document.querySelectorAll('[data-key] span')){
  const key=el.parentElement.dataset.key
  el.textContent=(yes?{q:'X',' ':'RT',e:'A'}:{q:'Q',' ':'SPACE',e:'E'})[key]
 }
 $('skip').textContent=yes?'A  Skip intro':'Skip intro ›'
}
for(const event of ['keydown','pointerdown'])addEventListener(event,()=>helmStyle(false))
function clearHelm(){
 helmPad.steer=helmPad.throttle=helmPad.orbit=0
 helmPad.fire=false
}
function handleHelm(){
 clearHelm()
 let all=[]
 try{all=Array.from((globalThis.TrocaderoPad?.read() ?? navigator.getGamepads?.())||[]).filter(p=>p?.connected&&p.axes.length>=2&&p.buttons.length>=16)}catch{}
 const input=p=>p.buttons.some(b=>b.pressed||b.value>.25)||p.axes.some(a=>Math.abs(a)>.27)
 let p=all.find(p=>p.index===helmPad.index)
 if(!p&&helmPad.index>=0){
  helmPad.index=-1;helmPad.prev=[];helmPad.block=true
  if(helmPad.using&&helm&&!paused)menu('Battle paused')
  helmStyle(false)
 }
 if(!p||!input(p))p=all.find(input)||p||all[0]
 if(!p)return
 if(helmPad.index!==p.index){helmPad.prev=[];helmPad.index=p.index}
 const now=p.buttons.map(b=>b.pressed||b.value>.25)
 const prev=helmPad.prev
 helmPad.prev=now
 const edge=i=>now[i]&&!prev[i]
 const live=input(p)
 if(!document.hasFocus()||document.hidden){helmPad.block=true;return}
 if(helmPad.block){helmPad.block=live;return}
 if(live)helmStyle(true)
 if(!live)return
 if(phase==='departure'){
  if(edge(0)||edge(9)||edge(7)){sail();helmPad.block=true}
  return
 }
 if(titleUp){
  if(edge(0)||edge(9)){titleChoose();helmPad.block=true}
  else if(edge(12)||edge(13)||Math.abs(p.axes[1]||0)>.65){titleMove(edge(12)||(p.axes[1]||0)<0?-1:1);helmPad.block=true}
  return
 }
 if(paused){
  const resume=$('resume').style.display==='grid'
  if(edge(1)||edge(9)){if(resume)$('resume').click()}
  else{
   const list=[...$('menu').querySelectorAll('button')].filter(b=>!b.hidden&&b.style.display!=='none'),i=list.indexOf(document.activeElement)
   if(edge(0))(i<0?list[0]:list[i]).click()
   else if(edge(12)||edge(13)||edge(14)||edge(15)||p.axes.slice(0,2).some(v=>Math.abs(v)>.65)){
    const d=edge(12)||edge(14)||(p.axes[1]||0)<-.65||(p.axes[0]||0)<-.65?-1:1
    list[(i<0?0:i+d+list.length)%list.length].focus()
    helmPad.block=true
   }
  }
  return
 }
 if(edge(9)){menu('Battle paused');helmPad.block=true;return}
 if(edge(3))$('sound').click()
 const axis=n=>{const v=p.axes[n]||0;return Math.sign(v)*Math.min(1,Math.max(0,(Math.abs(v)-.18)/.82))}
 const cap=v=>Math.max(-1,Math.min(1,v))
 helmPad.steer=cap(-axis(0)+Number(now[14])-Number(now[15]))
 helmPad.throttle=cap(-axis(1)+Number(now[12])-Number(now[13])-(p.buttons[6]?.value||+now[6]))
 helmPad.orbit=axis(2)
 helmPad.fire=now[7]
 const boost=edge(0)||edge(5)
 if(!helm&&(helmPad.throttle||helmPad.steer||boost||helmPad.fire)){
  helm=true;speed=helmPad.throttle<0?0:12
  tell('Follow the red marker or explore')
 }
 if(helm){audio??=new AudioContext;running=true}
 if(edge(2)||edge(4))taps.q=true
 if(boost)taps.e=true
}

function menu(title){paused=true;keys={};taps={};$('titleText').textContent=title;$('resume').style.display=title==='Battle paused'?'grid':'none';$('menu').showModal()}
$('pause').onclick=()=>menu('Battle paused')
$('restart').onclick=()=>location.reload()
$('resume').onclick=()=>{$('menu').close();paused=false}
$('menu').oncancel=e=>e.preventDefault()
$('sound').onclick=()=>{muted=!muted;$('waves').setAttribute('d',muted?'M16 9l6 6m0-6l-6 6':'M16 8q4 4 0 8M19 5q7 7 0 14')}
function press(k){if(paused||titleUp)return
if(phase==='departure')sail()
if(!helm&&'wasde'.includes(k)){helm=true;speed=k==='s'?0:12;tell('Follow the red marker or explore')}
audio??=new AudioContext;running=true;keys[k]=taps[k]=true}
$('skip').onclick=()=>sail()
onkeydown=e=>{let k=e.key.toLowerCase()
if(titleUp){
 if(['enter',' ','gamepada'].includes(k)){e.preventDefault();if(!e.repeat)titleChoose()}
 else if(['arrowup','w','gamepaddpadup'].includes(k)){e.preventDefault();titleMove(-1)}
 else if(['arrowdown','s','gamepaddpaddown'].includes(k)){e.preventDefault();titleMove(1)}
 return}
if(phase==='departure'&&['escape','enter',' '].includes(k)){e.preventDefault();sail();return}
if(k==='escape'&&!e.repeat){if(!paused)menu('Battle paused');else if($('resume').style.display==='grid')$('resume').click()}
if(k.length===1&&'wasdqe '.includes(k)&&!paused){e.preventDefault();press(k)}}
onkeyup=e=>keys[e.key.toLowerCase()]=false
onblur=()=>{if(helm&&!paused)menu('Battle paused')}
for(let b of document.querySelectorAll('[data-key]')){
b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(b.dataset.key)}
b.onlostpointercapture=()=>keys[b.dataset.key]=false}
renderer.domElement.onpointerdown=e=>{if(phase==='departure'||paused)return;drag=e.clientX;renderer.domElement.setPointerCapture(e.pointerId)}
renderer.domElement.onpointermove=e=>{if(drag!==null){orbit+=(e.clientX-drag)*.008;drag=e.clientX}}
renderer.domElement.onlostpointercapture=()=>drag=null
let last=performance.now()
function loop(now){fast=now-last<25?fast+1:0;if(fast>140&&limit<Math.min(devicePixelRatio,1.5,1600/innerWidth)){limit=Math.min(1.5,limit+.1);fast=0;resize()}
slow=now-last>48?slow+1:0;if(slow>=5&&limit>.61){limit=Math.max(.6,Math.min(renderer.getPixelRatio()*.78,1));resize();slow=0}
let dt=Math.min(phase==="departure"?1.25:.15,Math.max(0,(now-last)/1000));last=now;handleHelm();if(!paused&&!document.hidden){time.value+=dt;step(dt)}requestAnimationFrame(loop)}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)sail()
loop(last)
