import * as T from 'three'
import {roadX,wide} from './route'
import {scene,walls,glow} from './city'

// Storm-damaged street dressing: rubble, paper, cones, tape, barriers,
// a wrecked saloon and a burning barrel. Positions are local to the road
// centre line; roadX bends them onto the winding street.
function canvasTex(w,h,draw,srgb=true){
 const c=document.createElement('canvas');c.width=w;c.height=h
 draw(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const rand=(()=>{let s=9;return()=>(s=(s*16807)%2147483647)/2147483647})()
function at(group,x,z,y=0){group.position.set(wide(x)+roadX(z),y,z);scene.add(group);return group}

const paper=canvasTex(256,320,(g,w,h)=>{
 g.fillStyle='#d9d2c0';g.fillRect(0,0,w,h)
 g.fillStyle='#2a2826';g.font='bold 30px serif';g.fillText('新宿 NIGHT POST',12,38)
 g.fillRect(10,48,w-20,3)
 for(let c=0;c<3;c++)for(let r=0;r<20;r++){
 g.globalAlpha=.55;g.fillRect(12+c*80,64+r*12,62*(r%5===4?.5:1),5)
 }
 g.globalAlpha=1;g.fillStyle='#57534c';g.fillRect(150,70,90,70)
 const grad=g.createRadialGradient(w*.7,h*.8,10,w*.7,h*.8,200);grad.addColorStop(0,'rgba(40,30,20,.45)');grad.addColorStop(1,'rgba(40,30,20,0)')
 g.fillStyle=grad;g.fillRect(0,0,w,h)
})
const tape=canvasTex(512,32,(g,w,h)=>{
 g.fillStyle='#f2c418';g.fillRect(0,0,w,h)
 g.fillStyle='#111';for(let x=-40;x<w;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x+24,0);g.lineTo(x+48,h);g.lineTo(x+24,h);g.fill()}
})
tape.wrapS=T.RepeatWrapping
const hazard=canvasTex(256,64,(g,w,h)=>{
 g.fillStyle='#c9c4ba';g.fillRect(0,0,w,h)
 g.fillStyle='#e05a12';for(let x=-60;x<w;x+=56){g.beginPath();g.moveTo(x,h);g.lineTo(x+28,h);g.lineTo(x+60,0);g.lineTo(x+32,0);g.fill()}
})
const grate=canvasTex(128,128,(g,w,h)=>{
 g.fillStyle='#16130f';g.fillRect(0,0,w,h)
 g.strokeStyle='#5b5349';g.lineWidth=5
 g.beginPath();g.arc(64,64,60,0,7);g.stroke()
 for(let i=-4;i<=4;i++){g.fillStyle='#4a4239';g.fillRect(14,60+i*12,100,6)}
})
const flameTex=canvasTex(64,128,(g,w,h)=>{
 const grad=g.createRadialGradient(32,96,2,32,80,62)
 grad.addColorStop(0,'rgba(255,250,220,1)');grad.addColorStop(.25,'rgba(255,190,70,.9)');grad.addColorStop(.6,'rgba(255,80,10,.45)');grad.addColorStop(1,'rgba(120,20,0,0)')
 g.fillStyle=grad;g.beginPath();g.moveTo(32,0);g.quadraticCurveTo(64,70,52,110);g.quadraticCurveTo(32,128,12,110);g.quadraticCurveTo(0,70,32,0);g.fill()
})

function rubble(){
 const geo=new T.DodecahedronGeometry(1,0),count=520
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++)pos.setXYZ(i,pos.getX(i)*(1+Math.sin(i*3.1)*.2),pos.getY(i)*(1+Math.cos(i*1.7)*.25),pos.getZ(i))
 geo.computeVertexNormals()
 const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({color:0xffffff,roughness:.9,flatShading:true}),count)
 const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),c=new T.Color()
 for(let i=0;i<count;i++){
 const z=20+rand()*104,side=rand()<.5?-1:1
 const cluster=rand()<.35
 const x=cluster?side*(4.6+rand()*1.6):(rand()-.5)*10.4
 const s=cluster?.05+rand()*.16:.025+rand()*.07
 e.set(rand()*6,rand()*6,rand()*6);q.setFromEuler(e)
 m.compose(new T.Vector3(x,s*.5,z),q,new T.Vector3(s*(1+rand()),s*(.5+rand()*.6),s*(1+rand())))
 mesh.setMatrixAt(i,m)
 const brick=rand()<.3
 mesh.setColorAt(i,brick?c.setRGB(.32+rand()*.1,.13,.08):c.setScalar(.26+rand()*.2))
 }
 mesh.frustumCulled=false;scene.add(mesh)
}
function papers(){
 const mat=new T.MeshStandardMaterial({map:paper,roughness:.55,transparent:false,side:T.DoubleSide})
 for(let i=0;i<46;i++){
 const z=22+rand()*100,x=(rand()-.5)*13
 const sheet=new T.Mesh(new T.PlaneGeometry(.42,.52),mat)
 sheet.rotation.set(-Math.PI/2+(rand()-.5)*.2,0,rand()*6)
 const g=new T.Group();g.add(sheet);sheet.position.y=.008+rand()*.01
 at(g,x,z)
 }
}
function cone(x,z,tilt=0){
 const pts=[[0,0],[.19,0],[.19,.03],[.16,.03],[.045,.72],[0,.74]].map(([a,b])=>new T.Vector2(a,b))
 const tex=canvasTex(8,64,(g)=>{g.fillStyle='#ff5a14';g.fillRect(0,0,8,64);g.fillStyle='#e8ecea';g.fillRect(0,14,8,8);g.fillRect(0,30,8,7)})
 const m=new T.Mesh(new T.LatheGeometry(pts,18),new T.MeshStandardMaterial({map:tex,roughness:.45,emissive:0x3a0f00}))
 const g=new T.Group();g.add(m)
 const base=new T.Mesh(new T.BoxGeometry(.42,.035,.42),new T.MeshStandardMaterial({color:0x1b1b1b}))
 base.position.y=.017;g.add(base)
 g.rotation.set(tilt,rand()*6,tilt?.3:0);if(tilt)g.position.y=.18
 return at(g,x,z,tilt?.17:0)
}
function caution(x1,z1,x2,z2,y=.95){
 const a=new T.Vector3(wide(x1)+roadX(z1),y,z1),b=new T.Vector3(wide(x2)+roadX(z2),y,z2)
 const mid=a.clone().lerp(b,.5);mid.y-=.18
 const curve=new T.QuadraticBezierCurve3(a,mid,b),pts=curve.getPoints(20)
 const pos=[],uv=[],idx=[],len=a.distanceTo(b)
 pts.forEach((p,i)=>{const t=Math.sin(i*.9)*.012;pos.push(p.x+t,p.y+.04,p.z,p.x-t,p.y-.04,p.z);uv.push(i/20*len*2,1,i/20*len*2,0);if(i)idx.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)})
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({map:tape,side:T.DoubleSide,roughness:.4,emissive:0x2a2000}))
 mesh.frustumCulled=false
 const g=new T.Group();g.add(mesh);scene.add(g)
 for(const p of [a,b]){
 const post=new T.Mesh(new T.CylinderGeometry(.03,.035,y+.05,8),new T.MeshStandardMaterial({color:0x333230,metalness:.6,roughness:.4}))
 post.position.set(p.x,(y+.05)/2,p.z);g.add(post)
 }
}
function barrier(x,z,angle=0){
 const s=new T.Shape([[-.3,0],[.3,0],[.12,.2],[.1,.8],[-.1,.8],[-.12,.2]].map(p=>new T.Vector2(...p)))
 const geo=new T.ExtrudeGeometry(s,{depth:2,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:1}).translate(0,0,-1)
 const uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.5+.5,uv.getY(i)*1.25)
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:hazard,roughness:.8}))
 const g=new T.Group();g.add(m);g.rotation.y=Math.PI/2+angle
 at(g,x,z)
 const wx=wide(x)+roadX(z),half=new T.Vector3(Math.abs(Math.cos(angle))+.3,.8,Math.abs(Math.sin(angle))+.3)
 walls.push(new T.Box3(new T.Vector3(wx-half.x,0,z-half.z),new T.Vector3(wx+half.x,.8,z+half.z)))
}
function wreck(x,z,angle){
 const g=new T.Group()
 const profile=new T.Shape()
 ;[[-2.2,.32],[2.2,.32],[2.25,.72],[2.05,.86],[1.15,.94],[.55,1.38],[-.85,1.42],[-1.55,.98],[-2.2,.9],[-2.3,.6]].forEach(([a,b],i)=>i?profile.lineTo(a,b):profile.moveTo(a,b))
 const body=new T.ExtrudeGeometry(profile,{depth:1.7,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:3,curveSegments:4}).translate(0,0,-.85)
 // Crumple the front end.
 const p=body.attributes.position
 for(let i=0;i<p.count;i++){const X=p.getX(i);if(X>1.4)p.setY(i,p.getY(i)-(X-1.4)*.18+Math.sin(p.getZ(i)*9)*.03),p.setX(i,X-(X-1.4)*.25)}
 body.computeVertexNormals()
 const paint=new T.MeshStandardMaterial({color:0x6b6e70,metalness:.75,roughness:.32})
 g.add(new T.Mesh(body,paint))
 const glass=new T.MeshStandardMaterial({color:0x07090b,metalness:.9,roughness:.08})
 for(const s of [-1,1]){
 const w=new T.Mesh(new T.PlaneGeometry(1.95,.38),glass);w.position.set(-.18,1.14,s*.94);w.rotation.y=s<0?Math.PI:0;g.add(w)
 for(const wx of [-1.4,1.45]){
 const tyre=new T.Mesh(new T.CylinderGeometry(.34,.34,.24,20),new T.MeshStandardMaterial({color:0x0d0d0e,roughness:.9}))
 tyre.rotation.x=Math.PI/2;tyre.position.set(wx,.34,s*.78);g.add(tyre)
 const rim=new T.Mesh(new T.CylinderGeometry(.2,.2,.25,12),new T.MeshStandardMaterial({color:0x9a9fa3,metalness:.9,roughness:.3}))
 rim.rotation.x=Math.PI/2;rim.position.copy(tyre.position);g.add(rim)
 }
 const tail=new T.Mesh(new T.BoxGeometry(.06,.12,.36),new T.MeshBasicMaterial({color:0xff1a0a}))
 tail.position.set(-2.3,.76,s*.56);g.add(tail);glow(g,-2.4,.76,s*.56,.9,.5,0xff2a10).material.opacity=.6
 }
 const head=new T.Mesh(new T.BoxGeometry(.05,.1,.32),new T.MeshBasicMaterial({color:0xfff2d6}))
 head.position.set(1.85,.66,-.55);g.add(head);glow(g,1.95,.66,-.55,1.4,.8,0xfff0cc).material.opacity=.55
 g.rotation.y=angle;g.position.y=-.04;g.rotation.z=.03
 at(g,x,z)
 const wx=wide(x)+roadX(z),c=Math.abs(Math.cos(angle)),s=Math.abs(Math.sin(angle))
 const hx=2.3*c+.9*s,hz=2.3*s+.9*c
 walls.push(new T.Box3(new T.Vector3(wx-hx,0,z-hz),new T.Vector3(wx+hx,1.4,z+hz)))
}
function fire(x,z,lit=true){
 const g=at(new T.Group(),x,z)
 const drum=new T.Mesh(new T.CylinderGeometry(.3,.3,.9,18,1,true),new T.MeshStandardMaterial({color:0x3d2a1e,metalness:.6,roughness:.7,side:T.DoubleSide}))
 drum.position.y=.45;g.add(drum)
 const flames=[]
 const mat=new T.SpriteMaterial({map:flameTex,blending:T.AdditiveBlending,depthWrite:false,transparent:true})
 for(let i=0;i<7;i++){const s=new T.Sprite(mat.clone());g.add(s);flames.push(s)}
 const light=new T.PointLight(0xff7a2a,lit?26:0,9);light.position.y=1.4;if(lit)g.add(light)
 const count=60,pos=new Float32Array(count*3),seed=Array.from({length:count},()=>[rand(),rand(),rand()])
 const emb=new T.BufferGeometry();emb.setAttribute('position',new T.BufferAttribute(pos,3))
 const embers=new T.Points(emb,new T.PointsMaterial({color:0xffa040,size:.05,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
 embers.frustumCulled=false;g.add(embers)
 return t=>{
 flames.forEach((s,i)=>{
 const k=(t*1.6+i/7)%1
 s.position.set(Math.sin(i*2.3+t*3)*.12,.9+k*.9,Math.cos(i*1.7+t*2.6)*.12)
 const sz=(1-k)*.75+.2;s.scale.set(sz*.7,sz,1);s.material.opacity=Math.sin(k*Math.PI)*.95
 })
 light.intensity=22+6*Math.sin(t*17)+4*Math.sin(t*31)
 seed.forEach(([a,b,c],i)=>{
 const k=(t*(.25+c*.3)+a)%1
 pos[i*3]=Math.sin(b*40+t*(1+c))*.4*k;pos[i*3+1]=1+k*4.5;pos[i*3+2]=Math.cos(a*40+t)*.4*k
 })
 emb.attributes.position.needsUpdate=true
 }
}
export const manholes=[[-1.5,111],[2.1,93],[-2.4,73],[1.4,47],[-1.2,28]]
let burning=[]
export function dressStreet(){
 rubble();papers()
 const holeMat=new T.MeshStandardMaterial({map:grate,roughness:.5,metalness:.5})
 for(const [x,z] of manholes){
 const m=new T.Mesh(new T.CircleGeometry(.42,24),holeMat);m.rotation.x=-Math.PI/2
 const g=new T.Group();g.add(m);m.position.y=.012;at(g,x,z)
 }
 wreck(3.7,103.5,.42)
 cone(1.6,101.6);cone(2.1,106.8,1.35);cone(-4.9,96);cone(-4.4,95.2);cone(4.6,78,1.4);cone(-.4,86.5)
 cone(4.8,40);cone(4.3,41.4);cone(-4.8,30.5)
 barrier(-3.4,89,.15);barrier(-1.2,88.6,-.05)
 barrier(3.9,44,.5)
 caution(5.6,108,5.7,115.5);caution(5.7,115.5,5.6,121);caution(-5.6,82,-5.6,88);caution(-5.6,88,-5.4,93.5)
 caution(-3.4,89,-1.2,88.6,.86)
 burning=[fire(-4.9,84.2),fire(4.7,52,false)]
}
export function burn(t,p){burning.forEach(f=>f(t))}
