import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {V,glow,walls as then,facadeMat,relics} from './city'
import {facadeMaterial} from './facade'
import {roadX,EXTRA} from './route'
import {kit,glazing,pathing,room,LIGHTS,steel,ink,STEEL,RAW,PAINT} from './kit'
import {mirror} from './quality'
import {mist} from './mist'
import {stores} from './props'
import {floorVault} from './vaults'
import {bulbs} from './facility'

// Level three: the street he walked down in the prelude, fifty years on. The new city was built on
// top of it, on columns driven through the road, and the sea came in underneath. It is the same
// street, piece for piece: city.js hands over what it built (relics), and here most of the neon is
// dead, the fronts are green to head height and there is a lid of concrete where the sky was.
const LID=15.4
const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647
const old=facadeMaterial(true)
// Which signs still have a little current in them, and how badly they flicker
function salvage(root,r){
 const cache=new Map(),alive=[],far=[],tubes=[]
 const paint=(m,lives)=>{
  if(m===facadeMat)return old
  if(!m.isMeshBasicMaterial)return m.isMeshStandardMaterial?m:null
  const key=m.uuid+lives;if(!cache.has(key)){const c=m.clone();c.color.multiplyScalar(lives?.85:m.map?.10:.05);cache.set(key,c);if(lives)alive.push({m:c,full:c.color.clone(),beat:4+r()*9,bad:r()<.6,seed:r()*50})}
  return cache.get(key)}
 const keep=o=>o.visible&&!o.isLight&&!o.isSprite&&!o.isCamera&&!o.isLineSegments&&!o.isPoints&&!o.userData.passing&&o.name!=='wetRoad'&&!(o.geometry?.parameters?.radiusTop>50)
 const M=new T.Matrix4()
 for(const o of relics){
  if(!keep(o)||o.position.y>LID)continue
  if(o.isInstancedMesh){
   const list=[],m=paint(o.material,false);if(!m)continue
   for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);const e=M.elements,low=e[13]-Math.abs(e[5])/2;if(low<LID+.4)list.push(M.clone())}
   if(!list.length)continue
   const c=new T.InstancedMesh(o.geometry,m,list.length);list.forEach((q,i)=>c.setMatrixAt(i,q));if(o.instanceColor){c.instanceColor=o.instanceColor}c.frustumCulled=false;root.add(c);continue
  }
  if(o.geometry?.type==='TubeGeometry'){tubes.push(o.geometry);continue}
  const c=o.clone(true),lives=r()<.17,drop=[]
  c.traverse(q=>{if(q.isSprite||q.isLight)drop.push(q);else if(q.isMesh){const m=paint(q.material,lives);if(m)q.material=m;else drop.push(q)}})
  if(drop.includes(c))continue;for(const q of drop)q.removeFromParent()
  // Signs that let go at one end
  if(o.geometry?.type==='PlaneGeometry'&&!lives&&r()<.3&&o.matrixAutoUpdate)c.rotation.z+=(r()-.5)*.5
  root.add(c);far.push(c)
 }
 if(tubes.length){const m=new T.Mesh(mergeGeometries(tubes),new T.MeshBasicMaterial({color:0x04080a}));m.frustumCulled=false;root.add(m)}
 let look=0
 return (t,p)=>{
  for(const a of alive){const n=Math.floor(t*a.beat+a.seed),k=a.bad&&Math.abs(Math.sin(n*127.1+a.seed)*43758.5)%1<.34?.12:1;a.m.color.copy(a.full).multiplyScalar(k)}
  if(p&&(look-=1)<0){look=20;for(const o of far)o.visible=Math.abs(o.position.z-p.z)<44}
 }
}
// Black water, knee deep over the road, with the street hanging upside down in it. Whoever wades leaves rings.
export function water(root,{x=0,z=0,w,d,y=.34,tint=[.010,.028,.030]}){
 const sh=Reflector.ReflectorShader,rings={value:Array.from({length:6},()=>new T.Vector4(0,0,0,0))},time={value:0}
 const o=new Reflector(new T.PlaneGeometry(w,d),{textureWidth:832,textureHeight:480,multisample:0,shader:{...sh,uniforms:{...sh.uniforms,time,rings},
 vertexShader:'varying vec3 at;\n'+sh.vertexShader.replace('vUv =','at=(modelMatrix*vec4(position,1.)).xyz; vUv ='),
 fragmentShader:`varying vec3 at;uniform float time;uniform vec4 rings[6];
 float wh(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
 float wn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+vec2(1,1)),f.x),f.y);}
 `+sh.fragmentShader.replace(/vec4 base =[^]*?1\.0 \);/,`
 vec2 q=at.xz;vec2 a=vec2(wn(q*1.3+time*.22),wn(q*1.3+7.-time*.19))-.5,b=vec2(wn(q*4.1-time*.45),wn(q*4.1+3.+time*.4))-.5,n=a*.55+b*.35;
 for(int i=0;i<6;i++){vec2 e=q-rings[i].xy;float r=length(e),k=rings[i].w;if(k>0.&&r<3.4)n+=e/(r+.05)*sin(r*9.-time*11.)*exp(-r*1.25)*k*1.1;}
 // Drips from the lid, one to a square of road
 {vec2 c=floor(q*.7),f=fract(q*.7)-.5;float s=wh(c),g=fract(time*(.18+.2*s)+s);float d=length(f-(vec2(wh(c+3.1),wh(c+7.7))-.5)*.6);n+=normalize(f+.0001)*sin((d-g*.5)*46.)*smoothstep(.06,.0,abs(d-g*.5))*(1.-g)*step(.55,s)*.7;}
 vec3 eye=normalize(cameraPosition-at);float f=pow(1.-max(0.,eye.y),3.);
 vec2 uv=vUv.xy/vUv.w+n*.045;vec3 r=texture2D(tDiffuse,uv).rgb*.6+texture2D(tDiffuse,uv+vec2(0.,.012)).rgb*.4;
 // A skin of oil and weed here and there
 float weed=smoothstep(.60,.74,wn(q*.35)*.6+wn(q*1.6)*.4),oil=smoothstep(.58,.7,wn(q*.22+20.));
 vec3 c=vec3(${tint.join(',')})*(1.+a.x)+r*mix(.42,.95,f)+vec3(.05,.02,.06)*oil*f*(.5+.5*sin(wn(q*.9)*22.));c=mix(c,vec3(.018,.032,.014)*(.6+wn(q*14.)),weed*.7);
 gl_FragColor=vec4(c,mix(.86,1.,f));`)}})
 o.material.transparent=true;o.rotation.x=-Math.PI/2;o.position.set(x,y,z);root.add(mirror(o))
 return {o,time,rings,ripple(list){for(let i=0;i<6;i++){const q=list[i],v=rings.value[i];if(q){v.set(q.x,q.z,0,v.w+(q.k-v.w)*.2)}else v.w*=.9}}}
}
// Daylight has not been down here for fifty years. This is the new city's lamps, through gaps in the lid.
const beamMat=color=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color(color)},t:{value:0}},
 vertexShader:'varying vec2 v;varying vec3 e,n;varying vec3 w;void main(){v=uv;vec4 q=modelViewMatrix*vec4(position,1.);e=-q.xyz;n=normalMatrix*normal;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*q;}',
 fragmentShader:'varying vec2 v;varying vec3 e,n,w;uniform vec3 c;uniform float t;void main(){float a=pow(abs(dot(normalize(e),normalize(n))),1.6),dust=.75+.25*sin(w.y*1.7+t*.5+sin(w.x*3.+t*.3)*2.);gl_FragColor=vec4(c*a*dust*(.04+.20*v.y*v.y)*smoothstep(0.,.12,v.y)*smoothstep(.3,3.,length(e)),1.);}'})
export function shaft(root,k,x,z,top,{r0=.8,r1=2.2,color=0x9fd8e6}={}){
 const h=top,m=beamMat(color),o=new T.Mesh(new T.CylinderGeometry(r0,r1,h,28,1,true),m);o.position.set(x,h/2,z);root.add(o);k.updates.push(t=>{m.uniforms.t.value=t})
 k.lamp(x,top-.02,z,r0*1.7,.05,r0*1.7,color)
}
const R=(o,z)=>roadX(z)+o
export function buildDrowned(n,f,helpers){
 const world=new T.Scene(),root=new T.Group();world.add(root);world.background=new T.Color(0x0b1517);world.fog=new T.FogExp2(0x0b1517,.027)
 world.add(new T.HemisphereLight(0x86b4bf,0x1c2a26,.85))
 const r=seeded(2149),SHAFTS=[[1.2,117.5],[-4,96],[3.4,83],[-2,64],[4.5,49],[0,34],[-14.6,12]].map(([o,z])=>[z>30?R(o,z):o,z])
 const shine=bulbs(root,[[R(-5.6,111),2.1,111,0xffa050,26,11],...SHAFTS.map(([x,z],i)=>[x,7,z,i%2?0xa8d6e0:0x8fd0e6,95,21]),[R(6,72),3,71,0xff4a30,34,13],[-14.5,3,-2,0xffb060,40,13],[-13.6,3.2,28,0xffa050,34,12]])
 const lit=SHAFTS.map(([x,z])=>`{vec3 d=vec3(${x.toFixed(1)},${LID.toFixed(1)},${z.toFixed(1)})-p;float l=length(d.xz);e+=vec3(.55,.86,.95)*(max(0.,n.y)*1.5*exp(-l*l*.09)+(max(0.,dot(n,normalize(d*vec3(1.,.35,1.))))*.55+.10)*exp(-l*.22));}`).join('\n')
 const k=kit(root,{accent:f.color,dim:.62,walls:[],recipe:`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){vec3 e=vec3(.050,.080,.088)*(.7+.3*n.y);gloss=0.;
 ${lit}
 e+=vec3(1.,.50,.18)*exp(-length(p-vec3(${R(-6,111).toFixed(1)},1.6,111.))*.55)*1.6+vec3(1.,.62,.24)*(exp(-length(p-vec3(-14.5,3.,-3.))*.34)*1.3+exp(-length(p-vec3(-13.4,3.2,27.))*.30)*1.1);
 float weed=smoothstep(.40,.60,texture2D(cloud,vec2(p.x+p.z,p.y*.6)*.13).r+.34*(1.-smoothstep(.3,4.2,p.y))-.14)*(1.-smoothstep(3.,7.,p.y));
 return e*dim*mix(vec3(1.),vec3(.26,.46,.24),weed)+vec3(.75,.035,.02)*alarm*.12;}`}),{block,lamp,wall,cover,shade,sticker}=k
 const stock=stores(k,root),fog=mist(root),flicker=salvage(root,r)
 for(const w of then)if(w.min.z<130&&!(w.min.x<-12&&w.max.x>-16.8&&w.max.z<-5.4&&w.max.x-w.min.x>3))k.walls.push(w.clone())
 // ---- the lid: slabs, beams both ways, pipes, and what has come through it
 for(let z=127;z>-14;z-=9){const x=roadX(Math.max(0,z));block(x-2,LID+.6,z-4.5,50,1.2,8.9,0x5f6a69,{coat:RAW,seam:true});block(x-2,LID-.45,z,50,1.1,.9,0x4b5555,{coat:RAW})
  for(const e of [-6.6,0,6.6])block(x+e,LID-.3,z-4.5,.7,.8,9,0x4b5555,{coat:RAW});block(x+3.4,LID-1.2,z-4.5,.42,.42,9.1,0x6b3a22,{coat:STEEL});block(x+4.1,LID-1.1,z-4.5,.24,.24,9.1,0x59646b,{coat:STEEL});block(x-4.4,LID-1.25,z-4.5,.7,.5,9.1,0x3f4a4c,{coat:STEEL})
  if(Math.round(z)%2)lamp(x-4.4,LID-1.52,z-4.5,.05,.03,6,0x2a5a66)}
 for(const [x,z] of SHAFTS)shaft(root,k,x,z,LID)
 // Weed and cable hanging down out of the dark
 for(let i=0;i<120;i++){const z=122-r()*118,x=R((r()-.5)*16,z),l=1+r()*r()*7,green=r()<.6;block(x,LID-l/2,z,green?.10+.14*r():.05,l,green?.02:.05,green?[0x23402a,0x1b3324,0x2e4a2a][i%3]:0x0a0d0f,{coat:RAW,ry:r()*3,rz:(r()-.5)*.06})}
 // The new city stands on these. Each has the owner's name on it.
 const PIERS=[[4.4,104],[-4.6,90],[4.6,79],[-3.2,55],[5.2,45],[-5.2,38],[4.4,28.5]]
 PIERS.forEach(([o,z],i)=>{const x=R(o,z),w=2.5;block(x,LID/2,z,w,LID,w,0x8a9391,{coat:RAW,seam:true});block(x,.7,z,w+.5,1.4,w+.5,0x6f7876,{coat:RAW});block(x,LID-1.4,z,w+1.2,1.4,w+1.2,0x6f7876,{coat:RAW})
  wall(x-w/2-.2,x+w/2+.2,0,LID,z-w/2-.2,z+w/2+.2);for(const e of [-1,1]){sticker('stripes',x,3.2,z+e*(w/2+.012),w-.2,.45,e>0?0:Math.PI);helpers.sign(x,5.2,z+e*(w/2+.02),2.1,.62,'御影 MIKAGE  F-'+(12+i),0x9fd4df,e>0?0:Math.PI)}
  for(let j=0;j<5;j++){const a=r()*6.3,q=1.6+r()*1.2;block(x+Math.sin(a)*q,.25+r()*.2,z+Math.cos(a)*q,.5+r()*.9,.4+r()*.5,.5+r()*.8,0x767f7c,{coat:RAW,ry:r()*3,rz:r()-.5,rx:r()-.5})}})
 // ---- the noodle stall. Somebody still keeps a lamp there.
 {const x=R(-7,111),z=111;block(x,.55,z,.8,1.1,2,0x3e2c22,{coat:RAW});block(x,1.13,z,1,.07,2.2,0x3a2418,{coat:RAW});for(const e of [-1,1])block(x+.3,1.75,z+e*.98,.07,1.5,.07,0x4a3020,{coat:RAW});block(x,2.5,z,1.3,.08,2.4,0x3a2a20,{coat:RAW,rz:.07});for(let i=0;i<4;i++)block(x+.55,2.26,z-.75+i*.5,.02,.42-.1*(i%2),.44,0x6a1c18,{coat:RAW,rx:(i-1.5)*.05});wall(x-.6,x+.6,0,1.3,z-1.1,z+1.1)
 lamp(x+.5,1.95,z-1.1,.24,.32,.24,0xff7a30);lamp(x+.5,1.95,z+1.1,.24,.32,.24,0xff7a30);glow(root,x+.6,1.95,z,3,2.2,0xff7a34).material.opacity=.42;for(let i=0;i<5;i++){lamp(x+.2,1.24,z-.6+i*.3,.04,.10+.02*(i%3),.04,0xffd08a);block(x+.2,1.19,z-.6+i*.3,.07,.05,.07,0xcfc4a8,{coat:RAW})}
 block(x-.1,1.38,z+.1,.05,.46,.36,0x241a12,{coat:RAW,rz:.2});sticker('notes',x-.06,1.38,z+.1,.30,.38,Math.PI/2);block(x+.1,1.24,z+.78,.24,.14,.24,0xd8d2c2,{coat:PAINT});helpers.sign(x+.1,2.86,z,2,.5,'ラーメン  RAMEN',0xffa860,Math.PI/2)}
 // ---- the elevated line has let go of a carriage. It hangs from the viaduct with its nose in the road.
 {const g=new T.Group();g.position.set(R(3.2,62.4),4.7,62.4);g.rotation.set(-.76,.10,.05);root.add(g);const q=kit(g,{material:k.material,accent:f.color}),L=11.4
 q.block(0,0,0,2.5,2.6,L,0x5d6d72,{coat:STEEL,seam:true});q.block(0,1.38,0,2.3,.18,L-.2,0x3b474b,{coat:STEEL});q.block(0,-1.42,0,2.1,.3,L-.8,ink,{coat:STEEL});for(const e of [-1,1]){q.block(e*1.262,.3,0,.03,1.0,L-.8,0x0b1214,{coat:PAINT});for(let i=0;i<7;i++)q.block(e*1.28,.3,-4.6+i*1.53,.05,1.1,.24,0x59686c,{coat:STEEL});q.block(e*1.28,-.62,0,.03,.12,L,0x8a3a22,{coat:PAINT});q.sticker('rust',e*1.29,-.2,2.5,2,1.6,e*Math.PI/2);for(const z of [-3.6,3.6])q.block(e*.85,-1.75,z,.3,.62,1.7,0x1b2226,{coat:STEEL})}
 q.block(0,.35,L/2+.02,1.9,1.1,.06,0x0b1214,{coat:PAINT});for(const e of [-1,1])q.lamp(e*.85,-.6,L/2+.03,.24,.14,.05,0x3a2a1a);q.finish();const x=R(3.2,60);wall(x-1.5,x+1.5,0,5,56.4,63.2)
 for(let i=0;i<9;i++)block(x+(r()-.5)*4,.3,57+r()*3,.4+r(),.3+r()*.5,.4+r(),0x5d6664,{coat:RAW,ry:r()*3,rx:r()})}
 // ---- a boat somebody poles about in, crates, drums
 {const boat=(x,z,a)=>{for(const e of [-1,1])block(x+Math.cos(a)*e*.55,.48,z-Math.sin(a)*e*.55,.09,.42,3.4,0x3f3126,{coat:RAW,ry:a,rz:e*.2});block(x,.36,z,1.0,.08,3.3,0x2c231c,{coat:RAW,ry:a});for(const e of [-1,1])block(x+Math.sin(a)*e*1.7,.52,z+Math.cos(a)*e*1.7,.9,.46,.1,0x3f3126,{coat:RAW,ry:a});for(const q of [-.6,.5])block(x+Math.sin(a)*q,.56,z+Math.cos(a)*q,1.0,.05,.28,0x4a3b2e,{coat:RAW,ry:a});wall(x-.8,x+.8,0,.7,z-1.7,z+1.7)}
 boat(R(-3.6,105),105.6,.25);boat(R(2.2,41),41,-.5);lamp(R(-3.6,105)+.3,.8,107.0,.12,.18,.12,0xffb060);glow(root,R(-3.3,105),.8,107,1.6,1.4,0xff9a44).material.opacity=.4}
 for(const [o,z,w,d] of [[1.6,98,2.4,1.1],[-1.6,86,2.6,1.1],[2.4,72.5,2.2,1.1],[-2.6,46.6,2.4,1.1],[.6,36.5,2.6,1.1]]){const x=R(o,z);cover(x,z,w,d,1.2,0x6b7472,{coat:RAW});block(x,1.23,z,w+.1,.1,d+.1,0x4b5553,{coat:STEEL});sticker('stripes',x,.8,z+d/2+.01,w-.2,.32)}
 for(const [name,o,z,a,y] of [['oil_drum',-6.8,99,0],['oil_drum',-6.2,98.2,1],['wooden_crate',6.6,94,.3],['wooden_crate',-6.7,82.4,.1],['oil_drum',6.9,76,.4],['wooden_crate',6.8,51,.2],['oil_drum',6.6,50,1.4],['oil_drum',-6.9,43,0],['wooden_crate',-13,24,.2],['oil_drum',-16,17,0],['oil_drum',-16.1,16.2,1],['wooden_crate',-12.9,6,.1]])stock.put(name,z>34?R(o,z):o,z,a,y)
 // ---- the way straight on came down with the tower. Only the alley is left.
 {for(let i=0;i<64;i++){const x=-9+r()*18,h=r()*(1-Math.abs(x)/14)*6.4;block(x,h*.55,19+r()*5.2-h*.35,1+r()*2.6,.5+r()*1.4,.9+r()*2,[0x767f7c,0x636c6a,0x878f8b][i%3],{coat:RAW,rx:r()*1.4-.7,ry:r()*3,rz:r()*1.4-.7})}for(let i=0;i<14;i++)block(-7+r()*14,2.4+r()*3,20+r()*3,.07,3+r()*2.6,.07,0x6a3a20,{coat:STEEL,rx:r()*2-1,rz:r()*2-1});wall(-9.6,9.6,0,9,17.6,24.6)
 helpers.sign(-6.2,2.5,25.2,3.2,.7,'←  KAZE  生存者',0xffb060,.12);lamp(-6.2,3.2,25.1,.2,.26,.2,0xff8a38);glow(root,-6.2,3,25.4,2.6,2,0xff8a38).material.opacity=.4}
 // Lanterns down the alley, and the door he blew in himself, still lying where it fell
 for(let i=0;i<7;i++){const z=25-i*4.4,x=-14.5+(i%2?1.3:-1.3);lamp(x,3.05,z,.22,.30,.22,i%3?0xff8a38:0xffd08a);block(x,3.6,z,.03,.8,.03,ink);glow(root,x,3.05,z,2.2,1.8,0xff8a38).material.opacity=.32}block(-14.5,4,12,3,.03,.03,ink)
 block(-15.2,.5,-7.4,1.9,.18,2.8,0x6b7072,{coat:STEEL,rx:.10,ry:.3});block(-13.6,.44,-8.4,1.9,.18,2.8,0x6b7072,{coat:STEEL,rx:-.05,ry:-.5})
 for(const e of [-1,1]){block(-14.48+e*2.42,1.7,-5.78,.7,3.4,.62,0x868a88,{coat:RAW});wall(-14.48+e*2.08,-14.48+e*2.8,0,3.4,-6.1,-5.45);sticker('stripes',-14.48+e*2.42,.9,-5.46,.68,.5);block(-14.48+e*2.3,1.7,-9,.3,3.4,6.4,0x6b7472,{coat:RAW});wall(-14.48+e*2.1,-14.48+e*2.6,0,3.4,-12,-5.8)}block(-14.48,3.5,-7.6,5.5,.9,4.4,0x868a88,{coat:RAW});block(-14.48,1.6,-11.6,4.6,3.4,.2,0x1a1410,{coat:RAW});helpers.sign(-14.48,3.4,-5.4,3.6,.6,'横丁  THE LOWER MARKET',0xffb060)
 const pool=water(root,{x:4,z:58,w:64,d:140})
 const cabinets=f.vaults.map(([x,z])=>floorVault(k,x,z))
 stock.finish();k.finish({n:2,color:f.color})
 const area=(x,z,e=0)=>z>-9&&z<122&&(z>24.6?Math.abs(x-roadX(z))<7.33+EXTRA-e:false)||x>-14.97-EXTRA+e&&x<-9.88-EXTRA-e&&z<33.62-e&&z>-9||x>-14.97-EXTRA+e&&x<0&&z>26+e&&z<34-e
 const nav=pathing(k.walls,{x0:-17.5,x1:32,z0:-6.5,z1:123,region:(x,z)=>z>-5.4&&area(x,z,.4)})
 const glass=glazing(root,k.walls);glass.finish()
 return room({world,root,k,glass,nav,cabinets,beacons:[],fog,ceiling:LID,hall:9,half:0,sight:34,start:{'':[R(0,118),118,.12],alley:[-10,30,.9]},leave:-5.2,to:n+1,doors:[],lab:true,torches:true,wet:.34,sealed:()=>true,inside:area,gates:{},
 update(t,dt,at){fog.time.value=t;shine(dt,at);flicker(t,at);pool.time.value=t;this.tick(t,dt,at)},pool})
}
