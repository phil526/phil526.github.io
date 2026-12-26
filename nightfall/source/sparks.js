import * as T from 'three'
import {V} from './city'

// Hot metal: streaks that stretch along their flight, bounce and cool, short
// forks of electricity, a small gold flash where a round lands, and smoke from
// machines that are failing.
const N=680,sparks=[],stars=[],smoke=[],failing=[]
const tint=new T.Color(),tmp=new V(),side=new V()
let mesh,pos,tail,ink,cursor=0,starTurn=0,smokeTurn=0,parent
const up=new V(0,1,0)
function dab(draw){const c=document.createElement('canvas');c.width=c.height=64;draw(c.getContext('2d'));return new T.CanvasTexture(c)}
export function setupSparks(){
 const quad=new T.InstancedBufferGeometry()
 quad.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));quad.setIndex([0,1,2,0,2,3])
 const attr=()=>new T.InstancedBufferAttribute(new Float32Array(N*3),3).setUsage(T.DynamicDrawUsage)
 quad.setAttribute('at',pos=attr());quad.setAttribute('tail',tail=attr());quad.setAttribute('ink',ink=attr());quad.instanceCount=N
 mesh=new T.Mesh(quad,new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
 vertexShader:`attribute vec3 at,tail,ink;varying vec3 tone;varying vec2 u;
 void main(){
 vec4 a=modelViewMatrix*vec4(at,1.),b=modelViewMatrix*vec4(at+tail,1.);
 vec2 d=b.xy/max(.05,-b.z)-a.xy/max(.05,-a.z);d=length(d)>1e-5?normalize(d):vec2(0.,1.);
 vec4 p=mix(a,b,position.y);float w=.0075+.0019*-p.z;
 p.xy+=vec2(-d.y,d.x)*position.x*w+d*(position.y*2.-1.)*w;
 tone=ink;u=vec2(position.x,position.y);
 gl_Position=dot(ink,ink)>0.?projectionMatrix*p:vec4(2.,2.,2.,1.);
 }`,
 fragmentShader:`varying vec3 tone;varying vec2 u;void main(){float c=1.-abs(u.x);gl_FragColor=vec4(tone*(c*c*1.5+pow(c,6.)*2.2)*(1.-u.y*.8),1.);}`}))
 mesh.frustumCulled=false;mesh.renderOrder=3
 for(let i=0;i<N;i++)sparks.push({p:new V(),v:new V(),c:new T.Color(),life:0,full:1})
 const star=dab(g=>{
 const r=g.createRadialGradient(32,32,0,32,32,30);r.addColorStop(0,'#fffbe8');r.addColorStop(.16,'#ffd27acc');r.addColorStop(.5,'#ff9a2a30');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(0,0,64,64)
 g.globalCompositeOperation='lighter';g.fillStyle='#ffe2a0';for(let i=0;i<4;i++){g.save();g.translate(32,32);g.rotate(i*Math.PI/2+.4);g.beginPath();g.moveTo(-2.4,0);g.lineTo(0,-30);g.lineTo(2.4,0);g.fill();g.restore()}
 })
 for(let i=0;i<8;i++){const s=new T.Sprite(new T.SpriteMaterial({map:star,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));s.visible=false;stars.push(s)}
 const fog=dab(g=>{for(let i=0;i<22;i++){const x=32+Math.sin(i*2.4)*(i*.7),y=32+Math.cos(i*2.4)*(i*.7),r=g.createRadialGradient(x,y,0,x,y,13);r.addColorStop(0,'#ffffff30');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)}})
 for(let i=0;i<22;i++){const s=new T.Sprite(new T.SpriteMaterial({map:fog,transparent:true,depthWrite:false,color:0x24272b}));s.visible=false;s.v=new V();smoke.push(s)}
}
export function resetSparks(root){
 parent=root;root.add(mesh,...stars,...smoke);failing.length=0
 for(const s of sparks)s.life=0
 for(const s of [...stars,...smoke])s.visible=false
}
export function burst(at,normal,count,speed=3.4,color=0xffc254){
 tint.set(color)
 for(let i=0;i<count;i++){
 const s=sparks[cursor=(cursor+1)%N]
 s.p.copy(at);s.life=s.full=.24+Math.random()*Math.random()*.9;s.c.copy(tint);s.still=false
 s.v.set(Math.random()-.5,Math.random()-.25,Math.random()-.5).multiplyScalar(speed*1.7).addScaledVector(normal,speed*(.3+Math.random()))
 }
}
// A jagged fork from a point; it holds still and vanishes at once.
export function fork(at,reach,color=0x8feaff){
 tint.set(color);tmp.copy(at);side.set(Math.random()-.5,Math.random()-.4,Math.random()-.5).normalize()
 for(let i=0;i<5;i++){
 const s=sparks[cursor=(cursor+1)%N];s.still=true;s.life=s.full=.05+Math.random()*.07;s.c.copy(tint).multiplyScalar(1.6);s.p.copy(tmp)
 s.v.copy(side).addScaledVector(up.clone().set(Math.random()-.5,Math.random()-.5,Math.random()-.5),1.7).normalize().multiplyScalar(reach/5*(.6+Math.random()*.8));tmp.add(s.v)
 }
}
export function puff(at,size=.5,life=1.5,color=0x24272b){
 const s=smoke[smokeTurn=(smokeTurn+1)%smoke.length];s.visible=true;s.position.copy(at);s.age=0;s.life=life;s.size=size;s.material.color.set(color);s.material.rotation=Math.random()*6
 s.v.set((Math.random()-.5)*.3,.45+Math.random()*.4,(Math.random()-.5)*.3)
}
// A round striking metal.
export function strike(at,normal,heavy,k=1){
 burst(at,normal,(heavy?60:34)*k,heavy?6.4:4.8,0xffb545);burst(at,normal,(heavy?18:10)*k,heavy?3.6:2.4,0xfff0c0)
 for(let i=0;i<(heavy?4:2);i++)fork(at,heavy?.6:.34)
 const s=stars[starTurn=(starTurn+1)%stars.length];s.visible=true;s.position.copy(at).addScaledVector(normal,.05);s.age=0;s.big=(heavy?.62:.34)*(.5+.5*k);s.material.rotation=Math.random()*3
}
// where: a function giving the machine's middle. It spits and smokes until it stops.
export function fail(where,seconds=1.7){failing.push({where,left:seconds,next:0})}
export function tickSparks(dt){
 for(let i=failing.length-1;i>=0;i--){
 const f=failing[i];f.left-=dt;f.next-=dt
 if(f.left<=0){failing.splice(i,1);continue}
 if(f.next>0)continue
 f.next=.05+Math.random()*.16;const at=f.where();if(!at)continue
 at.x+=(Math.random()-.5)*.3;at.y+=(Math.random()-.5)*.34;at.z+=(Math.random()-.5)*.3
 fork(at,.5);if(Math.random()<.6)burst(at,up,7,2.6);if(Math.random()<.5)puff(at,.42,1.3)
 }
 sparks.forEach((s,i)=>{
 if(s.life<=0){ink.setXYZ(i,0,0,0);return}
 s.life-=dt;const k=Math.max(0,s.life/s.full)
 if(!s.still){
 s.v.y-=dt*11;s.v.multiplyScalar(1-dt*1.4);s.p.addScaledVector(s.v,dt)
 if(s.p.y<.015){s.p.y=.015;s.v.y=Math.abs(s.v.y)*.42;s.v.x*=.7;s.v.z*=.7}
 tail.setXYZ(i,-s.v.x*.026,-s.v.y*.026,-s.v.z*.026)
 // Metal cools from yellow-white through orange to red.
 ink.setXYZ(i,s.c.r*1.9*k,s.c.g*1.9*k*(.45+.55*k),s.c.b*1.7*k*k)
 }else{tail.setXYZ(i,s.v.x,s.v.y,s.v.z);ink.setXYZ(i,s.c.r*k,s.c.g*k,s.c.b*k)}
 pos.setXYZ(i,s.p.x,s.p.y,s.p.z)
 })
 pos.needsUpdate=tail.needsUpdate=ink.needsUpdate=true
 for(const s of stars)if(s.visible){s.age+=dt;const k=s.age/.11;s.visible=k<1;s.scale.setScalar(s.big*(.5+k*.7));s.material.opacity=1-k*k}
 for(const s of smoke)if(s.visible){s.age+=dt;const k=s.age/s.life;s.visible=k<1;s.position.addScaledVector(s.v,dt);s.scale.setScalar(s.size*(.5+1.8*k));s.material.opacity=.62*Math.min(1,k*7)*(1-k)}
}
