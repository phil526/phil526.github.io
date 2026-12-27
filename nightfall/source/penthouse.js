import * as T from 'three'
import {V,glow} from './city'
import {STEEL,RAW,PAINT,STONE,SLAB,PLATE} from './kit'
import {plot,cell,front,door,racks,finish,NAME,KANJI} from './facility'
import {growth,VEINS,GREEN} from './growth'

// Level six, the top of the spire. A hall of the things he kept, then the room he was betrayed in all over
// again: the same pillars, the same ring of light and the same vault in the middle of it, fifty years later and
// grown over; and behind that his own window, with the switch that keeps the tower alive.
const steel=0x2b3338,ink=0x111418,BLACK=0x22262b,RED=0xff3a24,GOLD=0x8a6a34,mid=0x59636c,dark=0x3a4149
export const PLINTH=[0,-47]
const W=17,Z0=-18,Z1=-70,TOP=10,RING=6.4,H_=(Z0+Z1)/2
const g1=x=>x.toFixed(1)
// A glass case with something in it: what is it, a name under it
function show(s,x,z,label,fill){
 const {block,lamp,wall,shade}=s.k,e=Math.sign(x);block(x,.5,z,1.3,1,1.9,BLACK,{coat:STONE});block(x,1.02,z,1.36,.06,1.96,GOLD,{coat:STEEL});lamp(x-e*.66,.94,z,.02,.03,1.8,0xffd9a0);for(const a of [-1,1])for(const b of [-1,1])block(x+a*.62,1.72,z+b*.92,.05,1.36,.05,GOLD,{coat:STEEL});block(x,2.42,z,1.36,.08,1.96,BLACK,{coat:STEEL});lamp(x,2.36,z,.9,.02,1.5,0xfff0d8);wall(x-.68,x+.68,0,2.5,z-.98,z+.98);shade(x,z,2,2.6)
 s.sign(x-e*.70,.62,z,1.7,.24,label,0xffd9a0,-e*Math.PI/2);fill(x,1.05,z)
}
export function buildPenthouse(n,f,helpers){
 const A={z0:0,z1:Z0,w:8,h:4.8,tubes:[0],tone:[1,.90,.76],k:.46},B={z0:Z0,z1:Z1,w:2*W,h:TOP,tubes:[-11.6,11.6],tone:[.62,.82,1],k:.12},C={z0:Z1,z1:-85,w:16,h:6.4,tubes:[-5,5],tone:[1,.86,.7],k:.10}
 const s=plot(f,[A,B,C],{dim:.62,skins:true,fog:0x0d1318,density:.012,sky:0xcfe4f4,ground:0x2a3038,
  lights:[[0,3,-6,0xffe2c0,26,13],[0,3,-14,0xffe2c0,26,13],[0,7.6,PLINTH[1],0xffffff,90,26],[-10,5.6,-32,0x9fc8ee,40,18],[10,5.6,-32,0x9fc8ee,40,18],[-10,5.6,-62,0x9fc8ee,40,18],[10,5.6,-62,0x9fc8ee,40,18],[0,4,-78,0xffd9b0,40,16]],
  more:VEINS+`uniform float mood;
 // 0 as it was fifty years ago, 1 the growth awake, 2 only the red lamps, 3 the sun coming up
 vec3 toneOf(){float b=.55+.45*pow(max(0.,sin(clock*3.4)),2.);vec3 cold=vec3(.80,.95,1.05),green=vec3(.22,1.,.56),red=vec3(1.,.09,.05)*b,day=vec3(1.05,.74,.52);return mood<1.?mix(cold,green,mood):mood<2.?mix(green,red,mood-1.):mix(red,day,min(1.,mood-2.));}`,
  extra:`if(p.z<${g1(Z0)}&&p.z>${g1(Z1)}){vec2 c_=p.xz-vec2(0.,${g1(PLINTH[1])});float far=length(c_),ring=exp(-abs(far-${g1(RING)})*.42)*(.45+.55*max(0.,n.y)+.25*max(0.,dot(n,normalize(vec3(-c_.x,3.,-c_.y))))),pool=smoothstep(5.2,0.,far)*max(0.,n.y)*1.1;
   e*=mood<2.?1.-.75*max(0.,mood-1.):.25;e+=toneOf()*(ring*.66+pool)*(.55+.45*smoothstep(0.,7.,p.y+3.))*(mood>1.5&&mood<2.6?.75:1.);
   e+=vec3(.16,.26,.42)*max(0.,dot(n,vec3(sign(p.x),0.,0.))*.6+.4)*exp(-(16.6-abs(p.x))*.28);}
  {float d_=clamp(mood-2.,0.,1.);e+=vec3(1.25,.66,.34)*d_*(.10+.55*max(0.,dot(n,normalize(vec3(sign(p.x)*.4,.35,-1.)))))*exp(-max(0.,p.z+85.)*.012);}
  e=veined(p,n,e,p.z<${g1(Z0)}&&p.z>${g1(Z1)}?.55*smoothstep(3.,10.,p.y)+.40*smoothstep(9.,1.,length(p.xz-vec2(0.,${g1(PLINTH[1])}))):0.,vital[0]*(.35+.65*min(1.,mood)));`})
 s.sign=helpers.sign;const {k,root}=s,{block,lamp,wall,cover,shade,sticker,screen}=k,put=s.things.put,g=growth(s,{seed:404}),mood={value:0};k.u.mood=mood
 // ---- the hall of what he kept
 cell(s,{...A,ground:STONE,sides:STONE,lamp:0xffecd0,bare:[-1,1],paint:{wall:0x34383e,floor:0x565a60,roof:0x1b1f23,dado:0x1b1f23,rib:0x6b5530}});block(0,2.4,.1,8.2,4.8,.3,BLACK,{coat:STONE});wall(-4.2,4.2,0,5,0,.4)
 for(const e of [-1,1]){block(e*.72,1.5,-.12,1.4,3,.1,GOLD,{coat:STEEL});block(e*1.62,1.6,-.12,.2,3.2,.2,dark,{coat:STEEL});lamp(e*1.62,1.6,-.24,.05,3,.02,RED)}block(0,.012,-9.2,2.2,.02,16.6,0x4a1512,{coat:RAW});for(const e of [-1,1])lamp(e*1.16,.02,-9.2,.03,.012,16.6,0xffb070)
 const brass=new T.MeshStandardMaterial({color:0x9aa2a8,metalness:.8,roughness:.3}),bone=new T.MeshStandardMaterial({color:0xe9e2d2,roughness:.45}),mesh=(geo,m,x,y,z,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);root.add(o);return o}
 show(s,-2.9,-4.6,'2099  THE CHIP',(x,y,z)=>{block(x,y+.12,z,.5,.24,.7,ink,{coat:STEEL});block(x,y+.36,z,.22,.16,.02,0x2a5a6a,{coat:STEEL});lamp(x+.1,y+.36,z+.015,.12,.10,.01,0x7fdcff);lamp(x,y+.25,z,.3,.01,.4,0x7fdcff)})
 show(s,2.9,-4.6,'2099  HIS RIFLE',(x,y,z)=>{block(x,y+.44,z,.09,.13,1.0,steel,{coat:STEEL});block(x,y+.44,z-.62,.05,.05,.5,ink,{coat:STEEL});block(x,y+.33,z+.12,.07,.2,.1,ink);block(x,y+.55,z+.1,.05,.07,.26,ink);lamp(x-.05,y+.46,z-.05,.005,.02,.6,0x49e8ff);for(const e of [-1,1])block(x,y+.16,z+e*.36,.06,.32,.05,GOLD,{coat:STEEL})})
 show(s,-2.9,-9.6,'2099  KUROGANE',(x,y,z)=>{mesh(new T.BoxGeometry(.012,.06,1.36),brass,x,y+.46,z,.02);block(x,y+.46,z+.78,.05,.09,.24,ink);lamp(x+.012,y+.43,z,.004,.008,1.2,RED);for(const e of [-1,1])block(x,y+.2,z+e*.44,.06,.4,.05,GOLD,{coat:STEEL})})
 // A noodle bowl from the stall on the old street
 const bowl=new T.LatheGeometry([[0,.02],[.09,.02],[.10,0],[.11,.03],[.17,.09],[.215,.19],[.205,.19],[.16,.10],[.09,.05],[0,.045]].map(q=>new T.Vector2(...q)),28)
 show(s,2.9,-9.6,'2099  LAST MEAL',(x,y,z)=>{block(x,y+.1,z,.7,.2,.9,0x4a3522,{coat:RAW});mesh(bowl,bone,x,y+.2,z);for(const e of [-1,1])mesh(new T.CylinderGeometry(.006,.004,.42,5),new T.MeshStandardMaterial({color:0x9a3a24}),x-.05+e*.03,y+.415,z+.02,Math.PI/2,0,.2+.05*e)})
 for(const [i,l] of [[0,'2112  2121  2130'],[1,'2135  2142  2149']]){const e=i?1:-1;block(e*3.94,2.3,-14.2,.06,1.9,3.4,ink,{coat:STEEL});for(let j=0;j<3;j++){block(e*3.9,2.4,-13.1-j*1.1,.04,1.3,.9,GOLD,{coat:STEEL});screen(e*3.87,2.42,-13.1-j*1.1,.8,1.16,-e*Math.PI/2,j%2)}s.sign(e*3.88,1.5,-14.2,3,.24,l,0xffd9a0,-e*Math.PI/2)}
 front(s,Z0,W,TOP,{w:4.4,h:3.8,label:'御影  THE OWNER',tone:RED,color:0x3a4149});const into=door(s,0,Z0,4.4,3.8)
 // ---- the room itself
 s.area(-W+.3,W-.3,Z0,Z1);block(0,-.1,H_,2*W,.2,Z0-Z1,0x6d767c,{seam:1,coat:STONE});block(0,TOP+.1,H_,2*W+.4,.2,Z0-Z1,0x14181c)
 const seams=new T.MeshBasicMaterial({color:0x9fd8ff}),lit=new T.MeshBasicMaterial({color:0xe9f8ff}),halo=(r,w)=>{const q=new T.Mesh(new T.RingGeometry(r-w,r+w,96),seams);q.rotation.x=-Math.PI/2;q.position.set(PLINTH[0],.012,PLINTH[1]);root.add(q)};halo(RING,.05);halo(9.4,.03)
 const hoop=new T.Mesh(new T.TorusGeometry(RING,.10,8,96),lit);hoop.rotation.x=Math.PI/2;hoop.position.set(0,9.1,PLINTH[1]);root.add(hoop);const frame=new T.Mesh(new T.TorusGeometry(RING,.24,6,96),new T.MeshStandardMaterial({color:0x2a3138,metalness:.7,roughness:.4}));frame.rotation.x=Math.PI/2;frame.position.set(0,9.3,PLINTH[1]);frame.scale.z=.6;root.add(frame)
 for(let i=0;i<10;i++)block(0,TOP-.3,Z0-2.6-i*5.2,2*W,.6,.5,dark,{coat:STEEL})
 for(const e of [-1,1]){
  block(e*14.4,9.2,H_,1.1,.8,Z0-Z1,0x2b3238,{coat:STEEL});block(e*12.9,9.3,H_,.3,.3,Z0-Z1,0x6d2a20)
  // Tall glass and the whole city behind it
  block(e*(W-.05),.55,H_,.5,1.1,Z0-Z1,mid,{seam:1});block(e*(W-.05),9.1,H_,.5,1.8,Z0-Z1,dark,{seam:1});wall(e*(W-.32),e*(W+1),0,TOP,Z1,Z0);for(let i=0;i<=10;i++)block(e*(W-.12),4.6,Z0-i*5.2,.42,7.4,.34,mid,{seam:1});for(const y of [3.4,5.9])block(e*(W-.06),y,H_,.12,.09,Z0-Z1,0x20262b)
  for(let i=0;i<10;i++){const q=new T.Mesh(new T.PlaneGeometry(5,7.2),helpers.pane);q.position.set(e*(W-.02),4.7,Z0-2.6-i*5.2);q.rotation.y=-e*Math.PI/2;q.geometry.attributes.uv.array.forEach((v,j,a)=>{if(j%2===0)a[j]=(v+(e>0?i:9-i))/10});root.add(q)}
  for(const z of [-32,-40.2,-54.2,-62.4]){block(e*8.6,TOP/2,z,1.5,TOP,1.5,mid,{seam:1});block(e*8.6,TOP/2,z,1.62,TOP,.5,dark,{coat:STEEL});wall(e*8.6-.81,e*8.6+.81,0,TOP,z-.76,z+.76);shade(e*8.6,z,2.1,2.1);block(e*8.6,.14,z,1.9,.28,1.9,ink,{coat:STEEL});lamp(e*9.43,3,z,.02,4.6,.07,RED)}
  racks(s,e*13.4,-24,-29,2.3);racks(s,e*13.4,-57.5,-66,2.3);for(const [x,z,a,d] of [[e*4.8,-31,2.6,.9],[e*5.4,-62,2.6,.9],[e*12,-46.6,.9,2.6],[e*13,-36.4,2.2,.9]]){cover(x,z,a,d,1.05,mid,{coat:PLATE});lamp(x,1.07,z,a*.9,.02,.04,RED)}
 }
 // The vault, open and empty: it is where the growth was planted
 for(let i=0;i<4;i++)block(PLINTH[0],.10+i*.10,PLINTH[1],2.6-i*.34,.2,2.6-i*.34,[ink,mid,ink,0x6b5530][i],{ry:i%2?Math.PI/4:0,coat:STEEL});wall(-1.05,1.05,0,.42,PLINTH[1]-1.05,PLINTH[1]+1.05);shade(PLINTH[0],PLINTH[1],4,4)
 const wide=Math.PI*2;for(let i=0;i<9;i++){const h=i/9*wide,x=Math.sin(h),z=Math.cos(h);g.vine([[x*.5,.42,PLINTH[1]+z*.5],[x*1.5,.35,PLINTH[1]+z*1.5],[x*3+.4*Math.sin(i*3.1),.06,PLINTH[1]+z*3],[x*(5+1.6*Math.sin(i*5.3)),.03,PLINTH[1]+z*(5+1.6*Math.sin(i*5.3))]],.17,.02)}
 for(let i=0;i<8;i++){const h=(i+.5)/8*wide;g.vine([[Math.sin(h)*RING,9.1,PLINTH[1]+Math.cos(h)*RING],[Math.sin(h)*4.6,8.2,PLINTH[1]+Math.cos(h)*4.6],[Math.sin(h)*2.6,9.0,PLINTH[1]+Math.cos(h)*2.6],[0,9.9,PLINTH[1]]],.12,.22)}g.crawl(0,9.9,PLINTH[1],'down',{n:12,long:13,r0:.34})
 for(const [x,z] of [[-5,-36],[5,-38],[-6,-58],[6,-56],[0,-64],[-12,-46],[12,-50],[0,-28]])g.hang(x,z,9.7,5,{long:3.2,wide:2})
 // The hearts that feed him: two on the far pillars first, then two on the near ones
 for(const [e,z,part] of [[-1,-54.2,1],[1,-54.2,1],[-1,-40.2,2],[1,-40.2,2]]){g.heart(e*7.45,3.5,z,{part,hp:26,size:.56,face:[-e,0]});g.vine([[e*7.7,4.2,z],[e*7.4,7,z+.4],[e*6.6,9,z*.5+PLINTH[1]*.5],[e*4,9.8,PLINTH[1]+(z-PLINTH[1])*.3]],.12,.2,part)}
 front(s,Z1,W,TOP,{w:3.8,h:3.6,label:'御影  MIKAGE',tone:RED,color:0x3a4149});const out=door(s,0,Z1,3.8,3.6,{locked:true});for(const e of [-1,1]){screen(e*9.8,4.4,Z1+.32,6.4,3,0,e>0?1:0);block(e*9.8,4.4,Z1+.29,6.8,3.3,.03,ink);block(e*9.8,4.4,Z0-.29,6.8,3.3,.03,ink);screen(e*9.8,4.4,Z0-.32,6.4,3,Math.PI,e>0?0:1)}
 // ---- his own window, his desk and the switch
 cell(s,{...C,ground:STONE,sides:STONE,bare:[-1,1],lamp:0xffd9b0,paint:{wall:0x2f343a,floor:0x4b5057,roof:0x1b1f23,dado:0x1b1f23,rib:0x6b5530}});
 for(let i=0;i<4;i++){const q=new T.Mesh(new T.PlaneGeometry(4,6.4),helpers.pane);q.position.set(-6+i*4,3.2,-84.96);q.geometry.attributes.uv.array.forEach((v,j,a)=>{if(j%2===0)a[j]=.28+(v+i)*.11});root.add(q);block(-8+i*4,3.2,-84.8,.18,6.4,.26,0x6b5530,{coat:STEEL})}block(8,3.2,-84.8,.18,6.4,.26,0x6b5530,{coat:STEEL});block(0,.18,-84.7,16,.36,.5,ink,{coat:STONE});wall(-8.4,8.4,0,7,-85.4,-84.6)
 for(const e of [-1,1]){cover(e*4.6,-78,1.0,3.2,.78,0x3a2a1c,{coat:RAW});s.stock.put('storage_rack',e*7.2,-72.6,-e*Math.PI/2)}
 // The master switch: a post with a red lamp and a handle
 block(0,.5,-82.4,.7,1,.5,BLACK,{coat:STONE});block(0,1.02,-82.4,.76,.06,.56,GOLD,{coat:STEEL});wall(-.4,.4,0,1.05,-82.7,-82.1);const lever=new T.Group();lever.position.set(0,1.05,-82.4);root.add(lever);const bar=new T.Mesh(new T.CylinderGeometry(.03,.04,.5,10).translate(0,.25,0),brass),knob=new T.Mesh(new T.SphereGeometry(.075,18,12).translate(0,.53,0),new T.MeshBasicMaterial({color:RED}));lever.add(bar,knob);lever.rotation.x=-.6
 s.sign(0,.72,-82.13,.6,.2,'主電源  MASTER',RED);for(let i=0;i<5;i++)g.vine([[(i-2)*.12,1.0,-82.6],[(i-2)*.5,.6,-83],[(i-2)*1.6,.06,-83.4+.3*(i%2)],[(i-2)*3.2,.04,-84.2]],.07,.02)
 s.beacons.push([-13,8.6,Z0-.4,Math.PI,1.4],[13,8.6,Z0-.4,Math.PI,1.4],[-13,8.6,Z1+.4,0,1.4],[13,8.6,Z1+.4,0,1.4]);g.finish()
 const tint=new T.Color(),tones=[[.86,.96,1.05],[.24,1,.58],[1,.12,.07],[1.1,.78,.55]];let want=0,pull=0
 const l=finish(s,f,n,{ceiling:TOP,hall:W,start:{'':[0,-2,0],room:[0,-16,0]},shine:[2*W,Z0-Z1,.8,0,H_],rainTime:helpers.rainTime,sight:60,extra:{gates:{into,out},plinth:PLINTH,far:Z1,
  mood(v){want=v},nowMood(v){want=mood.value=v;l.tickRoom(0,0)},pull(){pull=1},pane:helpers.pane,
  tickRoom(dt,t){mood.value+=Math.max(-dt*.8,Math.min(dt*.8,want-mood.value));const m=mood.value,i=Math.min(2,Math.floor(m)),q=m-i,beat=i===2||m>1.5&&m<2.5?.6+.4*Math.max(0,Math.sin(t*3.4)):1;tint.setRGB(...tones[i].map((v,j)=>v+(tones[i+1][j]-v)*q)).multiplyScalar(beat);lit.color.copy(tint);seams.color.copy(tint);helpers.pane.uniforms.dawn.value=Math.max(0,m-2);lever.rotation.x+=((pull?.75:-.6)-lever.rotation.x)*(1-Math.exp(-dt*7))}}})
 const reset=l.reset;l.grow=g;l.reset=function(){reset.call(l);for(const d of l.doors)d.reset();g.reset();pull=0;lever.rotation.x=-.6;l.nowMood(0);l.won=false}
 g.reset();return l
}
