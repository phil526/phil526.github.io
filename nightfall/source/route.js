import * as T from 'three'

// The street is built in eight-metre bays. Both edges of each bay meet
// the next one at the same offset, including the road markings and shops.
const knots=[[34,0],[42,4],[50,14],[58,21],[74,21],[82,19],[90,11],[98,3],[106,0]]
export function roadX(z){
 for(let i=1;i<knots.length;i++){
 const [a,x]=knots[i-1],[b,y]=knots[i]
 if(z>=a&&z<=b)return x+(y-x)*(z-a)/(b-a)
 }
 return 0
}
// The street was laid out 14.7 m wide and is now a quarter wider. Every x written in the
// street files is an old one: the carriageway stretches, and everything from the kerb out
// moves aside whole. hold() keeps the parts of one object together.
const KERB=4.9
export const EXTRA=1.83
let held=null
export const wide=x=>held!==null?x+held:Math.abs(x)<KERB?x*(1+EXTRA/KERB):x+Math.sign(x)*EXTRA
export function hold(scene,x,build){
 const from=scene.children.length;held=wide(x)-x
 build();for(const o of scene.children.slice(from))o.userData.shift=held
 held=null
}
export function roadMatrix(x,y,z,w,h,d){
 const a=roadX(z-d/2),b=roadX(z+d/2)
 return new T.Matrix4().set(w,0,b-a,x+(a+b)*.5,0,h,0,y,0,0,d,z,0,0,0,1)
}
export function sections(z,d,add){
 let a=z-d/2
 for(const [b] of knots)if(b>a&&b<z+d/2){
 add((a+b)/2,b-a);a=b
 }
 add((a+z+d/2)/2,z+d/2-a)
}
export function placeStreet(scene){
 for(const o of scene.children){
 if(o.name==='wetRoad'||o.isGroup||o.isCamera)continue
 const aside=x=>o.userData.shift===undefined?wide(x):x+o.userData.shift
 if(o.isInstancedMesh){
 const m=new T.Matrix4()
 for(let i=0;i<o.count;i++){
 o.getMatrixAt(i,m);m.elements[12]=aside(m.elements[12])+roadX(m.elements[14]);o.setMatrixAt(i,m)
 }
 continue
 }
 const z=o.position.z
 if(!z&&o.geometry?.type==='TubeGeometry'){
 const pos=o.geometry.attributes.position
 for(let i=0;i<pos.count;i++)pos.setX(i,aside(pos.getX(i))+roadX(pos.getZ(i)))
 continue
 }
 o.position.x=aside(o.position.x)
 if(z<34||z>106)continue
 if(o.geometry?.type==='PlaneGeometry'){
 o.updateMatrix()
 const half=Math.abs(o.matrix.elements[2])*o.geometry.parameters.width/2
 if(half>.1){
 const a=roadX(z-half),b=roadX(z+half)
 o.matrix.elements[0]+=o.matrix.elements[2]*(b-a)/(2*half)
 o.matrix.elements[12]+=(a+b)*.5
 o.matrixAutoUpdate=false
 continue
 }
 }
 o.position.x+=roadX(z)
 }
}
export function waypoint(p){
 const z=p.z
 const next=Math.max(30,z-10)
 if(z>79)return [roadX(next),next,'Follow the market bend']
 if(z>56)return [roadX(next)-4.4,next,'Pass the cargo truck']
 return [roadX(next),next,'Follow the bend to Sanei']
}
