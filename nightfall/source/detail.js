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
function parts(parent,draw){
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
const uniforms=new Map()
export function augment(body,i){
 const type=i%3
 if(!uniforms.has(type)){
 const group=new T.Group()
 parts(group,(b,l,cable)=>{
 const trim=[0xa33d25,0x958672,0x566673][type]
 // Segmented cranial shell, recessed optical cluster and jaw actuator.
 b(0,.866,.203,.286,.041,.082,black)
 for(let s of [-1,1]){
 b(s*.086,.907,.183,.128,.076,.061,gunmetal,-s*.18)
 b(s*.077,.866,.249,.146,.024,.027,alloy,s*.135)
 b(s*.112,.766,.205,.077,.123,.068,gunmetal,-s*.37)
 b(s*.079,.707,.244,.038,.088,.047,black,-s*.56)
 l(s*.116,.744,.247,.047,.026,alloy)
 l(s*.116,.744,.262,.028,.013,black)
 l(s*.116,.744,.272,.012,.006,red,true)
 for(let k=0;k<3;k++){
 b(s*(.068+k*.026),.899,.221,.012,.052,.01,black,-s*.14)
 b(s*.159,.814-k*.032,.134,.051,.016,.11,black)
 }
 b(s*.173,.835,.095,.05,.082,.075,trim)
 cable([[s*.123,.744,.229],[s*.158,.663,.224],[s*.211,.63,.106],[s*.197,.52,-.18]],.019,black)
 cable([[s*.11,.714,.235],[s*.152,.628,.21],[s*.182,.604,.117],[s*.184,.49,-.18]],.008,trim)
 cable([[s*.172,.84,.085],[s*.213,.805,.023],[s*.215,.698,-.13],[s*.168,.52,-.245]],.012,alloy)
 // Shoulder laminate, floating collar and segmented forearm servos.
 b(s*.306,.581,.095,.217,.082,.175,black,s*.24)
 b(s*.313,.573,.183,.157,.048,.019,trim,s*.24)
 b(s*.266,.554,.199,.054,.021,.011,red,s*.24,true)
 for(let j=0;j<3;j++){
 b(s*(.332+j*.022),.493+j*.005,.173,.012,.045,.011,bone,-.28)
 b(s*.303,.417-j*.043,.181+j*.016,.125,.024,.043,black,s*.14)
 }
 l(s*.305,.252,.235,.124,.066,black)
 l(s*.305,.252,.272,.087,.017,alloy)
 l(s*.305,.252,.285,.056,.013,gunmetal)
 l(s*.305,.252,.296,.019,.012,red,true)
 cable([[s*.33,.45,.113],[s*.382,.29,.188],[s*.335,.23,.311],[s*.212,.36,.453]],.012,trim)
 for(let k=0;k<4;k++){
 b(s*.17,.343+.032*k,.51,.117,.025,.034,gunmetal,-s*.07)
 b(s*.174,.343+.032*k,.531,.053,.018,.014,k===3?trim:alloy)
 }
 for(let k=0;k<5;k++){
 b(s*.21,.56-k*.054,.244,.069,.022,.018,black)
 l(s*.168,.55-k*.045,.263,.014,.011,alloy)
 }
 b(s*.107,.456,.267,.131,.042,.018,black,s*.2)
 b(s*.111,.466,.278,.102,.009,.007,trim,s*.2)
 for(let k=0;k<3;k++)b(s*.101,.37-k*.03,.263,.126,.013,.012,gunmetal,s*.1)
 cable([[s*.178,.315,.205],[s*.262,.238,.205],[s*.304,.02,.129],[s*.156,-.042,-.067]],.017,black)
 cable([[s*.156,.322,.208],[s*.249,.246,.226],[s*.278,.025,.16],[s*.189,-.026,-.027]],.009,trim)
 b(s*.123,.569,.27,.083,.012,.012,trim,s*.26)
 b(s*.144,.405,.268,.071,.07,.017,black,s*.2)
 for(let j=0;j<3;j++)b(s*.144,.42-j*.016,.28,.048,.006,.009,alloy,s*.2)
 b(s*.22,.133,.227,.072,.104,.055,gunmetal)
 b(s*.22,.14,.26,.05,.009,.008,amber,0,true)
 for(let k=0;k<4;k++)b(s*.118,.26+k*.072,-.334,.045,.036,.02,red,0,true)
 }
 const x=type===1?-.071:.071
 for(let [z,d,c,lit] of [[.252,.12,black],[.272,.098,alloy],[.283,.079,black],[.294,.059,red,true],[.301,.031,0xffd4ab,true]])
 l(x,.812,z,d,.018,c,lit)
 for(let k=0;k<4;k++)b(0,.756-k*.022,.268,.105,.011,.018,gunmetal)
 b(0,.954,.116,.041,.078,.112,trim)
 b(0,.91,.232,.032,.022,.012,red,0,true)
 if(type===2){
 b(-.162,.98,-.043,.027,.32,.029,black,.1)
 b(-.177,1.14,-.043,.023,.037,.024,red,0,true)
 }
 for(let k=0;k<5;k++){
 b((k-2)*.084,.204,.249,.068,.118,.015,gunmetal)
 b((k-2)*.084,.241,.265,.055,.017,.012,black)
 }
 })
 uniforms.set(type,group)
 }
 body.add(uniforms.get(type).clone())
 label(body,0,.548,.269,.198,.069,0,g=>{
 g.fillStyle='#e6e6df';g.font='bold 108px monospace';g.fillText('S-0'+(i+1),15,118)
 for(let j=0;j<34;j++)g.fillRect(18+j*13,139,3+j%7,31)
 })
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
