import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
export const V=T.Vector3
export const scene=new T.Scene(), walls=[]
const cube=new T.BoxGeometry(), batches=new Map()
export function box(parent,x,y,z,w,h,d,c,lit=false){
 const mat=lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.53,metalness:.28})
 const m=new T.Mesh(cube,mat)
 m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m
}
function block(x,y,z,w,h,d,c=0x253440,lit=false){
 const key=c+':'+lit
 if(!batches.has(key))batches.set(key,[])
 batches.get(key).push([x,y,z,w,h,d,c,lit])
}
function texture(w,h,draw){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 draw(canvas.getContext('2d'),w,h)
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;return t
}
const halo=texture(128,128,g=>{
 const r=g.createRadialGradient(64,64,0,64,64,64)
 for(const [i,a] of [[0,1],[.12,.6],[.4,.19],[1,0]])r.addColorStop(i,'rgba(255,255,255,'+a+')')
 g.fillStyle=r;g.fillRect(0,0,128,128)
})
export function glow(parent,x,y,z,w,h,color){
 const s=new T.Sprite(new T.SpriteMaterial({map:halo,color,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.8}))
 s.position.set(x,y,z);s.scale.set(w,h,1);parent.add(s);return s
}
function sign(x,y,z,w,h,label,color='#ff4433',angle=0){
 const map=texture(768,192,(g,w,h)=>{
 g.fillStyle='#07131a';g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle=color;g.lineWidth=6;g.strokeRect(5,5,w-10,h-10);g.textAlign='center';g.font='bold 110px sans-serif';g.fillText(label,w/2,134,w-60)
 })
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}))
 m.position.set(x,y,z);m.rotation.y=angle;scene.add(m)
}
const red=0xff2716,ice=0x92faff,steel=0x19232a
function lamp(x,y,z,c,intensity=40){
 const light=new T.PointLight(c,intensity,11);light.position.set(x,y,z);scene.add(light)
}
function solid(x,z,w,d,h,c){
 block(x,h/2,z,w,h,d,c)
 walls.push(new T.Box3(new V(x-w/2,0,z-d/2),new V(x+w/2,h,z+d/2)))
}
function tower(){
 const x=-5,z=-50,gold=0xffbc69
 block(x,12,z,4,24,4,0x554436)
 for(let i=-2;i<=2;i++)block(x+i*.87,10,z+2,.16,20,.3,0x926f49)
 for(let i of [18,19,23.5,24,26])block(x,i,z,4.6,.3,4.6,gold,true)
 for(let i of [-1,1])block(x+i*2,13,z+2,.35,26,.4,0xad885d)
 for(let i=0;i<22;i++)block(x,24+i*.42,z,4.4-i*.195,.45,4.4-i*.195,0x243139)
 block(x,34,z,.11,4,.11,gold,true)
 const map=texture(512,512,g=>{
  g.translate(256,256);g.fillStyle='#ffe6ae';g.beginPath();g.arc(0,0,245,0,7);g.fill();g.fillStyle='#231907'
  for(let i=0;i<60;i++){g.rotate(Math.PI/30);g.fillRect(-5,176+(i%5?38:0),10,i%5?20:60)}
  g.rotate(-.55);g.fillRect(-11,-178,22,190);g.rotate(1.8);g.fillRect(-13,-132,26,150)
 })
 const clock=new T.Mesh(new T.PlaneGeometry(4,4),new T.MeshBasicMaterial({map,transparent:true}))
 clock.position.set(x,21.25,z+2.15);scene.add(clock);glow(scene,x,21,z+2.2,10,10,gold)
}
function bus(x,z){
 solid(x,z,2.65,8,4.2,0xb41714)
 for(const y of [1.65,3.34]){
 block(x,y,z,2.71,1,8.06,0x0a151c)
 for(let j=-3;j<=3;j++)block(x,y,z+j,2.73,1,.08,0x4e1918)
 block(x,y+.45,z,2.74,.045,8.08,0xffba72,true)
 }
 for(let i of [-1,1]){
 block(x+i*1.12,.62,z+4.04,.21,.5,.1,red,true)
 glow(scene,x+i*1.12,.62,z+4.13,2,2,red)
 for(let j of [-2.6,2.6])block(x,.36,z+j,2.78,.72,1,0x07090a)
 }
 sign(x,3.42,z+4.05,2.2,.65,'148  VICTORIA','#ffc563')
 sign(x+1.38,2.47,z,6,.63,'N I G H T   L I N E','#ffddd0',Math.PI/2)
}
function ground(){
 const sh=Reflector.ReflectorShader
 const road=new Reflector(new T.PlaneGeometry(120,120),{textureWidth:640,textureHeight:384,multisample:0,shader:{...sh,
 vertexShader:'varying vec2 p;\n'+sh.vertexShader.replace('vUv =','p=position.xy; vUv ='),
 fragmentShader:'varying vec2 p;\n'+sh.fragmentShader.replace(/vec4 base =[^]*?1\.0 \);/, `
 float n=fract(sin(dot(floor(p*vec2(14.,70.)),vec2(13.1,77.7)))*4532.1);
 float m=fract(sin(dot(floor(p*130.),vec2(31.1,17.7)))*9832.1);
 vec2 uv=vUv.xy/vUv.w+vec2(.004*(m-.5),.046*(n-.5)+.013*(m-.5));
 vec3 r=texture2D(tDiffuse,uv).rgb;
 gl_FragColor=vec4(r*(.17+n*.36)+vec3(.009,.014,.018)*(m+.2),1.);
 `)}})
 road.rotation.x=-Math.PI/2;scene.add(road)
}
export function build(){
 scene.background=new T.Color(0x477581);scene.fog=new T.FogExp2(0x396471,.019)
 scene.add(new T.HemisphereLight(0xcaecff,0x564345,1.2))
 const sun=new T.DirectionalLight(0xc3edff,1.8);sun.position.set(10,25,-15);scene.add(sun)
 ground();tower()
 for(let i=0;i<75;i++){
 const x=(Math.random()-.5)*140,z=Math.random()<.5?-60-Math.random()*35:48+Math.random()*35
 const h=15+Math.random()*85
 block(x,h/2,z,7,h,8,steel)
 for(let j=0;j<h;j+=1.6)for(let k=-2;k<3;k++)if(Math.random()<.43)block(x+k*1.3,j,z-Math.sign(z)*4,.75,.29,.08,Math.random()<.7?ice:0xffd589,true)
 }
 for(const side of [-1,1]){
 const X=side*9
 for(let i=-4;i<=4;i++){
 const z=i*10,h=14+Math.random()*32,c=i%2?ice:red
 block(X*1.6,h/2,z,10,h,10,steel)
 block(X,3,z,.8,6,10,0x35414a)
 for(let a=-4;a<=4;a+=2){
 block(X*.953,2,z+a,.15,4,1.85,0x09141d)
 for(let b=7;b<h;b+=2.7)block(X*1.04,b,z+a,.1,1.6,1.34,Math.random()<.28?0x70a4ad:0x0c1b24,true)
 }
 for(let b=6;b<h;b+=5.4)block(X,b,z,.93,.24,10)
 for(let a of [-3.8,3.8]){
 block(X*.91,2,z+a,.4,4,.16,0x5e7274)
 for(let j=0;j<7;j++)block(X*.91,.4+j*.5,z+a,.44,.07,.23,0x131c27)
 }
 for(let a of [-4.6,4.6])block(X*.93,3,z+a,.52,6,.37)
 for(let b=0;b<3;b++)block(X*.926,5+b*.28,z,.22,.12,10,0x536574)
 block(X*.92,4.3,z,.74,.22,9)
 block(X*.88,4.21,z,.08,.09,8.8,c,true)
 block(X*.91,9,z-4,.26,17,.15,c,true)
 glow(scene,X*.89,6,z-4,3,16,c)
 if(i%2===0){
 block(X*.79,6,z,2.5,1.1,.24)
 sign(X*.79,6,z+.14,2.47,1.05,['NOVA','METRO','ALBION','HOTEL','ZONE 9'][i/2+2],c===red?'#ff4732':'#8ffaff')
 }
 sign(X*.94,3.5,z,6.5,1,side>0?'WESTMINSTER  SW1':'CROWN   //   24H',i%2?'#92faff':'#ff634a',-side*Math.PI/2)
 for(let j=0;j<6;j++)block(side*(6.1+j%2*.18),.014,z+j*1.7,.075,.014,1.67,0xe8b951)
 }
 for(let z=-36;z<36;z+=6){
 block(side*6.6,.54,z,.16,1.08,.16)
 block(side*6.6,.92,z,.18,.09,.18,ice,true)
 }
 for(let z of [-39,37]){
 solid(0,z,18,.6,3,steel);block(0,3,z,18,.13,.7,red,true)
 }
 }
 for(let z=-36;z<37;z+=5)block(0,.013,z,.14,.02,2,0xdee3cd)
 for(let z of [-26,-9,12,28]){
 for(let i=0;i<3;i++){
 const line=new T.QuadraticBezierCurve3(new V(-9,10+i,z),new V(0,4+i,z+1),new V(9,9+i,z))
 scene.add(new T.Mesh(new T.TubeGeometry(line,16,.034,4),new T.MeshBasicMaterial({color:0x0b1215})))
 }
 block(0,6.98,z+.5,3,.13,.4,ice,true);glow(scene,0,6.85,z+.5,6,2,ice)
 }
 bus(-4.5,-4);bus(4,-29)
 for(let [x,z] of [[3,10],[-4,15],[4,-7],[-2,-20],[1,28]]){
 solid(x,z,3,1.3,1.26,0x414d52)
 for(let k of [-1,1]){
 block(x+k*1.22,.65,z,.21,1.34,1.41,0x192025)
 block(x+k*1.22,.14,z,.45,.24,1.57,0x101820)
 }
 for(let j=0;j<4;j++)block(x,.21+j*.09,z,1.86,.048,1.32,0x202833)
 block(x,1.22,z,3.01,.079,1.34,0x8b9294)
 for(let k=-1;k<=1;k++)block(x+k,.8,z,.55,.2,1.33,0xff9023,true)
 }
 lamp(-4,1,1,red,65);lamp(6,3,13,red,92);lamp(-6,3,18,ice);lamp(4,2,-23,red)
 for(const batch of batches.values()){
 const m=box(scene,...batch[0]);scene.remove(m)
 const mesh=new T.InstancedMesh(cube,m.material,batch.length)
 batch.forEach(([x,y,z,w,h,d],i)=>mesh.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z)))
 scene.add(mesh)
 }
}
