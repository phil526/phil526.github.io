import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// KIRI-07 carbine, modelled as a modern rifle: railed handguard, suppressor,
// red-dot sight, gloved hands and a mission watch. Everything is merged by
// material so the whole weapon costs a handful of draw calls.
let envMap
function neonEnvironment(renderer){
 if(envMap)return envMap
 const s=new T.Scene();s.background=new T.Color(0x06080b)
 const panel=(c,x,y,z,w,h,ry=0,rx=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);s.add(m)}
 panel(0xa0307a,-5,2,-3,3,5,Math.PI/2);panel(0x29e7ff,5,1,-2,3,5,-Math.PI/2);panel(0xffa040,0,6,0,6,2,0,Math.PI/2)
 panel(0x9aa6b8,0,1,6,10,4,Math.PI);panel(0x3a1020,0,-4,0,10,10,0,-Math.PI/2);panel(0xff3a20,2,3,-6,2,2)
 const pm=new T.PMREMGenerator(renderer);envMap=pm.fromScene(s,.04).texture;pm.dispose()
 return envMap
}
function screen(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 const g=c.getContext('2d')
 return [t,(...a)=>{draw(g,w,h,...a);t.needsUpdate=true}]
}
function kit(){
 const sets=new Map()
 const add=(key,geo,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{
 const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz))
 const g=geo.index?geo.toNonIndexed():geo.clone()
 g.applyMatrix4(m);for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k)
 if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2))
 if(!sets.has(key))sets.set(key,[]);sets.get(key).push(g)
 }
 const build=(parent,mats)=>{for(const [k,list] of sets){const m=new T.Mesh(mergeGeometries(list),mats[k]);m.frustumCulled=false;parent.add(m)}}
 return {add,build}
}
const rb=(w,h,d,r=.006,seg=2)=>new RoundedBoxGeometry(w,h,d,seg,r)
const cyl=(r1,r2,l,n=16,open=false)=>new T.CylinderGeometry(r1,r2,l,n,1,open).rotateX(Math.PI/2)
const cap=(r,l)=>new T.CapsuleGeometry(r,l,4,10)
// A tapered limb segment from point a to point b.
function limb(set,key,a,b,r1,r2){
 const A=new T.Vector3(...a),B=new T.Vector3(...b),len=A.distanceTo(B)
 const geo=new T.CylinderGeometry(r2,r1,len,16,1)
 const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize())
 geo.applyQuaternion(q).translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2)
 set.add(key,geo)
}

function materials(env){
 const std=(c,m,r,extra={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,envMap:env,envMapIntensity:1.1,...extra})
 return {
 metal:std(0x2b2f34,.75,.38),
 dark:std(0x15171a,.55,.5),
 poly:std(0x1d1f22,.1,.62),
 edge:std(0x5c636b,.9,.28),
 glove:std(0x1a1b1e,.05,.78),
 knuckle:std(0x2a2c30,.2,.55),
 sleeve:std(0x14171b,0,.92),
 glass:new T.MeshStandardMaterial({color:0x0a1a24,metalness:1,roughness:.05,envMap:env,envMapIntensity:2,transparent:true,opacity:.55}),
 lit:new T.MeshBasicMaterial({color:0xff2410})
 }
}
export function rifle(rig,renderer,arm){
 const env=neonEnvironment(renderer),M=materials(env),k=kit(),{add}=k
 // Upper and lower receiver
 add('metal',rb(.05,.062,.27,.008),0,.06,.06)
 add('metal',rb(.046,.055,.17,.006),0,.008,.07)
 add('dark',rb(.052,.012,.07),0,.088,.1)
 add('edge',rb(.006,.022,.05,.002),.026,.068,.03)
 add('dark',rb(.01,.016,.035,.003),-.028,.072,.16)
 for(let i=0;i<3;i++)add('edge',cyl(.004,.004,.003,10),.027,.03-i*.012,.12,0,Math.PI/2)
 // Magazine, slightly curved
 for(let i=0;i<4;i++)add('poly',rb(.034,.055,.072,.005),0,-.045-i*.048,.02-i*.011,.18+i*.05)
 for(let i=0;i<6;i++)add('dark',rb(.036,.004,.074,.001),0,-.06-i*.03,.015-i*.007,.2+i*.03)
 // Pistol grip and trigger guard
 add('poly',rb(.034,.11,.044,.01),0,-.048,.165,-.38)
 for(let i=0;i<4;i++)add('dark',rb(.036,.004,.04,.001),0,-.02-i*.02,.163+i*.007,-.38)
 add('dark',new T.TorusGeometry(.024,.003,6,16,Math.PI).rotateY(Math.PI/2).rotateX(Math.PI),0,-.018,.12)
 add('edge',rb(.004,.022,.006,.002),0,-.01,.12,.3)
 // Buffer tube and stock
 add('metal',cyl(.015,.015,.12,14),0,.058,.24)
 add('poly',rb(.044,.085,.13,.012),0,.035,.33)
 add('dark',rb(.046,.03,.06,.008),0,.08,.32)
 add('poly',rb(.05,.105,.02,.008),0,.03,.398)
 // Free-float handguard with M-LOK slots and top rail
 add('metal',cyl(.03,.03,.33,8),0,.058,-.2,0,0,Math.PI/8)
 for(let s of [-1,1])for(let i=0;i<5;i++)add('dark',rb(.004,.012,.034,.003),s*.03,.058,-.08-i*.058)
 for(let i=0;i<5;i++)add('dark',rb(.034,.004,.03,.002),0,.03,-.08-i*.058)
 for(let i=0;i<30;i++)add('edge',rb(.026,.008,.006,.0015),0,.1,.2-i*.019)
 add('metal',rb(.022,.01,.58,.002),0,.094,-.09)
 // Barrel and suppressor
 add('dark',cyl(.009,.009,.06),0,.058,-.39)
 add('metal',cyl(.019,.019,.17,18),0,.058,-.5)
 for(let i=0;i<5;i++)add('edge',cyl(.0195,.0195,.004,18),0,.058,-.43-i*.03)
 add('dark',cyl(.012,.012,.004,14),0,.058,-.586)
 // Red-dot sight on a cantilever mount
 add('metal',rb(.034,.022,.06,.004),0,.112,.02)
 add('metal',cyl(.03,.03,.075,24,true),0,.153,.02)
 add('dark',new T.TorusGeometry(.03,.006,8,24),0,.153,-.017)
 add('dark',new T.TorusGeometry(.03,.006,8,24),0,.153,.057)
 add('edge',cyl(.008,.008,.012,12),.034,.153,.02,0,Math.PI/2)
 add('edge',cyl(.008,.008,.012,12),0,.186,.02,Math.PI/2)
 add('dark',rb(.012,.014,.014,.003),-.03,.135,.04)
 add('glass',new T.CircleGeometry(.027,24),0,.153,-.012)
 add('lit',new T.CircleGeometry(.0016,10),0,.153,-.0115)
 // Right hand on the grip
 add('glove',rb(.05,.07,.06,.02),.006,-.045,.18,-.38)
 for(let i=0;i<3;i++)add('glove',cap(.0105,.022),-.004,-.05-i*.023,.135+i*.009,0,0,Math.PI/2+.25)
 for(let i=0;i<3;i++)add('knuckle',cap(.0108,.014),.021,-.048-i*.023,.142+i*.008,0,0,Math.PI/2)
 add('glove',cap(.011,.04),.028,-.03,.13,.0,0,.1)
 add('glove',cap(.012,.045),-.024,.012,.14,1.25,0,.2)
 limb(k,'sleeve',[.014,-.085,.2],[.15,-.21,.5],.033,.05)
 limb(k,'knuckle',[.012,-.078,.19],[.02,-.09,.225],.035,.036)
 k.build(rig,M)
 const L=kit()
 // Left hand cups the handguard from the side, watch turned to the lens.
 L.add('glove',rb(.03,.064,.078,.014),-.04,.036,-.175,0,0,.38)
 for(let i=0;i<4;i++){
 L.add('glove',cap(.0098,.034),-.004,.018,-.146-i*.021,0,0,Math.PI/2-.2)
 L.add('knuckle',cap(.01,.012),-.03,.016,-.146-i*.021,0,0,Math.PI/2)
 }
 L.add('glove',cap(.011,.046),-.026,.083,-.196,Math.PI/2,0,0)
 limb(L,'sleeve',[-.052,.006,-.125],[-.24,-.2,.16],.031,.047)
 limb(L,'dark',[-.054,.004,-.13],[-.068,-.004,-.098],.036,.037)
 L.add('dark',rb(.03,.012,.036,.006),-.074,.03,-.11,-.5,-.4,.75)
 L.build(arm,M)
 // Watch face and ammo readout
 const [watchTex,paintWatch]=screen(128,128,(g,w,h,clock,beat)=>{
 g.fillStyle='#030505';g.fillRect(0,0,w,h)
 g.fillStyle='#e6f2ef';g.font='bold 46px monospace';g.textAlign='center';g.fillText(clock,w/2,64)
 g.strokeStyle='#38f59a';g.lineWidth=3;g.beginPath()
 for(let x=0;x<w;x+=4){const t=(x+beat)%64;g.lineTo(x,100-(t>28&&t<36?(t<32?18:-8):0))}
 g.stroke()
 })
 const watch=new T.Mesh(new T.PlaneGeometry(.034,.034),new T.MeshBasicMaterial({map:watchTex}))
 watch.position.set(-.079,.0352,-.108);watch.rotation.set(-Math.PI/2+.5,-.4,.75);arm.add(watch)
 const [ammoTex,paintAmmo]=screen(128,64,(g,w,h,n,loading)=>{
 g.fillStyle='#050808';g.fillRect(0,0,w,h)
 g.fillStyle=n<5||loading?'#ff4a28':'#ffcf85';g.font='bold 40px monospace';g.textAlign='left'
 g.fillText(loading?'--':String(n).padStart(2,'0'),8,44)
 for(let i=0;i<18;i++){g.fillStyle=i<n?'#ff802d':'#2a2420';g.fillRect(64+(i%6)*10,10+Math.floor(i/6)*16,7,12)}
 })
 const ammo=new T.Mesh(new T.PlaneGeometry(.034,.017),new T.MeshBasicMaterial({map:ammoTex}))
 ammo.position.set(0,.112,.0505);rig.add(ammo)
 const bolt=new T.Mesh(rb(.012,.016,.04,.003),M.edge);bolt.position.set(.027,.07,.08);rig.add(bolt)
 const dot=new T.Mesh(new T.CircleGeometry(.0026,12),new T.MeshBasicMaterial({color:0xff3018,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 dot.position.set(0,.153,-.011);rig.add(dot)
 let last,lastClock
 return {muzzle:new T.Vector3(0,.058,-.6),update(n,loading,kick,remaining,slow,t){
 bolt.position.z=.08+.03*kick+.045*Math.sin(remaining*Math.PI)
 dot.scale.setScalar(1+slow*.8+kick*.6)
 const id=n+100*Number(loading)
 if(id!==last){paintAmmo(n,loading);last=id}
 const clock=new Date(t*1000).toISOString().slice(14,19),beat=Math.floor(t*30)%64
 if(clock+beat!==lastClock){paintWatch(clock,beat);lastClock=clock+beat}
 }}
}
