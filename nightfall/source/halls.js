import * as T from 'three'
import {V,glow} from './city'
import {ring} from './exhibits'
import {floorVault} from './vaults'
import {mist} from './mist'
import {kit,pathing,polish,room,glazing,white,bone,steel,ink,duct,STONE,STEEL,RAW,PAINT} from './kit'

// The two ways into the tower. The front is Sanei's grand foyer: marble, light
// and a small army. The back is the goods bay: bare concrete and a few guards.
// Big soft leaves for the planters: arching blades with a lighter rib, each its own size and lean.
function greenery(root,beds){
 const leaf=new T.PlaneGeometry(1,1,4,9).translate(0,.5,0),p=leaf.attributes.position,shade=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),w=.16*Math.pow(Math.sin(Math.PI*Math.min(1,.06+y*.94)),.75)*(1-.25*y),k=.30+.70*y;p.setXYZ(i,x*w*2,y*(1-.30*y*y),.62*y*y+Math.abs(x)*w*.55);shade.set([k*(1+.5*Math.exp(-x*x*300)),k*(1+.4*Math.exp(-x*x*300)),k*(1+.3*Math.exp(-x*x*300))],i*3)}
 leaf.setAttribute('color',new T.BufferAttribute(shade,3));leaf.computeVertexNormals()
 const put=[],o=new T.Object3D(),c=new T.Color(),tones=[0x1d3f1c,0x2c5a28,0x3d6b2c,0x244a30,0x55702c]
 beds.forEach(([x,z,w,d],b)=>{const long=Math.max(w,d),stems=Math.round(long*2.6);for(let s=0;s<stems;s++){const u=((s+.5)/stems-.5)*long,v=((s*.618+b*.3)%1-.5)*Math.min(w,d)*.6,tall=.55+.55*((s*.73+b*.37)%1),n=9+s%4;for(let i=0;i<n;i++)put.push([x+(w>d?u:v),z+(w>d?v:u),i*2.399+s,tall*(.55+.5*((i*.41+s*.17)%1)),.10+.75*(i/n),tones[(i+s*2+b)%5]])}})
 const m=new T.InstancedMesh(leaf,new T.MeshStandardMaterial({vertexColors:true,roughness:.42,side:T.DoubleSide,emissive:0x2a3a18,emissiveIntensity:.10}),put.length)
 put.forEach(([x,z,turn,h,lean,t],i)=>{o.position.set(x,.90,z);o.rotation.set(lean,turn,0,'YXZ');o.scale.set(h*.95,h,h);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(t).multiplyScalar(2.1))});m.frustumCulled=false;root.add(m)
}
const BACKLIGHT='vec3(.75,.035,.02)*alarm*(.3+.3*pow(max(0.,sin(clock*4.6)),3.))'
function shell(f,helpers,recipe,{dim,fog,density,sky,ground,lights,lux=0}){
 const world=new T.Scene(),root=new T.Group();world.add(root)
 world.background=new T.Color(fog);world.fog=new T.FogExp2(fog,density);world.add(new T.HemisphereLight(sky,ground,.55))
 for(const [x,y,z,c,i,d] of lights){const l=new T.PointLight(c,i,d,1.7);l.position.set(x,y,z);root.add(l)}
 const k=kit(root,{recipe,accent:f.color,dim,lux})
 return {world,root,k,glass:glazing(root,k.walls)}
}
// End wall with the 5.4 m opening that a lift or lobby stands in.
function endWall(k,z,side,top,color,o){
 for(const s of [-1,1]){k.block(s*(2.7+side)/2,1.85,z,side-2.7,3.7,.3,color,o);k.wall(s*2.7,s*side,0,top,z-.15,z+.15)}
 k.block(0,(3.7+top)/2,z,2*side,top-3.7,.3,color,o);k.wall(-2.7,2.7,3.7,top,z-.15,z+.15)
}

// Both halls are a quarter longer than they were first drawn: far() moves a spot along with them.
const far=z=>z*1.25
const FH=32.5,FS=15,FT=12
export function buildFoyer(n,f,helpers){
 const {pane,rainTime,sign}=helpers,c=f.color
 const {world,root,k,glass}=shell(f,helpers,`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 float s=sign(p.x);
 vec3 e=vec3(1.,.97,.92)*(strip(p,n,-4.5,11.3,3.6)+strip(p,n,4.5,11.3,3.6));
 e+=vec3(1.,.8,.55)*strip(p,n,s*14.2,6.2,1.1)*step(p.y,6.1);
 e+=vec3(.75,.92,1.)*strip(p,n,s*14.4,11.,.9);
 e+=accent*strip(p,n,s*14.7,.2,.12);
 float corner=mix(.62,1.,smoothstep(0.,1.1,p.y+abs(n.y)*3.));
 gloss=(sheen(p,r,-4.5,11.3,.2)+sheen(p,r,4.5,11.3,.2)+.4*sheen(p,r,s*14.2,6.2,.2))*dim*2.4;
 return e*corner*dim+${BACKLIGHT}*(.1+.5*exp(-abs(p.y-6.)*.4));
 }`,{lux:1,dim:.52,fog:0x353b40,density:.0085,sky:0xfff6ea,ground:0x8b8a86,lights:[[0,7,22,0xfff2e0,25,28],[0,7,0,0xfff2e0,29,30],[0,7,-21,0xeef8ff,25,28]]})
 const {block,lamp,wall,cover,shade,screen,sticker,updates}=k,marble=0xe6e4de,slate=0x2b2f33,oak=0x8a6a45,seam={seam:true},beacons=[]
 // Floor: pale stone with a dark processional way
 block(0,-.1,0,2*FS,.2,2*FH,0xd9d7d0,{seam:true,coat:STONE})
 for(const s of [-1,1]){block(s*3.1,.002,0,.28,.012,2*FH,slate,{coat:STONE});block(s*9.6,.002,0,.12,.012,2*FH,slate,{coat:STONE});lamp(s*3.1,.006,0,.03,.01,2*FH,0xffe2b8)}
 for(const z of [25,12.5,0,-12.5,-25])block(0,.001,z,2*FS,.012,.12,slate,{coat:STONE})
 block(0,FT+.1,0,2*FS,.2,2*FH,0x2a2d30)
 // Ceiling: two light rivers between deep coffers
 for(const s of [-1,1]){lamp(s*4.5,FT-.55,0,.7,.05,2*FH-2,0xfff8ee);block(s*4.5,FT-.46,0,1.5,.14,2*FH-1,white);block(s*9.8,FT-.4,0,6,.3,2*FH,bone)}
 block(0,FT-.4,0,6,.3,2*FH,bone)
 for(let i=0;i<=10;i++)block(0,FT-.75,30-i*6,2*FS,.5,.34,white)
 // Side walls: fins of light on the right, the wet city behind glass on the left, a gallery above
 for(const s of [-1,1]){
 wall(s*FS,s*(FS+.4),0,FT,-FH,FH)
 block(s*(FS+.1),FT/2,0,.2,FT,2*FH,s>0?0xcfc9bd:slate,s>0?seam:{})
 block(s*(FS-1.6),6.35,0,3.2,.5,2*FH,marble,seam);block(s*(FS-3.24),6.35,0,.08,.56,2*FH,steel);lamp(s*(FS-3.29),6.18,0,.02,.05,2*FH,0xffdfae);wall(s*(FS-3.2),s*FS,6.1,6.6,-FH,FH)
 lamp(s*(FS-.8),6.08,0,.5,.03,2*FH-1,0xffe6c4)
 for(let i=0;i<16;i++){const z=30-i*4;block(s*(FS-3.15),7.12,z,.05,1,.05,steel)}
 block(s*(FS-3.15),7.64,0,.09,.06,2*FH,0xc9a56a)
 const rail=new T.Mesh(new T.PlaneGeometry(2*FH,.92),new T.MeshBasicMaterial({color:0x9fd4e0,transparent:true,opacity:.14,side:T.DoubleSide,depthWrite:false}));rail.position.set(s*(FS-3.15),7.1,0);rail.rotation.y=Math.PI/2;root.add(rail)
 lamp(s*(FS-.02),.2,0,.03,.05,2*FH)
 for(let i=0;i<6;i++){
 const z=27.5-i*11
 // Columns, clad in marble with a bronze foot and a light line
 block(s*8.2,FT/2,z,1.15,FT,1.15,marble,seam);wall(s*8.2-.58,s*8.2+.58,0,FT,z-.58,z+.58);shade(s*8.2,z,1.5,1.5)
 block(s*8.2,.22,z,1.26,.44,1.26,0x6d5334,{coat:STEEL});block(s*8.2,5.2,z,1.24,.1,1.24,0xc9a56a,{coat:STEEL})
 for(const a of [-1,1])lamp(s*8.2+a*.585,2.9,z,.015,4.4,.05,0xffe6c4)
 beacons.push([s*7.62,4.55,z,-s*Math.PI/2,1.7])
 if(i<5){
 const m=z-5.5
 if(s>0)for(let j=0;j<10;j++){block(FS-.16,3.1,m-4.14+j*.92,.32,5.6,.16,oak,{coat:RAW});if(j%2)lamp(FS-.05,3.1,m-4.14+j*.92+.46,.03,5.2,.05,0xffd79c)}
 else{const w=new T.Mesh(new T.PlaneGeometry(9.6,5.2),pane);w.position.set(-FS+.02,3.3,m);w.rotation.y=Math.PI/2;root.add(w);for(let j=0;j<=5;j++)block(-FS+.08,3.3,m-4.8+j*1.92,.12,5.4,.09,ink);block(-FS+.08,3.3,m,.1,.07,9.6,ink)}
 // The gallery's back wall
 screen(s*(FS-.06),9,m,4.2,2.1,-s*Math.PI/2,i%2);block(s*(FS-.02),9,m,.05,2.4,4.6,ink)
 for(const a of [-3.3,3.3])lamp(s*(FS-.04),9,m+a,.03,2.8,.05,0xdff6ff)
 }
 }
 }
 // Security line: arches with a red eye, and glass barriers between
 for(const x of [-5.4,0,5.4]){
 for(const a of [-1,1]){block(x+a*1.05,1.35,20.5,.26,2.7,.7,white);wall(x+a*1.05-.13,x+a*1.05+.13,0,2.7,20.15,20.85);lamp(x+a*.91,1.35,20.5,.015,2.4,.06);block(x+a*1.05,.1,20.5,.3,.2,.76,steel)}
 block(x,2.78,20.5,2.36,.24,.7,white);lamp(x,2.65,20.5,1.8,.02,.06);sticker('arrow',x,.014,21.9,.8,1,0,true,0x4b5052)
 }
 for(const [a,b] of [[-4.2,-1.3],[1.3,4.2]]){cover((a+b)/2,20.5,b-a-.1,.4,1.04,marble);block((a+b)/2,1.07,20.5,b-a,.05,.5,0xc9a56a,{coat:STEEL})}
 for(const s of [-1,1]){cover(s*7.1,20.5,1.0,.4,1.04,marble);cover(s*11.8,20.5,5.6,.4,1.04,marble);block(s*11.8,1.07,20.5,5.7,.05,.5,0xc9a56a,{coat:STEEL})}
 // Reception: a long two-tier desk with the hologram of the company behind it
 cover(0,7,7.2,1.1,1.12,marble,seam);block(0,1.15,7,7.4,.06,1.3,slate,{coat:STONE});block(0,.62,7.57,6.6,.7,.03,oak,{coat:RAW});lamp(0,.2,7.58,6.9,.04,.02,0xffdfae);lamp(0,1.09,7.67,7.2,.02,.02)
 for(const s of [-1,1]){cover(s*3.95,5.9,1.0,2.6,1.12,marble);block(s*3.95,1.15,5.9,1.15,.06,2.8,slate,{coat:STONE})}
 for(const x of [-2.2,-.6,1,2.6]){screen(x,1.5,6.75,.9,.46,Math.PI*0,x>0?1:0);block(x,1.24,6.75,.08,.16,.08,steel)}
 sign(0,.72,7.6,2.6,.42,'SANEI  三栄',0xffe9c8)
 const pool=new T.Mesh(new T.CylinderGeometry(3.1,3.1,.5,40),new T.MeshStandardMaterial({color:0x1d2124,roughness:.25,metalness:.4}));pool.position.set(0,.25,-4.4);root.add(pool);for(const [a,b] of [[-3,-2],[-2,2],[2,3]])wall(a,b,0,.55,-4.4-(b-a>2?3:2),-4.4+(b-a>2?3:2))
 ring(root,0,.52,-4.4,3.05,.03,c).rotation.x=Math.PI/2;ring(root,0,.52,-4.4,2.2,.02,0xffe6c4).rotation.x=Math.PI/2;shade(0,-4.4,6.4,6.4)
 // The mark itself: three nested triangles turning above the water
 const mark=new T.Group();mark.position.set(0,4.4,-4.4);root.add(mark)
 for(const [r,t,col,o] of [[2.3,.075,c,.95],[1.45,.05,0xffd9b0,.8],[.7,.04,c,.95]]){const m=new T.Mesh(new T.TorusGeometry(r,t,6,3),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));m.rotation.z=Math.PI/2;const g=new T.Group();g.add(m);mark.add(g)}
 const beam=new T.Mesh(new T.CylinderGeometry(2.6,1.1,7,30,1,true),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.055,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));beam.position.set(0,4,-4.4);root.add(beam)
 glow(root,0,4.2,-4.4,8,8,c).material.opacity=.24
 updates.push(t=>{mark.children.forEach((g,i)=>g.rotation.y=t*(i%2?-.7:.5)*(1+i*.25));mark.position.y=4.4+.12*Math.sin(t*.8)})
 const beds=[]
 // Planters, benches and sofas: all of it good to hide behind
 for(const [x,z,w,d] of [[-5.6,11,3,1.1],[5.6,11,3,1.1],[-11.8,8,1.1,3],[11.8,8,1.1,3],[-5.2,-9.4,3,1.1],[5.2,-9.4,3,1.1],[-11.8,-6,1.1,3],[11.8,-6,1.1,3],[0,-14.6,3.4,1.1],[-11.6,-18,1.1,3],[11.6,-18,1.1,3]].map(([x,z,...o])=>[x,far(z),...o])){
 cover(x,z,w,d,.92,marble);block(x,.9,z,w-.16,.06,d-.16,0x2c241a,{coat:RAW});lamp(x,.06,z,w+.03,.03,d+.03,0xffdfae)
 beds.push([x,z,w-.35,d-.35])
 }
 greenery(root,beds)
 for(const s of [-1,1])for(const z of [12.6,1,-13].map(far)){
 cover(s*6.0,z-1.6,.95,2.2,.46,0x3a3029,{coat:PAINT});block(s*6.42,.62,z-1.6,.16,.62,2.2,0x3a3029,{coat:PAINT});wall(s*6.34,s*6.5,0,.95,z-2.7,z-.5);for(const a of [-.55,.55]){block(s*5.93,.52,z-1.6+a,.80,.16,1.04,0x6a4c3a,{coat:PAINT});block(s*6.28,.78,z-1.6+a,.15,.40,1.0,0x6a4c3a,{coat:PAINT,rz:s*-.18});block(s*5.93,.602,z-1.6+a,.60,.004,.80,0x7a5844,{coat:PAINT})}
 }
 // Lighting trusses the camera turrets hang from
 for(const z of [23.25,-9.75]){block(0,6.35,z,2*(FS-3.2),.1,.1,steel);block(0,6.65,z,2*(FS-3.2),.1,.1,steel);for(let i=0;i<20;i++)block(-11.4+i*1.2,6.5,z,.05,.42,.05,steel,{rz:i%2?.9:-.9});for(const x of [-9,0,9])block(x,9.2,z,.04,5.1,.04,steel);for(const x of [-7,-2,2,7])lamp(x,6.27,z,.5,.03,.12,0xfff4e0)}
 // Ends
 endWall(k,FH,FS,FT,marble,seam);endWall(k,-FH,FS,FT,marble,seam)
 sign(0,8.4,-FH+.3,13,2.4,'三栄  SANEI  LABS',0xffe9c8);glow(root,0,8.4,-FH+1,18,6,0xffcf9a).material.opacity=.24
 for(const s of [-1,1]){
 // The other two lifts, called away
 const x=s*7.4;block(x,1.5,-FH+.2,3.1,3,.08,0xc3cacd,{coat:STEEL});block(x,1.5,-FH+.25,.03,3,.04,ink);block(x,3.12,-FH+.22,3.5,.2,.2,0xc9a56a,{coat:STEEL});for(const a of [-1,1])block(x+a*1.65,1.5,-FH+.22,.2,3.2,.2,0xc9a56a,{coat:STEEL});sign(x,3.46,-FH+.2,1.3,.3,s>0?'05F':'▼  03F',c)
 sticker('badge',x-.8,1.7,-FH+.255,.9,.9);sticker('badge',x+.8,1.7,-FH+.255,.9,.9)
 block(s*12.4,2.4,FH-.2,3.4,3.6,.08,ink);screen(s*12.4,2.4,FH-.26,3.2,3.2,Math.PI,s>0?1:0)
 }
 sign(0,5.2,FH-.2,7,1.1,'BEYOND HUMAN',0xffe9c8,Math.PI)
 const cabinets=f.vaults.map(([x,z])=>floorVault(k,x,z)),fog=mist(root)
 k.finish({n:0,color:c,shadeAlpha:.5});glass.finish();polish(root,2*FS,2*FH,1)
 const nav=pathing(k.walls,{x0:-FS-.5,x1:FS+.5,z0:-FH-.5,z1:FH+.5,region:(x,z)=>Math.abs(x)<FS-.5&&Math.abs(z)<FH-.5})
 return room({world,root,k,glass,nav,cabinets,beacons,fog,ceiling:FT,half:FH,hall:6.4,entry:{x:0,z:FH,kind:'scan'},exits:[{x:0,z:-FH,kind:'main',to:1}],
 inside:(x,z)=>Math.abs(x)<FS-.2&&Math.abs(z)<FH-.35,update(t,dt,at){rainTime.value=t;fog.time.value=t;this.tick(t,dt,at)}})
}

const SH=21.25,SS=8.4,ST=5.7
export function buildService(n,f,helpers){
 const {rainTime,sign}=helpers,c=f.color
 const {world,root,k,glass}=shell(f,helpers,`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 // Two rows of old tubes, one of them failing.
 float bad=.55+.45*step(.35,fract(sin(floor(clock*11.))*43.7))*step(.5,fract(clock*.13));
 float pool_=.62+.38*sin(p.z*.72+1.1),k=mix(1.,bad,step(4.,p.z)*step(0.,p.x));
 vec3 e=vec3(1.,.86,.66)*strip(p,n,-3.4,5.,2.3)*pool_+vec3(.86,1.,.93)*strip(p,n,3.4,5.,2.3)*k*(1.3-pool_*.5);
 e+=accent*strip(p,n,sign(p.x)*8.2,.4,.1);
 gloss=(sheen(p,r,-3.4,5.,.14)+sheen(p,r,3.4,5.,.14)*k)*dim*1.8;
 return e*mix(.55,1.,smoothstep(0.,.9,p.y+abs(n.y)*2.))*dim+${BACKLIGHT}*(.12+.4*exp(-abs(p.y-4.)*.5));
 }`,{dim:.42,fog:0x1b1d1c,density:.02,sky:0xffe9c8,ground:0x5b5a52,lights:[[-2,4,11,0xffcf94,16,18],[2,4,-6,0xdffff0,16,18],[0,3.4,-17.5,0xffb24a,13,11]]})
 const {block,lamp,wall,cover,shade,screen,sticker,updates}=k,raw={coat:RAW},cement=0xa3a5a1,rust=0x8a5a33,yellow=0xd9a21c,beacons=[]
 block(0,-.1,0,2*SS,.2,2*SH,0x8d908d,{seam:true,coat:RAW});block(0,ST+.1,0,2*SS,.2,2*SH,0x3d403f,raw)
 for(const s of [-1,1]){
 wall(s*SS,s*(SS+.4),0,ST,-SH,SH);block(s*(SS+.1),ST/2,0,.2,ST,2*SH,cement,{seam:true,coat:RAW})
 block(s*(SS-.03),.62,0,.06,1.24,2*SH,0x3b5a52,raw);block(s*(SS-.04),1.26,0,.08,.05,2*SH,yellow)
 for(let j=0;j<4;j++)block(s*(SS-.4-j*.26),ST-.5+(j%2)*.12,0,[.2,.12,.16,.08][j],[.2,.12,.16,.08][j],2*SH,[0x7f8788,0x9a3324,0xb0b4b2,yellow][j],{coat:STEEL})
 for(let i=0;i<11;i++)block(s*(SS-.8),ST-.36,19-i*3.8,1.5,.06,.08,steel)
 for(let i=0;i<4;i++){
 const z=15.5-i*10.2
 block(s*(SS-.22),ST/2,z-5.1,.5,ST,.7,cement,{seam:true,coat:RAW});wall(s*(SS-.47),s*SS,0,ST,z-5.45,z-4.75);sticker('stripes',s*(SS-.48),.6,z-5.1,.7,.5,-s*Math.PI/2)
 // Roller shutters with a number and a light
 if((i+(s>0?1:0))%2===0){
 block(s*(SS-.05),1.6,z,.08,3.2,4.6,0x6d7475,{coat:STEEL});for(let j=0;j<14;j++)block(s*(SS-.11),.14+j*.23,z,.04,.05,4.5,0x4c5253,{coat:STEEL})
 block(s*(SS-.18),3.34,z,.36,.34,5,steel);sign(s*(SS-.4),3.34,z,1.5,.28,'DOCK  0'+(i+2+(s>0?4:0)),0xffc870,-s*Math.PI/2);for(const a of [-1,1]){block(s*(SS-.16),1.6,z+a*2.36,.2,3.2,.12,yellow);lamp(s*(SS-.28),2.5,z+a*2.36,.03,.24,.08,a>0?0xff3a20:0x37ffa0)}
 sticker('drip',s*(SS-.14),2.2,z-1,2,2,-s*Math.PI/2);sticker('floor1',s*(SS-2.1),.013,z,1.3,1.3,s*Math.PI/2,true,0xc79a30)
 }else{sticker(i%2?'keep':'poster2',s*(SS-.01),2.2,z+1.2,1,1.1,-s*Math.PI/2);sticker('drip',s*(SS-.01),3.4,z-1.4,2.4,2.6,-s*Math.PI/2);block(s*(SS-.16),1.5,z-1.6,.3,1.5,.9,0x596061,{coat:STEEL});for(let j=0;j<4;j++)lamp(s*(SS-.32),1.9-j*.2,z-1.6+(j%2)*.2-.1,.01,.05,.05,j===2?0xff3a20:0x5fffb0);sticker('bolt',s*(SS-.32),1.15,z-1.6,.36,.36,-s*Math.PI/2)}
 }
 // Hanging tube lights
 for(let i=0;i<6;i++){const z=17-i*6.8;block(s*3.4,5.06,z,.34,.1,3.1,steel);lamp(s*3.4,5.0,z,.1,.04,2.8,s<0?0xffd9a0:0xe6fff2);for(const a of [-1,1])block(s*3.4,5.4,z+a*1.2,.02,.6,.02,ink);glow(root,s*3.4,4.95,z,2.4,.7,s<0?0xffc37a:0xcfffe6).material.opacity=.28}
 }
 for(let i=0;i<6;i++)block(0,ST-.2,17.5-i*7,2*SS,.4,.4,0x4b4f4e,{coat:STEEL})
 // Yellow lanes straight through to the lift
 for(const x of [-1.7,1.7])block(x,.004,0,.1,.012,2*SH-1,yellow,raw)
 for(let i=0;i<5;i++)sticker('arrow',0,.013,16-i*8,.9,1.2,0,true,0xc79a30)
 for(const [x,z,a] of [[-4.4,9,1],[3.9,1.5,2],[-3.6,-8,3],[1,6,4],[4.9,-11,5]])sticker('crack',x,.012,far(z),2.4,2.4,a,true,0x4a4c49)
 // Pallets, crates, drums and racking
 const crate=(x,z,w,d,h,col,ry=0)=>{cover(x,z,w,d,h,col,raw);for(const a of [-1,1]){block(x+a*(w/2-.06),h/2,z,.1,h+.02,d+.03,ink,{coat:STEEL});block(x,h/2+a*(h/2-.06),z+0,w+.03,.1,d+.03,ink,{coat:STEEL})}sticker('code',x-.1,h*.55,z+d/2+.025,.5,.34);sticker('hazard',x+w*.28,h*.55,z+d/2+.025,.3,.3)}
 for(const [x,z,w,d,h,col] of [[-3.6,11.2,1.7,1.3,1.12,0x4f6656],[-5.6,11,1.5,1.5,1.9,0x5f5a48],[3.5,7.6,1.8,1.3,1.12,0x6b5136],[5.6,8.4,1.5,1.9,2.1,0x44525a],[-3.4,2.4,1.9,1.3,1.12,0x5f5a48],[2.9,-1.6,1.8,1.2,1.12,0x4f6656],[-5.4,-4.6,1.8,1.8,2,0x44525a],[-2.8,-8.2,1.7,1.2,1.12,0x6b5136],[4,-9.2,1.9,1.3,1.12,0x5f5a48]])crate(x,far(z),w,d,h,col)
 for(const [x,z] of [[-6.8,6.6],[-6.2,6],[-6.9,5.8],[6.7,-4.8],[6.1,-5.4],[6.8,-5.8]].map(([x,z])=>[x,z+(z>0?1.5:-1.2)])){const m=new T.Mesh(new T.CylinderGeometry(.29,.29,.9,18),new T.MeshStandardMaterial({color:x<0?0x9a3a22:0x2f5a72,metalness:.5,roughness:.5}));m.position.set(x,.45,z);root.add(m);wall(x-.27,x+.27,0,.9,z-.27,z+.27);shade(x,z,.7,.7);for(const y of [.28,.62]){const r=ring(root,x,y,z,.292,.014,0x15181a);r.rotation.x=Math.PI/2}}
 // An electric hauler charging at the left-hand dock
 {const x=-5.4,z=-1.25;cover(x,z,1.7,3.4,.62,0x3a4144,{coat:STEEL});block(x,1.35,z-1.05,1.66,1.5,1.2,0xc9a227);wall(x-.85,x+.85,0,2.1,z-1.7,z-.4);block(x,1.62,z-.44,1.4,.66,.04,0x10181c);block(x+.84,1.62,z-1.05,.03,.62,.86,0x10181c);block(x,.72,z+.7,1.5,.14,2,0x565d60,{coat:STEEL});for(const a of [-.8,.8])for(const b of [-1.1,1.1]){const w=new T.Mesh(new T.CylinderGeometry(.3,.3,.24,18).rotateZ(Math.PI/2),new T.MeshStandardMaterial({color:0x111214,roughness:.8}));w.position.set(x+a,.3,z+b);root.add(w)}sticker('stripes',x,.42,z+1.715,1.6,.3);for(const a of [-.6,.6])lamp(x+a,.62,z+1.72,.2,.09,.03,0xff3a20);crate(x,z+.9,1.1,1.1,1.45,0x5f5a48)}
 // The foreman's booth: glass on three sides
 {const x=6.4,z=-16.4;block(x,.5,z+1.4,3.4,1,.12,cement,raw);wall(x-1.7,x+1.7,0,1,z+1.34,z+1.46);block(x-1.7,.5,z,.12,1,2.8,cement,raw);wall(x-1.76,x-1.64,0,1,z-1.4,z+1.4);for(const a of [-1,1])glass.pane(x+a*.85,1.85,z+1.4,1.6,1.6,false);glass.pane(x-1.7,1.85,z,2.7,1.6,true);block(x,2.72,z,3.5,.12,3,steel);screen(x+.4,1.5,z-.9,1.2,.7,0,0);block(x+.4,.9,z-1,1.8,.08,.7,rust,raw);lamp(x,2.63,z,1,.03,.3,0xfff0d0)}
 endWall(k,SH,SS,ST,cement,{seam:true,coat:RAW});endWall(k,-SH,SS,ST,cement,{seam:true,coat:RAW})
 sign(0,4.25,-SH+.2,3.6,.6,'搬送リフト  SERVICE LIFT',0xffc870);sticker('stripes',-3.5,2,-SH+.16,1.5,.5);sticker('stripes',3.5,2,-SH+.16,1.5,.5);sticker('exit',5.4,2.6,-SH+.16,1,1)
 for(const x of [-3.4,3.4]){beacons.push([x,3.2,-SH+.16,0,1.4],[x,3.2,SH-.16,Math.PI,1.4])}
 k.finish({n:7,color:c});glass.finish();polish(root,2*SS,2*SH,.5)
 const cabinets=[]
 const nav=pathing(k.walls,{x0:-SS-.6,x1:SS+.5,z0:-SH-.5,z1:SH+.5,region:(x,z)=>Math.abs(x)<SS-.5&&Math.abs(z)<SH-.5})
 return room({world,root,k,glass,nav,cabinets,beacons,ceiling:ST,half:SH,hall:4,entry:{x:0,z:SH,kind:'tunnel'},exits:[{x:0,z:-SH,kind:'service',to:1}],
 inside:(x,z)=>Math.abs(x)<SS-.2&&Math.abs(z)<SH-.35,update(t,dt,at){rainTime.value=t;this.tick(t,dt,at)}})
}
