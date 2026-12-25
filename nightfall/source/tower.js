import * as T from 'three'
import {glow} from './city'
import {parts} from './detail'
import {buildLabs} from './labs'
import panorama from '../assets/skyline-DIMqY45I.webp'

// Every floor shares local coordinates with the camera and its actors: in from
// the lift at z 26, out by the lift or the stairs at z -28. Spawns are [x,z];
// islands are [x, z, width, depth, height, kind].
export const floors=[
 {name:'Ground',exit:[2,-39.8],bots:[[-2,-14],[1,-30],[1,99],[-1,70],[1,48],[-1,18]]},
 {name:'Fabrication',jp:'製造',color:0xff9539,exit:[-3.2,-27.2],
  guards:[[-2.6,9.5],[2.4,2.5],[9.6,-3],[-2.2,-9],[2.5,-19]],bots:[[-1.4,12],[1.6,-12]],
  turrets:[[-1.7,4],[1.8,-12]],cabinets:[[5.15,22],[-5.15,12],[5.15,.8],[-5.15,-20.6]],
  islands:[[0,14.5,2.6,1.2,1.05,'holo'],[-1.7,3.6,2.3,.9],[1.9,-3.2,2.3,.9],[0,-12.4,2.6,1.2,1.05,'holo'],[-.6,-21.4,2.5,.9]]},
 {name:'Cryogenics',jp:'冷却',color:0x53eaff,exit:[-3.2,-27.2],
  guards:[[2.2,11],[-9.4,6.5],[-2.3,-.6],[9.4,-9.5],[1.8,-13],[-2.6,-22]],bots:[[1.2,8],[-1.4,-16]],
  turrets:[[1.7,12],[-1.7,-4],[1.7,-20]],cabinets:[[-5.15,23.4],[5.15,1.4],[-5.15,-1.6],[5.15,-12]],
  islands:[[1.4,17,2.3,.9],[-1.2,8,2.6,1.2,1.05,'holo'],[1.6,-1.4,2.3,.9],[-1.4,-9.8,2.3,.9],[.8,-18.6,2.6,1.2,1.05,'holo']]},
 {name:'Robotics',jp:'機械',color:0xff4437,exit:[-3.2,-27.2],
  guards:[[-2.2,8.6],[9.6,3.4],[2.5,-6.6],[-9.5,-11],[-1.8,-17],[2.6,-23]],bots:[[0,10],[-1.5,-5],[1.6,-19]],
  turrets:[[-1.7,12],[1.7,-4],[-1.7,-20]],cabinets:[[-5.15,23.4],[5.15,21.6],[-5.15,12],[5.15,1.4],[5.15,-1.6],[-5.15,-20.6]],
  islands:[[0,15.6,2.6,1.2,1.05,'holo'],[-1.9,7,2.3,.9],[1.9,1.4,2.3,.9],[-.8,-6.4,2.6,1.2,1.05,'holo'],[1.6,-14.6,2.3,.9],[-1.6,-20.8,2.3,.9]]},
 {name:'Neural link',jp:'神経',color:0xc27aff,exit:[-3.2,-27.2],
  guards:[[2.4,10],[-9.5,8.4],[-2.4,1.2],[9.5,-5],[2.4,-9.6],[-2.2,-15],[2.4,-23.4]],bots:[[-1.5,9],[1.5,-8]],
  turrets:[[1.7,12],[-1.7,4],[1.7,-12],[-1.7,-20]],cabinets:[[5.15,22],[-5.15,12],[-5.15,-1.6],[5.15,-1.6],[-5.15,-21]],
  islands:[[-1.2,16.4,2.3,.9],[1.4,9.2,2.6,1.2,1.05,'holo'],[-1.6,2,2.3,.9],[1.2,-5.6,2.3,.9],[-1.2,-13,2.6,1.2,1.05,'holo'],[1.2,-20.6,2.3,.9]]},
 {name:'Server vault',jp:'金庫',color:0x54ffca,exit:[0,-20],guards:[],bots:[]}
]
const sky=new T.TextureLoader().load(panorama)
sky.colorSpace=T.SRGBColorSpace
const steel=0x242a30
// The night city behind rain-streaked glass.
function skyPane(rainTime){
 return new T.ShaderMaterial({uniforms:{sky:{value:sky},t:rainTime},
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 v;uniform sampler2D sky;uniform float t;
 void main(){
 vec2 grid=v*vec2(164.,6.);
 float seed=fract(sin(floor(grid.x)*37.56)*893.03);
 grid.y+=t*(.35+seed*.88)+seed*9.;
 vec2 q=fract(grid)-.5;
 float drip=step(.47,seed)*(1.-smoothstep(.04,.2,abs(q.x)))*(1.-smoothstep(.005,.32,abs(q.y-.15)));
 vec3 city=texture2D(sky,v+drip*vec2(.003,-.007)).rgb;
 gl_FragColor=vec4(city*vec3(.35,.52,.64)+drip*vec3(.08,.13,.15),1.);
 }`})
}
export function buildFloor(n){
 const rainTime={value:0},signs=[]
 const sign=(x,y,z,w,h,label,color,ry=0)=>{
 const canvas=document.createElement('canvas');canvas.width=896;canvas.height=Math.round(896*h/w)
 const g=canvas.getContext('2d'),H=canvas.height
 g.fillStyle='#071016';g.fillRect(0,0,896,H)
 g.fillStyle=g.strokeStyle='#'+color.toString(16).padStart(6,'0')
 g.lineWidth=9;g.strokeRect(6,6,884,H-12)
 g.font='bold '+Math.round(H*.6)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(label,448,H*.53,830)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 panel.position.set(x,y,z);panel.rotation.y=ry;signs.push(panel)
 }
 const level=buildLabs(n,floors[n],{pane:skyPane(rainTime),rainTime,sign})
 level.root.add(...signs)
 return level
}

export function sentinel(){
 const g=new T.Group(),pods=[]
 parts(g,(b,l,c)=>{
 b(0,0,0,.58,.322,.5,steel)
 b(0,.151,0,.42,.091,.4,0x979da0)
 b(0,-.12,.06,.43,.11,.46,0x080b11)
 l(0,0,.248,.24,.08,0x88959b)
 l(0,0,.299,.183,.064,0x08080a)
 l(0,0,.341,.118,.043,0xff4818,true)
 for(let s of [-1,1]){
 for(let k=0;k<4;k++)b(s*.215,.073-.04*k,.255,.108,.016,.018,0x090d14)
 b(s*.277,.002,.116,.071,.279,.272,0x879397,s*.14)
 l(s*.249,-.089,.267,.067,.035,steel)
 l(s*.249,-.089,.29,.033,.012,0xffbf63,true)
 b(s*.174,.182,-.115,.019,.188,.02,steel,-s*.23)
 c([[.16*s,.146,0],[.27*s,.177,-.044],[.36*s,.078,-.02]],.012,0x992c13)
 b(.32*s,.046,0,.26,.102,.15,0x70767a)
 b(.21*s,.054,.257,.095,.022,.04,0xff8631,0,true)
 }
 })
 for(let s of [-1,1]){
 const shell=new T.Mesh(new T.TorusGeometry(.216,.046,8,22),new T.MeshStandardMaterial({color:0x636977}))
 shell.rotation.x=Math.PI/2;shell.position.set(.502*s,.072,0);g.add(shell)
 const rotor=new T.Group();shell.add(rotor);pods.push(rotor)
 parts(rotor,(b,l)=>{
 l(0,0,0,.11,.071,steel)
 for(let i=0;i<3;i++)b(0,0,0,.39,.031,.018,0x15181c,i*Math.PI/3)
 })
 }
 const optic=new T.Group();g.add(optic)
 optic.position.set(0,-.182,.15)
 parts(optic,(b,l,c)=>{
 b(0,0,0,.238,.129,.171,steel)
 l(0,0,.092,.122,.061,0xabb6b3)
 l(0,0,.13,.093,.021,0x0d161d)
 l(0,0,.144,.052,.012,0x85fffc,true)
 for(let s of [-1,1]){
 l(.088*s,0,.091,.032,.024,0xfba143,true)
 b(.112*s,.022,0,.032,.142,.128,0x825245)
 }
 })
 parts(g,(b,l,c)=>{
 for(let s of [-1,1]){
 for(let k=0;k<6;k++){
 const a=k*Math.PI/3
 b(.502*s+.215*Math.cos(a),.091,.215*Math.sin(a),.041,.085,.04,0x212833)
 }
 b(.502*s,.073,.214,.109,.034,.048,s>0?0x92ffff:0xff3f1f,0,true)
 c([[.121*s,-.08,-.167],[.26*s,-.194,-.078],[.39*s,.028,.076]],.014,0xb14a22)
 b(.34*s,.104,-.16,.057,.27,.17,0x424955,-s*.51)
 b(.392*s,.207,-.069,.05,.039,.023,0xff6324,-s*.51,true)
 }
 for(let k=0;k<12;k++){
 const a=k*Math.PI/6
 b(.11*Math.cos(a),.11*Math.sin(a),.294,.026,.011,.018,k%3?0x282e34:0xffb24e,a,k%3===0)
 }
 })
 const aura=glow(g,0,0,.377,.9,.9,0xff4518)
 return {g,p:g.position,drone:true,pods,aura,optic}
}
export function fly(e,p,t,dt,visible){
 if(!e.patrol)e.p.y=2.47+.29*Math.sin(2.95*t+e.phase)+.13*Math.cos(t*5+e.phase)
 e.optic.rotation.set(.21+.18*Math.cos(t*4),.56*Math.sin(t*3+e.phase),-e.bank)
 e.g.rotation.set(.135*Math.sin(t*3)+.26*Math.max(0,e.flinch/.16),Math.atan2(p.x-e.p.x,p.z-e.p.z),e.bank+.095*Math.sin(t*3+e.phase),'YXZ')
 e.pods.forEach((r,i)=>{r.parent.rotation.x=Math.PI/2+.16*Math.sin(t*5+i);r.rotation.z+=dt*(i?38:-38)})
 e.aura.material.color.set(e.flinch>0?0xffffff:0xff4214)
 e.aura.scale.setScalar(visible&&e.timer<.75?1.63:.57)
 e.flinch-=dt
}
