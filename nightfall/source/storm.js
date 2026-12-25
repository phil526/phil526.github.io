import * as T from 'three'
import {roadX,wide} from './route'

function soft(size,draw){
 const c=document.createElement('canvas');c.width=c.height=size
 draw(c.getContext('2d'),size)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
// Puffy smoke tile: a few overlapping soft blobs, not a perfect circle.
const puff=soft(128,(g,s)=>{
 for(let i=0;i<14;i++){
 const x=s/2+(Math.random()-.5)*s*.36,y=s/2+(Math.random()-.5)*s*.36,r=s*(.16+Math.random()*.2)
 const grad=g.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,'rgba(255,255,255,.34)');grad.addColorStop(1,'rgba(255,255,255,0)')
 g.fillStyle=grad;g.fillRect(0,0,s,s)
 }
})
const streak=soft(64,(g,s)=>{
 const grad=g.createLinearGradient(0,0,s,0)
 grad.addColorStop(0,'rgba(255,255,255,0)');grad.addColorStop(.25,'rgba(205,220,255,.6)')
 grad.addColorStop(.38,'rgba(255,255,255,1)');grad.addColorStop(.62,'rgba(255,255,255,1)');grad.addColorStop(.75,'rgba(205,220,255,.6)');grad.addColorStop(1,'rgba(255,255,255,0)')
 g.fillStyle=grad;g.fillRect(0,0,s,s)
})

// Branching bolt as camera-facing ribbons, built once per strike.
function bolt(group,halo){
 const pos=[],uv=[],idx=[],hp=[],hu=[],hi=[]
 function segment(a,b,w){
 const n=pos.length/3,dir=new T.Vector3().subVectors(b,a),side=new T.Vector3(dir.y,-dir.x,0).normalize().multiplyScalar(w)
 for(const [p,s,u] of [[a,-1,0],[a,1,1],[b,-1,0],[b,1,1]]){pos.push(p.x+side.x*s,p.y+side.y*s,p.z);uv.push(u,0);hp.push(p.x+side.x*s*7,p.y+side.y*s*7,p.z);hu.push(u,0)}
 idx.push(n,n+1,n+2,n+1,n+3,n+2)
 }
 function branch(a,b,w,depth){
 const pts=[a]
 for(let i=1;i<12;i++){
 const k=i/12
 pts.push(new T.Vector3().lerpVectors(a,b,k).add(new T.Vector3((Math.random()-.5)*7*w,(Math.random()-.5)*2,0)))
 }
 pts.push(b)
 for(let i=1;i<pts.length;i++){
 segment(pts[i-1],pts[i],w)
 if(depth<2&&Math.random()<.22){
 const end=pts[i].clone().add(new T.Vector3((Math.random()-.5)*26,-8-Math.random()*16,0))
 branch(pts[i],end,w*.55,depth+1)
 }
 }
 }
 branch(new T.Vector3((Math.random()-.5)*10,40,0),new T.Vector3((Math.random()-.5)*20,-4,0),.9,0)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx)
 group.geometry?.dispose();group.geometry=geo
 const hg=new T.BufferGeometry()
 hg.setAttribute('position',new T.Float32BufferAttribute(hp,3));hg.setAttribute('uv',new T.Float32BufferAttribute(hu,2));hg.setIndex(idx)
 halo.geometry?.dispose();halo.geometry=hg
}

export function storm(scene,manholes,onStrike){
 const strike=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({map:streak,color:0xf0f4ff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}))
 strike.visible=false;strike.frustumCulled=false;scene.add(strike)
 const halo=new T.Mesh(new T.BufferGeometry(),strike.material.clone());halo.material.color.set(0x8c8cff);halo.frustumCulled=false;strike.add(halo)
 const sheet=new T.Mesh(new T.PlaneGeometry(260,90),new T.MeshBasicMaterial({color:0x8fa6d6,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
 scene.add(sheet)
 // Steam lifting out of manholes and vents.
 const steam=[]
 const mat=new T.SpriteMaterial({map:puff,color:0xbfc6cc,transparent:true,depthWrite:false,opacity:.5})
 for(const [x,z] of manholes)for(let i=0;i<7;i++){
 const s=new T.Sprite(mat.clone());s.userData={x,z,phase:i/7,spin:Math.random()*6}
 scene.add(s);steam.push(s)
 }
 const sky=scene.background.clone(),bright=new T.Color(0x7d88b4)
 let next=3+Math.random()*3,life=0,flash=0,pending=-1
 return (t,dt,p,outdoors)=>{
 next-=dt
 if(next<0&&outdoors){
 next=7+Math.random()*12;life=.5;bolt(strike,halo)
 const z=p.z-55-Math.random()*25,x=roadX(Math.max(-6,z))+(Math.random()-.5)*6.5
 strike.position.set(x,34,z);strike.scale.setScalar(1.4);sheet.position.set(x,30,z-20)
 pending=.6+Math.random()*1.8
 }
 if(pending>=0&&(pending-=dt)<0){onStrike?.();pending=-1}
 if(life>0){
 life-=dt
 // Two or three strobes, as a real stroke re-fires along its channel.
 const s=life>.4?1:life>.3?.2:life>.22?.9:life>.12?.3:life/.12*.6
 strike.visible=true;strike.material.opacity=s;halo.material.opacity=s*.45;sheet.material.opacity=s*.18
 flash=s
 }else{strike.visible=false;sheet.material.opacity=0;flash=Math.max(0,flash-dt*4)}
 scene.background.copy(sky).lerp(bright,flash*.8)
 for(const s of steam){
 const {x,z,phase,spin}=s.userData,k=(t*.22+phase)%1
 s.position.set(wide(x)+roadX(z)+Math.sin(t*.7+spin)*.6*k+k*.5,.1+k*2.2,z+Math.cos(t*.5+spin)*.2*k)
 const size=.5+k*1.8;s.scale.set(size,size,1)
 s.material.opacity=Math.sin(k*Math.PI)*.11*(outdoors?1:0);s.material.rotation=spin+k*.8
 s.visible=Math.abs(z-p.z)<46
 }
 return flash
 }
}
