import {roadX} from './route'
import {skylineDetails} from './skyline'
import * as T from 'three'
import skyline from '../assets/skyline-DIMqY45I.webp'
import advert from '../assets/advert-BbnsHMdX.webp'
import {parts} from './detail'
import {scene,glow,V} from './city'

const steel=0x242834,grey=0xaabac0,amber=0xffab46,red=0xff3426,cyan=0x8affe8
const loader=new T.TextureLoader()
function picture(path){
 const map=loader.load(path)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
function screens(){
 const clock={value:0}
 const mat=new T.ShaderMaterial({
 uniforms:{art:{value:picture(advert)},clock},
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 v;uniform sampler2D art;uniform float clock;
 void main(){
 float sweep=fract(v.y*.82-clock*.16);
 float flicker=.94+.06*sin(clock*8.)+.21*smoothstep(.945,1.,sweep);
 float rows=1.-.18*max(0.,sin(v.y*620.))*clamp(1.-fwidth(v.y)*130.,0.,1.);
 gl_FragColor=vec4(texture2D(art,v).rgb*rows*flicker*1.42,1.);
 }`})
 for(const [x,y,z,w,a] of [[-5.7,8.4,105,5.4,.62],[5.83,9,53,5.7,-.68],[5.3,13,-5.8,5,0]]){
 const panel=new T.Mesh(new T.PlaneGeometry(w,w*1.5),mat)
 panel.position.set(x,y,z);panel.rotation.y=a;scene.add(panel)
 const trim=new T.Mesh(new T.BoxGeometry(w+.23,w*1.5+.23,.16),new T.MeshStandardMaterial({color:steel}))
 trim.position.z=-.11;panel.add(trim)
 glow(panel,0,0,.1,w*1.7,w*2,red).material.opacity=.22
 }
 return clock
}
function alley(block,solid,sign){
 // The street opens between z=26 and 34. The other end joins reception.
 solid(-16,9.6,1,50,12,grey)
 solid(-12.5,34.35,6.5,.7,10,grey)
 solid(-12.5,-15.75,6.5,.5,5,grey)
 solid(-9,-6.3,2,.6,4,grey)
 solid(-8.5,-14.95,1.1,1.9,4.5,grey)
 block(-12.1,4.44,-11.1,7.8,.7,10.3,grey,false,1)
 for(let j=0;j<3;j++)block(-12,-.09,-7.8-j*3.2,8,.18,3.6,grey,false,2)
 block(-12.2,4.75,30,9,.42,8,grey,false,1)
 for(let z of [26.6,33.4]){
 block(-7.12,2.3,z,.45,4.6,.31,grey,false,1)
 block(-6.87,2.2,z,.079,4.33,.14,cyan,true)
 }
 sign(-7,3.65,30,6.2,1,'SANEI    //    SERVICE','#8affe8',Math.PI/2)
 sign(-5.25,2.94,31.9,3,1,'←  SERVICE','#8affe8',.3)
 block(-6.46,1.46,31.49,.12,2.91,.12,steel)
 sign(-12.51,2.45,33.8,5,1,'→  中央通り','#ffd9a6',Math.PI)
 sign(-12.7,2.24,-15.46,4.61,1.05,'RECEPTION   →','#83ffd7')
 sign(-12.74,3.41,-5.51,5.21,.94,'搬入口   /   01','#8affe8')
 block(-12.7,3.54,-5.75,5.7,1.33,.38,steel)
 for(let j=0;j<6;j++){
 const z=26-j*6
 block(-15.39,2.1,z,.16,4.2,5.8,0xccd6d0,false,j%2?4:7)
 block(-15.24,2.98,z,.19,.114,4.6,j%2?cyan:amber,true)
 glow(scene,-15.08,2.94,z,2,3,j%2?cyan:amber).material.opacity=.39
 for(let i=0;i<3;i++)block(-15.21+i*.25,3.5,z,.215,.212,6,grey,false,5)
 block(-11.4,5.2,z,8,.29,.29,steel)
 if(j%2===0){
 solid(-14.61,z,1.5,2,1.38,grey,1)
 block(-14.61,1.22,z,1.51,.1,2.03,amber,true)
 }
 }
 for(let z of [20,9,-3]){
 solid(-10.57,z,1.79,2.3,2.24,grey,7)
 block(-10.58,2.26,z,1.8,.05,2.37,cyan,true)
 }
 for(let z of [17,1,-11]){
 block(-12.7,3.81,z,3.1,.17,.58,steel)
 block(-12.7,3.71,z,2.83,.07,.42,cyan,true)
 glow(scene,-12.7,3.57,z,4,1,cyan)
 }
 for(let z=30;z>-12;z-=2)block(-12.7,.018,z,.086,.028,1.46,0xffc332)
}
function crossing(block,solid,sign){
 // A stopped maintenance hauler divides the underpass into two lanes.
 solid(.4,64,2.86,6.52,2.64,grey,1)
 block(.4,1.59,67.28,2.64,1.87,.11,grey,false,7)
 block(.4,.44,67.36,3,.24,.25,steel)
 block(.4,2.68,64,3,.13,6.71,grey,false,5)
 for(let s of [-1,1]){
 block(.4+s*1.28,1.5,67.4,.083,1.73,.092,red,true)
 glow(scene,.4+s*1.28,.9,67.49,1.7,2,red)
 for(let z of [61.47,65.94,66.72]){
 const wheel=new T.Mesh(new T.CylinderGeometry(.442,.442,.37,18),new T.MeshStandardMaterial({color:0x111112}))
 wheel.rotation.z=Math.PI/2;wheel.position.set(.4+s*1.405,.43,z);scene.add(wheel)
 }
 block(.4+s*1.44,1.37,64,.056,.16,6.47,amber,true)
 }
 sign(.4,1.95,67.36,1.85,.51,'三栄   CARGO','#e6e2ca')
 for(let s of [-1,1]){
 solid(5.1*s,57,1.94,1.3,1.08,grey,1)
 block(5.1*s,.91,57,1.97,.08,1.33,amber,true)
 }
}
function labDetails(block,solid,sign){
 for(let x of [-6.6,6.6]){
 for(let z of [-18,-25]){
 solid(x,z,1.74,1.62,3.59,grey,7)
 block(x,3.3,z,1.78,.058,1.69,red,true)
 }
 }
 for(let x of [-4,-2,0]){
 block(x,1.47,-11,.084,.74,.085,steel)
 block(x,1.77,-11,.94,.56,.077,steel)
 sign(x,1.78,-10.948,.84,.36,'▲  SANEI','#c6e9ff')
 }
 for(let x of [-3.5,1.5,6.35]){
 block(x,.009,-32.5,.06,.018,9,cyan,true)
 }
 for(let z of [-28,-32.8,-37]){
 block(0,3.42,z,15.6,.24,.31,grey,false,5)
 block(0,3.29,z,14,.028,.059,cyan,true)
 }
}
export function expand(block,solid,sign){
 nightMarket(block,solid,sign)
 alley(block,solid,sign);crossing(block,solid,sign);labDetails(block,solid,sign)
 const rooftops=skylineDetails(block)
 const clock=screens()
 const map=picture(skyline)
 map.wrapS=T.RepeatWrapping;map.repeat.x=2
 const sky=new T.Mesh(new T.CylinderGeometry(116,116,146,96,1,true),new T.MeshBasicMaterial({side:T.BackSide,map,fog:false,color:0xbddae5,depthWrite:false}))
 sky.scale.x=-1;sky.renderOrder=-1;scene.add(sky)
 const traffic=[]
 for(let i=0;i<4;i++){
 const cab=new T.Group()
 parts(cab,(b)=>{
 b(0,0,0,3.2,.61,1.49,steel)
 b(.14,.45,0,1.85,.52,1.29,0x233d4b)
 b(-1.55,-.1,0,.25,.151,1.59,red,0,true)
 b(1.6,-.03,0,.11,.18,1.38,cyan,0,true)
 })
 glow(cab,-1.74,-.08,0,2.4,.86,red);scene.add(cab);traffic.push(cab)
 }
 return (t,p)=>{
 sky.position.set(p.x,23,p.z)
 rooftops(t)
 clock.value=t
 traffic.forEach((cab,i)=>{
 const direction=i%2?1:-1
 cab.position.set(((t*(7+i)+i*13)%52-26)*direction,14+2*i+.42*Math.sin(t+i),[98,84,49,32][i])
 cab.position.x+=roadX(cab.position.z)
 cab.rotation.y=direction<0?Math.PI:0
 cab.visible=Math.abs(cab.position.z-p.z)<57
 })
 }
}

// Lanterns share a ribbed paper material and instanced geometry across the street.
function nightMarket(block,solid,sign){
 const lanterns=new T.InstancedMesh(new T.SphereGeometry(1,20,18),new T.ShaderMaterial({
 vertexShader:`varying vec2 st; varying vec3 tint;
 void main(){st=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 st; varying vec3 tint;
 void main(){
 float rim=sin(3.14159*st.y);
 float rib=.73+.27*smoothstep(.06,.24,abs(fract(st.y*18.)-.5));
 gl_FragColor=vec4(tint*rim*rim*1.8*rib+vec3(.25,.047,.003)*pow(rim,9.),1.);
 }`}),48)
 let i=0
 for(let z of [107,94,87,43]){
 const at=x=>4.37+.041*x*x
 const path=new T.QuadraticBezierCurve3(new V(-7,at(7),z),new V(0,2.36,z),new V(7,at(7),z))
 scene.add(new T.Mesh(new T.TubeGeometry(path,24,.026,5),new T.MeshBasicMaterial({color:0x0a0d12})))
 for(let j=0;j<12;j++){
 const x=(j-5.5)*1.12,y=at(x)-.48
 lanterns.setMatrixAt(i,new T.Matrix4().makeScale(.244,.353,.244).setPosition(x,y,z))
 lanterns.setColorAt(i++,new T.Color(j%4===1?0xffbe60:0xff3d14))
 block(x,y+.39,z,.061,.22,.061,steel)
 for(let s of [-1,1])block(x,y+.32*s,z,.219,.083,.23,steel)
 if(j%3===1)glow(scene,x,y,z+.21,1.73,1.63,red).material.opacity=.37
 }
 }
 scene.add(lanterns)
 // Vermilion gate at the fork, framing the main approach.
 for(let s of [-1,1]){
 solid(s*5.25,37,.64,.68,6.4,0x93271a)
 block(s*5.25,1,37,.74,2,.78,steel)
 for(let y of [1.85,4.4,5.8])block(s*5.25,y,37,.78,.09,.79,amber,true)
 block(s*5.25,3.1,37.36,.048,2.42,.05,red,true)
 }
 block(0,4.88,37,13,.35,.48,0xbd2f16)
 block(0,5.91,37,14,.46,.79,0xbd2f16)
 block(0,6.21,37,14.6,.22,.92,steel)
 block(0,5.69,37.4,13.85,.05,.07,red,true)
 sign(0,5.39,37.5,3.7,1.16,'新宿   夜市','#ffb85e')
 // A lit awning marks the optional alley before the checkpoint.
 sign(-5.64,3.32,33.69,3.1,.64,'←  搬入口   SERVICE','#80ffe6')
 for(let y of [2.88,3.75])block(-5.65,y,33.53,3.23,.066,.21,cyan,true)
}
