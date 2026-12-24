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
// Grazing light traces the outer edge of the suit in dark areas.
armor.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=vec3(.10,.23,.33)*edge;
 #include <opaque_fragment>`)
}
armor.bumpMap=armor.map;armor.bumpScale=.0014
skin.bumpMap=skin.map;skin.bumpScale=.00018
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
 // Offset optic, temple harness and segmented respirator.
 parts(head,(b,l,c)=>{
 l(eyeX,eyeY,.104,.042,.007,black)
 l(eyeX,eyeY,.109,.034,.005,silver)
 l(eyeX,eyeY,.113,.028,.005,black)
 l(eyeX,eyeY,.116,.018,.004,scarlet,true)
 l(eyeX,eyeY,.12,.006,.003,0xffe5b2,true)
 for(let s of [-1,1]){
 c([[.094*s,.017,.016],[.08*s,.057,.042],[.059*s,.081,.062]],.005,black)
 for(let j=0;j<3;j++)b(s*.094,.027-j*.012,.032,.018,.005,.012,j===1?scarlet:silver,0,j===1)
 c([[s*.104,-.01,-.026],[s*.118,-.108,-.005],[s*.086,-.146,.064]],.007,black)
 if(type===1||type===3){
 b(s*.037,-.056,.096,.071,.075,.045,black,s*.37)
 l(s*.057,-.055,.121,.047,.015,steel)
 l(s*.057,-.055,.132,.036,.008,black)
 for(let k=-1;k<=1;k++)b(s*.057,-.055+k*.008,.138,.028,.003,.003,silver)
 }
 }
 if(type===1||type===3){
 b(0,-.044,.119,.054,.065,.038,steel)
 for(let j=0;j<5;j++)b(0,-.025-j*.01,.139,.045-j*.004,.006,.006,black)
 }
 if(type!==3){
 // Tactical goggles with red night lenses.
 b(0,.031,.092,.172,.022,.03,black)
 for(const s of [-1,1]){l(s*.032,.031,.108,.021,.012,black);l(s*.032,.031,.115,.016,.004,scarlet,true)}
 }
 if(type===3){
 b(0,.03,.097,.169,.05,.024,black)
 b(0,.023,.112,.145,.006,.004,scarlet,0,true)
 }
 })
 const aura=glow(head,0,.031,.13,.24,.1,scarlet)
 return {head,aura}
}
function limbs(g,body,s,type){
 const at=(a)=>s===1?a:1024-a
 const thigh=group(g,s*.114,.946,0)
 profile(thigh,[[.125,.084,.111,at(605),660,61],[.044,.118,.134,at(603),747,77],[-.12,.117,.12,at(615),867,81],[-.23,.103,.114,at(620),945,65],[-.36,.082,.09,at(623),1015,54],[-.423,.073,.077,at(626),1056,49]])
 const shin=group(thigh,0,-.402,0)
 profile(shin,[[.081,.069,.071,at(627),996,44],[.014,.086,.102,at(630),1055,53],[-.059,.079,.086,at(631),1119,45],[-.17,.081,.083,at(648),1207,50,-.019],[-.302,.061,.068,at(645),1330,38],[-.393,.066,.088,at(649),1402,36,.01],[-.462,.074,.143,at(668),1461,41,.059],[-.531,.077,.151,at(671),1506,41,.061],[-.538,.002,.002,at(671),1510,1,.06]])
 const arm=group(body,s*.239,.507,0)
 arm.rotation.x=-.43
 profile(arm,[[.093,.012,.022,at(683),291,13],[.058,.079,.099,at(689),316,31],[-.019,.105,.118,at(692),363,49],[-.116,.081,.098,at(705),414,37],[-.226,.075,.077,at(727),457,31],[-.303,.064,.065,at(749),505,28]])
 const enamel=[0x7d8992,0xe5ded0,0x998875,0x882b22][type]
 parts(arm,(b,l,c)=>{
 // Layered shoulder shell with recessed ID lights.
 b(.011*s,.029,0,.167,.063,.19,enamel,-s*.32)
 b(.076*s,-.017,0,.07,.102,.168,enamel,-s*.51)
 b(.009*s,.062,0,.111,.018,.148,steel,-s*.32)
 b(.056*s,-.037,.036,.095,.102,.145,black,-s*.28)
 b(.037*s,-.018,.111,.088,.052,.014,enamel,-s*.32)
 for(let j=0;j<=type;j++)b(s*(.012+j*.016),-.008-j*.005,.122,.007,.026,.005,black,-s*.32)
 for(let k=0;k<3;k++)b(s*.083,-.083-k*.021,.033,.03,.013,.089,steel)
 c([[.058*s,.047,.073],[.103*s,-.024,.065],[.094*s,-.132,.042],[.068*s,-.235,.015]],.009,black)
 })
 parts(shin,(b,l,c)=>{
 b(0,0,.087,.119,.132,.036,black)
 b(0,.016,.108,.092,.074,.017,enamel)
 for(let k=0;k<3;k++)b(0,-.057-.038*k,.085-.008*k,.11-k*.009,.031,.025,steel)
 c([[s*.073,.02,.013],[s*.085,-.129,.03],[s*.059,-.334,.015]],.012,silver)
 })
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
 return {thigh,shin,arm,s}
}
export const posts=[[-1.62,6],[2.13,2],[.1,-3],[2,-13],[4,-19],[-2,-24],[-3,-32],[1.7,-37.6]]
export function soldier(i){
 const g=group(scene,0,0,0),body=group(g,0,.94,0)
 const type=[0,1,3,2,3,1,2,0][i]
 g.scale.setScalar([1.02,.965,1,1.045][type])
 profile(body,[[.665,.071,.075,512,204,47],[.61,.116,.094,512,242,65],[.565,.169,.113,512,265,111],[.499,.222,.139,512,303,141],[.372,.221,.166,512,401,146],[.264,.196,.146,512,480,137],[.143,.17,.119,512,557,118],[.1,.179,.135,512,601,128],[.032,.196,.133,512,653,135],[-.077,.183,.124,512,732,124],[-.126,.088,.078,512,763,62]])
 const {head,aura}=headModel(body,type)
 const legs=[-1,1].map(s=>limbs(g,body,s,type))
 parts(body,(b,l,c)=>{
 for(let s of [-1,1]){
 for(let i=0;i<4;i++){
 b(.106*s,.485-i*.043,.122+i*.009,.112,.036,.035,i%2?0x353c43:0x454f56,s*.21)
 b(.144*s,.496-i*.043,.155+i*.009,.014,.01,.006,silver)
 }
 b(.148*s,.49,.154,.049,.105,.021,black,-.25*s)
 b(.148*s,.495,.167,.035,.04,.009,steel,-.25*s)
 for(let j=0;j<3;j++)b(.148*s,.49+j*.009,.174,.026,.004,.004,scarlet,0,true)
 c([[s*.065,.608,.025],[s*.131,.56,.117],[s*.13,.469,.166],[s*.178,.301,.102]],.012,black)
 for(let j=0;j<2;j++){
 b(s*(.044+.081*j),.13,.133,.074,.13,.059,black)
 b(s*(.044+.081*j),.164,.166,.068,.041,.017,steel)
 }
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
 // Field gear: chest reactor, antenna, shoulder lamp, grenades, cables and a
 // dash pack. Each of the four outfits carries its own colour and extras.
 const mark=[0x3fd0ff,0xffb03a,0xff3b2a,0xb98cff][type]
 parts(body,(b,l,c)=>{
 l(.092,.395,.188,.088,.02,black);l(.092,.395,.199,.066,.012,steel);l(.092,.395,.206,.047,.008,mark,true);l(.092,.395,.211,.018,.005,0xffffff,true)
 for(let k=0;k<6;k++){const a=k*Math.PI/3;b(.092+Math.cos(a)*.058,.395+Math.sin(a)*.058,.207,.012,.02,.008,silver,a)}
 for(let s of [-1,1]){
 b(s*.115,.43,-.226,.075,.2,.075,0x20262c);l(s*.115,.335,-.262,.062,.03,black);l(s*.115,.335,-.279,.042,.008,mark,true)
 for(let k=0;k<4;k++)b(s*.115,.4+k*.03,-.266,.058,.009,.012,steel)
 b(s*.062,.585,.108,.028,.012,.02,mark,s*.5,true)
 for(let k=0;k<3;k++)b(s*(.076+k*.036),.232,.158,.026,.05,.03,k%2?0x3b4031:0x2c3138)
 c([[s*.05,.36,-.22],[s*.15,.29,-.2],[s*.2,.2,-.05],[s*.17,.12,.1]],.009,type===2?0x7d1f16:0x3a4148)
 }
 b(0,.52,.17,.16,.018,.02,steel);b(0,.045,.13,.09,.06,.05,steel);b(0,.045,.158,.05,.012,.006,mark,0,true)
 c([[-.13,.57,-.19],[-.15,.78,-.22],[-.152,1.02,-.25]],.0055,black);l(-.152,1.025,-.25,.011,.011,mark,true)
 if(type===0||type===3){b(.205,.615,.045,.05,.045,.1,black);l(.205,.615,.1,.036,.012,steel);l(.205,.615,.107,.026,.006,0xfff2d0,true)}
 if(type===1||type===2){
 // Folded blade across the back
 b(.02,.46,-.29,.5,.034,.014,silver,.82);b(.02,.448,-.293,.48,.008,.012,mark,.82,true);b(-.19,.24,-.29,.14,.045,.03,black,.82)
 }
 for(let k=0;k<4;k++)b(-.2+.012*k,.36-k*.045,.05,.05,.03,.13,k%2?steel:0x2c343b)
 })
 for(const {thigh,shin,arm,s} of legs){
 parts(thigh,(b,l)=>{
 b(s*.112,-.16,.0,.045,.17,.1,black);b(s*.124,-.1,.02,.035,.09,.05,steel);b(s*.137,-.2,0,.01,.012,.06,mark,0,true)
 for(let k=0;k<3;k++)b(0,-.13-k*.05,.118-k*.007,.1-k*.01,.036,.02,k===1?steel:0x39424a)
 b(-s*.02,-.265,.1,.12,.02,.02,black)
 })
 parts(shin,(b,l)=>{
 b(0,.016,.122,.05,.012,.006,mark,0,true);b(s*.074,-.2,-.01,.02,.18,.05,steel);b(s*.084,-.2,-.01,.006,.11,.012,mark,0,true)
 b(0,-.2,-.078,.05,.2,.03,black);for(let k=0;k<3;k++)b(0,-.13-k*.05,-.097,.034,.012,.014,silver)
 })
 parts(arm,(b,l)=>{b(s*.094,.012,.062,.012,.05,.012,mark,0,true);b(s*.088,-.17,0,.02,.1,.07,0x2f373e);for(let k=0;k<3;k++)b(s*.1,-.14-k*.026,0,.006,.01,.05,steel)})
 }
 const pulse=glow(body,-.089,.384,.731,.2,.2,scarlet)
 const shadow=new T.Mesh(new T.CircleGeometry(.385,20),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.5}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.036;g.add(shadow)
 return {g,body,head,p:g.position,legs,pulse,aura,phase:i}
}
export function animate(e,dt,travel,t){
 const {damp,smoothstep}=T.MathUtils
 const {sin,cos}=Math
 if(e.stun>0&&!e.down){
 // Current runs through him: knees buckle, arms drop, everything twitches.
 const k=Math.min(1,e.stun*3),j=()=>(Math.random()-.5)*.11*k
 e.body.position.y=.94-.2*k;e.body.rotation.set(.52*k+j(),j(),j());e.head.rotation.set(.4*k+j(),j()*2,j())
 for(const {thigh,shin,arm,s} of e.legs){thigh.rotation.x=-.85*k+j();thigh.position.y=.946-.2*k;shin.rotation.x=1.35*k;arm.rotation.x=-.43+.3*k+j();arm.rotation.z=s*.2*k+j()}
 e.pulse.visible=false;return
 }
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
 e.phase+=travel*4.88
 e.weight=damp(e.weight,Math.min(1,travel/dt/1.12),12,dt)
 const w=e.weight,beat=sin(e.phase),rise=cos(e.phase*2)
 // Two-link solve for each leg. Stance follows distance travelled.
 const hipHeight=.921-.043*w*rise-e.duck-.049*e.burst
 for(const {thigh,shin,arm,s} of e.legs){
 const side=e.lean
 thigh.rotation.z=.058*s+side*.21*s*beat*w
 arm.rotation.z=.066*s+.072*side+.082*s*e.burst
 arm.rotation.x=-.43+.074*w*beat-.18*Math.max(0,e.flinch/.16)
 const reach=s*(.072*(1-w)+.245*beat*w*(1-.64*Math.abs(side)))
 const lift=(.127+.04*e.burst)*w*Math.max(0,s*cos(e.phase))**2
 const y=hipHeight-.107-lift
 const knee=Math.acos(T.MathUtils.clamp((y*y+reach*reach-.402**2-.433**2)/(2*.402*.433),-1,1))
 thigh.rotation.x=-Math.atan2(reach,y)-Math.atan2(.433*sin(knee),.402+.433*cos(knee))
 shin.rotation.x=knee
 thigh.position.y=.946+hipHeight-.929
 }
 const flinch=Math.max(0,e.flinch/.16)
 const pulse=e.timer>3.24?(e.timer-3.24)/.21:0
 e.body.position.y=hipHeight+.013*sin(t*3.1+e.seed)
 e.body.position.x=.052*beat*w+.067*e.lean
 e.body.rotation.y=.126*w*cos(e.phase)+.074*sin(t*2.1+e.phase)+.39*flinch+.16*e.lean
 e.body.rotation.z=.071*beat*w+.26*flinch-.22*e.lean
 e.body.rotation.x=damp(e.body.rotation.x,e.alert?.032+.18*e.burst-.4*flinch-.19*pulse:.19+.083*sin(t*2.6+e.seed),14,dt)
 e.head.rotation.y=damp(e.head.rotation.y,e.alert?-.7*e.body.rotation.y:.65*sin(t*1.1+e.phase),8,dt)
 e.head.rotation.z=.14*e.lean+.072*sin(t*4+e.seed)
 e.head.rotation.x=-e.body.rotation.x+.052+.017*sin(t*2.5)+flinch*.13
 e.pulse.visible=e.alert&&(e.timer<.7||pulse>0)
 e.pulse.scale.setScalar(pulse?1.37*pulse:.15+.5*Math.max(0,1-e.timer/.7))
 if(e.strike>0){
 // Overhead blow: both arms go up, then slam down.
 const up=smoothstep(.5-e.strike,0,.24),down=smoothstep(.5-e.strike,.28,.38)
 for(const {arm,s} of e.legs){arm.rotation.x=-.43-1.9*up+2.1*down;arm.rotation.z=.066*s+.3*s*up}
 e.body.rotation.x+=-.3*up+.75*down;e.body.rotation.y*=.3
 }
 e.flinch-=dt
 e.aura.scale.setScalar(e.timer<.57?.16:.069)
}
