import * as T from 'three'
import {glow} from './city'

// The hunter's flying car. The body is a set of long strips drawn through the
// same stations from nose to tail, so the panels stay smooth lengthwise and
// crisp where they meet. The two doors are cut out of those strips and swing
// up from the front, scissor style. Nose points along -z; y 0 is the road.
const N=44,LONG=4.7,HINGE=-.92,REAR=.62,AXLE=1.42
const ease=(a,b,v)=>{const k=T.MathUtils.clamp((v-a)/(b-a),0,1);return k*k*(3-2*k)}
// Half section at z: from under the sill, over the shoulder, to the roof line.
function section(z){
 const nose=ease(-2.35,-1.5,z),tail=1-ease(1.75,2.35,z)
 const w=.70+.26*nose*tail+.04*Math.exp(-((z-AXLE)**2)/.3),belt=.50+.23*ease(-2.35,-.6,z)+.05*ease(.6,1.9,z)
 const up=ease(-1.12,.12,z)*(1-ease(.5,2.0,z)),roof=belt+.03+.40*up
 return {low:[w*.80,.20],sill:[w*.985,.31],edge:[w,.46+.05*nose],belt:[w*.90,belt],glass:[T.MathUtils.lerp(w*.86,.53,up),roof],top:[0,roof+.045+.02*nose],keel:[0,.17]}
}
function strip(points,keep){
 const pos=[],idx=[]
 for(let i=0;i<=N;i++){const s=section(-LONG/2+LONG*i/N),z=-LONG/2+LONG*i/N;for(const k of points)pos.push(s[k][0],s[k][1],z)}
 for(let i=0;i<N;i++){const z=-LONG/2+LONG*(i+.5)/N;if(keep(z))idx.push(2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g
}
export function flyingCar(env){
 const car=new T.Group()
 const paint=new T.MeshStandardMaterial({color:0x11161c,metalness:.9,roughness:.24,envMap:env,envMapIntensity:1.5,side:T.DoubleSide}),
 trim=new T.MeshStandardMaterial({color:0x262b30,metalness:.8,roughness:.45,envMap:env,envMapIntensity:1.1,side:T.DoubleSide}),
 dark=new T.MeshStandardMaterial({color:0x090a0c,metalness:.2,roughness:.8,side:T.DoubleSide}),
 leather=new T.MeshStandardMaterial({color:0x2a1c16,roughness:.55,envMap:env,envMapIntensity:.35}),
 pane=new T.MeshStandardMaterial({color:0x05080b,metalness:.6,roughness:.06,envMap:env,envMapIntensity:1.4,transparent:true,opacity:.62,side:T.DoubleSide,depthWrite:false})
 const lit=(c,k=1.4)=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)})
 const cyan=lit(0x6ff0ff),red=lit(0xff2412,1.6),white=lit(0xeafaff,1.7),amber=lit(0xffa040,1.3)
 const door=z=>z>HINGE&&z<REAR
 const add=(parent,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);parent.add(m);return m}
 const bar=(parent,mat,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>add(parent,new T.BoxGeometry(w,h,d),mat,x,y,z,rx,ry,rz)
 const doors=[]
 for(const s of [-1,1]){
 const side=new T.Group();side.scale.x=s;car.add(side)
 const all=()=>true,shut=z=>!door(z)
 add(side,strip(['keel','low'],all),dark);add(side,strip(['low','sill'],all),trim)
 add(side,strip(['sill','edge'],shut),paint);add(side,strip(['edge','belt'],shut),paint)
 // The bonnet and boot are paint, the cabin is glass between them.
 const cabin=z=>z>-1.12&&z<1.55
 add(side,strip(['belt','glass'],z=>!cabin(z)),paint);add(side,strip(['belt','glass'],z=>cabin(z)&&!door(z)),pane)
 add(side,strip(['glass','top'],z=>!cabin(z)||z>.5),paint);add(side,strip(['glass','top'],z=>cabin(z)&&z<=.5),pane)
 // Door: the same strips, hung on a hinge by the windscreen.
 const hinge=new T.Group(),leaf=new T.Group();hinge.position.set(.93*1,.56,HINGE);leaf.position.copy(hinge.position).negate();hinge.add(leaf);side.add(hinge)
 add(leaf,strip(['sill','edge'],door),paint);add(leaf,strip(['edge','belt'],door),paint);add(leaf,strip(['belt','glass'],door),pane)
 const inner=strip(['sill','belt'],door);const m=add(leaf,inner,dark);m.position.x=-.045
 const b=section(REAR-.1)
 for(const [p,q] of [['sill','edge'],['edge','belt'],['belt','glass']]){
 const at=b[p],to=b[q],len=Math.hypot(to[0]-at[0],to[1]-at[1]);bar(leaf,trim,(at[0]+to[0])/2-.015,(at[1]+to[1])/2,REAR-.03,.035,len+.02,.05,0,0,-Math.atan2(to[0]-at[0],to[1]-at[1]))
 }
 bar(leaf,cyan,.955,.335,-.14,.012,.012,1.42);bar(leaf,amber,.9,.42,REAR-.004,.05,.018,.01);bar(leaf,trim,.90,.62,.36,.05,.03,.2)
 doors.push(hinge)
 // Sill light, hover pads and their rings, air intakes, lamps
 bar(side,trim,.86,.27,-.14,.16,.09,1.54);bar(side,cyan,.93,.325,-.14,.012,.012,1.3)
 for(const z of [-AXLE,AXLE]){
 add(side,new T.CylinderGeometry(.33,.36,.2,28),trim,.78,.26,z,0,0,-.12);add(side,new T.CylinderGeometry(.24,.2,.05,28),dark,.79,.145,z,0,0,-.12)
 add(side,new T.TorusGeometry(.27,.016,8,32).rotateX(Math.PI/2),cyan,.79,.155,z,0,0,-.12)
 bar(side,trim,.965,.40,z,.05,.12,.62)
 }
 for(let i=0;i<5;i++)bar(side,dark,.90-.01*i,.56,1.0+i*.13,.09,.09,.045,0,.5,0)
 bar(side,white,.42,.475,-2.318,.5,.022,.03,0,.16,0);bar(side,white,.60,.42,-2.26,.18,.05,.03,0,.3,0)
 bar(side,red,.40,.66,2.345,.62,.028,.03,0,-.1,0);bar(side,red,.67,.58,2.30,.1,.09,.03,0,-.3,0)
 add(side,new T.CylinderGeometry(.1,.13,.22,18).rotateX(Math.PI/2),trim,.36,.36,2.32);add(side,new T.CylinderGeometry(.075,.075,.02,18).rotateX(Math.PI/2),lit(0x7fe8ff,1.1),.36,.36,2.40)
 // Tail fins
 bar(side,paint,.72,.88,1.95,.035,.26,.62,-.32,0,-.22);bar(side,red,.755,1.0,2.18,.02,.03,.16,-.32,0,-.22)
 }
 // Seams across bonnet and boot
 for(const z of [-1.2,-2.05,1.62]){const s=section(z);bar(car,dark,0,s.top[1]+.001,z,s.belt[0]*1.7,.012,.012)}
 // Cabin: tub, two seats, dash with its screens, the yoke
 bar(car,dark,0,.25,-.1,1.5,.05,2.0);bar(car,dark,0,.45,.92,1.4,.5,.1)
 for(const s of [-1,1]){bar(car,leather,s*.40,.33,.20,.46,.14,.52,.12);bar(car,leather,s*.40,.62,.52,.44,.62,.13,.24);bar(car,leather,s*.40,.93,.60,.24,.15,.09,.24)}
 bar(car,dark,0,.60,-.80,1.42,.2,.34,.2);bar(car,trim,0,.42,-.1,.16,.2,1.0)
 for(const [x,w,c] of [[-.42,.44,cyan],[.05,.22,amber],[.42,.36,cyan]])bar(car,c,x,.69,-.655,w,.012,.008,-.3)
 const dash=screenOf();for(const x of [-.42,.42])add(car,new T.PlaneGeometry(.42,.12),new T.MeshBasicMaterial({map:dash}),x,.63,-.632,-.3)
 add(car,new T.TorusGeometry(.13,.014,8,24,Math.PI*1.4),trim,-.40,.66,-.50,-.5,0,-.63)
 const lights=[glow(car,0,.44,-2.75,2.6,.42,0xc8f2ff),glow(car,0,.62,2.62,2.6,.5,0xff2412)]
 const wash=[];for(const s of [-1,1])for(const z of [-AXLE,AXLE])wash.push(glow(car,s*.8,.08,z,1.5,.8,0x59dfff))
 const cabinLight=new T.PointLight(0xffd9b0,.7,3.4);cabinLight.position.set(-.5,1.1,-.1);car.add(cabinLight)
 // open: 0 to 1, driver's side first; power: how hard the pads are working
 car.pose=(open,power=1)=>{
 doors.forEach((h,i)=>{const k=T.MathUtils.clamp(open*1.18-(i?.18:0),0,1),e=k*k*(3-2*k);h.rotation.set(-1.18*e,0,-.16*Math.sin(e*Math.PI*.5))})
 for(const w of wash)w.material.opacity=.12+.55*power
 lights[0].material.opacity=.2+.06*power;cabinLight.intensity=.5+4.2*Math.min(1,open*2)
 }
 car.pose(0);car.lights=lights
 return car
}
function screenOf(){
 const c=document.createElement('canvas');c.width=256;c.height=72;const g=c.getContext('2d')
 g.fillStyle='#03090d';g.fillRect(0,0,256,72);g.strokeStyle='#4fdcf0';g.lineWidth=2
 for(let i=0;i<9;i++){g.globalAlpha=.25+.07*i;g.beginPath();g.moveTo(128,20);g.lineTo(i*32,72);g.stroke()}
 g.globalAlpha=1;g.fillStyle='#8ff4ff';g.font='bold 15px monospace';g.fillText('ALT 0412',8,18);g.fillText('SANEI 2.1',164,18);g.beginPath();for(let x=0;x<256;x+=6)g.lineTo(x,48+8*Math.sin(x*.07));g.stroke()
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
