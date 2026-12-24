import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {parts} from './detail'
import {glow,V} from './city'

const steel=0x272f39,alloy=0x93a3ad,orange=0xff8022
function mesh(parent,g,m,x,y,z){
 const o=new T.Mesh(g,m);parent.add(o);o.position.set(x,y,z);return o
}
export function ring(parent,x,y,z,r,t,c){
 return mesh(parent,new T.TorusGeometry(r,t,7,56),new T.MeshBasicMaterial({color:c}),x,y,z)
}
function cylinder(parent,x,y,z,r,h,color){
 return mesh(parent,new T.CylinderGeometry(r,r,h,32),new T.MeshStandardMaterial({color,metalness:.45,roughness:.31}),x,y,z)
}
// The floor texture remains visible through the polished resin.
function resin(root){
 const sh=Reflector.ReflectorShader
 const floor=new Reflector(new T.PlaneGeometry(16,12),{textureWidth:432,textureHeight:256,multisample:0,shader:{...sh,
 fragmentShader:sh.fragmentShader.replace(/vec4 base =[^]*?1\.0 \);/,`
 vec2 uv=vUv.xy/vUv.w;
 vec3 reflection=.4*texture2D(tDiffuse,uv).rgb;
 for(int j=1;j<=3;j++){
 vec2 delta=vec2(.001,.004)*float(j);
 reflection+=.1*(texture2D(tDiffuse,uv+delta).rgb+texture2D(tDiffuse,uv-delta).rgb);
 }
 gl_FragColor=vec4(reflection,.265);`)}})
 floor.material.transparent=true;floor.material.depthWrite=false
 floor.rotation.x=-Math.PI/2;floor.position.y=.005;root.add(floor)
}
export function arm(root,x,y,z,accent,updates){
 const base=cylinder(root,x,y+.081,z,.31,.16,steel)
 const elbow=new T.Group();base.add(elbow)
 elbow.position.y=.17
 parts(elbow,(b,l,c)=>{
 b(.26,.43,0,.28,1,.32,accent,-.52)
 b(.29,.41,.16,.11,.65,.023,steel,-.52)
 for(let [u,v] of [[0,0],[.51,.87]]){
 l(u,v,0,.43,.49,steel);l(u,v,.25,.31,.035,alloy);l(u,v,.274,.18,.02,steel)
 }
 c([[-.13,.03,0],[-.1,.69,0],[.42,1.11,0],[.63,.93,0]],.045,steel)
 })
 const wrist=new T.Group();elbow.add(wrist);wrist.position.set(.51,.87,0)
 parts(wrist,(b,l,c)=>{
 b(.47,0,0,.87,.21,.24,accent)
 b(.92,-.096,0,.19,.42,.19,alloy)
 b(.92,-.315,0,.083,.16,.08,steel)
 for(let s of [-1,1])b(.92+s*.094,-.404,0,.046,.19,.074,steel,s*.29)
 c([[0,.14,0],[.32,.26,0],[.78,.22,0],[.92,.06,0]],.027,steel)
 })
 const torch=glow(wrist,.92,-.51,0,.58,.58,0x8cefff)
 updates.push(t=>{
 base.rotation.y=(x>0?Math.PI:0)+.36*Math.sin(t+x)
 elbow.rotation.z=.23*Math.cos(t*1.3+z)
 wrist.rotation.z=.24*Math.sin(t*1.8+x)-.21
 torch.material.opacity=Math.max(0,Math.sin(3*t+x))*(.68+.3*Math.sin(t*59))
 })
}
export function cryo(root,x,z,w,d,h,accent,updates){
 const r=Math.min(w,d)*.48
 for(let y of [.24,h-.24]){
 cylinder(root,x,y,z,r,.48,steel)
 for(let i of [-1,1])ring(root,x,y+.138*i,z,r,.024,accent).rotation.x=Math.PI/2
 }
 const glass=new T.MeshPhysicalMaterial({color:0x69ddff,transparent:true,opacity:.28,roughness:.14,metalness:.17,depthWrite:false,side:T.DoubleSide})
 mesh(root,new T.CylinderGeometry(r*.94,r*.94,h-.96,36,1,true),glass,x,h/2,z)
 const pod=new T.Group();root.add(pod);pod.position.set(x,h/2,z)
 parts(pod,(b,l,c)=>{
 for(let s of [-1,1]){
 b(s*r*.92,0,0,.09,h-.9,.19,steel)
 b(s*r*.86,0,.112,.032,h-.9,.032,accent,0,true)
 c([[s*.17,.33,0],[s*.37,-.29,.07],[s*.25,-.94,0],[s*.25,-1.3,0]],.032,steel)
 }
 for(let k=0;k<10;k++){
 b(0,k*.156-.68,0,.36+.11*Math.sin(k*.58),.124,.31,steel,k*.08)
 l(0,k*.156-.68,.163,.063,.02,accent,true)
 }
 })
 const scan=ring(root,x,1,z,r*.98,.014,0xc2ffff);scan.rotation.x=Math.PI/2
 glow(root,x,h-.55,z,1.44,1.45,accent)
 updates.push(t=>{scan.position.y=h/2+(h/2-.6)*Math.sin(t+x);pod.rotation.y=.41*Math.sin(t+z)})
}
export function strand(root,x,y,z,accent,updates){
 const model=new T.Group();root.add(model);model.position.set(x,y,z)
 const points=[]
 parts(model,(b,l,c)=>{
 for(let s of [-1,1]){
 const curve=[]
 for(let j=0;j<36;j++){
 const a=j*.29,r=s*.42
 const p=[r*Math.cos(a),j*.054,r*Math.sin(a)]
 curve.push(p);points.push(...p)
 if(j%2===0)c([[0,p[1],0],p],.006,0x8faeff,true)
 }
 c(curve,.015,s===1?accent:0x65eaff,true)
 }
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 model.add(new T.Points(geo,new T.PointsMaterial({color:0xffffff,size:.059})))
 updates.push(t=>model.rotation.y=t*.78)
}
export function exhibits(n,root,f,block,walls){
 const updates=[],c=f.color
 resin(root)
 for(let [x,z,w,d,h] of f.props){
 if(n===2){
 walls.push(new T.Box3(new V(x-w/2,0,z-d/2),new V(x+w/2,h,z+d/2)))
 cryo(root,x,z,w,d,h,c,updates)
 }
 if((n===1||n===3)&&h<1.7)arm(root,x+Math.sign(x)*w*.28,h,z,n===1?orange:0xbe3232,updates)
 if(n===4&&h<1.6)strand(root,x,h+.18,z,c,updates)
 for(let s of [-1,1]){
 block(x+s*(w*.5+.07),.016,z,.028,.012,d+.18,c,-1,true)
 block(x,.016,z+s*(d*.5+.07),w+.16,.012,.028,c,-1,true)
 }
 }
 if(n===5){
 for(let i=0;i<3;i++){
 const wheel=ring(root,0,1.58,-5.19,.64+.15*i,.014,i===1?0xffc267:c)
 parts(wheel,(b)=>{
 for(let k=0;k<24;k++){
 const a=k*Math.PI/12,r=.64+.15*i
 b(Math.cos(a)*r,Math.sin(a)*r,0,k%3?.047:.12,.018,.026,0xffdf98,a,true)
 }
 })
 updates.push(t=>{wheel.rotation.z=t*(i%2?-.36:.28);wheel.rotation.y=Math.sin(t+i)*.27})
 }
 }
 const motes=new Float32Array(900)
 for(let i=0;i<motes.length;i+=3){
 motes[i]=Math.random()*9-4.5;motes[i+1]=Math.random()*4;motes[i+2]=Math.random()*11-5.5
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(motes,3))
 const dust=new T.Points(geo,new T.PointsMaterial({size:1.3,sizeAttenuation:false,color:c,transparent:true,opacity:.68,depthWrite:false}))
 root.add(dust)
 return t=>{dust.position.y=.16*Math.cos(t);dust.position.x=.21*Math.sin(.7*t);updates.forEach(fn=>fn(t))}
}
