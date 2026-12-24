import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// KIRI-09 rifle (concept "gun B"): angular gunmetal receiver, slotted handguard
// with cyan LED strips, suppressor, holo sight, windowed magazine whose LEDs
// count the rounds, skeleton stock. Held by cybernetic forearms (concept
// "arm C") in fingerless gloves, with a heartbeat hologram over the left wrist.
// Everything static is merged by material so the weapon costs few draw calls.
let envMap
export function neonEnvironment(renderer){
 if(envMap)return envMap
 const s=new T.Scene();s.background=new T.Color(0x06080b)
 const panel=(c,x,y,z,w,h,ry=0,rx=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);s.add(m)}
 panel(0xa0307a,-5,2,-3,3,5,Math.PI/2);panel(0x29e7ff,5,1,-2,3,5,-Math.PI/2);panel(0xffa040,0,6,0,6,2,0,Math.PI/2)
 panel(0x9aa6b8,0,1,6,10,4,Math.PI);panel(0x3a1020,0,-4,0,10,10,0,-Math.PI/2);panel(0xff3a20,2,3,-6,2,2)
 const pm=new T.PMREMGenerator(renderer);envMap=pm.fromScene(s,.04).texture;pm.dispose()
 return envMap
}
export function screen(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 const g=c.getContext('2d')
 return [t,(...a)=>{draw(g,w,h,...a);t.needsUpdate=true}]
}
export function kit(){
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
export const rb=(w,h,d,r=.006,seg=2)=>new RoundedBoxGeometry(w,h,d,seg,r)
export const cyl=(r1,r2,l,n=16,open=false)=>new T.CylinderGeometry(r1,r2,l,n,1,open).rotateX(Math.PI/2)
export const cap=(r,l)=>new T.CapsuleGeometry(r,l,4,10)
// A tapered limb segment from point a to point b.
export function limb(set,key,a,b,r1,r2){
 const A=new T.Vector3(...a),B=new T.Vector3(...b),len=A.distanceTo(B)
 const geo=new T.CylinderGeometry(r2,r1,len,16,1)
 const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize())
 geo.applyQuaternion(q).translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2)
 set.add(key,geo)
}

// A box stretched from point a to point b (struts, plates).
export function bar(set,key,a,b,w,h,r=.003){
 const A=new T.Vector3(...a),B=new T.Vector3(...b),len=A.distanceTo(B)
 const geo=rb(w,len,h,r).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize()))
 geo.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2)
 set.add(key,geo)
}
const lerp3=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
// Cybernetic forearm from the wrist (a) back to the elbow (b): a dark cable
// core, faceted armour sleeves with gaps, piston rods and cyan joint rings.
export function cyberArm(set,a,b,r1,r2,side){
 limb(set,'cable',a,b,r1*.8,r2*.8)
 const segs=[[.1,.36],[.4,.66],[.7,1.05]]
 for(const [t0,t1] of segs){
 const A=lerp3(a,b,t0),B=lerp3(a,b,t1),ra=r1+(r2-r1)*t0,rbb=r1+(r2-r1)*t1
 const len=Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2])
 const geo=new T.CylinderGeometry(rbb*1.06,ra*1.06,len,8,1)
 const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(B[0]-A[0],B[1]-A[1],B[2]-A[2]).normalize())
 geo.rotateY(Math.PI/8).applyQuaternion(q).translate((A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2)
 set.add('armour',geo)
 // seam line and a lit slot along the outer face
 const m=lerp3(A,B,.5)
 bar(set,'cyan',lerp3(A,B,.2).map((v,i)=>v+[side*ra*1.02,ra*.55,0][i]),lerp3(A,B,.8).map((v,i)=>v+[side*rbb*1.02,rbb*.55,0][i]),.0035,.003,.001)
 bar(set,'edge',lerp3(A,B,.05).map((v,i)=>v+[0,ra*1.05,0][i]),lerp3(A,B,.95).map((v,i)=>v+[0,rbb*1.05,0][i]),.006,.004,.001)
 }
 // pistons in the gaps
 for(const s of [-1,1])limb(set,'edge',lerp3(a,b,.3).map((v,i)=>v+[s*r1*.55,-r1*.4,0][i]),lerp3(a,b,.75).map((v,i)=>v+[s*r2*.55,-r2*.4,0][i]),.0035,.0035)
 // glowing joint rings at the wrist and between sleeves
 for(const t of [.06,.38,.68]){
 const P=lerp3(a,b,t),r=(r1+(r2-r1)*t)*.95
 const geo=new T.TorusGeometry(r,.0028,6,20)
 geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()))
 geo.translate(...P);set.add('cyan',geo)
 }
 limb(set,'dark',lerp3(a,b,-.04),lerp3(a,b,.08),r1*.92,r1*.95)
}

export function materials(env){
 const std=(c,m,r,extra={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,envMap:env,envMapIntensity:1.1,...extra})
 return {
 metal:std(0x3a3f45,.8,.34),
 dark:std(0x16181b,.55,.5),
 poly:std(0x202226,.1,.6),
 edge:std(0x737b84,.9,.26),
 armour:std(0x646b74,.9,.3),
 cable:std(0x0b0c0e,.4,.5),
 glove:std(0x18191b,.05,.8),
 knuckle:std(0x2a2c30,.3,.5),
 skin:std(0x7a4c38,0,.58),
 glass:new T.MeshStandardMaterial({color:0x0a1a24,metalness:1,roughness:.05,envMap:env,envMapIntensity:2,transparent:true,opacity:.3}),
 cyan:new T.MeshBasicMaterial({color:0x6ff8ff}),
 lit:new T.MeshBasicMaterial({color:0xff2a14})
 }
}
export function rifle(rig,renderer,arm){
 const env=neonEnvironment(renderer),M=materials(env),k=kit(),{add}=k
 // Upper receiver: angular block with a chamfered top and slash vents
 add('metal',rb(.052,.058,.27,.006),0,.062,.06)
 add('metal',rb(.04,.014,.27,.004),0,.094,.06)
 add('dark',rb(.054,.006,.26,.002),0,.052,.06)
 for(const s of [-1,1]){
 for(let i=0;i<3;i++)add('dark',rb(.004,.03,.006,.002),s*.026,.064,.14+i*.016,.55)
 add('dark',rb(.003,.016,.05,.002),s*.026,.074,.0)
 for(let i=0;i<3;i++)add('lit',rb(.003,.005,.005,.001),s*.0265,.038,.085+i*.009)
 add('edge',rb(.004,.012,.012,.002),s*.026,.07,-.045)
 }
 // rear status display (left side, faces the lens)
 for(let r=0;r<3;r++)for(let c=0;c<3;c++)add('cyan',rb(.002,.005,.005,.001),-.0265,.07-r*.009,.155+c*.009+r*.0)
 // Lower receiver and flared mag well
 add('metal',rb(.047,.05,.17,.006),0,.012,.07)
 add('metal',rb(.05,.022,.06,.005),0,-.018,.02,-.12)
 // Magazine: straight polymer body with a window and LED bar
 for(let i=0;i<3;i++)add('poly',rb(.034,.06,.07,.006),0,-.052-i*.052,.018-i*.008,.1+i*.04)
 add('dark',rb(.038,.012,.074,.004),0,-.185,.002,.18)
 for(const s of [-1,1])add('dark',rb(.003,.13,.022,.002),s*.0172,-.1,.03,.14)
 // Pistol grip and angular trigger guard
 add('poly',rb(.034,.11,.044,.01),0,-.048,.165,-.38)
 for(let i=0;i<5;i++)add('dark',rb(.036,.003,.04,.001),0,-.018-i*.017,.163+i*.006,-.38)
 bar(k,'metal',[0,-.016,.095],[0,-.024,.14],.008,.006)
 add('edge',rb(.004,.022,.006,.002),0,-.006,.12,.3)
 // Buffer tube and skeleton stock
 add('metal',cyl(.015,.015,.12,10),0,.058,.24)
 add('metal',rb(.042,.026,.15,.006),0,.07,.32)
 add('poly',rb(.03,.01,.12,.004),0,.087,.315)
 add('poly',rb(.046,.12,.024,.008),0,.018,.405)
 add('dark',rb(.048,.095,.006,.003),0,.014,.419)
 bar(k,'metal',[0,-.035,.395],[0,.04,.23],.034,.012)
 bar(k,'metal',[0,-.032,.39],[0,-.018,.3],.03,.012)
 // Handguard: faceted shroud with oval vents, cyan strips and an under rail
 add('metal',rb(.056,.052,.33,.006),0,.06,-.24)
 add('metal',rb(.042,.016,.33,.004),0,.092,-.24)
 add('metal',rb(.046,.022,.3,.005),0,.026,-.225)
 add('dark',rb(.058,.004,.33,.001),0,.04,-.24)
 for(const s of [-1,1]){
 for(let i=0;i<4;i++)add('dark',rb(.004,.011,.034,.0052),s*.028,.073,-.13-i*.05)
 add('cyan',rb(.003,.0045,.11,.001),s*.0285,.049,-.2)
 add('dark',rb(.004,.008,.04,.002),s*.028,.049,-.29)
 }
 for(let i=0;i<7;i++)add('edge',rb(.03,.012,.006,.0015),0,.009,-.31-i*.011)
 add('dark',rb(.034,.006,.09,.002),0,.015,-.345)
 // Top rail end to end, front flip sight
 for(let i=0;i<34;i++)add('edge',rb(.024,.007,.006,.0015),0,.104,.2-i*.0175)
 add('metal',rb(.022,.008,.6,.002),0,.099,-.09)
 add('dark',rb(.02,.016,.014,.003),0,.114,-.38)
 // Suppressor: thick can with a seam ring and a dark bore
 add('metal',cyl(.012,.012,.03,12),0,.06,-.41)
 add('metal',cyl(.024,.024,.19,10),0,.06,-.52,0,0,Math.PI/10)
 add('dark',cyl(.0245,.0245,.004,10),0,.06,-.47,0,0,Math.PI/10)
 add('edge',cyl(.022,.024,.012,10),0,.06,-.612,0,0,Math.PI/10)
 add('dark',cyl(.008,.008,.004,12),0,.06,-.618)
 // Holo sight: base, two side walls, hood, rear electronics with the readout
 add('metal',rb(.034,.012,.07,.003),0,.113,.02)
 for(const s of [-1,1])add('metal',rb(.007,.05,.05,.003),s*.023,.144,.01,0,0,s*.06)
 add('metal',rb(.054,.009,.058,.003),0,.174,.008,.05)
 add('metal',rb(.04,.016,.03,.004),0,.112,.04)
 add('edge',cyl(.006,.006,.01,10),.03,.15,.02,0,Math.PI/2)
 add('edge',rb(.01,.006,.012,.002),0,.181,.03)
 add('glass',new T.PlaneGeometry(.038,.042),0,.148,-.008)
 // Right hand on the grip: glove palm, gloved finger roots, bare tips
 add('glove',rb(.05,.07,.06,.02),.006,-.045,.18,-.38)
 for(let i=0;i<3;i++){
 add('glove',cap(.0108,.012),.012,-.05-i*.023,.137+i*.009,0,0,Math.PI/2+.25)
 add('skin',cap(.0086,.013),-.014,-.053-i*.023,.135+i*.009,0,0,Math.PI/2+.4)
 add('knuckle',cap(.0108,.012),.022,-.048-i*.023,.143+i*.008,0,0,Math.PI/2)
 }
 add('glove',cap(.011,.016),.026,-.018,.128,0,0,.1)
 add('skin',cap(.0096,.012),.024,-.004,.121,-.6,0,.1)
 add('glove',cap(.012,.02),-.02,.0,.15,1.25,0,.2)
 add('skin',cap(.0105,.016),-.026,.014,.128,1.3,0,.25)
 cyberArm(k,[.02,-.09,.215],[.15,-.22,.52],.03,.045,-1)
 k.build(rig,M)
 const L=kit()
 // Left hand cups the handguard: glove palm, finger roots, bare fingertips
 L.add('glove',rb(.03,.064,.078,.014),-.042,.034,-.175,0,0,.38)
 for(let i=0;i<4;i++){
 L.add('glove',cap(.0098,.014),-.02,.014,-.146-i*.021,0,0,Math.PI/2-.2)
 L.add('skin',cap(.0082,.014),.006,.01,-.146-i*.021,0,0,Math.PI/2-.5)
 L.add('knuckle',cap(.01,.012),-.033,.016,-.146-i*.021,0,0,Math.PI/2)
 }
 L.add('glove',cap(.011,.022),-.028,.078,-.188,Math.PI/2,0,0)
 L.add('skin',cap(.0098,.016),-.026,.08,-.218,Math.PI/2,0,0)
 cyberArm(L,[-.056,.004,-.13],[-.25,-.21,.17],.029,.044,1)
 L.build(arm,M)
 // Holo emitter on the forearm and the floating heartbeat panel
 const ea=[-.056,.004,-.13],eb=[-.25,-.21,.17],ep=lerp3(ea,eb,.24)
 const emit=new T.Mesh(new T.CylinderGeometry(.007,.009,.004,14),M.cyan)
 emit.position.set(ep[0]-.004,ep[1]+.034,ep[2]);emit.rotation.z=.5;arm.add(emit)
 const [holoTex,paintHolo]=screen(256,128,(g,w,h,clock,beat,bpm)=>{
 g.clearRect(0,0,w,h)
 g.fillStyle='rgba(40,220,255,.22)';g.fillRect(4,4,w-8,h-8)
 g.strokeStyle='rgba(120,245,255,.85)';g.lineWidth=2;g.strokeRect(4,4,w-8,h-8)
 g.fillStyle='rgba(150,250,255,.95)';g.font='bold 22px monospace';g.textAlign='left'
 g.fillText('VITALS',14,30);g.textAlign='right';g.fillText(clock,w-14,30)
 g.strokeStyle='#9ffcff';g.lineWidth=3;g.beginPath()
 for(let x=10;x<w-10;x+=3){const t=(x+beat*2)%96;g.lineTo(x,82-(t>40&&t<56?(t<46?(t-40)*6:t<50?36-(t-46)*14:-20+(t-50)*3.3):0))}
 g.stroke()
 g.textAlign='left';g.font='bold 20px monospace';g.fillText(bpm+' BPM',14,116)
 })
 const holo=new T.Mesh(new T.PlaneGeometry(.11,.055),new T.MeshBasicMaterial({map:holoTex,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}))
 const hp=new T.Vector3(ep[0]-.075,ep[1]+.085,ep[2]-.015)
 holo.position.copy(hp)
 holo.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(new T.Vector3(-.15,.3,.55),hp,new T.Vector3(0,1,0)))
 arm.add(holo)
 // faint projection beam from the emitter up to the panel
 const from=new T.Vector3(ep[0]-.004,ep[1]+.036,ep[2]),dir=hp.clone().sub(from),bl=dir.length()
 const beam=new T.Mesh(new T.ConeGeometry(.04,bl,16,1,true).translate(0,-bl/2,0),new T.MeshBasicMaterial({color:0x2fbfd8,transparent:true,opacity:.12,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}))
 beam.position.copy(hp);beam.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),dir.clone().negate().normalize());arm.add(beam)
 // Ammo readout on the back of the sight
 const [ammoTex,paintAmmo]=screen(128,64,(g,w,h,n,loading)=>{
 g.fillStyle='#03080a';g.fillRect(0,0,w,h)
 const low=n<5||loading
 g.fillStyle=low?'#ff4a28':'#8ff9ff';g.font='bold 40px monospace';g.textAlign='left'
 g.fillText(loading?'--':String(n).padStart(2,'0'),8,44)
 for(let i=0;i<18;i++){g.fillStyle=i<n?(low?'#ff6a3d':'#3fe9ff'):'#14262a';g.fillRect(64+(i%6)*10,10+Math.floor(i/6)*16,7,12)}
 })
 const ammo=new T.Mesh(new T.PlaneGeometry(.034,.017),new T.MeshBasicMaterial({map:ammoTex}))
 ammo.position.set(-.0283,.074,.02);ammo.rotation.set(0,-Math.PI/2,0);ammo.rotateX(.25);rig.add(ammo)
 // Magazine LEDs: one per three rounds left
 const off=new T.MeshBasicMaterial({color:0x10333a}),low=new T.MeshBasicMaterial({color:0xff4a28})
 const leds=[]
 for(let i=0;i<6;i++){const m=new T.Mesh(rb(.003,.012,.012,.001),M.cyan);m.position.set(-.0185,-.055-i*.02,.012-i*.0035);m.rotation.x=.14;rig.add(m);leds.push(m)}
 const bolt=new T.Mesh(rb(.012,.016,.04,.003),M.edge);bolt.position.set(.028,.072,.08);rig.add(bolt)
 const dot=new T.Mesh(new T.CircleGeometry(.0024,14),new T.MeshBasicMaterial({color:0xff3018,transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false}))
 dot.position.set(0,.153,-.007);dot.renderOrder=5;rig.add(dot)
 // Holo reticle: ring and four ticks round the dot
 const ringGeo=[new T.RingGeometry(.0098,.011,36)]
 for(let i=0;i<4;i++)ringGeo.push(new T.PlaneGeometry(.0013,.004).translate(0,.0125,0).rotateZ(i*Math.PI/2))
 const reticle=new T.Mesh(mergeGeometries(ringGeo.map(g=>g.toNonIndexed())),new T.MeshBasicMaterial({color:0xff4a2a,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false,depthTest:false}))
 reticle.position.copy(dot.position);reticle.renderOrder=5;rig.add(reticle)
 let last,lastClock
 return {muzzle:new T.Vector3(0,.06,-.63),update(n,loading,kick,remaining,slow,t){
 bolt.position.z=.08+.03*kick+.045*Math.sin(Math.min(1,remaining)*Math.PI)
 dot.scale.setScalar(1+slow*.8+kick*.6)
 const id=n+100*Number(loading)
 if(id!==last){
 paintAmmo(n,loading);last=id
 const lit=loading?0:Math.ceil(n/3)
 leds.forEach((m,i)=>m.material=5-i<lit?(n<5?low:M.cyan):off)
 }
 const clock=new Date(t*1000).toISOString().slice(14,19),beat=Math.floor(t*30)%48
 if(clock+beat!==lastClock){paintHolo(clock,beat,72+Math.round(18*Math.min(1,slow+kick)));lastClock=clock+beat}
 }}
}
