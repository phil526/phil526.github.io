import * as T from 'three'
import {kit,pathing,polish,room,glazing,white,bone,steel,ink,STONE,STEEL,RAW} from './kit'
import {mist} from './mist'
import {machinery} from './vault'

// The top of the tower: a laboratory built round one secret vault, and a trap. It is dark when he
// steps out of the lift; the lights come on a bank at a time, the vault throws the chip up, and once
// he has it armour drops over the windows, guns come out of the pillars and the blast door in the far
// wall opens. The machinery is in vault.js and the fight that happens here in duel.js.
export const PLINTH=[0,-3.4]
const W=17,H=25,TOP=10,RING=6.4,BANKS=6,DEEP=2*H/BANKS
// What stands in the room was placed when it was 40 m long; both ends have moved out since.
const Z=z=>z>6?6+(z-6)*19/14:z<-9?-9+(z+9)*16/11:z
const recipe=`
 uniform float bank[${BANKS}],ring_;
 // The lights come on a bank at a time from the lift to the far wall.
 float power(float z){float q=clamp((${H.toFixed(1)}-z)/${DEEP.toFixed(4)}-.5,0.,${(BANKS-1).toFixed(1)}-.001);int i=int(q);return mix(bank[i],bank[i+1],smoothstep(.15,.85,fract(q)));}
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 vec2 c=p.xz-vec2(0.,${PLINTH[1].toFixed(1)});float far=length(c);
 // The great ring overhead, cold strips over the side aisles and light along the floor joints.
 float ring=exp(-abs(far-${RING.toFixed(1)})*.42)*(.45+.55*max(0.,n.y)+.25*max(0.,dot(n,normalize(vec3(-c.x,3.,-c.y)))));
 float pool=smoothstep(5.2,0.,far)*max(0.,n.y)*1.15;
 float on=power(p.z);
 vec3 e=vec3(.80,.95,1.05)*(ring*.62+pool)*(.55+.45*smoothstep(0.,7.,p.y+3.))*ring_;
 e+=vec3(.62,.82,1.)*strip(p,n,sign(p.x)*11.6,8.2,1.5)*.9*on;
 // A little of the city comes in at the windows whatever the lights are doing.
 e+=vec3(.16,.26,.42)*max(0.,dot(n,vec3(sign(p.x),0.,0.))*.6+.4)*exp(-(16.6-abs(p.x))*.28)*(1.-.8*alarm);
 e+=accent*strip(p,n,sign(p.x)*16.6,.5,.16)*(.15+.85*on);
 float quiet=1.-alarm*.72,beat=.55+.45*pow(max(0.,sin(clock*3.4)),2.);
 vec3 red=vec3(1.05,.075,.045)*(ring*.55+strip(p,n,sign(p.x)*11.6,8.2,1.5)*.75+.09)*beat;
 gloss=(sheen(p,r,sign(p.x)*11.6,8.2,.16)*.7*on+ring_*.35*exp(-pow((length(p.xz+r.xz/max(.08,r.y)*(9.2-p.y)-vec2(0.,${PLINTH[1].toFixed(1)}))-${RING.toFixed(1)})*1.4,2.))*step(0.,r.y))*dim*2.4*(1.-alarm*.4);
 return (e*quiet+red*alarm)*dim+vec3(.006,.008,.012);
 }`

export function buildSummit(n,f,{pane:skyPane,rainTime,sign}){
 const c=f.color,world=new T.Scene(),root=new T.Group();root.position.y=5*n;world.add(root)
 world.background=new T.Color(0x070b11);world.fog=new T.FogExp2(0x131c25,.013);const sky=new T.HemisphereLight(0xcfe4f4,0x2a3038,.42);world.add(sky)
 const over=new T.PointLight(0xe6f6ff,26,20,1.5);over.position.set(PLINTH[0],6.4,PLINTH[1]);root.add(over)
 const flank=[-1,1].map(s=>{const l=new T.PointLight(0x9fc8ee,14,17,1.6);l.position.set(s*11,5.6,6);root.add(l);return l})
 const door=new T.PointLight(0xff3a22,0,15,1.5);door.position.set(0,3.2,-H+2.2);root.add(door)
 const k=kit(root,{recipe,accent:c,dim:.62,origin:[0,5*n,0]}),{block,lamp,wall,cover,shade,screen,sticker,updates}=k,glass=glazing(root,k.walls),beacons=[]
 const dark=0x3a4149,mid=0x59636c,pale=0x9aa6ad

 // Floor: big stone slabs, light let into the joints round the plinth
 for(const [x,z,w,d] of [[-10.5,PLINTH[1],13,8],[10.5,PLINTH[1],13,8],[0,(H+PLINTH[1]+4)/2,2*W,H-PLINTH[1]-4],[0,(PLINTH[1]-4-H)/2,2*W,PLINTH[1]-4+H]])block(x,-.1,z,w,.2,d,0x6d767c,{seam:1,coat:STONE});block(0,TOP+.1,0,2*W,.2,2*H,0x14181c)
 const halo=(r,w,y,m)=>{const g=new T.Mesh(new T.RingGeometry(r-w,r+w,96),m);g.rotation.x=-Math.PI/2;g.position.set(PLINTH[0],y,PLINTH[1]);root.add(g);return g}
 const seams=new T.MeshBasicMaterial({color:c}),rings=[halo(RING,.05,.012,seams),halo(9.4,.03,.012,seams)]
 for(let i=0;i<12;i++){const a=i*Math.PI/6+Math.PI/12,l=1.0;lamp(PLINTH[0]+Math.sin(a)*5.6,.006,PLINTH[1]+Math.cos(a)*5.6,.045,.012,l,c,{ry:a})}
 // The ring of light, hung on cables
 const lit=new T.MeshBasicMaterial({color:0xe9f8ff}),hoop=new T.Mesh(new T.TorusGeometry(RING,.10,8,96),lit);hoop.rotation.x=Math.PI/2;hoop.position.set(PLINTH[0],9.1,PLINTH[1]);root.add(hoop)
 const frame=new T.Mesh(new T.TorusGeometry(RING,.24,6,96),new T.MeshStandardMaterial({color:0x2a3138,metalness:.7,roughness:.4}));frame.rotation.x=Math.PI/2;frame.position.set(PLINTH[0],9.3,PLINTH[1]);frame.scale.z=.6;root.add(frame)
 for(let i=0;i<8;i++){const a=i*Math.PI/4;block(PLINTH[0]+Math.sin(a)*RING,9.7,PLINTH[1]+Math.cos(a)*RING,.04,.8,.04,ink)}
 // Ceiling: deep beams, ducts
 for(let i=0;i<10;i++)block(0,TOP-.3,22.5-i*5,2*W,.6,.5,dark,{coat:STEEL})
 for(const s of [-1,1]){block(s*14.4,9.2,0,1.1,.8,2*H,0x2b3238,{coat:STEEL});block(s*12.9,9.3,0,.3,.3,2*H,0x6d2a20);block(s*11.6,9.22,0,.6,.18,2*H-2,ink)
  // Sides: a parapet, tall glass and the whole city behind it
  block(s*(W-.05),.55,0,.5,1.1,2*H,mid,{seam:1});lamp(s*(W-.33),1.0,0,.04,.05,2*H,c);block(s*(W-.05),9.1,0,.5,1.8,2*H,dark,{seam:1});wall(s*(W-.32),s*(W+1),0,TOP,-H,H)
  for(let i=0;i<=10;i++){const z=25-i*5;block(s*(W-.12),4.6,z,.42,7.4,.34,mid,{seam:1})}
  for(const y of [3.4,5.9])block(s*(W-.06),y,0,.12,.09,2*H,0x20262b)
  for(let i=0;i<10;i++){const g=new T.Mesh(new T.PlaneGeometry(4.8,7.2),skyPane);g.position.set(s*(W-.02),4.7,22.5-i*5);g.rotation.y=-s*Math.PI/2;g.geometry.attributes.uv.array.forEach((v,j,a)=>{if(j%2===0)a[j]=(v+(s>0?i:9-i))/10});root.add(g)}
 }
 // Two aisles of pillars, each good to stand behind
 for(const s of [-1,1])for(const z of [11.4,3.2,-10.6].map(Z)){
  block(s*8.6,TOP/2,z,1.5,TOP,1.5,mid,{seam:1});block(s*8.6,TOP/2,z,1.62,TOP,.5,dark,{coat:STEEL});wall(s*8.6-.81,s*8.6+.81,0,TOP,z-.76,z+.76);shade(s*8.6,z,2.1,2.1)
  block(s*8.6,.14,z,1.9,.28,1.9,ink,{coat:STEEL});lamp(s*8.6+s*.83,3,z,.02,4.6,.07,c);beacons.push([s*7.65,4.5,z+.45,-s*Math.PI/2,1.5])
 }
 // Server racks in the aisles, optical benches to shoot over, two control desks by the lift and, against the
 // windows, six stasis pods with nobody in them yet.
 const where={rack:[],bench:[],desk:[],pod:[],services:[],guns:[],shutters:[]},[px,pz]=PLINTH
 const racks=(x,z,d)=>{wall(x-.55,x+.55,0,2.32,z-d/2,z+d/2);shade(x,z,1.1,d);const n=Math.round(d/.62),step=d/n;block(x,1.1,z,.12,2.2,d,ink,{coat:STEEL});for(let i=0;i<n;i++)for(const f of [1,-1])where.rack.push([x+f*.55,0,z+(i+.5-n/2)*step,f>0?0:Math.PI])}
 for(const s of [-1,1]){racks(s*13.2,Z(13.4),4.96);racks(s*13.2,-7.2,5.58);racks(s*13.4,Z(-15),3.1)
  for(const [x,z,turn] of [[s*4.6,Z(8.2),0],[s*5.4,Z(-13.4),Math.PI],[s*11.6,-2.6,-s*Math.PI/2]]){const w=turn===0||turn===Math.PI?[1.3,.45]:[.45,1.3];wall(x-w[0],x+w[0],0,1.13,z-w[1],z+w[1]);shade(x,z,2*w[0],2*w[1]);where.bench.push([x,0,z,turn])}
  const dz=Z(14.6);wall(s*4.4-1.05,s*4.4+1.05,0,1.1,dz-.4,dz+.4);shade(s*4.4,dz,2.1,.8);where.desk.push([s*4.4,0,dz,0]);for(const [o,a] of [[-.66,.22],[0,0],[.66,-.22]])screen(s*4.4+o+Math.sin(a)*.012,1.42,dz-.16+Math.abs(a)*.3+.012,.60,.36,a,o?0:1,-.08)
  for(const z of [9.35,-2.1,-11.9].map(Z)){where.pod.push([s*15.6,0,z,-s*Math.PI/2]);wall(s*15.6-.6,s*15.6+.6,0,2.9,z-.6,z+.6);shade(s*15.6,z,1.5,1.5);sign(s*15.5,3.12,z,1.5,.26,'被験者  RESERVED',0x7fdcff,-s*Math.PI/2)}
  for(const z of [11.4,3.2,-10.6].map(Z)){where.services.push([s*7.80,0,z,-s*Math.PI/2]);screen(s*(7.80-.132),2.05,z-s*.02,.44,.28,-s*Math.PI/2,1);where.guns.push([s*7.80,4.02,z,-s*Math.PI/2])}
  for(let i=0;i<10;i++)where.shutters.push([s*(W-.36),1.05,22.5-i*5,-s*Math.PI/2])
 }
 for(const s of [-1,1])for(const z of [Z(13.4),-7.2])for(let j=0;j<4;j++)block(s*(13.2+(j-1.5)*.2),5.7,z+(j%2-.5)*1.4,.07,6.8,.07,[0x9a3324,0x1b2024,0x2f5a72,0x1b2024][j])
 // The strip lights over the aisles, a pair to each bank
 const tubes=new T.InstancedMesh(new T.BoxGeometry(.34,.06,DEEP-.5),new T.MeshBasicMaterial(),2*BANKS),spot=new T.Matrix4();for(let i=0;i<2*BANKS;i++){tubes.setMatrixAt(i,spot.makeTranslation((i%2?1:-1)*11.6,9.1,H-(Math.floor(i/2)+.5)*DEEP));tubes.setColorAt(i,new T.Color(0))}tubes.frustumCulled=false;root.add(tubes)
 // The vault: its collar is ankle to knee high, and what stands up out of it is in the way only while it is out
 wall(px-.95,px+.95,0,.38,pz-.95,pz+.95);const core=wall(px-.26,px+.26,0,1.35,pz-.26,pz+.26);shade(px,pz,3.4,3.4)

 // End walls. The lift stands in the near one.
 for(const s of [-1,1]){block(s*(2.7+W)/2,TOP/2,H,W-2.7,TOP,.4,mid,{seam:1});wall(s*2.7,s*W,0,TOP,H-.2,H+.2);screen(s*8.4,3.9,H-.24,5.6,2.6,Math.PI,s>0?0:1);block(s*8.4,3.9,H-.215,5.9,2.9,.03,ink);sticker('badge',s*4,2.2,H-.215,1.1,1.1,Math.PI)}
 block(0,6.85,H,5.4,6.3,.4,mid,{seam:1});wall(-2.7,2.7,3.7,TOP,H-.2,H+.2);sign(0,5.1,H-.23,4.6,.8,'金庫  VAULT 05',c,Math.PI)
 for(const s of [-1,1]){block(s*(3.1+W)/2,TOP/2,-H,W-3.1,TOP,.5,mid,{seam:1});wall(s*2.6,s*W,0,TOP,-H-.25,-H+.25);block(s*3.05,2.7,-H+.2,.9,5.4,.7,dark,{coat:STEEL});for(let i=0;i<6;i++)sticker('hazard',s*3.05,.7+i*.82,-H+.56,.42,.42);screen(s*9.8,4.4,-H+.28,6.4,3,0,s>0?1:0);block(s*9.8,4.4,-H+.26,6.8,3.3,.03,ink)}
 block(0,7.7,-H,6.2,4.6,.5,mid,{seam:1,coat:RAW});wall(-3.1,3.1,5.4,TOP,-H-.25,-H+.25);block(0,5.5,-H+.24,7,.6,.8,dark,{coat:RAW});sign(0,6.75,-H+.28,6.4,1.1,'三栄  資産零号  ASSET ZERO',0xff4a36);for(const s of [-1,1])beacons.push([s*3.9,4.3,-H+.27,0,1.5])
 // Behind the blast door: a short lit passage he walks out of
 block(0,-.05,-H-3.4,5.4,.1,6.4,0x343b41,{coat:STEEL});for(const s of [-1,1]){block(s*2.7,2.6,-H-3.4,.2,5.4,6.4,dark,{coat:STEEL});for(let i=0;i<5;i++)lamp(s*2.58,2.6,-H-1-i*1.2,.03,4.2,.07,0xff3a22)}{const roof=new T.MeshStandardMaterial({color:0x1a1e22,metalness:.3,roughness:.8}),bar=(y,z,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(5.3,h,d),roof);m.position.set(0,y,z);root.add(m)};bar(5.3,-H-3.4,.2,6.4);for(let i=0;i<4;i++)bar(5.03,-H-1.1-i*1.5,.34,.24)}
 // At its far end an armoured lift door with the Sanei mark lit through it
 block(0,2.6,-H-6.5,5.4,5.4,.2,0x15181b,{coat:RAW});for(const s of [-1,1]){block(s*1.02,2.1,-H-6.34,1.98,4.1,.14,0x343b41,{coat:RAW});lamp(s*2.12,2.1,-H-6.3,.05,4.1,.05,0xff4a30);for(let i=0;i<3;i++)block(s*1.02,.7+i*1.3,-H-6.25,1.7,.1,.06,0x20262b)}
 {const ring=new T.Mesh(new T.TorusGeometry(.62,.035,8,48),new T.MeshBasicMaterial({color:0xff5a40}));ring.position.set(0,2.5,-H-6.2);root.add(ring);const core=new T.Mesh(new T.CircleGeometry(.2,6),ring.material);core.position.copy(ring.position);root.add(core)}

 // Doors that move: the blast door parts down the middle, the side gates drop into the floor.
 const plate=(w,h)=>{const g=new T.Group(),m=new T.MeshStandardMaterial({color:0x59626a,metalness:.6,roughness:.42}),b=new T.MeshStandardMaterial({color:0x242a2f,metalness:.6,roughness:.5});const add=(x,y,z,a,q,d,t=m)=>{const o=new T.Mesh(new T.BoxGeometry(a,q,d),t);o.position.set(x,y,z);g.add(o)}
  add(0,h/2,0,w,h,.3);for(let i=0;i<4;i++)add(0,h*(.14+.24*i),.18,w-.3,.12,.1,b);for(const s of [-1,1])add(s*(w/2-.16),h/2,.19,.16,h-.2,.1,b);add(0,h*.5,.2,w*.42,h*.3,.08,b);root.add(g);return g}
 const leaves=[-1,1].map(s=>{const g=plate(2.6,5.2);g.position.set(s*1.3,0,-H+.02);return g}),main=wall(-2.6,2.6,0,5.4,-H-.2,-H+.2)
 const slits=leaves.map((g,i)=>{const m=new T.Mesh(new T.BoxGeometry(.05,4.6,.05),new T.MeshBasicMaterial({color:0xff3a22}));m.position.set(i?-1.24:1.24,2.6,.19);g.add(m);return m})
 const gates=[-1,1].map(s=>{const z=5.6,g=plate(3.4,3.2);g.position.set(s*(W-.5),0,z);g.rotation.y=-s*Math.PI/2
  block(s*(W-.42),3.5,z,.7,.6,4.4,dark,{coat:STEEL});for(const a of [-1,1])block(s*(W-.42),1.75,z+a*1.95,.7,3.5,.5,dark,{coat:STEEL});sign(s*(W-.8),3.5,z,2.6,.36,'警備  SECURITY',0xff4a36,-s*Math.PI/2);return {s,x:s*(W-1.2),z,g}})
 const fog=mist(root);const lit_=k.u;lit_.bank={value:new Array(BANKS).fill(0)};lit_.ring_={value:0};k.finish({n:5,color:c,shadeAlpha:.62});glass.finish();
 const nav=pathing(k.walls,{x0:-W-.5,x1:W+.5,z0:-H-.5,z1:H+.5,region:(x,z)=>Math.abs(x)<W-.7&&Math.abs(z)<H-.6})
 const vault=machinery(root,{at:PLINTH,recipe,u:lit_,fog,where});polish(root,2*W,2*H,1,0,0,vault.plain)
 const state={open:0,want:0,gates:0,gatesWant:0,red:0};let heat=0,wake=-1,cut=0,mean=0
 // A tube striking: two false starts, then a little too bright, then steady.
 const strike=t=>t<=0?0:t<.05?.9:t<.12?.08:t<.17?.6:t<.27?.04:1+.35*Math.exp(-(t-.27)*7)
 const STEP=.36,LAST=BANKS*STEP+.15,tint=new T.Color()
 const level=room({world,root,k,glass,nav,beacons,fog,ceiling:TOP,half:H,hall:W,entry:{x:0,z:H,kind:'main'},exits:[],plinth:PLINTH,far:-H,gates,
  // Opens the blast door (0 to 1) or the soldiers' gates.
  release(open=1){state.want=open},storm(open=1){state.gatesWant=open},shutNow(){Object.assign(state,{open:0,want:0,gates:0,gatesWant:0})},doorway:state,vault,
  // He has stepped in: bank by bank the lights strike, then the great ring over the vault.
  wakeUp(){if(wake<0)wake=0},awake:()=>wake>LAST+.45,blackout(){cut=.001},lights:()=>wake,LAST,STEP,
  inside:(x,z)=>Math.abs(x)<W-.4&&Math.abs(z)<H-.3||Math.abs(x)<2.4&&z<0&&z>-H-5.6&&state.open>.7,
  update(t,dt,eye){rainTime.value=t;fog.time.value=t;this.tick(t,dt,eye)
   // Lights
   if(wake>=0)wake+=dt;if(cut>0)cut+=dt;const out=cut>0?cut<.42?0:strike(cut-.42):1,bank=lit_.bank.value;mean=0
   for(let i=0;i<BANKS;i++){bank[i]=(wake<0?0:strike(wake-i*STEP))*out;mean+=bank[i]/BANKS;tint.setRGB(.84+.3*heat,.95-.75*heat,1-.86*heat).multiplyScalar(.02+bank[i]);tubes.setColorAt(2*i,tint);tubes.setColorAt(2*i+1,tint)}tubes.instanceColor.needsUpdate=true
   const ring=(wake<0?0:strike(wake-LAST))*out;lit_.ring_.value=ring;const y0=vault.out||vault.state==='opening'?0:-50;core.min.y=y0;core.max.y=1.35+y0
   this.vault.tick(dt,t,{power:Math.min(1.2,.5*mean+.5*ring),heat,player:eye})
   state.open=T.MathUtils.clamp(state.open+Math.sign(state.want-state.open)*dt/1.9,0,1);state.gates=T.MathUtils.clamp(state.gates+Math.sign(state.gatesWant-state.gates)*dt/.55,0,1)
   const e=state.open*state.open*(3-2*state.open);leaves.forEach((g,i)=>g.position.x=(i?1:-1)*(1.3+2.45*e));const y=state.open>.7?-50:0;main.min.y=y;main.max.y=5.4+y;for(const g of gates)g.g.position.y=-3.15*state.gates
   heat=T.MathUtils.damp(heat,this.alarmed()?1:0,2.5,dt);const beat=.55+.45*Math.max(0,Math.sin(t*3.4))**2;over.color.setRGB(.9+heat*.1,.96-.80*heat,1-.88*heat);over.intensity=26*(1-.35*heat*beat)*ring;sky.intensity=.05+(.37-.18*heat)*(.6*mean+.4*ring);if(k.lit)k.lit.color.setScalar(.22+.78*mean)
   for(const l of flank){l.color.setRGB(.62+.38*heat,.78-.62*heat,.93-.82*heat);l.intensity=14*(1+.2*heat*beat)*mean}lit.color.setRGB(.91,.97-.72*heat*beat,1-.84*heat*beat).multiplyScalar(.03+ring);seams.color.set(c).lerp(tint.set(0xff2a16),heat).multiplyScalar(.12+.88*Math.max(ring,heat));door.intensity=13*e
   slits.forEach(m=>m.material.color.setRGB(.35+heat*beat,.08,.05))
  }})
 const calm=level.calm;level.calm=()=>{if(!level.hold)calm()}
 const again=level.reset;level.reset=()=>{again.call(level);level.hold=false;level.shutNow();heat=0;wake=-1;cut=0;vault.reset()}
 return level
}
