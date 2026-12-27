import * as T from 'three'
import {V,glow} from './city'
import {STEEL,RAW,PAINT,STONE,VINYL,HEX,SLAB,PANELS,DECK,PLATE} from './kit'
import {plot,cell,front,door,crate,steps,glazed,racks,bench,cupboard,bed,tanks,finish,NAME,KANJI} from './facility'
import {floorVault} from './vaults'
import {growth,VEINS,GREEN} from './growth'

// Level five, the spire: the owner's tower. The hall at its foot, black stone and his name, with the first of it
// coming through the ceiling; the laboratories it has grown over; and the nursery, where he keeps his copies.
const steel=0x2b3338,ink=0x111418,BLACK=0x22262b,RED=0xff3a24
const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647
const doorsReset=l=>{for(const d of l.doors)d.reset()}
// Everything a floor with growth on it needs put back, and the time it wants every frame
function alive(l,g,skin){
 const reset=l.reset;l.grow=g;l.reset=function(){reset.call(l);doorsReset(l);g.reset();skin?.()}
 g.reset();return l
}
// A column of the hall: black stone, a slit of red light down two sides, gold at the foot
function column(k,x,z,h,w=1.7){
 const {block,lamp,wall,shade}=k;block(x,h/2,z,w,h,w,BLACK,{coat:STONE});for(const e of [-1,1]){block(x+e*(w/2+.02),h/2,z,.05,h,.34,0x3a4046,{coat:STEEL});lamp(x+e*(w/2+.05),h/2+.4,z,.02,h-1.4,.07,RED);block(x,h/2,z+e*(w/2+.02),.34,h,.05,0x3a4046,{coat:STEEL});lamp(x,h/2+.4,z+e*(w/2+.05),.07,h-1.4,.02,RED)}
 block(x,.16,z,w+.3,.32,w+.3,0x8a6a34,{coat:STEEL});block(x,h-.3,z,w+.5,.6,w+.5,0x2c3238,{coat:STONE});wall(x-w/2-.05,x+w/2+.05,0,h,z-w/2-.05,z+w/2+.05);shade(x,z,w*1.9,w*1.9)
}
// ---------------------------------------------------------------- 19: the hall
export function buildAtrium(n,f,helpers){
 const A={z0:0,z1:-12,w:8,h:4.4,tubes:[0],tone:[1,.74,.62],k:.46},B={z0:-12,z1:-66,w:30,h:15,tubes:[-6,6],tone:[1,.80,.72],k:.30},C={z0:-66,z1:-84,w:7,h:5,tubes:[0],tone:[.62,1,.82],k:.42,climb:[1,6]}
 const s=plot(f,[A,B,C],{dim:.80,skins:true,fog:0x140f11,density:.0125,sky:0xffd9cf,ground:0x2a2226,
 lights:[[0,3.4,-6,0xffb8a0,26,14],[0,7,-20,0xffc8b4,120,26],[-8,5,-34,0xff6a50,60,18],[8,5,-34,0xff6a50,60,18],[0,6,-46,0x8fffc8,80,22],[0,5,-60,0x59ffb0,70,18],[0,5,-74,0x8fffc8,26,12]],
 more:VEINS,extra:`if(p.z<-12.&&p.z>-66.){float mid=exp(-pow(p.x*1.5,2.))*step(.5,n.y);e+=vec3(1.,.10,.05)*(mid*.8+.55*exp(-abs(abs(p.x)-9.)*.7)*max(0.,1.-abs(n.y)));vec3 d=vec3(0.,5.,-38.)-p;float r=length(d);e+=vec3(.12,.85,.45)*vital[0]*(max(0.,dot(n,d/r))*.8+.2)*20./(r*r+18.);}
 e=veined(p,n,e,clamp(smoothstep(-22.,-70.,p.z)*.62+smoothstep(8.,15.,p.y)*.42*smoothstep(-14.,-30.,p.z)+.8*exp(-length(p.xz-vec2(0.,-38.))*.32),0.,1.),vital[0]);`})
 s.sign=helpers.sign;const {k,root}=s,{block,lamp,wall,cover,shade,sticker,screen}=k,put=s.things.put,g=growth(s,{seed:41}),r=seeded(19)
 // ---- up from the platform under it
 cell(s,{...A,ground:STONE,sides:PANELS,paint:{wall:0x5a5f66,floor:0x4a4e54,roof:0x2c3034,dado:0x2c3238,rib:0x3a4046}});block(0,2.2,.1,8.2,4.4,.3,0x3b4046,{coat:PLATE});wall(-4,4,0,5,0,.4);block(0,1.6,-.08,4,3.2,.12,0x20252a,{coat:PLATE});lamp(0,3.3,-.16,3.8,.06,.03,RED)
 s.sign(0,3.75,-.12,3.6,.42,'専用ホーム  PRIVATE PLATFORM',RED,Math.PI);for(const e of [-1,1]){for(let i=0;i<3;i++){block(e*3.2,.55,-2.6-i*3.2,.9,.10,2.2,0x3a4046,{coat:STEEL});block(e*3.2,.27,-2.6-i*3.2,.5,.5,1.7,ink,{coat:STEEL})}wall(e*3.65-.0,e*2.75,0,.6,-10.2,-1.4)}
 front(s,-12,15.2,15,{w:4.6,h:3.6,color:BLACK,label:KANJI+'  '+NAME,tone:RED});
 // ---- the hall
 cell(s,{...B,ground:STONE,sides:STONE,roof:DECK,bare:[-1,1],lamp:0xffe2d6,paint:{wall:0x2a2e34,floor:0x3a3d44,roof:0x1b1f23,dado:0x1b1f23,rib:0x34393f}})
 for(let i=0;i<13;i++){block(0,.012,-14-i*4,1.1,.02,3.7,0x120608,{coat:STEEL});for(const e of [-1,1])lamp(e*.42,.028,-14-i*4,.05,.012,3.5,RED)}
 for(const e of [-1,1]){for(let i=0;i<5;i++)column(k,e*9,-18-i*9,15)
  // A gallery along each side, and tall screens with what he wants people to believe
  block(e*13.4,6.2,-39,3.2,.34,54,0x2c3238,{coat:STONE});block(e*11.85,6.75,-39,.08,.9,54,0x20262b,{coat:PLATE});lamp(e*11.8,6.02,-39,.05,.06,54,RED);lamp(e*11.8,7.24,-39,.06,.03,54,0xffc8b4);for(let i=0;i<7;i++)block(e*13.4,3.0,-15-i*8,.24,6,.24,0x3a4046,{coat:STEEL})
  for(let i=0;i<4;i++){const z=-22.5-i*9;block(e*14.8,3.1,z,.22,4.6,5,ink,{coat:STEEL});s.sign(e*14.66,4.3,z,4.4,1.0,['永遠  FOREVER','生命  LIFE','進化  ASCEND','御影  MIKAGE'][i],[RED,0xffb8a0,GREEN,RED][i],-e*Math.PI/2);for(let j=0;j<6;j++)lamp(e*14.68,1.2+j*.36,z+(r()-.5),.02,.04,1.4+2*r(),[0x9a2418,0x7a4a3a,0x2f8a5c][j%3])
   block(e*13.4,.32,z,1.3,.64,4,0x34393f,{coat:STONE});wall(e*13.4-.65,e*13.4+.65,0,.66,z-2,z+2)}
  for(let i=0;i<3;i++){const z=-24-i*13;cover(e*4.8,z,3.4,1.1,1.05,0x2c3238,{coat:STONE});lamp(e*4.8,.08,z,3.44,.05,1.14,RED);block(e*4.8,1.09,z,3.5,.08,1.2,0x8a6a34,{coat:STEEL});for(let j=0;j<16;j++){const a=e*4.8-1.4+j*.187;block(a,1.38,z+(r()-.5)*.6,.05,.5+r()*.4,.10,[0x1f3a2a,0x2c5a3e,0x16281e][j%3],{coat:RAW,ry:r()*3,rx:(r()-.5)*.6})}}
 }
 // The desk, with nobody at it any more
 cover(0,-20,6.4,1.1,1.12,0x1b1f23,{coat:STONE});block(0,1.17,-20,6.7,.08,1.3,0x8a6a34,{coat:STEEL});lamp(0,.10,-19.42,6.4,.05,.03,RED);s.sign(0,.68,-19.42,2.6,.5,KANJI+'  '+NAME,RED);for(const x of [-2,2])screen(x,1.55,-20,1,.56,Math.PI,0);put('chair',1.2,-21.6,.6)
 // ---- what is growing in the middle of it: a trunk as thick as a house, up through the roof
 {const X=0,Z=-38;wall(-1.9,1.9,0,9,Z-1.4,Z+1.4);wall(-1.4,1.4,0,9,Z-1.9,Z+1.9);shade(X,Z,8,8);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;block(X+Math.sin(a)*2.6,.24,Z+Math.cos(a)*2.6,2.1,.48,.5,0x34393f,{ry:a,coat:STONE});lamp(X+Math.sin(a)*2.62,.50,Z+Math.cos(a)*2.62,1.9,.03,.3,GREEN,{ry:a})}
  for(let i=0;i<11;i++){const a=i*Math.PI*2/11,q=[];for(let j=0;j<8;j++){const u=j/7,R=(1.75-1.15*Math.sin(u*Math.PI*.8))*(1+(r()-.5)*.25),h=a+u*2.6;q.push([X+Math.sin(h)*R,-.1+u*12.4,Z+Math.cos(h)*R])}const h=a+2.9+r();for(let j=1;j<5;j++)q.push([X+Math.sin(h+j*.12)*(1.2+j*2.6),12.6+.55*j-.1*j*j,Z+Math.cos(h+j*.12)*(1.2+j*2.9)]);g.vine(q,.48,.06,0,8)}
  for(let i=0;i<14;i++){const a=r()*6.3,R=3+r()*3.2;g.vine([[X+Math.sin(a)*1.3,.5,Z+Math.cos(a)*1.3],[X+Math.sin(a+.2)*2.6,.62,Z+Math.cos(a+.2)*2.6],[X+Math.sin(a+.3)*R,.06,Z+Math.cos(a+.3)*R],[X+Math.sin(a+.7)*(R+1.6),.03,Z+Math.cos(a+.7)*(R+1.6)]],.22,.02)}
  for(let i=0;i<8;i++){const a=i*.9;g.lump(X+Math.sin(a)*1.35,1.6+i*1.05,Z+Math.cos(a)*1.35,.34,.44,.34)}glow(root,X,4.5,Z,9,9,GREEN).material.opacity=.20}
 for(const e of [-1,1]){for(const [z,m] of [[-36,3],[-45,5],[-54,6]])for(let i=0;i<m;i++){const h=r()*6.3,q=[];for(let j=0;j<6;j++)q.push([e*9+Math.sin(h+j*.8)*1.28,15-j*(1.6+.35*m)*.9,z+Math.cos(h+j*.8)*1.28]);g.vine(q,.17,.03)}g.crawl(e*14.75,9,-56,[-e,0],{n:9,long:8,r0:.24});g.crawl(e*14.75,4,-62,[-e,0],{n:7,long:5,r0:.2})}
 for(const [x,z] of [[-6,-46],[6,-50],[0,-54],[-4,-60],[5,-61]])g.hang(x,z,14.6,5,{long:5,wide:2.4})
 // ---- his door, and what holds it shut
 front(s,-66,15.2,15,{w:4.6,h:4.2,color:BLACK,label:'上層  UPPER FLOORS',tone:GREEN});const up=door(s,0,-66,4.6,4.2,{locked:true}),skin=g.skin(up,-65.55,5.6,4.7);for(const e of [-1,1]){for(let i=0;i<5;i++)g.vine([[e*(2.3+i*.5),7+i*.5,-65.7],[e*(2.7+.3*Math.sin(i)),3.4,-65.5],[e*(2.6+i*.2),.05,-65.2],[e*(3.4+i*.6),.04,-63.6-i*.3]],.24,.05);g.vine([[e*8.9,4.9,-53.0],[e*6.6,8.2,-59],[e*3,7,-65.4],[0,7.1,-65.3]],.26,.16)}
 g.heart(-9,4.4,-52.75,{size:.66,hp:15});g.heart(9,4.4,-52.75,{size:.66,hp:15});g.heart(0,7.3,-65.0,{size:.80,hp:20})
 cell(s,{...C,rough:true,lamp:0xbfffe0,paint:{wall:0x4a5058,floor:0x4a5058}});steps(k,-66,-84,6.4,6,34);for(const e of [-1,1])for(let i=0;i<5;i++)g.vine([[e*3.4,1.2+i*1.2,-67-i*3.4],[e*3.3,2.6+i*1.2,-69-i*3.4],[e*3.35,1.6+i*1.2,-71.4-i*3.4]],.18,.05)
 s.beacons.push([-14.6,8.6,-20,Math.PI/2,1.4],[14.6,8.6,-20,-Math.PI/2,1.4],[-6,8.8,-65.7,0,1.4],[6,8.8,-65.7,0,1.4]);g.finish()
 const l=finish(s,f,n,{ceiling:15,hall:16,climb:[-66,-84,6],start:{'':[0,-2,0],hearts:[0,-47,0]},leave:-83,to:n+1,shine:[30,54,.75,0,-39],rainTime:helpers.rainTime,sight:60,extra:{gates:{up},skin,cabinets:f.vaults.map(([x,z])=>floorVault(k,x,z))}})
 return alive(l,g)
}
// ---------------------------------------------------------------- 20: the laboratories it has grown over
export function buildGrown(n,f,helpers){
 const A={z0:0,z1:-13,w:6.4,h:3.6,tubes:[0],tone:[.86,1,.95],k:.5},B={z0:-13,z1:-40,w:22,h:5.4,tubes:[-6,6],tone:[.76,1,.90],k:.34},C={z0:-40,z1:-58,w:5.6,h:4.4,tubes:[0],tone:[.30,1,.62],k:.20},D={z0:-58,z1:-90,w:26,h:11,tubes:[-9,9],tone:[.44,1,.72],k:.20},E={z0:-90,z1:-106,w:6,h:4.6,tubes:[0],tone:[.8,1,.92],k:.46,climb:[1,5]}
 const s=plot(f,[A,B,C,D,E],{dim:.62,skins:true,fog:0x0a1512,density:.020,sky:0xc8ffe6,ground:0x1c2a26,
 lights:[[0,2.8,-6,0xdffff2,24,12],[-6,3.6,-22,0xc8ffe6,40,15],[6,3.6,-33,0x8fffc8,40,15],[0,3,-49,0x59ffb0,24,11],[-7,5,-68,0x59ffb0,60,18],[7,5,-80,0x59ffb0,60,18],[0,5,-74,0x9fffd8,90,20],[0,4,-98,0xcfffe8,24,12]],
 more:VEINS,extra:`{vec3 d=vec3(0.,4.4,-74.)-p;float r=length(d);if(p.z<-58.&&p.z>-90.)e+=vec3(.14,1.,.52)*vital[1]*(max(0.,dot(n,d/r))*.9+.2)*(26.+6.*sin(clock*2.1))/(r*r+14.);}
 {float part=p.z>-40.2?vital[0]:vital[1],much=p.z>-13.?smoothstep(-5.,-14.,p.z)*.4:p.z>-40.?.42+.4*smoothstep(-20.,-40.,p.z):p.z>-90.?1.:.75*smoothstep(-106.,-90.,p.z);e=veined(p,n,e,much,part);}`})
 s.sign=helpers.sign;const {k,root}=s,{block,lamp,wall,cover,shade,sticker,screen}=k,put=s.things.put,g=growth(s,{seed:77}),r=seeded(20)
 cell(s,{...A,clinic:true,ground:VINYL});block(0,1.8,.1,6.6,3.6,.3,0xb9c0c0,{coat:PAINT});wall(-3.4,3.4,0,4,0,.4);s.sign(0,2.7,-.1,3,.44,'階段  STAIRS',GREEN,Math.PI)
 g.crawl(3.1,2,-11.5,[-1,0],{n:7,long:3.4,r0:.12});g.crawl(-3.1,2.6,-12.4,[1,0],{n:6,long:2.6,r0:.1});g.hang(0,-11,3.6,5,{long:1.1,wide:1.6})
 front(s,-13,11.2,5.4,{w:3.4,h:3,label:'第九研究室  LABORATORY 9',tone:GREEN});door(s,0,-13,3.4,3)
 // ---- the laboratory. The work goes on round it, or did until lately
 cell(s,{...B,clinic:true,ground:VINYL,paint:{wall:0xb9c4c0,floor:0x9aa6a2,roof:0x3a4643}})
 for(const [x,z] of [[-6.2,-18.4],[6.2,-18.4],[-6.2,-24.4],[6.2,-24.4]])bench(k,x,z,4.4,1.1);glazed(s,-28.4,-11,-2.2,3.2);glazed(s,-28.4,2.2,11,3.2);racks(s,-9.8,-31,-38);racks(s,9.8,-31,-38);for(const [x,z] of [[-5,-34],[5,-34]]){cover(x,z,1.2,3.2,1.05,0x59646b,{coat:PLATE});screen(x,1.5,z,1,.6,x<0?Math.PI/2:-Math.PI/2)}cupboard(k,-10.55,-17,2,Math.PI/2);cupboard(k,10.55,-17,2,-Math.PI/2);put('chair',-4.6,-19.8,.7);put('chair',7,-25.8,2.6);put('dewar',-10.2,-26.4);s.stock.put('step_ladder',10,-26,-1.2);for(const [x,z] of [[-4.6,-18.4],[5,-24.4]]){put('microscope',x,z,0,1);put('tubes',x-1.4,z,0,1)}
 for(const [x,y,z,e] of [[-10.85,3.4,-23,1],[10.85,2.4,-27,-1],[-10.85,2.2,-33,1],[10.85,3.6,-35,-1]])g.crawl(x,y,z,[e,0],{n:9,long:5,r0:.2});for(const [x,z] of [[-6.2,-24.4],[6.2,-18.4],[5,-34]]){for(let i=0;i<5;i++)g.vine([[x+(r()-.5)*4,.04,z+1.4],[x+(r()-.5)*2,1.12,z+.5],[x+(r()-.5)*3,1.12,z-.4],[x+(r()-.5)*4,.04,z-1.3]],.1,.03);g.lump(x+.6,1.16,z,.3,.24,.3)}
 for(const [x,z] of [[-3,-20],[3.4,-26],[0,-32],[-7,-37],[7,-38]])g.hang(x,z,5.3,6,{long:2,wide:1.8});g.crawl(0,0,-34,'up',{n:9,long:5,r0:.13});g.crawl(3,5.36,-31,'down',{n:9,long:6,r0:.18})
 front(s,-40,11.2,5.4,{w:3.4,h:3.2,label:'培養室  CULTURE',tone:GREEN});const d0=door(s,0,-40,3.4,3.2,{locked:true}),skin0=g.skin(d0,-39.62,4.2,3.6);g.heart(-8.6,2.9,-39.2,{part:0,hp:13,size:.6});g.heart(8.6,2.9,-39.2,{part:0,hp:13,size:.6});for(const e of [-1,1])for(let i=0;i<4;i++)g.vine([[e*8.2,2.9+i*.3,-39.5],[e*5.2,3.9+i*.25,-39.5],[e*(2+i*.1),3.3,-39.5],[e*1.9,.05,-39.3]],.17,.09)
 // ---- the throat: nothing here was built
 cell(s,{...C,rough:true,ground:RAW,sides:RAW,roof:RAW,lamp:0x1c4a34,bare:[-1,1],paint:{wall:0x2c3733,floor:0x2f3a36,roof:0x1c2421,rib:0x1c2421,dado:0x232d29}})
 for(let i=0;i<9;i++){const z=-41-i*2;for(const e of [-1,1]){g.vine([[e*.2,4.2,z],[e*1.7,3.7,z+.1],[e*2.55,2.2,z+(r()-.5)*.5],[e*2.45,.8,z],[e*1.6,.03,z+.2]],.26,.14,1,8);if(i%2)g.lump(e*2.5,1.3+r()*1.6,z+1,.34,.42,.34,1)}g.vine([[-1.4+2.8*r(),.03,z+.8],[-.6+1.2*r(),.10,z],[-1.4+2.8*r(),.03,z-1.2]],.09,.05,1,5)}
 // ---- the culture hall. One heart in the middle as big as a man, four that feed it
 front(s,-58,13.2,11,{w:4,h:3.6,color:0x59646b,label:'心臓  THE HEART',tone:GREEN,rough:true})
 cell(s,{...D,rough:true,ground:HEX,sides:PANELS,roof:DECK,bare:[-1,1],lamp:0x5a8a78,paint:{wall:0x59655f,floor:0x4f5a56,roof:0x20292a}})
 {const Z=-74;wall(-2,2,0,8,Z-1.4,Z+1.4);wall(-1.4,1.4,0,8,Z-2,Z+2);shade(0,Z,8,8);for(let i=0;i<8;i++){const a=i*Math.PI/4;block(Math.sin(a)*1.9,.4,Z+Math.cos(a)*1.9,1.7,.8,1.1,0x3b454c,{ry:a,coat:PLATE});lamp(Math.sin(a)*2.46,.62,Z+Math.cos(a)*2.46,1.2,.05,.03,GREEN,{ry:a})}
  for(let i=0;i<14;i++){const a=i*Math.PI*2/14,q=[[Math.sin(a)*2.1,.5,Z+Math.cos(a)*2.1],[Math.sin(a+.25)*2.0,2.3,Z+Math.cos(a+.25)*2.0],[Math.sin(a+.5)*1.75,4.2,Z+Math.cos(a+.5)*1.75],[Math.sin(a+.8)*1.5,6.6,Z+Math.cos(a+.8)*1.5],[Math.sin(a+1)*2.6,9.4,Z+Math.cos(a+1)*2.6],[Math.sin(a+1.1)*7.6,10.8,Z+Math.cos(a+1.1)*7.6]];g.vine(q,.30,.10,1,8)}
  for(const [x,z] of [[-7,-64],[7,-64],[-7,-84],[7,-84]]){cover(x,z,2.6,1.2,1.1,0x3b454c,{coat:PLATE});lamp(x,.1,z,2.64,.05,1.24,GREEN);g.lump(x+.5,1.2,z,.5,.36,.4,1)}for(const [x,z] of [[-4.2,-68.6],[4.6,-79.4],[-10.4,-74],[10.4,-74]])crate(k,x,z,1.5,1.5,1.3,0x4a5a52)}
 const core=new T.Mesh(new T.IcosahedronGeometry(1.35,4),new T.ShaderMaterial({uniforms:{t:{value:0},on:{value:1}},vertexShader:'varying vec3 n,e,p;uniform float t,on;void main(){p=position;float b=pow(.5+.5*sin(t*2.1),4.);vec3 q=position*(1.+(.10*b+.09*sin(position.y*4.+t*1.6)+.05*sin(position.x*7.))*on);vec4 m=modelViewMatrix*vec4(q,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 n,e,p;uniform float t,on;void main(){float f=abs(dot(normalize(n),normalize(e))),rim=pow(1.-f,2.),b=pow(.5+.5*sin(t*2.1),4.),v=pow(.5+.5*sin(p.y*7.+sin(p.x*6.+t)*2.2+sin(p.z*5.)*1.5),8.);gl_FragColor=vec4((vec3(.02,.36,.17)*(.3+f*(.5+b))+vec3(.35,1.,.62)*(v*.8+rim*.35)*(.45+b))*on+vec3(.02,.026,.022)*(1.-on),1.);\n#include <colorspace_fragment>\n}'}));core.position.set(0,4.4,-74);root.add(core);const halo=glow(root,0,4.4,-74,10,10,GREEN)
 g.heart(-12.6,3.6,-66,{part:1,hp:16,size:.66,face:[1,0]});g.heart(12.6,3.6,-70,{part:1,hp:16,size:.66,face:[-1,0]});g.heart(-12.6,4.2,-83,{part:1,hp:16,size:.66,face:[1,0]});g.heart(0,7.2,-89.4,{part:1,hp:20,size:.76})
 for(const [a,b,c] of [[-12.4,3.6,-66],[12.4,3.6,-70],[-12.4,4.2,-83],[0,7.2,-89.2]])for(let i=0;i<3;i++)g.vine([[a,b,c],[a*.75+(r()-.5)*2,b+3+r(),c+(-74-c)*.3],[a*.35,8.2+r(),c+(-74-c)*.7],[a*.1,6,-74]],.16,.12,1,6)
 for(const e of [-1,1]){g.crawl(e*12.85,5,-76,[-e,0],{n:9,long:7,r0:.26,part:1});g.crawl(e*12.85,3,-88,[-e,0],{n:7,long:5,r0:.2,part:1})}for(const [x,z] of [[-8,-62],[8,-66],[-6,-80],[8,-86],[0,-64]])g.hang(x,z,10.7,6,{long:4,wide:2,part:1});g.crawl(-5,0,-82,'up',{n:8,long:5,r0:.14,part:1});g.crawl(6,0,-68,'up',{n:8,long:5,r0:.14,part:1})
 front(s,-90,13.2,11,{w:3.8,h:3.4,color:0x59646b,label:'苗床  NURSERY',tone:GREEN,rough:true});const d1=door(s,0,-90,3.8,3.4,{locked:true}),skin1=g.skin(d1,-89.6,4.8,4)
 cell(s,{...E,rough:true,lamp:0xdffff2,paint:{wall:0x8d9996,floor:0x7f8b88}});steps(k,-90,-106,5.6,5,28)
 s.beacons.push([-10.8,4.4,-14.5,Math.PI/2,1],[10.8,4.4,-14.5,-Math.PI/2,1],[-8,8,-58.3,Math.PI,1.4],[8,8,-58.3,Math.PI,1.4]);g.finish()
 const l=finish(s,f,n,{ceiling:0,hall:11,climb:[-90,-106,5],start:{'':[0,-2,0],heart:[0,-56,0]},leave:-105,to:n+1,shine:[22,27,.5,0,-26.5],rainTime:helpers.rainTime,sight:44,extra:{gates:{d0,d1},skin0,skin1,cabinets:f.vaults.map(([x,z])=>floorVault(k,x,z)),
  tickHeart(dt,t){core.material.uniforms.t.value=t;core.material.uniforms.on.value=g.vital[1];halo.material.opacity=.34*g.vital[1]}}})
 return alive(l,g)
}
// ---------------------------------------------------------------- 21: the nursery
export function buildNursery(n,f,helpers){
 const A={z0:0,z1:-12,w:6.4,h:3.6,tubes:[0],tone:[.86,1,.97],k:.5},B={z0:-12,z1:-38,w:19,h:6.4,tubes:[-3.4,3.4],tone:[.70,1,.90],k:.30},C={z0:-38,z1:-74,w:30,h:12,tubes:[-10,10],tone:[.72,1,.90],k:.30},D={z0:-74,z1:-83,w:6.4,h:4.4,tubes:[0],tone:[1,.72,.60],k:.5}
 const s=plot(f,[A,B,C,D],{dim:.60,skins:true,fog:0x0c1716,density:.015,sky:0xd2fff0,ground:0x22302e,
 lights:[[0,2.8,-6,0xdffff6,24,12],[0,4,-20,0x9fffdc,44,16],[0,4,-32,0x9fffdc,44,16],[-8,6,-48,0xbfffe6,90,22],[8,6,-48,0xbfffe6,90,22],[0,6,-64,0x7fffc8,110,24],[0,3.4,-78,0xff9a80,30,12]],
 more:VEINS,extra:`if(p.z<-12.&&p.z>-74.){float rows=p.z>-38.?7.2:12.6;float x=rows-abs(p.x);e+=vec3(.18,1.,.62)*.7*(.5+.5*max(0.,n.y))/(1.+x*x*.5)*(.85+.15*sin(clock*1.3+p.z));}
 e=veined(p,n,e,p.z>-12.?0.:p.z>-38.?.30*smoothstep(3.,6.4,p.y):.75*smoothstep(4.,12.,p.y)+.35*smoothstep(-58.,-74.,p.z),vital[0]);`})
 s.sign=helpers.sign;const {k,root}=s,{block,lamp,wall,cover,shade,sticker,screen}=k,put=s.things.put,g=growth(s,{seed:121}),r=seeded(21)
 cell(s,{...A,clinic:true,ground:VINYL});block(0,1.8,.1,6.6,3.6,.3,0xb9c0c0,{coat:PAINT});wall(-3.4,3.4,0,4,0,.4);s.sign(-3.08,2.0,-6,3.6,.6,'狩人計画  HUNTER PROGRAMME',GREEN,Math.PI/2);cupboard(k,2.75,-4,1.8,-Math.PI/2);s.stock.put('wheelchair',2.4,-8.6,.8);put('drip',-2.6,-9.6)
 front(s,-12,9.8,6.4,{w:3.4,h:3,label:'苗床  THE NURSERY',tone:GREEN});door(s,0,-12,3.4,3)
 // ---- row on row of him
 cell(s,{...B,clinic:true,ground:VINYL,paint:{wall:0xaebbb8,floor:0x8f9c99,roof:0x35403e}});const rows=[];for(const e of [-1,1])for(let i=0;i<5;i++){rows.push([e*7.2,-15.4-i*4.7,-e*Math.PI/2]);s.sign(e*9.3,5.0,-15.4-i*4.7,1.4,.44,'K-'+String(11+i*2+(e>0?1:0)),GREEN,-e*Math.PI/2)}tanks(s,rows,{r:.86,h:3.1,color:0x59ffb0,deep:.36})
 for(const z of [-19,-28.6])bench(k,0,z,1.2,3.6);glazed(s,-36.7,-9,-2.7,3.2);glazed(s,-36.7,2.7,9,3.2);for(const [x,z] of [[-3.4,-33.6],[3.4,-24]]){cover(x,z,1.6,.8,1.05,0xb9c0c0,{coat:PAINT});screen(x,1.45,z,.9,.5,0)}g.hang(-4,-22,6.3,5,{long:1.6});g.hang(4,-33,6.3,6,{long:2});g.crawl(-9.4,5,-36,[1,0],{n:7,long:4,r0:.14});g.crawl(9.4,5,-30,[-1,0],{n:7,long:4,r0:.14})
 front(s,-38,15.2,12,{w:4.4,h:3.8,label:'試験場  PROVING ROOM',tone:RED,color:0xaebbb8});const into=door(s,0,-38,4.4,3.8)
 // ---- the room where they are tried out: pillars, a painted floor, and four tanks that open from inside
 cell(s,{...C,ground:SLAB,sides:PANELS,roof:DECK,bare:[-1,1],paint:{wall:0x9aa8a4,floor:0x7f8b88,roof:0x2a3331,rib:0x59646b}})
 for(const [x,z] of [[-6.4,-47],[6.4,-47],[-6.4,-62.4],[6.4,-62.4]]){block(x,6,z,1.3,12,1.3,0x7a8683,{coat:PLATE});block(x,.5,z,1.6,1,1.6,0xc79a30,{coat:PLATE});for(const e of [-1,1]){sticker('stripes',x,1.4,z+e*.66,1.2,.4,e>0?0:Math.PI);lamp(x+e*.66,3.4,z,.02,3.6,.08,0xeafff6)}wall(x-.8,x+.8,0,12,z-.8,z+.8);shade(x,z,2.8,2.8)}
 for(const [x,z] of [[-11.8,-44],[11.8,-44],[-3.4,-54.8],[3.4,-54.8]])cover(x,z,2.6,.8,1.05,0x59646b,{coat:PLATE});for(const e of [-1,1]){lamp(e*2.4,.02,-56,.07,.012,30,0xb8d8cc);lamp(e*11,.02,-56,.07,.012,30,0xb8d8cc)}for(const z of [-42,-70])lamp(0,.02,z,22,.012,.07,0xb8d8cc)
 for(const e of [-1,1]){block(e*14.86,6.6,-56,.1,2.6,18,ink,{coat:STEEL});for(let i=0;i<6;i++){block(e*14.8,6.6,-48.6-i*2.96,.06,2.3,2.7,0x16302a,{coat:STEEL});lamp(e*14.76,7.6,-48.6-i*2.96,.02,.05,2.5,0xbfffe6)}s.sign(e*14.7,9,-56,7,.9,e<0?'観察室  OBSERVATION':'狩人計画  HUNTER PROGRAMME',e<0?RED:GREEN,-e*Math.PI/2)}
 const births=[[0,-61],[-11.4,-53],[11.4,-53],[0,-69.4]],pods=tanks(s,births.map(([x,z])=>[x,z,0,true]),{r:1.0,h:3.1,color:0x59ffb0,deep:.24,solid:false}),shells=births.map(([x,z])=>{wall(x-1,x+1,0,.62,z-1,z+1);return k.wall(x-.9,x+.9,.62,4,z-.9,z+.9)}),tops=shells.map(b=>[b.min.y,b.max.y]),whole=new T.Matrix4(),put_=new T.Object3D()
 births.forEach(([x,z],i)=>s.sign(x,.30,z+1.16,.9,.26,['K-40','K-41','K-42','K-01'][i],i===3?RED:GREEN))
 g.crawl(0,11.9,-60,'down',{n:12,long:12,r0:.34});for(const [x,z] of [[-9,-58],[9,-64],[0,-68],[-4,-50],[10,-46]])g.hang(x,z,11.8,6,{long:4.4,wide:2.4});for(const e of [-1,1])g.crawl(e*14.75,8,-70,[-e,0],{n:9,long:7,r0:.24});for(const [x,z] of births)for(let i=0;i<4;i++){const h=i*1.57+.5;g.vine([[x+Math.sin(h)*.9,4.2,z+Math.cos(h)*.9],[x+Math.sin(h)*1.4,7,z+Math.cos(h)*1.4],[x*.8+Math.sin(h)*2,10,z+Math.cos(h)*2],[x*.5,11.9,z*.5-30]],.13,.2)}
 front(s,-74,15.2,12,{w:3.6,h:3.4,label:'最上階  TO THE TOP',tone:RED,color:0x9aa8a4});const out=door(s,0,-74,3.6,3.4,{locked:true})
 // ---- his own lift
 cell(s,{...D,ground:STONE,sides:STONE,lamp:0xffe2d6,paint:{wall:0x2a2e34,floor:0x3a3d44,roof:0x1b1f23,dado:0x1b1f23,rib:0x34393f}});block(0,2.2,-83.1,6.8,4.4,.3,BLACK,{coat:STONE});wall(-3.4,3.4,0,5,-83.4,-83);for(const e of [-1,1]){block(e*.72,1.5,-82.86,1.4,3,.12,0x8a6a34,{coat:STEEL});block(e*1.62,1.6,-82.84,.2,3.2,.2,0x3a4046,{coat:STEEL});lamp(e*1.62,1.6,-82.72,.05,3,.02,RED)}lamp(0,1.5,-82.78,.02,2.9,.02,0xffc8b4);s.sign(0,3.5,-82.8,3,.5,KANJI+'  '+NAME,RED);block(2.2,1.2,-82.8,.34,.5,.12,0x3a4046,{coat:STEEL});lamp(2.2,1.3,-82.72,.12,.12,.03,RED)
 s.beacons.push([-13,9,-38.4,Math.PI,1.4],[13,9,-38.4,Math.PI,1.4],[-13,9,-73.6,0,1.4],[13,9,-73.6,0,1.4]);g.finish()
 const l=finish(s,f,n,{ceiling:12,hall:13,start:{'':[0,-2,0],room:[0,-36,0]},to:n+1,shine:[30,36,.4,0,-56],rainTime:helpers.rainTime,sight:50,extra:{gates:{into,out},births,broken:[],
  crack(i,ctx){const [x,z]=births[i];l.broken[i]=true;pods.glass.setMatrixAt(i,put_.matrix.makeScale(0,0,0));pods.glass.instanceMatrix.needsUpdate=true;shells[i].min.y=-90;shells[i].max.y=-86;l.changed();const at=new V(x,1.8,z+.9);l.glass.spray({x,y:1.9,z:z+.6,w:1.8,h:2.6},new V(0,0,1),1.15,60);ctx.sound('glass',at,1.2);ctx.sound('tankFlood',at,1.1);ctx.kick(1)}}})
 for(let i=0;i<4;i++){const m=new T.Matrix4();pods.glass.getMatrixAt(i,m);births[i].whole=m}
 return alive(l,g,()=>{l.broken=[];births.forEach((b,i)=>{pods.glass.setMatrixAt(i,b.whole);shells[i].min.y=tops[i][0];shells[i].max.y=tops[i][1]});pods.glass.instanceMatrix.needsUpdate=true})
}
