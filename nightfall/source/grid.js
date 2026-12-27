import * as T from 'three'
import {kit,grown,white,bone,steel,ink,STEEL,PAINT,RAW} from './kit'
import {glow} from './city'
import {edge,GROW} from './labs'

// The power grid of a research floor. The hall is cut by sealed bulkheads, so the way
// on runs through a laboratory: a relay on its end wall lifts the shutter beside it.
// The last relay feeds the lift vault and the stair door. Cables in the floor show what
// feeds what: dull while dead, running with light once they are live.
const DEAD=new T.Color(0x3a1510),RED=0xff3418
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
const cableMat=(accent,live)=>new T.ShaderMaterial({uniforms:{live,time:{value:0},accent:{value:new T.Color(accent)},dead:{value:DEAD}},
 vertexShader:'attribute vec2 run;varying float s;void main(){s=run.x+(position.z+.5)*run.y;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float live,time;uniform vec3 accent,dead;varying float s;
 void main(){
 float front=smoothstep(0.,1.2,live*70.-s),wave=pow(.5+.5*sin(s*1.6-time*9.),6.);
 gl_FragColor=vec4(mix(dead,accent*(.75+1.5*wave)+vec3(.12)*wave,front),1.);
 #include <colorspace_fragment>
 }`})
// A cable run in straight pieces along the floor or up a wall: points are [x,y,z].
function cable(root,points,accent){
 const live={value:0},geo=new T.BoxGeometry(1,1,1),m=cableMat(accent,live),n=points.length-1,o=new T.InstancedMesh(geo,m,n),d=new T.Object3D(),run=new Float32Array(n*2)
 let s=0
 for(let i=0;i<n;i++){
 const a=new T.Vector3(...points[i]),b=new T.Vector3(...points[i+1]),l=a.distanceTo(b)
 d.position.copy(a).lerp(b,.5);d.up.set(0,Math.abs(b.y-a.y)>.01?0:1,Math.abs(b.y-a.y)>.01?1:0);d.lookAt(b);d.scale.set(.055,.012,l+.05);d.updateMatrix();o.setMatrixAt(i,d.matrix);run[2*i]=s;run[2*i+1]=l;s+=l
 }
 geo.setAttribute('run',new T.InstancedBufferAttribute(run,2));o.frustumCulled=false;root.add(o)
 return {live,time:m.uniforms.time}
}
const gripGeo=new T.CylinderGeometry(.03,.03,.4,18).rotateZ(Math.PI/2),gripMat=new T.MeshStandardMaterial({color:0xd8391a,roughness:.46,metalness:.15})
export const lampOf=color=>new T.MeshBasicMaterial({color})
// The breaker cabinet he throws. It hangs on a wall facing +z.
export function relay(k,sign,x,z,i,total,accent){
 const {block,lamp,sticker}=k
 block(x,1.22,z+.14,1.24,2.1,.28,0x59646b,{coat:STEEL});block(x,1.22,z+.27,1.12,1.96,.04,0x8b969c,{coat:STEEL});block(x,.09,z+.2,1.34,.18,.42,steel)
 block(x,2.36,z+.16,1.34,.16,.36,steel);sticker('bolt',x-.4,2.0,z+.296,.24,.24);sticker('code',x+.36,.5,z+.296,.3,.22);sticker('stripes',x,.27,z+.296,1.08,.2)
 for(let j=0;j<6;j++)block(x-.38+j*.05,.62,z+.294,.022,.3,.012,ink);for(const s of [-1,1])for(let j=0;j<4;j++)block(x+s*.53,.42+j*.52,z+.3,.03,.03,.02,ink)
 // Cables away up the wall
 for(let j=0;j<4;j++)block(x-.3+j*.2,2.85,z+.07,.06,.9,.06,[0x9a3324,0x1b1f22,0xc8a03a,0x1b1f22][j],{coat:RAW})
 block(x+.1,1.36,z+.3,.5,.78,.03,0x1a2025,{coat:STEEL})
 sticker('stripes',x,.013,z+1.15,1.5,.3,0,true);sticker('floor1',x,.0135,z+1.7,.8,.8,0,true,0x9aa0a2)
 sign(x,2.62,z+.36,1.5,.3,'電源  RELAY '+(i+1)+' / '+total,0xffc870)
 const g=new T.Group();g.position.set(x+.1,1.36,z+.32);k.root.add(g)
 k.wall(x-.62,x+.62,0,2.3,z,z+.3)
 // Throw handle, status bar and three breaker lights
 const lever=new T.Group();g.add(lever);const q=kit(lever,{material:k.material});for(const s of [-1,1]){q.block(s*.19,.17,0,.034,.42,.055,0xc7ced2,{coat:STEEL});q.block(s*.19,0,0,.05,.12,.12,0x59646b,{coat:STEEL})}q.finish()
 const grip=new T.Mesh(gripGeo,gripMat);grip.position.y=.37;lever.add(grip)
 const state=lampOf(RED),bar=new T.Mesh(new T.BoxGeometry(1.06,.05,.03),state);bar.position.set(-.1,.98,-.02);g.add(bar)
 const eyes=[0,1,2].map(j=>{const m=new T.Mesh(new T.CircleGeometry(.045,20),lampOf(RED));m.position.set(-.42,.18-j*.16,-.018);g.add(m);return m})
 const halo=glow(g,-.1,.5,.4,2.6,2.6,RED);halo.material.opacity=.3
 const r={x,z:z+.95,i,on:false,t:9,grip,
 // Up while it is dead. He pulls it down towards himself; k: how far.
 pull(k_){lever.rotation.x=.22+2.36*k_},
 set(on){r.on=on;r.t=on?0:9;r.pull(on?1:0);if(!on)paint(0)},
 tick(dt,time){r.t+=dt;if(r.on){paint(1)}else{const b=.55+.45*Math.sin(time*5);state.color.setHex(RED).multiplyScalar(.35+.65*b);halo.material.opacity=.14+.2*b}}}
 function paint(on){
 const c=on?accent:RED
 eyes.forEach((m,j)=>m.material.color.setHex(on&&r.t>.25+j*.16?0x5dffb0:RED));if(on){state.color.setHex(r.t>.7?0x5dffb0:c);halo.material.color.setHex(r.t>.7?0x5dffb0:accent);halo.material.opacity=.2+.9*Math.exp(-r.t*2.6)}else halo.material.color.setHex(RED)
 }
 r.set(false);return r
}
// Something that opens when its power comes on. move(k) draws it k of the way open;
// boxes are solid until it is most of the way there.
export function powered(secs,move,boxes,{wait=.5}={}){
 const d={open:0,want:0,delay:0,moving:false,
 set(v,now){d.want=v;d.delay=now?0:wait;if(now){d.open=v;place()}},
 // Returns 'start' and 'open' as they happen.
 tick(dt){
 if(d.open===d.want)return null
 if((d.delay-=dt)>0)return null
 const first=!d.moving;d.moving=true;d.open=Math.min(1,d.open+dt/secs);place()
 if(d.open>=1){d.moving=false;return 'open'}
 return first?'start':null
 }}
 const home=boxes.map(b=>[b.min.y,b.max.y])
 function place(){move(d.open);boxes.forEach((b,i)=>{const off=d.open>.72?-90:0;b.min.y=home[i][0]+off;b.max.y=home[i][1]+off})}
 return d
}
// Roller shutter across the way through a partition.
// Drawn, like the bulkheads and the big doors, on the plan and put up GROW times as wide and tall.
function shutter(k,x,z,w,accent){
 const {block,lamp,sticker,wall}=k,h=2.82
 for(const s of [-1,1]){block(x+s*(w/2+.06),h/2,z,.14,h,.34,steel);for(const f of [-1,1]){lamp(x+s*(w/2+.06),1.5,z+f*.175,.03,2.4,.01,accent);sticker('stripes',x+s*(w/2+.02),.34,z+f*.18,.3,.3,f>0?0:Math.PI)}}
 block(x,h+.12,z,w+.3,.34,.46,steel)
 const g=new T.Group();g.position.set(x*GROW,h*GROW,z);g.scale.set(GROW,GROW,1);k.root.add(g);const q=kit(g,{material:k.material})
 q.block(0,-h/2,0,w,h,.1,0x68737a,{coat:STEEL});for(let i=0;i<22;i++)for(const f of [-1,1])q.block(0,-.065-i*.128,f*.055,w-.04,.022,.03,0x3c464d,{coat:STEEL})
 for(const f of [-1,1]){q.block(0,-h+.05,f*.07,w,.1,.06,0x2a3036,{coat:STEEL});q.sticker('labels',-w*.32,-1.75,f*.082,.4,.4,f>0?0:Math.PI);q.sticker('drip',w*.2,-.8,f*.081,1,1.2,f>0?0:Math.PI);q.sticker('rust',-w*.1,-2.2,f*.0815,.9,.8,f>0?0:Math.PI)}
 for(const f of [-1,1]){q.sticker('stripes',0,-h+.22,f*.082,w,.32,f>0?0:Math.PI);q.sticker('keep',0,-1.1,f*.082,.7,.7,f>0?0:Math.PI)}
 q.finish()
 const light=[-1,1].map(f=>{const m=new T.Mesh(new T.BoxGeometry(w*.7*GROW,.06,.02),lampOf(RED));m.position.set(x*GROW,(h+.12)*GROW,z+f*.24);k.root.add(m);return m})
 return powered(1.15,o=>{g.scale.y=GROW*Math.max(.04,1-ease(o));light.forEach(m=>m.material.color.setHex(o>0?accent:RED))},[wall(x-w/2,x+w/2,0,h,z-.1,z+.1)])
}
// The hall is shut from wall to wall by an armoured bulkhead. way: the side of the
// laboratory that leads round it.
function bulkhead(k,sign,z,top,hall,way,n,sector,accent){
 const {block,lamp,sticker,wall,shade,grille}=k,w=2*hall,dark=0x3b454c
 wall(-hall,hall,0,top,z-.3,z+.3)
 block(0,.35,z,w,.7,.62,steel);block(0,5.75,z,w,2.9,.42,white,{seam:1});block(0,4.2,z,w,.26,.66,steel)
 // Two armoured leaves meeting in the middle, ribbed, with a slit of thick glass
 for(const s of [-1,1]){
 const x=s*2.55
 block(x,1.15,z,4.9,.95,.4,dark,{coat:STEEL});block(x,3.1,z,4.9,1.95,.4,dark,{coat:STEEL});block(s*5.75,2.4,z,1.6,3.5,.5,white,{seam:1})
 for(let i=0;i<5;i++)block(s*(.42+i*1.06),1.87,z,.16,.54,.4,dark,{coat:STEEL})
 for(const f of [-1,1]){
 for(let i=0;i<4;i++)block(x,2.45+i*.44,z+f*.23,4.6,.13,.08,0x2a3238,{coat:STEEL});for(const a of [-1,1])block(x+a*2.1,2.4,z+f*.24,.2,3.3,.1,0x59646b,{coat:STEEL})
 sticker('stripes',x-1.1,.98,z+f*.215,2.4,.5,f>0?0:Math.PI);sticker('stripes',x+1.1,.98,z+f*.215,2.4,.5,f>0?0:Math.PI);sticker('hazard',s*4.35,3.2,z+f*.31,.55,.55,f>0?0:Math.PI)
 }}
 for(const f of [-1,1]){
 lamp(0,4.02,z+f*.34,w-.3,.05,.02,RED);lamp(0,.73,z+f*.32,w-.3,.03,.02,accent);block(0,2.4,z+f*.24,.34,3.4,.12,0x59646b,{coat:STEEL});for(let i=0;i<5;i++)block(0,1.0+i*.7,z+f*.31,.22,.22,.06,0x9aa4a9,{coat:STEEL})
 const face=f>0?0:Math.PI;sticker('badge',0,5.6,z+f*.225,1.5,1.5,face);for(const s of [-1,1]){grille('fan',s*4.7,6.45,z+f*.232,2.2,.8,face);grille('louvre',s*5.75,1.35,z+f*.262,1.1,.7,face);sticker('drip',s*3,5.2,z+f*.222,2.4,1.8,face);sticker('rust',s*2.6,3.6,z+f*.212,1.4,1.1,face);sticker('labels',s*1.2,3.35,z+f*.214,.6,.6,face);sticker('plate',s*5.75,2.6,z+f*.262,.5,.5,face);for(let i=0;i<9;i++)for(const y of [.5,4.2])block(s*(.5+i*.72),y,z+f*.335,.09,.09,.03,0x9aa4a9,{coat:STEEL})}
 shade(0,z+f*.5,w,.5)
 }
 const pane=new T.Mesh(new T.PlaneGeometry(9.8*GROW,.5*GROW),new T.MeshBasicMaterial({color:0x2a5560,transparent:true,opacity:.42,side:T.DoubleSide,depthWrite:false}));pane.position.set(0,1.87*GROW,z);k.root.add(pane)
 sign(-3.6,5.6,z+.225,3.4,.8,'区画 '+sector+'  SEALED',RED);sign(way*(way<0?3.6:1.15),4.85,z+.226,way<0?2.4:2.1,.46,way<0?'◀  LAB ACCESS':'LAB ACCESS  ▶',accent)
 sign(0,4.75,z-.225,4,.5,'0'+n+'F  /  '+(sector+1),accent,Math.PI)
}
// Armoured doors in front of the lift: bolts draw, the wheel turns, the halves part.
function vaultDoor(k,sign,x,z,accent,up){
 const {block,lamp,sticker,wall}=k,W=1.86,H=3.3
 for(const s of [-1,1]){block(x+s*3.95,1.85,z,.5,3.7,.9,steel);lamp(x+s*3.95,1.85,z+.46,.06,3.2,.02,accent);sticker('stripes',x+s*3.95,.4,z+.46,.5,.5)}
 block(x,3.52,z,8.4,.5,.95,steel);block(x,.03,z,8,.06,.7,0x4a545a,{coat:STEEL});sticker('stripes',x,.014,z+.95,7.4,.6,0,true)
 for(let i=0;i<9;i++)block(x-3.6+i*.9,3.52,z+.49,.12,.36,.04,0x6c777d,{coat:STEEL})
 sign(x,3.52,z+.52,3.8,.42,'昇降機金庫  LIFT ▲ '+up+'F',0xffc870)
 const beacons=[-1,1].map(s=>{const m=new T.Mesh(new T.CylinderGeometry(.09,.11,.2,14),lampOf(RED));m.position.set((x+s*2.4)*GROW,3.87*GROW,z+.2);m.scale.setScalar(GROW);k.root.add(m);return m})
 const leaves=[-1,1].map(s=>{
 const g=new T.Group();g.position.set(x*GROW,0,z);g.scale.set(GROW,GROW,1);k.root.add(g);const q=kit(g,{material:k.material,accent:RED}),c=s*W/2
 q.block(c,H/2+.04,0,W-.012,H,.42,0x7d878d,{coat:STEEL});q.block(c+s*.1,H/2,.23,W-.5,H-.5,.08,0x59646b,{coat:STEEL});q.block(c+s*.1,H/2,.285,W-.8,H-.9,.05,0x8b969c,{coat:STEEL})
 for(const y of [.28,H-.2])for(let i=0;i<5;i++)q.block(s*(.25+i*.36),y,.25,.1,.1,.06,0xaab4b9,{coat:STEEL,rz:.78})
 for(let i=0;i<3;i++){q.block(c,.85+i*.85,.32,W-.02,.2,.1,0x3a444b,{coat:STEEL});q.lamp(c+s*.35,.85+i*.85,.375,.5,.03,.01)}
 q.sticker('stripes',c,.36,.275,W-.1,.4);q.sticker('hazard',c+s*.45,2.55,.32,.4,.4);q.finish();return g
 })
 // The wheel sits on the seam and goes with neither: it withdraws upward once it has turned.
 const wheel=new T.Group();wheel.position.set(x*GROW,1.72*GROW,z+.46);k.root.add(wheel)
 const metal=new T.MeshStandardMaterial({color:0x9ea9af,metalness:.75,roughness:.36}),rim=new T.Mesh(new T.TorusGeometry(.62,.07,12,44),metal);wheel.add(rim)
 for(let i=0;i<4;i++){const b=new T.Mesh(new T.CylinderGeometry(.045,.045,1.24,10),metal);b.rotation.z=i*Math.PI/4;wheel.add(b)}
 const hub=new T.Mesh(new T.CylinderGeometry(.2,.24,.16,8).rotateX(Math.PI/2),metal);wheel.add(hub);const core=new T.Mesh(new T.CircleGeometry(.12,24),lampOf(RED));core.position.z=.085;wheel.add(core)
 const halo=glow(k.root,x*GROW,1.8*GROW,z+.8,7,6,RED);halo.material.opacity=.22
 const v=powered(3.4,o=>{
 const spin=ease(o/.34),part=ease((o-.4)/.6)
 wheel.rotation.z=spin*Math.PI*2.5;wheel.scale.setScalar(GROW*Math.max(.001,1-ease((o-.32)/.1)));wheel.visible=o<.42
 leaves.forEach((g,i)=>g.position.x=(x+(i?1:-1)*part*1.8)*GROW)
 const c=o>.02?accent:RED;core.material.color.setHex(c);halo.material.color.setHex(c);halo.material.opacity=o>.02?.3*(1-part*.6):.2
 beacons.forEach(m=>m.material.color.setHex(o>0&&o<1?(Math.floor(o*22)%2?0xffa020:0x402008):c))
 },[wall(x-W,x+W,0,3.6,z-.24,z+.3)],{wait:1.1})
 v.x=x*GROW;v.z=z;return v
}
// The sliding door into the stairwell, in a wall that runs along the hall.
function sideDoor(k,sign,x,z,w,label,accent){
 const {block,lamp,wall}=k,h=2.7*GROW
 for(const s of [-1,1]){block(x,h/2,z+s*(w/2+.1),.46,h,.2,steel);lamp(x-.24,h/2,z+s*(w/2+.1),.012,h-.2,.05,accent);lamp(x+.24,h/2,z+s*(w/2+.1),.012,h-.2,.05,accent)}
 block(x,h+.12,z,.46,.24,w+.4,steel);lamp(x-.24,h+.06,z,.012,.05,w,accent)
 const leaves=[-1,1].map(s=>{const g=new T.Group();g.position.set(x,0,z);k.root.add(g);const q=kit(g,{material:k.material,accent:RED});q.block(0,h/2,s*w/4,.12,h,w/2-.01,0xc3cacd,{coat:STEEL});for(const f of [-1,1]){q.block(f*.07,1.75,s*w/4,.02,1.1,w/4,0x10181d,{coat:STEEL});q.block(f*.07,3.2,s*w/4,.02,1,w/2-.2,0x9aa4a9,{coat:STEEL});q.grille('louvre',f*.082,.45,s*w/4,w/2-.16,.5,f*Math.PI/2);q.sticker('keep',f*.083,3.2,s*w/4,.6,.6,f*Math.PI/2);q.lamp(f*.075,1.1,s*w/4,.01,.03,w/2-.1);q.sticker('bolt',f*.082,.78,s*w/4,.22,.22,f*Math.PI/2)}q.finish();return g})
 const lit=new T.Mesh(new T.BoxGeometry(.03,.07,w*.6),lampOf(RED));lit.position.set(x-.25,h+.18,z);k.root.add(lit)
 sign(x-.26,h+.62,z,2.9,.56,label,accent,-Math.PI/2)
 return powered(.9,o=>{leaves.forEach((g,i)=>g.position.z=z+(i?1:-1)*ease(o)*(w/2-.03));lit.material.color.setHex(o>0?0x5dffb0:RED)},[wall(x-.08,x+.08,0,h,z-w/2,z+w/2)],{wait:1.6})
}
// gates: [bay, side] of each laboratory that leads round a bulkhead, in walking order.
// way: for a floor of another shape, each thing he has to do, in walking order: {make: what stands there (a relay
// unless it says so), at: [x, z], door: [x, z] of the shutter it lifts or a door of its own, run: where its cable lies}.
export function powerGrid(k,sign,{gates=[],last,way,words,lift,stair,accent,n}){
 const total=way?way.length:gates.length+1,relays=[],doors=[],cables=[],{root}=k,big=grown(k,GROW),bigSign=(x,y,z,w,h,...o)=>sign(x*GROW,y*GROW,z,w*GROW,h*GROW,...o)
 const RX=9.5*GROW,SX=12.45*GROW,FRONT=5.9*GROW
 gates.forEach(([i,s],j)=>{
 const pz=edge(i+1),rx=s*RX,sx=s*(SX-1.75)
 bulkhead(big,bigSign,pz,7.2,6.6,s,n,j+1,accent)
 relays.push(relay(k,sign,rx,pz+.09,j,total,accent));doors.push(shutter(big,s*12.45,pz,2.1,accent))
 cables.push(cable(root,[[rx+s*.4,.02,pz+.32],[rx+s*.4,.02,pz+.62],[sx,.02,pz+.62],[sx,.02,pz+.24],[sx,4.3,pz+.2]],accent))
 })
 if(way)way.forEach((o,j)=>{relays.push((o.make||relay)(k,sign,o.at[0],o.at[1],j,total,accent));if(o.door)doors.push(o.door.tick?o.door:shutter(big,o.door[0]/GROW,o.door[1],2.1,accent));if(o.run)cables.push(cable(root,o.run,accent))})
 const [i,s]=last||[5,-1],pz=edge(i+1),rx=s*RX;if(!way)relays.push(relay(k,sign,rx,pz+.09,total-1,total,accent))
 const vault=vaultDoor(big,bigSign,lift[0],lift[1]+.62,accent,n+1),stairs=stair&&sideDoor(k,sign,stair.x,stair.z,stair.w,stair.label,accent)
 const zd=edge(i+1)+7.3,IN=7.2*GROW // out by the laboratory door, down the hall to the lift
 if(!way)cables.push(cable(root,[[rx-s*.4,.02,pz+.32],[rx-s*.4,.02,pz+.7],[s*IN,.02,pz+.7],[s*IN,.02,zd+1.3],[s*FRONT,.02,zd+1.3],[s*FRONT,.02,lift[1]+2.4],[lift[0]+s*6,.02,lift[1]+2.4],[lift[0]+s*6,.02,lift[1]+1.1],[lift[0]+s*6,5,lift[1]+1.1]],accent))
 if(stair&&!way)cables.push(cable(root,[[s*FRONT,.02,lift[1]+2.4],[stair.x-.7,.02,lift[1]+2.4],[stair.x-.7,.02,stair.z-stair.w/2-.3],[stair.x-.3,.02,stair.z-stair.w/2-.3],[stair.x-.3,3.9,stair.z-stair.w/2-.3]],accent))
 doors.push(vault);if(stairs)doors.push(stairs)
 const grid={words:{goal:'Restore power',take:'Restore power',step:'POWER',open:'SHUTTER OPENING',done:'MAIN POWER ON  //  LIFT VAULT AND STAIRS UNLOCKING',...words},relays,total,on:0,vault,stairs,pushing:0,
 get next(){return relays[grid.on]},get live(){return grid.on>=total},passed:j=>doors[j].open>0,
 reset(){grid.on=0;grid.pushing=0;relays.forEach(r=>r.set(false));doors.forEach(d=>d.set(0,true));cables.forEach(c=>c.live.value=0)},
 // The relay he is standing at, if it still has to be thrown.
 near(p){const r=grid.next;return r&&!r.live&&Math.abs(p.x-r.x)<1.25&&Math.abs(p.z-r.z)<1.7?r:null},
 throw(r){r.set(true);const j=grid.on++;if(j<total-1)doors[j].set(1);else{vault.set(1);stairs?.set(1)}},
 tick(dt,time,event){
 relays.forEach(r=>r.tick(dt,time));cables.forEach((c,j)=>{c.time.value=time;const on=!way&&j<gates.length+1?relays[j].on:way?relays[j].on:grid.live;if(on)c.live.value=Math.min(1,c.live.value+dt*.55)})
 for(const d of doors){const e=d.tick(dt);if(e)event(e,d)}
 }}
 grid.reset();return grid
}
