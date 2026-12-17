import {workstations} from './workspace'
import {exhibits} from './exhibits'
import * as T from 'three'
import {V,maps,glow} from './city'
import {parts} from './detail'
import panorama from '../assets/skyline-DIMqY45I.webp'

// Local coordinates are shared by the camera and the active floor's actors.
// Upper floors have two additional 3.2 m workstation bays.
export const floors=[
 {name:'Ground',exit:[2,-39.8],bots:[[-2,-14],[1,-30],[1,99],[-1,70],[1,48],[-1,18]]},
 {name:'Fabrication',jp:'製造',color:0xff9539,exit:[3,-5.5],
  guards:[[-3,-3.5],[2.4,-2.8]],bots:[[.1,2.45],[2,-2.15]],
  props:[[-1.82,1.5,2.64,1.4,1.2],[2.67,2.37,1.5,.89,2.64],[1.9,-.66,3.5,1.7,1.48],[-.96,-2.7,1.48,1.7,2.9]]},
 {name:'Cryogenics',jp:'冷却',color:0x53eaff,exit:[-3,-5.5],
  guards:[[-2,-3.8],[3.5,-3.6]],bots:[[0,1.25],[2.15,-3.6]],
  props:[[-2.45,1.8,1.55,1.55,3.25],[2.45,1.8,1.55,1.55,3.25],[0,-1.7,2,2,3.45],[3,-1,1.35,1.35,3.25]]},
 {name:'Robotics',jp:'機械',color:0xff4437,exit:[2.85,-5.5],
  guards:[[-3.6,0],[1,-3.45],[3.52,-1.32]],bots:[[-2.2,-3.85],[.12,2.88]],
  props:[[-1.91,1.6,2.04,1.1,1.18],[1.91,1.6,2.04,1.1,1.18],[-1.7,-1.28,1.42,2.4,2.52],[2,-1.2,1.38,2.11,2.52]]},
 {name:'Neural link',jp:'神経',color:0xd77aff,exit:[-2.95,-5.5],
  guards:[[-3.5,-2.7],[1.9,-3.7],[3.68,.22]],bots:[[-1.5,3.18],[1.65,-2.45]],
  props:[[-2.74,1.4,3.8,1,2.25],[1.69,-.8,4,1,1.25],[-.42,-3.3,1.25,1.25,3]]},
 {name:'Server vault',jp:'金庫',color:0x54ffca,exit:[0,-4.85],
  guards:[[-3.62,-3.9],[0,-2.38],[3.6,-3.7]],bots:[[0,1.45],[2.55,-3.95]],
  props:[[-2.72,1.85,1.21,2,3.06],[2.72,1.85,1.21,2,3.06],[-2,-1.64,1.21,2,3.06],[2,-1.64,1.21,2,3.06],[0,.72,1.9,.72,1.07]]}
]
const sky=new T.TextureLoader().load(panorama)
sky.colorSpace=T.SRGBColorSpace
const cube=new T.BoxGeometry()
const steel=0x242a30,white=0xe5ece9,gold=0xffc459
export function buildFloor(n){
 const f=floors[n],c=f.color,world=new T.Scene(),root=new T.Group(),walls=[]
 root.position.y=5*n
 world.add(root)
 world.background=new T.Color(0x101829)
 world.fog=new T.FogExp2(0x172838,.026)
 world.add(new T.HemisphereLight(0xdfeeff,0x665564,1.08))
 const rainTime={value:0}
 const pane=new T.ShaderMaterial({uniforms:{sky:{value:sky},t:rainTime},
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
 const batches=new Map()
 function block(x,y,z,w,h,d,color,tex=-1,lit=false){
 const key=[color,tex,lit].join('/')
 if(!batches.has(key))batches.set(key,{color,tex,lit,items:[]})
 batches.get(key).items.push(new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z))
 }
 function solid(x,z,w,d,h,tex){
 block(x,h/2,z,w,h,d,white,tex)
 walls.push(new T.Box3(new V(x-w/2,0,z-d/2),new V(x+w/2,h,z+d/2)))
 }
 function sign(x,y,z,w,h,label,color){
 const canvas=document.createElement('canvas');canvas.width=896;canvas.height=224
 const g=canvas.getContext('2d')
 g.fillStyle='#071016';g.fillRect(0,0,896,224)
 g.fillStyle=g.strokeStyle='#'+color.toString(16).padStart(6,'0')
 g.lineWidth=9;g.strokeRect(6,6,884,212)
 g.font='bold 132px sans-serif';g.textAlign='center';g.fillText(label,448,161,830)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 panel.position.set(x,y,z);root.add(panel)
 }
 for(let j=0;j<3;j++)for(let i=-1;i<4;i++){
 const x=(i-1)*3.2,z=(j-1)*4
 block(x,-.075,z,3.2,.15,4,white,n===3?1:2)
 block(x,4.24,z,3.2,.18,4,white,1)
 if(j!==1)block(x,2.05,(j===0?-6.12:6.12),3.2,4.1,.24,white,i===1?7:4)
 }
 for(let s of [-1,1]){
 const glass=new T.Mesh(new T.PlaneGeometry(12,3.17),pane)
 glass.position.set(s*8.04,2.18,0);glass.rotation.y=-s*Math.PI/2;root.add(glass)
 block(8.1*s,.32,0,.24,.64,12,white,1)
 block(8.1*s,3.95,0,.24,.52,12,steel)
 block(7.92*s,.68,0,.18,.054,12,c,-1,true)
 for(let i=-6;i<=6;i+=2){
 block(7.98*s,2.09,i,.21,4.16,.16,steel)
 block(7.89*s,2.88,i,.038,.71,.05,c,-1,true)
 }
 for(let k=0;k<3;k++){
 block(s*(6.98+k*.25),3.85,0,.17,.19,12,k===0?c:white,5)
 block(s*2.26,3.96,-4+k*4,.52,.21,3.52,steel)
 block(s*2.26,3.84,-4+k*4,.33,.043,3.2,k===1?white:c,-1,true)
 }
 for(let z=-5;z<=5;z+=2){
 block(s*7.94,.33,z,.10,.44,1.74,white,5)
 for(let j=0;j<5;j++)block(s*7.876,.21+j*.058,z,.021,.029,1.33,steel)
 block(s*7.855,.51,z+.69,.035,.034,.18,c,-1,true)
 block(s*7.11,3.78,z,.91,.28,.14,white,5)
 for(let j=0;j<3;j++)block(s*4.02,.022,z+j*.15,.19,.01,.057,0xffbe65)
 }
 block(s*7.38,.013,0,.065,.016,11.8,c,-1,true)
 }
 for(let z of [-4,0,4]){
 const light=new T.PointLight(z===0?0xfff5e2:c,z===0?25:46,8)
 light.position.set(z/3,3.4,z);root.add(light)
 block(0,4.01,z,16,.13,.2,steel)
 }
 const [ex,ez]=f.exit
 sign(n===5?0:-ex*.56,3.53,-5.95,4.7,.87,n+'F   '+f.name.toUpperCase(),c)
 if(n<5){
 block(ex,1.65,-5.892,2.46,3.3,.19,white,5)
 for(let s of [-1,1]){
 block(ex+s*.57,1.54,-5.77,1.1,3,.11,white,1)
 block(ex+s*1.22,1.58,-5.64,.068,3.17,.12,c,-1,true)
 }
 sign(ex,3.36,-5.72,2.56,.59,'↑  LIFT   '+(n+1)+'F',white)
 sign(ex,1.65,-5.69,1.16,.42,'↑   上へ',c)
 glow(root,ex,3.09,-5.57,3.8,1.8,c)
 }else{
 solid(0,ez,1.49,1.28,1.03,7)
 block(0,1.06,ez,1.54,.055,1.33,gold,-1,true)
 sign(0,2.85,-5.9,2.52,.62,'K-09  CORE',gold)
 }
 for(let s of [-1,1]){
 block(s*4.51,2,-5.89,.22,3.92,.22,white,5)
 sign(s*3.98,2.81,-5.74,1.09,.43,'0'+n+' / '+f.jp,c)
 }
 workstations(root,walls,n,c,block)
 const animate=exhibits(n,root,f,block,walls)
 const spin=[]
 for(const [x,z,w,d,h] of f.props){
 if(n===2)continue
 solid(x,z,w,d,h,n===5?3:n===1?7:n===4?5:1)
 block(x,h-.09,z,w+.02,.051,d+.02,c,-1,true)
 block(x,.152,z,w+.035,.22,d+.035,steel)
 if(n===3&&h>2){
 const unit=new T.Group()
 unit.position.set(x,h+.32,z);root.add(unit);spin.push(unit)
 parts(unit,(b,l)=>{
 b(0,0,0,.56,.55,.54,0x464d54)
 for(let s of [-1,1])b(s*.39,.04,0,.21,.37,.38,steel)
 l(0,0,.277,.23,.044,c,true)
 })
 }else if(n===4){
 for(let j=0;j<9;j++)block(x+w*(j-4)/10,h*.52,z+d*.5+.018,.035,h*(.23+.37*Math.abs(Math.sin(j))),.042,c,-1,true)
 }else if(n===5){
 for(let j=1;j<=8;j++)block(x-.27*w,j*h/10,z+d*.5+.012,.17,.029,.033,j%3?c:gold,-1,true)
 }else{
 for(let j=0;j<6;j++)block(x+w*(j-2.5)/7,h+.012,z,.09,.025,d*.91,steel)
 }
 }
 for(const {items,tex,color,lit} of batches.values()){
 const material=lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,map:maps[tex]||null,bumpMap:maps[tex]||null,bumpScale:.011,metalness:.23,roughness:.52})
 const batch=new T.InstancedMesh(cube,material,items.length)
 items.forEach((m,i)=>batch.setMatrixAt(i,m));root.add(batch)
 }
 return {world,root,walls,update(t){rainTime.value=t;animate(t);spin.forEach((m,i)=>m.rotation.y=t*(i%2?1:-1))}}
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
