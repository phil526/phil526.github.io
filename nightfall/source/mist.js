import * as T from 'three'
// Steam, cold vapour and dust: one pool of soft puffs that drift, grow and fade on the
// graphics card. Each floor has its own pool, so nothing is made or moved while playing.
const N=150
let tex
function soft(){
 if(tex)return tex
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d')
 let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647
 for(let i=0;i<46;i++){
 const a=r()*6.3,d=r()*30,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,q=10+r()*22,b=g.createRadialGradient(x,y,0,x,y,q)
 b.addColorStop(0,'rgba(255,255,255,.13)');b.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=b;g.fillRect(0,0,128,128)
 }
 return tex=new T.CanvasTexture(c)
}
export function mist(root){
 const geo=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry(1,1)
 geo.index=quad.index;geo.setAttribute('position',quad.attributes.position);geo.setAttribute('uv',quad.attributes.uv)
 const from=new Float32Array(N*4),go=new Float32Array(N*4),tint=new Float32Array(N*4)
 from.fill(-99)
 const A=new T.InstancedBufferAttribute(from,4),B=new T.InstancedBufferAttribute(go,4),C=new T.InstancedBufferAttribute(tint,4)
 geo.setAttribute('from',A);geo.setAttribute('go',B);geo.setAttribute('tint',C);geo.instanceCount=N
 const time={value:0},m=new T.ShaderMaterial({uniforms:{time,map:{value:soft()}},transparent:true,depthWrite:false,
 vertexShader:`attribute vec4 from,go,tint;uniform float time;varying vec2 q;varying vec4 c;
 void main(){
 // from: place and birth; go: speed and life; tint: colour and size, its strength packed in the sign-free fraction.
 float age=(time-from.w)/go.w;q=uv;
 if(age<0.||age>1.){gl_Position=vec4(0.,0.,9.,1.);return;}
 float t=age*go.w,size=tint.a*(.35+.9*sqrt(age)),a=from.x*7.+from.w*3.+age*.9;
 vec4 v=viewMatrix*modelMatrix*vec4(from.xyz+go.xyz*(t-.32*t*age)+vec3(0.,.12*t*age,0.),1.);
 vec2 p=position.xy*size;v.xy+=vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));
 c=vec4(tint.rgb,smoothstep(0.,.12,age)*pow(1.-age,1.5)*smoothstep(.3,1.4,-v.z));
 gl_Position=projectionMatrix*v;}`,
 fragmentShader:`uniform sampler2D map;varying vec2 q;varying vec4 c;
 void main(){float a=texture2D(map,q).a*c.a;gl_FragColor=vec4(c.rgb,a);}`})
 const mesh=new T.Mesh(geo,m);mesh.frustumCulled=false;mesh.renderOrder=4;root.add(mesh)
 let next=0;const colour=new T.Color()
 return {time,
 puff(x,y,z,{vx=0,vy=.4,vz=0,life=1.6,size=1,color=0xaebcc4,wide=.1}={}){
 const i=next=(next+1)%N,r=()=>(Math.random()-.5)*2;colour.set(color)
 A.setXYZW(i,x+r()*wide,y+r()*wide*.4,z+r()*wide,time.value);B.setXYZW(i,vx*(.7+.6*Math.random())+r()*.12,vy*(.7+.6*Math.random()),vz*(.7+.6*Math.random())+r()*.12,life*(.75+.5*Math.random()));C.setXYZW(i,colour.r,colour.g,colour.b,size*(.8+.4*Math.random()))
 A.needsUpdate=B.needsUpdate=C.needsUpdate=true
 },
 clear(){for(let i=0;i<N;i++)A.setW(i,-99);A.needsUpdate=true}}
}
