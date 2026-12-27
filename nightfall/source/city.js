import {roadX,roadMatrix,sections,placeStreet,wide,hold} from './route'
import {expand} from './expansion'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
export const V=T.Vector3
export const scene=new T.Scene(), walls=[]
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {facadeMaterial,FLOOR,BASE,BAY} from './facade'
import {outdoors} from './surfaces'
import {dressStreet} from './debris'
import {fit,mirror} from './quality'
export const facadeMat=facadeMaterial()
import surfaceURL from './textures/surfaces.webp'
import detailURL from './textures/detail.webp'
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
 if(!x&&w>=9&&z>-5)w*=1.25
 x=wide(x)
 sections(z,d,(cz,depth)=>batches.get(key).push([x,y,cz,w,h,depth,c,lit,tex]))
}
export function texture(w,h,draw){
 const canvas=document.createElement('canvas'),k=fit(w,h),g=canvas.getContext('2d');canvas.width=Math.round(w*k);canvas.height=Math.round(h*k)
 g.scale(k,k);draw(g,w,h)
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
 const map=texture(1536,Math.max(192,Math.min(768,Math.round(1536*h/w))),(g,W,H)=>{
 // A sheet metal tray: folded edge, seams, rivets and rust, the tubes standing off it on clips
 const b=g.createLinearGradient(0,0,0,H),u=H/192;b.addColorStop(0,'#0d1418');b.addColorStop(.5,'#070b0e');b.addColorStop(1,'#030506');g.fillStyle=b;g.fillRect(0,0,W,H)
 let k=label.length*97+31;const r=()=>(k=(k*16807)%2147483647)/2147483647
 for(let i=1;i<6;i++){g.fillStyle='#000a';g.fillRect(i*W/6,0,3*u,H);g.fillStyle='#ffffff10';g.fillRect(i*W/6+3*u,0,1.5*u,H)}
 for(let i=0;i<60;i++){const x=r()*W,l=(.1+r()*.6)*H;g.fillStyle=`rgba(${r()>.6?'92,46,22':'0,0,0'},${.08+r()*.22})`;g.fillRect(x,r()*H*.4,(1+r()*7)*u,l)}
 for(let i=0;i<=24;i++)for(const y of [5*u,H-5*u]){g.fillStyle='#3b464c';g.beginPath();g.arc(i*W/24,y,2.2*u,0,7);g.fill()}
 // Letters as tall as the tray allows, spaced out along it
 const type=()=>{g.textAlign='center';g.textBaseline='middle';g.letterSpacing='0px';g.font=`bold ${128*u}px 'Barlow Condensed','Noto Sans CJK JP',sans-serif`;const n=[...label].length;g.letterSpacing=Math.max(0,Math.min(70*u,(W*.80-g.measureText(label).width)/n))+'px'}
 // Its own colour thrown back by the tray
 g.save();g.globalAlpha=.30;g.filter=`blur(${22*u}px)`;g.fillStyle=color;type();g.fillText(label,W/2,H*.52,W-110*u);g.restore()
 tube(g,g=>g.strokeRect(13*u,13*u,W-26*u,H-26*u),color,4*u);g.globalAlpha=.55;tube(g,g=>g.strokeRect(23*u,23*u,W-46*u,H-46*u),color,1.6*u);g.globalAlpha=1
 for(let i=1;i<12;i++)for(const y of [13*u,H-13*u]){g.fillStyle='#8d979b';g.fillRect(i*W/12-2*u,y-5*u,4*u,10*u)}
 type()
 tube(g,g=>g.strokeText(label,W/2,H*.52,W-110*u),color,5*u);g.globalAlpha=.20;g.fillStyle=color;g.fillText(label,W/2,H*.52,W-110*u);g.globalAlpha=1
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
 x=wide(x)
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
 road.name="wetRoad";road.position.z=66;road.rotation.x=-Math.PI/2;scene.add(mirror(road))
}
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
import marketURL from './textures/market.webp'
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
 hold(scene,x,()=>{
 solid(x,z,2.85,1.08,1.18,grey,1)
 for(let i of [-1,1]){
 block(x+1.15*i,.61,z,.18,1.27,1.14,steel)
 block(x+.84*i,.89,z,.38,.095,1.11,warm,true)
 }
 for(let k=0;k<5;k++)block(x,.26+k*.066,z,1.33,.033,1.1,steel)
 })
 }
 lamp(-5,3,12,red,72);lamp(5,3,5,ice,48);lamp(5,3,19,red,70)
}
// The tower above the front entrance; the entrance itself is in approach.js.
function tower(){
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
 block(0,7.36,-6.14,19.8,4,.68,steel)
 for(const s of [-1,1])glow(scene,s*8.6,6.4,-5.44,2.5,7,red)
 sign(0,7.35,-5.78,14.7,3.34,'▲  SANEI   LABS','#c8ffff')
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
// What of the street is still standing fifty years later, see oldtown.js.
export const relics=[]
export function build(){
 scene.background=new T.Color(0x1d2029);scene.fog=new T.FogExp2(0x262833,.017)
 scene.add(new T.HemisphereLight(0xc8d4ff,0x6a5048,.62))
 const sun=new T.DirectionalLight(0xb4d4e9,1.05);sun.position.set(8,25,10);scene.add(sun)
 ground();street();hold(scene,0,tower)
 lamp(0,3.6,-2.6,warm,46);lamp(-12.6,3,-3.4,0xffb24a,34)
 const surroundings=expand(block,solid,sign)
 dressStreet(block,solid)
 pictograms()
 placeStreet(scene)
 for(const batch of batches.values()){
 const m=box(scene,...batch[0]);scene.remove(m)
 if(m.material.isMeshStandardMaterial&&m.material!==facadeMat)outdoors(m.material)
 const mesh=new T.InstancedMesh(cube,m.material,batch.length)
 batch.forEach(([x,y,z,w,h,d],i)=>mesh.setMatrixAt(i,roadMatrix(x,y,z,w,h,d)))
 scene.add(mesh)
 }
 relics.push(...scene.children)
 return surroundings
}
