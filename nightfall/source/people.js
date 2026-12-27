// Neo Tokyo street life: ordinary people and cyber humans going about their business in the rain.
// The cast comes from tools/make_people.py (MakeHuman bodies, layered clothes, implants, baked shading,
// one skinned mesh and a set of clips per person). Walkers keep to the pavements, step round
// obstacles, the player and each other, and turn back or slip away out of sight at the ends of the
// street. Others stand about: phoning under awnings, smoking against walls, chatting, looking up at
// the signs, cooking at the noodle stall. Gunfire sends everyone running; umbrellas get dropped.
import * as T from 'three'
import {start as quality} from './quality'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {clone as skClone} from 'three/addons/utils/SkeletonUtils.js'
import peopleURL from './models/people.glb?url'
import {roadX} from './route'
import {scene,walls,glow} from './city'

// room: light of the place they stand in, where no real lamp reaches them (nothing out in the street)
const V=T.Vector3,time={value:0},room={value:new T.Vector3()}
// Vertex colours carry the paint. UV.x marks glowing parts (LEDs, visors, implants), UV.y chrome.
export const skin=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:0})
skin.onBeforeCompile=s=>{
 s.uniforms.time=time;s.uniforms.room=room
 s.vertexShader='varying vec2 vFlag;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n vFlag=uv;')
 s.fragmentShader='varying vec2 vFlag;\nuniform float time;uniform vec3 room;\n'+s.fragmentShader
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.24,vFlag.y);')
 .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n metalnessFactor=mix(metalnessFactor,.55,vFlag.y);')
 .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*vFlag.x*(2.4+.6*sin(time*3.1+vViewPosition.y*5.));')
 .replace('#include <opaque_fragment>',`
 // Wet edges catch the neon; chrome mirrors the sky glow and the street.
 float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=mix(vec3(.035,.06,.085),vec3(.42,.6,.78),vFlag.y)*rim;
 outgoingLight+=vFlag.y*mix(vec3(.05,.035,.06),vec3(.16,.2,.26),.5+.5*normal.y);
 outgoingLight+=diffuseColor.rgb*vec3(.045,.05,.07)*(1.-vFlag.y);   // the city's glow fills the shadows a little
 outgoingLight+=diffuseColor.rgb*room*(.62+.38*normal.y+.35*rim)*(1.-.5*vFlag.y);
 #include <opaque_fragment>`)
}

// What each person does. walk: clips used on the move; stand: things they do when stopped.
const CAST={
 salaryman:{walk:['walkUmbrella','walkUmbrella','walkCarry','walkPhone'],stand:['phoneCall','smoke','talk','watch'],pause:['watch','phoneCall'],umbrella:'black',carry:'briefcase'},
 officeworker:{walk:['walkUmbrella','walkUmbrella','walkPhone'],stand:['phone','talk','idle','watch'],pause:['watch','phone'],umbrella:'clear'},
 student:{walk:['walkPhone','walk','walk'],stand:['lean','phone','lookUp','listen'],pause:['phone','lookUp']},
 courier:{walk:['walk'],stand:['phoneCall','idle','watch'],pause:['watch','phoneCall'],pace:1.15},
 grandma:{walk:['walkUmbrella','walkCarry'],stand:['idle','lookUp','listen'],pause:['lookUp','idle'],umbrella:'plum',carry:'shopping',pace:.8},
 vendor:{walk:['walk'],stand:['cook'],pause:['idle']},
 clubber:{walk:['walkPhone','walk','walkUmbrella'],stand:['smoke','talk','lean','phoneCall'],pause:['phoneCall','idle'],umbrella:'clear'},
 chromearm:{walk:['walk','walkCarry'],stand:['smoke','lean','talk','listen'],pause:['idle']},
 visor:{walk:['walkUmbrella','walk'],stand:['lookUp','talk','idle','phoneCall'],pause:['lookUp','phoneCall'],umbrella:'neon'},
 bruiser:{walk:['walk'],stand:['smoke','lean','idle','watch'],pause:['watch','idle']},
 netrunner:{walk:['walkPhone','walk'],stand:['lean','phone','lookUp'],pause:['phone','lookUp']},
 executive:{walk:['walkUmbrella','walkPhone'],stand:['phoneCall','talk','watch'],pause:['watch','phoneCall'],umbrella:'neonAmber'},
}
const Z0=37,Z1=122,SEE=46,MAXSHOWN=quality.crowd

// ---------------------------------------------------------------- props
const shaftMat=new T.MeshStandardMaterial({color:0x202226,roughness:.4,metalness:.6})
function umbrella(kind){
 const g=new T.Group()
 const canopy=new T.Mesh(new T.SphereGeometry(.52,12,4,0,Math.PI*2,0,1.12),
 kind==='clear'?new T.MeshStandardMaterial({color:0xe4f4fa,emissive:0x16262c,transparent:true,opacity:.46,roughness:.06,depthWrite:false,side:T.DoubleSide}):
 new T.MeshStandardMaterial({color:{black:0x111216,plum:0x4a1a2e,neon:0x0c1014,neonAmber:0x120e0a}[kind]||0x18191c,roughness:.3,side:T.DoubleSide}))
 canopy.scale.y=.42;canopy.position.y=.86;g.add(canopy)
 const shaft=new T.Mesh(new T.CylinderGeometry(.008,.008,.92,5),kind.startsWith('neon')?new T.MeshBasicMaterial({color:kind==='neon'?0x5ff4ff:0xffb84a}):shaftMat)
 shaft.position.y=.44;g.add(shaft)
 if(kind==='clear'){
 const rim=new T.Mesh(new T.TorusGeometry(.475,.006,4,24),new T.MeshStandardMaterial({color:0xf0f4f6,roughness:.3}))
 rim.rotation.x=Math.PI/2;rim.position.y=.995;g.add(rim)
 }
 if(kind.startsWith('neon')){
 const rim=new T.Mesh(new T.TorusGeometry(.47,.007,4,24),new T.MeshBasicMaterial({color:kind==='neon'?0x5ff4ff:0xffb84a}))
 rim.rotation.x=Math.PI/2;rim.position.y=.995;g.add(rim)
 }
 const handle=new T.Mesh(new T.CylinderGeometry(.016,.016,.11,6),shaftMat);handle.position.y=-.02;g.add(handle)
 scene.add(g);return g
}
const caseMats={briefcase:0x1c130e,shopping:0xe4e0d4,toolcase:0x8e979e}
function carried(kind){
 const size={briefcase:[.42,.31,.09],shopping:[.3,.34,.15],toolcase:[.4,.22,.14]}[kind]
 const m=new T.Mesh(new T.BoxGeometry(...size),new T.MeshStandardMaterial({color:caseMats[kind],roughness:kind==='shopping'?.85:.4,metalness:kind==='toolcase'?.6:.1}))
 m.geometry.translate(0,-size[1]/2-.04,0);scene.add(m);return m
}
function phone(){
 const g=new T.Group()
 g.add(new T.Mesh(new T.BoxGeometry(.072,.148,.009),new T.MeshStandardMaterial({color:0x0b0c0e,roughness:.3})))
 const screen=new T.Mesh(new T.PlaneGeometry(.064,.138),new T.MeshBasicMaterial({color:[0x9fe8ff,0xffc0e0,0xd8f0c0,0xfff2d8][Math.floor(Math.random()*4)]}))
 screen.position.z=.0048;g.add(screen);scene.add(g);return g
}
function cigarette(){
 const g=new T.Group()
 g.add(new T.Mesh(new T.CylinderGeometry(.004,.004,.07,5).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:0xd8d4c8})))
 const tip=new T.Mesh(new T.SphereGeometry(.006,6,4),new T.MeshBasicMaterial({color:0xff5a1a}));tip.position.z=.036;g.add(tip)
 g.userData.tip=tip;scene.add(g);return g
}
let blobTex
function blob(){
 if(!blobTex){
 const c=document.createElement('canvas');c.width=c.height=64
 const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,2,32,32,31)
 gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64)
 blobTex=new T.CanvasTexture(c)
 }
 const m=new T.Mesh(new T.PlaneGeometry(.9,.9),new T.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false}))
 m.rotation.x=-Math.PI/2;m.position.y=.015;return m
}

// ---------------------------------------------------------------- the noodle stall
// In the street from the first frame, before the stall has loaded: another light means building every shader again.
const stallLight=new T.PointLight(0xff7a3a,9,6)
function stall(z,side){
 const x0=roadX(z)+side*6.98,g=new T.Group();g.position.set(x0,0,z);g.rotation.y=side>0?Math.PI/2:-Math.PI/2
 const wood=new T.MeshStandardMaterial({color:0x5a3420,roughness:.7}),dark=new T.MeshStandardMaterial({color:0x1a1210,roughness:.8})
 const add=(geo,mat,x,y,z2)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z2);g.add(m);return m}
 add(new T.BoxGeometry(1.9,.95,.75),wood,0,.475,0)
 add(new T.BoxGeometry(2.05,.06,.9),dark,0,.98,-.04)
 for(const sx of [-.95,.95])add(new T.BoxGeometry(.06,1.4,.06),wood,sx,1.7,.3)
 add(new T.BoxGeometry(2.2,.08,1.2),dark,0,2.42,.1)
 // noren curtain strips
 const noren=new T.MeshStandardMaterial({color:0x8a1a1a,roughness:.9,side:T.DoubleSide})
 for(let i=0;i<5;i++)add(new T.PlaneGeometry(.37,.42),noren,-.8+i*.4,2.16,-.42)
 // pots, steam, lanterns
 const steel=new T.MeshStandardMaterial({color:0x8a9096,roughness:.35,metalness:.7})
 add(new T.CylinderGeometry(.2,.18,.24,12),steel,-.45,1.13,.05);add(new T.CylinderGeometry(.16,.15,.2,12),steel,.25,1.11,.05)
 for(const sx of [-1.05,1.05]){
 const l=add(new T.SphereGeometry(.17,10,8),new T.MeshBasicMaterial({color:0xff3a22}),sx,2.0,-.45);l.scale.y=1.3
 }
 glow(g,0,1.95,-.5,3.2,1.6,0xff4a22).material.opacity=.32
 stallLight.position.set(0,2,-.6);g.add(stallLight)
 const steam=[]
 const sm=new T.MeshBasicMaterial({color:0xd8dde0,transparent:true,opacity:.12,depthWrite:false})
 for(let i=0;i<7;i++){const s=add(new T.PlaneGeometry(.35,.35),sm.clone(),-.45+(i%2)*.7,1.3,.05);s.userData.k=i/7;steam.push(s)}
 // two stools for customers on the pavement side
 for(const sx of [-.5,.5])add(new T.CylinderGeometry(.16,.14,.6,10),dark,sx,.3,-.85)
 scene.add(g)
 walls.push(new T.Box3().setFromObject(g).expandByScalar(-.05))
 return {g,update(t,cam){for(const s of steam){const k=(s.userData.k+t*.25)%1;s.position.y=1.25+k*1.1;s.material.opacity=.14*(1-k);s.scale.setScalar(.6+k*1.4);s.quaternion.copy(cam.quaternion)}},
 vendor:new V(x0+side*.6,0,z),customer:[new V(x0-side*.95,0,z-.5),new V(x0-side*.95,0,z+.5)],face:side>0?-Math.PI/2:Math.PI/2}
}

// ---------------------------------------------------------------- people
let src=null
const people=[],dropped=[]
const bone=(root,n)=>{let f;root.traverse(o=>{if(!f&&o.isBone&&(o.name===n||new RegExp('^'+n+'_\\d+$').test(o.name)))f=o});return f}
function person(name){
 const template=src.scene.getObjectByName(name)
 const root=skClone(template)
 root.traverse(o=>{if(o.isMesh){o.material=skin;o.frustumCulled=false}})
 const mixer=new T.AnimationMixer(root),actions={}
 for(const c of src.animations)if(c.name.startsWith(name+'|'))actions[c.name.split('|')[1]]=mixer.clipAction(c)
 const p={name,root,mixer,actions,cur:null,info:CAST[name],
 hand:bone(root,'hand_r'),handL:bone(root,'hand_l'),head:bone(root,'head'),neck:bone(root,'neck_01'),finger:bone(root,'index_02_r'),
 props:{},morph:null,blinkT:Math.random()*4,lookW:0}
 root.traverse(o=>{if(o.isMesh&&o.morphTargetInfluences&&o.morphTargetInfluences.length)p.morph=o})
 root.add(blob())
 scene.add(root)
 return p
}
function play(p,clip,fade=.35,speed=1){
 if(!p.actions[clip])clip=p.actions.idle?'idle':'walk'
 const a=p.actions[clip];if(!a)return
 a.timeScale=speed
 if(a===p.cur)return
 a.reset().play();a.time=Math.random()*a.getClip().duration
 if(p.cur)p.cur.crossFadeTo(a,fade,false);p.cur=a;p.clip=clip
}
// Measure how fast each walk moves the planted foot, so feet never slide.
const gait={}
function measure(name){
 const p=person(name);gait[name]={}
 const foot=[bone(p.root,'foot_l'),bone(p.root,'foot_r')],w=new V()
 for(const clip of ['walk','walkPhone','walkUmbrella','walkCarry','run','runCover']){
 const a=p.actions[clip];if(!a){continue}
 a.reset().play();const d=a.getClip().duration,n=24
 let prev=null,sum=0,cnt=0
 for(let i=0;i<=n;i++){
 p.mixer.setTime(d*i/n);p.root.updateMatrixWorld(true)
 const ys=foot.map(f=>f.getWorldPosition(w.set(0,0,0)).y),zs=foot.map(f=>f.getWorldPosition(w.set(0,0,0)).z)
 const low=ys[0]<ys[1]?0:1
 if(prev&&prev.low===low){sum+=Math.abs(zs[low]-prev.z[low]);cnt+=d/n}
 prev={low,z:zs}
 }
 a.stop();gait[name][clip]=cnt?sum/cnt:1.2
 }
 scene.remove(p.root)
}

function free(x,z,r,self){
 for(const w of walls)if(x>w.min.x-r&&x<w.max.x+r&&z>w.min.z-r&&z<w.max.z+r&&w.min.y<1.6)return false
 for(const o of people)if(o!==self&&Math.hypot(o.root.position.x-x,o.root.position.z-z)<r+.32)return false
 return true
}
function placeWalker(p,z,dir,side){
 const info=p.info
 p.mode='walk';p.dir=dir;p.side=side;p.lane=5.7+Math.random()*2.4;p.lat=0;p.latGoal=0;p.z=z
 p.clip=info.walk[Math.floor(Math.random()*info.walk.length)]
 p.pace=(info.pace||1)*(.92+Math.random()*.16)
 equip(p)
 play(p,p.clip,0,p.pace)
 p.speed=(gait[p.name][p.clip]||1.2)*p.pace
}
function equip(p){
 for(const k of Object.keys(p.props))if(p.props[k]){scene.remove(p.props[k]);p.props[k]=null}
 const c=p.clip,info=p.info
 if(c==='walkUmbrella')p.props.umbrella=umbrella(info.umbrella||'black')
 if(c==='walkCarry')p.props.carry=carried(info.carry||'briefcase')
 if(c==='walkPhone'||c==='phone'||c==='phoneCall')p.props.phone=phone()
 if(c==='smoke')p.props.cig=cigarette()
}
function placeStander(p,spot){
 p.mode='stand';p.spot=spot;p.clip=p.actions[spot.clip]?spot.clip:'idle'
 p.root.position.copy(spot.p);p.root.rotation.y=spot.face
 equip(p);play(p,p.clip,0,.9+Math.random()*.2)
}

// Free spots along the shop fronts for people to stand about.
function spots(){
 const out=[]
 for(let z=40;z<120;z+=4.3){
 for(const side of [-1,1]){
 for(const off of [8.53,8.03,7.43]){
 const x=roadX(z)+side*off
 if(!free(x,z,.45))continue
 // a wall close behind to lean on, if there is one
 const behind=!free(x+side*.75,z,.2)
 const ang=Math.atan2(-side,0)
 out.push({p:new V(x,0,z),side,face:ang+(Math.random()-.5)*.6,wall:behind,used:false})
 break
 }
 }
 }
 return out
}

const tmp=new V(),tmp2=new V(),q=new T.Quaternion(),up=new V(0,1,0)
let stallObj=null,ready=false
let arrived
export const peopleReady=new Promise(r=>{arrived=r})
export function streetPeople(){
 scene.add(stallLight);stallLight.position.set(roadX(111)-6.4,2,111)
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder)
 loader.load(peopleURL,g=>{
 src=g
 for(const n of Object.keys(CAST))measure(n)
 stallObj=stall(111,-1)
 const names=Object.keys(CAST).filter(n=>n!=='vendor')
 // the stall: vendor cooking, a customer on a stool
 const v=person('vendor');placeStander(v,{p:stallObj.vendor,face:stallObj.face,clip:'cook'});people.push(v)
 const cu=person('salaryman');placeStander(cu,{p:stallObj.customer[0],face:stallObj.face+Math.PI,clip:'eat'});cu.seat=true;people.push(cu)
 const cu2=person('officeworker');placeStander(cu2,{p:stallObj.customer[1],face:stallObj.face+Math.PI,clip:'sit'});cu2.seat=true;people.push(cu2)
 // standers at free spots: pairs chatting, smokers and leaners against walls, phones, sign gazers
 const sp=spots().sort(()=>Math.random()-.5)
 let made=0
 for(const s of sp){
 if(made>=8)break
 if(Math.abs(s.p.z-111)<4&&s.side<0)continue
 const n=names[(made*5+3)%names.length],info=CAST[n]
 let clip=info.stand[Math.floor(Math.random()*info.stand.length)]
 if(clip==='lean'&&!s.wall)clip=info.stand.find(c=>c!=='lean'&&c!=='talk')||'idle'
 if(clip==='talk'){
 // a partner facing them
 const n2=names[(made*7+1)%names.length]
 const b=person(n2);const p2=s.p.clone().add(tmp.set(0,0,.95))
 placeStander(b,{p:p2,face:Math.PI+(Math.random()-.5)*.3,clip:'listen'});people.push(b)
 const a=person(n);placeStander(a,{p:s.p,face:(Math.random()-.5)*.3,clip:'talk'});people.push(a)
 a.partner=b;b.partner=a;a.talkT=2.5+Math.random()*3;b.talkT=99
 made+=2;continue
 }
 const a=person(n);placeStander(a,{p:s.p,face:clip==='lean'?Math.atan2(-s.side,0):s.face,clip});people.push(a);made++
 }
 // walkers along both pavements, some walking in pairs
 for(let i=0;i<16;i++){
 const n=names[(i*7+2)%names.length],p=person(n)
 const side=i%2?1:-1,dir=Math.random()<.5?1:-1
 placeWalker(p,Z0+((i*37)%85)+Math.random()*3,dir,side)
 people.push(p)
 if(i%5===0){
 const m=person(names[(i*3+5)%names.length]);placeWalker(m,p.z+.4,dir,side);p.lead=true
 m.lane=p.lane+.8*(side);m.pace=p.pace;m.clip=m.clip==='walkCarry'?'walk':m.clip;equip(m);play(m,m.clip,0,m.pace);m.speed=(gait[m.name][m.clip]||1.2)*m.pace;m.buddy=p
 if(m.lane>8.3)m.lane=p.lane-.8;people.push(m)
 }
 }
 ready=true;arrived()
 },undefined,e=>{console.warn('people',e);arrived()})
 return update
}

// Gunfire: everyone near enough runs, dropping what slows them down.
export function alarm(at){
 for(const p of people){
 const d=Math.hypot(p.root.position.x-at.x,p.root.position.z-at.z)
 if(d>34||p.mode==='flee')continue
 p.flee=4+Math.random()*4;p.fleeDelay=Math.random()*.35+d*.012
 p.cower=d<15?.45+Math.random()*.8:0;p.runClip=Math.random()<.45&&p.actions.runCover?'runCover':'run';p.seat=false
 p.dir=Math.sign(p.root.position.z-at.z)||1
 if(p.mode==='stand'){p.z=p.root.position.z;p.side=Math.sign(p.root.position.x-roadX(p.z))||1;p.lane=Math.min(8.1,Math.abs(p.root.position.x-roadX(p.z)));p.lat=0;p.latGoal=0}
 p.mode='flee'
 }
}

const va=new V(),vb=new V()
function seen(cam,pos){
 va.copy(pos).sub(cam.position)
 const d=va.length();if(d>SEE)return false
 return va.dot(cam.getWorldDirection(vb))>-2
}
function handPos(p,b,out){return b.getWorldPosition(out)}
// turn a bone about the world vertical, on top of the clip
const qa=new T.Quaternion(),qb=new T.Quaternion()
function turnBone(b,ang){
 if(!b||!b.parent)return
 b.parent.getWorldQuaternion(qa);qb.setFromAxisAngle(up,ang)
 b.quaternion.premultiply(qa.clone().invert().multiply(qb).multiply(qa))
}

function update(t,dt,cam){
 time.value=t;room.value.set(0,0,0)
 if(!ready)return
 stallObj?.update(t,cam)
 const pz=cam.position.z,px=cam.position.x
 // only the nearest people in view are drawn and animated (iPad / Xbox budget)
 const order=people.map(p=>[p,Math.hypot(p.root.position.x-px,p.root.position.z-pz)]).filter(([p,d])=>d<SEE&&seen(cam,p.root.position)).sort((a,b)=>a[1]-b[1])
 const shown=new Set(order.slice(0,MAXSHOWN).map(a=>a[0]))
 for(const p of people){
 const r=p.root
 // ------------- moving people
 if(p.mode==='flee'){
 if(p.fleeDelay>0){p.fleeDelay-=dt}
 else if(p.cower>0){
 if(p.clip!=='cower'){
 if(p.props.umbrella){const u=p.props.umbrella;u.rotation.set(Math.PI/2*.9,Math.random()*6,0);u.position.y=.08;dropped.push(u);p.props.umbrella=null}
 if(p.props.cig){scene.remove(p.props.cig);p.props.cig=null}
 p.clip='cower';play(p,'cower',.15,1)
 }
 p.cower-=dt
 }
 else{
 if(p.clip!==p.runClip){
 if(p.props.umbrella){const u=p.props.umbrella;u.rotation.set(Math.PI/2*.9,Math.random()*6,0);u.position.y=.08;dropped.push(u);p.props.umbrella=null}
 if(p.props.cig){scene.remove(p.props.cig);p.props.cig=null}
 p.clip=p.runClip||'run';play(p,p.clip,.2,1);p.speed=gait[p.name][p.clip]||gait[p.name].run||3.5
 }
 p.flee-=dt
 if(p.flee<=0){
 const walks=p.info.walk.filter(c=>c!=='walkUmbrella');p.mode='walk';p.clip=walks[Math.floor(Math.random()*walks.length)]||'walk'
 p.pace=(p.info.pace||1);equip(p);play(p,p.clip,.5,p.pace);p.speed=(gait[p.name][p.clip]||1.2)*p.pace
 }
 }
 }
 // ------------- talking pairs take turns; walkers sometimes stop to check the time, a call, a shop window
 if(p.mode==='stand'&&p.partner&&p.partner.mode==='stand'){
 p.talkT-=dt
 if(p.talkT<0){play(p,'listen',.6,1);play(p.partner,'talk',.6,1);p.talkT=99;p.partner.talkT=2.5+Math.random()*4}
 }
 if(p.mode==='walk'&&!p.buddy&&!p.lead&&p.info.pause&&Math.random()<dt*.03&&Math.hypot(r.position.x-px,r.position.z-pz)>5){
 p.mode='pause';p.pauseT=3+Math.random()*4;p.walkClip=p.clip
 p.clip=p.info.pause[Math.floor(Math.random()*p.info.pause.length)];equip(p);play(p,p.clip,.45,1)
 p.faceYaw=p.clip==='lookUp'?Math.atan2(p.side,0):r.rotation.y
 }
 if(p.mode==='pause'){
 p.pauseT-=dt
 let dy=p.faceYaw-r.rotation.y;dy=Math.atan2(Math.sin(dy),Math.cos(dy));r.rotation.y+=dy*Math.min(1,dt*2.5)
 if(p.pauseT<0){p.mode='walk';p.clip=p.walkClip;equip(p);play(p,p.clip,.45,p.pace);p.speed=(gait[p.name][p.clip]||1.2)*p.pace}
 }
 if(p.mode==='walk'||(p.mode==='flee'&&p.fleeDelay<=0&&!(p.cower>0))){
 const look=1.5*p.dir
 // keep to the lane unless something is in the way: walls, the player, other people
 let goal=0
 const lx=z=>roadX(z)+p.side*(p.lane+p.lat)
 const aheadZ=p.z+look,aheadX=lx(aheadZ)
 const blocked=(off)=>{const x=roadX(aheadZ)+p.side*(p.lane+off);return !free(x,aheadZ,.36,p)||Math.hypot(x-px,aheadZ-pz)<1.1}
 if(p.buddy&&p.buddy.mode==='walk'&&p.mode==='walk'){p.dir=p.buddy.dir;p.speed=p.buddy.speed}
 if(blocked(p.lat)){for(const o of [-.85,.85,-1.7,1.7,-2.4])if(!blocked(o)){goal=o;break}}
 else if(Math.abs(p.lat)>.05&&!blocked(0))goal=0
 else goal=p.lat
 if(p.lane+goal>8.9)goal=8.9-p.lane
 p.latGoal=goal
 p.lat+=(p.latGoal-p.lat)*Math.min(1,dt*2.2)
 // slow down rather than walk into the player
 const near=Math.hypot(lx(p.z)-px,p.z-pz)
 const k=near<1?Math.max(0,near-.45)/.55:1
 if(p.cur)p.cur.timeScale=(p.mode==='flee'?1:p.pace)*Math.max(.25,k)
 p.z+=p.dir*p.speed*dt*Math.max(.25,k)
 // the ends of the street: slip away out of sight, or turn back
 if(p.z>Z1||p.z<Z0){
 const other=p.dir>0?Z0+1:Z1-1
 tmp.set(roadX(other)+p.side*p.lane,1,other)
 const out=tmp2.set(lx(p.z),1,p.z)
 if(p.spot&&p.mode==='walk'&&!seen(cam,out)&&!seen(cam,p.spot.p)){placeStander(p,p.spot);continue}
 if(!seen(cam,out)&&!seen(cam,tmp)&&p.mode==='walk'){p.z=other;if(Math.random()<.5){p.side*=-1}}
 else{p.dir*=-1;p.z=T.MathUtils.clamp(p.z,Z0,Z1)}
 }
 const x=lx(p.z)
 const dx=lx(p.z+.3*p.dir)-x
 const yaw=Math.atan2(dx,.3*p.dir)
 r.position.set(x,0,p.z)
 let dy=yaw-r.rotation.y;dy=Math.atan2(Math.sin(dy),Math.cos(dy))
 r.rotation.y+=dy*Math.min(1,dt*6)
 }
 // ------------- visibility and animation (far or behind people update less often)
 const d=Math.hypot(r.position.x-px,r.position.z-pz)
 const vis=shown.has(p)
 r.visible=vis
 const propsVis=vis&&d<30
 if(!vis){p.skip=(p.skip||0)+dt;for(const k in p.props)if(p.props[k])p.props[k].visible=false;continue}
 const step=(p.skip||0)+dt;p.skip=0
 if(d>22&&(p.tick=(p.tick||0)+1)%2){p.skip=step;continue}
 p.mixer.update(step)
 // ------------- blinking, and a look at the player when close
 if(p.morph){
 p.blinkT-=step;let v=0
 if(p.blinkT<0){const k=-p.blinkT/.17;v=k<1?Math.sin(k*Math.PI):0;if(k>=1)p.blinkT=(Math.random()<.2?.25:2)+Math.random()*4}
 p.morph.morphTargetInfluences[0]=v
 }
 if(p.head&&d<9){
 const a0=Math.atan2(px-r.position.x,pz-r.position.z)-r.rotation.y,a=Math.atan2(Math.sin(a0),Math.cos(a0))
 const busy=/^(run|runCover|cower|eat|phone|walkPhone|cook)$/.test(p.clip)
 const want=!busy&&d<6.5&&Math.abs(a)<1.75?1:0
 p.lookW+=(want-p.lookW)*Math.min(1,step*(want?2.2:1.4))
 if(p.lookW>.01){const yaw=Math.max(-1.15,Math.min(1.15,a))*p.lookW;turnBone(p.neck,yaw*.4);turnBone(p.head,yaw*.6)}
 }else p.lookW=0
 // ------------- props follow the hands
 const pr=p.props
 if(pr.umbrella||pr.carry||pr.phone||pr.cig)r.updateMatrixWorld(true)
 if(pr.umbrella){
 const u=pr.umbrella;handPos(p,p.hand,u.position);u.position.y-=.02
 u.rotation.set(-.12*Math.cos(r.rotation.y)*0,r.rotation.y,0);u.rotateX(.1);u.visible=propsVis
 }
 if(pr.carry){const c=pr.carry;handPos(p,p.hand,c.position);c.rotation.set(0,r.rotation.y,0);c.visible=propsVis}
 if(pr.phone){
 const ph=pr.phone
 if(p.clip==='phone'){handPos(p,p.hand,ph.position);handPos(p,p.handL,tmp);ph.position.lerp(tmp,.5)}
 else if(p.clip==='phoneCall')handPos(p,p.hand,ph.position)
 else handPos(p,p.finger,ph.position)
 ph.position.y+=.02
 p.head.getWorldPosition(tmp);ph.lookAt(tmp);ph.visible=propsVis
 }
 if(pr.cig){
 const c=pr.cig;handPos(p,p.finger,c.position)
 c.quaternion.setFromAxisAngle(up,r.rotation.y+1.2);c.visible=propsVis
 c.userData.tip.material.color.setHSL(.04,1,.45+.15*Math.sin(t*7+r.position.z))
 }
 }
}
// for ?debug checks
export const crowdDebug={people,gait}
// ---------------------------------------------------------------- the same people, elsewhere
// Those who live under the new city (oldtown.js). list: {who, x, z, look, clip, hide: [x, z] he runs to when there
// is shooting, y, pace, beat: [[x, z], ...] he walks round}. Returns {tick(t, dt, cam, fright), of(id)}.
export function residents(root,list,level){
 const all=list.map(o=>({...o,first:o.look,at:new V(o.x,o.y||0,o.z),mood:'home',wait:Math.random()*4,leg:0}))
 peopleReady.then(()=>{if(!src)return;for(const o of all){const a=person(o.who);root.add(a.root);a.root.position.copy(o.at);a.root.rotation.y=o.look||0;o.a=a;play(a,o.clip||'idle',0,.92+Math.random()*.16);if(o.size)a.root.scale.setScalar(o.size)}})
 const turnTo=(r,a,dt,k=6)=>{let d=a-r.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));r.rotation.y+=d*(1-Math.exp(-dt*k))}
 const go=(o,to,clip,dt)=>{const r=o.a.root,dx=to[0]-r.position.x,dz=to[1]-r.position.z,d=Math.hypot(dx,dz);if(d<.15)return true
  const v=(gait[o.who][clip]||(clip==='walk'?1.2:3.4))*(o.size||1);play(o.a,clip,.25,1);turnTo(r,Math.atan2(dx,dz),dt,8);const s=Math.min(d,v*dt);r.position.x+=dx/d*s;r.position.z+=dz/d*s;return false}
 return {
  of:id=>all.find(o=>o.id===id),all,
  // Puts them back where they live
  reset(){for(const o of all){o.mood='home';o.leg=0;o.gone=false;o.to=null;o.look=o.first;o.at.set(o.x,o.y||0,o.z);if(o.a){o.a.root.position.copy(o.at);o.a.root.rotation.y=o.look||0;play(o.a,o.clip||'idle',0,1)}}},
  tick(t,dt,p,fright){
   time.value=t;room.value.set(...(level||[.30,.27,.24]))
   for(const o of all){const a=o.a;if(!a)continue;const r=a.root,d=Math.hypot(r.position.x-p.x,r.position.z-p.z);r.visible=!o.gone&&d<34;if(!r.visible)continue
    if(fright&&o.mood==='home'&&!o.brave){o.mood='start';o.wait=Math.random()*.7}
    if(o.mood==='start'){if((o.wait-=dt)<0)o.mood='run'}
    else if(o.mood==='run'){if(!o.hide||go(o,o.hide,a.actions.run?'run':'walk',dt)){o.mood='down';play(a,'cower',.3,1)}}
    else if(o.mood==='down'){if(!fright&&d>2){o.mood='back'}}
    else if(o.mood==='back'){if(go(o,[o.x,o.z],'walk',dt)){o.mood='home';play(a,o.clip||'idle',.4,1)}}
    else if(o.to){if(go(o,o.to[0],o.haste&&a.actions.run?'run':'walk',dt)){o.to.shift();if(!o.to.length){o.to=null;play(a,o.stay||'idle',.4,1);if(o.then!==undefined)o.look=o.then}}}
    else if(o.beat){if(o.wait>0){o.wait-=dt;if(o.wait<=0)o.leg=(o.leg+1)%o.beat.length}else if(go(o,o.beat[o.leg],o.gait||'walk',dt)){o.wait=2+Math.random()*4;play(a,'idle',.4,1)}}
    else if(o.look!==undefined)turnTo(r,o.look,dt,3)
    a.mixer.update(dt)
    if(a.morph){a.blinkT-=dt;let v=0;if(a.blinkT<0){const k=-a.blinkT/.17;v=k<1?Math.sin(k*Math.PI):0;if(k>=1)a.blinkT=2+Math.random()*4}a.morph.morphTargetInfluences[0]=v}
    const q=Math.atan2(p.x-r.position.x,p.z-r.position.z)-r.rotation.y,w=Math.atan2(Math.sin(q),Math.cos(q)),want=o.mood==='home'&&d<7&&Math.abs(w)<1.75&&!/^(eat|cook|phone)/.test(a.clip)?1:0
    a.lookW+=(want-a.lookW)*Math.min(1,dt*2.2);if(a.lookW>.01){const y=Math.max(-1.15,Math.min(1.15,w))*a.lookW;turnBone(a.neck,y*.4);turnBone(a.head,y*.6)}
   }
  },
  say(id,clip){const o=all.find(o=>o.id===id);if(o?.a)play(o.a,clip,.4,1)}
 }
}
