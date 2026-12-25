import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {V} from './city'
import {detailMaps,LIGHTS} from './kit'
import {burst} from './sparks'
import modelURL from './models/vault.glb?url'
import baseURL from './models/chip_base.webp'
import ormURL from './models/chip_orm.webp'
import normalURL from './models/chip_normal.webp'
import glowURL from './models/chip_glow.webp'

// The machinery of the top floor (tools/make_vault.py) and the secret vault in its floor. At first
// it is all dark and shut. When he comes near, the locks draw back, eight doors swirl open and a lift
// throws the microchip up into the light; when he takes it, everything in the room turns on him.
const {damp,clamp,lerp,smoothstep}=T.MathUtils,ease=(t,a,b)=>smoothstep(t,a,b),UP=new V(0,1,0),a=new V(),b=new V(),c=new V(),d=new V(),q=new T.Quaternion(),m4=new T.Matrix4(),one=new V(1,1,1)
// How strongly each group of lights in the model burns; see MAT in make_vault.py.
const VAULT=1,SMALL=2,AMBER=3,TRAP=4,WORK=5,SCREEN=6
let envMap
// What the metal in the room sees: a ring of light overhead, strips down the sides, a dark floor.
export function labEnvironment(renderer){
 if(envMap)return envMap
 const s=new T.Scene();s.background=new T.Color(0x05080b)
 const add=(geo,c,k,x,y,z,rx=0,ry=0)=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);s.add(m)}
 add(new T.TorusGeometry(3.2,.16,8,64),0xe6f6ff,9,0,4.2,0,Math.PI/2);for(const x of [-5.4,5.4]){add(new T.PlaneGeometry(.45,12),0xd4ecff,6,x,4.4,0,Math.PI/2);add(new T.PlaneGeometry(12,3),0x2c4a63,.7,x*1.5,1,0,0,Math.PI/2)}
 add(new T.PlaneGeometry(24,24),0x10161b,1,0,-2.2,0,Math.PI/2);for(const z of [-7,7]){add(new T.PlaneGeometry(3,1.2),0x7fd8ff,1.6,-3,.8,z);add(new T.PlaneGeometry(1.6,2.4),0xbfd4e6,.9,3.4,.6,z)}
 const pm=new T.PMREMGenerator(renderer);envMap=pm.fromScene(s,.015).texture;pm.dispose();return envMap
}
let file
const load=()=>file??=(()=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);return l.loadAsync(modelURL).then(g=>{const out={};g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(!o.isMesh)return;let n=o;while(!n.name||/^mesh/i.test(n.name))n=n.parent;const geo=o.geometry.clone();geo.applyMatrix4(o.matrixWorld);out[n.name.replace(/_\d+$/,'')]=geo});return out})})()
// The one material all the machinery shares. Corners carry their own colour, roughness, metal, light group and shade.
function machine(u,recipe){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1});m.glow={value:[0,0,1,0,0,0,.5,0]};m.mood={value:new T.Color(1,1,1)}
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u,{glow:m.glow,mood:m.mood})
  s.vertexShader='attribute vec2 uv1;varying vec2 mat_,flag;varying vec3 own,ownN,wp,wn;varying mat3 toView;uniform vec3 origin;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   mat_=uv;flag=uv1;own=position;ownN=normal;mat4 place=modelMatrix;
   #ifdef USE_INSTANCING
   place=modelMatrix*instanceMatrix;
   #endif
   wp=(place*vec4(position,1.)).xyz-origin;wn=mat3(place)*normal;toView=mat3(viewMatrix)*mat3(place);`)
  s.fragmentShader=`uniform sampler2DArray relief;uniform vec3 accent,origin,room,mood;uniform float dim,alarm,clock,glow[8];
   varying vec2 mat_,flag;varying vec3 own,ownN,wp,wn;varying mat3 toView;float shine;vec3 rel,an;
   ${LIGHTS}
   ${recipe}\n`+s.fragmentShader
  .replace('#include <color_fragment>',`
   an=abs(normalize(ownN));vec2 at=an.y>.62?own.xz:an.x>an.z?own.zy:own.xy;
   rel=texture(relief,vec3(at*mix(1.1,1.9,mat_.y),mat_.y>.5?2.:0.)).rgb;float big=texture(relief,vec3(at*.33+.4,2.)).b,far=smoothstep(7.,20.,length(vViewPosition));
   int group=int(flag.x*8.+.5);float plain=group==0?1.:0.,shade=mix(.40,1.,flag.y);
   diffuseColor.rgb=vColor.rgb*vColor.rgb*mix(1.,(.78+.44*mix(rel.b,big,.5)),plain);`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(mat_.x+(.5-rel.b)*.34+(big-.5)*.24,.07,.95);shine=1.-roughnessFactor;')
  .replace('#include <metalnessmap_fragment>','float metalnessFactor=mat_.y*plain;')
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec3 tx=an.x>an.z&&an.y<=.62?vec3(0.,0.,1.):vec3(1.,0.,0.),ty=an.y>.62?vec3(0.,0.,1.):vec3(0.,1.,0.);vec2 tilt=(rel.rg*2.-1.)*.20*(1.-far)*plain;normal=normalize(normal+normalize(toView*tx)*tilt.x+normalize(toView*ty)*tilt.y);}`)
  .replace('#include <emissivemap_fragment>',`
   {vec3 n=normalize((vec4(normal,0.)*viewMatrix).xyz),glance=reflect(normalize(wp+origin-cameraPosition),n);float gloss;vec3 lit_=roomLight(wp,n,glance,gloss);
   totalEmissiveRadiance+=plain*shade*(diffuseColor.rgb*lit_*(1.-.55*mat_.y)+mix(vec3(.06),diffuseColor.rgb,mat_.y)*gloss*shine*1.6);
   totalEmissiveRadiance+=(1.-plain)*diffuseColor.rgb*glow[group]*2.2;}`)
  .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
   #if defined( RE_IndirectSpecular )
   radiance*=mood*shade;iblIrradiance*=mood*shade;
   #endif
   irradiance*=shade;`)
  .replace('#include <opaque_fragment>','outgoingLight*=mix(1.,mix(.55,1.,flag.y),plain);\n#include <opaque_fragment>')
 }
 return m
}
// Pictures drawn once for the readouts that hang beside the chip.
function readout(side){
 const w=512,h=640,k=document.createElement('canvas');k.width=w;k.height=h;const g=k.getContext('2d'),ice='#8ff2ff',t=(s,x,y,z=22,c=ice,f='600')=>{g.fillStyle=c;g.font=`${f} ${z}px "Rajdhani","Segoe UI",sans-serif`;g.fillText(s,x,y)},r=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(side?7:91)
 g.strokeStyle='#4fd8ee';g.lineWidth=3;g.beginPath();g.moveTo(8,60);g.lineTo(8,8);g.lineTo(60,8);g.moveTo(w-60,8);g.lineTo(w-8,8);g.lineTo(w-8,60);g.moveTo(w-8,h-60);g.lineTo(w-8,h-8);g.lineTo(w-60,h-8);g.moveTo(60,h-8);g.lineTo(8,h-8);g.lineTo(8,h-60);g.stroke();g.fillStyle='rgba(40,150,180,.10)';g.fillRect(10,10,w-20,h-20)
 if(!side){
  t('K-09',34,86,70,'#e8fdff','700');t('BIO-SYNAPTIC CORE',36,122,26);t('SPECIMEN 001 / 001',36,152,20,'#4fb8cc');g.fillStyle='#4fd8ee';g.fillRect(36,170,440,2)
  for(const [i,[n,v,p]] of [['CORE TEMPERATURE','0.014 K',.08],['COHERENCE','99.98 %',.98],['NEURAL LANES','4,096',.8],['GENE LOCK','ENGAGED',1]].entries()){const y=212+i*62;t(n,36,y,20,'#58b9ca');t(v,340,y,24,'#e8fdff');g.fillStyle='rgba(80,216,238,.2)';g.fillRect(36,y+12,440,7);g.fillStyle='#6fe9fb';g.fillRect(36,y+12,440*p,7)}
  g.strokeStyle='#8ff2ff';for(let j=0;j<3;j++){g.globalAlpha=1-j*.3;g.lineWidth=2.5-j*.5;g.beginPath();for(let x=0;x<=440;x+=4){const u=x/440,y=535+Math.sin(u*28+j*1.4)*34*Math.exp(-((u-.35-j*.14)**2)*22)+(r()-.5)*5;x?g.lineTo(36+x,y):g.moveTo(36,y)}g.stroke()}g.globalAlpha=1;t('LIVE  //  READ HEAD 05F',36,608,18,'#4fb8cc')
 }else{
  t('HOST MATCH',36,62,28);t('99.7 %',34,136,78,'#ffffff','700');g.fillStyle='#ffb648';g.fillRect(36,158,440,30);t('SUBJECT IN ROOM',46,181,22,'#1a1206','700')
  for(let i=0;i<34;i++){const y=212+i*9.4,u=Math.sin(i*.42),x=150;g.strokeStyle='rgba(120,230,245,.55)';g.lineWidth=2;g.beginPath();g.moveTo(x-u*78,y);g.lineTo(x+u*78,y);g.stroke();g.fillStyle=i%7===3?'#ffb648':'#e8fdff';g.beginPath();g.arc(x-u*78,y,4.6,0,7);g.fill();g.fillStyle='#6fe9fb';g.beginPath();g.arc(x+u*78,y,4.6,0,7);g.fill()}
  for(let i=0;i<13;i++){const y=226+i*24;t([...'ACGT'.repeat(3)].map(()=>'ACGT'[Math.floor(r()*4)]).slice(0,11).join(''),270,y,20,i%4===2?'#ffb648':'#58b9ca')}
  t('HOLD FOR COLLECTION',36,h-62,28,'#ffb648','700');t('SANEI ASSET CONTROL',36,h-32,18,'#4fb8cc')
 }
 const x=new T.CanvasTexture(k);x.colorSpace=T.SRGBColorSpace;x.anisotropy=4;return x
}
const holoMat=map=>new T.ShaderMaterial({uniforms:{map:{value:map},k:{value:0},t:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D map;uniform float k,t;varying vec2 q;void main(){float open=smoothstep(abs(q.y-.5)*1.02-.04,abs(q.y-.5)*1.02,k*.55);vec3 c=texture2D(map,q).rgb*texture2D(map,q).a;float edge=exp(-abs(abs(q.y-.5)-k*.54)*60.)*(1.-k);gl_FragColor=vec4((c*(.86+.14*sin(q.y*620.-t*7.))*(.93+.07*sin(t*31.))+vec3(.5,.95,1.)*edge)*open*min(1.,k*4.)*1.15,1.);}'})
const shaft=(r0,r1,h,color)=>{const m=new T.Mesh(new T.CylinderGeometry(r0,r1,h,32,1,true).translate(0,h/2,0),new T.ShaderMaterial({uniforms:{k:{value:0},c:{value:new T.Color(color)}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,vertexShader:'varying vec2 q;varying vec3 n,e;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);e=-m.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*m;}',fragmentShader:'uniform float k;uniform vec3 c;varying vec2 q;varying vec3 n,e;void main(){float s=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(c*k*(1.-q.y)*(1.-q.y)*s*s,1.);}'}));m.frustumCulled=false;return m}

// at: the middle of the vault on the floor. where: lists of [x,y,z,turn] for the things that stand about.
export function machinery(root,{at,recipe,u,fog,where}){
 const mat=machine({...u,relief:{value:detailMaps()}},recipe),G=new T.Group();G.position.set(at[0],0,at[1]);root.add(G)
 const holder=new T.Group(),mast=new T.Group(),grip=new T.Group(),chip=new T.Group();grip.position.y=.30;mast.add(grip);holder.add(mast);G.add(holder)
 const sleeve=new T.Group();G.add(sleeve);const fingers=[],panels=[],plain=[],lazy={}
 let state='sealed',t=0,alarm=0,ready=false,gone=0,trap=0,holo=0,aimAt=0,takeFrom=null,event=()=>{},loaded=false
 const put=(name,list,own=mat)=>{const g=lazy.geo[name];if(!g)return null;const m=new T.InstancedMesh(g,own,list.length);list.forEach((l,i)=>m.setMatrixAt(i,l.isMatrix4?l:m4.compose(a.set(l[0],l[1],l[2]),q.setFromAxisAngle(UP,l[3]||0),one)));m.frustumCulled=false;root.add(m);return m}
 const solo=(name,parent,x=0,y=0,z=0)=>{const m=new T.Mesh(lazy.geo[name],mat);m.position.set(x,y,z);parent.add(m);return m}
 // Lines of light: a beam from each scanner arm, a red one from each gun.
 const SHOULDERS=[.52,2.62,4.71].map(h=>new V(at[0]+Math.sin(h)*2.55,7.0,at[1]+Math.cos(h)*2.55)),guns=where.guns.map(([x,y,z,turn])=>({p:new V(x,y,z),turn,out:0,yaw:0,tilt:0}))
 const beams=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,5,1,true).translate(0,.5,0),new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false}),SHOULDERS.length+guns.length);beams.frustumCulled=false;root.add(beams);const none=new T.Matrix4().makeScale(0,0,0),tone=new T.Color()
 for(let i=0;i<beams.count;i++){beams.setMatrixAt(i,none);beams.setColorAt(i,tone.set(0))}
 const beam=(i,from,to,r,color,k)=>{if(k<.01){beams.setMatrixAt(i,none);return}d.subVectors(to,from);const l=d.length();beams.setMatrixAt(i,m4.compose(from,q.setFromUnitVectors(UP,d.divideScalar(l)),c.set(r,l,r)));beams.setColorAt(i,tone.set(color).multiplyScalar(k))}
 const light=new T.PointLight(0x9feeff,0,10,1.6);light.position.set(0,.9,0);G.add(light)
 const glowUp=shaft(1.05,.46,4.2,0x8fe8ff);glowUp.position.y=.3;G.add(glowUp);const read=shaft(.05,.24,3.55,0x7fe4ff);read.scale.y=-1;read.position.y=5.1;read.material.side=T.DoubleSide;G.add(read)
 load().then(geo=>{
  lazy.geo=geo;const well=solo('well',G);solo('fridge',G,0,9.45);lazy.blades=put('blade',Array(8).fill(m4));lazy.locks=put('lock',Array(6).fill(m4));solo('sleeve',sleeve);solo('mast',mast)
  const tex=new T.TextureLoader(),im=(url,srgb)=>{const x=tex.load(url);x.flipY=false;x.anisotropy=8;if(srgb)x.colorSpace=T.SRGBColorSpace;return x},orm=im(ormURL)
  lazy.chip=new T.MeshPhysicalMaterial({map:im(baseURL,true),roughnessMap:orm,metalnessMap:orm,normalMap:im(normalURL),normalScale:new T.Vector2(.7,.7),emissiveMap:im(glowURL,true),emissive:0xffffff,emissiveIntensity:1,roughness:1,metalness:1,clearcoat:.35,clearcoatRoughness:.12,iridescence:.35,iridescenceIOR:1.6,envMap,envMapIntensity:1.1})
  chip.add(new T.Mesh(geo.chip,lazy.chip));for(const s of [-1,1]){const g=new T.Group();g.scale.x=s;g.position.set(s*.148,-.248,0);solo('finger',g);grip.add(g);fingers.push(g)}
  put('armpost',SHOULDERS.map((p,i)=>[p.x,p.y,p.z,Math.atan2(p.x-at[0],p.z-at[1])+Math.PI]));lazy.links=['armupper','armfore','armhead'].map(n=>put(n,Array(3).fill(m4)))
  for(const n of ['rack','bench','desk','pod','services'])lazy[n]=put(n,where[n]);lazy.guns=put('gun',guns.map(()=>m4));lazy.shutters=[-1,1].map(s=>{const g=new T.Group();root.add(g);const list=where.shutters.filter(w=>Math.sign(w[0])===s),m=put('shutter',list);g.add(m);g.position.y=9.2;g.visible=false;return g})
  plain.push(well,lazy.rack);loaded=true;pose(0);aim(0,null)
 }).catch(e=>console.warn('vault',e))
 grip.add(chip)
 for(const s of [0,1]){const m=new T.Mesh(new T.PlaneGeometry(.52,.65),holoMat(readout(s)));m.position.set(s?.56:-.56,.07,.08);m.rotation.y=s?-.42:.42;grip.add(m);panels.push(m)}
 const ring=new T.Mesh(new T.RingGeometry(.262,.268,72,1,0,5.2),new T.MeshBasicMaterial({color:0x7fe9ff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})),ring2=new T.Mesh(new T.RingGeometry(.285,.300,72,1,0,1.3),ring.material);ring.position.z=ring2.position.z=-.045;grip.add(ring,ring2)
 // Glass and cold light in the empty pods
 const tube=new T.InstancedMesh(new T.CylinderGeometry(.485,.485,2.0,36,1,true),new T.ShaderMaterial({uniforms:{t:{value:0},k:{value:1},red:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying vec3 n,e,o;void main(){vec4 w=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalMatrix*mat3(instanceMatrix)*normal;e=-w.xyz;o=position;gl_Position=projectionMatrix*w;}',
  fragmentShader:'uniform float t,k,red;varying vec3 n,e,o;void main(){float f=abs(dot(normalize(n),normalize(e))),rim=pow(1.-f,2.4),a=atan(o.x,o.z),mist=.5+.5*sin(a*3.+o.y*2.4+t*.25)*sin(a*5.-o.y*3.1-t*.18);float streak=smoothstep(.93,1.,sin(a*2.+.9))*.10;vec3 c=mix(vec3(.45,.88,1.),vec3(1.,.16,.10),red);gl_FragColor=vec4(c*k*(rim*.42+streak+mist*.05+.16*exp(-(o.y+1.)*1.5)+.10*exp((o.y-1.)*2.)),1.);}'}),where.pod.length)
 where.pod.forEach((p,i)=>tube.setMatrixAt(i,m4.makeTranslation(p[0],1.40,p[2])));tube.frustumCulled=false;root.add(tube)
 // ---------------------------------------------------------------- moving parts
 const swirl=(k,n)=>{for(let i=0;i<8;i++){const h=i*Math.PI/4+Math.PI/8,out=.56*k,s=k*.55;m4.compose(a.set(at[0]+Math.sin(h+s*.4)*out,.356-.012*(i%2)*k,at[1]+Math.cos(h+s*.4)*out),q.setFromAxisAngle(UP,h+s),one);n.setMatrixAt(i,m4)}n.instanceMatrix.needsUpdate=true}
 // k values run from shut (0) to out (1).
 const S={lock:0,door:0,lift:0,claw:0,turn:0}
 function pose(){
  if(!loaded)return
  swirl(S.door,lazy.blades);for(let i=0;i<6;i++){const h=i*Math.PI/3;m4.compose(a.set(at[0]+Math.sin(h)*(.735+.16*S.lock),.405,at[1]+Math.cos(h)*(.735+.16*S.lock)),q.setFromAxisAngle(UP,h),one);lazy.locks.setMatrixAt(i,m4)}lazy.locks.instanceMatrix.needsUpdate=true
  mast.position.y=lerp(-.36,1.18,S.lift);sleeve.position.y=lerp(-.55,.62,Math.min(1,S.lift*.96));mast.visible=S.door>.02;fingers.forEach((f,i)=>f.rotation.z=(i?-1:1)*S.claw*.62)
 }
 const solve=(shoulder,target,reach,out)=>{ // two links of 1.45 and 1.30 to a point: gives the elbow
  d.subVectors(target,shoulder);const l=clamp(d.length(),.4,2.72);d.normalize();const x=(1.45**2-1.3**2+l*l)/(2*l),h=Math.sqrt(Math.max(0,1.45**2-x*x));b.crossVectors(d,UP).normalize();b.crossVectors(b,d).normalize();out.copy(shoulder).addScaledVector(d,x).addScaledVector(b,h);return l
 }
 const look=(from,to,out)=>out.compose(from,q.setFromRotationMatrix(m4.lookAt(to,from,UP)),one),M=new T.Matrix4(),elbow=new V(),wrist=new V(),chipAt=new V(),goal=new V()
 const heads=SHOULDERS.map(()=>({w:new V(),t:new V(),set:false}))
 function aim(dt,player,time=0){
  if(!loaded)return
  grip.getWorldPosition(chipAt);root.worldToLocal(chipAt);const awake=state!=='sealed'&&S.lift>.5,hunt=trap>0&&player
  heads.forEach((h,i)=>{
   const s=SHOULDERS[i],o=i*2.1;if(hunt){goal.copy(player).y+=-.12;c.subVectors(goal,s).setY(0).normalize();wrist.copy(s).addScaledVector(c,1.75+.12*Math.sin(time*2+o)).y-=1.75+.2*Math.sin(time*1.3+o)}
   else if(awake){goal.copy(chipAt);c.set(at[0]-s.x,0,at[1]-s.z).normalize();wrist.copy(s).addScaledVector(c,.75+.16*Math.sin(time*.7+o));wrist.x+=c.z*.35*Math.sin(time*.5+o);wrist.z-=c.x*.35*Math.sin(time*.5+o);wrist.y-=2.25+.25*Math.sin(time*.6+o*1.7)}
   else{c.set(s.x-at[0],0,s.z-at[1]).normalize();wrist.copy(s).addScaledVector(c,.9).y-=1.1;goal.copy(wrist).y-=1.4}
   const k=h.set?1-Math.exp(-dt*(hunt?7:3)):1;h.set=true;h.w.lerp(wrist,k);h.t.lerp(goal,k);solve(s,h.w,0,elbow)
   look(s,elbow,M);lazy.links[0].setMatrixAt(i,M);look(elbow,h.w,M);lazy.links[1].setMatrixAt(i,M);look(h.w,h.t,M);lazy.links[2].setMatrixAt(i,M)
   const on=hunt?.55:awake&&chip.visible?ease(t,1.35,1.9)*.42*(.75+.25*Math.sin(time*9+o)):0;c.subVectors(h.t,h.w).normalize();a.copy(h.w).addScaledVector(c,.38);b.copy(h.t);if(!hunt){b.x+=.10*Math.sin(time*2.3+o);b.y+=.12*Math.sin(time*3.1+o*2)}else b.addScaledVector(c,-.5);beam(i,a,b,hunt?.005:.004,hunt?0xff2416:0x66e8ff,on)
  });lazy.links.forEach(l=>l.instanceMatrix.needsUpdate=true)
  guns.forEach((g,i)=>{
   g.out=damp(g.out,hunt||trap>0?1:0,hunt?6:2.5,dt);const fx=Math.sin(g.turn),fz=Math.cos(g.turn);a.set(g.p.x+fx*(-.55+.62*g.out),g.p.y,g.p.z+fz*(-.55+.62*g.out));if(player&&trap>0)goal.copy(player).y-=.25;else goal.set(a.x+fx*3,a.y-.2,a.z+fz*3)
   g.t??=goal.clone();g.t.lerp(goal,1-Math.exp(-dt*5));look(a,g.t,M);lazy.guns.setMatrixAt(i,M);c.subVectors(g.t,a).normalize();b.copy(a).addScaledVector(c,.82);d.copy(g.t).addScaledVector(c,-.4);const to=d.clone();beam(3+i,b,to,.0045,0xff1c10,g.out>.8&&trap>0?.6:0)
  });lazy.guns.instanceMatrix.needsUpdate=true;beams.instanceMatrix.needsUpdate=true;beams.instanceColor.needsUpdate=true
 }
 const once={},do_=(n,f)=>{if(!once[n]){once[n]=1;f()}}
 return {mat,chip,guns,plain,get state(){return state},get ready(){return ready},get out(){return S.lift>.3},light,
  on(f){event=f},
  prepare(renderer){const e=labEnvironment(renderer);mat.envMap=e;if(lazy.chip)lazy.chip.envMap=e},
  open(){if(state==='sealed'){state='opening';t=0}},
  // The chip comes away into his hand and the vault goes home.
  take(player){if(!ready)return;ready=false;state='taken';t=0;trap=0;chip.getWorldPosition(a);root.worldToLocal(a);takeFrom=a.clone();root.add(chip);chip.position.copy(a);chip.quaternion.copy(holder.quaternion)},
  // Straight to the end of it, for starting the fight without him.
  skip(){ready=false;state='taken';t=9;trap=0;chip.visible=false},
  spring(){trap=.001},stand(){trap=0},
  reset(){state='sealed';t=0;ready=false;trap=0;holo=0;Object.assign(S,{lock:0,door:0,lift:0,claw:0,turn:0});for(const k in once)delete once[k];grip.add(chip);chip.position.set(0,0,0);chip.rotation.set(0,0,0);chip.scale.setScalar(1);chip.visible=true;for(const g of guns)g.out=0;for(const g of lazy.shutters||[])g.visible=false,g.position.y=9.2;pose()},
  // power: how much of the room's light is on. player: his eye, in the room's own space.
  tick(dt,time,{power=1,heat=0,player}){
   t+=dt;alarm=heat;if(trap>0)trap+=dt
   if(player){const want=Math.atan2(player.x-at[0],player.z-at[1]);holder.rotation.y+=Math.atan2(Math.sin(want-holder.rotation.y),Math.cos(want-holder.rotation.y))*(1-Math.exp(-dt*3))}
   if(state==='opening'){
    do_('lock',()=>event('lock'));S.lock=ease(t,.05,.35)
    if(t>.42){do_('door',()=>event('door'));S.door=ease(t,.42,.95);if(t<1.5&&dt&&Math.random()<dt*42){const h=Math.random()*6.3;fog.puff(at[0]+Math.sin(h)*.4,.42,at[1]+Math.cos(h)*.4,{vx:Math.sin(h)*1.1,vy:.5+Math.random(),vz:Math.cos(h)*1.1,life:1.3,size:.62,color:0x7d9aa6,wide:.1})}}
    if(t>.98){do_('rise',()=>{event('rise');burst(a.set(at[0],.45,at[1]).clone(),UP,26,4.5,0x9feeff)});const s=clamp((t-.98)/.52,0,1),o=s-1;S.lift=1+2.1*o*o*o+1.1*o*o}
    grip.rotation.y=(1-ease(t,1.0,2.3))*-7.4;if(t>1.55)do_('stop',()=>event('stop'));if(t>1.75){do_('holo',()=>event('holo'));holo=ease(t,1.75,2.3)}
    if(t>2.3){state='open';ready=true;grip.rotation.y=0}
   }else if(state==='open'){grip.rotation.y=.09*Math.sin(time*.8);grip.rotation.x=.03*Math.sin(time*1.1)}
   else if(state==='taken'){
    S.claw=ease(t,0,.14);holo=1-ease(t,.05,.3)
    if(player&&chip.visible){const s=ease(t,.12,.62);b.copy(player);const h=holder.rotation.y;b.x-=Math.sin(h)*.34;b.z-=Math.cos(h)*.34;b.y-=.26;chip.position.lerpVectors(takeFrom,b,s);chip.position.y+=.10*Math.sin(s*Math.PI);chip.scale.setScalar(1-.45*s);chip.rotation.set(-.9*s,h+.5*s,0);if(t>.74)chip.visible=false}
    if(t>.62){do_('drop',()=>event('drop'));S.lift=1-ease(t,.62,.9);S.door=1-ease(t,.86,1.05);S.lock=1-ease(t,1.05,1.2)}
   }
   pose();aim(dt,player,time)
   if(lazy.shutters){const drop=trap>0?ease(trap,.35,.8):state==='taken'&&trap===0?1:0;lazy.shutters.forEach(g=>{const y=trap>0?9.2*(1-drop**2):drop?0:9.2;g.position.y=y;g.visible=y<9});if(trap>.8)do_('shut',()=>event('shut'))}
   const open=S.door*(state==='taken'?1-ease(t,.6,.9):1),beat=.5+.5*Math.sin(time*2.2),flash=Math.sin(time*13)>0?1:.15,gl=mat.glow.value
   gl[VAULT]=state==='sealed'?.10+.16*beat*(1-heat):(1.25-.95*heat)*(.4+.6*Math.max(open,.3));gl[SMALL]=.75-.35*heat;gl[AMBER]=state==='opening'&&t<2?1.7*flash:heat>.4?.2:.55;gl[TRAP]=heat*(.75+.75*beat)+(trap>0?1.2:0);gl[WORK]=power*(1-.6*heat)*1.1;gl[SCREEN]=.10+.10*power*(1-.5*heat)
   mat.envMapIntensity=.10+.95*power;mat.mood.value.setRGB(1-.25*heat,1-.86*heat,1-.90*heat)
   if(lazy.chip){lazy.chip.emissiveIntensity=(.9+.5*Math.sin(time*3))*(S.lift>.2?1:0)+(S.lift>.2?.5:0);lazy.chip.envMapIntensity=.5+.8*power}
   light.intensity=open*(2.6+.4*Math.sin(time*3)+7*Math.exp(-Math.max(0,t-.5)*1.4)*(state==='opening'?1:0))*(1-heat);light.position.y=lerp(.5,1.75,S.lift);light.position.z=.95*Math.cos(holder.rotation.y);light.position.x=.95*Math.sin(holder.rotation.y)
   glowUp.material.uniforms.k.value=open*(1-heat)*(.085+.38*Math.exp(-Math.max(0,t-.6)*1.6)*(state==='opening'?1:0));read.material.uniforms.k.value=S.lift>.9&&chip.visible&&state!=='taken'?.30*ease(t,1.3,1.8):0
   for(const p of panels){p.material.uniforms.k.value=holo;p.material.uniforms.t.value=time;p.visible=holo>.01}ring.material.opacity=holo*.75;ring.rotation.z=time*.5;ring2.rotation.z=-time*.8;ring.visible=ring2.visible=holo>.01
   const g=tube.material.uniforms;g.t.value=time;g.k.value=.35+.65*Math.max(power,heat);g.red.value=heat
  }}
}
