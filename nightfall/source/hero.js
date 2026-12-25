import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {detailMaps} from './kit'
import modelURL from './models/hero/hunter.glb?url'

// The hunter as other people see him (tools/make_hero.py): a photographic face with
// its own expressions, hair laid on in strands, a worn leather coat and the chrome arm
// the player looks down at for the rest of the game, and over it all his armour and implants
// (tools/hero_gear.py). Only the opening film loads him.
const maps=import.meta.glob('./models/hero/*.webp',{query:'?url',import:'default',eager:true})
// Lights that only he sees, set scene by scene: an edge from behind and a fill.
const edge={value:new T.Color()},fill={value:new T.Color()},side={value:new T.Vector3(1,.3,-.4)}
export const heroLight={edge:edge.value,fill:fill.value,side:side.value}
const clock={value:0},span={value:1}
function dress(m,{skin=false,rim=1,gear=false}={}){
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{edge,fill,side})
 if(gear)plated(s)
 s.fragmentShader='uniform vec3 edge,fill,side;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 {vec3 eyeward=normalize(vViewPosition),from=normalize((viewMatrix*vec4(side,0.)).xyz),up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);
 float graze=pow(1.-max(0.,dot(normal,eyeward)),${skin?'2.6':'3.2'}),lit=smoothstep(-.15,.75,dot(normal,from));
 outgoingLight+=edge*graze*lit*(${rim.toFixed(2)}*(.05+diffuseColor.rgb*${skin?'1.1':'1.9'}));
 float hollow=1.;
 #ifdef USE_AOMAP
 hollow=ambientOcclusion;
 #endif
 outgoingLight+=diffuseColor.rgb*fill*(.62+.38*dot(normal,up))*hollow;
 ${skin?`// Light that has been through the skin comes out red where the shadow starts.
 float turn=dot(normal,from);outgoingLight+=diffuseColor.rgb*edge*vec3(.30,.05,.02)*smoothstep(-.45,.0,turn)*smoothstep(.4,.0,turn);`:''}
 }
 #include <opaque_fragment>`)
 }
 m.customProgramCacheKey=()=>'hero'+skin+rim+gear
 return m
}
// The armour carries its stuff in its corners: colour as a square root, then light group with
// roughness, metal, and how open the air is there. Scratches and grime come from the shared maps.
function plated(s){
 Object.assign(s.uniforms,{clock,span,relief:{value:detailMaps()}})
 s.vertexShader='attribute vec2 uv1;varying vec2 vKind,vShade;varying vec3 own,ownN;uniform float span;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vKind=uv;vShade=uv1;own=position*span;ownN=normal;')
 s.fragmentShader='varying vec2 vKind,vShade;varying vec3 own,ownN;uniform sampler2DArray relief;uniform float clock;float group;vec3 grit;\n'+s.fragmentShader
 .replace('#include <color_fragment>',`diffuseColor.rgb*=vColor.rgb*vColor.rgb;{vec3 an=abs(ownN);vec2 at=an.y>.62?own.xz:an.x>an.z?own.zy:own.xy;grit=texture(relief,vec3(at*3.1,3.)).rgb;float broad=texture(relief,vec3(at*.9+.3,3.)).b;
 diffuseColor.rgb*=.72+.56*grit.b;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.026,.022),.30*broad*(1.-vShade.x));}`)
 .replace('#include <roughnessmap_fragment>','group=floor(vKind.x+.001);float roughnessFactor=clamp((vKind.x-group)/.95+(grit.b-.5)*.30,.06,1.);')
 .replace('#include <metalnessmap_fragment>','float metalnessFactor=vKind.y;')
 .replace('#include <lights_fragment_end>',`float shade=vShade.x*vShade.x;irradiance*=shade;radiance*=mix(.2,1.,shade);
 #if defined(USE_ENVMAP)
 iblIrradiance*=shade;
 #endif
 #include <lights_fragment_end>`)
 .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(group>.5){totalEmissiveRadiance+=vColor.rgb*vColor.rgb*(group<1.5?1.55+.35*sin(clock*2.1+own.y*5.):group>5.5?.75*(.9+.1*sin(clock*41.)):1.6*(.55+.45*step(.35,fract(clock*.7+own.y*3.))));diffuseColor.rgb*=.1;}`)
}
function materials(pictures){
 const tl=new T.TextureLoader(),load=(n,srgb)=>{let done;pictures.push(new Promise(r=>{done=r}));const t=tl.load(maps[`./models/hero/hunter_${n}.webp`],done,undefined,done);t.flipY=false;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
 const v=n=>new T.Vector2(n,n),cards=(n,o)=>new T.MeshStandardMaterial({map:load(n,true),side:T.DoubleSide,roughness:.6,...o})
 const cloth=load('cloth_orm'),metal=load('metal_orm')
 return {
 skin:dress(new T.MeshStandardMaterial({map:load('skin_base',true),normalMap:load('skin_normal'),normalScale:v(1.1),roughnessMap:load('skin_rough'),roughness:.92,envMapIntensity:.7}),{skin:true,rim:.8}),
 cloth:dress(new T.MeshStandardMaterial({map:load('cloth_base',true),normalMap:load('cloth_normal'),normalScale:v(1.25),aoMap:cloth,roughnessMap:cloth,metalnessMap:cloth,roughness:.92,metalness:1,envMapIntensity:1.1,side:T.DoubleSide}),{rim:1.5}),
 metal:dress(new T.MeshStandardMaterial({map:load('metal_base',true),normalMap:load('metal_normal'),aoMap:metal,roughnessMap:metal,metalnessMap:metal,roughness:1,metalness:1,envMapIntensity:1.6})),
 hair:dress(cards('hair',{alphaTest:.38,roughness:.62,color:0x8a7c74,envMapIntensity:.35}),{rim:.55}),
 eyebrows:dress(cards('eyebrows',{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),{rim:.3}),
 eyelashes:dress(cards('eyelashes',{transparent:true,depthWrite:false}),{rim:.2}),
 eyes:dress(new T.MeshStandardMaterial({map:load('eyes',true),roughness:.06,envMapIntensity:1.3}),{rim:.2}),
 gear:dress(new T.MeshStandardMaterial({vertexColors:true,envMapIntensity:1.5}),{rim:1.7,gear:true}),
 led:new T.MeshBasicMaterial({color:new T.Color(.45,1.5,1.7)})
 }
}
let model=null,parts
// Hair is hundreds of flat cards. Lit one by one they flash like tin, so each takes its light
// from the round of the head instead, and the fringe is drawn in closer to the brow.
function groom(g){
 const p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3(),q=new T.Vector3();g.computeBoundingBox();const b=g.boundingBox,c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3());c.y-=s.y*.22
 const front=b.max.z-s.z*.22,out=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);if(v.z>front)v.z=front+(v.z-front)*.52;q.copy(v).sub(c).normalize().multiplyScalar(1.5).add(new T.Vector3().fromBufferAttribute(n,i).multiplyScalar(.35)).normalize();out.set([q.x,q.y,q.z],i*3);p.setXYZ(i,v.x,v.y,v.z)}
 g.setAttribute('normal',new T.BufferAttribute(out,3))
}
export function loadHero(){
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder)
 return loader.loadAsync(modelURL).then(g=>{const pictures=[];model=g;parts=materials(pictures);return Promise.all(pictures)}).catch(e=>console.warn('hunter',e))
}
// How his face sits: weights for blink frown open press wide narrow.
const FACES={rest:[0,.12,0,.05,0,.1],tired:[.28,.12,0,.08,0,.2],hard:[0,.7,0,.35,0,.5],wary:[0,.45,.04,0,.25,.1]}
export function hunter(){
 if(!model)return null
 const root=model.scene,mixer=new T.AnimationMixer(root),acts={},faces=[],bones={}
 root.traverse(o=>{if(o.isBone)bones[o.name]=o;if(o.isMesh){o.userData.part??=o.material.name.replace(/^p_|\.\d+$/g,'');if(/hair/.test(o.material.name)&&!o.geometry.userData.groomed){groom(o.geometry);o.geometry.userData.groomed=true}o.material=parts[o.userData.part]||parts.cloth;o.frustumCulled=false;o.castShadow=o.receiveShadow=o.material!==parts.led;if(o.material===parts.gear){o.geometry.computeBoundingBox();span.value=1.72/(o.geometry.boundingBox.max.y-o.geometry.boundingBox.min.y)}if(o.morphTargetInfluences?.length)faces.push(o)}})
 for(const c of model.animations)acts[c.name.split('|')[1]]=mixer.clipAction(c)
 const now=FACES.rest.slice();let cur,mood=FACES.rest,talk=0
 return {root,mixer,bones,
 env(map){for(const m of Object.values(parts))if(m.isMeshStandardMaterial)m.envMap=map},
 play(clip,fade=.6,once=false){
 const a=acts[clip];if(!a||a===cur)return
 a.reset();a.setLoop(once?T.LoopOnce:T.LoopRepeat);a.clampWhenFinished=once;a.play();if(cur)cur.crossFadeTo(a,fade,false);cur=a
 },
 // mood: a name from FACES; talking: 0 to 1, how much his mouth is working
 face(name,talking=0){mood=FACES[name]||mood;talk=talking},
 tick(dt){
 mixer.update(dt);now.t=(now.t||0)+dt;clock.value=now.t;const seen=now.t
 const blink=Math.max(0,1-Math.abs(seen%3.7-.12)/.09)+Math.max(0,1-Math.abs((seen+1.3)%7.1-.12)/.09)
 const mouth=talk*Math.max(0,Math.sin(seen*13)*.5+Math.sin(seen*8.3+1)*.45+.2)
 mood.forEach((v,i)=>{now[i]+=(v-now[i])*Math.min(1,dt*5)})
 for(const o of faces){const w=o.morphTargetInfluences;for(let i=0;i<6;i++)w[i]=now[i];w[0]=Math.min(1,now[0]+blink);w[2]=Math.min(1,now[2]+mouth*.55);w[3]*=1-talk*.8}
 }}
}
// A second man cut from the same cloth, for the caller: everything on him wears what dress(part)
// gives back, and parts it gives nothing for are left out.
export function stranger(dress){
 if(!model)return null
 const root=clone(model.scene),mixer=new T.AnimationMixer(root),made={}
 root.traverse(o=>{if(!o.isMesh)return;const part=o.userData.part??o.material.name.replace(/^p_|\.\d+$/g,'');made[part]??=dress(part,parts[part]);o.visible=!!made[part];if(made[part])o.material=made[part];o.frustumCulled=false;o.castShadow=o.receiveShadow=false})
 const head=root.getObjectByName('head')||root
 const idle=mixer.clipAction(model.animations.find(c=>c.name.endsWith('|idle')));idle.play();idle.setEffectiveTimeScale(.7)
 return {root,mixer,head}
}
