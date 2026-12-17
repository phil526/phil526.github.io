import {roadX} from './route'
import * as T from 'three'
import {scene,glow,box,V} from './city'

// A moving spot illuminates the street geometry. The hazy shaft and the
// wet-road highlight follow the same endpoints, including in reflections.
export function searchlight(){
 const source=new T.Group()
 scene.add(source)
 const light=new T.SpotLight(0xbceaff,2100,31,.181,.53,2)
 scene.add(light,light.target)
 const flare=glow(source,0,0,0,4,4,0xd4f6ff)
 box(source,0,.51,0,2.7,.92,4.8,0x10161d)
 box(source,0,.06,0,.59,.12,.59,0xeeffff,true)
 for(const s of [-1,1]){
 box(source,s*1.67,.48,0,1,.4,1.36,0x121920)
 box(source,s*2.12,.46,0,.14,.12,.21,0xff240c,true)
 glow(source,s*2.16,.44,0,1.3,1.3,0xff170a)
 }
 const shaft=new T.Mesh(new T.CylinderGeometry(.13,1,1,64,1,true),new T.ShaderMaterial({
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.BackSide,
 vertexShader:`varying vec3 viewDir;varying vec3 n;varying float level;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 viewDir=-p.xyz;n=normalMatrix*normal;level=uv.y;
 gl_Position=projectionMatrix*p;
 }`,
 fragmentShader:`varying vec3 viewDir;varying vec3 n;varying float level;
 void main(){
 float a=abs(dot(normalize(viewDir),normalize(n)));
 float fog=pow(a,1.35)*(.117+.32*level+.65*pow(level,8.));
 gl_FragColor=vec4(.47,.77,1.,fog*smoothstep(.2,2.,length(viewDir)));
 }`
 }))
 scene.add(shaft)
 const pool=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 p; void main(){
 float r=length(p);
 float grit=fract(sin(dot(floor(p*vec2(370.,620.)),vec2(45.8,85.4)))*4524.);
 gl_FragColor=vec4(.42,.71,1.,(.118+.16*grit)*(1.-smoothstep(.36,1.,r)));
 }`
 }))
 pool.rotation.x=-Math.PI/2;scene.add(pool)
 const up=new V(0,1,0),axis=new V()
 return (t,z)=>{
 const a=source.position,b=light.target.position
 a.set(5.65*Math.cos(t*.46),16+Math.sin(t*.83),5.6+3*Math.sin(t*.37))
 b.set(5.32*Math.sin(t*.73-.35),.01,10+7.1*Math.sin(t*.42+.23))
 const offset=Math.max(0,z-22)
 a.z+=offset;b.z+=offset
 a.x+=roadX(a.z);b.x+=roadX(b.z)
 light.position.copy(a)
 const dist=axis.subVectors(a,b).length(),radius=dist*Math.tan(light.angle)
 shaft.position.lerpVectors(a,b,.5)
 shaft.scale.set(radius,dist,radius)
 shaft.quaternion.setFromUnitVectors(up,axis.normalize())
 pool.position.copy(b);pool.position.y=.031
 pool.scale.set(2*radius,2*radius,1)
 flare.material.opacity=.87+.1*Math.sin(t*27)
 light.intensity=2600*T.MathUtils.smoothstep(z,-8,-4)
 }
}
