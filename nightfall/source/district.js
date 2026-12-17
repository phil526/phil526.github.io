import {roadX} from './route'
import * as T from 'three'
import {scene,glow} from './city'
import {parts} from './detail'

function commuter(i){
 const g=new T.Group(),coat=[0x131924,0x45302c,0x555747,0x20222e][i%4]
 const suit=new T.MeshStandardMaterial({color:coat,roughness:.57})
 const hood=new T.Mesh(new T.SphereGeometry(.147,12,10),suit)
 hood.position.set(0,1.59,0);hood.scale.y=1.28;g.add(hood)
 const torso=new T.Mesh(new T.CylinderGeometry(.195,.287,.84,12),suit)
 torso.scale.z=.67;torso.position.y=1.008;g.add(torso)
 const umbrella=new T.Mesh(new T.SphereGeometry(.669,12,5,0,Math.PI*2,0,1.36),new T.MeshStandardMaterial({color:[0x70172b,0x16212b,0x364d55,0x272b36,0x9b783a][i%5],side:T.DoubleSide,roughness:.34}))
 umbrella.position.set(.072,1.735,.056);umbrella.scale.y=.39;umbrella.rotation.z=-.11;g.add(umbrella)
 parts(g,(b,l,c)=>{
 b(.084,1.508,.112,.018,.88,.018,0x15151a)
 b(.055,1.16,.185,.12,.088,.143,coat)
 b(-.179,1.117,-.037,.113,.549,.164,coat,-.11)
 b(.104,1.163,-.173,.205,.379,.113,0x171721)
 for(let s of [-1,1])b(.103*s,1.35,-.157,.031,.264,.038,0x090c14,s*.26)
 })
 const legs=[-1,1].map(s=>{
 const leg=new T.Group()
 parts(leg,b=>{
 b(0,-.357,0,.143,.689,.157,0x15171f)
 b(0,-.662,.036,.151,.113,.24,0x0e1011)
 })
 leg.position.set(.099*s,.715,0);g.add(leg);return leg
 })
 scene.add(g)
 const side=i%2?1:-1,speed=.88+(i%4)*.11
 g.scale.setScalar(.92+(i%3)*.048)
 return (t,z)=>{
 const a=t*speed+i*13.74+8
 const progress=a%180
 const turn=progress<1?1-progress:progress>179?181-progress:T.MathUtils.smoothstep(progress,89,91)*2
 g.rotation.y=Math.PI*.5*turn
 g.position.set(side*(3.77+(i%3)*.53+.33*Math.sin(a*.29)),.027+.016*Math.sin(10*a),29+Math.min(progress,180-progress))
 g.position.x+=roadX(g.position.z)
 g.rotation.y+=Math.atan((roadX(g.position.z+.1)-roadX(g.position.z-.1))*5)
 g.visible=Math.abs(g.position.z-z)<41
 if(!g.visible)return
 legs[0].rotation.x=.384*Math.cos(5*a);legs[1].rotation.x=-legs[0].rotation.x
 umbrella.rotation.x=.072*Math.sin(2.5*a)
 }
}
export function district(){
 const walkers=Array.from({length:14},(_,i)=>commuter(i))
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
 for(let walk of walkers)walk(t,z)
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
