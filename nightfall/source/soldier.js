import * as T from 'three'
import {scene,glow,V} from './city'
import {parts} from './detail'
import suitURL from '../assets/armor-C_lh4ezo.webp'
import faceURL from '../assets/faces-DUn-uiy5.webp'

function material(url,brightness){
 const map=new T.TextureLoader().load(url)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,color:new T.Color().setScalar(brightness),emissiveMap:map,emissive:0x727272,roughness:.63,metalness:.08,side:T.DoubleSide})
}
const armor=material(suitURL,1.24),skin=material(faceURL,1.04)
const black=0x12151b,steel=0x5b656e,silver=0xabb0ae,scarlet=0xff2208
const group=(parent,x,y,z)=>{
 const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}

// Extrude an anatomical profile. Each ring stores height, half-width,
// depth, and the corresponding centre/width of its texture sample.
function profile(parent,rings,face=-1){
 const pos=[],uv=[],color=[],idx=[]
 const head=face>=0,N=head?64:20
 for(let row=0;row<rings.length;row++){
 const [y,w,d,u,v,span,z=0,x=0]=rings[row]
 for(let j=0;j<=N;j++){
 const a=Math.PI*2*j/N,s=Math.sin(a),f=Math.cos(a),front=f>0
 const X=w*s
 let Z=d*f
 if(head&&front){
 const bump=(cx,cy,sx,sy)=>Math.exp(-(((Math.abs(X)-cx)/sx)**2+((y-cy)/sy)**2))
 Z=d*Math.pow(f,.68)+f*(.027*bump(0,-.011,.015,.024)+.012*bump(0,.01,.011,.042)-.009*bump(.036,.019,.021,.014)+.006*bump(.038,.035,.034,.01)+.009*bump(0,-.045,.04,.016)+.009*bump(0,-.075,.03,.019))
 }
 pos.push(X+x,y,Z+z)
 if(head){
 const tx=front?u+s*span:312+s*124
 uv.push(((face%2)*627+tx)/1254,1-(Math.floor(face/2)*627+(front?v:6+Math.abs(f)*9))/1254)
 }else uv.push((front?u+s*span:512+92*s)/1024,1-(front?v:475+50*f)/1536)
 const brightness=front?.58+.42*Math.min(1,f*2):.46
 color.push(brightness,brightness,brightness)
 if(row&&j){
 const k=row*(N+1)+j
 idx.push(k-N-2,k-1,k,k-N-2,k,k-N-1)
 }
 }
 }
 const geo=new T.BufferGeometry()
 for(let [key,data,size] of [['position',pos,3],['uv',uv,2],['color',color,3]])geo.setAttribute(key,new T.Float32BufferAttribute(data,size))
 geo.setIndex(idx);geo.computeVertexNormals()
 const mat=head?skin:armor;mat.vertexColors=true
 const mesh=new T.Mesh(geo,mat);parent.add(mesh);return mesh
}
function headModel(body,type){
 const head=group(body,0,.727,.047)
 const rows=[[.14,.001,.01,4,5,-.024],[.135,.046,.066,6,133,-.022],[.116,.075,.097,8,193,-.022],[.092,.087,.109,30,212,-.017],[.054,.091,.115,147,222,-.013],[.02,.087,.112,253,218,-.009],[-.01,.084,.109,345,211,-.008],[-.043,.074,.097,448,191,.001],[-.073,.056,.078,540,147,.013],[-.091,.035,.048,583,94,.038],[-.096,.002,.01,593,12,.062]]
 const rings=[]
 for(let i=0;i<rows.length-1;i++){
 for(let k=0;k<5;k++){
 const [y,w,d,v,span,z]=rows[i].map((a,j)=>T.MathUtils.lerp(a,rows[i+1][j],k/5))
 rings.push([y,w,d,315,v*(type===1?1.02:1),span,z])
 }
 }
 profile(head,rings,type)
 const eyeX=[.042,.04,.047,.046][type]
 const eyeY=[.02,.017,.024,.02][type]
 parts(head,(b,l,c)=>{
 for(let s of [-1,1]){
 b(.088*s,.003,0,.025,.058,.044,black)
 b(.097*s,.009,.009,.012,.037,.034,steel)
 b(.098*s,.009,.028,.008,.018,.006,scarlet,0,true)
 c([[.093*s,.002,-.01],[.104*s,-.052,-.044],[.072*s,-.132,-.065],[.052*s,-.138,-.025]],.006,black)
 c([[.092*s,.003,-.018],[.115*s,-.046,-.062],[.079*s,-.119,-.081],[.061*s,-.158,-.062]],.003,steel)
 }
 l(eyeX,eyeY,.092,.017,.008,black)
 l(eyeX,eyeY,.098,.012,.006,scarlet,true)
 l(eyeX,eyeY,.102,.005,.003,0xffe5b2,true)
 c([[.078,.031,.052],[.09,.006,.035],[.081,-.033,.031],[.056,-.071,.049]],.005,steel)
 })
 const aura=glow(head,eyeX,eyeY,.109,.075,.061,scarlet)
 return {head,aura}
}
function limbs(g,body,s){
 const at=(a)=>s===1?a:1024-a
 const thigh=group(g,s*.114,.946,0)
 profile(thigh,[[.125,.084,.111,at(605),660,61],[.044,.118,.134,at(603),747,77],[-.12,.117,.12,at(615),867,81],[-.23,.103,.114,at(620),945,65],[-.36,.082,.09,at(623),1015,54],[-.423,.073,.077,at(626),1056,49]])
 const shin=group(thigh,0,-.402,0)
 profile(shin,[[.081,.069,.071,at(627),996,44],[.014,.086,.102,at(630),1055,53],[-.059,.079,.086,at(631),1119,45],[-.17,.081,.083,at(648),1207,50,-.019],[-.302,.061,.068,at(645),1330,38],[-.393,.066,.088,at(649),1402,36,.01],[-.462,.074,.143,at(668),1461,41,.059],[-.531,.077,.151,at(671),1506,41,.061],[-.538,.002,.002,at(671),1510,1,.06]])
 const arm=group(body,s*.239,.507,0)
 arm.rotation.x=-.43
 profile(arm,[[.093,.012,.022,at(683),291,13],[.058,.079,.099,at(689),316,31],[-.019,.105,.118,at(692),363,49],[-.116,.081,.098,at(705),414,37],[-.226,.075,.077,at(727),457,31],[-.303,.064,.065,at(749),505,28]])
 const fore=group(arm,0,-.282,0)
 const end=new V(s===1?.006:-.12,.292,s===1?.493:.276)
 const v=end.sub(arm.position).sub(new V(0,-.282,0).applyQuaternion(arm.quaternion))
 const length=v.length()
 fore.quaternion.setFromUnitVectors(new V(0,-1,0),v.normalize().applyQuaternion(arm.quaternion.clone().invert()))
 profile(fore,[[.048,.052,.054,at(749),495,25],[-.026,.074,.077,at(762),540,30],[-length*.46,.069,.066,at(792),602,28],[-length*.81,.051,.049,at(814),660,22],[-length,.048,.05,at(829),693,19]])
 parts(fore,(b,l,c)=>{
 for(let k of [-1,1])c([[.055*k,0,.024],[.064*k,-length*.4,.041],[.039*k,-length*.87,.036]],.008,k>0?steel:black)
 b(0,-length,0,.106,.125,.12,black)
 for(let j=0;j<4;j++)b(0,-length+.042-j*.025,.056,.098,.021,.028,steel)
 })
 return {thigh,shin,s}
}
export const posts=[[-1.62,6],[2.13,2],[.1,-3],[2,-13],[4,-19],[-2,-24],[-3,-32],[1.7,-37.6]]
export function soldier(i){
 const g=group(scene,0,0,0),body=group(g,0,.94,0)
 const type=[0,1,3,2,3,1,2,0][i]
 g.scale.setScalar([1.02,.965,1,1.045][type])
 profile(body,[[.665,.071,.075,512,204,47],[.61,.116,.094,512,242,65],[.565,.169,.113,512,265,111],[.499,.222,.139,512,303,141],[.372,.221,.166,512,401,146],[.264,.196,.146,512,480,137],[.143,.17,.119,512,557,118],[.1,.179,.135,512,601,128],[.032,.196,.133,512,653,135],[-.077,.183,.124,512,732,124],[-.126,.088,.078,512,763,62]])
 const {head,aura}=headModel(body,type)
 const legs=[-1,1].map(s=>limbs(g,body,s))
 parts(body,(b,l,c)=>{
 for(let s of [-1,1]){
 b(.19*s,.065,0,.084,.117,.172,black)
 b(.191*s,.081,.091,.07,.046,.017,steel)
 b(.198*s,.528,.088,.062,.027,.069,black)
 b(.204*s,.526,.127,.031,.008,.011,scarlet,0,true)
 c([[s*.12,.608,-.04],[s*.2,.574,-.094],[s*.215,.368,-.146],[s*.149,.108,-.141]],.011,black)
 b(.139*s,.298,-.15,.063,.411,.073,steel)
 }
 b(0,.321,-.159,.248,.408,.107,black)
 for(let j=0;j<9;j++){
 b(0,.165+j*.041,-.215,.102,.032,.026,steel)
 b(0,.165+j*.041,-.231,.051,.005,.004,scarlet,0,true)
 }
 // Fictional security pulse projector, carried across the chest.
 b(-.089,.362,.299,.122,.143,.425,black)
 b(-.089,.392,.494,.114,.102,.304,steel)
 b(-.089,.382,.641,.13,.113,.074,black)
 b(-.089,.454,.362,.075,.058,.128,black)
 l(-.089,.384,.683,.093,.025,steel)
 l(-.089,.384,.699,.069,.016,black)
 l(-.089,.384,.71,.035,.01,scarlet,true)
 for(let j=0;j<7;j++)b(-.089,.411,.421+j*.028,.13,.079,.014,black)
 b(-.089,.268,.375,.079,.188,.087,black)
 b(-.089,.359,.594,.132,.009,.099,0xff5412,0,true)
 })
 const pulse=glow(body,-.089,.384,.731,.2,.2,scarlet)
 const shadow=new T.Mesh(new T.CircleGeometry(.385,20),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.5}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.036;g.add(shadow)
 return {g,body,head,p:g.position,legs,pulse,aura,phase:i}
}
export function animate(e,dt,travel,t){
 const {damp,smoothstep}=T.MathUtils
 const {sin,cos}=Math
 if(e.down){
 e.down=Math.min(1,e.down+dt*1.26)
 const bend=smoothstep(e.down,0,.48),fall=smoothstep(e.down,.23,.93)
 e.aura.visible=e.pulse.visible=false
 for(const {thigh,shin,s} of e.legs){
 thigh.rotation.x=-bend*(1.18+.19*s)+.85*fall
 shin.rotation.x=1.86*bend-1.42*fall
 }
 e.body.rotation.x=.47*bend-.69*fall
 e.head.rotation.x=.39*bend
 e.body.position.y=.94-.36*bend+.27*fall
 e.g.rotation.x=-1.39*fall
 e.p.y=.092*fall
 return
 }
 e.phase+=travel*4.25
 e.weight=damp(e.weight,Math.min(1,travel/dt/1.12),12,dt)
 const w=e.weight,beat=sin(e.phase),rise=cos(e.phase*2)
 // Two-link solve for each leg. Stance follows distance travelled.
 const hipHeight=.929-.026*w*rise
 for(const {thigh,shin,s} of e.legs){
 const reach=s*(.072*(1-w)+.196*beat*w)
 const lift=.098*w*Math.max(0,s*cos(e.phase))**2
 const y=hipHeight-.107-lift
 const knee=Math.acos(T.MathUtils.clamp((y*y+reach*reach-.402**2-.433**2)/(2*.402*.433),-1,1))
 thigh.rotation.x=-Math.atan2(reach,y)-Math.atan2(.433*sin(knee),.402+.433*cos(knee))
 shin.rotation.x=knee
 thigh.position.y=.946+hipHeight-.929
 }
 const flinch=Math.max(0,e.flinch/.16)
 const pulse=e.timer>3.24?(e.timer-3.24)/.21:0
 e.body.position.y=hipHeight+.006*sin(t*2.7)
 e.body.position.x=.027*beat*w
 e.body.rotation.y=.078*w*cos(e.phase)+.026*sin(t*1.65+e.phase)+.176*flinch
 e.body.rotation.z=.029*beat*w+.12*flinch
 e.body.rotation.x=damp(e.body.rotation.x,e.alert?.038-.21*flinch-.09*pulse:.246,14,dt)
 e.head.rotation.y=damp(e.head.rotation.y,e.alert?-.7*e.body.rotation.y:.65*sin(t*1.1+e.phase),8,dt)
 e.head.rotation.x=-e.body.rotation.x+.052+.017*sin(t*2.5)+flinch*.13
 e.pulse.visible=e.alert&&(e.timer<.7||pulse>0)
 e.pulse.scale.setScalar(pulse?1.37*pulse:.15+.5*Math.max(0,1-e.timer/.7))
 e.flinch-=dt
 e.aura.scale.setScalar(e.timer<.57?.16:.069)
}
