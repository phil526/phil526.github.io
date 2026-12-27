import * as T from 'three'
import {glow} from './city'
import {grown,white,bone,steel,ink,STEEL,PAINT,RAW} from './kit'
import {arm,cryo,ring} from './exhibits'
import {HALF,GROW,edge} from './labs'
import {sculpt} from './machines'
import {burst,fork} from './sparks'

// What goes on in the main hall whether the hunter is there or not: a line of carriers
// overhead, cleaning machines on the floor, leaking steam, and in the middle of each
// floor the thing that floor is for. Everything here is scenery; some of it is cover.
const spot=new T.Vector3(),up=new T.Vector3(0,1,0),down=new T.Vector3(0,-1,0),d=new T.Object3D()
// Turns a drawing made with sculpt() into instances, so twelve cost as much as one.
function many(root,draw,count){
 const g=new T.Group();sculpt(g,draw)
 const list=g.children.map(m=>{const o=new T.InstancedMesh(m.geometry,m.material,count);o.frustumCulled=false;root.add(o);return o})
 return {set(i,x,y,z,ry=0,rx=0,s=1){d.position.set(x,y,z);d.rotation.set(rx,ry,0);d.scale.setScalar(s);d.updateMatrix();for(const o of list)o.setMatrixAt(i,d.matrix)},done(){for(const o of list)o.instanceMatrix.needsUpdate=true}}
}
const pale=0xe4e8e9,grey=0x98a2a7,dark=0x2a3035,black=0x14171a
// What the carriers bring: parts, cold flasks, finished frames, living cores.
const CARGO={
 1:({cap,ball,box,rod})=>{ // an android's trunk and arms on a hook
 cap(pale,.17,.28,0,-.62,0,1.15,.8);box(dark,.3,.14,.2,0,-.92,0);ball(pale,.105,0,-.24,0,.9,1.1,1);box(0xff3a1c,.12,.022,.02,0,-.25,.1,0,0,true);for(const s of [-1,1]){ball(grey,.085,s*.25,-.47,0);cap(pale,.05,.26,s*.29,-.68,0,1,1,0,s*.1);cap(dark,.04,.24,s*.32,-.99,.03)}for(let i=0;i<4;i++)rod(dark,.011,.24,-.09+i*.06,-1.1,0,0,(i-1.5)*.16)},
 2:({cap,rod,box})=>{ // a frosted flask
 rod(pale,.23,.16,0,-.28,0);rod(pale,.23,.16,0,-1.12,0);rod(0x9fe9ff,.18,.72,0,-.7,0,0,0,true);for(let i=0;i<4;i++){const a=i*1.571+.4;rod(grey,.026,.8,Math.sin(a)*.21,-.7,Math.cos(a)*.21)}box(0xffa030,.12,.03,.02,0,-1.12,.235,0,0,true)},
 3:({cap,ball,box,rod})=>{ // a bare frame, legs and all
 cap(dark,.13,.24,0,-.6,0,1.15,.8);ball(grey,.09,0,-.26,0);box(0xff3a1c,.1,.02,.02,0,-.27,.085,0,0,true);box(grey,.26,.1,.16,0,-.9,0);for(const s of [-1,1]){rod(grey,.03,.3,s*.22,-.66,0,0,s*.08);rod(grey,.026,.28,s*.25,-.95,.03);rod(grey,.036,.4,s*.09,-1.15,0);rod(grey,.03,.4,s*.09,-1.52,-.03,.12);box(dark,.08,.05,.2,s*.09,-1.74,.03);ball(pale,.045,s*.09,-1.35,.02)}},
 4:({ball,rod,box})=>{ // a mind in a jar
 rod(dark,.2,.12,0,-.26,0);rod(dark,.2,.14,0,-.92,0);ball(0xd9a6ff,.12,0,-.58,0,1.1,.9,1.2,0);ball(0x7a3cff,.165,0,-.58,0,1,1.25,1);for(let i=0;i<6;i++){const a=i*1.047;rod(grey,.014,.56,Math.sin(a)*.19,-.58,Math.cos(a)*.19)}box(0xc27aff,.16,.025,.02,0,-.92,.2,0,0,true)}
}
const LINE=5.02,RAIL=8.75,LOAD=1.35 // the rail the carriers run on, and how much bigger than a man their load is
function carriers(k,root,n){
 const {block,lamp}=k,N=11,GAP=6.6
 for(let i=0;i<24;i++){block(LINE,RAIL+.75,-33+i*2.9,.05,1.3,.05,0x59646b,{coat:STEEL});block(LINE,RAIL+.12,-33+i*2.9,.44,.06,.16,0x59646b,{coat:STEEL})}
 block(LINE,RAIL,0,.16,.14,2*HALF,0x3a4248,{coat:STEEL});block(LINE,RAIL+.1,0,.3,.04,2*HALF,steel);lamp(LINE+.09,RAIL,0,.012,.03,2*HALF,0xffa030)
 const a=many(root,p=>{const {box,rod}=p;box(dark,.34,.18,.46,0,-.06,0);for(const s of [-1,1])rod(grey,.05,.05,s*.12,.03,.14,0,Math.PI/2);rod(grey,.03,.32,0,-.2,0);box(0xffa030,.08,.03,.02,0,-.06,.24,0,0,true);box(0xe0a21c,.36,.05,.3,0,-.13,0)
 CARGO[n]({...p,cap:(c,r,l,x,y,z,...o)=>p.cap(c,r,l,x,y-.06,z,...o)})},N)
 return t=>{for(let i=0;i<N;i++){
 // They move on together, stop, and move on again.
 const beat=t*.42,step=Math.floor(beat)+Math.min(1,(beat%1)*1.7)**2*(3-2*Math.min(1,(beat%1)*1.7)),z=HALF+.8-((i+step*.5)*GAP)%(N*GAP),jerk=Math.sin(beat%1*20)*Math.exp(-(beat%1)*5)
 a.set(i,LINE,RAIL-.1,z,n===3?Math.PI:.35*Math.sin(i*2.1),jerk*.05,LOAD)}a.done()}
}
// Low round machines that keep the stone shining. They wait for anyone in the way.
function cleaners(root,lanes,fog){
 const a=many(root,({rod,box,ball})=>{rod(pale,.27,.09,0,.1,0);rod(dark,.285,.05,0,.05,0);rod(dark,.12,.03,0,.155,0);rod(0x7fe9ff,.275,.012,0,.085,0,0,0,true);box(0xffa030,.05,.025,.02,0,.14,.23,0,0,true);for(const s of [-1,1])rod(0x8a9296,.09,.02,s*.17,.02,.17)},lanes.length)
 const s=lanes.map(([x,z0,z1],i)=>({x,z:z0+(z1-z0)*((i*.37)%1),go:i%2?1:-1,yaw:i%2?0:Math.PI,z0,z1,x0:x}))
 return (t,dt,p)=>{s.forEach((c,i)=>{
 const near=p&&Math.hypot(p.x-c.x,p.z-c.z)<1.25;if(c.go>0&&c.z>=c.z1)c.go=-1;if(c.go<0&&c.z<=c.z0)c.go=1
 const to=c.go>0?0:Math.PI,off=Math.atan2(Math.sin(to-c.yaw),Math.cos(to-c.yaw));c.yaw+=off*Math.min(1,dt*2.2)
 if(!near&&Math.abs(off)<.25)c.z+=c.go*dt*.62
 c.x=c.x0+.16*Math.sin(c.z*1.3);a.set(i,c.x,0,c.z,c.yaw)});a.done()}
}
// ---------------------------------------------------------------- floor 1: the assembly line
// The same drawing, put down x further along.
const moved=(k,x)=>({...k,block:(a,...o)=>k.block(a+x,...o),lamp:(a,...o)=>k.lamp(a+x,...o),cover:(a,...o)=>k.cover(a+x,...o),sticker:(n,a,...o)=>k.sticker(n,a+x,...o),screen:(a,...o)=>k.screen(a+x,...o)})
function assembly(k,{root,updates,color,x0=0}){
 const {block,lamp,cover,sticker,screen}=moved(k,x0),z0=-1.8,z1=8.3,mid=(z0+z1)/2,long=z1-z0
 cover(0,mid,1.5,long,.86,0x4b555b,{coat:STEEL});block(0,.88,mid,1.24,.05,long-.1,0x15181b,{coat:RAW});for(const s of [-1,1]){block(s*.7,.93,mid,.12,.12,long+.1,0xc3cacd,{coat:STEEL});lamp(s*.765,.93,mid,.012,.04,long-.2,color);for(let i=0;i<7;i++)block(s*.76,.4,z0+.6+i*1.2,.06,.7,.12,0x2c343a,{coat:STEEL});sticker('stripes',s*.765,.24,z0+1,1.6,.24,s*Math.PI/2);sticker('stripes',s*.765,.24,z1-1,1.6,.24,s*Math.PI/2)}
 // Gate the parts pass through to be scanned
 for(const s of [-1,1]){block(s*1.02,1.45,mid,.3,2.9,.6,white);k.wall(x0+s*.87,x0+s*1.17,0,2.9,mid-.3,mid+.3);lamp(s*.86,1.7,mid,.02,1.3,.08,color)}block(0,2.86,mid,2.34,.3,.66,white);lamp(0,2.7,mid,1.7,.02,.1,color);screen(0,3.2,mid+.35,1.7,.55,0,1);screen(0,3.2,mid-.35,1.7,.55,Math.PI,0)
 const sheet=new T.Mesh(new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({color,transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));sheet.position.set(x0,1.8,mid);root.add(sheet)
 const arms=[[-1.75,6.6],[1.75,5.6],[-1.75,.4],[1.75,-.6]].filter(q=>q[0]*x0>0)
 for(const [x,z] of arms){cover(x,z,.9,.9,.5,0x59646b,{coat:STEEL});lamp(x,.3,z,.92,.03,.92,color);arm(root,x0+x,.5,z,0xff8022,updates)}
 const N=6,a=many(root,({cap,ball,box,rod})=>{ // an android on its back
 cap(pale,.16,.3,0,.16,0,1.2,.8,Math.PI/2);ball(pale,.1,0,.16,.46,.95,1,1.15);box(0xff3a1c,.11,.02,.02,0,.25,.5,0,0,true);box(dark,.3,.14,.18,0,.14,-.34);for(const s of [-1,1]){ball(grey,.08,s*.24,.17,.18);cap(pale,.045,.26,s*.27,.12,-.02,1,1,Math.PI/2);cap(dark,.036,.24,s*.27,.1,-.34,1,1,Math.PI/2);cap(pale,.066,.32,s*.1,.12,-.62,1,1,Math.PI/2);cap(dark,.05,.32,s*.1,.11,-1.02,1,1,Math.PI/2)}box(0x3a4248,.6,.04,1.9,0,-.02,-.22)},N)
 let spit=0
 return (t,dt,p)=>{
 sheet.material.opacity=.1+.09*Math.abs(Math.sin(t*3))
 for(let i=0;i<N;i++){const u=((i/N+t*.021)%1),z=z1-.9-u*(long-1.8),s=Math.min(1,u*16,(1-u)*16);a.set(i,x0,.94,z,0,0,Math.max(.01,s))}a.done()
 // The arms weld as the bodies go by.
 if((spit-=dt)<0){spit=.05+Math.random()*(Math.random()<.2?1.6:.12);const w=arms[Math.floor(t*.9)%2];if(p&&Math.abs(p.z-w[1])<20)burst(spot.set(x0+w[0]*.22,1.24,w[1]),up,3+Math.random()*4,2.2,0xffd089)}
 }
}
// ---------------------------------------------------------------- floor 2: the great tank
function reservoir(k,{root,updates,color,fog,world}){
 const {block,lamp,cover,sticker,screen,wall}=k,z=-5
 wall(-1.5,1.5,0,7,z-1.9,z+1.9);wall(-1.9,1.9,0,7,z-1.5,z+1.5);cryo(root,0,z,3.7,3.7,6.7,color,updates)
 for(let i=0;i<8;i++){const a=i*Math.PI/4;block(Math.sin(a)*1.98,.2,z+Math.cos(a)*1.98,1.66,.4,.3,0x59646b,{ry:a,coat:STEEL});lamp(Math.sin(a)*2.14,.2,z+Math.cos(a)*2.14,1.5,.04,.012,color,{ry:a});if(i%2)for(const y of [1.2,5.2])block(Math.sin(a)*1.86,y,z+Math.cos(a)*1.86,.16,.9,.16,0x8b969c,{ry:a,coat:STEEL})}
 for(const s of [-1,1]){cover(s*2.75,z,.7,1.5,1.02,white);block(s*2.75,1.04,z,.78,.05,1.6,0xb4babb);screen(s*2.72,1.5,z,1.2,.6,s*Math.PI/2,1);for(let j=0;j<3;j++)block(s*2.05,.7+j*.5,z+.5*(j-1),.9,.09,.09,[0x9a3324,0xb9c0c2,0xc8a03a][j],{coat:STEEL})}
 sticker('stripes',0,.014,z+2.7,4,.4,0,true);sticker('stripes',0,.014,z-2.7,4,.4,0,true)
 // Something grown in there turns slowly in the light.
 const body=new T.Group();body.position.set(0,3.4,z);root.add(body)
 sculpt(body,({cap,ball})=>{const c=0x3d5a63;cap(c,.3,.62,0,.2,0,1.1,.7);ball(c,.23,0,1.02,.08,.9,1.15,1,.3);for(const s of [-1,1]){cap(c,.11,.6,s*.42,.25,.1,1,1,-.3,s*.35);cap(c,.09,.6,s*.55,-.4,.32,1,1,-.7,s*.1);cap(c,.15,.6,s*.17,-.62,.12,1,1,-.5);cap(c,.11,.62,s*.17,-1.2,-.02,1,1,.5)}})
 const bub=many(root,({ball})=>ball(0xbdf6ff,.03,0,0,0,1,1,1,0),26)
 let next=0
 return (t,dt)=>{
 body.rotation.y=t*.16;body.position.y=3.3+.12*Math.sin(t*.5)
 for(let i=0;i<26;i++){const u=(t*(.10+.05*((i*.37)%1))+i*.618)%1,a=i*2.4+t*.3;bub.set(i,Math.sin(a)*(.5+.9*((i*.29)%1)),.7+u*5.3,z+Math.cos(a)*(.5+.9*((i*.29)%1)),0,0,.4+1.1*((i*.53)%1))}bub.done()
 if((next-=dt)<0){next=.12;const a=Math.random()*6.3;const q=world(spot.set(Math.sin(a)*2.2,.1,z+Math.cos(a)*2.2));fog.puff(q.x,q.y,q.z,{vx:Math.sin(a)*.7,vz:Math.cos(a)*.7,vy:.02,life:3.4,size:2.5,color:0x86b4c4})}
 }
}
// ---------------------------------------------------------------- floor 3: the walker
function walker(k,{root,color,world}){
 const {block,lamp,cover,sticker,screen,wall}=k,z=14.5
 const m=new T.Group();m.position.set(0,0,z);root.add(m)
 sculpt(m,({cap,ball,box,rod})=>{
 for(const s of [-1,1]){ // legs, feet and the long shins of a war machine
 box(dark,.72,.2,1.25,s*.86,.12,.12);box(pale,.6,.22,.8,s*.86,.3,.02);for(const a of [-.2,.2])box(grey,.16,.14,.4,s*.86+a,.12,.78)
 rod(grey,.15,.5,s*.86,.62,0,0,Math.PI/2);box(pale,.52,1.2,.62,s*.84,1.3,-.1,-.12);box(dark,.4,1.05,.2,s*.84,1.3,-.44,-.12);box(0xff3a1c,.05,.6,.02,s*.84,1.3,.225,-.12,0,true);ball(grey,.3,s*.82,2.02,.05,.9,1,1);box(pale,.46,.36,.3,s*.82,2.05,.28,.2)
 rod(grey,.085,.8,s*.6,1.35,-.35,-.1);box(pale,.5,.95,.56,s*.68,2.6,.02,.16);rod(dark,.2,.5,s*.52,3.05,0,0,Math.PI/2)
 // arms: a rotary cannon and a claw
 box(pale,.62,.6,.74,s*1.42,4.02,0,0,s*.12);box(color,.05,.4,.5,s*1.74,4.05,0,0,s*.12);ball(grey,.24,s*1.18,3.86,0);cap(dark,.17,.5,s*1.5,3.42,.06);box(pale,.44,.5,.9,s*1.52,2.98,.34)
 if(s>0){rod(black,.2,.3,s*1.52,2.98,.92,Math.PI/2);for(let i=0;i<6;i++){const a=i*1.047;rod(grey,.045,1.0,s*1.52+Math.cos(a)*.11,2.98+Math.sin(a)*.11,1.4,Math.PI/2)}rod(dark,.17,.08,s*1.52,2.98,1.75,Math.PI/2);rod(0x9a3324,.05,.9,s*1.3,3.3,-.2,.6)}
 else for(let i=0;i<3;i++){const a=i*2.094+.5;box(grey,.11,.11,.52,s*1.52+Math.cos(a)*.17,2.98+Math.sin(a)*.17,1.0);box(dark,.09,.09,.3,s*1.52+Math.cos(a)*.1,2.98+Math.sin(a)*.1,1.3)}
 }
 box(dark,.95,.42,.7,0,3.05,0);box(pale,1.5,.95,1.05,0,3.75,.02,-.08);box(grey,1.1,.5,.4,0,3.65,.52,-.2);box(pale,.86,.5,.8,0,4.4,.12);box(0xff3a1c,.62,.07,.03,0,4.43,.53,0,0,true);box(black,.7,.2,.05,0,4.43,.51);for(let i=0;i<5;i++)box(dark,.09,.32,.08,-.4+i*.2,3.62,.735,-.2)
 for(const s of [-1,1]){box(dark,.42,.8,.5,s*.42,3.9,-.68);rod(grey,.12,.24,s*.42,4.4,-.72);box(0xffa030,.16,.04,.02,s*.5,4.05,.56,-.08,0,true)}
 })
 for(const s of [-1,1])wall(s*.5,s*1.24,0,2.4,z-.6,z+1);wall(-1.7,1.7,2.4,5,z-.7,z+.8)
 // The gantry it hangs in, and the men's walkway round it
 for(const s of [-1,1]){for(const f of [-1.6,1.5]){block(s*2.5,2.9,z+f,.22,5.8,.22,0xc9a227,{coat:PAINT});wall(s*2.39,s*2.61,0,5.8,z+f-.11,z+f+.11);sticker('stripes',s*2.5,.4,z+f+.115,.22,.5)}block(s*2.5,5.7,z,.26,.26,3.4,0xc9a227);block(s*2.5,2.7,z,.9,.08,3.3,0x4a545a,{coat:STEEL});lamp(s*2.06,2.7,z,.012,.05,3.2,color);block(s*2.92,3.6,z,.04,.05,3.3,0xc9a227);block(s*2.92,3.2,z,.03,.03,3.3,0xc9a227);for(const f of [-1.5,0,1.5])block(s*2.92,3.15,z+f,.04,.9,.04,0xc9a227);cover(s*2.75,z,.7,1.3,.95,0x59646b,{coat:STEEL});block(s*2.75,1.12,z,.4,.3,.5,0x9a3324)}
 for(const f of [-1.6,1.5])block(0,5.7,z+f,5.2,.24,.24,0xc9a227);for(const s of [-1,1]){block(s*.9,5.15,z-.2,.05,1.1,.05,0x15181b,{coat:STEEL})}
 for(const f of [-1,1]){sticker('stripes',0,.014,z+f*2.4,5.6,.4,0,true)}screen(-2.5,1.9,z+1.68,1.2,.8,0,0)
 let next=1
 return (t,dt,p)=>{
 m.position.y=.015*Math.sin(t*1.3);m.rotation.y=.012*Math.sin(t*.4)
 if((next-=dt)<0){next=Math.random()<.3?1.5+Math.random()*2:.07;if(p&&Math.abs(p.z-z)<18){const s=Math.floor(t*.25)%2?1:-1;burst(world(spot.set(s*1.5,3.35,z+.5)),down,5,2,0xffd089)}}
 }
}
// What drives it: a cell on the test bench, held in a cage of magnets, that will not sit still.
function core(k,{root,color,world}){
 const {block,lamp,sticker,screen,wall}=k,c=-5,core=new T.Group();core.position.set(0,1.95,c);root.add(core);const hot=new T.MeshBasicMaterial({color:0xffd9c8}),ball=new T.Mesh(new T.IcosahedronGeometry(.3,3),hot);core.add(ball)
 block(0,.34,c,2.3,.68,2.3,0x424b51,{coat:STEEL});wall(-1.15,1.15,0,1.3,c-1.15,c+1.15);k.shade(0,c,2.9,2.9);block(0,.7,c,2.4,.06,2.4,0xb4babb,{coat:STEEL});lamp(0,.42,c,2.32,.04,2.32,color)
 for(const s of [-1,1])for(const f of [-1,1]){block(s*.98,1.95,c+f*.98,.2,2.5,.2,0x59646b,{coat:STEEL});wall(s*.86,s*1.1,0,3.2,c+f*.98-.12,c+f*.98+.12);block(s*.72,1.95,c+f*.72,.4,.3,.4,dark,{coat:STEEL,ry:Math.PI/4});lamp(s*.52,1.95,c+f*.52,.05,.16,.05,color)}
 for(const y of [3.2,.95])block(0,y,c,2.2,.14,2.2,dark,{coat:STEEL});for(const s of [-1,1]){screen(s*1.17,1.04,c,.9,.42,s*Math.PI/2,1);sticker('stripes',0,.014,c+s*1.7,2.6,.34,0,true)}
 const hoops=[ring(core,0,0,0,.62,.028,color),ring(core,0,0,0,.52,.018,0xffa070),ring(core,0,0,0,.74,.014,0xffe0d0)],blaze=glow(core,0,0,0,2.6,2.6,color)
 let arc=0
 return (t,dt,p)=>{
 const beat=1+.10*Math.sin(t*9)+.07*Math.sin(t*23.7);ball.scale.setScalar(beat);blaze.material.opacity=.5*beat;hoops[0].rotation.set(t*1.3,t*.7,0);hoops[1].rotation.set(.6,t*-1.9,t);hoops[2].rotation.set(Math.PI/2+.2*Math.sin(t*.9),0,t*.4)
 if((arc-=dt)<0){arc=.1+Math.random()*.9;if(p&&Math.abs(p.z-c)<16){const s=Math.random()<.5?-1:1,f=Math.random()<.5?-1:1;fork(world(spot.set(s*.5,1.95,c+f*.5)),1,0xff9a70)}}
 }
}
// ---------------------------------------------------------------- floor 4: the mind
function mind(k,{root,color}){
 const {block,lamp,cover,sticker,wall}=k,z=-5,g=new T.Group();g.position.set(0,3.35,z);root.add(g)
 wall(-1.25,1.25,0,1.1,z-1.25,z+1.25);for(let i=0;i<4;i++)block(0,.28,z,1.24,.56,3,0x59646b,{ry:i*Math.PI/4,coat:STEEL});for(let i=0;i<4;i++){block(0,.72,z,.98,.36,2.36,white,{ry:i*Math.PI/4});lamp(0,.93,z,.9,.03,2.2,color,{ry:i*Math.PI/4})}
 const pts=[],lines=[],R=1.15,N=230
 for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996,f=1-.16*Math.exp(-Math.pow((r*Math.sin(a))/.12,2))*(y>-.2?1:0)+.06*Math.sin(a*5+y*9);pts.push(new T.Vector3(r*Math.sin(a)*R*.9*f,y*R*.85*f,r*Math.cos(a)*R*1.12*f))}
 pts.forEach((a,i)=>{pts.map((b,j)=>[a.distanceToSquared(b),j]).filter(q=>q[1]>i).sort((x,y)=>x[0]-y[0]).slice(0,3).forEach(q=>{const b=pts[q[1]];lines.push(a.x,a.y,a.z,i*.37%1,b.x,b.y,b.z,i*.37%1+.5)});if(i%5===0)lines.push(0,-R*.3,0,.1,a.x,a.y,a.z,.9)})
 const buf=new T.InterleavedBuffer(new Float32Array(lines),4),geo=new T.BufferGeometry();geo.setAttribute('position',new T.InterleavedBufferAttribute(buf,3,0));geo.setAttribute('at',new T.InterleavedBufferAttribute(buf,1,3))
 const time={value:0},hot={value:0},wires=new T.LineSegments(geo,new T.ShaderMaterial({uniforms:{time,hot,c:{value:new T.Color(color)}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:'attribute float at;varying float f;varying vec3 q;void main(){f=at;q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float time,hot;uniform vec3 c;varying float f;varying vec3 q;void main(){float w=pow(.5+.5*sin(q.y*4.+q.x*3.-time*3.),8.)+pow(.5+.5*sin(f*6.28+time*5.+q.z*5.),24.)*2.;vec3 k=mix(c,vec3(1.,.2,.1),hot);gl_FragColor=vec4(k*(.32+w*1.5)+vec3(.3)*w,1.);}'}));g.add(wires)
 const heart=new T.Mesh(new T.IcosahedronGeometry(.36,2),new T.MeshBasicMaterial({color:0xefdcff}));g.add(heart);glow(g,0,0,0,4.6,4.6,color).material.opacity=.42
 const hoops=[1.62,1.78,1.95].map((r,i)=>{const h=ring(root,0,3.35,z,r,.035-.006*i,i===1?0xf0e2ff:color);return h})
 // Six pillars feed it; good to stand behind
 for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6,x=Math.sin(a)*2.75,q=z+Math.cos(a)*2.75;block(x,1.3,q,.5,2.6,.5,0x2b3338,{ry:a,coat:STEEL});wall(x-.27,x+.27,0,2.6,q-.27,q+.27);lamp(x-Math.sin(a)*.26,1.5,q-Math.cos(a)*.26,.06,1.9,.012,color,{ry:a});lamp(x+Math.sin(a)*.26,.9+.25*(i%3),q+Math.cos(a)*.26,.3,.03,.012,0xffffff,{ry:a});block(x,2.68,q,.6,.16,.6,white,{ry:a})
 for(let j=0;j<3;j++)block(x*.62,.06+j*.03,z+(q-z)*.62,.07,.05,1.9,[0x15181b,0x9a3324,0x15181b][j],{ry:a+(j-1)*.06,coat:RAW})}
 const beam=new T.Mesh(new T.CylinderGeometry(.5,1.1,3.4,24,1,true),new T.MeshBasicMaterial({color,transparent:true,opacity:.09,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));beam.position.set(0,5.4,z);root.add(beam);block(0,6.86,z,1.8,.3,1.8,ink)
 for(let i=0;i<12;i++){const a=i*Math.PI/6;block(Math.sin(a)*.72,6.1,z+Math.cos(a)*.72,.05,1.5,.05,i%3?0x15181b:0x9a3324,{rx:Math.cos(a)*.35,rz:-Math.sin(a)*.35,coat:RAW})}
 sticker('stripes',0,.014,z+2.3,3,.3,0,true);sticker('stripes',0,.014,z-2.3,3,.3,0,true)
 return (t,dt,p,alarmed)=>{
 hot.value+=((alarmed?1:0)-hot.value)*Math.min(1,dt*2);time.value=t*(1+hot.value*.0);g.rotation.y=t*.2;g.position.y=3.35+.06*Math.sin(t*.9);heart.scale.setScalar(1+.12*Math.sin(t*(alarmed?9:3.2)))
 hoops.forEach((h,i)=>h.rotation.set(Math.PI/2+.5*Math.sin(t*.3+i),t*(.3+.13*i)*(i%2?1:-1),0))
 }
}
// One of the centrepieces, as large as on its own floor, put up about z in a floor of another shape (wings.js)
const PIECES={reservoir:[reservoir,-5],walker:[walker,14.5],core:[core,-5],mind:[mind,-5]}
export function piece(k,name,to,{root,updates,color,fog}){
 const [draw,z]=PIECES[name],own=new T.Group();own.scale.setScalar(GROW);own.position.z=to-z*GROW;root.add(own)
 return draw(grown(k,GROW,GROW,(to-z*GROW)/(1-GROW)),{root:own,updates,color,fog,world:q=>q.set(q.x*GROW,q.y*GROW,to+(q.z-z)*GROW)})
}
export {carriers}
// Returns {tick(t, dt, alarmed), here(p)}: here() tells the scenery where he is.
export function life(k,{n,f,root,fog,gates,updates,rand}){
 let at=null
 const {block,sticker}=k,cuts=[HALF-1,...gates.map(g=>edge(g[0]+1)),2.6-HALF],lanes=[]
 for(let i=0;i+1<cuts.length;i++){const a=cuts[i],b=cuts[i+1];if(a-b>7)lanes.push([-5.3,b+1.4,a-1.4]);if(a-b>13)lanes.push([5.4,b+1.4,a-1.4])}
 const jobs=[carriers(k,root,n),cleaners(root,lanes,fog)]
 // The carriers pass through ports in the bulkheads.
 for(const [i] of gates){const z=edge(i+1);for(const s of [-1,1]){block(LINE,7.7,z+s*.24,1.7,2.9,.03,black);for(const a of [-1,1])block(LINE+a*.92,7.7,z+s*.28,.16,3.1,.12,0x59646b,{coat:STEEL});for(const y of [6.2,9.22])block(LINE,y,z+s*.28,2,.16,.12,0x59646b,{coat:STEEL});sticker('stripes',LINE,6.42,z+s*.275,1.7,.5,s>0?0:Math.PI)}}
 // The centrepieces of floors 2 to 4 have grown with the hall, each about its own middle; the
 // assembly line on floor 1 is built round people and has been given a second one beside it.
 const show=(z,draw)=>{const own=new T.Group();own.scale.setScalar(GROW);own.position.z=z*(1-GROW);root.add(own);return draw(grown(k,GROW,GROW,z),{root:own,updates,color:f.color,fog,world:q=>q.set(q.x*GROW,q.y*GROW,z+(q.z-z)*GROW)})}
 if(n===1)for(const x of [-2.75,2.75])jobs.push(assembly(k,{root,updates,color:f.color,x0:x}))
 if(n===2)jobs.push(show(-5,reservoir));if(n===3)jobs.push(show(14.5,walker),show(-5,core));if(n===4)jobs.push(show(-5,mind))
 // Pipes that leak
 const leaks=[];for(let i=0;i<7;i++)leaks.push({x:(i%2?1:-1)*8.3,z:22-i*7.4+2*rand(i),y:4.5,next:rand(i*3)*4,on:0})
 return {here(p){at=p},near:(z,far)=>!!at&&Math.abs(at.z-z)<far,tick(t,dt,alarmed){
 for(const j of jobs)j(t,dt,at,alarmed)
 for(const q of leaks){
 if(at&&Math.abs(at.z-q.z)>24)continue
 if((q.next-=dt)<0){q.next=2.5+Math.random()*6;q.on=.5+Math.random()*1.1}
 if(q.on>0){q.on-=dt;if(Math.random()<dt*22)fog.puff(q.x,q.y,q.z,{vx:-Math.sign(q.x)*1.3,vy:-1.0,life:1.9,size:1.2,color:0xa9b6bc,wide:.06})}
 }}}
}
