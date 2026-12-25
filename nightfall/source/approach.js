import * as T from 'three'
import {V,glow} from './city'
import {roadX,EXTRA} from './route'
import {kit,pathing,room,white,steel,ink,STONE,STEEL,RAW,PAINT} from './kit'
import {burst} from './sparks'

// The last stretch of street, where the road forks. Straight on is the front
// entrance under its lit canopy. Left, down the alley, are the blast doors of
// the goods entrance, and they only open one way.
const DOOR=[-14.48,-5.72],OPEN=2.05,HIGH=2.8
export function approach(scene,walls){
 const root=new T.Group();scene.add(root)
 const k=kit(root,{walls,accent:0xff4a36,dim:.5,recipe:`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 // Warm tubes under the canopy, an amber work light in the alley.
 float front=smoothstep(-6.8,-6.,p.z)*(1.-smoothstep(-1.6,3.4,p.z))*step(-10.8,p.x);
 vec3 e=vec3(1.,.9,.74)*(strip(p,n,-2.1,4.25,2.1)+strip(p,n,2.1,4.25,2.1))*front;
 e+=vec3(1.,.62,.24)*strip(p,n,-14.48,3.6,2.2)*step(p.x,-10.8)*smoothstep(4.,-3.,p.z);
 e+=vec3(.10,.12,.17)*(.5+.5*n.y)+accent*.05;
 gloss=(sheen(p,r,-2.1,4.25,.12)+sheen(p,r,2.1,4.25,.12))*front*dim*2.;
 return e*mix(.6,1.,smoothstep(0.,.8,p.y+n.y))*dim;
 }`}),{block,lamp,wall,cover,sticker,shade}=k,marble=0xe2dfd8,bronze=0xb08a52
 // Front: stone wall with the 5.4 m opening the glass lobby stands in
 for(const s of [-1,1]){
 block(s*5.965,1.85,-6,6.53,3.7,.3,marble,{seam:true});wall(s*2.7,s*10,0,4.6,-6.15,-5.85)
 block(s*9.93,2.25,-6,1.4,4.5,.5,0x2b2f33)
 // Lit windows into the hall, with the shapes of columns behind
 block(s*5.9,1.95,-5.84,5.1,2.7,.04,ink);for(let i=0;i<7;i++)lamp(s*5.9-2.2+i*.735,1.95,-5.815,[.32,.18,.36,.1,.34,.22,.3][i],2.4,.01,[0x8a6a40,0x4a3a28,0xa07a48,0x3a3026,0x94703f,0x574531,0x7f6238][i])
 for(let i=0;i<=4;i++)block(s*5.9-2.52+i*1.26,1.95,-5.79,.07,2.7,.07,steel);block(s*5.9,3.32,-5.79,5.2,.08,.1,bronze,{coat:STEEL});block(s*5.9,.58,-5.79,5.2,.08,.1,bronze,{coat:STEEL})
 // Canopy columns, planters and bollards
 block(s*3.7,2.1,-2.3,.6,4.2,.6,marble,{seam:true});wall(s*3.7-.3,s*3.7+.3,0,4.2,-2.6,-2);block(s*3.7,.16,-2.3,.7,.32,.7,bronze,{coat:STEEL});for(const a of [-1,1])lamp(s*3.7+a*.305,2.1,-2.3,.012,3.4,.05,0xffdfae);shade(s*3.7,-2.3,.9,.9,.02)
 cover(s*7.3,-1.6,2.2,.9,.9,marble);block(s*7.3,.89,-1.6,2.04,.05,.74,0x241d16,{coat:RAW});for(let i=0;i<26;i++){const u=((i*.618)%1-.5)*1.9,v=((i*.382)%1-.5)*.6,h=.3+((i*.73)%1)*.5;block(s*7.3+u,.9+h/2,-1.6+v,.04,h,.016,[0x35603a,0x274a2c,0x4c7a42][i%3],{rx:Math.sin(i*2.1)*.5,rz:Math.cos(i*1.7)*.5,coat:RAW})}
 lamp(s*7.3,.05,-1.6,2.24,.03,.94,0xffdfae)
 for(let i=0;i<3;i++){block(s*(2.9+i*2.3),.42,2.4,.2,.84,.2,steel);lamp(s*(2.9+i*2.3),.74,2.4,.21,.05,.21,0xff4a36);wall(s*(2.9+i*2.3)-.1,s*(2.9+i*2.3)+.1,0,.84,2.3,2.5)}
 lamp(s*2.2,.02,-1,.05,.02,9.4,0xffdfae)
 }
 block(0,4.44,-4,9.4,.36,4.4,white);block(0,4.44,-1.78,9.5,.42,.1,bronze,{coat:STEEL});for(const s of [-1,1])lamp(s*2.1,4.24,-4,.16,.04,3.9,0xffeccb)
 lamp(0,4.44,-1.71,8.6,.05,.03,0xff4a36);block(0,4.1,-6,21.6,.9,.32,0x2b2f33)
 block(0,.012,-1,4.2,.012,9.6,0x3a3d3f,{coat:STONE,seam:true});for(let i=0;i<4;i++)sticker('arrow',0,.024,2.4-i*2,.9,1.1,0,true,0xffb8a0)
 glow(root,0,3.6,-4.6,7,2.6,0xffd9a0).material.opacity=.3
 // Goods entrance: concrete frame, striped jambs, work light
 for(const s of [-1,1]){block(DOOR[0]+s*2.42,1.7,-5.78,.7,3.4,.62,0x868a88,{coat:RAW});wall(DOOR[0]+s*2.08,DOOR[0]+s*2.8,0,3.4,-6.1,-5.45);sticker('stripes',DOOR[0]+s*2.42,.9,-5.46,.68,.5);sticker(s>0?'keep':'hazard',DOOR[0]+s*2.42,1.75,-5.46,.56,.56);block(DOOR[0]+s*2.42,2.6,-5.44,.16,.22,.12,ink);lamp(DOOR[0]+s*2.42,2.6,-5.37,.1,.15,.04,0xff3a20)}
 block(DOOR[0],3.24,-5.78,5.5,.88,.62,0x868a88,{coat:RAW});sticker('stripes',DOOR[0]-1.2,3.0,-5.46,2.4,.34);sticker('stripes',DOOR[0]+1.2,3.0,-5.46,2.4,.34);lamp(DOOR[0],3.62,-5.2,1.8,.07,.12,0xffc070)
 glow(root,DOOR[0],3.4,-5.1,4,1.4,0xffb24a).material.opacity=.4
 sticker('grille',DOOR[0],.02,-4.3,1.4,1.4,0,true)
 k.finish({n:0})
 const doors=blastDoors(root,walls,k)
 const area=(x,z,e=0)=>z>-5.85+e&&(Math.abs(x-roadX(z))<7.33+EXTRA-e&&z<123.05||x>-14.97-EXTRA+e&&x<-9.88-EXTRA-e&&z<33.62-e||x>-14.97-EXTRA+e&&x<0&&z>26+e&&z<34-e)
 const nav=pathing(walls,{x0:-17.5,x1:10,z0:-6.5,z1:46,region:(x,z)=>z<45&&area(x,z,.4)})
 return room({world:scene,root:scene,k,glass:null,nav,ceiling:0,half:0,hall:7,sight:23,inside:area,doors,
 exits:[{x:0,z:-6,kind:'scan',to:6},{x:DOOR[0],z:-6.1,kind:'tunnel',to:7}],
 update(t,dt){this.tick(t,dt);doors.tick(dt)},
 reset(){doors.reset();nav.changed()}})
}
// Two slabs of armour plate. Bullets spark off; the heavy stuff does not.
function blastDoors(root,walls,k){
 const box=new T.Box3(new V(DOOR[0]-OPEN,0,DOOR[1]-.2),new V(DOOR[0]+OPEN,HIGH,DOOR[1]+.2)),leaves=[]
 let hp=3,dust=[],age=0
 for(const s of [-1,1]){
 const g=new T.Group();root.add(g);const q=kit(g,{material:k.material,accent:0xffb13c}),w=OPEN-.01
 q.block(0,HIGH/2,0,w,HIGH,.2,0x6b7072,{coat:STEEL,seam:true})
 for(const y of [.3,1.4,2.5]){q.block(0,y,.12,w-.06,.2,.07,0x4b5052,{coat:STEEL});for(let i=0;i<6;i++)q.block(-w/2+.2+i*.32,y,.165,.06,.06,.03,0x8d9395,{coat:STEEL})}
 q.block(s*(w/2-.1),HIGH/2,.12,.16,HIGH,.08,0xd9a21c,{coat:PAINT});q.block(-s*(w/2-.06),HIGH/2,.12,.12,HIGH,.1,ink)
 q.sticker('stripes',0,.86,.108,w-.3,.5);q.sticker('hazard',-s*.25,2.0,.108,.62,.62);q.sticker('drip',.2,1.95,.106,1.4,1.1)
 q.block(-s*(w/2-.3),1.2,.2,.12,.5,.1,0x9aa1a4,{coat:STEEL});q.finish()
 const hot=new T.Mesh(new T.PlaneGeometry(.9,.9),new T.MeshBasicMaterial({color:0xff6a20,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));hot.position.set(-s*w/2,1.3,.22);g.add(hot)
 leaves.push({g,s,home:new V(DOOR[0]+s*OPEN/2,0,DOOR[1]),v:new V(),spin:new V(),hot,lift:0})
 }
 const smokeMap=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'#fff9');r.addColorStop(.5,'#fff4');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()
 for(let i=0;i<14;i++){const m=new T.Sprite(new T.SpriteMaterial({map:smokeMap,color:i%3?0x6b6660:0xffa860,transparent:true,depthWrite:false,opacity:0}));m.visible=false;root.add(m);dust.push(m)}
 const api={at:new V(DOOR[0],1.3,DOOR[1]),shut:true,box,
 reset(){hp=3;age=0;api.shut=true;if(!walls.includes(box))walls.push(box);for(const l of leaves){l.g.position.copy(l.home);l.g.rotation.set(0,0,0);l.v.set(0,0,0);l.hot.material.opacity=0}for(const m of dust)m.visible=false},
 // Returns true when that was enough.
 hit(power,point){
 if(!api.shut)return false
 for(const l of leaves)l.hot.material.opacity=Math.min(.8,l.hot.material.opacity+power*.3)
 burst(point.clone(),new V(0,0,1),power?14:6,power?3.4:2.2)
 hp-=power;if(hp>.01)return false
 api.shut=false;age=.001
 const i=walls.indexOf(box);if(i>=0)walls.splice(i,1)
 for(const l of leaves){l.v.set(l.s*1.1,2.2,-7.5-l.s*.8);l.spin.set(-4.6,l.s*.7,l.s*.5)}
 burst(api.at.clone(),new V(0,.4,1),40,6)
 dust.forEach((m,i)=>{m.visible=true;m.position.set(DOOR[0]+(Math.random()-.5)*3.6,.3+Math.random()*2.4,DOOR[1]+.2);m.v=new V((Math.random()-.5)*2.4,.5+Math.random()*1.1,1.2+Math.random()*3.2);m.material.opacity=.85;m.scale.setScalar(1+Math.random())})
 return true
 },
 tick(dt){
 for(const l of leaves)if(api.shut)l.hot.material.opacity=Math.max(0,l.hot.material.opacity-dt*.16)
 if(!age||age>9)return
 age+=dt
 for(const l of leaves){
 const g=l.g;l.v.y-=dt*13;g.position.addScaledVector(l.v,dt);l.hot.material.opacity*=1-dt*2
 g.rotation.x=Math.max(-Math.PI/2,g.rotation.x+l.spin.x*dt);if(l.v.lengthSq()>.1){g.rotation.y+=l.spin.y*dt}
 g.position.x=T.MathUtils.clamp(g.position.x,DOOR[0]-1.15,DOOR[0]+1.15)
 const floor=.13+(l.s>0?.09:0)
 if(g.position.y<floor){g.position.y=floor;l.v.set(l.v.x*.3,0,l.v.z*(g.rotation.x<=-1.5?.86:.95));if(l.v.length()<.4)l.v.set(0,0,0)}
 }
 for(const m of dust){m.position.addScaledVector(m.v,dt);m.v.multiplyScalar(1-dt*1.4);m.scale.addScalar(dt*1.7);m.material.opacity=Math.max(0,m.material.opacity-dt*.3);if(!m.material.opacity)m.visible=false}
 }}
 api.reset()
 return api
}
