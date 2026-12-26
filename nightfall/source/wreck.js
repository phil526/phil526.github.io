import * as T from 'three'
import {V} from './city'
import {q} from './quality'
import {flare,scorch,strikeAt} from './shots'
import {burst} from './sparks'

// What the iron spider gives off while it is taken apart: the smoke and fire that pour out of its wounds, the
// red beams its eyes draw across the hall, and the explosion that ends it. All the smoke and fire is one draw,
// farthest first, and all the beams are another.
const N=170,BEAMS=6,STREAMERS=7
const {clamp,lerp}=T.MathUtils,a=new V(),b=new V(),dir=new V(),up=new V(0,1,0),rnd=k=>(Math.random()-.5)*2*k
const few=()=>({Lowest:.5,Low:.62}[q().name]??1)

// Four clouds on one sheet, each a heap of round billows lit from above: red is how thick it is, green how bright.
function billows(){
 const S=256,H=S/2,data=new Uint8Array(S*S*4);let seed=77;const r=()=>(seed=(seed*16807)%2147483647)/2147483647
 for(let c=0;c<4;c++){
  const balls=[...Array(34)].map(()=>{const h=r()*6.283,f=Math.sqrt(r())*.60,s=.13+r()*.24*(1-f*.7);return [Math.cos(h)*f,Math.sin(h)*f,s,r()*.3]})
  for(let j=0;j<H;j++)for(let i=0;i<H;i++){
   const x=(i+.5)/H*2-1,y=(j+.5)/H*2-1;let top=0,lit=0,thick=0
   for(const [bx,by,s,z] of balls){const d2=((x-bx)**2+(y-by)**2)/(s*s);if(d2>1.7)continue;thick+=Math.max(0,1-d2/1.7)**2;if(d2<1){const h=z+s*Math.sqrt(1-d2);if(h>top){top=h;lit=.5+.5*((y-by)/s*.8+Math.sqrt(1-d2)*.6)}}}
   const edge=Math.max(0,1-(x*x+y*y))**.7,n=((c>>1)*H+j)*S+(c&1)*H+i;data[n*4]=255*Math.min(1,thick*.8)*Math.min(1,edge*1.8);data[n*4+1]=255*clamp(lit,0,1);data[n*4+3]=255
  }
 }
 const t=new T.DataTexture(data,S,S);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t
}
export function fumes(root){
 const geo=new T.InstancedBufferGeometry(),attr=n=>new T.InstancedBufferAttribute(new Float32Array(N*n),n).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));geo.setIndex([0,1,2,0,2,3])
 const at=attr(3),look=attr(4),kind=attr(2);geo.setAttribute('at',at);geo.setAttribute('look',look);geo.setAttribute('kind',kind);geo.instanceCount=0
 // look: size, turn, heat, how solid. kind: which cloud, how pale the smoke is.
 const mesh=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,premultipliedAlpha:true,uniforms:{map:{value:billows()}},
  vertexShader:`attribute vec3 at;attribute vec4 look;attribute vec2 kind;varying vec2 u;varying vec3 how;
  void main(){float c=cos(look.y),s=sin(look.y);vec4 p=modelViewMatrix*vec4(at,1.);p.xy+=mat2(c,s,-s,c)*position.xy*look.x;
   u=(vec2(mod(kind.x,2.),floor(kind.x*.5))+position.xy*.49+.5)*.5;how=vec3(look.z,look.w*smoothstep(.5,2.4,-p.z),kind.y);gl_Position=projectionMatrix*p;}`,
  fragmentShader:`uniform sampler2D map;varying vec2 u;varying vec3 how;
  void main(){vec2 t=texture2D(map,u).rg;float body=smoothstep(.04,.62,t.r)*how.y;if(body<.004)discard;
   // It burns deepest between the billows, and their tops go to soot first
   float hot=clamp(how.x*1.75-.95*t.g-.30*(1.-t.r),0.,1.);
   vec3 fire=mix(vec3(.42,.028,.002),vec3(1.5,.27,.02),smoothstep(.10,.55,hot));fire=mix(fire,vec3(2.5,.66,.10),smoothstep(.55,1.,hot));
   vec3 smoke=vec3(1.,.95,.90)*how.z*(.35+1.25*t.g)+vec3(.30,.09,.02)*how.x*(1.-hot);
   gl_FragColor=vec4((smoke*(1.-smoothstep(0.,.3,hot))+fire*smoothstep(.02,.25,hot))*body,body*(1.-.5*hot));}`}))
 mesh.frustumCulled=false;mesh.renderOrder=3;mesh.visible=false;root.add(mesh)
 const all=[...Array(N)].map(()=>({p:new V(),v:new V(),on:false,far:0})),order=[...all],streamers=[...Array(STREAMERS)].map(()=>({p:new V(),v:new V(),left:0,next:0})),later=[];let turn=0
 // heat: 1 is white hot, 0 is smoke. cool: how much of that goes in a second. lift: how it rises.
 function add(from,v,{size=.5,grow=1.4,life=1.6,heat=0,cool=1.4,pale=.05,solid=.6,drag=1.2,lift=.9}={}){
  const s=all[turn=(turn+1)%N];s.on=true;s.p.copy(from);s.v.copy(v);Object.assign(s,{age:0,life:life*(.75+Math.random()*.5),size:size*(.75+Math.random()*.5),grow,heat,cool,pale,solid,drag,lift,cell:Math.floor(Math.random()*4),turn:heat>.3?Math.random()*6.283:rnd(.7),spin:rnd(.5)});mesh.visible=true;return s
 }
 const it={mesh,add,
  // From a hole in it: hurt 0 to 1, how bad.
  smoke(from,hurt){add(from,b.set(rnd(.35),.7+Math.random()*.7,rnd(.35)),{size:.26+.34*hurt,grow:2.8+1.6*hurt,life:1.8+1.3*hurt,pale:lerp(.20,.020,Math.min(1,hurt*1.6)),solid:.46+.36*hurt,lift:.8,drag:.7})},
  flame(from,k=1){add(from,b.set(rnd(.3),.8+Math.random()*1.1,rnd(.3)),{size:.17*k,grow:.9,life:.42,heat:.95,cool:1.5,solid:.85,lift:2.2,pale:.02})},
  // Something inside it goes up
  pop(from,k=1){
   for(let i=0,n=Math.round(7*few()+2);i<n;i++)add(from,a.set(rnd(1),rnd(.8)+.3,rnd(1)).multiplyScalar(2.6*k),{size:.34*k,grow:1.7,life:.62,heat:1.05,cool:1.9,solid:.9,drag:3.4,lift:1.2})
   for(let i=0;i<3;i++)add(from,a.set(rnd(.6),.7,rnd(.6)),{size:.42*k,grow:2.4,life:1.8,heat:.35,cool:.8,pale:.03,solid:.6})
   burst(from,up,Math.round(20*k),5*k,0xffb048);flare(from.clone(),90*k,0xff9a48,8,14)
  },
  // The end of it: a ball of fire that rolls up into black smoke, burning pieces that draw their own trails, and
  // dust driven out along the floor. No rings.
  explode(from){
   const n=few();for(let i=0;i<4;i++)add(from,a.set(rnd(1),rnd(1),rnd(1)),{size:2.1,grow:1.5,life:.14,heat:1.6,cool:1,solid:.9,drag:1,lift:0})
   for(let i=0,k=Math.round(34*n);i<k;i++){const h=Math.random()*6.283,y=Math.random();a.set(Math.cos(h)*Math.sqrt(1-y*y*.7),y*1.05,Math.sin(h)*Math.sqrt(1-y*y*.7)).multiplyScalar(5+Math.random()*9);add(b.copy(from).addScaledVector(a,.04).clone(),a,{size:.85+Math.random()*.5,grow:2.1,life:1.9+Math.random()*1.5,heat:1.12,cool:.85+Math.random()*.55,pale:.018,solid:.95,drag:4.2,lift:2.3})}
   for(let i=0,k=Math.round(12*n);i<k;i++)add(b.copy(from).add(a.set(rnd(1.2),Math.random()*.6,rnd(1.6))).clone(),a.set(rnd(.8),4.5+Math.random()*4,rnd(.8)),{size:.8,grow:2.2,life:3.2,heat:1,cool:.62,pale:.02,solid:.9,drag:1.7,lift:1.6})
   for(let i=0,k=Math.round(16*n);i<k;i++){const h=Math.random()*6.283;add(b.set(from.x+Math.cos(h),.35,from.z+Math.sin(h)).clone(),a.set(Math.cos(h),.05,Math.sin(h)).multiplyScalar(4+Math.random()*9),{size:.6,grow:2.8,life:1.9+Math.random(),pale:.10,solid:.42,drag:2.6,lift:.25})}
   for(const [i,s] of streamers.entries()){if(i/STREAMERS>=n)break;const h=i/STREAMERS*6.283+Math.random();s.p.copy(from);s.v.set(Math.cos(h)*(4+Math.random()*7),7+Math.random()*6,Math.sin(h)*(4+Math.random()*7));s.left=1.5+Math.random()*.8;s.next=0}
   burst(from,up,190,15,0xffb040);burst(from,up,90,8,0xffe6b0);flare(from.clone().setY(from.y+1.2),620,0xff9440,2.3,34);scorch(a.set(from.x,0,from.z),up,9)
  },
  after(seconds,what){later.push({left:seconds,what})},
  clear(){for(const s of all)s.on=false;for(const s of streamers)s.left=0;later.length=0;geo.instanceCount=0;mesh.visible=false},
  tick(dt,eye){
   for(let i=later.length;i--;)if((later[i].left-=dt)<=0)later.splice(i,1)[0].what()
   for(const s of streamers)if(s.left>0){
    s.left-=dt;s.v.y-=11*dt;s.p.addScaledVector(s.v,dt);if(s.p.y<.1){s.p.y=.1;s.v.y*=-.35;s.v.x*=.55;s.v.z*=.55;burst(s.p,up,10,4,0xffa840)}
    if((s.next-=dt)<0){s.next=.065/few();const k=Math.min(1,s.left);add(s.p,a.set(rnd(.4),.3,rnd(.4)),{size:.20+.16*k,grow:2.4,life:.9,heat:.95*k,cool:1.7,pale:.03,solid:.7});burst(s.p,up,1,1.5,0xffb050)}
   }
   if(!mesh.visible)return
   let live=0
   for(const s of all){
    if(!s.on)continue
    s.age+=dt;if(s.age>=s.life){s.on=false;continue}
    s.v.multiplyScalar(Math.exp(-dt*s.drag));s.v.y+=s.lift*dt*(1+s.heat);s.p.addScaledVector(s.v,dt);if(s.p.y<.12)s.p.y=.12;s.heat=Math.max(0,s.heat-s.cool*dt);s.turn+=s.spin*dt;live++
   }
   if(!live){mesh.visible=false;geo.instanceCount=0;return}
   for(const s of all)s.far=s.on?s.p.distanceToSquared(eye):-1
   order.sort((x,y)=>y.far-x.far)
   for(let i=0;i<live;i++){
    const s=order[i],k=s.age/s.life,g=1-(1-k)*(1-k);at.setXYZ(i,s.p.x,s.p.y,s.p.z);look.setXYZW(i,s.size*(1+s.grow*g),s.turn,s.heat,s.solid*Math.min(1,k*12+.25)*(1-k*k)*(s.pale>.05?1-k:1));kind.setXY(i,s.cell,s.pale)
   }
   geo.instanceCount=live;at.needsUpdate=look.needsUpdate=kind.needsUpdate=true
  }}
 return it
}

// The beams. Each leaves one eye and sweeps the floor, crates and walls, with a hot line where it has just been.
export function lasers(root){
 const M=BEAMS*2,geo=new T.InstancedBufferGeometry(),attr=n=>new T.InstancedBufferAttribute(new Float32Array(M*n),n).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));geo.setIndex([0,1,2,0,2,3])
 const from=attr(3),to=attr(3),how=attr(2);geo.setAttribute('from_',from);geo.setAttribute('to_',to);geo.setAttribute('how',how);geo.instanceCount=0
 const u={tone:{value:new T.Color(0xff1a0c)},t:{value:0}}
 const mesh=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:u,
  vertexShader:`attribute vec3 from_,to_;attribute vec2 how;varying vec4 v;
  void main(){vec4 s=modelViewMatrix*vec4(from_,1.),e=modelViewMatrix*vec4(to_,1.);float l=length(e.xyz-s.xyz);
   if(e.z>-.15&&s.z<-.15)e=mix(s,e,(-.15-s.z)/(e.z-s.z));else if(s.z>-.15&&e.z<-.15)s=mix(e,s,(-.15-e.z)/(s.z-e.z));
   vec2 d=e.xy/-e.z-s.xy/-s.z;d=length(d)>1e-5?normalize(d):vec2(0.,1.);vec4 p=mix(s,e,position.y);float w=how.x+.0022*-p.z;p.xy+=vec2(-d.y,d.x)*position.x*w;
   v=vec4(position.x,position.y*l,how.y,smoothstep(.4,2.2,-p.z));gl_Position=how.y>0.&&(s.z<-.14||e.z<-.14)?projectionMatrix*p:vec4(2.,2.,2.,1.);}`,
  fragmentShader:`uniform vec3 tone;uniform float t;varying vec4 v;
  void main(){float c=1.-abs(v.x),dust=.62+.38*sin(v.y*9.+t*5.)*sin(v.y*3.7-t*3.1),k=(pow(c,2.)*.55+pow(c,9.)*2.6)*dust*v.z*v.w;gl_FragColor=vec4(mix(tone,vec3(1.,.75,.6),pow(c,14.)*.6)*k,1.);}`}))
 mesh.frustumCulled=false;mesh.renderOrder=3;mesh.visible=false;root.add(mesh)
 const was=[...Array(BEAMS)].map(()=>({p:new V(),on:0})),out=[...Array(BEAMS)].map(()=>new V());let power=0
 return {mesh,
  clear(){power=0;mesh.visible=false;for(const s of was)s.on=0},
  // eyes: where each leaves. yaw: the way it looks. on: 0 to 1. aim: 0 sweeping on its own, 1 all of them on him.
  tick(dt,time,eyes,yaw,him,{on=1,aim=0,tone,walls}){
   power+=(on-power)*Math.min(1,dt*6);mesh.visible=power>.02;if(!mesh.visible){for(const s of was)s.on=0;return}
   u.t.value=time;u.tone.value.copy(tone);const count=few()<1?4:BEAMS;geo.instanceCount=count*2
   for(let i=0;i<count;i++){
    const e=eyes[i%eyes.length],side=i%2?-1:1,rank=(i>>1)+1,turn=yaw+side*.17*rank+.55*Math.sin(time*(.75+.13*i)+i*1.9),reach=6.5+3.4*Math.sin(time*(.52+.09*i)+i*2.6)+rank*1.6
    a.set(e.x+Math.sin(turn)*reach,0,e.z+Math.cos(turn)*reach);if(aim>0)a.lerp(b.set(him.x+rnd(.03)+side*.05*rank*(1-aim),him.y-.55,him.z+rnd(.03)),aim*aim*(3-2*aim))
    dir.subVectors(a,e).normalize();const w=strikeAt(e,dir,walls,0),far=Math.min(w.distance,34),hit=out[i].copy(e).addScaledVector(dir,far),old=was[i]
    from.setXYZ(i,e.x,e.y,e.z);to.setXYZ(i,hit.x,hit.y,hit.z);how.setXY(i,.017+.006*aim,power*(1.15+.6*aim))
    if(!old.on||old.p.distanceTo(hit)>2.2||Math.abs(old.p.y-hit.y)>.4&&w.normal.y>.5){old.p.copy(hit);old.on=1}
    const n=count+i;from.setXYZ(n,old.p.x+w.normal.x*.03,old.p.y+w.normal.y*.03,old.p.z+w.normal.z*.03);to.setXYZ(n,hit.x+w.normal.x*.03+dir.x*.02,hit.y+w.normal.y*.03,hit.z+w.normal.z*.03+.02);how.setXY(n,.045,w.solid?power*2.2:0);old.p.lerp(hit,1-Math.exp(-dt*9))
   }
   from.needsUpdate=to.needsUpdate=how.needsUpdate=true
  }}
}
