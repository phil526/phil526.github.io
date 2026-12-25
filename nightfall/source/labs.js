import * as T from 'three'
import {V,glow} from './city'
import {kit,pathing,polish,room,glazing,white,bone,steel,ink,duct,STONE,STEEL,RAW,PAINT} from './kit'
import {parts} from './detail'
import {arm,cryo,strand,ring} from './exhibits'
import {floorVault} from './vaults'
import {powerGrid} from './grid'
import {mist} from './mist'
import {life} from './life'

// The research floors of the Sanei tower: a double-height hall of white
// concrete with glass laboratories down both sides, 28 m wide and 70 m long, in seven bays.
// Bulkheads cut the hall in lengths, so the way winds through the laboratories, always
// onward, from the lift behind z 35 to the lift vault at z -35. The stairwell has a room of
// its own behind the last bay on the right: a door in the side wall, then straight on and up.
export const BAY=10,HALF=BAY*3.5,HALL=6.6,SIDE=14,TOP=7.2,STAIR=[10.2,-HALF-1,-HALF-10.6],LIFT=0
// The middle of bay i, and the line it starts at, counted from the lift.
export const middle=i=>HALF-BAY*(i+.5),edge=i=>HALF-BAY*i
// Tubes in the middle of the hall, accent lines along the fascia, panels in the laboratories.
const recipe=`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 float inside=1.-smoothstep(${HALL.toFixed(2)},${(HALL+.35).toFixed(2)},abs(p.x)),s=sign(p.x);
 gloss=0.;
 if(p.z<-${HALF}.05)return vec3(.93,1.,1.02)*(strip(p,n,${STAIR[0].toFixed(1)},7.5,2.4)+.07)*dim*2.2+accent*(strip(p,n,${(STAIR[0]-1.36).toFixed(2)},3.4,.2)+strip(p,n,${(STAIR[0]+1.36).toFixed(2)},3.4,.2));
 vec3 e=vec3(.93,1.,1.02)*strip(p,n,0.,7.1,3.1)*inside;
 e+=accent*strip(p,n,s*6.1,4.65,.34)*inside;
 e+=vec3(.86,.97,1.)*strip(p,n,s*10.2,3.2,1.75)*(1.-inside);
 e+=accent*strip(p,n,s*13.6,.8,.16)*(1.-inside);
 e+=vec3(.20,.17,.34)*exp((-${HALF}.-p.z)*.22)*inside;
 float corner=mix(.6,1.,smoothstep(0.,.7,p.y+abs(n.y)*2.));
 corner*=mix(1.,.68,(1.-smoothstep(0.,1.1,abs(abs(p.x)-${HALL.toFixed(2)})))*step(.5,abs(n.y)));
 float wave=pow(max(0.,sin(clock*4.6+floor(p.z/8.)*1.4)),3.);
 gloss=(sheen(p,r,0.,7.1,.16)*inside+sheen(p,r,s*10.2,3.2,.2)*(1.-inside)*.6)*dim*2.6;
 return e*corner*dim+vec3(.5,.02,.012)*alarm*(.16+.16*wave)*inside;
 }`

function officeMap(){
 const c=document.createElement('canvas');c.width=512;c.height=192
 const g=c.getContext('2d'),b=g.createLinearGradient(0,0,0,192)
 b.addColorStop(0,'#1b2a30');b.addColorStop(1,'#0a1216');g.fillStyle=b;g.fillRect(0,0,512,192)
 g.save();g.shadowColor='#bff4ff';g.shadowBlur=14;g.strokeStyle='#d8f6fb';g.lineWidth=5
 for(const [x,y,l] of [[30,34,120],[210,52,90],[330,26,140]]){g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y+l*.22);g.stroke()}
 g.restore()
 g.fillStyle='#2b454c';for(let i=0;i<9;i++)g.fillRect(14+i*57,128+(i*37)%22,38,64)
 g.fillStyle='#5fd8e855';for(let i=0;i<6;i++)g.fillRect(40+i*83,112+(i*29)%18,22,12)
 g.fillStyle='#0b0f12';for(let i=0;i<=4;i++)g.fillRect(i*127-3,0,8,192)
 g.fillRect(0,0,512,7);g.fillRect(0,185,512,7)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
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
 const l=new T.PointLight(0xf4fbff,17,20,1.7);l.position.set(0,5.4,z);root.add(l)
 }
 office??=officeMap()
 const k_=kit(root,{recipe,accent:c,dim:.45,origin:[0,5*n,0]}),{block,lamp,wall,walls,cover,shade,screen,sticker,updates,dummy}=k_
 const glass=glazing(root,walls),chairs=[],uppers=[],beacons=[]

 // Shell
 block(0,-.1,0,2*SIDE,.2,2*HALF,0xcdd2d1,{seam:1,coat:STONE})
 block(0,TOP+.4,0,2*SIDE,.2,2*HALF,0x24282b)
 for(const s of [-1,1]){
 block(s*(SIDE+.1),TOP/2,0,.2,TOP,2*HALF,white,{seam:1})
 // Everything above the laboratories
 block(s*10.35,3.42,0,7.3,.3,2*HALF,bone);wall(Math.min(s*6.5,s*14),Math.max(s*6.5,s*14),3.27,TOP,-HALF,HALF)
 block(s*6.86,TOP/2+2.1,0,.3,4.2-.2,2*HALF,white,{seam:1})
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
 for(const v of [2.5,-2.5]){block(s*6.02,3.78,z+v,.06,.3,1.9,ink,{rz:-s*.2});for(let k=0;k<4;k++)block(s*(5.985+k*.013),3.69+k*.066,z+v,.05,.022,1.84,0x4a5156,{rz:-s*.2})}
 dummy.position.set(s*6.7,5.87,z);dummy.rotation.set(0,-s*Math.PI/2,0);dummy.scale.set(8.9,2.35,1);dummy.updateMatrix();uppers.push(dummy.matrix.clone())
 }
 }
 for(let i=0;i<7;i++)lamp(0,7.12,middle(i),.26,.05,8.6,0xf7fdff);block(0,7.24,0,1.1,.12,2*HALF,ink)
 for(let i=0;i<=7;i++){
 const z=edge(i),inner=i>0&&i<7
 block(0,6.95,z,13.2,.42,.5,bone)
 for(const s of [-1,1]){
 const zz=i===0?z-.3:i===7?z+.3:z
 block(s*6.4,TOP/2,zz,.95,TOP,.98,white,{seam:1});wall(Math.min(s*5.93,s*6.88),Math.max(s*5.93,s*6.88),0,TOP,zz-.49,zz+.49)
 block(s*6.4,.09,zz,1.03,.18,1.06,steel);shade(s*6.3,zz,1.3,1.3)
 lamp(s*5.9,1.5,zz-.3,.03,1.5,.05,c)
 block(s*5.9,1.72,zz+.12,.05,.44,.3,ink);lamp(s*5.87,1.78,zz+.12,.02,.16,.2,0x9feeff)
 if(inner){beacons.push([s*5.92,4.7,zz,-s*Math.PI/2,1.5])}
 }
 }
 // Laboratories: glass fronts, partitions with a way through, and equipment
 const doorBay=(s,i)=>(i+(s>0?1:0))%2===1||gates.some(g=>g[1]===s&&(g[0]===i||g[0]===i-1))||(last[0]===i&&last[1]===s)
 // The last bay on the right is the way to the stairs, not a laboratory.
 const landing=(s,i)=>s>0&&i===6
 const rand=k=>{const v=Math.sin(k*91.7+n*37.1)*4375.3;return v-Math.floor(v)}
 const anchors={lab:[],hall:[]}
 for(const s of [-1,1])for(let i=0;i<7;i++){
 const z=middle(i),x=s*HALL
 if(landing(s,i))continue
 const spans=doorBay(s,i)?[[-4.5,-2.32],[-2.32,-.14],[-.14,2.05]]:[[-4.5,-2.25],[-2.25,0],[0,2.25],[2.25,4.5]]
 block(x,.05,z,.16,.1,9,ink);block(x,3.12,z,.16,.14,9,ink)
 for(const [a,b] of spans){
 glass.pane(x,1.6,z+(a+b)/2,b-a-.08,2.95,true)
 block(x,1.6,z+a,.11,3,.09,ink);block(x,1.6,z+b,.11,3,.09,ink)
 }
 if(doorBay(s,i)){lamp(x-s*.09,1.6,z+2.12,.03,2.9,.04,c);lamp(x-s*.09,1.6,z+4.44,.03,2.9,.04,c);lamp(x-s*.09,3.03,z+3.28,.03,.04,2.32,c)}
 anchors.lab.push([s*10.3,z])
 lamp(s*10.2,3.25,z-2.3,2.6,.05,.75,0xeefbff);lamp(s*10.2,3.25,z+2.3,2.6,.05,.75,0xeefbff)
 lamp(s*13.93,2.6,z,.04,.05,9.6,c)
 if(i<6){
 // Partition: solid, then a gap near the outer wall for flanking
 const pz=z-BAY/2,gate=gated(i),power=gate?.[1]===s||(last[0]===i&&last[1]===s),gap=gate?gate[1]===s:!landing(s,i+1)&&(i+(s>0?1:0))%3!==0
 const a=6.9,b=gap?11.4:SIDE
 block(s*(a+b)/2,1.63,pz,b-a,3.27,.18,white,{seam:1});wall(Math.min(s*a,s*b),Math.max(s*a,s*b),0,3.3,pz-.09,pz+.09)
 lamp(s*(a+b)/2,2.95,pz+.1,b-a,.03,.03,c)
 if(gap){block(s*13.75,1.63,pz,.5,3.27,.18,white);wall(Math.min(s*13.5,s*14),Math.max(s*13.5,s*14),0,3.3,pz-.09,pz+.09);block(s*12.45,3.05,pz,2.1,.45,.18,white)}
 if(!power)screen(s*9.2,1.75,pz+.115,2.5,1.25,0,i%2)
 }
 // Wall units with lit shelves
 for(let k=-1.5;k<=1.5;k++){
 const uz=z+k*2.3;if(rand(i*7+k+s*3)<.22)continue
 cover(s*13.55,uz,.8,1.9,2.15,bone)
 for(let j=0;j<4;j++){block(s*13.13,.45+j*.46,uz,.05,.36,1.6,ink);lamp(s*13.1,.3+j*.46,uz,.02,.025,1.5,j%2?c:0xbdf6ff)
 // What is kept there: reagent jars, instrument cases, files, racks of samples that glow
 const y=.287+j*.46;block(s*13.04,y,uz,.22,.02,1.66,steel);let at=-.74
 for(let q=0;at<.70;q++){const k_=rand(i*31+k*7+j*13+q*3+s),wide=.06+.16*rand(q*5+j+i*9+k),tall=k_<.3?.20+.08*k_:k_<.55?.12+.1*rand(q+i):.25-.1*rand(q*2+j);at+=wide/2+.012;if(at+wide/2>.78)break
 if(k_<.24)for(let e=0;e<2;e++){block(s*13.03,y+.045,uz+at+(e-.5)*wide*.5,.05,.07,.035,ink);lamp(s*13.03,y+.115,uz+at+(e-.5)*wide*.5,.034,.075,.026,[c,0x7dffb0,0xffb35a][(q+j)%3])}
 else if(k_<.84)block(s*13.04,y+.01+tall/2,uz+at,.15,tall,wide,[0x8f9aa0,0xc9cdca,0x3b4a52,0x5d6b70,0x9a7a3e,0x41545c][Math.floor(k_*37)%6],{coat:k_<.6?STEEL:PAINT})
 at+=wide/2+(k_>.75?.09:.004)}}
 }
 const kind=(['arm','tank','strand','arm','tank','arm'][(i+n*2+(s>0?3:0))%6])
 const theme=n===2?(i%2?'tank':kind):n===4?(i%2?'strand':kind):n===1||n===3?(i%2?'arm':kind):kind
 const fx=s*8.7,fz=z-2.1
 if(theme==='arm'){
 cover(fx,fz,1.5,1.5,.62,white);block(fx,.66,fz,1.56,.06,1.56,steel);lamp(fx,.36,fz,1.52,.04,1.52,c)
 arm(root,fx,.68,fz,n===1?0xff8022:0xdfe5e6,updates)
 }else if(theme==='tank'){wall(fx-.75,fx+.75,0,2.9,fz-.75,fz+.75);shade(fx,fz,1.6,1.6);cryo(root,fx,fz,1.5,1.5,2.9,n===2?c:0x6ff0d8,updates)}
 else{cover(fx,fz,1.25,1.25,.9);lamp(fx,.92,fz,1.0,.03,1.0,c);strand(root,fx,.98,fz,c,updates)}
 {
 // Lab bench with instruments
 const bx=s*10.7,bz=z+1.5
 cover(bx,bz,2.7,.85,.95,white);block(bx,.97,bz,2.8,.05,.95,0x3a4247)
 for(let k=0;k<3;k++){block(bx-.8+k*.8,.5,bz+.44,.7,.62,.03,bone);block(bx-.8+k*.8,.72,bz+.46,.24,.03,.03,steel)}
 screen(bx-.75,1.36,bz-.1,.8,.5,0,1);screen(bx+.5,1.3,bz-.15,.62,.42,.3,0)
 block(bx-.75,1.05,bz-.13,.3,.12,.2,ink);block(bx+1,1.13,bz,.3,.28,.3,bone);block(bx+1,1.33,bz-.04,.1,.24,.1,steel,{rx:.4});lamp(bx+1,1.1,bz+.16,.16,.04,.01,c)
 for(let k=0;k<4;k++)lamp(bx+.05+k*.09,1.06,bz+.25,.04,.13,.04,[0x6ff0d8,c,0xff9b5e,0x9fd8ff][k])
 }
 }
 // Desks down both sides of the hall
 for(const s of [-1,1])for(const i of f.desks||[1,2,4,5]){
 const z=middle(i),x=s*4.35
 wall(x-.5,x+.5,0,1.02,z-1.75,z+1.75);shade(x,z,1.1,3.7)
 block(x,.99,z,1.04,.06,3.56,0xb4babb)
 for(const k of [-1,1]){
 block(x,.5,z+k*1.45,.96,.94,.58,white);block(x,.05,z+k*1.45,.9,.1,.52,ink)
 for(let j=0;j<3;j++){block(x-s*.485,.24+j*.27,z+k*1.45,.02,.245,.52,bone);block(x-s*.5,.31+j*.27,z+k*1.45,.02,.025,.2,steel)}
 }
 block(x+s*.45,.6,z,.05,.74,2.4,bone);lamp(x-s*.53,.965,z,.012,.018,3.5,c)
 for(const k of [-1,0,1]){
 const kz=z+k*1.05
 block(x+s*.12,1.05,kz,.2,.03,.3,ink);block(x+s*.16,1.15,kz,.05,.24,.06,steel)
 screen(x+s*.1,1.42,kz,.86,.48,-s*Math.PI/2+k*s*.12,(k+i)&1)
 block(x-s*.22,1.035,kz,.2,.02,.5,0x23282c)
 }
 block(x+s*.22,1.17,z+1.62,.28,.3,.22,0x39464d);block(x+s*.1,1.13,z-1.62,.3,.22,.3,bone)
 for(const k of [-.72,.62])chairs.push([x-s*.95,z+k,s*1.35+k*.9])
 anchors.hall.push([x,z])
 }
 // Free-standing cover in the middle, staggered so the hall never has one safe lane
 for(const [x,z,w,d,h=1.02,kind='bar'] of f.islands||[]){
 cover(x,z,w,d,h,white);block(x,h+.02,z,w+.08,.05,d+.08,0xb4babb)
 lamp(x,.16,z,w+.02,.035,d+.02,c)
 if(kind==='holo'){
 const halo=ring(root,x,h+1.15,z,.62,.012,c),inner=ring(root,x,h+1.15,z,.44,.008,0xc8fbff)
 updates.push(t=>{halo.rotation.set(Math.PI/2+.3*Math.sin(t),t*.7,0);inner.rotation.set(t*.9,.4,t*.5)})
 screen(x,h+1.15,z,1.5,.82,0,0);glow(root,x,h+.3,z,2.2,1.5,c).material.opacity=.35
 }else for(let k=0;k<3;k++)block(x+(k-1)*w*.3,h*.55,z+d/2+.012,w*.24,h*.5,.03,bone)
 }
 const cabinets=(f.vaults||[]).map(([x,z])=>floorVault(k_,x,z))
 // Far end: skyline window over the lift vault
 const end=-HALF,up=Math.min(5,n+2),[sx,z0,z1]=STAIR
 const wide=new T.Mesh(new T.PlaneGeometry(11.4,2.5),skyPane);wide.position.set(0,5.55,end+.16);root.add(wide)
 for(let k=0;k<=6;k++)block(-5.7+k*1.9,5.55,end+.2,.09,2.5,.1,ink)
 block(0,5.55,end+.2,11.4,.08,.1,ink);block(0,4.2,end+.18,13,.2,.3,white)
 // Open where the lift stands (5.4 m wide) and at the foot of the stairs
 for(const [a,b] of [[-SIDE,LIFT-2.7],[LIFT+2.7,sx-1.4]]){block((a+b)/2,1.85,end,b-a,3.7,.3,white,{seam:1});wall(a,b,0,TOP,end-.15,end+.15)}
 wall(LIFT-2.7,LIFT+2.7,3.7,TOP,end-.15,end+.15);block(0,5.6,end,13.4,3.6,.24,white,{seam:1})
 block((SIDE+sx+1.4)/2,1.75,end,SIDE-sx-1.4,3.5,.3,white,{seam:1});wall(sx+1.4,SIDE,0,TOP,end-.15,end+.15)
 wall(sx-1.4,sx+1.4,3.1,TOP,end-.15,end+.15)
 glow(root,LIFT,3.9,end+1.2,6,1.8,c).material.opacity=.35
 stairwell(k_,{root,skyPane,sign,c,up,rand})
 // The opening for the lift you arrived in
 for(const s of [-1,1]){block(s*(2.7+SIDE)/2,1.85,HALF,SIDE-2.7,3.7,.3,white,{seam:1});wall(s*2.7,s*SIDE,0,TOP,HALF-.15,HALF+.15)}
 wall(-2.7,2.7,3.7,TOP,HALF-.15,HALF+.15);block(0,5.5,HALF,13,3.6,.3,white,{seam:1})
 sign(0,5.6,HALF-.2,6,1.3,'0'+n+'  '+f.name.toUpperCase(),c,Math.PI)
 for(const s of [-1,1])for(const i of [1,4]){
 sign(s*5.9,2.62,edge(i),.86,.34,'0'+n+' / '+f.jp,c,-s*Math.PI/2)
 }

 const grid=powerGrid(k_,sign,{gates,last,lift:[LIFT,end],stair:{x:HALL,z:-HALF+3.6,w:2.6,label:'階段  STAIRS ▲ '+up+'F'},accent:c,n,hall:HALL,top:TOP})
 clutter(k_,n,f,rand,doorBay,landing)
 const fog=mist(root),alive=life(k_,{n,f,root,fog,gates,updates,wall,cover,shade,rand})
 k_.finish({n,color:c})
 k_.batch(uppers,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:office}))
 for(const child of chairModel())k_.batch(chairs.map(([x,z,a])=>{dummy.position.set(x,0,z);dummy.rotation.set(0,a,0);dummy.scale.setScalar(1);dummy.updateMatrix();return dummy.matrix.clone()}),child.geometry,child.material,false)
 polish(root,2*SIDE,2*HALF,.72);const sill=polish(root,2.8,1.4,.4,sx,end-.5)
 glass.finish()
 const inside=(x,z)=>(Math.abs(x)<SIDE-.2&&Math.abs(z)<HALF-.35)||(Math.abs(x-sx)<1.25&&z<0&&z>-HALF-12.6)
 const nav=pathing(walls,{x0:-14.5,x1:14.5,z0:-HALF-.5,z1:HALF+.5,region:(x,z)=>Math.abs(x)<SIDE-.5&&Math.abs(z)<HALF-.5&&!(z<1.4-HALF&&Math.abs(x)<4.2)})
 return room({world,root,k:k_,glass,nav,cabinets,beacons,inside,grid,fog,alive,ceiling:TOP,stairs:true,half:HALF,sealed:()=>grid.vault.open<.95,
 // Is there a shut bulkhead between these two?
 split:(a,b)=>gates.some(([i],j)=>{const z=edge(i+1);return a.z<z!==b.z<z&&!grid.passed(j)}),
 entry:{x:0,z:HALF},exits:[{x:LIFT,z:-HALF,kind:'main',to:n+1}],
 heightAt(x,z){return z<STAIR[1]&&Math.abs(x-STAIR[0])<1.5?T.MathUtils.clamp((STAIR[1]-z)/(STAIR[1]-STAIR[2])*5,0,5):0},
 update(t,dt,at){rainTime.value=t;fog.time.value=t;alive.tick(t,dt,this.alarmed());sill.visible=alive.near(end,12);this.tick(t,dt,at)}})
}

// The stair room: the last bay on the right, finished like the corridor, and the flight
// that leaves it through the end wall.
function stairwell({block,lamp,wall,shade,sticker,screen,cover},{root,skyPane,sign,c,up}){
 const [sx,z0,z1]=STAIR,end=-HALF,tread=0xb9c0c0
 // Solid panels where the laboratories have glass
 for(const [a,b] of [[end,end+2.3],[end+4.9,end+BAY]]){block(HALL,1.63,(a+b)/2,.24,3.27,b-a,white,{seam:1});wall(HALL-.12,HALL+.12,0,3.3,a,b)}
 block(HALL,3.1,end+3.6,.24,.7,2.6,white);wall(HALL-.12,HALL+.12,2.7,3.3,end+2.3,end+4.9)
 for(const z of [end+8.2,end+5,end+1.8])lamp(sx,3.25,z,3.4,.05,.5,0xf4fdff)
 for(const s of [-1,1]){lamp(s<0?6.76:13.93,.12,end+5,.03,.05,9.6,c);lamp(s<0?6.76:13.93,2.85,end+5,.03,.05,9.6,c);block(s<0?6.8:13.9,1.02,end+5,.06,.09,s<0?.01:9.6,steel)}
 block(sx,3.16,end+BAY-.14,7,.16,.2,ink)
 sign(13.88,1.75,end+4.6,2.6,1.3,'▲  0'+up+'F',c,-Math.PI/2);sticker('exit',13.86,2.6,end+1.6,.8,.8,-Math.PI/2);sticker('drip',13.87,2.3,end+8.6,1.6,1.6,-Math.PI/2)
 cover(13.1,end+8.2,1.1,1.6,.46,0x33393e);block(13.6,.72,end+8.2,.14,.5,1.6,0x33393e);sticker('poster1',9,1.9,end+BAY-.08,1,1.15,Math.PI);sticker('keep',11.4,1.9,end+BAY-.08,.8,.8,Math.PI)
 for(let i=0;i<3;i++)sticker('arrow',sx,.014,end+6.2-i*1.8,.9,1.15,0,true,0x7c8486);sticker('stripes',sx,.014,end+.25,2.7,.3,0,true)
 for(let k=0;k<3;k++)block(13.86,3.02-k*.1,end+5,.09,.07,9.7,[0x9a3324,0xb9c0c2,steel][k])
 // Doorway in the end wall
 block(sx,3.35,end,2.8,.5,.3,white);block(sx,3.12,end+.2,3.1,.12,.14,ink);for(const s of [-1,1]){lamp(sx+s*1.45,1.55,end+.2,.06,3.0,.06,c);block(sx+s*1.55,1.55,end+.17,.14,3.1,.1,ink)}
 // The flight: white risers, dark treads with a lit edge
 const steps=28,run=(z0-z1)/steps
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
 const sideWin=new T.Mesh(new T.PlaneGeometry(8,2.3),skyPane);sideWin.position.set(sx+1.385,7.3,end-7.4);sideWin.rotation.y=-Math.PI/2;root.add(sideWin);for(let i=0;i<=5;i++)block(sx+1.37,7.3,end-3.4-i*1.6,.06,2.3,.08,ink)
 block(sx,9.1,end-6.6,3.2,.2,13,0x24282b);block(sx,8.98,end-6.6,.7,.08,12,ink);lamp(sx,8.92,end-6.6,.26,.04,12,0xf7fdff);for(let i=0;i<5;i++)block(sx,8.85,end-2-i*2.4,2.8,.24,.24,bone)
 // The door at the head of the stairs
 block(sx,7,end-13.1,3.2,4.4,.2,white,{seam:1});block(sx,6.35,end-12.96,1.9,2.7,.08,0xc3cacd,{coat:STEEL});block(sx,6.35,end-12.9,.03,2.7,.03,ink);lamp(sx,7.76,end-12.9,2,.06,.05,c);for(const s of [-1,1]){lamp(sx+s*1.0,6.35,end-12.9,.05,2.8,.05,c);sticker('stripes',sx+s*.47,5.5,end-12.91,.9,.3)}
 sign(sx,8.2,end-12.93,1.9,.56,'0'+up+'F',c);glow(root,sx,6.6,end-12.4,3.4,3.4,c).material.opacity=.32
 const l=new T.PointLight(0xf4fbff,3.4,11,1.2);l.position.set(sx,6.4,end-6.5);root.add(l);const m=new T.PointLight(0xf4fbff,5,9,1.5);m.position.set(sx,2.2,end+5);root.add(m)
}
// The things people leave behind: service runs, notices, wear and paperwork.
function clutter({block,lamp,sticker,shade,wall},n,f,rand,doorBay,landing){
 const c=f.color
 for(const s of [-1,1]){
 // Pipes and a cable tray under the fascia, bracketed at every pillar
 for(const [x,y,r,col] of [[5.72,3.02,.09,0xb9c0c2],[5.56,3.06,.06,0x9a3324],[5.44,3.08,.045,0xc8a03a]])block(s*x,y,0,r,r,2*HALF,col)
 for(let i=0;i<17;i++){const z=32-i*4;block(s*5.62,3.12,z,.46,.05,.07,steel);block(s*5.82,3.0,z,.04,.26,.09,steel)}
 for(let i=0;i<7;i++){
 const z=middle(i),face=-s*Math.PI/2
 // On the pillars: notices, a call point and a fire cabinet
 const pz=edge(i)
 if(i){
 const pick=Math.floor(rand(i*5+s)*4)
 sticker(['keep','exit','bio','fire'][pick],s*5.915,1.62,pz-.02,.42,.42,face)
 sticker('hazard',s*5.915,2.42,pz-.24,.2,.2,face);sticker('code',s*5.915,2.42,pz+.22,.26,.26,face)
 sticker('stripes',s*5.875,.32,pz,.98,.3,face)
 if(pick===3){block(s*5.86,.78,pz+.18,.16,.62,.26,0xb32318);block(s*5.8,1.14,pz+.18,.1,.12,.1,ink)}
 else{block(s*5.88,1.12,pz+.3,.07,.17,.12,0xc9cfd0);lamp(s*5.84,1.15,pz+.3,.01,.05,.05,0xff4030)}
 }
 if(landing(s,i))continue
 // Behind the glass: posters, sockets, conduit and a hanging service arm
 sticker(rand(i*3+s*2)>.5?'poster1':'poster2',s*13.88,1.95,z+4.1,.9,1.05,face)
 for(let k=0;k<3;k++){block(s*13.92,2.95-k*.09,z,.07,.06,9.7,[0x9a3324,0xb9c0c2,steel][k]);block(s*13.95,.35,z-3.8+k*3.8,.06,.14,.24,bone);sticker('drip',s*13.885,2.4,z-3.1+k*3,1.2,1.1,face)}
 {
 const hx=s*10.7,hz=z+1.5
 block(hx+.2,2.75,hz,.05,.9,.05,0x9aa3a6);block(hx,2.3,hz,.55,.05,.05,0x9aa3a6);block(hx-.3,2.12,hz,.05,.36,.05,0x9aa3a6);block(hx-.3,1.94,hz,.26,.05,.18,white);lamp(hx-.3,1.91,hz,.2,.012,.12,0xf4ffff)
 // Paper left on the bench
 for(let k=0;k<3;k++)block(hx-.4+k*.42,1.0,hz+.12*Math.sin(k*5),.21,.006,.29,0xf4f4ee,{ry:rand(i+k*7)*1.4-.7,coat:RAW})
 }
 // Floor paint across every doorway, drains and access hatches down the hall
 if(doorBay(s,i)){sticker('stripes',s*6.05,.014,z+3.28,.5,2.3,0,true,0xb0b0b0);sticker('floor1',s*7.6,.014,z+3.3,.9,.9,s*Math.PI/2,true,0x808686)}
 sticker('grille',s*2.6,.013,z-2.6,.7,.7,0,true,0x9aa0a2);if(rand(i*2+s)>.45)sticker('crack',s*(1.2+2*rand(i)),.013,z+1.4*s,1.5,1.5,rand(i)*6,true,0x5a5e60)
 }
 }
 for(let i=0;i<7;i++){
 const z=middle(i)-3
 const gate=f.gates.find(g=>g[0]===i);sticker('arrow',0,.014,z,.85,1.15,gate?-gate[1]*Math.PI/2:0,true,0x7c8486) // where the hall is sealed it points into the laboratories
 // Ceiling: sprinklers, cameras' cable drops and a painted beam number
 block(1.3,6.86,z,.05,.24,.05,0xc9cfd0);block(1.3,6.73,z,.16,.03,.16,0xc9cfd0)
 for(const s of [-1,1]){block(s*4.9,6.72,z+3,.05,.05,9.9,0x1b1f22);block(s*3.3,6.7,z+3,.9,.06,.34,steel)}
 }
 sticker('badge',-9.4,2,-HALF+.16,1.7,1.7)
}
