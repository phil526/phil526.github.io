import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {maps} from './city'

const inset=new RoundedBoxGeometry(1,1,1,1,.09)
const disc=new T.CylinderGeometry(.5,.5,1,14).rotateX(Math.PI/2).toNonIndexed()
const finish=new T.MeshStandardMaterial({vertexColors:true,metalness:.41,roughness:.44})
const bright=new T.MeshBasicMaterial({vertexColors:true})
const black=0x101318,gunmetal=0x303942,alloy=0x8e979d,bone=0xbcbbad,red=0xff2408,amber=0xff8a33
// Bake the small details into two draw calls per articulated section.
export function parts(parent,draw){
 const layers=[[],[]]
 function add(geo,c,lit=false){
 const rgb=new T.Color(c),attr=new Float32Array(geo.attributes.position.count*3)
 for(let j=0;j<attr.length;j+=3)rgb.toArray(attr,j)
 geo.setAttribute('color',new T.BufferAttribute(attr,3));layers[+lit].push(geo)
 }
 function plate(x,y,z,w,h,d,c,angle=0,lit=false){
 add(inset.clone().scale(w,h,d).rotateZ(angle).translate(x,y,z),c,lit)
 }
 function lens(x,y,z,r,d,c,lit=false){
 add(disc.clone().scale(r,r,d).translate(x,y,z),c,lit)
 }
 function wire(points,r,c,lit=false){
 const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
 add(new T.TubeGeometry(path,12,r,6).toNonIndexed(),c,lit)
 }
 draw(plate,lens,wire)
 layers.forEach((layer,i)=>{
 if(layer.length)parent.add(new T.Mesh(mergeGeometries(layer),i?bright:finish))
 })
}
function label(parent,x,y,z,w,h,angle,draw){
 const canvas=document.createElement('canvas')
 canvas.width=512;canvas.height=192
 const ctx=canvas.getContext('2d')
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 const surface=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:true}))
 surface.rotation.y=angle;surface.position.set(x,y,z);parent.add(surface)
 const paint=(...args)=>{ctx.clearRect(0,0,512,192);draw(ctx,...args);texture.needsUpdate=true}
 paint(18,false)
 return paint
}
export function dressRig(rig){
 rig.children.forEach(m=>{
 if(!m.material?.isMeshStandardMaterial)return
 m.material.map=maps[5];m.material.bumpMap=maps[5];m.material.bumpScale=.00048
 m.material.color.multiplyScalar(6.8);m.material.metalness=.42;m.material.roughness=.42
 })
 parts(rig,(b,l,wire)=>{
 for(let s of [-1,1]){
 b(s*.065,.026,.039,.014,.087,.212,black)
 b(s*.073,.03,.026,.009,.065,.176,gunmetal)
 b(s*.078,.003,.03,.003,.007,.143,0xba4b22)
 b(s*.072,.039,.135,.012,.059,.041,alloy)
 b(s*.072,.04,.137,.014,.044,.029,black)
 b(s*.062,.072,.11,.014,.013,.123,alloy)
 b(s*.045,.086,.106,.018,.019,.179,gunmetal)
 b(s*.064,.003,.206,.014,.09,.044,black)
 b(s*.052,.127,-.01,.009,.048,.008,alloy)
 b(s*.048,.155,-.012,.019,.021,.012,gunmetal)
 b(s*.05,.144,-.004,.007,.007,.005,amber,0,true)
 for(let j=0;j<3;j++){
 const y=.078-j*.046
 l(s*.056,y,.234,.014,.009,black)
 l(s*.056,y,.24,.0095,.004,alloy)
 b(s*.056,y,.243,.008,.0018,.002,black,.8*j)
 }
 for(let j=0;j<9;j++){
 b(s*.078,.06,-.056+j*.011,.003,.009,.006,black)
 b(s*.048,.098,.027+j*.016,.008,.002,.008,j%3===0?alloy:black)
 }
 wire([[s*.067,.016,.188],[s*.079,.015,.157],[s*.079,-.015,.101],[s*.073,-.024,-.052]],.004,0x9e4125)
 }
 b(0,.066,.23,.103,.007,.005,alloy)
 b(0,.038,.233,.096,.055,.007,0x080d0e)
 b(0,.002,.235,.089,.005,.005,0x994522)
 for(let k=0;k<5;k++)b(-.033+k*.015,-.023,.232,.008,.019,.002,0xb39f79,-.39)
 for(let k=0;k<4;k++){
 b(-.106,-.058,-.15+k*.034,.025,.049,.026,gunmetal,.23)
 b(-.119,-.051,-.15+k*.034,.008,.023,.02,alloy,.23)
 }
 })
 label(rig,-.079,.032,.022,.139,.049,-Math.PI/2,g=>{
 g.fillStyle='#f1e4cf';g.font='bold 77px monospace';g.fillText('KIRI  /  07',7,88)
 g.font='bold 48px monospace';g.fillText('三栄  039-177',8,156)
 })
 const paint=label(rig,0,.038,.237,.088,.046,0,(g,n,loading)=>{
 g.fillStyle='#081313';g.fillRect(0,0,512,192)
 g.fillStyle=n<5||loading?'#ff4a28':'#ffcf85';g.font='bold 158px monospace'
 g.fillText(loading?'--':String(n).padStart(2,'0'),12,142)
 g.font='bold 47px monospace';g.fillText(loading?'SYNC':'KIRI-07',218,69)
 for(let i=0;i<18;i++){
 g.fillStyle=i<n?'#ff802d':'#392d26'
 g.fillRect(221+14*i,93,9,47)
 }
 })
 let last
 return (n,loading)=>{
 const id=n+100*Number(loading)
 if(id!==last){paint(n,loading);last=id}
 }
}
