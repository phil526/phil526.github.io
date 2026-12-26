import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {track} from './tracks'
import {energy} from './charge'
import {edge,leg,slashing} from './melee'
import {carbine,sidearm} from './plain'
import {bareHands} from './bare'
import {glove,gloves,maps} from './hands'
import {breather} from './mask'
import modelURL from './models/viewmodel.glb?url'
import smgURL from './models/smg.glb?url'
import smgBase from './models/smg_base.webp'
import smgOrm from './models/smg_orm.webp'
import smgNormal from './models/smg_normal.webp'
import gunBase from './models/gun_base.webp'
import gunOrm from './models/gun_orm.webp'
import gunNormal from './models/gun_normal.webp'
import pistolBase from './models/pistol_base.webp'
import pistolOrm from './models/pistol_orm.webp'
import pistolNormal from './models/pistol_normal.webp'
import armsBase from './models/arms_base.webp'
import armsOrm from './models/arms_orm.webp'
import armsNormal from './models/arms_normal.webp'

// The hunter's rifle, hand cannon, submachine gun and cybernetic arms, modelled and baked in
// tools/make_viewmodel.py. This file loads them, adds everything that glows or
// changes (round counters, sights, coil, wrist hologram) and works the moving
// parts through each reload.
export const SIGHT=[.1662,.1665,.1668] // height of the middle of each sight window
const HAND=[0,-.049,-.2195],MAG=[0,-.115,-.055],DRUM=[0,.058,0],CLIP=[0,-.215,.177]
let envMap
export function neonEnvironment(renderer){
 if(envMap)return envMap
 const s=new T.Scene();s.background=new T.Color(0x07090d)
 const panel=(c,x,y,z,w,h,ry=0,rx=0,k=1)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);s.add(m)}
 panel(0xc0489a,-5,2.8,-3.4,.7,4,Math.PI/2,0,1.8);panel(0x29e7ff,5,1.4,-2,1.4,5,-Math.PI/2,0,2.2);panel(0xffa040,2.6,5,-2,2,.4,0,Math.PI/2,2.4)
 panel(0xb4ccf0,-2.2,5,1.5,.8,5,0,Math.PI/2,4.4);panel(0x8fa2b8,0,1.6,6,8,2.4,Math.PI,0,1.1);panel(0x241016,0,-4,0,10,10,0,-Math.PI/2);panel(0xff5a30,2.4,2.4,-6,1,2.6,0,0,2)
 panel(0x4c6c8c,-5,.2,1.6,4,2.4,Math.PI/2,0,1.2)
 const pm=new T.PMREMGenerator(renderer);envMap=pm.fromScene(s,.02).texture;pm.dispose()
 return envMap
}
function screen(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 const g=c.getContext('2d')
 return [t,(...a)=>{draw(g,w,h,...a);t.needsUpdate=true}]
}
// A true holographic sight: the ring sits at infinity on the bore line, so it
// is centred on the window whenever the eye is, and the window clips it.
function sightGlass(size,at){
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{hot:{value:0},wide:{value:1}},
 vertexShader:`varying vec3 at,eye;varying vec2 u;void main(){u=uv*2.-1.;at=position;eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 at,eye;varying vec2 u;uniform float hot,wide;
 void main(){
 vec3 d=at-eye;vec2 a=d.xy/max(.0001,-d.z);float r=length(a),w=max(fwidth(r),.0004);
 float line=.0011*wide;
 float ring=1.-smoothstep(line,line+w,abs(r-.0285*wide));
 float dot_=1.-smoothstep(.0026*wide,.0026*wide+w,r);
 vec2 q=abs(a);float tick=(1.-smoothstep(line,line+w,min(q.x,q.y)))*step(.0285*wide,r)*(1.-smoothstep(.0375*wide,.0375*wide+w,r));
 float ink=clamp(max(max(ring*.9,tick*.9),dot_),0.,1.),halo=exp(-r*r/(.00006*wide*wide))*.35+exp(-pow((r-.0285*wide)/(.004*wide),2.))*.22;
 float edge=pow(max(abs(u.x),abs(u.y)),7.);
 vec3 tint=vec3(.10,.22,.27)+vec3(.12,.3,.36)*edge;
 vec3 red=vec3(1.,.13,.06)*(ink*(1.7+hot)+halo);
 gl_FragColor=vec4(tint*.32+red,clamp(.055+.14*edge+ink+halo,0.,1.));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 const g=new T.Mesh(new T.PlaneGeometry(...size),m);g.position.set(...at);g.renderOrder=4;return g
}
const led=(color,k=1)=>new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(k)})
export function hunter(rig,renderer,ready){
 const long=new T.Group(),short=new T.Group(),stub=new T.Group(),left=new T.Group(),right=new T.Group()
 rig.add(long,short,stub,left,right);short.visible=stub.visible=false
 // Moving parts turn about their own centres.
 const pivot=(parent,at)=>{const g=new T.Group(),inner=new T.Group();g.home=new T.Vector3(...at);g.position.copy(g.home);inner.position.copy(g.home).negate();g.add(inner);g.inner=inner;parent.add(g);return g}
 const hand=pivot(left,HAND),mag=pivot(long,MAG),bolt=pivot(long,[0,0,0]),drum=pivot(short,DRUM),triggers=[pivot(long,[0,-.008,.07]),pivot(short,[0,-.008,.063]),pivot(stub,[0,-.008,.063])],clip=pivot(stub,CLIP),knob=pivot(stub,[0,0,0])
 const power=energy(hand.inner),blade=edge(rig.parent,hand.inner),held=new T.Vector3(),turn=new T.Quaternion(),aim=new T.Quaternion(),euler=new T.Euler(),back=new T.Matrix4(),smooth=x=>x*x*(3-2*x)
 const mats={cyan:led(0x5cf0ff,1.25),red:led(0xff2a14,1.2)},off=led(0x0d272d),low=led(0xff4a28)
 let morph
 const homes={frame:long,bolt:bolt.inner,mag:mag.inner,trigger:triggers[0].inner,pframe:short,drum:drum.inner,ptrigger:triggers[1].inner,sframe:stub,sbolt:knob.inner,smag:clip.inner,strigger:triggers[2].inner,armL:hand.inner,armR:right}
 const env=neonEnvironment(renderer),limb=leg(rig.parent,env,ready),was=new T.Vector3(),wasTurn=new T.Quaternion();const blowFrom=new T.Vector3(),blowTurn=new T.Quaternion();let blowNo=0,blend=0,blowAt=0
 const tl=new T.TextureLoader()
 const surface=(base,orm,normal)=>{
 const tex=(u,c)=>{const t=tl.load(u);t.flipY=false;t.anisotropy=8;if(c)t.colorSpace=T.SRGBColorSpace;return t},o=tex(orm)
 return new T.MeshStandardMaterial({map:tex(base,true),normalMap:tex(normal),aoMap:o,roughnessMap:o,metalnessMap:o,metalness:1,roughness:1,envMap:env,envMapIntensity:2.1})
 }
 const skins={gun:surface(gunBase,gunOrm,gunNormal),pistol:surface(pistolBase,pistolOrm,pistolNormal),smg:surface(smgBase,smgOrm,smgNormal),arms:surface(armsBase,armsOrm,armsNormal)}
 // Fifty years in the laboratory: what was left of his own fingers is metal now.
 const metal={value:0}
 skins.arms.onBeforeCompile=q=>{q.uniforms.steel=metal;q.fragmentShader='uniform float steel;float plated;\n'+q.fragmentShader
 .replace('#include <map_fragment>','#include <map_fragment>\n{vec3 c=diffuseColor.rgb;plated=steel*smoothstep(.10,.28,(c.r-c.b)/max(.02,c.r))*smoothstep(.03,.10,c.r);diffuseColor.rgb=mix(c,vec3(.46,.52,.57)*(.35+1.5*dot(c,vec3(.33))),plated);}')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.30,plated);')
 .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,1.,plated);')}
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder)
 for(const url of [modelURL,smgURL])loader.load(url,({scene})=>{
 const found=[];scene.updateMatrixWorld(true)
 scene.traverse(o=>{if(o.isMesh)found.push(o)})
 for(const o of found){
 let n=o;while(n&&!/^(frame|bolt|mag|trigger|pframe|drum|ptrigger|sframe|sbolt|smag|strigger|armL|armR)(_|$)/.test(n.name))n=n.parent
 if(!n)continue // the window glass is made here instead
 const [part,kind]=n.name.split('_'),world=o.matrixWorld.clone()
 o.material=mats[kind]||(part.startsWith('arm')?skins.arms:/^p|drum/.test(part)?skins.pistol:part[0]==='s'?skins.smg:skins.gun)
 homes[part].add(o);o.userData.arm=part==='armL';world.decompose(o.position,o.quaternion,o.scale);o.frustumCulled=false
 if(o.morphTargetInfluences?.length&&part==='armL')morph=o
 if(part==='armL'&&!mats[kind])power.cover(o)
 }
 ready()
 })
 // ---- rifle: sight, round counter on the rear corner, lights down the magazine
 const glass=[sightGlass([.0552,.0393],[0,SIGHT[0],-.03]),sightGlass([.0492,.040],[0,SIGHT[1]+.0005,-.012]),sightGlass([.0492,.0398],[0,SIGHT[2],-.019])];long.add(glass[0]);short.add(glass[1]);stub.add(glass[2]);glass[2].material.uniforms.wide.value=1.3
 const [countTex,paintCount]=screen(128,160,(g,w,h,n,loading,max)=>{
 g.fillStyle='#04161d';g.fillRect(0,0,w,h);const dry=n<max/4||loading,c=dry?'#ff5a34':'#8ff6ff'
 g.strokeStyle=dry?'#7a2414':'#1d7f96';g.lineWidth=5;g.strokeRect(5,5,w-10,h-10)
 g.fillStyle=c;g.shadowColor=c;g.shadowBlur=12;g.font='bold 76px monospace';g.textAlign='center';g.fillText(loading?'--':String(n).padStart(2,'0'),w/2,82);g.shadowBlur=0
 for(let i=0;i<18;i++){g.fillStyle=i<n/max*18&&!loading?c:'#123139';g.fillRect(17+(i%9)*10.7,102+Math.floor(i/9)*21,7.5,15)}
 })
 const count=new T.Mesh(new T.PlaneGeometry(.0245,.035),new T.MeshBasicMaterial({map:countTex}))
 count.rotation.set(-.3,-.62,0,'ZYX');count.position.set(-.0215,.083,.184).add(new T.Vector3(0,.001,.0184).applyEuler(count.rotation));long.add(count)
 const cells=[]
 for(let i=0;i<6;i++){
 const t=.32+i*.105,m=new T.Mesh(new T.BoxGeometry(.0018,.011,.0085),mats.cyan)
 m.position.set(-.0163,-.006-.19*t,-.080-.030*t*t+.015);m.rotation.x=.3*t;mag.inner.add(m);cells.push(m)
 }
 // Accelerator rings between the windings: they ripple forward while it idles,
 // fill from the breech as a shot charges and run orange in overdrive.
 const rings=[],calm=new T.Color(0x45e6ff),surgeTone=new T.Color(0xff7a1c),violet=new T.Color(0x9a5cff)
 for(let i=0;i<9;i++){
 const m=new T.Mesh(new T.TorusGeometry(.0205,.0021,6,20),new T.MeshBasicMaterial());m.position.set(0,.062,-.142-i*.0305);m.tone=calm.clone().lerp(violet,i/11);m.paint=m.material;long.add(m);rings.push(m)
 }
 // The link: the rifle only answers to him, and says so.
 const [linkTex,paintLink]=screen(256,112,(g,w,h,t,state,level)=>{
 const c=state==='OVERDRIVE'?'#ffb04a':state==='CHARGING'?'#d0a6ff':'#8ff6ff'
 g.fillStyle='#030d12';g.fillRect(0,0,w,h);g.strokeStyle=c;g.globalAlpha=.5;g.lineWidth=3;g.strokeRect(3,3,w-6,h-6);g.globalAlpha=1
 g.fillStyle=c;g.font='bold 25px monospace';g.textAlign='left';g.fillText('KIRI-09',14,32);g.font='bold 15px monospace';g.textAlign='right';g.fillText('HUNTER LINK',w-14,29)
 for(let i=0;i<25;i++){const v=level?(i/25<level?1:.16):.2+.8*Math.abs(Math.sin(t*.9+i*.7)*Math.sin(t*.37+i*1.9));g.globalAlpha=.35+.65*v;g.fillRect(14+i*9.2,74-v*28,6,v*28)}
 g.globalAlpha=1;g.font='bold 16px monospace';g.textAlign='left';g.fillText(state,14,98);g.textAlign='right';g.fillText('DNA OK',w-14,98)
 })
 const link=new T.Mesh(new T.PlaneGeometry(.066,.029),new T.MeshBasicMaterial({map:linkTex}));link.position.set(-.0232,.0165,.0535);link.rotation.y=-Math.PI/2;long.add(link)
 let linkSaid=''
 // ---- hand cannon: coil that runs from hot orange to cyan, six lit chambers
 const coil=[],hot=new T.Color(0xff5a18),cold=new T.Color(0x45e6ff)
 for(let i=0;i<13;i++){
 const m=new T.Mesh(new T.TorusGeometry(.0112,.0027,8,20),new T.MeshBasicMaterial());m.position.set(0,.064,-.119-i*.0128);m.tone=cold.clone().lerp(hot,i/12);m.paint=m.material;short.add(m);coil.push(m)
 }
 const core=new T.Mesh(new T.CylinderGeometry(.0055,.0055,.178,10).rotateX(Math.PI/2),led(0xeafcff));core.position.set(0,.064,-.196);short.add(core)
 const lamps=[]
 for(let i=0;i<6;i++){
 const a=i*Math.PI/3+Math.PI/2,m=new T.Mesh(new T.BoxGeometry(.0052,.0045,.050),mats.cyan)
 m.position.set(Math.cos(a+Math.PI/6)*.0425,.058+Math.sin(a+Math.PI/6)*.0425,-.004);m.rotation.z=a+Math.PI/6-Math.PI/2;drum.inner.add(m);lamps.push(m)
 }
 const [sixTex,paintSix]=screen(128,128,(g,w,h,n,loading,max)=>{
 g.fillStyle='#04141a';g.fillRect(0,0,w,h);g.strokeStyle='#2bbcd8';g.lineWidth=4;g.strokeRect(4,4,w-8,h-8)
 const bars=Math.min(max,12),step=99/bars;for(let i=0;i<bars;i++){const up=12+60*i/Math.max(1,bars-1);g.fillStyle=!loading&&i<n/max*bars?(n<2?'#ff5a30':'#7ff4ff'):'#123038';g.fillRect(16+i*step,102-up,step*.73,up)}
 g.fillStyle='#aef8ff';g.font='bold 44px monospace';g.fillText(loading?'-':n,14,50)
 })
 const six=new T.Mesh(new T.PlaneGeometry(.032,.034),new T.MeshBasicMaterial({map:sixTex}));six.position.set(0,.062,.1808);short.add(six)
 // ---- submachine gun: amber coils behind the honeycomb, a counter on the back plate, lit magazine
 const hive=[],amber=new T.Color(0xffa21e),ember=new T.Color(0xff4a14),stripes=[]
 for(let i=0;i<11;i++){const m=new T.Mesh(new T.TorusGeometry(.0150,.0026,6,20),new T.MeshBasicMaterial());m.position.set(0,.062,-.0940-i*.0150);m.tone=amber.clone().lerp(ember,i/12);m.paint=m.material;stub.add(m);hive.push(m)}
 for(let i=0;i<6;i++){const y=-.178-i*.0125,m=new T.Mesh(new T.BoxGeometry(.0016,.0092,.0052),mats.cyan);m.position.set(-.0142,y,.162+(-.15-y)*.235-.0056);m.rotation.x=.235;clip.inner.add(m);stripes.push(m)}
 const [hiveTex,paintHive]=screen(128,156,(g,w,h,n,loading,max)=>{
 const dry=n<max/4||loading,c=dry?'#ff5a34':'#ffc05a';g.fillStyle='#140b03';g.fillRect(0,0,w,h);g.strokeStyle=dry?'#7a2414':'#8a5a16';g.lineWidth=5;g.strokeRect(5,5,w-10,h-10)
 g.fillStyle=c;g.shadowColor=c;g.shadowBlur=12;g.font='bold 74px monospace';g.textAlign='center';g.fillText(loading?'--':String(n).padStart(2,'0'),w/2,76);g.shadowBlur=0
 for(let i=0;i<18;i++){const x=20+(i%6)*17.5+(Math.floor(i/6)%2)*0,y=98+Math.floor(i/6)*17;g.fillStyle=!loading&&i<n/max*18?c:'#33200a';g.beginPath();for(let k=0;k<6;k++)g.lineTo(x+7.6*Math.cos(k*Math.PI/3+.52),y+7.6*Math.sin(k*Math.PI/3+.52));g.fill()}
 })
 const tally=new T.Mesh(new T.PlaneGeometry(.0305,.0375),new T.MeshBasicMaterial({map:hiveTex}));tally.position.set(0,.073,.2140);stub.add(tally)
 // Six fresh cells on a carrier, and the spent ones that fall out
 const cellGeo=new T.CylinderGeometry(.0105,.0105,.046,12).rotateX(Math.PI/2),steel=new T.MeshStandardMaterial({color:0x8d8377,metalness:.95,roughness:.3,envMap:env}),dark=new T.MeshStandardMaterial({color:0x2a2d31,metalness:.8,roughness:.45,envMap:env})
 const pack=new T.Group(),spent=[];hand.inner.add(pack)
 for(let i=0;i<6;i++){
 const a=i*Math.PI/3,c=new T.Mesh(cellGeo,steel);c.position.set(Math.cos(a)*.0275,Math.sin(a)*.0275,-.02);pack.add(c)
 const tip=new T.Mesh(new T.CylinderGeometry(.006,.006,.004,10).rotateX(Math.PI/2),mats.cyan);tip.position.set(c.position.x,c.position.y,-.0445);pack.add(tip)
 const s=new T.Mesh(cellGeo,steel);s.visible=false;s.home=new T.Vector3(Math.cos(a)*.0275,.058+Math.sin(a)*.0275,.04);short.add(s);spent.push(s)
 }
 const disc=new T.Mesh(new T.CylinderGeometry(.037,.037,.012,20).rotateX(Math.PI/2),dark);disc.position.z=.008;pack.add(disc)
 pack.position.set(HAND[0]+.045,HAND[1]+.02,HAND[2]-.035);pack.visible=false
 // ---- heartbeat hologram over the left wrist
 const [holoTex,paintHolo]=screen(256,128,(g,w,h,clock,beat,bpm)=>{
 g.clearRect(0,0,w,h)
 g.fillStyle='rgba(40,220,255,.20)';g.fillRect(4,4,w-8,h-8)
 g.strokeStyle='rgba(120,245,255,.8)';g.lineWidth=2;g.strokeRect(4,4,w-8,h-8)
 g.fillStyle='rgba(150,250,255,.95)';g.font='bold 22px monospace';g.textAlign='left'
 g.fillText('VITALS',14,30);g.textAlign='right';g.fillText(clock,w-14,30)
 g.strokeStyle='#9ffcff';g.lineWidth=3;g.beginPath()
 for(let x=10;x<w-10;x+=3){const t=(x+beat*2)%96;g.lineTo(x,82-(t>40&&t<56?(t<46?(t-40)*6:t<50?36-(t-46)*14:-20+(t-50)*3.3):0))}
 g.stroke()
 g.textAlign='left';g.font='bold 20px monospace';g.fillText(bpm+' BPM',14,116)
 })
 const holo=new T.Mesh(new T.PlaneGeometry(.094,.047),new T.MeshBasicMaterial({map:holoTex,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}))
 holo.position.set(-.150,-.005,-.085);holo.rotation.set(-.25,.35,.12);hand.inner.add(holo)
 // ---- both hands bare (hands.js). The right one is the left one's mirror image. They load on the way into the laboratory.
 const bare=bareHands(),other=new T.Group(),far=pivot(other,HAND),farPower=energy(far.inner);other.scale.x=-1;other.visible=false;rig.parent.add(other)
 let near,away,asked=false,mask,wasBare=false
 function fetchHands(){
 if(asked)return
 asked=true;skins.hands=surface(...maps);skins.hands.envMapIntensity=skins.arms.envMapIntensity
 gloves(skins.hands,mats.cyan,scene=>{near=glove(scene,hand.inner,power);away=glove(scene,far.inner,farPower);near.holder.visible=wasBare;mask=breather(rig.parent,env)})
 }
 const armed=on=>{for(const o of hand.inner.children)if(o.userData.arm)o.visible=on;if(near)near.holder.visible=!on}
 function unarmed(s){
 if(!s.bare&&!wasBare)return
 const on=!!s.bare;if(on!==wasBare){wasBare=on;other.visible=on;right.visible=!on;armed(!on);if(on){fetchHands();bare.reset()}else{long.visible=gun===0;short.visible=gun===1;stub.visible=gun===2;mask?.tick(0,0,null)}}
 if(!on)return
 long.visible=short.visible=stub.visible=false;bare.tick(s.dt,s.t,s.bare);far.position.copy(bare.r.p);far.quaternion.copy(bare.r.q)
 if(near){const film=s.bare.film;near.set(bare.l.fingers,bare.l.wrist);away.set(bare.r.fingers,bare.r.wrist);farPower.tick(s.t,film?{glow:film.glow,fill:1,flash:film.flash}:{glow:0,fill:1,flash:0},0);mask.tick(s.dt,s.t,film)}
 // The left one goes through the space of the gun he is not holding, so the blows can take it from there.
 rig.updateMatrix();hand.position.copy(bare.l.p).applyMatrix4(back.copy(rig.matrix).invert());hand.quaternion.copy(rig.quaternion).invert().multiply(bare.l.q)
 }
 let gun=0,last=[],lastClock,spin=0,view=1
 // The army's guns stand in for his own two on the same mounts: everything of his is put out of sight
 // and theirs drawn there instead, all but the sight glass.
 let army,issued=false
 const pclip=pivot(short,[0,-.150,.158])
 const own=()=>[...long.children,...short.children,...mag.inner.children,...bolt.inner.children].filter(o=>!glass.includes(o)&&![mag,bolt].includes(o)&&!army.includes(o)&&!triggers.includes(o)&&o!==pclip)
 function issue(on){
 if(on===issued)return
 issued=on;army??=[...carbine(long,mag.inner,bolt.inner,env),...sidearm(short,env,pclip.inner)]
 for(const o of own())o.layers[on?'disableAll':'enable'](0);drum.traverse(o=>o.layers[on?'disableAll':'enable'](0));mag.inner.traverse(o=>{if(!army.includes(o))o.layers[on?'disableAll':'enable'](0)})
 for(const o of army)o.visible=on
 }
 const set=(g,k,scale=1)=>{g.position.set(g.home.x+k[0]*scale,g.home.y+k[1]*scale,g.home.z+k[2]*scale);g.rotation.set(k[3],k[4],k[5])}
 return {
 // The laboratories are far brighter than the street, so the metal answers them.
 issue,
 light(k,lab=false){if(lab)fetchHands();metal.value=lab?1:0;for(const m of Object.values(skins))m.envMapIntensity=k;limb.skin.envMapIntensity=k*1.7},
 copy:()=>long.clone(),
 show(i){gun=i;if(wasBare)return;long.visible=i===0;short.visible=i===1;stub.visible=i===2},
 // s: rounds, loading 0..1 (0 = not reloading), rack 0..1, toss 0..1, kick, slow, t
 update(s){
 const k=s.loading,rifle=gun===0,wasp=gun===2
 const grip=s.toss?track('toss',s.toss):s.rack?track('rack',s.rack):k?track(rifle?'swapMag':wasp||issued?'swapSmg':'feed',k):track(rifle?'hold':wasp?'holdSmg':'away',0)
 // Its foregrip is nearer to him than the rifle's, so everything the hand does from there starts nearer
 if(wasp&&(s.toss||s.rack))grip[2]+=.062*Math.max(0,1-Math.hypot(grip[0],grip[1],grip[2])/.12)
 if(s.press){
 // Reach out and push a button, then back to wherever the hand was.
 const u=s.press,b=track('press',u),w=Math.min(1,u*5,(1-u)*5);for(let i=0;i<7;i++)grip[i]+=(b[i]-grip[i])*w
 }
 set(hand,grip);unarmed(s)
 if(s.punch.u){
 // The blow is aimed from the eye, so take it back into the space of the gun he is holding aside.
 const m=s.punch,u=m.u,w=smooth(Math.min(1,u*8,(1-u)*4));let open
 if(m.move==='slash')open=slashing(m.side,u,held,aim)
 else{const b=track(m.move,u);held.set(b[0],b[1],b[2]);aim.setFromEuler(euler.set(b[3],b[4],b[5]));open=b[6]}
 // One blow straight after another: from wherever the last one left the hand.
 if(m.no!==blowNo){if(blowNo&&s.t-blowAt<.1){blend=1;was.copy(blowFrom);wasTurn.copy(blowTurn)}blowNo=m.no}
 blend=Math.max(0,blend-(s.t-blowAt)/.15);if(blend){const k=smooth(blend);held.lerp(was,k);aim.slerp(wasTurn,k)}
 blowFrom.copy(held);blowTurn.copy(aim);blowAt=s.t
 rig.updateMatrix();turn.copy(rig.quaternion).invert().multiply(aim);const hold=blend?1:w;hand.quaternion.slerp(turn,hold)
 hand.position.lerp(held.applyMatrix4(back.copy(rig.matrix).invert()),hold);grip[6]+=(open-grip[6])*hold
 }
 blade(s.t,s.punch);limb.tick(s.t,s.punch)
 if(s.grab){
 // Closed round something out in the world, forearm coming back towards him.
 rig.updateWorldMatrix(true,false);rig.worldToLocal(s.grab.at.getWorldPosition(held));const w=s.grab.hold
 hand.position.lerp(held,w);hand.rotation.set(hand.rotation.x+(s.grab.tilt-hand.rotation.x)*w,hand.rotation.y+(-1.95-hand.rotation.y)*w,hand.rotation.z*(1-w));grip[6]+=(s.grab.open-grip[6])*w
 }
 const film=s.bare?.film;power.tick(s.t,film?{glow:film.glow,fill:1,flash:film.flash}:s.punch,s.surge)
 if(morph)morph.morphTargetInfluences[0]=grip[6]
 left.visible=gun!==1||grip[1]>-.42||!!s.grab||!!s.bare
 view+=((s.bare||k||s.toss||s.press||s.grab||s.punch.u?0:1)-view)*.2;holo.scale.setScalar(Math.max(.001,view));holo.visible=view>.03
 triggers[gun].rotation.x=-.22*Math.min(1,s.kick)
 mats.cyan.color.setHex(0x5cf0ff).multiplyScalar(1.25);if(s.surge>.01)mats.cyan.color.lerp(surgeTone,s.surge*.9)
 if(rifle){
 rings.forEach((m,i)=>{
 const wave=Math.max(0,Math.sin(s.t*(4+9*s.surge)-i*.8)),fill=s.charge?(i/9<s.charge?1.5:.1):0
 m.paint.color.copy(m.tone).lerp(surgeTone,s.surge).multiplyScalar((k?.25:1)*(.28+.5*wave*wave+fill+1.2*Math.min(1,s.kick)*Math.max(0,1-i*.06)+.5*s.surge))
 })
 const state=s.surge>.3?'OVERDRIVE':s.charge?'CHARGING':k?'RELOAD':'LINKED',said=state+Math.floor(s.t*12)
 if(said!==linkSaid){linkSaid=said;paintLink(s.t*6,state,s.charge?Math.min(1,s.charge):0)}
 set(mag,track('mag',k||0))
 bolt.position.z=(s.rack?track('rackBolt',s.rack):track('bolt',k||0))[0]
 }else if(wasp){
 hive.forEach((m,i)=>{const wave=Math.max(0,Math.sin(s.t*(5+16*Math.min(1,s.kick*2))-i*.9));m.paint.color.copy(m.tone).lerp(surgeTone,s.surge).multiplyScalar((k?.3:1)*(.95+.9*wave*wave+3.2*Math.min(1,s.kick)*(1-i*.05)+.4*s.surge))})
 set(clip,track('magSmg',k||0));knob.position.z=k?track('boltSmg',k)[0]:s.rack?track('rackBolt',s.rack)[0]*.7:.030*Math.min(1,s.kick*1.6)*(.5+.5*Math.sin(s.t*95))
 }else if(issued)set(pclip,track('magSmg',k||0))
 else{
 const swing=k?track('drum',k)[0]:0,target=(s.max-s.rounds)*Math.PI/3
 spin+=(target-spin)*.22
 drum.position.set(DRUM[0]-.066*swing,DRUM[1]-.014*swing,DRUM[2]);drum.rotation.z=spin+swing*2.2+(k>.86?(k-.86)*30*(1-k)*4:0)
 pack.visible=k>.3&&k<.63
 spent.forEach((c,i)=>{
 const u=(k-.15-i*.008)/.24;c.visible=!!k&&u>0&&u<1
 if(c.visible){c.position.set(c.home.x-.066-u*.02,c.home.y-.014-.9*u*u,c.home.z+.10*u);c.rotation.set(u*(3+i),0,u*i)}
 })
 const glowK=(.55+.9*Math.min(1.6,s.kick)+.18*Math.sin(s.t*7))*(k?.35+.65*k:1)
 coil.forEach((m,i)=>m.paint.color.copy(m.tone).multiplyScalar(glowK*(1+.35*Math.sin(s.t*9-i*.7))))
 }
 glass[gun].material.uniforms.hot.value=s.slow*.8+s.kick*.7
 const fresh=k>(rifle?.67:wasp?.60:.62),n=fresh?s.max:s.rounds,busy=k>0&&!fresh,id=n+1e4*s.max+.5*Number(busy)
 if(id!==last[gun]){
 last[gun]=id
 if(rifle){paintCount(n,busy,s.max);const lit=busy&&k<.45?Math.ceil(6*s.rounds/s.max):busy?6:Math.ceil(6*n/s.max);cells.forEach((m,i)=>m.material=5-i<lit?(n<s.max/4?low:mats.cyan):off)}
 else if(wasp){paintHive(n,busy,s.max);const lit=busy&&k<.4?Math.ceil(6*s.rounds/s.max):busy?6:Math.ceil(6*n/s.max);stripes.forEach((m,i)=>m.material=5-i<lit?(n<s.max/4&&!busy?low:mats.cyan):off)}
 else{paintSix(n,busy,s.max);lamps.forEach((m,i)=>m.material=!busy&&i<n?mats.cyan:off)}
 }
 const clock=new Date(s.t*1000).toISOString().slice(14,19),beat=Math.floor(s.t*30)%48
 if(clock+beat!==lastClock){paintHolo(clock,beat,72+Math.round(18*Math.min(1,s.slow+s.kick)));lastClock=clock+beat}
 },
 muzzles:[new T.Vector3(0,.062,-.70),new T.Vector3(0,.062,-.46),new T.Vector3(0,.062,-.36)]
 }
}
