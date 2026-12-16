import {augment} from './detail'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {box,glow,scene,maps} from './city'
const shell=new RoundedBoxGeometry(1,1,1,2,.23),joint=new T.SphereGeometry(.5,12,9)
const armor=new T.MeshStandardMaterial({vertexColors:true,map:maps[5],bumpMap:maps[5],bumpScale:.0016,metalness:.32,roughness:.42})
const dark=0x13161b,metal=0x879190,cloth=0x353239,plate=0x41494c
function assembly(parent,x,y,z,draw){
 const parts=[]
 draw((x,y,z,w,h,d,c,tilt=0,roll=0,round=false)=>{
 const shape=round?joint.toNonIndexed():shell.clone()
 shape.scale(w,h,d);shape.rotateX(tilt);shape.rotateZ(roll);shape.translate(x,y,z)
 const colors=new Float32Array(shape.attributes.position.count*3),color=new T.Color(c).multiplyScalar(7.3)
 for(let j=0;j<colors.length;j+=3)color.toArray(colors,j)
 shape.setAttribute('color',new T.BufferAttribute(colors,3));parts.push(shape)
 })
 const m=new T.Mesh(mergeGeometries(parts),armor)
 m.position.set(x,y,z);parent.add(m);return m
}
export const posts=[[-1.25,12],[3,1],[-2,-4],[2,-13],[4,-19],[-2,-24],[-3,-32],[1.7,-37.6]]
export function soldier(i){
 const g=new T.Group();scene.add(g)
 const accent=i%2?0xab422b:0xddd5ba
 const body=assembly(g,0,.94,0,b=>{
 b(0,.25,0,.48,.65,.33,cloth)
 b(0,.44,.04,.56,.42,.37,dark)
 b(0,.45,.21,.38,.31,.09,plate,-.12)
 b(0,.44,-.21,.41,.52,.21,dark)
 for(let j=0;j<6;j++)b(0,.24+j*.066,-.33,.11,.048,.08,metal)
 for(let j=-2;j<=2;j++)b(j*.094,.19,.185,.085,.18,.111,dark)
 b(0,.045,0,.52,.094,.39,dark)
 b(0,.05,.21,.129,.081,.03,metal)
 b(0,.67,.015,.205,.2,.2,metal)
 b(0,.818,.044,.306,.36,.334,dark,0,0,true)
 b(0,.897,.034,.335,.226,.357,plate,0,0,true)
 b(0,.803,.182,.292,.108,.099,0x060808)
 b(0,.721,.183,.186,.117,.126,metal,.21)
 for(let j=-1;j<=1;j++)b(.044*j,.719,.247,.021,.08,.02,dark)
 for(const s of [-1,1]){
 b(.157*s,.8,.036,.078,.155,.154,metal)
 b(.307*s,.51,.015,.208,.231,.276,plate,0,.21*s)
 b(.329*s,.49,.153,.106,.052,.03,accent)
 b(.312*s,.363,.08,.164,.289,.158,metal,-.42)
 b(.306*s,.249,.154,.165,.177,.189,dark,0,0,true)
 b(.231*s,.31,.289,.143,.163,.323,plate,-.34,.13*s)
 for(let j=0;j<3;j++)b(.239*s,.285+.018*j,.23+.055*j,.159,.174,.029,metal,-.34)
 b(.166*s,.39,.436,.141,.156,.163,dark)
 b(.217*s,.428,.203,.063,.317,.047,accent,0,s*.113)
 }
 })
 box(body,0,.81,.237,.227,.032,.015,0xff1a06,true)
 box(body,0,.48,.265,.12,.027,.018,0xff2912,true)
 augment(body,i)
 const pulse=glow(body,0,.39,.57,.7,.7,0xff3922)
 const aura=glow(body,0,.81,.315,.7,.32,0xff2105)
 const legs=[-1,1].map(s=>{
 const thigh=assembly(g,.143*s,.94,0,b=>{
 b(0,-.225,0,.222,.473,.23,cloth)
 b(s*.083,-.22,.059,.101,.245,.198,plate)
 b(s*.113,-.22,.126,.078,.214,.079,dark,0,s*.08)
 b(s*.119,-.214,.169,.035,.138,.017,metal)
 for(let k=0;k<3;k++)b(-s*.02,-.145-.042*k,.125,.118,.018,.032,plate,0,-s*.24)
 b(0,-.28,0,.241,.064,.251,dark)
 b(0,-.44,0,.19,.203,.2,metal,0,0,true)
 })
 const shin=assembly(thigh,0,-.438,0,b=>{
 b(0,-.209,0,.143,.393,.152,metal)
 b(0,-.18,.066,.186,.277,.095,plate)
 b(0,-.023,.098,.181,.167,.096,dark)
 b(0,-.023,.145,.112,.097,.025,plate)
 b(0,-.009,.164,.081,.022,.012,accent)
 for(let side of [-1,1]){
 b(side*.083,-.214,.053,.031,.258,.035,dark)
 b(side*.082,-.228,.075,.019,.191,.02,metal)
 }
 for(let k=0;k<5;k++)b(0,-.12-.033*k,.119,.12,.014,.018,dark)
 b(0,-.409,.047,.194,.181,.334,dark)
 b(0,-.466,.047,.204,.056,.35,0x09090a)
 })
 return {thigh,shin,s}
 })
 const shadow=new T.Mesh(new T.CircleGeometry(.47,20),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.56}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.038;g.add(shadow)
 return {g,pulse,p:g.position,body,aura,legs,phase:i}
}
export function animate(e,dt,moving,t){
 e.phase+=moving?dt*5:0
 for(let {thigh,shin,s} of e.legs){
 const stride=moving?s*Math.sin(e.phase):s*.19
 thigh.rotation.x=-.1+.42*stride
 shin.rotation.x=.15+Math.max(0,stride)*.44
 }
 e.body.position.y=.94+(moving?.034*Math.sin(e.phase*2):.009*Math.sin(t*3))
 e.body.rotation.y=(moving?.074*Math.cos(e.phase):.035*Math.sin(t*1.8+e.phase))
 e.body.rotation.x=.105+(e.flinch>0?-.23:0)
 const charging=Math.max(0,1-e.timer/.8)
 e.pulse.visible=e.alert&&(charging>0||e.timer>3.27)
 e.pulse.scale.setScalar(e.timer>3.27?2.2:.16+.89*charging)
 e.flinch-=dt
 e.aura.scale.set(e.timer<.57?.91:.46,e.timer<.57?.81:.35,1)
 e.aura.material.color.set(e.flinch>0?0xffffff:0xff2105)
}
