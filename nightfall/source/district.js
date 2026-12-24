import {roadX} from './route'
import * as T from 'three'
import {scene,glow} from './city'
import {parts} from './detail'

export function district(){
 const train=new T.Group()
 parts(train,b=>{
 for(let j=-2;j<=2;j++){
 const x=j*10.3
 b(x,0,0,10,2.63,2.46,0x536275)
 b(x,.21,0,10.04,1.54,2.51,0x0d1620)
 b(x,-.75,0,10.02,.105,2.55,0xff5120,0,true)
 for(let k=-3;k<4;k++){
 b(x+k*1.32,.18,0,1.12,1.08,2.53,0x9dd1d2,0,true)
 b(x+k*1.32,.19,0,.068,1.12,2.56,0x232a34)
 if((j+k)%3)b(x+k*1.32-.27,-.18,1.29,.28,.47,.072,0x223239)
 }
 }
 })
 scene.add(train)
 const glowA=glow(train,25.22,-.71,1.37,2,2,0xff3017)
 const lights=[-1,1].map(()=>{const l=new T.PointLight(0xff7942,48,9);scene.add(l);return l})
 return (t,z)=>{
 train.position.set(21+(t*12+25)%102-51,9.21,70)
 train.visible=Math.abs(z-70)<60
 glowA.material.opacity=.8+.17*Math.sin(t*5)
 lights.forEach((l,i)=>{
 l.position.set(roadX(z-5)+(i?6.3:-6.3),2.39,Math.max(22,z-5))
 l.color.set(i?0x58ecff:0xff582c)
 l.intensity=54*T.MathUtils.smoothstep(z,22,30)
 })
 }
}
