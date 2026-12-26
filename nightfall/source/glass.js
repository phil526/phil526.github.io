import * as T from 'three'
import {V} from './city'

// Panes that anyone can shoot out or crash through. A pane is a wall for bodies
// until it breaks, but never blocks sight or fire.
const SHARDS=260,GOLD=2.39996
const zero=new T.Matrix4().makeScale(0,0,0),m4=new T.Matrix4(),q=new T.Quaternion(),one=new V(1,1,1),e3=new T.Euler(),away=new V()
const paneMaterial=new T.ShaderMaterial({
 transparent:true,depthWrite:false,side:T.DoubleSide,
 vertexShader:`varying vec2 v;varying vec3 w,n;
 void main(){v=uv;vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`varying vec2 v;varying vec3 w,n;
 void main(){
 vec3 look=normalize(cameraPosition-w);
 float facing=abs(dot(look,n)),rim=pow(1.-facing,3.);
 // Soft diagonal sheen and the ceiling strips caught in the glass.
 float slide=dot(w,vec3(.55,.8,.55))+dot(look,vec3(1.7,.6,1.3));
 float sheen=smoothstep(.62,1.,sin(slide*1.35))*.5+smoothstep(.9,1.,sin(slide*3.1+1.))*.5;
 float edge=1.-smoothstep(0.,.02,min(min(v.x,1.-v.x),min(v.y,1.-v.y)));
 vec3 col=mix(vec3(.16,.30,.33),vec3(.72,.92,1.),clamp(rim+sheen*.55+edge*.5,0.,1.));
 gl_FragColor=vec4(col,.085+.34*rim+.12*sheen+.22*edge);
 }`})
function jaggedMap(){
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d');let seed=7
 const r=()=>(seed=(seed*16807)%2147483647)/2147483647
 // Triangular teeth left in the frame, longer near the corners.
 for(let side=0;side<4;side++)for(let i=0;i<17;i++){
 const a=i*31+r()*16,b=a+18+r()*34,mid=(a+b)/2+(r()-.5)*30
 const corner=Math.abs((a+b)/2-256)/256,deep=(18+r()*62)*(1+1.6*corner**3)
 const pt=(u,k)=>side===0?[u,k]:side===1?[512-k,u]:side===2?[u,512-k]:[k,u]
 g.beginPath();g.moveTo(...pt(a,0));g.lineTo(...pt(mid,deep));g.lineTo(...pt(b,0));g.closePath()
 g.fillStyle=`rgba(190,232,240,${.16+r()*.3})`;g.fill()
 g.strokeStyle='rgba(240,255,255,.85)';g.lineWidth=1.6;g.stroke()
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
let jagged
export function glazing(root,walls){
 const panes=[],shards=[]
 let mesh,left,shard,cursor=0,onBreak=()=>{}
 const quad=new T.PlaneGeometry(1,1)
 // A pane centred on x,y,z; turned a quarter when it runs along z.
 function pane(x,y,z,w,h,along,wall=null){
 const t=.05
 const box=wall||new T.Box3(new V(x-(along?t:w/2),y-h/2,z-(along?w/2:t)),new V(x+(along?t:w/2),y+h/2,z+(along?w/2:t)))
 const p={x,y,z,w,h,along,box,alive:true,index:panes.length}
 box.glass=box.glass||[];box.glass.push(p);panes.push(p)
 if(!wall)walls.push(box)
 return p
 }
 const matrix=p=>m4.compose(new V(p.x,p.y,p.z),q.setFromEuler(e3.set(0,p.along?Math.PI/2:0,0)),new V(p.w,p.h,1))
 function finish(){
 if(!panes.length)return
 mesh=new T.InstancedMesh(quad,paneMaterial,panes.length)
 jagged??=jaggedMap()
 left=new T.InstancedMesh(quad,new T.MeshBasicMaterial({map:jagged,transparent:true,depthWrite:false,side:T.DoubleSide}),panes.length)
 for(const p of panes){mesh.setMatrixAt(p.index,matrix(p));left.setMatrixAt(p.index,zero)}
 const tri=new T.BufferGeometry()
 tri.setAttribute('position',new T.Float32BufferAttribute([-.5,-.4,0,.5,-.25,0,-.08,.6,0],3))
 tri.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1],3))
 shard=new T.InstancedMesh(tri,new T.MeshStandardMaterial({color:0xcff4fa,emissive:0x4d7078,metalness:.2,roughness:.08,transparent:true,opacity:.62,side:T.DoubleSide,depthWrite:false}),SHARDS)
 for(let i=0;i<SHARDS;i++){shard.setMatrixAt(i,zero);shards.push({p:new V(),v:new V(),a:new V(),r:new V(),s:1,live:0})}
 for(const m of [mesh,left,shard]){m.frustumCulled=false;root.add(m)}
 shard.renderOrder=2
 }
 // Throws pieces of a sheet of glass, whether or not it was ever one of the panes here.
 function spray(s,dir,force,count){
 for(let i=0;i<count;i++){
 const o=shards[cursor=(cursor+1)%SHARDS],u=(Math.random()-.5)*s.w*.94,k=(Math.random()-.5)*s.h*.94
 o.p.set(s.x+(s.along?0:u),s.y+k,s.z+(s.along?u:0))
 o.v.set(dir.x*(1.2+Math.random()*4.2)*force+(Math.random()-.5)*2,Math.random()*2-.4,dir.z*(1.2+Math.random()*4.2)*force+(Math.random()-.5)*2)
 o.a.set(i*GOLD,i*1.7,i);o.r.set(Math.random()*12-6,Math.random()*12-6,Math.random()*12-6)
 o.s=.07+Math.random()**2*.34;o.live=6
 }
 }
 function smash(p,dir,force=1){
 if(!p.alive)return false
 const siblings=p.box.glass
 for(const s of siblings){
 s.alive=false;mesh.setMatrixAt(s.index,zero)
 left.setMatrixAt(s.index,matrix(s))
 const count=siblings.length>1?14:30
 spray(s,dir,force,count)
 }
 const at=walls.indexOf(p.box);if(at>=0)walls.splice(at,1)
 mesh.instanceMatrix.needsUpdate=left.instanceMatrix.needsUpdate=true
 onBreak(p)
 return true
 }
 // Everything within reach of an explosion.
 function blast(at,reach){
 let n=0
 for(const g of panes)if(g.alive&&g.box.distanceToPoint(at)<reach)n+=smash(g,away.set(g.x-at.x,0,g.z-at.z).normalize(),2.1)
 return n
 }
 function reset(){
 for(const p of panes){
 if(!p.alive&&!walls.includes(p.box))walls.push(p.box)
 p.alive=true;mesh.setMatrixAt(p.index,matrix(p));left.setMatrixAt(p.index,zero)
 }
 if(!mesh)return
 mesh.instanceMatrix.needsUpdate=left.instanceMatrix.needsUpdate=true
 shards.forEach((s,i)=>{s.live=0;shard.setMatrixAt(i,zero)});shard.instanceMatrix.needsUpdate=true
 }
 function update(dt){
 let moved=false
 shards.forEach((o,i)=>{
 if(o.live<=0)return
 moved=true;o.live-=dt;o.v.y-=dt*12.5;o.p.addScaledVector(o.v,dt)
 o.a.addScaledVector(o.r,dt)
 if(o.p.y<.03){
 o.p.y=.03;o.v.y=Math.abs(o.v.y)*.22;o.v.x*=.5;o.v.z*=.5;o.r.multiplyScalar(.4)
 if(o.v.length()<.4){o.a.x=-Math.PI/2;o.a.y=0;o.live=0}
 }
 shard.setMatrixAt(i,m4.compose(o.p,q.setFromEuler(e3.set(o.a.x,o.a.y,o.a.z)),new V(o.s,o.s,o.s)))
 })
 if(moved)shard.instanceMatrix.needsUpdate=true
 }
 const ray=new T.Ray(),hit=new V()
 // Break every live pane a shot crosses before it stops.
 function shoot(from,dir,length){
 let n=0
 ray.set(from,dir)
 for(const p of panes)if(p.alive&&ray.intersectBox(p.box,hit)&&hit.distanceTo(from)<length)n+=smash(p,dir)
 return n
 }
 // A body moving fast enough goes straight through.
 function crash(p,dir,reach=.75){
 let n=0
 for(const g of panes)if(g.alive&&g.box.distanceToPoint(p)<reach)n+=smash(g,dir,1.5)
 return n
 }
 return {panes,pane,finish,smash,spray,blast,reset,update,shoot,crash,set onBreak(f){onBreak=f}}
}
