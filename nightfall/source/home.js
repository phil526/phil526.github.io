import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {detailMaps} from './kit'
import modelURL from './models/home/home.glb?url'

// The hunter's flat (tools/make_home.py). Its light was traced beforehand and is stored
// one layer for each lamp, so the shader only has to add them up: the film turns the
// city, the red sign, the holodeck, the warm lamps, the traffic outside and a soft
// fill up and down by themselves, with every shadow and bounce still right.
const files=import.meta.glob('./models/home/*.webp',{query:'?url',import:'default',eager:true})
const SCALE='4.'
// Colours of the six lights, as vectors so the film can fade them.
export const lamps={city:{value:new T.Vector3(.42,.76,1)},sign:{value:new T.Vector3(1,.09,.11)},deck:{value:new T.Vector3()},warm:{value:new T.Vector3(1,.56,.25)},traffic:{value:new T.Vector3()},fill:{value:new T.Vector3()}}
const clock={value:0},beam={value:0}
const declare='uniform vec3 city,sign_,deck,warm,traffic,fill;uniform float clock,beam;uniform sampler2DArray relief;varying vec3 where_,facing;\n'
const add=(a,b)=>`{vec3 a=${a},b=${b};a*=a*${SCALE};b*=b*${SCALE};traced=a.r*city+a.g*sign_+a.b*deck+b.r*warm+b.g*traffic+b.b*fill;}`
// The reflections were photographed from the middle of the room; bending each ray to where it
// meets the walls puts them in the right place.
const BOX='vec3(-3.2,0.,-2.85),vec3(3.2,2.7,3.9)',MIDDLE='vec3(.3,1.15,.9)'
const chunk=T.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );','reflectVec = boxed(inverseTransformDirection( reflectVec, viewMatrix ));')
const boxed=`vec3 boxed(vec3 r){vec3 q=mix(r,vec3(1e-4),step(abs(r),vec3(1e-4)));mat2x3 b=mat2x3(${BOX});vec3 far=max((b[1]-where_)/q,(b[0]-where_)/q);float k=max(0.,min(far.x,min(far.y,far.z)));return where_+q*k-${MIDDLE};}\n`
function traced(m,{light,things=false,grain=[2.2,1,.5,.35]}={}){
 m.envMapIntensity??=1
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,{city:lamps.city,sign_:lamps.sign,deck:lamps.deck,warm:lamps.warm,traffic:lamps.traffic,fill:lamps.fill,clock,beam,relief:{value:detailMaps()}})
 if(light)Object.assign(s.uniforms,{la:{value:light[0]},lb:{value:light[1]}})
 s.vertexShader='varying vec3 where_,facing;\n'+(things?'varying vec2 vKind;varying vec3 vA,vB;\nattribute vec2 uv1,uv2,uv3;\n':'attribute vec2 uv1;varying vec2 vLight;\n')+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n where_=(modelMatrix*vec4(position,1.)).xyz;facing=normalize(mat3(modelMatrix)*normal);'+(things?'vKind=uv;vA=vec3(uv1,uv2.x);vB=vec3(uv2.y,uv3);':'vLight=uv1;'))
 s.fragmentShader=declare+(things?'varying vec2 vKind;varying vec3 vA,vB;\n':'varying vec2 vLight;uniform sampler2D la,lb;\n')+'vec3 traced,grit;float group;\n'+s.fragmentShader
 .replace('#include <envmap_physical_pars_fragment>',boxed+chunk)
 .replace('#include <color_fragment>',(things?'diffuseColor.rgb*=vColor.rgb*vColor.rgb;':'')+`
 {vec3 an=abs(facing);vec2 at=(an.y>.62?where_.xz:an.x>an.z?where_.zy:where_.xy);
 grit=texture(relief,vec3(at*${grain[0].toFixed(2)},${grain[1].toFixed(1)})).rgb;float broad=texture(relief,vec3(at*.37+.21,3.)).b,patchy=texture(relief,vec3(at*.13+.6,3.)).b;
 diffuseColor.rgb*=mix(1.,(.55+.9*grit.b)*(.45+.65*broad+.45*patchy),${grain[2].toFixed(2)});}`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 an=abs(facing),tx=an.x>an.z&&an.y<=.62?vec3(0.,0.,1.):vec3(1.,0.,0.),ty=an.y>.62?vec3(0.,0.,1.):vec3(0.,1.,0.);vec2 tilt=(grit.rg*2.-1.)*${grain[3].toFixed(2)};
 normal=normalize(normal+(viewMatrix*vec4(tx*tilt.x+ty*tilt.y,0.)).xyz);}`)
 .replace('#include <roughnessmap_fragment>',things?'group=floor(vKind.x+.001);float roughnessFactor=clamp((vKind.x-group)/.95+(grit.b-.5)*.22,.05,1.);':'#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+(grit.b-.5)*.25,.08,1.);')
 .replace('#include <metalnessmap_fragment>',things?'float metalnessFactor=vKind.y;':'#include <metalnessmap_fragment>')
 // Nothing here is lit by the lamps that light the people
 .replace('#include <lights_fragment_begin>','#undef RE_Direct\n#include <lights_fragment_begin>\n'+add(...(things?['vA','vB']:['texture2D(la,vec2(vLight.x,vLight.y)).rgb','texture2D(lb,vec2(vLight.x,vLight.y)).rgb']))+'irradiance+=traced*PI;')
 // Reflections fade where little light arrives
 .replace('#include <lights_fragment_end>','radiance*=smoothstep(.0,.22,dot(traced,vec3(.4)))*.85+.15;iblIrradiance=vec3(0.);\n#include <lights_fragment_end>')
 .replace('#include <emissivemap_fragment>',things?`#include <emissivemap_fragment>
 if(group>.5){vec3 c=vColor.rgb*vColor.rgb;float on=group<1.5?beam*2.6:group<2.5?(.5+.9*step(.25,fract(clock*.7+where_.z*7.3+where_.y*3.1))):group<3.5?5.5:group<4.5?2.:1.1*(.86+.14*sin(where_.y*900.-clock*9.))*(.9+.1*sin(clock*31.+where_.z*5.));totalEmissiveRadiance+=c*on;diffuseColor.rgb*=.15;}`:'#include <emissivemap_fragment>')
 }
 m.customProgramCacheKey=()=>'home'+things+grain
 return m
}
let flat=null
// Resolves when the model and every picture on it is here, so nothing is ever seen half dressed.
export function loadHome(){
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder)
 return loader.loadAsync(modelURL).then(g=>{const pictures=[];flat=dress(g.scene,pictures);return Promise.all(pictures)}).catch(e=>console.warn('home',e))
}
export const home=()=>flat
// How each photographed surface is used: a tint, and how the fine relief is laid over it
// (repeats a metre, which relief, how much tone, how much tilt).
const USE={'floor.walnut':{tint:0xc9bfb4,rough:.5,grain:[1.4,3,.75,.28]},'floor.carpet-wool':{tint:0x7d8288,grain:[5,4,.7,.5]},'wall.brick-red':{tint:0xc4aaa0,grain:[1.9,1,.75,.4]},'wall.concrete':{tint:0xe0e2de,grain:[1.1,1,.95,.42]},'wall.plaster-white':{tint:0xe6e2d6,grain:[1.0,3,.95,.35]},'sofa.two-seat':{tint:0xffffff,grain:[3.4,3,.4,.22]},'cabinet.wood-modern':{tint:0xe8dccf}}
function dress(root,pictures){
 const tl=new T.TextureLoader(),load=(n,srgb,wrap)=>{const u=files[`./models/home/${n}.webp`];if(!u)return null;let done;pictures.push(new Promise(r=>{done=r}));const t=tl.load(u,done,undefined,done);t.flipY=false;t.anisotropy=8;if(wrap)t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
 const light=n=>[load(`light_${n}_0`),load(`light_${n}_1`)],maps={shell:light('shell'),pieces:light('pieces')},made={}
 const make=(name,where)=>{
 if(name==='things')return traced(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}),{things:true,grain:[3.1,3,.55,.22]})
 const u=USE[name.replace(/\.\d+$/,'')]||{},orm=load(name+'_orm',false,true),base=load(name+'_base',true,true)
 const m=new T.MeshStandardMaterial({color:u.tint??0xffffff,map:base,normalMap:load(name+'_normal',false,true),roughnessMap:orm,metalnessMap:orm,aoMap:null,roughness:u.rough??1,metalness:orm?1:0,side:T.DoubleSide,alphaTest:/plant/.test(name)?.4:0})
 if(/pendant-industrial.1/.test(name))Object.assign(m,{color:new T.Color(0x8b8f86),roughness:.25})
 return traced(m,{light:maps[where],grain:u.grain||[3,3,.3,.12]})
 }
 root.traverse(o=>{
 if(!o.isMesh)return
 const shell=/^(floor|wall)\./.test(o.material.name);o.material=made[o.material.name]??=make(o.material.name,shell?'shell':'pieces');o.frustumCulled=false
 })
 return {root,materials:Object.values(made),clock,beam,reflect(map){for(const m of Object.values(made))m.envMap=map}}
}
