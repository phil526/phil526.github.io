// Military troops for the tower floors: four private-military soldier looks and the white combat android.
// Models and clips come from tools/make_troops.py (MakeHuman bodies, urban camo, plate carriers with real
// thickness, helmets, a gas mask, NVGs, a cap, two-handed rifles held by IK in every clip; the android's white
// plates, black joints, dome head with a red visor slit, cabling, lit chest and spine). One skinned mesh and one
// draw call per troop, about 21k triangles for a soldier; each has a model and two maps in models/troops/.
// The soldiers' legs, backs and heads move from real motion-capture recordings (tools/mocap.py, human_clips.py).
//
// trooper(i) / combatAndroid() return straight away with a simple stand-in; the skinned model swaps in as soon as
// the file has loaded (it starts loading when callTroops() is first called; await troopsReady to be sure).
//   {g, p, body, head, pulse, aura}  g: feet at 0, faces +z, about 1.8 m.  pulse: muzzle (world position for
//   shots; shows the flash and aiming glow).  aura: helmet strobe / android visor glow (MeshBasicMaterial).
// animateTroop(e, dt, travel, t) reads e.duck e.alert e.burst e.lean e.flinch e.stun e.strike e.down e.dormant
// e.timer e.mood e.idle e.gait and blends the clips: idle radio rest talk patrol march search aimWalk jog sprint back turnL turnR ready aim crouchIdle crouchAim crouchWalk strafeL strafeR
// hit stunned die1 die2 die3 signal (+ slam and dormant for the android). Walk clips are speed-matched to travel.
// droneDetail(group) adds panel seams, vents, fins, skids, cabling, stripes and lights to a flying drone.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {clone as skClone} from 'three/addons/utils/SkeletonUtils.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {detailMaps,weathered} from './kit'

const LOOKS=['rifleman','heavy','scout','officer'],CAST=[...LOOKS,'android']
const files=import.meta.glob('./models/troops/*',{query:'?url',import:'default',eager:true}),file=n=>files['./models/troops/'+n]
const time={value:0},restScale={value:.00012} // the file stores positions as whole numbers
// Everyone has painted cloth, webbing and armour of their own (base and relief maps on the second UV set).
// The first UV set flags lit parts in x (strobes, sights, visor, chest core) and hard or metal parts in y.
const paint=new T.TextureLoader(),skins={}
function skinOf(name){
 if(skins[name])return skins[name]
 const load=(k,srgb)=>{const t=paint.load(file(`${name}_${k}.webp`));t.flipY=false;t.channel=1;t.anisotropy=4;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
 const m=new T.MeshStandardMaterial({map:load('base',true),normalMap:load('normal'),normalScale:new T.Vector2(1.15,1.15),roughness:.78,metalness:0})
 m.rest={value:restScale.value};m.onBeforeCompile=dress(m.rest,{value:new T.Vector4(...EDGE[name]||[0,0,0,1])});m.customProgramCacheKey=()=>'troop';return skins[name]=m
}
// Kurogane (tools/make_boss.py) is painted the way the hunter's gun is: his own full set of maps for skin and for
// metal, a room to reflect in his armour, hair cards, and red lamps that burn as hard as he is fighting.
const PAINTED=['kurogane','owner'],coats={}
// Models whose materials are made elsewhere, a fresh set for every body: name -> () => ({material name: material}).
export const tailors={}
// The doctors (tools/make_doctors.py): one full set of maps for skin and clothes, one sheet for hair, brows and
// lashes, and two shapes the face can make: mouth open and eyes shut.
export const DOCTORS=['mori','ishii','voss','tanaka','okoro']
const CLINIC={body:['.02,.01,.01','.05,.06,.07','.17,.18,.19',.30],hair:['.02,.01,.01','.10,.11,.12','.16,.17,.18',.30]},own=n=>PAINTED.includes(n)||DOCTORS.includes(n)||!!tailors[n]
// red: the edge light from the alarm; cold: the one from above; fill: what the room gives back; own: how much of the
// red light on them is taken back out so their own colours show.
const LIT={kurogane:{body:['.36,.04,.05','.10,.15,.20','.16,.17,.19',.72],gear:['.40,.04,.05','.20,.28,.36','.62,.64,.68',.6],hair:['.30,.03,.04','.12,.15,.18','.15,.16,.18',.6],env:1.7},
 owner:{body:['.16,.03,.03','.05,.07,.09','.12,.13,.14',.70],gear:['.14,.02,.02','.05,.06,.08','.10,.11,.12',.70],hair:['.12,.03,.03','.08,.10,.12','.10,.11,.12',.70],env:1.15}}
function coat(name){
 if(coats[name])return coats[name]
 const load=(k,srgb)=>{const t=paint.load(file(`${name}_${k}.webp`));t.flipY=false;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
 const lit=LIT[name]||CLINIC,rim=(m,[red,cold,fill,own])=>{m.transparent=true;m.customProgramCacheKey=()=>'boss'+red+fill;m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
  // The room is lit red for the fight; most of that is taken back out so his own colours show
  outgoingLight=mix(outgoingLight,diffuseColor.rgb*dot(outgoingLight,vec3(.42,.42,.16))/(dot(diffuseColor.rgb,vec3(.34,.50,.16))+.035),${own.toFixed(2)});float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);vec3 upw=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);
  outgoingLight+=(vec3(${red})*(.45+.55*max(0.,-normal.x))+vec3(${cold})*(.5+.5*dot(normal,upw)))*rim+diffuseColor.rgb*vec3(${fill})*(.55+.6*dot(normal,upw));
  #include <opaque_fragment>`)};return m}
 const full=(part,o)=>{const orm=load(part+'_orm');return new T.MeshStandardMaterial({map:load(part+'_base',true),roughnessMap:orm,metalnessMap:orm,aoMap:orm,normalMap:load(part+'_normal'),roughness:1,metalness:1,...o})}
 if(!LIT[name]){const c={p_body:rim(full('body',{normalScale:new T.Vector2(1,1),aoMapIntensity:1.1}),lit.body),p_hair:rim(new T.MeshStandardMaterial({map:load('hair',true),alphaTest:.42,side:T.DoubleSide,roughness:.5}),lit.hair)};c.p_body.transparent=c.p_hair.transparent=false;c.p_gear=c.p_body;c.all=Object.values(c);return coats[name]=c}
 const hair=load('hair',true),c={p_body:rim(full('body',{normalScale:new T.Vector2(1.05,1.05),aoMapIntensity:1.3}),lit.body),p_gear:rim(full('gear',{envMapIntensity:lit.env}),lit.gear),p_hair:rim(new T.MeshStandardMaterial({map:hair,alphaTest:.42,side:T.DoubleSide,roughness:.46}),lit.hair),
  led:new T.MeshBasicMaterial({color:0xff2418,transparent:true}),p_eyes:new T.MeshBasicMaterial({color:0xff3020,transparent:true})}
 c.all=Object.values(c);return coats[name]=c
}
// The room they stand in, for anything polished to reflect.
export function reflect(map){for(const n of PAINTED)for(const m of coat(n).all)if(m.isMeshStandardMaterial)m.envMap=map}
// edge: a rim light of a person's own (colour), and how much of the usual one they catch (w).
const EDGE={chemist:[0,0,0,.25],analyst:[0,0,0,.25]}
const dress=(rest,edge)=>s=>{
 s.uniforms.time=time;s.uniforms.edge=edge;s.uniforms.restScale=rest;s.uniforms.relief={value:detailMaps()}
 // A close weave from the shared detail maps, laid over the body where it stood in its rest
 // pose so the cloth never swims.
 s.vertexShader='varying vec2 vFlag;varying vec3 rest,restN;varying mat3 toView;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n vFlag=uv;rest=position;restN=normal;').replace('#include <skinnormal_vertex>',`#include <skinnormal_vertex>
 #ifdef USE_SKINNING
 toView=normalMatrix*mat3(skinMatrix);
 #else
 toView=normalMatrix;
 #endif`)
 s.fragmentShader='varying vec2 vFlag;varying vec3 rest,restN;varying mat3 toView;\nuniform float time,restScale;uniform vec4 edge;uniform sampler2DArray relief;\nvec3 weave;float wear;\n'+s.fragmentShader
 .replace('#include <color_fragment>',`#include <color_fragment>
 vec3 an=abs(normalize(restN));float hard=step(.45,vFlag.y);
 vec2 at=(an.y>.62?rest.xz:an.x>an.z?rest.zy:rest.xy)*restScale;
 vec3 rel=texture(relief,vec3(at*(hard>.5?2.6:4.2),hard>.5?5.:4.)).rgb;
 weave=vec3((rel.rg*2.-1.)*(hard>.5?.3:.42),0.);wear=rel.b;
 float far=smoothstep(9.,22.,length(vViewPosition));weave*=1.-far;
 diffuseColor.rgb*=1.+(rel.b-.5)*.5*(1.-far*.6);`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 n0=normalize(restN),tx=an.x>an.z&&an.y<=.62?vec3(0.,0.,1.):vec3(1.,0.,0.),ty=an.y>.62?vec3(0.,0.,1.):vec3(0.,1.,0.);
 normal=normalize(normal+normalize(toView*tx+1e-5)*weave.x*.6+normalize(toView*ty+1e-5)*weave.y*.6);}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.3+.35*(1.-wear),vFlag.y);')
 .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor=mix(metalnessFactor,.5,vFlag.y);')
 .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*vFlag.x*(2.6+.5*sin(time*4.+vViewPosition.y*6.));')
 .replace('#include <opaque_fragment>',`
 // Hard plates and gear catch the neon along their edges; cloth stays matte.
 float rim=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),3.5);
 outgoingLight+=mix(vec3(.05,.065,.085),vec3(.26,.36,.46),vFlag.y)*rim*(.35+diffuseColor.g*4.)*edge.w+edge.rgb*rim;
 outgoingLight+=vFlag.y*diffuseColor.rgb*vec3(.05,.06,.08)*(.6+.4*normal.y);
 outgoingLight+=diffuseColor.rgb*vec3(.17,.18,.2)*(.75+.35*normal.y);
 #include <opaque_fragment>`)
}

const src={}
let ready=false
const pending=[]
export const gait={}
const MOVING={patrol:1,march:1,search:1,aimWalk:1,jog:1,sprint:1,back:1,crouchWalk:1,strafeL:1,strafeR:1}
const bone=(root,n)=>{let f;root.traverse(o=>{if(!f&&o.isBone&&(o.name===n||new RegExp('^'+n+'_\\d+$').test(o.name)))f=o});return f}
const node=(root,n)=>{let f;root.traverse(o=>{if(!f&&(o.name===n||new RegExp('^'+n+'_\\d+$').test(o.name)))f=o});return f}

const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder)
// Nobody meets them before the first floor, so the opening's files go first
let called;const call=new Promise(r=>{called=r})
export const callTroops=()=>called()
export const troopsReady=call.then(()=>Promise.all(CAST.map(n=>loader.loadAsync(file(n+'.glb')).then(g=>{
 src[n]=g;const s=skinOf(n);g.scene.traverse(o=>{if(o.isSkinnedMesh)s.rest.value=o.scale.x});measure(n)
 for(let i=pending.length;i--;)if(pending[i].look===n)attach(pending.splice(i,1)[0])
})))).then(()=>ready=true,err=>{console.warn('troops',err);return false})

function rig(name){
 const root=skClone(src[name].scene.getObjectByName(name))
 const mine=tailors[name]?tailors[name]():own(name)&&coat(name),faces=[]
 root.traverse(o=>{if(o.isMesh){if(o.morphTargetInfluences)faces.push(o);o.material=mine?mine[o.material.name]||mine.p_gear:skinOf(name);o.frustumCulled=false;o.castShadow=false}})
 // Drawn only when in view: a ball big enough for any pose, lying down included.
 root.updateMatrixWorld(true)
 root.traverse(o=>{if(o.isSkinnedMesh){const k=new T.Matrix4().copy(o.matrixWorld).invert();o.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),2.4).applyMatrix4(k);o.frustumCulled=true}})
 const mixer=new T.AnimationMixer(root),actions={}
 for(const c of src[name].animations)if(c.name.startsWith(name+'|')){
  const a=mixer.clipAction(c),k=c.name.split('|')[1];a.w=0;actions[k]=a
  if(/^(die1|die2|die3|hit|slam|signal)$/.test(k)){a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true}
 }
 return {root,mixer,actions,head:bone(root,'head'),neck:bone(root,'neck_01'),spine:bone(root,'spine_03'),back:['spine_01','spine_02','spine_03'].map(n=>bone(root,n)),muzzle:node(root,name+'_muzzle'),glow:node(root,name+'_aura'),coat:mine||null,faces}
}
// Everyone else built the same way (tools/make_elite.py): loaded when first asked for. An actor plays its clips by
// name, one fading into the next, and is told where to stand; whoever owns it decides what it does.
const wanted={}
// The people who only stand and work share one recording of somebody throwing his weight from leg to leg, which
// has their heads going from side to side like a pendulum. Their hands keep all of it, the rest of them very little.
const STANDING=/\|(stand|folded|point|talk|idle|tablet|type)$/,ARMS=/^(clavicle|upperarm|lowerarm|hand|thumb|index|middle|ring|pinky)/
function steady(clips){
 const q=new T.Quaternion(),mid=new T.Quaternion()
 if(clips.some(c=>c.name.endsWith('|type')))for(const c of clips)if(STANDING.test(c.name))for(const t of c.tracks){
  if(ARMS.test(t.name))continue
  const v=t.values,n=t.getValueSize(),mean=new Array(n).fill(0),keep=/^(head|neck)/.test(t.name)?.3:.1
  for(let i=0;i<v.length;i+=n){let same=0;for(let j=0;j<n;j++)same+=v[i+j]*v[j];for(let j=0;j<n;j++)mean[j]+=v[i+j]*(n===4&&same<0?-1:1)*n/v.length}
  if(n===4){mid.fromArray(mean).normalize();for(let i=0;i<v.length;i+=4)q.fromArray(v,i).slerp(mid,1-keep).toArray(v,i)}
  else if(n===3)for(let i=0;i<v.length;i++)v[i]=mean[i%3]+(v[i]-mean[i%3])*keep
 }
}
export function cast(name){
 return wanted[name]??=loader.loadAsync(file(name+'.glb')).then(g=>{src[name]=g;steady(g.animations);if(!own(name)){const s=skinOf(name);g.scene.traverse(o=>{if(o.isSkinnedMesh)s.rest.value=o.scale.x})}measure(name);for(let i=pending.length;i--;)if(pending[i].look===name)attach(pending.splice(i,1)[0])}).catch(e=>console.warn(name,e))
}
export function actor(name){
 const g=new T.Group(),shade=blob();g.add(shade)
 const a={g,p:g.position,name,actions:{},cur:null,rate:1,shade,ready:false,
  // clip, fade: seconds to blend, rate: speed, from: seconds in, once: stop on the last frame
  play(clip,{fade=.22,rate=1,from=0,once=false,again=false}={}){
   if(!a.ready){a.first=[clip,{rate,from,once}];return}
   const n=a.actions[clip];if(!n)return
   if(a.cur===n&&!again){n.setEffectiveTimeScale(rate);return}
   n.reset();n.time=from;n.setLoop(once?T.LoopOnce:T.LoopRepeat,once?1:Infinity);n.clampWhenFinished=once;n.setEffectiveTimeScale(rate);n.setEffectiveWeight(1);n.play()
   if(a.cur&&a.cur!==n){if(fade)n.crossFadeFrom(a.cur,fade,false);else a.cur.stop()}
   a.cur=n;a.clip=clip
  },
  // Walks or runs at v metres a second without skating.
  travel(clip,v,o={}){a.play(clip,{...o,rate:v/(gait[name]?.[clip]||1.4)/g.scale.z})},
  length:clip=>a.actions[clip]?.getClip().duration||1,
  // saying: how far the mouth is open at each moment of a line, at 30 a second, see voice() in sound.js
  saying:null,said:0,lid:1+Math.random()*4,
  say(line){a.saying=line;a.said=0},
  // Where he is looking, or null: head and neck turn to it over whatever the clip has them doing.
  gaze:null,
  tick(dt){
   if(a.look)a.look.undo()
   a.mixer?.update(dt);a.look?.turn(dt,a.gaze,g);if(!a.faces?.length)return
   let open=0;if(a.saying){a.said+=dt;const i=Math.floor(a.said*30);if(i>=a.saying.length)a.saying=null;else open=a.saying[i]}
   if((a.lid-=dt)<0)a.lid=2.2+Math.random()*3.6;const shut=a.lid<.16?Math.sin(Math.PI*a.lid/.16):0
   for(const m of a.faces){m.morphTargetInfluences[0]+=(open-m.morphTargetInfluences[0])*(1-Math.exp(-dt*26));m.morphTargetInfluences[1]=shut}
   if(a.pad)a.pad.visible=a.clip==='tablet'}}
 cast(name).then(()=>{if(!src[name])return;const m=rig(name);Object.assign(a,m,{g,ready:true});a.hilt=node(m.root,name+'_hilt');a.tip=node(m.root,name+'_tip');if(DOCTORS.includes(name))a.look=looker(m);g.add(m.root);if(DOCTORS.includes(name))a.pad=slate(bone(m.root,'hand_l'),a.actions)
  if(a.first){const [c,o]=a.first;a.play(c,{...o,fade:0})}else a.play('idle',{fade:0})})
 return a
}
// The tablet they read from, held in the left hand and only there while they are reading.
const slab=new T.BoxGeometry(.17,.245,.009),face=new T.PlaneGeometry(.152,.225)
const gq=new T.Quaternion(),gp=new T.Quaternion(),gw=new T.Quaternion(),gv=new T.Vector3(),gf=new T.Vector3(),ga=new T.Vector3()
function looker(m){
 const list=[[m.neck,.4],[m.head,.75]].filter(([b])=>b).map(([b,k])=>({b,k,own:b.quaternion.clone(),ahead:new T.Vector3(0,0,1).applyQuaternion(b.getWorldQuaternion(gq).invert())})),at=new T.Vector3();let hold=0,t=Math.random()*9
 return {
  undo(){for(const o of list)o.b.quaternion.copy(o.own)},
  turn(dt,to,g){
   for(const o of list)o.own.copy(o.b.quaternion)
   t+=dt;m.root.position.y=.0025*Math.sin(t*1.7)
   if(to){if(hold<.01)at.copy(to);else at.lerp(to,1-Math.exp(-dt*5))}
   hold+=((to?1:0)-hold)*(1-Math.exp(-dt*3.5));if(hold<.01)return
   g.updateWorldMatrix(false,true)
   for(const o of list){
    // Turn what the head faces towards the point, as far as a neck goes.
    o.b.updateWorldMatrix(true,false);o.b.getWorldQuaternion(gw);o.b.getWorldPosition(gv);gf.copy(o.ahead).applyQuaternion(gw);ga.subVectors(at,gv).normalize()
    const angle=gf.angleTo(ga);if(angle<.001)continue
    gq.setFromUnitVectors(gf,ga);gp.identity().slerp(gq,Math.min(1,.95/angle)*o.k*hold)
    // From the world into the bone's own parent.
    o.b.parent.getWorldQuaternion(gq);o.b.quaternion.premultiply(gq.clone().invert().multiply(gp).multiply(gq))
   }
  }
 }
}
function slate(hand){
 if(!hand)return null
 const g=new T.Group(),back=new T.Mesh(slab,new T.MeshStandardMaterial({color:0x15191d,roughness:.4,metalness:.5})),glass=new T.Mesh(face,new T.MeshBasicMaterial({color:0x9fe9ff}))
 glass.position.z=.0052;g.add(back,glass);hand.add(g);const s=hand.getWorldScale(new T.Vector3());g.scale.setScalar(1/s.x);g.visible=false;return g
}
// How far the planted foot travels per second in each moving clip, so feet never skate.
function measure(name){
 const m=rig(name),feet=[bone(m.root,'foot_l'),bone(m.root,'foot_r')],w=new T.Vector3()
 gait[name]={}
 for(const clip of Object.keys(MOVING)){
  const a=m.actions[clip];if(!a)continue
  a.reset().play();a.setEffectiveWeight(1);const d=a.getClip().duration,n=24
  let prev=null,sum=0,cnt=0
  for(let i=0;i<=n;i++){
   m.mixer.setTime(d*i/n);m.root.updateMatrixWorld(true)
   const ps=feet.map(f=>f.getWorldPosition(w.set(0,0,0)).clone()),low=ps[0].y<ps[1].y?0:1
   if(prev&&prev.low===low){sum+=Math.hypot(ps[low].x-prev.ps[low].x,ps[low].z-prev.ps[low].z);cnt+=d/n}
   prev={low,ps}
  }
  a.stop();gait[name][clip]=cnt?sum/cnt:1.3
 }
}

// ---------------------------------------------------------------- muzzle flash, aiming glow, strobe
let flashTex
function flashTexture(){
 if(flashTex)return flashTex
 const c=document.createElement('canvas');c.width=c.height=64
 const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,1,32,32,31)
 gr.addColorStop(0,'rgba(255,250,230,1)');gr.addColorStop(.25,'rgba(255,190,90,.85)');gr.addColorStop(1,'rgba(255,90,20,0)')
 x.fillStyle=gr;x.fillRect(0,0,64,64)
 return flashTex=new T.CanvasTexture(c)
}
const glowMat=c=>new T.SpriteMaterial({map:flashTexture(),color:c,blending:T.AdditiveBlending,depthWrite:false,transparent:true})
function muzzle(android){
 const g=new T.Object3D()
 const flash=new T.Sprite(glowMat(0xffffff));flash.scale.setScalar(.34);g.add(flash)
 const dot=new T.Sprite(glowMat(android?0xff3020:0xff5a2a));dot.scale.setScalar(.09);g.add(dot)
 g.userData={flash,dot};g.visible=false
 return g
}
function auraMesh(android){
 const m=new T.Mesh(new T.SphereGeometry(android?.02:.012,8,6),new T.MeshBasicMaterial({color:android?0xff2a1e:0xff3a2a,transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}))
 if(android)m.scale.set(2.3,.38,.45)
 return m
}
let blobTex
function blob(){
 if(!blobTex){
  const c=document.createElement('canvas');c.width=c.height=64
  const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,2,32,32,31)
  gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64)
  blobTex=new T.CanvasTexture(c)
 }
 const m=new T.Mesh(new T.PlaneGeometry(.95,.95),new T.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false}))
 m.rotation.x=-Math.PI/2;m.position.y=.012;m.renderOrder=-1
 return m
}

// ---------------------------------------------------------------- stand-in until the file has loaded
function standIn(android){
 const col=android?0xd8dbe0:0x30353c,dark=0x15171a
 const parts=[]
 const add=(geo,x,y,z,c)=>{geo.translate(x,y,z);const n=geo.attributes.position.count,a=new Float32Array(n*3),cc=new T.Color(c)
  for(let i=0;i<n;i++)cc.toArray(a,i*3);geo.setAttribute('color',new T.BufferAttribute(a,3));parts.push(geo.index?geo.toNonIndexed():geo)}
 add(new T.BoxGeometry(.38,.56,.24),0,1.3,0,col)
 add(new T.BoxGeometry(.3,.2,.2),0,.94,0,dark)
 for(const s of [-1,1]){add(new T.BoxGeometry(.13,.84,.15),s*.1,.42,0,col);add(new T.BoxGeometry(.1,.52,.11),s*.25,1.28,.08,col)}
 add(new T.SphereGeometry(.12,10,8),0,1.7,0,android?0xe8eaee:0x3a4048)
 add(new T.BoxGeometry(.06,.08,.7),-.12,1.3,.35,dark)
 for(const g of parts){g.deleteAttribute('uv')}
 return new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.6}))
}

export function wrapper(name){
 const android=name==='android'
 const g=new T.Group(),body=new T.Group();g.add(body);g.add(blob())
 const head=new T.Object3D(),pulse=muzzle(android),aura=auraMesh(android),stand=standIn(android)
 body.add(stand);head.position.set(0,1.7,0);body.add(head)
 pulse.position.set(-.12,1.3,.72);body.add(pulse);aura.position.set(0,1.82,-.08);body.add(aura)
 const e={g,p:g.position,body,head,pulse,aura,look:name,android,model:null,stand,
  duck:0,alert:false,burst:0,lean:0,flinch:0,stun:0,strike:0,down:0,dormant:false,timer:3,
  die:android?Math.random()<.5?'die1':'die2':['die1','die2','die3'][Math.floor(Math.random()*3)],lastFlinch:0,signal:0,wasAlert:false}
 if(src[name])attach(e);else pending.push(e)
 return e
}
function attach(e){
 const m=rig(e.look)
 e.body.remove(e.stand);e.stand.geometry.dispose();e.stand=null
 e.body.add(m.root);e.model=m
 if(m.head){m.head.add(e.head);e.head.position.set(0,.09,.02)}
 if(m.muzzle){m.muzzle.add(e.pulse);e.pulse.position.set(0,0,0)}
 if(m.glow){m.glow.add(e.aura);e.aura.position.set(0,0,0)}
 m.root.updateMatrixWorld(true)
}

export function trooper(i=0){return wrapper(LOOKS[((i%LOOKS.length)+LOOKS.length)%LOOKS.length])}
export function combatAndroid(){return wrapper('android')}

// ---------------------------------------------------------------- animation
const damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt))
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
// A person: stride and step picked from how he is really travelling, seen from his own hips.
function human(e,W,A,c){
 const v=Math.hypot(e.ahead,e.across),up=e.aimed&&!e.running
 if(v>.32){
  const side=Math.abs(e.across)/(Math.abs(e.ahead)+Math.abs(e.across)),k=up?smooth((side-.2)/.6):0
  if(k>0)W[e.across>0?'strafeL':'strafeR']=k*(1-c)
  const on=(1-k)*(1-c)
  if(e.ahead<-.2&&up)W.back=on
  else{
   const j=smooth((v-2.1)/.7),r=smooth((v-3.5)/.8),walk=up?(e.mood==='fight'?'aimWalk':'search'):e.gait||'patrol'
   W[walk]=on*(1-j);W.jog=on*j*(1-r);W.sprint=on*r
  }
  W.crouchWalk=c
 }else if(e.signal>0&&c<.5)W.signal=1
 else{
  const turn=c<.4?smooth((Math.abs(e.turning)-.35)/.7):0,still=e.mood==='fight'?'aim':e.mood==='hunt'||e.idle==='look'||e.mood==='curious'?'ready':A[e.idle]?e.idle:'idle'
  W[still]=(1-c)*(1-turn);W[e.turning>0?'turnL':'turnR']=(1-c)*turn;W[e.mood==='fight'&&e.alert?'crouchAim':'crouchIdle']=c
 }
}
// Turns the back, neck and head on top of the clip, about the world's upright.
const upright=new T.Vector3(),twistBy=new T.Quaternion()
function swivel(b,a){
 if(!b||Math.abs(a)<.002)return
 const m=b.parent.matrixWorld.elements;upright.set(m[1],m[5],m[9]).normalize()
 b.quaternion.premultiply(twistBy.setFromAxisAngle(upright,a))
}
export function animateTroop(e,dt,travel,t){
 time.value=t
 const fire=e.blink>0?Math.min(1,e.blink/.09):0
 const dead=e.down>0
 // muzzle: aiming glow while the shot charges, a flash when it goes
 e.pulse.visible=!dead&&!!e.alert&&!e.dormant&&(e.timer<.7||fire>0)
 if(e.pulse.visible){
  const {flash,dot}=e.pulse.userData
  flash.visible=fire>0;flash.scale.setScalar(.18+.42*fire*(.7+.3*Math.random()));flash.material.rotation=Math.random()*6.3
  dot.visible=fire<=0;dot.scale.setScalar(.05+.09*Math.max(0,1-e.timer/.7))
 }
 e.aura.visible=!dead
 if(!dead){
  if(e.android)e.aura.material.opacity=e.dormant?.25:(e.alert?.95:.7)*(e.stun>0?.4+.6*Math.random():1)
  else e.aura.material.opacity=(Math.sin(t*5.2+(e.slot||0))>.82)?1:.12
 }
 const m=e.model
 if(!m){   // stand-in: a simple bob, crouch and lean until the real model arrives
  e.body.position.y=-.38*smooth(e.duck/.6)+(dead?-.5*Math.min(1,e.down):0)
  e.body.rotation.z=-.12*e.lean;e.body.rotation.x=dead?-1.3*Math.min(1,e.down):.03*Math.sin(t*2)
  return
 }
 e.body.rotation.set(0,0,0);e.body.position.set(0,0,0)
 const speed=travel/Math.max(dt,1e-4),W={},A=m.actions
 let lock=null,lockTime=0
 if(dead){lock=A[e.die]?e.die:'die1';lockTime=Math.min(1,e.down)}
 else if(e.dormant)W.dormant=1
 else if(e.strike>0&&A.slam){lock='slam';lockTime=Math.min(1,Math.max(0,(.5-e.strike)/.5))}
 else if(e.stun>0)W.stunned=1
 else{
  const c=smooth((e.duck-.12)/.45),moving=speed>.3
  if(e.alert&&!e.wasAlert&&e.look==='officer')e.signal=1.4
  e.wasAlert=!!e.alert
  if(e.heading!==undefined)human(e,W,A,c)
  else if(moving){
   if(e.burst>.45&&c<.5)W.sprint=1
   else if(Math.abs(e.lean)>.45&&c<.5)W[e.lean>0?'strafeL':'strafeR']=1
   else{W[e.alert?'aimWalk':e.mood==='curious'||e.mood==='hunt'||e.mood==='fight'?'search':e.gait||'patrol']=1-c;W.crouchWalk=c}
  }else if(e.signal>0&&c<.5){W.signal=1}
  else{
   // Unaware he stands easy; once something is up the weapon comes up too.
   const still=e.mood==='fight'||e.mood==='hunt'||e.idle==='look'?'aim':A[e.idle]?e.idle:'idle'
   W[e.alert?'aim':still]=1-c;W[e.alert?'crouchAim':'crouchIdle']=c}
  e.signal=Math.max(0,e.signal-dt)
  // a fresh hit plays the flinch over whatever they are doing
  if(e.flinch>e.lastFlinch+.02&&A.hit){A.hit.reset().play();A.hit.w=1}
  if(A.hit&&A.hit.w>0)W.hit=Math.max(0,Math.min(1,e.flinch/.25))*.85
 }
 e.lastFlinch=e.flinch
 if(lock)W[lock]=1
 for(const k in A){
  const a=A[k],target=W[k]||0
  a.w=damp(a.w,target,k===lock?14:k==='hit'?18:e.mood==='calm'?4.5:7.5,dt)
  if(a.w>.004){
   if(!a.isRunning()){a.reset().play();if(MOVING[k]||/^(idle|aim|ready|talk|rest|turnL|turnR)$/.test(k))a.time=Math.random()*a.getClip().duration}
   a.setEffectiveWeight(a.w)
   if(k===lock){a.timeScale=0;a.time=lockTime*a.getClip().duration*.999}
   else if(MOVING[k]){const g=gait[e.look]?.[k]||1.3;a.timeScale=Math.min(1.9,Math.max(.45,speed/g))}
   else if(k==='turnL'||k==='turnR')a.timeScale=Math.min(2,Math.max(.6,Math.abs(e.turning||0)/1.1))
   else if(k==='signal'||k==='hit')a.timeScale=1
   else a.timeScale=1
  }else if(a.isRunning()){a.stop();a.w=0}
 }
 if(e.signal<=0&&A.signal&&A.signal.isRunning()&&!W.signal)A.signal.w=Math.min(A.signal.w,.5)
 m.mixer.update(dt)
 if(e.twist&&!dead&&!(e.stun>0)){
  // Shoulders and rifle follow his eyes when the weapon is up; otherwise mostly the head.
  const body=e.twist*(e.aimed&&!e.running?.86:.3),head=e.twist-body
  for(const b of m.back)swivel(b,body/3)
  swivel(m.neck,head*.4);swivel(m.head,head*.6)
 }
 // recoil: the shoulders rock back a touch with each shot
 if(fire>0&&m.spine){m.spine.rotation.x-=.07*fire;m.spine.rotation.z+=.025*fire}
}

// ---------------------------------------------------------------- flying drone detail
const detailMat=weathered(new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.55}),3.4)
const detailGlow=new T.MeshBasicMaterial({vertexColors:true})
export function droneDetail(group){
 const solid=[],lit=[]
 const put=(list,geo,c,x,y,z,rx=0,ry=0,rz=0)=>{
  geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
  const g=geo.index?geo.toNonIndexed():geo;g.deleteAttribute('uv')
  const n=g.attributes.position.count,a=new Float32Array(n*3),cc=new T.Color(c)
  for(let i=0;i<n;i++)cc.toArray(a,i*3);g.setAttribute('color',new T.BufferAttribute(a,3));list.push(g)
 }
 const B=(w,h,d,c,x,y,z,ry=0,rz=0)=>put(solid,new T.BoxGeometry(w,h,d),c,x,y,z,0,ry,rz)
 const L=(w,h,d,c,x,y,z,ry=0)=>put(lit,new T.BoxGeometry(w,h,d),c,x,y,z,0,ry)
 // panel seams and access hatches on the top deck
 for(const x of [-.105,.105])B(.006,.004,.38,0x0c0e12,x,.198,0)
 for(const z of [-.12,.05,.16])B(.4,.004,.006,0x0c0e12,0,.198,z)
 B(.12,.006,.1,0x5a6066,-.05,.2,-.04);for(const s of [-1,1])B(.012,.008,.012,0x22262c,-.05+s*.05,.204,-.04+s*.04)
 // vents in front, stencils and a status strip
 for(let k=0;k<5;k++)B(.1,.008,.008,0x07090c,.09,.2,.1+.016*k)
 for(let k=0;k<4;k++)B(.01+.012*(k%2),.004,.006,0xd8dcdc,-.12+.02*k,.2,.14)
 L(.16,.005,.008,0xff4818,0,.2,-.185)
 // rear heat-sink fins and an antenna with a red tip
 for(let k=0;k<7;k++)B(.006,.1,.06,0x3a4046,-.09+.03*k,.02,-.275)
 put(solid,new T.CylinderGeometry(.004,.006,.26,5),0x15181c,.16,.33,-.17)
 put(lit,new T.SphereGeometry(.012,6,4),0xff2a12,.16,.465,-.17)
 // hazard stripes along the flanks
 for(const s of [-1,1])for(let k=0;k<6;k++)B(.004,.03,.03,k%2?0x111111:0xe8b020,s*.293,-.06,-.12+.045*k,0,s*.1)
 // sensor cluster under the nose
 for(const s of [-1,0,1])put(lit,new T.SphereGeometry(.014,6,4),s?0xffb050:0x6ff6ff,s*.05,-.19,.22)
 B(.16,.03,.05,0x1a1e24,0,-.18,.2)
 // landing skids with struts
 for(const s of [-1,1]){
  put(solid,new T.CylinderGeometry(.01,.01,.5,6),0x1d2126,s*.19,-.27,0,Math.PI/2)
  for(const z of [-.14,.14])put(solid,new T.CylinderGeometry(.008,.008,.1,5),0x2a2f35,s*.18,-.22,z,0,0,s*.25)
 }
 // armoured cabling to the rotor ducts
 for(const s of [-1,1]){
  const curve=new T.CatmullRomCurve3([new T.Vector3(.2*s,.12,-.12),new T.Vector3(.33*s,.2,-.1),new T.Vector3(.43*s,.14,-.06)])
  put(solid,new T.TubeGeometry(curve,8,.011,5,false),0x20242a,0,0,0)
  L(.004,.012,.06,0x6ff6ff,s*.291,.06,.14)
 }
 const a=new T.Mesh(mergeGeometries(solid),detailMat),b=new T.Mesh(mergeGeometries(lit),detailGlow)
 a.name='droneDetail';b.name='droneDetailLights';group.add(a);group.add(b)
 return group
}
