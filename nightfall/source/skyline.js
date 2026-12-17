import {roadX} from './route'
import * as T from 'three'
import {scene,glow} from './city'

// A translucent koi projection over the market. The tail beats with a travelling wave.
function koi(z,side){
 const school=new T.Group()
 scene.add(school)
 const time={value:0}
 const shader=new T.ShaderMaterial({
 transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,
 uniforms:{time},vertexShader:`
 uniform float time;varying vec3 p;varying vec2 st;varying vec3 norm;
 void main(){
 p=position;st=uv;norm=normal;
 vec3 q=p;
 q.z+=.13*sin(time*3.1+p.x*3.)*pow(max(0.,.6-p.x),1.7);
 q.y+=.056*cos(time*2.+p.x*4.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 }`,
 fragmentShader:`
 varying vec3 p;varying vec2 st;varying vec3 norm;
 void main(){
 vec2 grid=vec2(st.x*34.,st.y*16.);
 grid.x+=.5*mod(floor(grid.y),2.);
 float scales=smoothstep(.39,.48,length(fract(grid)-.5));
 float rim=pow(1.-abs(norm.z),2.);
 float marking=sin(p.x*11.+sin(p.y*14.))+.55*cos(p.y*16.+p.x*3.);
 vec3 tint=mix(vec3(1.,.065,.012),vec3(1.,.68,.33),smoothstep(.41,.62,marking));
 float lines=.73+.27*sin(gl_FragCoord.y*2.);
 gl_FragColor=vec4(tint*(.49+scales*.35+rim)+vec3(.32,.32,.26)*rim,lines*.82);
 }`})
 const body=new T.SphereGeometry(1,48,24)
 const attr=body.attributes.position
 for(let j=0;j<attr.count;j++){
 const x=attr.getX(j),f=.76+.38*x
 attr.setXYZ(j,x,.43*f*attr.getY(j),.36*f*attr.getZ(j))
 }
 body.computeVertexNormals()
 school.add(new T.Mesh(body,shader))
 function fin(points){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
 g.setAttribute('uv',new T.Float32BufferAttribute(points.flatMap(([x,y])=>[x,y]),2))
 g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals()
 school.add(new T.Mesh(g,shader))
 }
 for(let s of [-1,1]){
 fin([[-.76,0,0],[-1.48,s*.49,0],[-1.34,s*.19,0],[-1.18,0,0]])
 fin([[.4,0,s*.264],[.06,-.08,s*.32],[-.41,-.44,s*.61],[.14,-.3,s*.48]])
 const eye=new T.Mesh(new T.SphereGeometry(.059,10,8),new T.MeshBasicMaterial({color:0x190608}))
 eye.position.set(.755,.096,.253*s);school.add(eye)
 glow(school,.76,.094,.314*s,.11,.11,0xffdb90)
 }
 fin([[.43,.28,0],[-.12,.53,0],[-.66,.33,0],[-.58,.16,0]])
 school.scale.setScalar(2.55)
 glow(school,0,0,0,3,1.65,0xff3311).material.opacity=.24
 return t=>{
 time.value=t
 school.position.set(roadX(z)+side*(2.8+1.45*Math.sin(t*.51)),7.9+.58*Math.sin(t*.86),z+1.5*Math.cos(t*.41))
 school.rotation.set(.13*Math.cos(t),side>0?Math.PI+.38*Math.sin(t*.64):.38*Math.sin(t*.64),.17*Math.sin(t*.93))
 }
}
export function skylineDetails(block){
 const ads=[koi(101,1),koi(53,-1)]
 for(let s of [-1,1]){
 for(let j=0;j<8;j++){
 const z=5+j*15,x=s*(13+j%3*2),h=26+(j*13)%22
 block(x,h*.5,z,6,h,7,0x283942,false,4)
 block(x,h+2,z,1.8,4,2.3,0x314353,false,5)
 block(x,h+5,z,.12,7,.12,0x51606a)
 block(x,h+8.5,z,.19,.32,.19,0xff2819,true)
 for(let k=0;k<8;k++)block(x-s*3.04,h-k*1.6,z,.085,.22,5.47,k%3?0xffca81:0x91ebff,true)
 for(let y of [8.46,14.53]){
 block(s*7.04,y,z,1.54,.17,6.2,0x363944,false,5)
 for(let k=-3;k<=3;k++)block(s*6.33,y+.55,z+k,.049,1.1,.05,0x747d80)
 for(let k=0;k<3;k++)block(s*6.33,y+.24+.39*k,z,.064,.043,6.12,0x747d80)
 block(s*6.35,y-.08,z,.09,.062,2.4,j%2?0xff5935:0x91ebff,true)
 }
 }
 }
 return t=>ads.forEach(fn=>fn(t))
}
