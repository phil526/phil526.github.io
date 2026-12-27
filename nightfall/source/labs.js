import * as T from 'three'
import {V,glow} from './city'
import {plain} from './quality'
import {kit,grown,pathing,polish,room,glazing,white,bone,steel,ink,duct,STONE,STEEL,RAW,PAINT} from './kit'
import {parts} from './detail'
import {arm,cryo,strand,ring} from './exhibits'
import {floorVault} from './vaults'
import {powerGrid} from './grid'
import {mist} from './mist'
import {life} from './life'

// The research floors of the Sanei tower: a hall of white concrete three storeys high with glass
// laboratories down both sides, 42 m wide and 70 m long, in seven bays. Bulkheads cut the hall in
// lengths, so the way winds through the laboratories, always onward, from the lift behind z 35 to
// the lift vault at z -35. The stairwell has a room of its own behind the last bay on the right: a
// door in the side wall, then straight on and up.
//
// The building itself is drawn on a plan 28 m wide and 7.2 m high and put up GROW times as wide
// and as tall (see grown() in kit.js): the plan's measures are h, side and top. Whatever people
// use is drawn full size and only its place comes off the plan.
export const GROW=1.5,BAY=10,HALF=BAY*3.5,HALL=6.6*GROW,SIDE=14*GROW,TOP=7.2*GROW,LIFT=0
const h=6.6,side=14,top=7.2
// The stairs: x, where the flight starts and ends, how high it climbs and half its width.
export const STAIR={x:10.2*GROW,z0:-HALF-GROW,z1:-HALF-10.6*GROW,rise:5*GROW,half:1.4*GROW}
// The middle of bay i, and the line it starts at, counted from the lift.
export const middle=i=>HALF-BAY*(i+.5),edge=i=>HALF-BAY*i
// Tubes in the middle of the hall, accent lines along the fascia, panels in the laboratories.
const f2=x=>(x*GROW).toFixed(2)
const recipe=`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 float inside=1.-smoothstep(${HALL.toFixed(2)},${(HALL+.35).toFixed(2)},abs(p.x)),s=sign(p.x);
 gloss=0.;
 if(p.z<-${HALF}.05)return vec3(.93,1.,1.02)*(strip(p,n,${f2(10.2)},${f2(8.8)},3.4)+.07)*dim*2.2+accent*(strip(p,n,${f2(8.84)},${f2(3.4)},.24)+strip(p,n,${f2(11.56)},${f2(3.4)},.24));
 vec3 e=vec3(.93,1.,1.02)*(strip(p,n,0.,${f2(7.1)},3.5)+.5*strip(p,n,-4.9,8.9,2.2)+.5*strip(p,n,4.9,8.9,2.2))*inside;
 e+=accent*strip(p,n,s*${f2(6.0)},${f2(4.62)},.46)*inside;
 // Under the fascia, and washing up the office windows
 e+=vec3(.95,.98,1.)*strip(p,n,s*8.5,4.7,.55)*inside*step(p.y,4.9);
 e+=vec3(.86,.97,1.)*strip(p,n,s*${f2(10.2)},${f2(3.2)},2.5)*(1.-inside);
 e+=accent*strip(p,n,s*${f2(13.6)},${f2(.8)},.2)*(1.-inside);
 e+=vec3(.20,.17,.34)*exp((-${HALF}.-p.z)*.22)*inside;
 float corner=mix(.6,1.,smoothstep(0.,.9,p.y+abs(n.y)*2.));
 corner*=mix(1.,.68,(1.-smoothstep(0.,1.3,abs(abs(p.x)-${HALL.toFixed(2)})))*step(.5,abs(n.y)));
 float wave=pow(max(0.,sin(clock*4.6+floor(p.z/8.)*1.4)),3.);
 gloss=(sheen(p,r,0.,${f2(7.1)},.2)*inside+(sheen(p,r,-4.9,8.9,.14)+sheen(p,r,4.9,8.9,.14))*.5*inside+sheen(p,r,s*${f2(10.2)},${f2(3.2)},.26)*(1.-inside)*.6)*dim*2.6;
 return e*corner*dim+vec3(.5,.02,.012)*alarm*(.16+.16*wave)*inside;
 }`

// The offices over the laboratories, seen through their windows at night: rows of desks with the
// screens left on, somebody still at theirs, blinds, and strip lights running away from the glass.
function officeMap(){
 const W=1536,H=608,c=document.createElement('canvas');c.width=W;c.height=H
 const g=c.getContext('2d'),r=(k=>()=>(k=(k*16807)%2147483647)/2147483647)(4711)
 let b=g.createLinearGradient(0,0,0,H);b.addColorStop(0,'#22343b');b.addColorStop(.55,'#14232a');b.addColorStop(1,'#0a1216');g.fillStyle=b;g.fillRect(0,0,W,H)
 // Back wall with its doors and shelves, then the ceiling lights in perspective
 g.fillStyle='#1a2c33';g.fillRect(0,230,W,190);for(let i=0;i<13;i++){const x=i*122+r()*30,w=52+r()*40;g.fillStyle=i%3?'#122027':'#2c4a54';g.fillRect(x,i%3?262:246,w,i%3?120:174);if(i%3)for(let k=0;k<4;k++)for(let q=0;q<w-8;q+=5+r()*6){g.fillStyle=['#33525c','#4d3a2a','#5b6a6c','#23404a'][Math.floor(r()*4)];g.fillRect(x+4+q,268+k*29,3+r()*3,18+r()*6)}else{g.fillStyle='#8fdfeb44';g.fillRect(x+w*.62,262,w*.2,70)}}
 g.save();g.shadowColor='#bff4ff';g.shadowBlur=26;for(const cx of [260,768,1276])for(let k=0;k<4;k++){const y=60+k*46,w=190/(1+k*.55);g.fillStyle=`rgba(225,250,255,${.95-.17*k})`;g.fillRect(cx-w/2+(cx-768)*-.08*k,y,w,13/(1+k*.4))}g.restore()
 // Two rows of desks: partitions, monitors, chairs, and people as dark shapes against the glow
 for(const [y,s,n,a] of [[402,.62,11,.6],[498,1,7,1]])for(let i=0;i<n;i++){
 const x=(i+.5)*W/n+(r()-.5)*24,w=150*s;g.fillStyle='#0d171c';g.fillRect(x-w/2,y,w,H-y);g.fillStyle='#29424a';g.fillRect(x-w/2,y,w,5*s);g.fillStyle='#1b2d34';g.fillRect(x-w/2-6*s,y-52*s,8*s,H-y+52*s)
 for(const o of [-.24,.2]){const mx=x+o*w,mw=52*s,mh=32*s,on=r()>.24;g.fillStyle='#05090b';g.fillRect(mx-mw/2-2,y-mh-13*s,mw+4,mh+4);g.fillRect(mx-3*s,y-12*s,6*s,12*s);if(on){g.save();g.shadowColor='#6fe0f0';g.shadowBlur=22*s;g.fillStyle=`rgba(96,206,224,${.55*a})`;g.fillRect(mx-mw/2,y-mh-11*s,mw,mh);g.restore();g.fillStyle=`rgba(220,252,255,${.7*a})`;for(let k=0;k<6;k++)g.fillRect(mx-mw/2+4*s,y-mh-7*s+k*4.6*s,(.2+.7*r())*(mw-8*s),1.6*s)}}
 if(r()>.45){const px=x-.02*w,py=y-34*s;g.fillStyle='#060b0e';g.beginPath();g.ellipse(px,py-22*s,11*s,14*s,0,0,7);g.fill();g.beginPath();g.moveTo(px-30*s,y+30*s);g.quadraticCurveTo(px-28*s,py-5*s,px-7*s,py-9*s);g.lineTo(px+7*s,py-9*s);g.quadraticCurveTo(px+28*s,py-5*s,px+30*s,y+30*s);g.fill();g.strokeStyle='#8fe6f266';g.lineWidth=1.6;g.beginPath();g.arc(px,py-22*s,12*s,-2.6,-.6);g.stroke()}
 else if(r()>.4){g.fillStyle='#1f4a2c';for(let k=0;k<9;k++){g.beginPath();g.ellipse(x+w*.4+(r()-.5)*22*s,y-16*s-r()*26*s,4*s,11*s,(r()-.5)*2,0,7);g.fill()}}
 }
 // Blinds half drawn in places, the frame, its transom, and dirt gathered in the corners of the glass
 for(let i=0;i<4;i++)if(i!==1){const x=i*384,d=[150,0,64,220][i];for(let y=0;y<d;y+=9){g.fillStyle='#93a6aa';g.fillRect(x,y,384,5.4);g.fillStyle='#31434a';g.fillRect(x,y+5.4,384,2)}g.fillStyle='#c3cdcf';g.fillRect(x,d,384,7);for(const q of [70,314]){g.fillStyle='#44565c';g.fillRect(x+q,0,2,d)}}
 b=g.createLinearGradient(0,H-90,0,H);b.addColorStop(0,'#0000');b.addColorStop(1,'#000b');g.fillStyle=b;g.fillRect(0,H-90,W,90)
 for(let i=0;i<=4;i++){const x=i*384;g.fillStyle='#0b0f12';g.fillRect(x-13,0,26,H);g.fillStyle='#46535a';g.fillRect(x-13,0,3,H);g.fillStyle='#1d262b';g.fillRect(x+7,0,3,H)}
 for(const y of [0,H-22]){g.fillStyle='#0b0f12';g.fillRect(0,y,W,22);g.fillStyle='#46535a';g.fillRect(0,y+(y?0:19),W,3)}g.fillStyle='#0b0f12';g.fillRect(0,182,W,13);g.fillStyle='#3a474d';g.fillRect(0,182,W,2)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t
}
let office
function chairModel(){
 const g=new T.Group()
 parts(g,(b,l,c)=>{
 b(0,.5,0,.5,.07,.48,0x1a1d20);b(0,.86,.235,.46,.6,.05,0x202428)
 for(let i=0;i<5;i++)b(0,.66+i*.1,.205,.42,.02,.02,0x33383c)
 b(0,.28,0,.06,.4,.06,0x565c61)
 for(let i=0;i<5;i++){const a=i*Math.PI*.4;b(Math.cos(a)*.15,.07,Math.sin(a)*.15,.3,.035,.05,0x3a4045);b(Math.cos(a)*.27,.035,Math.sin(a)*.27,.06,.07,.06,0x0d0f10)}
 for(const s of [-1,1]){b(s*.28,.68,.02,.05,.035,.3,0x15181a);b(s*.28,.59,.1,.03,.17,.04,0x3a4045)}
 })
 return g.children
}

export function buildLabs(n,f,helpers){
 const {pane:skyPane,rainTime,sign}=helpers,c=f.color,gates=f.gates,last=f.last||[5,-1],gated=i=>gates.find(g=>g[0]===i)
 const world=new T.Scene(),root=new T.Group()
 root.position.y=5*n;world.add(root)
 world.background=new T.Color(0x0c141b)
 world.fog=new T.FogExp2(0x3d4a50,.011)
 world.add(new T.HemisphereLight(0xeaf6ff,0x7d8488,.5))
 for(const z of [21,0,-21]){
 const l=new T.PointLight(0xf4fbff,40,30,1.7);l.position.set(0,7.6,z);root.add(l)
 }
 office??=officeMap()
 const k_=kit(root,{recipe,accent:c,dim:.45,origin:[0,5*n,0]}),big=grown(k_,GROW),{walls,updates,dummy}=k_,{block,lamp,wall,shade,screen,sticker,grille}=big,own=k_
 const glass=glazing(root,walls),chairs=[],uppers=[],beacons=[]

 // Shell
 block(0,-.1,0,2*side,.2,2*HALF,0xcdd2d1,{seam:1,coat:STONE})
 block(0,top+.4,0,2*side,.2,2*HALF,0x24282b)
 for(const s of [-1,1]){
 block(s*(side+.1),top/2,0,.2,top,2*HALF,white,{seam:1})
 // Everything above the laboratories
 block(s*10.35,3.42,0,7.3,.3,2*HALF,bone);wall(Math.min(s*6.5,s*14),Math.max(s*6.5,s*14),3.27,top,-HALF,HALF)
 block(s*6.86,top/2+2.1,0,.3,4.2-.2,2*HALF,white,{seam:1})
 // Slanted fascia, its light line and dark soffit
 block(s*6.28,3.86,0,.5,1.16,2*HALF,white,{rz:-s*.2,seam:1})
 block(s*6.3,3.22,0,.78,.1,2*HALF,ink)
 lamp(s*6.0,4.5,0,.05,.05,2*HALF,c);block(s*6.3,4.5,0,.62,.12,2*HALF,bone)
 // Ceiling services
 for(let k=0;k<3;k++)block(s*(2.05+k*1.15),7.02,0,.62,.42,2*HALF,duct)
 block(s*2.62,6.86,0,.1,.1,2*HALF,0x6d2a20)
 for(let i=0;i<7;i++){
 const z=middle(i)
 // vents let into the fascia
 for(const v of [2.5,-2.5]){block(s*6.0,3.86,z+v,.09,.36,2.5,steel);grille('louvre',s*5.95,3.86,z+v,1.6,.3,-s*Math.PI/2)}
 dummy.position.set(s*6.7*GROW,5.87*GROW,z);dummy.rotation.set(0,-s*Math.PI/2,0);dummy.scale.set(8.9,2.35*GROW,1);dummy.updateMatrix();uppers.push(dummy.matrix.clone())
 }
 }
 for(let i=0;i<7;i++)lamp(0,7.12,middle(i),.26,.05,8.6,0xf7fdff);block(0,7.24,0,1.1,.12,2*HALF,ink)
 for(let i=0;i<=7;i++){
 const z=edge(i),inner=i>0&&i<7
 block(0,6.95,z,13.2,.42,.5,bone)
 for(const s of [-1,1]){
 const zz=i===0?z-.3:i===7?z+.3:z
 block(s*6.4,top/2,zz,.95,top,.98,white,{seam:1});wall(Math.min(s*5.93,s*6.88),Math.max(s*5.93,s*6.88),0,top,zz-.49,zz+.49)
 block(s*6.4,.09,zz,1.03,.18,1.06,steel);shade(s*6.3,zz,1.3,1.3)
 lamp(s*5.9,1.62,zz-.4,.02,2.7,.035,c)
 if(inner){beacons.push([s*5.92*GROW,6.95,zz,-s*Math.PI/2,1.9])}
 }
 }
 // Laboratories: glass fronts, partitions with a way through, and equipment
 const doorBay=(s,i)=>(i+(s>0?1:0))%2===1||gates.some(g=>g[1]===s&&(g[0]===i||g[0]===i-1))||(last[0]===i&&last[1]===s)
 // The last bay on the right is the way to the stairs, not a laboratory.
 const landing=(s,i)=>s>0&&i===6
 const rand=k=>{const v=Math.sin(k*91.7+n*37.1)*4375.3;return v-Math.floor(v)}
 const anchors={lab:[],hall:[]},{block:b_,lamp:l_,cover:cover_,wall:w_,shade:sh_,screen:sc_,sticker:st_,grille:g_}=own
 for(const s of [-1,1])for(let i=0;i<7;i++){
 const z=middle(i),x=s*HALL
 if(landing(s,i))continue
 // Two rows of glass: tall panes with a rail above head height and lights over it
 const spans=doorBay(s,i)?[[-4.5,-2.32],[-2.32,-.14],[-.14,2.05]]:[[-4.5,-2.25],[-2.25,0],[0,2.25],[2.25,4.5]]
 b_(x,.09,z,.26,.18,9,ink);b_(x,4.68,z,.26,.22,9,ink)
 for(const [a,b] of spans){
 glass.pane(x,1.62,z+(a+b)/2,b-a-.09,2.86,true);glass.pane(x,3.88,z+(a+b)/2,b-a-.09,1.36,true)
 b_(x,2.4,z+a,.15,4.6,.1,ink);b_(x,2.4,z+b,.15,4.6,.1,ink);b_(x,3.13,z+(a+b)/2,.17,.13,b-a,0x3a444b,{coat:STEEL})
 for(const q of [.14,-.14])b_(x-s*.085,3.13,z+(a+b)/2+q*(b-a)*3,.02,.07,.07,0x9aa4a9,{coat:STEEL})
 st_('frost',x-s*.012,1.42,z+(a+b)/2,b-a-.12,b-a-.12,-s*Math.PI/2)
 }
 if(doorBay(s,i)){
 l_(x-s*.13,2.35,z+2.12,.03,4.5,.045,c);l_(x-s*.13,2.35,z+4.44,.03,4.5,.045,c);l_(x-s*.13,4.58,z+3.28,.03,.045,2.32,c)
 // Over the doorway: its number, and the rail the doors ran on
 b_(x,3.7,z+3.28,.12,.9,2.2,0x2f383e,{coat:STEEL});b_(x-s*.1,3.2,z+3.28,.12,.12,2.3,0x59646b,{coat:STEEL});sign(x-s*.07,3.72,z+3.28,1.9,.5,'LAB '+n+'0'+(i*2+(s>0?2:1))+'  '+f.jp+'室',c,-s*Math.PI/2)
 }
 anchors.lab.push([s*15.4,z])
 for(const q of [-2.3,2.3])for(const e of [13.1,17.6]){l_(s*e,4.87,z+q,2.7,.05,.8,0xeefbff);for(const o of [-1,1])b_(s*e,4.87,z+q+o*.44,2.8,.09,.07,0xc9cfd0)}
 // Air handling between the lamps
 g_(i%2?'fan':'louvre',s*15.35,4.88,z,1.5,.9,0,-1);b_(s*12,4.72,z,.5,.32,9.7,duct);b_(s*18.9,4.76,z,.34,.24,9.7,0x8b9499,{coat:STEEL});for(let k=-2;k<3;k++){b_(s*12,4.72,z+k*2,.56,.36,.07,0x59646b,{coat:STEEL});b_(s*18.9,4.76,z+k*2+.7,.39,.29,.06,0x59646b,{coat:STEEL})}
 for(const q of [-2.5,2.5])g_('louvre',s*12-s*.256,4.72,z+q,.9,.24,-s*Math.PI/2)
 lamp(s*13.93,2.6,z,.04,.05,9.6,c)
 if(i<6){
 // Partition: solid, then a gap near the outer wall for flanking
 const pz=z-BAY/2,gate=gated(i),power=gate?.[1]===s||(last[0]===i&&last[1]===s),gap=gate?gate[1]===s:!landing(s,i+1)&&(i+(s>0?1:0))%3!==0
 const a=6.9,b=gap?11.4:side
 block(s*(a+b)/2,1.63,pz,b-a,3.27,.18,white,{seam:1});wall(Math.min(s*a,s*b),Math.max(s*a,s*b),0,3.3,pz-.09,pz+.09)
 lamp(s*(a+b)/2,2.95,pz+.1,b-a,.03,.03,c)
 if(gap){block(s*13.75,1.63,pz,.5,3.27,.18,white);wall(Math.min(s*13.5,s*14),Math.max(s*13.5,s*14),0,3.3,pz-.09,pz+.09);block(s*12.45,3.05,pz,2.1,.45,.18,white);if(!gate)for(const e of [11.44,13.46])lamp(s*e,1.4,pz+.1,.025,2.8,.03,c)}
 if(!power){
 // A control wall: the big display, the cabinets it hangs over, a breaker board and the drawings
 sc_(s*13.9,2.75,pz+.17,3.6,1.8,0,i%2);b_(s*13.9,2.75,pz+.12,3.8,2.0,.06,ink)
 for(let k=0;k<4;k++){b_(s*12.4+s*k*1.0,.5,pz+.38,.96,1,.55,k%2?0x8b969c:0x7b858b,{coat:STEEL});g_(k%2?'louvre':'slot',s*12.4+s*k*1.0,.38,pz+.665,.74,.5);b_(s*12.4+s*k*1.0+.3,.82,pz+.665,.18,.04,.03,ink);for(let j=0;j<4;j++)l_(s*12.4+s*k*1.0-.32+j*.07,.83,pz+.662,.03,.03,.01,[0x5dffb0,0x5dffb0,0xffb35a,c][(j+k)%4])}
 b_(s*13.9,1.03,pz+.39,4.1,.06,.62,0x2a3036);w_(Math.min(s*11.9,s*15.95),Math.max(s*11.9,s*15.95),0,1.05,pz+.09,pz+.68);sh_(s*13.9,pz+.4,4.1,.7)
 st_('breakers',s*16.55,1.75,pz+.115,.9,.9);st_('wiring',s*11.2,2.0,pz+.105,1.1,1.1);st_('goggles',s*11.2,1.2,pz+.105,.5,.5)
 }
 // The far side of the same partition
 st_(i%2?'notice':'evac',s*12.2,1.9,pz-.105,1.1,1.1,Math.PI);st_('labels',s*13.4,1.75,pz-.105,.8,.8,Math.PI);g_('louvre',s*15.2,4.0,pz-.115,2.2,.6,Math.PI);g_('louvre',s*15.2,4.15,pz+.115,2.2,.44)
 }
 // Wall units with lit shelves, a ladder rail along the top
 for(let k=-1.5;k<=1.5;k++){
 const uz=z+k*2.3;if(rand(i*7+k+s*3)<.22){
 // Where there is none: a fume cupboard's duct, a panel and what people pin up
 g_('fan',s*20.89,2.9,uz,1.3,1.3,-s*Math.PI/2);st_('breakers',s*20.88,1.5,uz,1,1,-s*Math.PI/2);st_('notes',s*20.88,1.6,uz+.95,.7,.7,-s*Math.PI/2);continue}
 cover_(s*20.5,uz,.8,1.9,3.1,bone);b_(s*20.12,3.16,uz,.1,.07,2.3,0x9aa4a9,{coat:STEEL})
 for(let j=0;j<6;j++){b_(s*20.08,.45+j*.46,uz,.05,.36,1.6,ink);l_(s*20.05,.3+j*.46,uz,.02,.025,1.5,j%2?c:0xbdf6ff)
 // What is kept there: reagent jars, instrument cases, files, racks of samples that glow
 const y=.287+j*.46;b_(s*19.99,y,uz,.22,.02,1.66,steel);let at=-.74
 for(let q=0;at<.70;q++){const k_=rand(i*31+k*7+j*13+q*3+s),wide=.06+.16*rand(q*5+j+i*9+k),tall=k_<.3?.20+.08*k_:k_<.55?.12+.1*rand(q+i):.25-.1*rand(q*2+j);at+=wide/2+.012;if(at+wide/2>.78)break
 if(k_<.24)for(let e=0;e<2;e++){b_(s*19.98,y+.045,uz+at+(e-.5)*wide*.5,.05,.07,.035,ink);l_(s*19.98,y+.115,uz+at+(e-.5)*wide*.5,.034,.075,.026,[c,0x7dffb0,0xffb35a][(q+j)%3])}
 else if(k_<.84){b_(s*19.99,y+.01+tall/2,uz+at,.15,tall,wide,[0x8f9aa0,0xc9cdca,0x3b4a52,0x5d6b70,0x9a7a3e,0x41545c][Math.floor(k_*37)%6],{coat:k_<.6?STEEL:PAINT});if(wide>.1)b_(s*19.91,y+.01+tall*.62,uz+at,.004,tall*.2,wide*.62,0xe4e6e0)}
 at+=wide/2+(k_>.75?.09:.004)}}
 }
 const kind=(['arm','tank','strand','arm','tank','arm'][(i+n*2+(s>0?3:0))%6])
 const theme=n===2?(i%2?'tank':kind):n===4?(i%2?'strand':kind):n===1||n===3?(i%2?'arm':kind):kind
 // The machine of the room, half as big again as a man could lift
 const fx=s*13.2,fz=z-2.0,stand=new T.Group();stand.position.set(fx,0,fz);root.add(stand)
 st_('stripes',fx,.014,fz+1.45,2.6,.34,0,true);st_('stripes',fx,.014,fz-1.45,2.6,.34,0,true)
 if(theme==='arm'){
 cover_(fx,fz,1.9,1.9,.62,white);b_(fx,.66,fz,1.96,.06,1.96,steel);l_(fx,.36,fz,1.92,.04,1.92,c);stand.scale.setScalar(1.35)
 arm(stand,0,.68/1.35,0,n===1?0xff8022:0xdfe5e6,updates);st_('labels',fx,.34,fz+.955,.5,.5)
 }else if(theme==='tank'){w_(fx-1.05,fx+1.05,0,4.2,fz-1.05,fz+1.05);sh_(fx,fz,2.3,2.3);cryo(stand,0,0,2.2,2.2,4.3,n===2?c:0x6ff0d8,updates);for(const e of [-1,1]){b_(fx+e*1.2,1.3,fz,.12,2.6,.12,0x9aa4a9,{coat:STEEL});b_(fx+e*1.1,2.6,fz,.34,.1,.1,0x9a3324,{coat:STEEL})}}
 else{cover_(fx,fz,1.7,1.7,.9);l_(fx,.92,fz,1.4,.03,1.4,c);stand.scale.setScalar(1.35);strand(stand,0,.98/1.35,0,c,updates);st_('plate',fx,.5,fz+.86,.42,.42)}
 // Two lab benches end to end with their instruments
 for(const e of [0,1]){
 const bx=s*(15.1+e*2.75),bz=z+1.5
 cover_(bx,bz,2.7,.85,.95,white);b_(bx,.97,bz,2.8,.05,.95,0x3a4247)
 for(let k=0;k<3;k++){b_(bx-.8+k*.8,.5,bz+.44,.7,.62,.03,bone);b_(bx-.8+k*.8,.72,bz+.46,.24,.03,.03,steel)}
 if(!e){
 sc_(bx-.75,1.36,bz-.1,.8,.5,0,1);sc_(bx+.5,1.3,bz-.15,.62,.42,.3,0)
 b_(bx-.75,1.05,bz-.13,.3,.12,.2,ink);b_(bx+1,1.13,bz,.3,.28,.3,bone);b_(bx+1,1.33,bz-.04,.1,.24,.1,steel,{rx:.4});l_(bx+1,1.1,bz+.16,.16,.04,.01,c)
 for(let k=0;k<4;k++)l_(bx+.05+k*.09,1.06,bz+.25,.04,.13,.04,[0x6ff0d8,c,0xff9b5e,0x9fd8ff][k])
 }else{
 // Incubator, centrifuge, a rack of flasks
 b_(bx-.75,1.36,bz-.05,.8,.72,.6,0xc3cacd,{coat:STEEL});l_(bx-.82,1.38,bz+.26,.5,.44,.01,0x2d5a50);g_('slot',bx-.75,1.66,bz+.262,.7,.1);for(let k=0;k<3;k++)l_(bx-.44,1.5-k*.09,bz+.262,.05,.05,.012,[0x5dffb0,0xffb35a,c][k])
 b_(bx+.12,1.14,bz,.5,.3,.5,0x8b969c,{coat:STEEL});b_(bx+.12,1.3,bz,.42,.05,.42,0x2a3036);st_('labels',bx+.12,1.14,bz+.256,.26,.26)
 for(let k=0;k<6;k++){b_(bx+.62+k*.11,1.07,bz-.1,.07,.13,.07,0x9fc4c8,{coat:STONE});l_(bx+.62+k*.11,1.05,bz-.1,.055,.08,.074,[c,0x7dffb0,0x9fd8ff][k%3])}b_(bx+.9,1.02,bz-.1,.74,.03,.16,steel)
 }}
 }
 // Desks down both sides of the hall
 for(const s of [-1,1])for(const i of f.desks||[1,2,4,5]){
 const z=middle(i),x=s*6.7
 w_(x-.5,x+.5,0,1.02,z-1.75,z+1.75);sh_(x,z,1.1,3.7)
 b_(x,.99,z,1.04,.06,3.56,0xb4babb)
 for(const k of [-1,1]){
 b_(x,.5,z+k*1.45,.96,.94,.58,white);b_(x,.05,z+k*1.45,.9,.1,.52,ink)
 for(let j=0;j<3;j++){b_(x-s*.485,.24+j*.27,z+k*1.45,.02,.245,.52,bone);b_(x-s*.5,.31+j*.27,z+k*1.45,.02,.025,.2,steel)}
 }
 b_(x+s*.45,.6,z,.05,.74,2.4,bone);l_(x-s*.53,.965,z,.012,.018,3.5,c)
 for(const k of [-1,0,1]){
 const kz=z+k*1.05
 b_(x+s*.12,1.05,kz,.2,.03,.3,ink);b_(x+s*.16,1.15,kz,.05,.24,.06,steel)
 sc_(x+s*.1,1.42,kz,.86,.48,-s*Math.PI/2+k*s*.12,(k+i)&1)
 b_(x-s*.22,1.035,kz,.2,.02,.5,0x23282c)
 }
 b_(x+s*.22,1.17,z+1.62,.28,.3,.22,0x39464d);b_(x+s*.1,1.13,z-1.62,.3,.22,.3,bone)
 for(const k of [-.72,.62])chairs.push([x-s*.95,z+k,s*1.35+k*.9])
 anchors.hall.push([x,z])
 }
 // Free-standing cover in the middle, staggered so the hall never has one safe lane
 for(const [x,z,w,d,h=1.02,kind='bar'] of f.islands||[]){
 cover_(x,z,w,d,h,white);b_(x,h+.02,z,w+.08,.05,d+.08,0xb4babb)
 l_(x,.16,z,w+.02,.035,d+.02,c)
 if(kind==='holo'){
 const halo=ring(root,x,h+1.15,z,.62,.012,c),inner=ring(root,x,h+1.15,z,.44,.008,0xc8fbff)
 updates.push(t=>{halo.rotation.set(Math.PI/2+.3*Math.sin(t),t*.7,0);inner.rotation.set(t*.9,.4,t*.5)})
 sc_(x,h+1.15,z,1.5,.82,0,0);glow(root,x,h+.3,z,2.2,1.5,c).material.opacity=.35
 }else for(let k=0;k<3;k++)b_(x+(k-1)*w*.3,h*.55,z+d/2+.012,w*.24,h*.5,.03,bone)
 }
 const cabinets=(f.vaults||[]).map(([x,z])=>floorVault(k_,x,z))
 const end=-HALF,up=Math.min(5,n+2)
 ends(k_,{n,f,root,skyPane,sign})
 for(const s of [-1,1])for(const i of [1,4]){
 sign(s*8.86,4.05,edge(i),.9,.36,'0'+n+' / '+f.jp,c,-s*Math.PI/2)
 }

 const grid=powerGrid(k_,sign,{gates,last,lift:[LIFT,end],stair:{x:HALL,z:-HALF+3.6,w:2.6,label:'階段  STAIRS ▲ '+up+'F'},accent:c,n})
 clutter(k_,n,f,rand,doorBay,landing,gated);gallery(k_,{n,f,sign,gated,root})
 const fog=mist(root),alive=life(k_,{n,f,root,fog,gates,updates,rand})
 k_.finish({n,color:c})
 k_.batch(uppers,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:office}))
 for(const child of chairModel())k_.batch(chairs.map(([x,z,a])=>{dummy.position.set(x,0,z);dummy.rotation.set(0,a,0);dummy.scale.setScalar(1);dummy.updateMatrix();return dummy.matrix.clone()}),child.geometry,child.material,false)
 polish(root,2*SIDE,2*HALF,.72);const sill=plain?{}:polish(root,2*STAIR.half,1.4,.4,STAIR.x,end-.5)
 glass.finish()
 const inside=(x,z)=>(Math.abs(x)<SIDE-.2&&Math.abs(z)<HALF-.35)||(Math.abs(x-STAIR.x)<STAIR.half-.15&&z<0&&z>-HALF-12.6*GROW)
 const nav=pathing(walls,{x0:-SIDE-.5,x1:SIDE+.5,z0:-HALF-.5,z1:HALF+.5,region:(x,z)=>Math.abs(x)<SIDE-.5&&Math.abs(z)<HALF-.5&&!(z<1.4-HALF&&Math.abs(x)<4.2)})
 return room({world,root,k:k_,glass,nav,cabinets,beacons,inside,grid,fog,alive,ceiling:TOP,hall:HALL,stairs:{...STAIR,top:-HALF-10.4*GROW,room:p=>p.x>HALL+.4&&p.z<-25.3||p.z<-HALF-.6&&p.x>HALL-1},half:HALF,sealed:()=>grid.vault.open<.95,
 // Is there a shut bulkhead between these two?
 split:(a,b)=>gates.some(([i],j)=>{const z=edge(i+1);return a.z<z!==b.z<z&&!grid.passed(j)}),
 entry:{x:0,z:HALF},exits:[{x:LIFT,z:-HALF,kind:'main',to:n+1}],
 heightAt(x,z){return z<STAIR.z0&&Math.abs(x-STAIR.x)<STAIR.half+.1?T.MathUtils.clamp((STAIR.z0-z)/(STAIR.z0-STAIR.z1),0,1)*STAIR.rise:0},
 update(t,dt,at){rainTime.value=t;fog.time.value=t;alive.tick(t,dt,this.alarmed());sill.visible=alive.near(end,12);this.tick(t,dt,at)}})
}

// The walls at both ends of a research floor: the lift he came in by, the one he leaves by with the skyline
// over it, and the stairs beside that.
export function ends(k,{n,f,root,skyPane,sign,wall:paint=white}){
 const c=f.color,big=grown(k,GROW),{block}=big,{block:b_,wall:w_}=k
 // Far end: skyline window over the lift vault
 const end=-HALF,up=Math.min(5,n+2),sx=10.2
 const wide=new T.Mesh(new T.PlaneGeometry(11.4*GROW,2.5*GROW),skyPane);wide.position.set(0,5.55*GROW,end+.16);root.add(wide)
 for(let k=0;k<=6;k++)block(-5.7+k*1.9,5.55,end+.2,.09,2.5,.1,ink)
 block(0,5.55,end+.2,11.4,.08,.1,ink);block(0,4.2,end+.18,13,.2,.3,white)
 // Open where the lift stands (5.4 m wide and 3.7 m high, as in every wall) and at the foot of the stairs
 const HX=STAIR.half,SX=STAIR.x
 for(const [a,b] of [[-SIDE,LIFT-2.7],[LIFT+2.7,SX-HX]]){b_((a+b)/2,2.8,end,b-a,5.6,.3,paint,{seam:1});w_(a,b,0,TOP,end-.15,end+.15)}
 w_(LIFT-2.7,LIFT+2.7,3.7,TOP,end-.15,end+.15);b_(LIFT,4.65,end,5.4,1.9,.3,paint,{seam:1});block(0,5.6,end,13.4,3.6,.24,paint,{seam:1})
 b_((SIDE+SX+HX)/2,2.6,end,SIDE-SX-HX,5.2,.3,paint,{seam:1});w_(SX+HX,SIDE,0,TOP,end-.15,end+.15)
 w_(SX-HX,SX+HX,4.6,TOP,end-.15,end+.15)
 glow(root,LIFT,3.9,end+1.2,6,1.8,c).material.opacity=.35
 stairwell(k,{root,skyPane,sign,c,up})
 // The opening for the lift you arrived in
 for(const s of [-1,1]){b_(s*(2.7+SIDE)/2,2.8,HALF,SIDE-2.7,5.6,.3,paint,{seam:1});w_(s*2.7,s*SIDE,0,TOP,HALF-.15,HALF+.15)}
 w_(-2.7,2.7,3.7,TOP,HALF-.15,HALF+.15);b_(0,4.65,HALF,5.4,1.9,.3,paint,{seam:1});block(0,5.5,HALF,13,3.6,.3,paint,{seam:1})
 sign(0,7.6,HALF-.2,9,1.7,'0'+n+'  '+f.name.toUpperCase(),c,Math.PI)
}
// The turrets hang on masts let down from the ceiling
export function masts({block,sticker},f){
 for(const [x,z] of f.turrets||[]){block(x,8.7,z,.16,4.4,.16,0x59646b,{coat:STEEL});block(x,6.55,z,.42,.12,.42,steel);for(const q of [-1,1])block(x+q*.13,8.6,z,.03,4.2,.03,q>0?0x9a3324:0x1b1f22);for(let q=0;q<4;q++)block(x,7.2+q*.9,z,.24,.05,.24,0x3a444b,{coat:STEEL});sticker('stripes',x,6.95,z+.083,.16,.16)}
}
// The stair room: the last bay on the right, finished like the corridor, and the flight
// that leaves it through the end wall.
function stairwell(k,{root,skyPane,sign:sign_,c,up}){
 const sx=10.2,end=-HALF,flight=grown(k,GROW,GROW,end),own=k,sign=(x,y,z,w,h_,...o)=>sign_(x*GROW,y*GROW,z,w*GROW,h_*GROW,...o)
 let {block,lamp,wall,sticker,grille}=grown(k,GROW)
 // Solid panels where the laboratories have glass
 for(const [a,b] of [[end,end+2.3],[end+4.9,end+BAY]]){block(h,1.63,(a+b)/2,.24,3.27,b-a,white,{seam:1});wall(h-.12,h+.12,0,3.3,a,b)}
 block(h,3.1,end+3.6,.24,.7,2.6,white);wall(h-.12,h+.12,2.7,3.3,end+2.3,end+4.9)
 for(const z of [end+8.2,end+5,end+1.8])lamp(sx,3.25,z,3.4,.05,.5,0xf4fdff)
 for(const s of [-1,1]){lamp(s<0?6.76:13.93,.12,end+5,.03,.05,9.6,c);lamp(s<0?6.76:13.93,2.85,end+5,.03,.05,9.6,c);block(s<0?6.8:13.9,1.02,end+5,.06,.09,s<0?.01:9.6,steel)}
 block(sx,3.16,end+BAY-.14,7,.16,.2,ink)
 sign(13.88,1.75,end+4.6,2.6,1.3,'▲  0'+up+'F',c,-Math.PI/2);sticker('exit',13.86,2.6,end+1.6,.8,.8,-Math.PI/2);sticker('drip',13.87,2.3,end+8.6,1.6,1.6,-Math.PI/2)
 own.cover(20.2,end+7.6,1.1,3.2,.46,0x33393e);own.block(20.8,.72,end+7.6,.14,.5,3.2,0x33393e);grille('fan',13.88,2.45,end+7.6,1.6,.8,-Math.PI/2);grille('louvre',13.88,1.0,end+1.6,1.2,.5,-Math.PI/2);sticker('evac',12.4,1.35,end+BAY-.1,.8,.8,Math.PI);sticker('poster1',9,1.9,end+BAY-.08,1,1.15,Math.PI);sticker('keep',11.4,1.9,end+BAY-.08,.8,.8,Math.PI)
 for(let i=0;i<3;i++)sticker('arrow',sx,.014,end+6.2-i*1.8,.9,1.15,0,true,0x7c8486);sticker('stripes',sx,.014,end+.25,2.7,.3,0,true)
 for(let k=0;k<3;k++)block(13.86,3.02-k*.1,end+5,.09,.07,9.7,[0x9a3324,0xb9c0c2,steel][k])
 // Doorway in the end wall
 block(sx,3.35,end,2.8,.5,.3,white);block(sx,3.12,end+.2,3.1,.12,.14,ink);for(const s of [-1,1]){lamp(sx+s*1.45,1.55,end+.2,.06,3.0,.06,c);block(sx+s*1.55,1.55,end+.17,.14,3.1,.1,ink)}
 ;({block,lamp,wall,sticker,grille}=flight)
 const z0=end-1,z1=end-10.6
 // The flight: white risers, dark treads with a lit edge
 const steps=42,run=(z0-z1)/steps
 for(let k=0;k<steps;k++){
 const h=(k+1)*5/steps,z=z0-(k+.5)*run
 block(sx,h/2-.02,z,2.8,h-.04,run,k%2?0xd5d9d8:0xcdd2d1);block(sx,h-.02,z-.01,2.8,.04,run+.03,0x5b656b,{coat:STEEL});lamp(sx,h-.055,z0-k*run+.012,2.6,.016,.012,c)
 }
 block(sx,2.5,z1-1.2,2.8,5,2.4,0xcdd2d1,{seam:1,coat:STONE});block(sx,-.1,end-.6,2.8,.2,1.4,0xcdd2d1,{coat:STONE})
 const slope=Math.atan2(5,z0-z1),len=Math.hypot(5,z0-z1),mid=(z0+z1)/2
 for(const s of [-1,1]){
 const x=sx+s*1.5;block(x,4.5,end-6.6,.2,9.2,13,white,{seam:1});wall(sx+s*1.4,sx+s*1.6,0,10,end-13.2,end)
 // The corridor's fascia, light line and pipes climb with the stairs
 lamp(sx+s*1.35,3.4,mid,.06,.03,len,c,{rx:slope});block(sx+s*1.32,3.46,mid,.09,.07,len,0xc7ced2,{rx:slope,coat:STEEL});block(sx+s*1.385,2.72,mid,.03,.34,len,0x5b656b,{rx:slope,coat:STEEL})
 for(let k=0;k<3;k++)block(sx+s*(1.32-k*.12),8.86-k*.02,end-6.6,.09,.09,13,[0x9a3324,0xb9c0c2,0xc8a03a][k])
 for(let i=0;i<4;i++){const z=end-2-i*2.9;block(sx+s*1.37,(4.6+Math.min(5,(z0-z)*.52)*.5)+1.4,z,.07,6.2,.26,bone);sticker(i%2?'code':'hazard',sx+s*1.39,1.7+Math.max(0,(z0-z)*.52),z-1.2,.34,.34,-s*Math.PI/2)}
 }
 const sideWin=new T.Mesh(new T.PlaneGeometry(8,2.3),skyPane);sideWin.rotation.y=-Math.PI/2;root.add(sideWin);sideWin.position.set((sx+1.385)*GROW,7.3*GROW,end-7.4*GROW);sideWin.scale.setScalar(GROW);for(let i=0;i<=5;i++)block(sx+1.37,7.3,end-3.4-i*1.6,.06,2.3,.08,ink)
 block(sx,9.1,end-6.6,3.2,.2,13,0x24282b);block(sx,8.98,end-6.6,.7,.08,12,ink);lamp(sx,8.92,end-6.6,.26,.04,12,0xf7fdff);for(let i=0;i<5;i++)block(sx,8.85,end-2-i*2.4,2.8,.24,.24,bone)
 // The door at the head of the stairs
 block(sx,7,end-13.1,3.2,4.4,.2,white,{seam:1});block(sx,6.35,end-12.96,1.9,2.7,.08,0xc3cacd,{coat:STEEL});block(sx,6.35,end-12.9,.03,2.7,.03,ink);lamp(sx,7.76,end-12.9,2,.06,.05,c);for(const s of [-1,1]){lamp(sx+s*1.0,6.35,end-12.9,.05,2.8,.05,c);sticker('stripes',sx+s*.47,5.5,end-12.91,.9,.3)}
 sign(sx,8.3,end-12.93*GROW,1.9,.56,'0'+up+'F',c);glow(root,sx*GROW,6.6*GROW,end-12.4*GROW,5,5,c).material.opacity=.32
 const l=new T.PointLight(0xf4fbff,7,17,1.2);l.position.set(sx*GROW,6.4*GROW,end-6.5*GROW);root.add(l);const m=new T.PointLight(0xf4fbff,10,14,1.5);m.position.set(sx*GROW,3.2,end+5);root.add(m)
}
// The things people leave behind: service runs, notices, wear and paperwork.
function clutter(k,n,f,rand,doorBay,landing,gated){
 const c=f.color,{block,lamp,sticker,grille}=k,plan=grown(k,GROW),FACE=5.925*GROW,OUT=SIDE-.02
 for(const s of [-1,1]){
 const face=-s*Math.PI/2
 // Pipes and a cable tray under the fascia, clamped, flanged and labelled for what they carry
 for(const [x,y,r,col] of [[8.56,4.50,.15,0xb9c0c2],[8.32,4.56,.09,0x9a3324],[8.17,4.59,.07,0xc8a03a],[8.06,4.61,.04,0x1b1f22]])block(s*x,y,0,r,r,2*HALF,col,{coat:STEEL})
 for(let i=0;i<24;i++){const z=33.5-i*2.92;block(s*8.38,4.70,z,.72,.05,.08,steel);block(s*8.70,4.5,z,.05,.36,.1,steel);block(s*8.56,4.5,z+1.4,.2,.2,.05,0x7d878d,{coat:STEEL});if(i%4===1)sticker('flow',s*8.56-s*.078,4.5,z+.7,.55,.55,face)}
 for(let i=0;i<7;i++){
 const z=middle(i),pz=edge(i)
 // On the pillars, at the height of a hand or an eye: reader, call point, notices, conduit
 if(i){
 const pick=Math.floor(rand(i*5+s)*4),x=s*FACE
 sticker(JPN[n-1],x-s*.012,3.05,pz-.03,.84,.84,face,false,0x4e565a);sticker(['keep','exit','bio','laser'][pick],x-s*.014,1.92,pz-.08,.46,.46,face);sticker('hazard',x-s*.014,1.42,pz-.24,.2,.2,face);sticker('plate',x-s*.014,1.42,pz+.02,.24,.24,face)
 sticker('stripes',s*5.875*GROW-s*.02,.14,pz,1.04,.30,face);sticker('drip',x-s*.01,5.9,pz,1,1.8,face);sticker('rust',x-s*.012,.75,pz+.2,.5,.8,face)
 // Card reader with its lit pad, on a steel back plate
 block(x-s*.02,1.42,pz+.32,.04,.36,.2,0x59646b,{coat:STEEL});block(x-s*.05,1.44,pz+.32,.04,.28,.15,ink);lamp(x-s*.072,1.51,pz+.32,.01,.09,.11,0x9feeff);for(let a=0;a<3;a++)for(let b=0;b<3;b++)block(x-s*.074,1.43-a*.032,pz+.285+b*.035,.008,.022,.025,0xaab4b9,{coat:STEEL});block(x-s*.02,2.4,pz+.32,.03,1.6,.03,0x8b969c,{coat:STEEL})
 for(const q of [1.7,2.3,2.9])block(x-s*.03,q,pz+.32,.045,.05,.08,0x59646b,{coat:STEEL})
 if(pick===3){// a fire cabinet: door, handle, pressure window
 block(x-s*.11,.98,pz-.22,.22,.86,.34,0xa82a1c,{coat:PAINT});block(x-s*.225,.98,pz-.22,.012,.78,.27,0xc03524,{coat:PAINT});block(x-s*.235,1.12,pz-.22,.01,.34,.13,0x10181c);block(x-s*.245,.88,pz-.12,.03,.14,.025,0xc7ced2,{coat:STEEL});sticker('fire',x-s*.233,.78,pz-.24,.16,.16,face)}
 else{block(x-s*.035,1.02,pz-.24,.07,.19,.15,0xb32318,{coat:PAINT});block(x-s*.075,1.02,pz-.24,.012,.09,.09,0xe8eaea);lamp(x-s*.05,1.16,pz-.24,.04,.03,.05,0xff4030)}
 grille('slot',x-s*.012,.52,pz-.02,.6,.36,face)
 }
 if(landing(s,i))continue
 // Along the outer wall above the shelves: conduit, vents, posters and stains
 for(let q=0;q<3;q++)block(s*(OUT-.10),4.42-q*.13,z,.1,.085,9.7,[0x9a3324,0xb9c0c2,steel][q],{coat:STEEL});for(let q=0;q<5;q++)block(s*(OUT-.09),4.29,z-4+q*2,.16,.44,.06,0x59646b,{coat:STEEL})
 for(let q=0;q<3;q++)sticker('drip',s*(OUT-.015),3.5,z-3.1+q*3,1.5,1.7,face)
 sticker(rand(i*3+s*2)>.5?'poster1':'poster2',s*(OUT-.01),2.1,z+4.55,.72,.86,face);sticker('exit',s*(OUT-.01),3.6,z-4.5,.62,.62,face)
 {
 // A lamp on an arm over each bench, and the paper left under it
 for(const e of [0,1]){
 const hx=s*(15.1+e*2.75),hz=z+1.5
 block(hx+.2,3.7,hz,.05,2.4,.05,0x9aa3a6);block(hx,2.5,hz,.55,.05,.05,0x9aa3a6);block(hx-.3,2.3,hz,.05,.36,.05,0x9aa3a6);block(hx-.3,2.1,hz,.36,.06,.22,white);lamp(hx-.3,2.065,hz,.3,.012,.16,0xf4ffff)
 for(let q=0;q<3;q++)block(hx-.4+q*.42,1.0,hz+.12*Math.sin(q*5),.21,.006,.29,0xf4f4ee,{ry:rand(i+q*7)*1.4-.7,coat:RAW})
 }}
 // Floor paint across every doorway, gratings and access hatches
 if(doorBay(s,i)){sticker('stripes',s*9.25,.014,z+3.28,.5,2.3,0,true,0xb0b0b0);sticker('floor1',s*11.4,.014,z+3.3,1.2,1.2,s*Math.PI/2,true,0x808686)}
 grille('grate',s*4.4,.012,z-2.6,1.5,.72,Math.PI/2,1);if(i%2)grille('grate',s*11.2,.012,z-2.4,1.6,.6,Math.PI/2,1);if(rand(i*2+s)>.45)sticker('crack',s*(1.8+3*rand(i)),.013,z+1.4*s,1.9,1.9,rand(i)*6,true,0x8a9092)
 // The painted walkway along the desks
 block(s*8.1,.003,z,.09,.008,8.6,0xc79a30,{coat:PAINT})
 }
 // Hanging lights along both sides of the hall
 for(let i=0;i<7;i++){const z=middle(i);block(s*4.9,9.02,z,.42,.12,6.4,0x3a444b,{coat:STEEL});lamp(s*4.9,8.945,z,.26,.03,6.1,0xf2fbff);for(const q of [-1,1]){lamp(s*4.9+q*.2,8.95,z,.02,.02,6.2,c);block(s*4.9,9.7,z+q*2.6,.025,1.3,.025,ink)}}
 }
 for(let i=0;i<7;i++){
 const z=middle(i)-3,gate=gated(i)
 sticker('arrow',0,.014,z,1.2,1.6,gate?-gate[1]*Math.PI/2:0,true,0x7c8486) // where the hall is sealed it points into the laboratories
 // Ceiling: sprinklers, grilles between the ducts, cable trays
 for(const x of [-1.95,1.95]){block(x,10.2,z,.05,.4,.05,0xc9cfd0);block(x,9.98,z,.18,.03,.18,0xc9cfd0);block(x,10.2,z+4,.05,.4,.05,0xc9cfd0);block(x,9.98,z+4,.18,.03,.18,0xc9cfd0)}
 for(const s of [-1,1]){block(s*7.3,10.1,z+3,.07,.07,9.9,0x1b1f22);block(s*7.5,10.16,z+3,.5,.05,9.9,0x4a545a,{coat:STEEL});grille(i%2?'fan':'louvre',s*4.8,10.17,z+1,1.6,.6,Math.PI/2,-1)}
 }
 masts(k,f)
 plan.sticker('badge',-9.4,2,-HALF+.16,1.7,1.7);sticker('evac',4.4,1.8,-HALF+.16,1.1,1.1);sticker('keep',-4.4,1.9,-HALF+.16,.7,.7);grille('louvre',-6.6,3.6,-HALF+.17,1.8,.6);grille('fan',7.0,3.6,-HALF+.17,2,1)
 for(const s of [-1,1]){sticker('evac',s*4.6,1.8,HALF-.17,1.1,1.1,Math.PI);grille('fan',s*6.6,3.7,HALF-.17,2,1,Math.PI);sticker('drip',s*5,4.4,HALF-.16,3,2.4,Math.PI)}
}
const JPN=['one','two','three','four']
// Footbridges across the hall from one line of offices to the other, the signs that hang from
// them, and what stands about on the floor below: information posts, gas trolleys, stacked cases.
function gallery(k,{n,f,sign,gated,root}){
 const {block,lamp,sticker,grille,cover,wall,shade,screen}=k,c=f.color,Y=6.78,W=HALL-.7
 for(const i of [1,2,3,4,5,6]){
 const z=edge(i);if(gated(i-1))continue
 block(0,Y,z,2*W,.16,1.9,0x3a444b,{coat:STEEL});for(const e of [-1,1]){
 block(0,Y-.06,z+e*.98,2*W,.38,.09,0x6c777e,{coat:STEEL});lamp(0,Y-.27,z+e*.98,2*W-.4,.025,.05,c);sticker('stripes',-W+1.4,Y-.05,z+e*1.03,1.6,.8,e>0?0:Math.PI);sticker('stripes',W-1.4,Y-.05,z+e*1.03,1.6,.8,e>0?0:Math.PI)
 for(const y of [.45,.8,1.12])block(0,Y+y,z+e*.95,2*W,y>1?.06:.03,y>1?.06:.03,y>1?0xc9a227:0x9aa4a9,{coat:STEEL});for(let q=0;q<13;q++)block(-W+q*W/6,Y+.6,z+e*.95,.05,1.1,.05,0x7d878d,{coat:STEEL})
 }
 for(let q=-2;q<3;q++){grille('grate',q*3.3,Y-.085,z,2.6,1.5,0,-1);if(q)lamp(q*3.3-1.65*Math.sign(q),Y-.10,z,.12,.04,1.2,0xf0faff)}
 for(const e of [-1,1]){block(e*(W-.5),Y-.62,z,.12,1.1,.12,0x59646b,{coat:STEEL,rz:e*.75});block(e*(W-.5),Y-.62,z-.7,.12,1.1,.12,0x59646b,{coat:STEEL,rz:e*.75})}
 sign(0,Y-.85,z+1.02,4.4,.74,'区画 '+(i+1)+'  SECTOR '+(i+1)+'  ▲',c);for(const e of [-1,1])block(e*1.7,Y-.38,z+1.02,.035,.4,.035,ink)
 }
 // Where nothing else stands
 const taken=[...(f.islands||[]).map(q=>[q[0],q[1],2.4]),...(f.vaults||[]).map(q=>[q[0],q[1],2.2]),...f.guards.map(q=>[q[0],q[1],1.4]),...f.guards.flatMap(q=>(q[3]||[]).map(w=>[...w,1.2])),...(f.bots||[]).map(q=>[...q,1.4]),[0,-5,5.6],[0,n===3?14.5:3.2,n===3||n===1?6.4:0]]
 const clear=(x,z,r)=>taken.every(([a,b,q])=>Math.hypot(a-x,b-z)>q+r)&&!Array.from({length:7},(_,i)=>i).some(i=>gated(i)&&Math.abs(z-edge(i+1))<2.4)
 let put=0
 for(let i=0;i<7;i++)for(const s of [-1,1]){
 const z=middle(i)+(i%2?2.6:-2.9)*s,x=s*(3.1+((i*7+(s>0?3:0))%5)*.42),what=(i*2+(s>0?1:0)+n)%4;if(!clear(x,z,.9))continue;taken.push([x,z,1.6]);put++
 if(what===0){// an information post, lit both sides
 cover(x,z,1.02,.3,.16,steel);block(x,1.32,z,.98,2.3,.18,0x3a444b,{coat:STEEL});wall(x-.5,x+.5,0,2.5,z-.12,z+.12)
 for(const e of [-1,1]){screen(x,1.62,z+e*.1,.84,1.2,e>0?0:Math.PI,i%2);sign(x,2.62,z+e*.04,.9,.26,'区画 '+(i+1),c,e>0?0:Math.PI);sticker('evac',x,.72,z+e*.096,.7,.7,e>0?0:Math.PI);lamp(x,.2,z+e*.1,.9,.02,.01,c)}
 }else if(what===1){// gas bottles chained to a trolley
 cover(x,z,1.1,.62,.2,0xc9a227,{coat:PAINT});wall(x-.5,x+.5,0,1.5,z-.28,z+.28);block(x,.95,z-.27,1.06,1.1,.05,0x9aa4a9,{coat:STEEL})
 for(let q=0;q<3;q++){const bx=x-.34+q*.34,col=[0x2f6f8a,0x9a3324,0xb9c0c2][(q+i)%3];for(let a=0;a<3;a++)block(bx,.86,z,.26,1.3,.12,col,{ry:a*1.047,coat:PAINT});for(let a=0;a<3;a++)block(bx,1.55,z,.16,.12,.075,col,{ry:a*1.047,coat:PAINT});block(bx,1.68,z,.05,.16,.05,0xc9a56a,{coat:STEEL});block(bx+.06,1.72,z,.12,.03,.03,0x2a3036);sticker('labels',bx,1.05,z+.139,.22,.22)}
 for(const y of [.6,1.2])block(x,y,z+.15,1.04,.025,.02,0x7d878d,{coat:STEEL})
 }else if(what===2){// equipment cases, one on another
 for(const [dx,y,w,d,h_,col] of [[0,0,1.5,.95,.72,0x3f4a50],[-.12,.72,1.1,.8,.5,0x6d7a80]]){block(x+dx,y+h_/2,z,w,h_-.02,d,col,{coat:STEEL});for(const e of [-1,1]){block(x+dx+e*w*.36,y+h_/2,z,.07,h_+.01,d+.03,0x9aa4a9,{coat:STEEL});block(x+dx+e*w*.18,y+h_*.62,z+d/2+.02,.12,.09,.04,0xaab4b9,{coat:STEEL})}block(x+dx,y+h_*.5,z+d/2+.006,w,.03,.012,ink)}
 wall(x-.75,x+.75,0,1.22,z-.47,z+.47);shade(x,z,1.6,1.1);sticker('code',x,.3,z+.482,.42,.42);sticker('hazard',x+.32,.98,z+.41,.28,.28);sticker('labels',x-.42,.98,z+.41,.3,.3)
 }else{// a cooling unit, breathing through its sides
 cover(x,z,1.3,1.3,1.28,0xc3cacd,{coat:STEEL});block(x,1.31,z,1.36,.07,1.36,steel);grille('fan',x,1.352,z,1.06,1.06,0,1);for(const e of [-1,1]){grille('louvre',x,.7,z+e*.655,1.04,.8,e>0?0:Math.PI);grille('louvre',x+e*.655,.7,z,1.04,.8,e*Math.PI/2);lamp(x+e*.5,1.2,z+.655,.12,.03,.01,e>0?0x5dffb0:c)}sticker('plate',x-.36,1.17,z+.656,.26,.26)
 }}
}
