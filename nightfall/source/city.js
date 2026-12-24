import {workstations} from './workspace'
import {roadX,roadMatrix,sections,placeStreet} from './route'
import {expand} from './expansion'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
export const V=T.Vector3
export const scene=new T.Scene(), walls=[]
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {facadeMaterial,FLOOR,BASE,BAY} from './facade'
import {dressStreet} from './debris'
export const facadeMat=facadeMaterial()
import surfaceURL from '../assets/surfaces-CID2gnXC.png'
import detailURL from '../assets/detail-u0zd7Gj5.png'
function atlas(url){
 const surface=new T.TextureLoader().load(url,()=>views.forEach(m=>m.needsUpdate=true))
 surface.colorSpace=T.SRGBColorSpace
 const views=[0,1,2,3].map(i=>{
 const map=surface.clone()
 map.repeat.set(.486,.486);map.offset.set(i%2*.5+.007,i<2?.507:.007)
 map.anisotropy=4
 return map
 })
 return views
}
export const maps=[...atlas(surfaceURL),...atlas(detailURL)]

const rounded=new RoundedBoxGeometry(1,1,1,2,.11)
const cube=new T.BoxGeometry(), batches=new Map()
export function box(parent,x,y,z,w,h,d,c,lit=false,tex=-1){
 const mat=tex===10?facadeMat:lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,map:maps[tex]||null,bumpMap:maps[tex]||null,bumpScale:tex===2?.012:.026,roughness:tex===5?.39:.64,metalness:.19})
 const m=new T.Mesh(parent===scene?cube:rounded,mat)
 m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m
}
function block(x,y,z,w,h,d,c=0x253440,lit=false,tex=-1){
 const key=c+':'+lit+':'+tex
 if(!batches.has(key))batches.set(key,[])
 sections(z,d,(cz,depth)=>batches.get(key).push([x,y,cz,w,h,depth,c,lit,tex]))
}
function texture(w,h,draw){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 draw(canvas.getContext('2d'),w,h)
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;return t
}
const halo=texture(128,128,g=>{
 const r=g.createRadialGradient(64,64,0,64,64,64)
 for(const [i,a] of [[0,1],[.12,.6],[.4,.19],[1,0]])r.addColorStop(i,'rgba(255,255,255,'+a+')')
 g.fillStyle=r;g.fillRect(0,0,128,128)
})
export function glow(parent,x,y,z,w,h,color){
 const s=new T.Sprite(new T.SpriteMaterial({map:halo,color,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.8}))
 s.position.set(x,y,z);s.scale.set(w,h,1);parent.add(s);return s
}
// Bent-glass neon: a wide coloured bloom, the tube, then a hot pale core.
export function tube(g,draw,color,width=7){
 g.save();g.lineJoin=g.lineCap='round'
 g.strokeStyle=color;g.shadowColor=color;g.shadowBlur=width*4;g.lineWidth=width;draw(g);draw(g)
 g.shadowBlur=0;g.strokeStyle='rgba(255,255,255,.82)';g.lineWidth=width*.34;draw(g)
 g.restore()
}
function sign(x,y,z,w,h,label,color='#ff4433',angle=0){
 const map=texture(768,192,(g,w,h)=>{
 g.fillStyle='#05080b';g.fillRect(0,0,w,h)
 tube(g,g=>g.strokeRect(9,9,w-18,h-18),color,4)
 g.textAlign='center';g.font='bold 104px sans-serif'
 tube(g,g=>g.strokeText(label,w/2,132,w-70),color,5)
 })
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}))
 m.position.set(x,y,z);m.rotation.y=angle;scene.add(m)
}
const red=0xff2716,ice=0x92faff,steel=0x19232a
function lamp(x,y,z,c,intensity=40){
 const light=new T.PointLight(c,intensity,11);light.position.set(x,y,z);scene.add(light)
}
function solid(x,z,w,d,h,c,tex=0){
 block(x,h/2,z,w,h,d,c,false,tex)
 sections(z,d,(cz,depth)=>{
 const count=Math.max(1,Math.ceil(Math.abs(roadX(cz+depth/2)-roadX(cz-depth/2))/.55))
 for(let i=0;i<count;i++){
 const a=cz-depth/2+i*depth/count,b=a+depth/count
 walls.push(new T.Box3(new V(x+Math.min(roadX(a),roadX(b))-w/2,0,a),new V(x+Math.max(roadX(a),roadX(b))+w/2,h,b)))
 }
 })
}
export const roadTime={value:0}
function ground(){
 const sh=Reflector.ReflectorShader
 const road=new Reflector(new T.PlaneGeometry(80,144),{textureWidth:832,textureHeight:480,multisample:0,shader:{...sh,
 uniforms:{...sh.uniforms,time:roadTime},
 vertexShader:'varying vec2 p;\n'+sh.vertexShader.replace('vUv =','p=position.xy; vUv ='),
 fragmentShader:'varying vec2 p;uniform float time;\n'+`
 float gh(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
 float gn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
 float gf(vec2 q){return gn(q)*.5+gn(q*2.03)*.25+gn(q*4.1)*.15+gn(q*8.3)*.1;}
 vec2 ripple(vec2 q){
 vec2 cell=floor(q),f=fract(q)-.5,acc=vec2(0.);
 float r=gh(cell),t=fract(time*.9+r);
 float d=length(f-(vec2(gh(cell+3.1),gh(cell+7.7))-.5)*.5);
 float ring=sin((d-t*.45)*48.)*smoothstep(.45*t+.05,.45*t,d)*smoothstep(0.,.1,d)*(1.-t);
 return normalize(f+.0001)*ring;
 }
 `+sh.fragmentShader.replace(/vec4 base =[^]*?1\.0 \);/, `
 // Asphalt grit, puddles that mirror the street, rough wet tarmac between.
 float grit=gh(floor(p*180.)),grain=gf(p*7.);
 float puddle=smoothstep(.52,.6,gf(p*.32+vec2(3.,9.))+.18*gf(p*1.7));
 vec2 rip=(ripple(p*2.6)+ripple(p*2.6+.5))*puddle*.012;
 float stretch=(1.-puddle);
 vec2 jitter=vec2(grit-.5,gh(floor(p*90.)+5.)-.5)*.012*stretch+vec2(0.,(grain-.5)*.05*stretch);
 vec2 uv=vUv.xy/vUv.w+jitter+rip;
 vec3 r=texture2D(tDiffuse,uv).rgb;
 // Rough tarmac smears highlights along the view axis.
 vec3 smear=(texture2D(tDiffuse,uv+vec2(0.,.012)).rgb+texture2D(tDiffuse,uv-vec2(0.,.018)).rgb+texture2D(tDiffuse,uv+vec2(.004,.03)).rgb)/3.;
 r=mix(smear,r,puddle*.85+.15);
 vec3 tar=vec3(.028,.027,.026)*(.55+grain*.8+grit*.25);
 float sheen=mix(.32+.25*grain,.95,puddle);
 vec3 col=tar*(1.-puddle*.85)+r*sheen*mix(.55+grit*.5,1.,puddle);
 gl_FragColor=vec4(col,1.);
 `)}})
 road.name="wetRoad";road.position.z=66;road.rotation.x=-Math.PI/2;scene.add(road)
}
export const chip=new T.Group()
const warm=0xffdfac,white=0xdafaff,grey=0xb7bfc1
function neon(x,z,text,col){
 const map=texture(160,768,g=>{
 g.fillStyle='#0b080a';g.fillRect(0,0,160,768)
 tube(g,g=>g.strokeRect(10,10,140,748),col,5)
 g.font='bold 112px sans-serif';g.textAlign='center';g.textBaseline='middle'
 Array.from(text).forEach((l,i)=>tube(g,g=>g.strokeText(l,80,60+(i+.5)*640/text.length),col,6))
 })
 block(x,4.45,z,.96,4.6,.25,steel)
 const m=new T.Mesh(new T.PlaneGeometry(.94,4.58),new T.MeshBasicMaterial({map}))
 m.position.set(x,4.45,z+.13);scene.add(m)
 glow(scene,x,4.4,z+.2,2.8,7,col).material.opacity=.38
}
import marketURL from '../assets/market-DRZ64UfT.webp'
function boulevard(){
 const market=new T.TextureLoader().load(marketURL)
 market.colorSpace=T.SRGBColorSpace
 const displays=[0,1,2,3].map(i=>{
 const geo=new T.PlaneGeometry(7.04,2.72)
 const uv=geo.getAttribute('uv')
 for(let k=0;k<uv.count;k++)uv.setY(k,.753-i*.25+uv.getY(k)*.243)
 return new T.Mesh(geo,new T.MeshBasicMaterial({map:market,color:0xd2ced0}))
 })
 const locations=['大衆酒場   •   YOKOCHO','自動販売機   /   24H','コンビニ   •   MARKET','義体クリニック   +   NEO']
 const tints=[0xff6a29,0xcdeaff,0x61ffec,0xff2f70]
 for(let s of [-1,1]){
 for(let j=4;j<16;j++){
 if(j===9||j===6||(j===4&&s<0))continue
 const z=-2+j*8,i=(j+(s>0?1:3))%4
 const shop=displays[i].clone()
 shop.position.set(s*7.64,1.49,z);shop.rotation.y=-s*Math.PI/2;scene.add(shop)
 block(s*7.73,1.55,z,.165,3.1,7.3,steel)
 block(s*7.19,2.94,z,.96,.18,7,steel)
 block(s*6.76,2.82,z,.04,.064,6.82,tints[i],true)
 block(s*7.42,.13,z,.79,.23,7.42,grey,false,0)
 sign(s*7.41,3.42,z,6.47,.66,locations[i],'#fff0ce',-s*Math.PI/2)
 if(i===0){
 for(let k=-3;k<=3;k++){
 const lantern=new T.Mesh(new T.SphereGeometry(1,12,9),new T.MeshBasicMaterial({color:k%2?0xfc491c:warm}))
 lantern.scale.set(.159,.235,.159);lantern.position.set(s*6.77,2.55,z+k*.92);scene.add(lantern)
 block(s*6.77,2.32,z+k*.92,.127,.047,.127,steel)
 }
 }
 }
 for(let z of [34,67,74,99]){
 solid(s*5.96,z,.66,.81,7.42,grey,0)
 for(let y=.4;y<1.6;y+=.41)block(s*5.96,y,z,.7,.17,.84,0xffaf32)
 block(s*5.96,6.24,z,.77,.14,.89,ice,true)
 }
 }
 for(let s of [-1,1]){
 block(s*5.39,.012,70,.049,.012,74,0xf2ac46,false,0)
 for(let z=36;z<=104;z+=4){
 block(s*5.38,.026,z,.112,.025,.22,0xffc05a,true)
 block(s*5.2,.015,z,.16,.024,1.08,steel,false,5)
 }
 }
 for(let z=26;z<122;z+=5)block(0,.012,z,.115,.018,2.33,grey,false,0)
 for(let z of [34,99]){
 block(0,7.42,z,14,1.03,.68,steel)
 block(0,6.86,z,10,.069,.42,ice,true)
 sign(0,7.42,z+.39,8,.96,z===34?'↑   SANEI   /   40 m':'新宿中央駅    SHINJUKU   ↗','#ccfff5')
 }
 block(0,7.32,70,23,.91,6.89,grey,false,0)
 for(let z of [66.8,73.2]){
 block(0,7.49,z,23,.62,1.16,grey,false,5)
 block(0,7.57,z,21,.052,1.19,red,true)
 }
 for(let x=-6;x<=6;x+=2)block(x,6.79,70,.33,.42,6.55,steel)
 for(let x of [-3,3])block(x,6.5,70,.17,.19,6.4,warm,true)
}
function street(){
 boulevard()

 for(let s of [-1,1]){
 if(s>0)solid(s*8.8,59,2,130,16,0xffffff,10)
 else{
 solid(-8.8,10,2,32,16,0xffffff,10)
 solid(-8.8,79,2,90,16,0xffffff,10)
 block(-8.8,11,30,2,12,8,0xffffff,false,10)
 }
 for(let j=0;j<16;j++){
 const z=-2+j*8,c=j%2===+(s>0)?red:ice
 if(j===4&&s<0)continue
 if(j===11||j===12||j===10||j===6){block(s*8.8,10,8*j-2,2.1,13,7.9,0xffffff,false,10)}else block(s*8.6,19,z,2,10+(j*3)%17,7.9,0xffffff,false,10)
 const escape=j>=4&&j%2!==+(s>0)&&j!==9
 for(let k=0;k<4;k++){
 const y=BASE+k*FLOOR
 for(let c=-2;c<=2;c++){
 const zc=(Math.floor((z+c*BAY)/BAY)+.5)*BAY
 if(!escape&&Math.random()<.3){
 block(s*7.58,y+.42,zc,.36,.44,.68,0x7d8589,false,5)
 block(s*7.39,y+.42,zc,.02,.3,.3,0x1b2126)
 block(s*7.71,y+.18,zc,.16,.035,.6,steel)
 }
 }
 if(escape){
 block(s*7.15,y+.04,z,1.2,.06,4.2,0x1a1d20)
 block(s*6.58,y+1.04,z,.05,.05,4.2,0x1a1d20)
 block(s*6.58,y+.55,z,.03,.03,4.2,0x1a1d20)
 for(let q=-2;q<=2;q++)block(s*6.58,y+.52,z+q*1.02,.05,1.02,.05,0x1a1d20)
 if(k<3)for(let st=0;st<11;st++)block(s*7.2,y+.1+st*FLOOR/11,z-1.75+st*.32,.9,.035,.24,0x202428)
 }
 }
 for(const a of [-3.92,3.92])block(s*7.68,9.5,z+a,.13,19,.13,0x2b3034,false,5)
 if(j<4||j===9||j===6)block(s*7.74,1.55,z,.25,3.1,6.7,0xb6b6bf,false,6)
 for(let k of [-1,1]){
 block(s*7.44,1.5,z+k*3.25,.42,3.04,.16,grey,false,5)
 block(s*7.27,.17,z+k*3.25,.3,.33,.36,0xfdb03a,false,1)
 }
 block(s*7.4,2,z+2.89,.32,1.33,.62,grey,false,7)
 block(s*7.23,2.45,z+2.89,.02,.042,.16,warm,true)
 // Exterior utility runs and conduit clamps
 for(let k=0;k<3;k++){
 block(s*(7.21-k*.21),4.66,z,.123,.16,7.98,grey,false,5)
 for(let a of [-2,2])block(s*(7.21-k*.21),4.66,z+a,.155,.204,.075,steel)
 }
 block(s*7.15,3.95,z,1.45,.28,7.6,steel)
 block(s*6.48,3.83,z,.075,.06,7.3,c,true)
 for(let k of [3.47,3.68])block(s*7.46,4.5,z+k,.18,9,.16,grey,false,1)
 if(j<4||j===9||j===6)sign(s*7.46,3.48,z,6.5,.69,['焼肉  •  SUMI','夜市  NIGHT MARKET','電器  DENKI','居酒屋  KAZE'][j%4],c===red?'#ff6547':'#ffdfa0',-s*Math.PI/2)
 if(j<4||j%2===+(s>0))neon(s*6.36,z-2,['三栄研究所','ラーメン','居酒屋','カラオケ','東京電機','焼き鳥','中央通り','薬局'][j%4+(s>0?4:0)],c===red?'#ff351b':'#90edff')
 if(s===1&&j!==9)for(let k=0;k<4;k++){
 const line=new T.QuadraticBezierCurve3(new V(-8,9+k*.35,z),new V(0,4.5+k*.7,z+1+k*.7),new V(8,10,z-1))
 scene.add(new T.Mesh(new T.TubeGeometry(line,16,.025,5),new T.MeshBasicMaterial({color:0x05090c})))
 }
 if(j%2===0)for(let k=0;k<3;k++){
 const a=z+k*.7
 block(s*6.32,.47,a,.17,.94,.17,steel)
 block(s*6.32,.79,a,.18,.064,.18,warm,true)
 }
 }
 block(s*5.63,.013,59,.12,.023,130,0xa9b2ab)
 }
 for(let z of [1,19,42,76,109])for(let x=-5;x<=5;x++)block(x,.012,z,.53,.017,3,grey,false,0)
 solid(0,124,17,1,6,grey,1)
 for(let [x,z] of [[-4,14],[3.9,6],[-3,-1],[4.3,21]]){
 solid(x,z,2.85,1.08,1.18,grey,1)
 for(let i of [-1,1]){
 block(x+1.15*i,.61,z,.18,1.27,1.14,steel)
 block(x+.84*i,.89,z,.38,.095,1.11,warm,true)
 }
 for(let k=0;k<5;k++)block(x,.26+k*.066,z,1.33,.033,1.1,steel)
 }
 lamp(-5,3,12,red,72);lamp(5,3,5,ice,48);lamp(5,3,19,red,70)
}
function gateway(z,x,name,c){
 for(const s of [-1,1]){
 const a=x+s*1.65,b=(z===-6?8.4:12.4)*s
 solid((a+b)/2,z,Math.abs(b-a),.55,4.6,grey)
 const n=Math.max(1,Math.round(Math.abs(b-a)/3.7)),w=Math.abs(b-a)/n
 for(let j=0;j<n;j++){
 const px=a+s*w*(j+.5)
 block(px,2.15,z+.282,w-.03,4.29,.017,grey,false,j===0?4:0)
 block(px+s*w*.5,2.12,z+.29,.048,4.22,.046,steel)
 }
 block(a,1.7,z,.26,3.4,.87,grey,false,5)
 block(a+s*.47,1.62,z+.32,.6,1.04,.18,0xe4e6ea,false,7)
 block(a+s*.47,1.36,z+.42,.25,.053,.04,c,true)
 for(let i=0;i<5;i++)block(a,.27+i*.15,z+.458,.23,.069,.032,i%2?0xefad37:steel)
 block(a,1.72,z+.45,.052,3,.05,c,true)
 block((a+b)/2,1.05,z,Math.abs(b-a),.22,.6,0x83231c)
 block((a+b)/2,.16,z,Math.abs(b-a),.3,.63,steel)
 }
 block(x,3.92,z,3.52,1.37,.76,grey,false,1)
 block(x,3.21,z,3.27,.06,.7,c,true)
 sign(x,3.81,z+.4,3.36,.84,name,'#ffe3ad')
 glow(scene,x,3.17,z+.56,5,1.42,c)
}
function lab(){
 gateway(-6,0,'01   入口   ENTRY',white)
 for(let i=0;i<10;i++){
 const x=(i-4.5)*3.4,h=47-Math.abs(i-4.5)*5
 block(x,4.5+h/2,-17,3.39,h,21,grey,false,0)
 block(x+1.64,4.5+h/2,-6.34,.25,h,.71,steel)
 for(let y=10;y<h+3;y+=2.25){
 block(x,y,-6.46,3.16,1.23,.15,steel)
 for(let k=-2;k<=2;k++)if(Math.random()<.52)block(x+k*.57,y,-6.34,.45,.93,.11,0x97babb,true)
 }
 block(x,h+4.6,-6.45,.18,.32,.18,red,true)
 glow(scene,x,h+4.7,-6,2,2,red)
 }
 block(0,7.36,-6.14,16,4,.68,steel)
 sign(0,7.35,-5.78,14.7,3.34,'▲  SANEI   LABS','#c8ffff')
 for(let s of [-1,1]){
 block(s*6.9,4,-5.72,.16,8,.3,red,true)
 glow(scene,s*6.9,4,-5.44,2.5,9,red)
 if(s>0){solid(12.3,-24,.8,36,4.6,grey);solid(10,-6,4,.55,4.6,grey)}
 else{
 solid(-12.3,-29,.8,26,4.6,grey);solid(-8.3,-15,.8,2,4.6,grey)
 solid(-8.3,-8,.8,4,4.6,grey)
 }
 for(let i=0;i<9;i++){
 if(s<0&&i===1)continue
 const z=-8-i*4,wing=s>0||z<-16?4:0
 block(s*wing+s*7.86,2,z,.17,4.2,3.97,0xcdd1ce,false,i%3===0?0:4)
 if((i+s)%3===0){
 block(s*wing+s*7.62,2.19,z,.29,2.07,1.68,grey,false,7)
 for(let j=0;j<4;j++){
 block(s*wing+s*7.59,3.58,z-.54+j*.31,.14,.87,.13,grey,false,5)
 block(s*wing+s*7.45,1.39,z-.54+j*.31,.045,.047,.068,j%2?red:ice,true)
 }
 }
 block(s*wing+s*7.68,.48,z,.16,.052,4,steel)
 block(s*wing+s*7.66,3.48,z,.21,.26,4,grey,false,5)
 block(s*wing+s*7.74,1,z,.12,.19,4,0x8b3123)
 block(s*wing+s*7.69,.2,z,.22,.4,4,steel)
 block(s*wing+s*7.66,2,z-2,.24,4,.11,steel)
 for(let k=0;k<3;k++)block(s*(5.7+k*.38),3.85,z,.24,.31,4,k===1?0x852819:steel)
 }
 }
 for(let i=-1;i<5;i++)for(let j=0;j<9;j++){
 if(i===-1&&j<2)continue
 block(-6+i*4,-.1,-8-j*4,4,.2,4,0xeae2d8,false,2)
 block(-6+i*4,4.32,-8-j*4,4,.3,4,grey,false,1)
 }
 for(let z=-7;z>-42;z-=4){
 block(0,3.99,z,24,.13,.22,steel)
 for(let x of (z===-15?[-3]:[-3,3])){
 const c=z<-27?ice:z<-15?red:warm
 block(x,3.8,z,2.65,.15,.6,steel)
 block(x,3.7,z,2.35,.068,.4,c,true)
 glow(scene,x,3.64,z,4,1.1,c).material.opacity=.54
 }
 }
 gateway(-16,4,'02   研究   LAB',red)
 gateway(-27,-3.5,'03   LIFTS',ice)
 solid(0,-42,24,.6,4.5,grey,1)
 solid(-2,-11,6,1.28,1.12,grey,1)
 sign(-2,.65,-10.34,3.24,.73,'受付    RECEPTION','#dddac3')
 sign(-1,2.28,-15.69,5,1.12,'RESEARCH   →','#ffcb89')
 sign(2,2.18,-26.68,5.2,1.16,'←   LIFTS  03','#96fdff')
 for(let x of [-5,0,5]){
 solid(x,-21.5,2.96,1.65,1.09,grey)
 block(x,1.11,-21.5,3.1,.13,1.8,steel)
 for(let j=-1;j<=1;j++){
 block(x+j,1.53,-21.7,.69,.48,.27,steel)
 block(x+j,1.53,-21.54,.56,.38,.07,grey,false,3)
 block(x+j,1.39,-21.49,.42,.025,.04,ice,true)
 }
 }
 for(let x of [-6,-1,4])for(let z of [-31,-35]){
 solid(x,z,2.4,1.56,3.21,grey,1)
 for(let a of [-1,1])for(let i=0;i<2;i++){
 block(x,.8+1.55*i,z+a*.793,2.3,1.52,.039,grey,false,3)
 for(let j=0;j<8;j++)block(x-1+.31*j,.32+1.55*i,z+a*.826,.065,.034,.034,j%3?ice:red,true)
 }
 block(x,3.13,z,2.42,.048,1.67,ice,true)
 }
 lamp(0,3,-6,white,56);lamp(3,3,-13,warm,42);lamp(1,3,-19,red,68)
 lamp(-4,2.7,-25,red,44);lamp(-3,3,-30,ice,52);lamp(2,3,-39,warm,53)
 solid(2,-39.8,1.6,1.25,1.07,grey,1)
 block(2,1.08,-39.8,1.62,.04,1.27,warm,true)
 sign(2,2.43,-41.65,4.4,1.05,'↑    LIFT   01F','#ffd882')
 for(let z of [-12,-23,-32,-39]){
 for(let k=0;k<3;k++){
 const cable=new T.CatmullRomCurve3([new V(-7,3.77,z),new V(-4,3.16+k*.13,z+.5),new V(0,3.91,z+.4),new V(5,3.21+k*.16,z),new V(7,3.72,z)])
 scene.add(new T.Mesh(new T.TubeGeometry(cable,24,.034,6),new T.MeshStandardMaterial({color:k===1?0x722318:0x17161b})))
 }
}
 chip.visible=false;scene.add(chip)
 box(chip,0,0,0,.48,.48,.075,0x14241c)
 box(chip,0,0,.046,.26,.26,.035,0xffb12b,true)
 for(let i=-3;i<=3;i++)for(let s of [-1,1]){
 box(chip,i*.062,.26*s,0,.022,.1,.022,warm,true)
 box(chip,.26*s,i*.062,0,.1,.022,.022,warm,true)
 }
 glow(chip,0,0,.09,1.8,1.8,0xffa528)
}
// Picture signs in bent tube: noodle bowl, eye, cat, koi, sake bottle, arrows.
const icons={
 bowl:g=>{g.beginPath();g.moveTo(40,120);g.quadraticCurveTo(128,250,216,120);g.closePath();g.moveTo(70,60);g.lineTo(150,110);g.moveTo(100,40);g.lineTo(170,105);g.moveTo(90,200);g.lineTo(166,200)},
 eye:g=>{g.beginPath();g.moveTo(24,128);g.quadraticCurveTo(128,30,232,128);g.quadraticCurveTo(128,226,24,128);g.moveTo(168,128);g.arc(128,128,40,0,7);g.moveTo(140,128);g.arc(128,128,12,0,7);for(let i=0;i<5;i++){g.moveTo(60+i*34,62-(i%4?6:0));g.lineTo(52+i*38,30)}},
 cat:g=>{g.beginPath();g.moveTo(50,90);g.lineTo(70,30);g.lineTo(105,72);g.quadraticCurveTo(128,66,151,72);g.lineTo(186,30);g.lineTo(206,90);g.quadraticCurveTo(230,200,128,214);g.quadraticCurveTo(26,200,50,90);g.moveTo(110,120);g.arc(98,120,12,0,7);g.moveTo(170,120);g.arc(158,120,12,0,7);g.moveTo(112,160);g.quadraticCurveTo(128,176,144,160);g.moveTo(40,150);g.lineTo(90,156);g.moveTo(216,150);g.lineTo(166,156)},
 koi:g=>{g.beginPath();g.moveTo(30,128);g.quadraticCurveTo(110,50,190,118);g.lineTo(232,80);g.lineTo(222,128);g.lineTo(232,176);g.lineTo(190,138);g.quadraticCurveTo(110,206,30,128);g.moveTo(74,118);g.arc(68,118,6,0,7);g.moveTo(110,80);g.quadraticCurveTo(130,128,110,176)},
 sake:g=>{g.beginPath();g.moveTo(108,20);g.lineTo(148,20);g.lineTo(148,70);g.quadraticCurveTo(196,100,196,150);g.lineTo(196,236);g.lineTo(60,236);g.lineTo(60,150);g.quadraticCurveTo(60,100,108,70);g.closePath();g.moveTo(80,140);g.lineTo(176,140);g.lineTo(176,200);g.lineTo(80,200);g.closePath()},
 arrows:g=>{g.beginPath();for(let i=0;i<3;i++){g.moveTo(60,60+i*58);g.lineTo(128,100+i*58);g.lineTo(196,60+i*58)}}
}
function picto(x,y,z,kind,col,angle,size=1.6){
 const map=texture(256,256,g=>tube(g,icons[kind],col,9))
 const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}))
 m.position.set(x,y,z);m.rotation.y=angle;scene.add(m)
 glow(scene,x,y,z,size*2.2,size*2.2,new T.Color(col).getHex()).material.opacity=.32
}
function pictograms(){
 const list=['bowl','eye','cat','koi','sake','arrows'],cols=['#ffb340','#ff4fd8','#ff5ad2','#ff6a3a','#5ff0ff','#ffd060']
 let n=0
 for(const s of [-1,1])for(let j=1;j<16;j+=2){
 const z=-2+j*8+(s>0?3:-1)
 if(z<22)continue
 const i=(n++)%list.length
 picto(s*7.45,6.6+(j%3)*1.4,z,list[i],cols[(i+j)%cols.length],-s*Math.PI/2,1.5+(j%2)*.4)
 }
}
export function build(){
 scene.background=new T.Color(0x1d2029);scene.fog=new T.FogExp2(0x262833,.017)
 scene.add(new T.HemisphereLight(0xc8d4ff,0x6a5048,.62))
 const sun=new T.DirectionalLight(0xb4d4e9,1.05);sun.position.set(8,25,10);scene.add(sun)
 ground();street();lab()
 workstations(scene,walls,0,ice,(x,y,z,w,h,d,c,tex=-1,lit=false)=>block(x,y,z,w,h,d,c,lit,tex))
 lamp(8,3,-11,ice,36);lamp(-8,3,-21,warm,28);lamp(8,3,-33,ice,26)
 const surroundings=expand(block,solid,sign)
 dressStreet(block,solid)
 pictograms()
 placeStreet(scene)
 for(const batch of batches.values()){
 const m=box(scene,...batch[0]);scene.remove(m)
 const mesh=new T.InstancedMesh(cube,m.material,batch.length)
 batch.forEach(([x,y,z,w,h,d],i)=>mesh.setMatrixAt(i,roadMatrix(x,y,z,w,h,d)))
 scene.add(mesh)
 }
 return surroundings
}
