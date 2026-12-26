import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// The security lights: a caged glass dome on a bracket, a mirror that turns behind it, a siren
// horn underneath and the conduit that feeds them, all bolted to the wall. When someone makes
// him out they come on, and their beams really do sweep the room: the nearest few are handed
// to the wall shader in kit.js (SIRENS) and one of them lights the people as well.
export const NEAR=6
export const SIRENS=`
 uniform vec4 siren[${NEAR}];uniform float spin;
 vec3 sirens(vec3 p,vec3 n){
 if(alarm<.01)return vec3(0.);
 float s=0.;
 for(int i=0;i<${NEAR};i++){
 vec3 d=p-siren[i].xyz;float r=dot(d,d);if(r>520.)continue;
 float a=spin+siren[i].w,facing=max(0.,dot(n,-d)/sqrt(r+.01));
 float c=max(0.,dot(d.xz,vec2(sin(a),cos(a)))/(length(d.xz)+.05));
 s+=(pow(c,22.)*1.5+.05+.5*exp(-r*2.2))*(.22+.78*facing)/(1.+r*.035);
 }
 return vec3(1.,.045,.02)*alarm*s*2.0;
 }`
export const sirenUniforms=()=>({siren:{value:Array.from({length:NEAR},()=>new T.Vector4(0,-900,0,0))},spin:{value:0}})
const SPEED=5.4,steel=0x59646b,dark=0x1b2024,pale=0xc3cacd,yellow=0xd9a21c
let body,parts
// Drawn facing +z with the wall behind it at z 0.
function draw(){
 const list=[]
 const add=(geo,c,x,y,z,rx=0,ry=0,rz=0)=>{
 geo=geo.index?geo.toNonIndexed():geo;geo.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);geo.deleteAttribute('uv')
 const col=new T.Color(c),a=new Float32Array(geo.attributes.position.count*3);for(let i=0;i<a.length;i+=3)col.toArray(a,i);geo.setAttribute('color',new T.BufferAttribute(a,3));list.push(geo)
 }
 const box=(c,w,h,d,x,y,z,...r)=>add(new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.24),c,x,y,z,...r),rod=(c,r0,r1,l,x,y,z,...r)=>add(new T.CylinderGeometry(r0,r1,l,20),c,x,y,z,...r)
 box(steel,.26,.56,.035,0,-.07,.018);box(pale,.21,.5,.02,0,-.07,.042);for(const s of [-1,1])for(const q of [.17,-.31])rod(dark,.013,.013,.02,s*.105,q,.045,Math.PI/2)
 // Bracket, collar and cage
 box(dark,.17,.035,.2,0,-.045,.13);for(const s of [-1,1])box(dark,.014,.1,.14,s*.075,-.09,.1,.62);rod(steel,.105,.115,.05,0,0,.17);rod(yellow,.107,.107,.016,0,.012,.17)
 for(let i=0;i<8;i++){const a=i*Math.PI/4;rod(dark,.0065,.0065,.2,Math.sin(a)*.1,.12,.17+Math.cos(a)*.1)}
 for(const y of [.1,.205])add(new T.TorusGeometry(.1,.008,6,28),dark,0,y,.17,Math.PI/2);for(let i=0;i<4;i++)add(new T.TorusGeometry(.1,.0065,5,18,Math.PI),dark,0,.205,.17,0,i*Math.PI/4);rod(dark,.022,.022,.018,0,.308,.17)
 // Horn, driver and its label
 add(new T.CylinderGeometry(.092,.036,.12,22,1,true),pale,0,-.2,.14,Math.PI/2);add(new T.CylinderGeometry(.088,.032,.118,22,1,true).scale(-1,1,1),dark,0,-.2,.139,Math.PI/2);rod(dark,.034,.034,.05,0,-.2,.075,Math.PI/2);add(new T.TorusGeometry(.092,.009,6,28),steel,0,-.2,.2);for(let i=0;i<4;i++)box(dark,.176,.007,.007,0,-.2,.192,0,0,i*Math.PI/4)
 box(yellow,.12,.035,.006,0,-.318,.053);for(let i=0;i<4;i++)box(dark,.014,.05,.004,-.042+i*.028,-.318,.055,0,0,.5)
 // Conduit up the wall with its clamps, and a flexible tail into the collar
 rod(steel,.017,.017,.9,.07,.62,.03);rod(steel,.017,.017,.9,.03,.62,.03);for(const y of [.32,.66,1.0])box(dark,.12,.03,.03,.05,y,.03);box(steel,.13,.09,.07,.05,.23,.045)
 add(new T.TubeGeometry(new T.CatmullRomCurve3([[.1,.21,.06],[.14,.13,.1],[.13,.03,.14],[.1,0,.16]].map(p=>new T.Vector3(...p))),10,.009,6),0x9a3324,0,0,0)
 body=mergeGeometries(list)
 const dome=mergeGeometries([new T.CylinderGeometry(.078,.082,.12,24,1,true).translate(0,.085,0),new T.SphereGeometry(.078,24,10,0,Math.PI*2,0,Math.PI/2).scale(1,.72,1).translate(0,.145,0)].map(g=>g.toNonIndexed()))
 // The mirror and lamp that turn: they throw their light along +z.
 const mirror=new T.CylinderGeometry(.05,.05,.1,14,1,true,Math.PI/2,Math.PI).translate(0,.09,0),bulb=new T.SphereGeometry(.026,12,10).translate(0,.09,.004)
 // A blade of light, brightest at the lamp: v along it, u across.
 const beam=new T.ConeGeometry(1.7,1,26,1,true).translate(0,-.5,0).rotateX(-Math.PI/2)
 parts={dome,mirror,bulb,beam}
}
// list: [x, y, z, which way it faces (ry), size]
export function securityLights(root,u,list){
 if(!body)draw()
 const n=list.length,d=new T.Object3D(),eye=new T.Vector3(),still=list.map(([x,y,z,ry=0,s=1])=>{d.position.set(x,y,z);d.rotation.set(0,ry,0);d.scale.setScalar(s);d.updateMatrix();return d.matrix.clone()})
 const lamps=list.map(([x,y,z,ry=0,s=1],i)=>({x:x+Math.sin(ry)*.17*s,y:y+.09*s,z:z+Math.cos(ry)*.17*s,s,phase:i*2.4,ry}))
 const make=(geo,mat,count=n)=>{const o=new T.InstancedMesh(geo,mat,count);o.frustumCulled=false;root.add(o);return o}
 const fixed=make(body,new T.MeshStandardMaterial({vertexColors:true,metalness:.45,roughness:.42})),glass=new T.MeshStandardMaterial({color:0x5a0a06,emissive:0xff1a08,emissiveIntensity:.04,roughness:.12,metalness:.1,transparent:true,opacity:.62,depthWrite:false}),dome=make(parts.dome,glass)
 still.forEach((m,i)=>{fixed.setMatrixAt(i,m);dome.setMatrixAt(i,d.matrix.makeTranslation(lamps[i].x,lamps[i].y-.09*lamps[i].s,lamps[i].z).scale(eye.setScalar(lamps[i].s)))})
 const hot=new T.MeshBasicMaterial({color:0x1c0604}),mirror=make(parts.mirror,new T.MeshStandardMaterial({color:0xd8dde0,metalness:.9,roughness:.2,side:T.DoubleSide})),bulb=make(parts.bulb,hot);dome.renderOrder=2
 const air=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{power:{value:0}},vertexShader:'varying float f;varying vec3 nn,vv;void main(){f=position.z;vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);nn=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal);vv=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform float power;varying float f;varying vec3 nn,vv;void main(){float soft=pow(abs(dot(normalize(nn),vv)),1.6);gl_FragColor=vec4(vec3(1.,.07,.035)*power*soft*pow(1.-clamp(f,0.,1.),1.8),1.);}'})
 const beams=make(parts.beam,air,Math.min(NEAR,n));beams.visible=false;beams.renderOrder=3
 const lit=new T.PointLight(0xff2a14,0,24,1.4);root.add(lit)
 let near=lamps.slice(0,NEAR),again=0,was=-1
 function turn(all,t){
 for(const [i,l] of lamps.entries()){if(!all&&!near.includes(l))continue;d.position.set(l.x,l.y-.09*l.s,l.z);d.rotation.set(0,t*SPEED+l.phase,0);d.scale.setScalar(l.s);d.updateMatrix();mirror.setMatrixAt(i,d.matrix);bulb.setMatrixAt(i,d.matrix)}
 mirror.instanceMatrix.needsUpdate=bulb.instanceMatrix.needsUpdate=true
 }
 turn(true,0)
 // k: how far the alarm has come up, 0 to 1. at: the camera, in the world.
 return (t,dt,k,at)=>{
 if(at&&(again-=dt)<=0){again=.4;eye.copy(at);root.worldToLocal(eye);near=[...lamps].sort((a,b)=>Math.hypot(a.x-eye.x,a.y-eye.y,a.z-eye.z)-Math.hypot(b.x-eye.x,b.y-eye.y,b.z-eye.z)).slice(0,NEAR);near.forEach((l,i)=>u.siren.value[i].set(l.x,l.y,l.z,l.phase))}
 if(k<.004){if(was!==0){was=0;beams.visible=false;lit.intensity=0;hot.color.setRGB(.10,.02,.015);glass.emissiveIntensity=.04}return}
 was=1;u.spin.value=t*SPEED;turn(false,t);beams.visible=true
 near.forEach((l,i)=>{d.position.set(l.x,l.y,l.z);d.rotation.set(.05,t*SPEED+l.phase,0,'YXZ');d.scale.set(1.5*l.s,.62*l.s,5.6*l.s);d.updateMatrix();d.rotation.order='XYZ';beams.setMatrixAt(i,d.matrix)});beams.instanceMatrix.needsUpdate=true
 air.uniforms.power.value=.5*k;hot.color.setRGB(.4+4*k,.05+.5*k,.03+.28*k);glass.emissiveIntensity=.04+1.5*k*(.62+.38*Math.sin(t*SPEED*2))
 if(at){const l=near[0],a=t*SPEED+l.phase,x=eye.x-l.x,z=eye.z-l.z,c=Math.max(0,(Math.sin(a)*x+Math.cos(a)*z)/(Math.hypot(x,z)+.1));lit.position.set(l.x+Math.sin(l.ry)*.5,l.y,l.z+Math.cos(l.ry)*.5);lit.intensity=k*(9+70*c**6)}
 }
}
