import * as T from 'three'
import {V,glow} from './city'
import {kit,white,bone,steel,ink,STONE,STEEL,RAW,PAINT} from './kit'
import {lookOut,HEIGHT} from './panorama'

// Everything the hunter walks through between levels. A car has doors at both
// ends: he goes in at the near end, the level is changed while both are shut,
// and he walks out of the far end, so the way is always forward. The same
// car object stands in the old level and then in the new one around him.
// The two that climb run up the outside of the building, with the live city of
// panorama.js in their glass and, in the big one, in the floor.
//   service: the goods lift. main: the big corporate lift. scan: the glass
//   lobby at the front entrance. tunnel: the loading passage at the back.
const SPEC={
 service:{w:3.6,h:2.7,d:3.4,door:[2.3,2.35],accent:0xffb13c,dim:.62,ride:7.4,move:.95,sound:['serviceDoor','serviceRide']},
 main:{w:5,h:3.5,d:4.2,door:[3.1,2.9],accent:0x7fefff,dim:.5,ride:7.6,move:1.15,sound:['mainDoor','mainRide']},
 scan:{w:4.8,h:3.4,d:5,door:[3.1,2.9],accent:0xff3a2a,dim:.55,ride:1.9,move:.8,sound:['mainDoor',null]},
 tunnel:{w:4.4,h:3,d:8,door:[4.1,2.75],accent:0xffb13c,dim:.34,ride:0,move:.5,sound:[null,null]}
}
const OUT=2.7,TALL=3.7 // the opening every wall leaves for a car
const recipe=`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 float x=room.x*.28,y=room.y-.04;
 vec3 e=vec3(1.,.98,.95)*(strip(p,n,-x,y,1.05)+strip(p,n,x,y,1.05));
 e+=accent*(strip(p,n,-room.x*.5,.12,.2)+strip(p,n,room.x*.5,.12,.2));
 gloss=(sheen(p,r,-x,y,.09)+sheen(p,r,x,y,.09))*dim;
 // Outside the car the landing keeps it softly lit.
 float landing=smoothstep(.0,.2,p.z)+smoothstep(-room.z,-room.z-.2,p.z);
 e=mix(e,vec3(.5,.56,.6)*(.55+.45*n.y+.35*abs(n.z)),clamp(landing,0.,1.));
 return e*mix(.55,1.,smoothstep(0.,.5,p.y+n.y))*dim*(1.-.35*alarm*step(.5,fract(clock*7.)));
 }`
// A pane shows the city drawn for this very eye, laid over it where it falls on the screen,
// with rain running down the glass and, below the street, the wall of the shaft instead.
const paneShader=()=>new T.ShaderMaterial({uniforms:{view:{value:null},high:{value:0},t:{value:0},tilt:{value:0}},
 vertexShader:'varying vec2 v;varying vec4 at;varying vec3 own,ray;void main(){v=uv;own=(modelMatrix*vec4(position,1.)).xyz;ray=own-cameraPosition;gl_Position=at=projectionMatrix*viewMatrix*vec4(own,1.);}',
 fragmentShader:`varying vec2 v;varying vec4 at;varying vec3 own,ray;uniform sampler2D view;uniform float high,t,tilt;
 float h1(float n){return fract(sin(n*91.345)*47453.3);}
 vec2 drops(vec2 p,float k){p*=k;float c=floor(p.x*5.),s=h1(c+k);p.y+=t*(.10+.35*s)+s*9.;float id=floor(p.y),n=h1(id*7.+c*3.+k);vec2 f=vec2(fract(p.x*5.)-.5-(n-.5)*.5,fract(p.y)-.35);float d=length(f*vec2(1.,3.2));float on=step(.45,n);return vec2(f.x,f.y)*smoothstep(.16,.05,d)*on+vec2(f.x*.5,0.)*smoothstep(.05,.02,abs(f.x))*step(0.,f.y)*(1.-f.y)*on*.5;}
 void main(){
 vec2 q=at.xy/at.w*.5+.5;float wet=(1.-tilt)*smoothstep(262.,230.,high);
 vec2 n=(drops(own.zy,1.6)+drops(own.zy+4.,2.9)*.6)*wet;
 vec3 c=texture2D(view,clamp(q-n*.14,.001,.999)).rgb;c+=vec3(.05,.07,.08)*smoothstep(.02,.12,length(n));
 float graze=pow(1.-abs(normalize(ray).x),3.)*(1.-tilt);c+=vec3(.030,.040,.045)*graze;c*=mix(1.,.86,tilt);
 // Down in the shaft, before the car comes up into the open
 float y=own.y+high;if(tilt<.5&&y<1.5){float lamp_=1.-smoothstep(.0,.05,abs(fract(y*.25)-.5));vec3 w=vec3(.020,.021,.023)*(1.+.8*step(.5,fract(y*1.5)))*(.7+.6*step(.04,abs(fract(own.z*.6)-.5)))+vec3(1.,.62,.25)*lamp_*.7;c=mix(w,c,smoothstep(1.3,1.5,y));}
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})
function panelTexture(w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.g=c.getContext('2d');return t
}
// One hanging plastic strap: scuffed, bright along its rounded edges.
const strapMap=()=>{
 const c=document.createElement('canvas');c.width=64;c.height=512;const g=c.getContext('2d'),x=g.createLinearGradient(0,0,64,0)
 for(const [a,k] of [[0,'#1d1a12'],[.07,'#d9c792'],[.16,'#6d6245'],[.5,'#5a523c'],[.84,'#6a6044'],[.93,'#c4b07a'],[1,'#17140d']])x.addColorStop(a,k)
 g.fillStyle=x;g.fillRect(0,0,64,512)
 const y=g.createLinearGradient(0,0,0,512);y.addColorStop(0,'#0009');y.addColorStop(.25,'#0000');y.addColorStop(.7,'#0002');y.addColorStop(1,'#000c');g.fillStyle=y;g.fillRect(0,0,64,512)
 for(let i=0;i<70;i++){g.fillStyle=i%2?'#fff1':'#0002';g.fillRect((i*37)%60,(i*97)%512,1+i%3,8+(i*13)%60)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
const NAME=n=>n===6?'GF':n===7?'B1':'0'+n+'F'
function build(kind){
 const s=SPEC[kind],[dw,dh]=s.door,{w,h,d}=s,g=new T.Group(),main=kind==='main',service=kind==='service',scan=kind==='scan',tunnel=kind==='tunnel'
 const k=kit(g,{recipe,accent:s.accent,dim:s.dim,room:[w,h,d]}),{block,lamp,sticker}=k
 const boxes=[],box=(x0,x1,z0,z1,y1=h+.4,y0=0)=>{const b=new T.Box3();b.home=[x0,x1,y0,y1,z0,z1];boxes.push(b);return b}
 const rough=service||tunnel,skin=rough?0x8d9296:0xb7bec1,coat=tunnel?RAW:STEEL
 // Floor, roof and the frames that fill the hole in the wall at each end
 block(0,-.06,-d/2,w,.12,d,service?0x4b5054:tunnel?0x7d8180:0xcfd4d4,{coat:rough?coat:STONE,seam:!rough})
 block(0,h+.06,-d/2,w+.3,.12,d,rough?0x3a3f43:0xd4d9da,{coat:rough?STEEL:PAINT})
 for(const z of [0,-d]){
 const out=z?-1:1
 for(const e of [-1,1]){block(e*(dw/2+OUT)/2,TALL/2,z,OUT-dw/2,TALL,.3,rough?skin:white,{coat:rough?coat:PAINT,seam:true});box(Math.min(e*dw/2,e*(OUT+.1)),Math.max(e*dw/2,e*(OUT+.1)),z-.15,z+.15,TALL)}
 block(0,(dh+TALL)/2,z,dw,TALL-dh,.3,rough?skin:white,{coat:rough?coat:PAINT});box(-dw/2,dw/2,z-.15,z+.15,TALL,dh)
 for(const e of [-1,1]){block(e*(dw/2+.05),dh/2,z,.1,dh,.38,steel);if(!tunnel)lamp(e*(dw/2+.13),dh/2,z+out*.16,.035,dh,.02)}
 block(0,dh+.05,z,dw+.2,.1,.38,steel);if(!tunnel)lamp(0,dh+.14,z+out*.16,dw+.3,.035,.02)
 block(0,.006,z,dw,.014,.36,0x9aa1a4,{coat:STEEL})
 if(rough)for(const e of [-1,1])sticker('stripes',e*(dw/2+.2),.6,z+out*.16,1.1,.34,z?Math.PI:0)
 }
 // Side walls
 const panes=[],view=(q,tilt)=>{const m=paneShader();m.uniforms.tilt.value=tilt;q.material=m;g.add(q);panes.push(m);return q}
 for(const e of [-1,1]){
 const x=e*(w/2+.06),face=-e*Math.PI/2
 box(Math.min(e*w/2,e*(w/2+.3)),Math.max(e*w/2,e*(w/2+.3)),-d,0)
 const side=(z,ww,y,hh)=>{const q=view(new T.Mesh(new T.PlaneGeometry(ww,hh)),0);q.position.set(e*(w/2+.12),y,z);q.rotation.y=face}
 if(main||scan){
 // Glass from the floor to the roof; the front lobby keeps its steel up to the handrail
 if(main)block(x,.09,-d/2,.12,.18,d,0xa9b1b4,{coat:STEEL});else block(x,.42,-d/2,.12,.84,d,0xa9b1b4,{coat:STEEL,seam:true});block(x,h-.16,-d/2,.12,.32,d,white)
 for(let i=0;i<=(main?2:3);i++)block(x,h/2,-.15-(d-.3)*i/(main?2:3),.13,h,main?.06:.09,steel)
 if(main)side(-d/2,d-.2,(h-.14)/2,h-.50)
 else{const q=new T.Mesh(new T.PlaneGeometry(d-.2,h-1.16),new T.MeshBasicMaterial({color:0x0b1a20}));q.position.set(e*(w/2+.1),(h+.5)/2,-d/2);q.rotation.y=face;g.add(q)}
 block(e*(w/2-.09),.96,-d/2,.05,.05,d-.5,0xd7dcde,{coat:STEEL});for(const z of [-.7,-d/2,-d+.7])block(e*(w/2-.05),.93,z,.1,.04,.04,steel)
 lamp(e*(w/2-.012),.06,-d/2,.02,.03,d-.2);lamp(e*(w/2-.02),h-.33,-d/2,.02,.025,d-.2,0xeafcff)
 }else if(service){
 // Battered steel round an open cage: bars and mesh between him and the drop
 for(const [z0,z1] of [[0,-d*.15],[-d*.85,-d]])block(x,h/2,(z0+z1)/2,.12,h,z0-z1,skin,{coat:STEEL,seam:true})
 block(x,.26,-d/2,.12,.52,d*.7,skin,{coat:STEEL});block(x,h-.13,-d/2,.12,.26,d*.7,skin,{coat:STEEL});side(-d/2,d*.7,(h+.26)/2,h-.78)
 for(let i=1;i<7;i++)block(e*(w/2+.03),(h+.26)/2,-d*(.15+.1*i),.022,h-.78,.022,ink);for(const y of [1.42,2.0])block(e*(w/2+.03),y,-d/2,.03,.035,d*.7,0x6b5a3c)
 for(const y of [.34,.98]){block(e*(w/2-.05),y,-d/2,.09,.16,d-.24,0x6b5a3c,{coat:RAW});for(let i=0;i<4;i++)block(e*(w/2-.1),y,-.5-i*.8,.02,.05,.05,0x9aa1a4)}
 for(let i=0;i<3;i++)block(e*(w/2-.05-i*.06),h-.12,-d/2,.05,.05,d,i?0x9a3324:0xb9c0c2)
 sticker('drip',e*(w/2-.004),h-.8,-d*.8,.9,1.3,face);sticker('drip',e*(w/2-.004),h-.8,-d*.2,.9,1.3,face);sticker(e>0?'hazard':'code',e*(w/2-.006),1.62,-d*.82,.38,.38,face)
 }else{
 block(x,h/2,-d/2,.12,h,d,0x9b9f9e,{coat:RAW,seam:true})
 for(let i=0;i<4;i++){block(e*(w/2-.04),h-.3-i*.09,-d/2,.07,.06,d,[0x9a3324,0xb9c0c2,0xc8a03a,steel][i]);sticker('drip',e*(w/2-.004),h-1.2,-1-i*2,1.6,1.7,face)}
 sticker('stripes',e*(w/2-.004),.5,-d/2,1.6,.4,face);sticker(e>0?'keep':'floor1',e*(w/2-.006),1.55,-d*.3,.8,.8,face)
 for(let i=0;i<3;i++){block(e*(w/2-.1),1.05,-1.4-i*2.6,.16,.05,.05,steel);block(e*(w/2-.17),.75,-1.4-i*2.6,.05,.7,.05,0xe0a91c,{coat:PAINT})}
 }
 }
 // Ceiling lights
 if(tunnel)for(let i=0;i<3;i++){const z=-1.4-i*2.6;block(0,h-.05,z,1.5,.1,.24,steel);lamp(0,h-.11,z,1.3,.02,.12,i===1?0xffd9a0:0xfff0d8);glow(g,0,h-.2,z,2.6,1,0xffc37a).material.opacity=.3}
 else if(service)for(const e of [-1,1]){lamp(e*w*.28,h-.03,-d/2,.14,.05,d-.8,0xfff2da);for(let i=0;i<9;i++)block(e*w*.28,h-.07,-.6-i*.28,.22,.015,.02,ink)}
 else{for(const e of [-1,1])lamp(e*w*.28,h-.01,-d/2,.09,.03,d-.7,0xf6fdff);for(const z of [-.35,-d+.35])lamp(0,h-.01,z,w*.56,.03,.09,0xf6fdff);block(0,h-.03,-d/2,w*.42,.05,d-1.3,0x23282c)}
 if(service){sticker('grille',0,.004,-d/2,1.6,1.6,0,true,0xb0b0b0);sticker('stripes',0,.005,-.35,2.2,.4,0,true);sticker('stripes',0,.005,-d+.35,2.2,.4,0,true)}
 if(main){// A sheet of glass in the middle of the floor, straight down
 const fw=2.7,fd=d-1.5;view(new T.Mesh(new T.PlaneGeometry(fw,fd).rotateX(-Math.PI/2)),1).position.set(0,.006,-d/2);for(const e of [-1,1]){block(e*fw/2,.006,-d/2,.07,.02,fd+.07,steel);block(0,.006,-d/2+e*fd/2,fw,.02,.07,steel);lamp(e*(fw/2+.07),.004,-d/2,.02,.008,fd)}for(const k of [-1,1])block(k*fw/6,.006,-d/2,.035,.016,fd,steel)}
 if(tunnel){sticker('stripes',0,.005,-1,3.8,.5,0,true);for(let i=0;i<3;i++)sticker('arrow',0,.006,-2.4-i*1.7,.9,1.1,0,true,0xc9a33a)}
 // Scanner hoops of the front lobby
 let hoop
 if(scan){
 hoop=new T.Group();g.add(hoop);const hk=kit(hoop,{material:k.material,accent:s.accent})
 for(const e of [-1,1]){hk.block(e*1.95,1.35,0,.14,2.7,.22,ink);hk.lamp(e*1.87,1.35,0,.02,2.5,.05)}
 hk.block(0,2.72,0,4.04,.14,.22,ink);hk.lamp(0,2.64,0,3.7,.02,.05);hk.finish()
 const sheet=new T.Mesh(new T.PlaneGeometry(3.7,2.6),new T.MeshBasicMaterial({color:0xff3a24,transparent:true,opacity:.0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));sheet.position.y=1.35;hoop.add(sheet);hoop.sheet=sheet
 for(const z of [-.9,-d+.9]){sticker('floor1',0,.004,z,1.1,1.1,0,true,0x5a6266)}
 }
 k.finish()
 // Doors: two leaves at each end that slide into the walls
 const ends=[0,-d].map((z,i)=>{
 const out=i?-1:1,leaves=[],end={z,open:0,want:0,leaves,box:box(-dw/2,dw/2,z-.09,z+.09,dh)}
 if(tunnel){
 // Heavy plastic strips; they swing aside as he pushes through.
 const strips=new T.InstancedMesh(new T.BoxGeometry(.3,dh,.012).translate(0,-dh/2,0),new T.MeshBasicMaterial({map:strapMap(),transparent:true,opacity:.9,side:T.DoubleSide}),16)
 strips.frustumCulled=false;g.add(strips);end.strips=strips;return end
 }
 for(const e of [-1,1]){
 const leaf=new T.Group();leaf.position.z=z;g.add(leaf);leaves.push([leaf,e])
 const q=kit(leaf,{material:k.material,accent:s.accent}),face=out>0?0:Math.PI
 if(scan){q.block(0,dh/2,0,dw/2-.02,.12,.08,steel);q.block(0,.1,0,dw/2-.02,.2,.08,steel);q.block(0,dh-.08,0,dw/2-.02,.16,.08,steel);for(const a of [-1,1])q.block(a*(dw/4-.05),dh/2,0,.08,dh,.08,steel)
 const pane=new T.Mesh(new T.PlaneGeometry(dw/2-.12,dh-.3),new T.MeshBasicMaterial({color:0x10222a,transparent:true,opacity:.82,side:T.DoubleSide}));pane.position.y=dh/2;leaf.add(pane);q.lamp(-e*(dw/4-.02),dh/2,0,.02,dh-.4,.09)}
 else{
 q.block(0,dh/2,0,dw/2-.012,dh,.08,service?0x7c7f80:0xc3cacd,{coat:STEEL})
 for(const f of [-1,1]){
 if(main){q.block(e*.12,dh/2,f*.045,.5,dh-.3,.012,0x9aa3a7,{coat:STEEL});q.lamp(-e*(dw/4-.05),dh/2,f*.045,.016,dh-.2,.006);q.sticker('badge',-e*.0+e*.12,1.72,f*.056,.5,.5,f>0?0:Math.PI)}
 else{for(let i=0;i<5;i++)q.block(0,.3+i*.46,f*.045,dw/2-.1,.07,.014,0x595d5f,{coat:STEEL});q.sticker('stripes',0,.98,f*.056,dw/2-.05,.34,f>0?0:Math.PI);q.sticker('drip',0,dh-.7,f*.054,.9,1.2,f>0?0:Math.PI)}
 }
 q.block(-e*(dw/4-.01),dh/2,0,.02,dh,.1,ink)
 }
 q.finish()
 }
 return end
 })
 // Buttons beside the far doors, and the floor shown above them
 const board=panelTexture(192,384),sign_=panelTexture(384,96),px=-(dw/2+(main?.42:.36)),pz=-d+.17
 const car={kind,spec:s,g,k,boxes,ends,panes,hoop,state:'done',t:0,light:0,high:HEIGHT[1],x:0,z:0,panel:new V(px,1.28,pz)}
 if(main||service){
 const face=new T.Mesh(new T.PlaneGeometry(.3,.6),new T.MeshBasicMaterial({map:board}));face.position.set(px,1.28,pz+.036);g.add(face)
 const frame=new T.Mesh(new T.BoxGeometry(.36,.66,.05),new T.MeshStandardMaterial({color:main?0xb9c2c6:0x5a4a20,metalness:.6,roughness:.35}));frame.position.set(px,1.28,pz+.008);g.add(frame)
 car.halo=glow(g,px,1.4,pz+.1,.5,.5,s.accent);car.halo.material.opacity=0
 }
 if(!tunnel){
 for(const [z,ry] of [[-d+.17,0],[.17,0],[-d-.17,Math.PI]]){const q=new T.Mesh(new T.PlaneGeometry(1.24,.31),new T.MeshBasicMaterial({map:sign_}));q.position.set(0,dh+.34,z);q.rotation.y=ry;g.add(q)}
 }
 car.draw=(to,from,lit)=>{
 const a=board.g,c='#'+s.accent.toString(16).padStart(6,'0')
 a.fillStyle=main?'#0b1418':'#1a1508';a.fillRect(0,0,192,384)
 a.textAlign='center';a.textBaseline='middle';a.fillStyle=c;a.font='bold 30px monospace';a.fillText(main?'SANEI':'搬送機',96,28)
 const list=[5,4,3,2,1,from===7?7:6]
 list.forEach((n,i)=>{
 const x=i%2?138:54,y=92+Math.floor(i/2)*82,on=n===to
 a.beginPath();a.arc(x,y,33,0,7);a.fillStyle=on&&lit?c:'#05090b';a.fill();a.lineWidth=on?7:3;a.strokeStyle=on?c:'#55666c';a.stroke()
 a.fillStyle=on&&lit?'#05090b':on?'#fff':'#7d9096';a.font='bold 25px monospace';a.fillText(NAME(n),x,y+1)
 })
 a.fillStyle='#8a2a1c';a.fillRect(40,330,112,30);a.fillStyle='#ffd9c8';a.font='bold 18px monospace';a.fillText('非常停止',96,346);board.needsUpdate=true
 }
 car.sign=(text,color)=>{
 if(car.said===text)return;car.said=text
 const a=sign_.g,c='#'+(color??s.accent).toString(16).padStart(6,'0')
 a.fillStyle='#04090c';a.fillRect(0,0,384,96);a.strokeStyle=c;a.lineWidth=4;a.strokeRect(4,4,376,88)
 a.fillStyle=c;a.font='bold 50px monospace';a.textAlign='center';a.textBaseline='middle';a.fillText(text,192,51,360);sign_.needsUpdate=true
 }
 slide(car,0)
 return car
}
const pool={}
const spare=(kind,not)=>{const list=pool[kind]??(pool[kind]=[]);let c=list.find(o=>o!==not);if(!c)list.push(c=build(kind));return c}
export const cars=[]
// Stand a car in a level with its near face at x, z.
function stand(c,level,x,z){
 if(c.level)for(const b of c.boxes){const i=c.level.walls.indexOf(b);if(i>=0)c.level.walls.splice(i,1)}
 c.level=level;c.x=x;c.z=z;level.root.add(c.g);c.g.position.set(x,0,z)
 c.k.u.origin.value.set(x,level.root.position.y,z)
 for(const b of c.boxes){const [x0,x1,y0,y1,z0,z1]=b.home;b.min.set(x+x0,y0,z+z0);b.max.set(x+x1,y1,z+z1);level.walls.push(b)}
 level.changed?.()
}
// Move the leaves to where the doors have got to, and open or shut the way.
function slide(c,dt,p){
 const dw=c.spec.door[0]
 for(const e of c.ends){
 e.open=T.MathUtils.clamp(e.open+Math.sign(e.want-e.open)*Math.min(Math.abs(e.want-e.open),dt/c.spec.move),0,1)
 const k=e.open*e.open*(3-2*e.open)
 for(const [leaf,s] of e.leaves)leaf.position.x=s*(dw/4+k*(dw/2-.04))
 const [,,y0,y1]=e.box.home;const y=e.open>.6?-50:0;e.box.min.y=y0+y;e.box.max.y=y1+y
 if(e.strips){
 const o=slide.o??(slide.o=new T.Object3D()),wide=dw/16
 for(let i=0;i<16;i++){
 const x=(i-7.5)*wide,far=p?Math.hypot(p.x-c.x-x,(p.z-c.z-e.z)*.8):9,push=Math.max(0,1-far/.95)
 o.position.set(x,c.spec.door[1],e.z);o.rotation.set((p&&p.z-c.z>e.z?-1:1)*push*1.15+.012*Math.sin(slide.t*1.7+i*2.1),0,0);o.updateMatrix();e.strips.setMatrixAt(i,o.matrix)
 }
 e.strips.instanceMatrix.needsUpdate=true
 }
 }
}
slide.t=0
// Called as a level is entered. car: the one he is riding, if any.
export function place(level,n,car=null){
 cars.length=0
 const {entry,exits=[]}=level
 if(entry){
 const c=car??spare(entry.kind||'main')
 stand(c,level,entry.x,entry.z+c.spec.d);cars.push(c)
 if(!car){c.state='done';c.ends.forEach(e=>e.want=e.open=0);slide(c,0)}
 c.arrive=true;c.to=n;if(!car){c.from=n===1?6:n-1;c.high=HEIGHT[n]??0}
 }
 for(const e of exits){
 const c=spare(e.kind,cars[0])
 stand(c,level,e.x,e.z);cars.push(c);c.state='wait';c.t=0;c.to=e.to;c.arrive=false;c.light=0
 c.ends.forEach(q=>q.want=q.open=0);if(e.kind==='tunnel')c.ends[0].open=c.ends[0].want=1
 slide(c,0);c.from=n;c.high=HEIGHT[n]??0;c.draw(e.to,n,false);c.sign(e.kind==='scan'?'入口  ENTRY':'▲  '+NAME(e.to))
 }
}
// Start a level inside the car that brought him, doors about to open.
export function ridden(){const c=cars.find(c=>c.arrive);c.state='ride';c.t=c.spec.ride-.7;c.loaded=true;c.draw(c.to,c.to,true);return c}
export const within=(x,z)=>cars.some(c=>Math.abs(x-c.x)<c.spec.w/2&&z<c.z+.55&&z>c.z-c.spec.d-.55)
export const inCar=p=>cars.find(c=>Math.abs(p.x-c.x)<c.spec.w/2&&p.z<c.z-.1&&p.z>c.z-c.spec.d+.1)
// What the rest of the game needs to know this frame.
export const lift={busy:false,press:0,stow:0,shake:0,prompt:'',facing:null,grab:null}
// act: the use button went down. ctx: {load(to,car), sound(key,at,gain), opened(car), shut(), scanned()}
export function tickLifts(dt,p,act,ctx){
 slide.t+=dt;lift.prompt='';lift.busy=false;lift.facing=lift.grab=null;let away=0;lift.shake=T.MathUtils.damp(lift.shake,0,5,dt);lift.press=0
 for(const c of [...cars]){
 const s=c.spec,d=s.d,dz=p.z-c.z,dx=p.x-c.x,inside=Math.abs(dx)<s.w/2&&dz<-.1&&dz>-d+.1,deep=inside&&dz<-1.05,[near,far]=c.ends
 const say=(k,gain=.9)=>{if(s.sound[k])ctx.sound(s.sound[k],{x:c.x,z:c.z-(k?d/2:c.state==='wait'?0:d)},gain,k?.72:1)}
 c.t+=dt
 if(c.state==='wait'){
 if(c.kind==='tunnel'){
 if(inside&&dz<-d*.52){ctx.load(c.to,c);near.want=near.open=0;far.want=far.open=1;c.state='leave';return}
 }else{
 const by=!c.level.sealed?.()&&Math.abs(dx)<4&&dz<6.2&&dz>-d
 if(by&&!near.want){near.want=1;say(0)}
 if(!by&&near.want&&dz>8){near.want=0;say(0)}
 if(deep&&near.open>.9){
 if(c.kind==='scan'){c.state='shut';c.t=0;near.want=0;say(0);ctx.shut?.(c)}
 else{lift.prompt='Press '+NAME(c.to);if(act){c.state='press';c.t=0}}
 }
 }
 }else if(c.state==='press'){
 // He steps up to the buttons and pushes one.
 lift.busy=true;lift.press=Math.min(1,c.t/1.05)
 const k=1-Math.exp(-dt*7);p.x+=(c.x+c.panel.x+.3-p.x)*k;p.z+=(c.z+c.panel.z+.74-p.z)*k
 lift.facing=[c.x+c.panel.x+.1,1.36,c.z+c.panel.z]
 if(!c.light&&c.t>.5){c.light=1;c.draw(c.to,c.from,true);ctx.sound('liftButton',{x:c.x+c.panel.x,z:c.z+c.panel.z},.9)}
 if(c.t>1.05){c.state='shut';c.t=0;near.want=0;say(0);ctx.shut?.(c)}
 }else if(c.state==='shut'){
 // He steps back to the middle and turns to the glass; from then on he can look where he likes.
 if(c.kind!=='scan'){
 lift.busy=c.t<1.1
 if(c.t<1.1){const k=1-Math.exp(-dt*3.6);p.x+=(c.x-.35-p.x)*k;p.z+=(c.z-d*.52-p.z)*k;lift.facing=[c.x+4,1.42,c.z-d*.52-.75]}away=1

 }
 if(near.open<=0&&c.t>s.move){c.state='ride';c.t=0;c.loaded=false;say(1);if(c.kind==='scan')ctx.scanned?.(c)}
 }else if(c.state==='ride'){
 const u=c.t/s.ride,ease=Math.min(1,u*5,(1-u)*4)
 if(c.kind!=='scan'){// The climb itself, and at the end of it his eyes go back to the doors
 const a=HEIGHT[c.from]??0,b=HEIGHT[c.to]??0,k=Math.min(1,u*1.04);c.high=a+(b-a)*k*k*(3-2*k);away=u<.84?1:0;if(u>.86)lift.facing=[c.x,1.55,c.z-d-3]}
 lift.shake=c.kind==='service'?.9*ease:c.kind==='main'?.22*ease:0
 if(!c.loaded&&c.t>.3){c.loaded=true;ctx.load(c.to,c);return}
 if(c.kind!=='scan')c.sign(u<.62?'▲  ▲  ▲':'▲  '+NAME(c.to))
 if(u>=1){c.state='open';c.t=0;far.want=1;say(0);ctx.opened?.(c)}
 }else if(c.state==='open'){if(far.open>=1)c.state='leave'}
 else if(c.state==='leave'&&dz<-d-1.6&&(c.kind==='tunnel'||!inside)){c.state='done';far.want=0;if(c.kind!=='tunnel')say(0,.5)}
 if(c.hoop){
 const run=c.state==='ride'?Math.min(1,c.t/s.ride):c.state==='shut'?0:c.state==='wait'?0:1,go=c.state==='ride'||c.state==='shut'
 c.hoop.position.z=-d*.5+(go?Math.cos(run*Math.PI*2)*(d*.5-.9)*(c.state==='ride'?1:0):0);c.hoop.sheet.material.opacity=c.state==='ride'?.22+.1*Math.sin(slide.t*40):0
 }
 c.k.u.clock.value=slide.t
 if(c.halo)c.halo.material.opacity=T.MathUtils.damp(c.halo.material.opacity,c.light&&c.state!=='done'?.7:0,8,dt)
 slide(c,dt,p)
 }
 lift.stow=T.MathUtils.damp(lift.stow,away,away?5:8,dt)
}
// Builds the city and its shaders behind a cut, so that no doors open on a stutter.
export function survey(renderer,cam){if(!survey.done){survey.done=true;lookOut(renderer,cam,0,0,120,0)}}
// Draws the view from whichever car has its glass in sight, just before the frame itself.
export function outlook(renderer,cam,p){
 const c=cars.find(c=>c.panes.length&&(Math.abs(p.x-c.x)<c.spec.w/2&&p.z<c.z+.2&&p.z>c.z-c.spec.d-.2||Math.abs(p.x-c.x)<9&&(p.z>c.z?c.ends[0].open>0&&p.z<c.z+22:c.ends[1].open>0&&p.z>c.z-c.spec.d-14)))
 if(!c)return
 const map=lookOut(renderer,cam,c.x,c.z-c.spec.d/2,c.high,slide.t,c.level.root.position.y);for(const m of c.panes){m.uniforms.view.value=map;m.uniforms.high.value=c.high-c.level.root.position.y;m.uniforms.t.value=slide.t}
}
