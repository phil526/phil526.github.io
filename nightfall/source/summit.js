import * as T from 'three'
import {glow} from './city'
import {kit,pathing,polish,room,glazing,white,bone,steel,ink,STONE,STEEL,RAW} from './kit'
import {mist} from './mist'

// The top of the tower: one tall dark hall behind glass, a ring of light over the chip on its
// plinth, servers and pillars to fight round, and a blast door in the far wall that nobody has
// opened yet. The fight that happens here is in duel.js.
export const PLINTH=[0,-3.4]
const W=17,H=20,TOP=10,RING=6.4
const recipe=`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 vec2 c=p.xz-vec2(0.,${PLINTH[1].toFixed(1)});float far=length(c);
 // The great ring overhead, cold strips over the side aisles and light along the floor joints.
 float ring=exp(-abs(far-${RING.toFixed(1)})*.42)*(.45+.55*max(0.,n.y)+.25*max(0.,dot(n,normalize(vec3(-c.x,3.,-c.y)))));
 float pool=smoothstep(5.2,0.,far)*max(0.,n.y)*1.15;
 vec3 e=vec3(.80,.95,1.05)*(ring*.62+pool)*(.55+.45*smoothstep(0.,7.,p.y+3.));
 e+=vec3(.55,.78,1.)*strip(p,n,sign(p.x)*11.6,8.2,1.5)*.8;
 e+=accent*strip(p,n,sign(p.x)*16.6,.5,.16);
 float quiet=1.-alarm*.72,beat=.55+.45*pow(max(0.,sin(clock*3.4)),2.);
 vec3 red=vec3(1.05,.075,.045)*(ring*.55+strip(p,n,sign(p.x)*11.6,8.2,1.5)*.75+.09)*beat;
 gloss=(sheen(p,r,sign(p.x)*11.6,8.2,.16)*.7+.35*exp(-pow((length(p.xz+r.xz/max(.08,r.y)*(9.2-p.y)-vec2(0.,${PLINTH[1].toFixed(1)}))-${RING.toFixed(1)})*1.4,2.))*step(0.,r.y))*dim*2.4*(1.-alarm*.4);
 return (e*quiet+red*alarm)*dim+vec3(.010,.013,.018);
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
 block(0,-.1,0,2*W,.2,2*H,0x6d767c,{seam:1,coat:STONE});block(0,TOP+.1,0,2*W,.2,2*H,0x14181c)
 const halo=(r,w,y,m)=>{const g=new T.Mesh(new T.RingGeometry(r-w,r+w,96),m);g.rotation.x=-Math.PI/2;g.position.set(PLINTH[0],y,PLINTH[1]);root.add(g);return g}
 const seams=new T.MeshBasicMaterial({color:c}),rings=[halo(3.1,.035,.012,seams),halo(RING,.05,.012,seams),halo(9.4,.03,.012,seams)]
 for(let i=0;i<12;i++){const a=i*Math.PI/6,l=2.6;lamp(PLINTH[0]+Math.sin(a)*4.75,.006,PLINTH[1]+Math.cos(a)*4.75,.045,.012,l,c,{ry:a})}
 // The ring of light, hung on cables
 const lit=new T.MeshBasicMaterial({color:0xe9f8ff}),hoop=new T.Mesh(new T.TorusGeometry(RING,.10,8,96),lit);hoop.rotation.x=Math.PI/2;hoop.position.set(PLINTH[0],9.1,PLINTH[1]);root.add(hoop)
 const frame=new T.Mesh(new T.TorusGeometry(RING,.24,6,96),new T.MeshStandardMaterial({color:0x2a3138,metalness:.7,roughness:.4}));frame.rotation.x=Math.PI/2;frame.position.set(PLINTH[0],9.3,PLINTH[1]);frame.scale.z=.6;root.add(frame)
 for(let i=0;i<8;i++){const a=i*Math.PI/4;block(PLINTH[0]+Math.sin(a)*RING,9.7,PLINTH[1]+Math.cos(a)*RING,.04,.8,.04,ink)}
 // Ceiling: deep beams, ducts
 for(let i=0;i<8;i++)block(0,TOP-.3,17.5-i*5,2*W,.6,.5,dark,{coat:STEEL})
 for(const s of [-1,1]){block(s*14.4,9.2,0,1.1,.8,2*H,0x2b3238,{coat:STEEL});block(s*12.9,9.3,0,.3,.3,2*H,0x6d2a20);lamp(s*11.6,9.1,0,.34,.06,2*H-3,0xd6f1ff);block(s*11.6,9.22,0,.6,.18,2*H-2,ink)
  // Sides: a parapet, tall glass and the whole city behind it
  block(s*(W-.05),.55,0,.5,1.1,2*H,mid,{seam:1});lamp(s*(W-.33),1.0,0,.04,.05,2*H,c);block(s*(W-.05),9.1,0,.5,1.8,2*H,dark,{seam:1});wall(s*(W-.32),s*(W+1),0,TOP,-H,H)
  for(let i=0;i<=8;i++){const z=20-i*5;block(s*(W-.12),4.6,z,.42,7.4,.34,mid,{seam:1})}
  for(const y of [3.4,5.9])block(s*(W-.06),y,0,.12,.09,2*H,0x20262b)
  for(let i=0;i<8;i++){const g=new T.Mesh(new T.PlaneGeometry(4.8,7.2),skyPane);g.position.set(s*(W-.02),4.7,17.5-i*5);g.rotation.y=-s*Math.PI/2;g.geometry.attributes.uv.array.forEach((v,j,a)=>{if(j%2===0)a[j]=(v+(s>0?i:7-i))/8});root.add(g)}
 }
 // Two aisles of pillars, each good to stand behind
 for(const s of [-1,1])for(const z of [11.4,3.2,-10.6]){
  block(s*8.6,TOP/2,z,1.5,TOP,1.5,mid,{seam:1});block(s*8.6,TOP/2,z,1.62,TOP,.5,dark,{coat:STEEL});wall(s*8.6-.81,s*8.6+.81,0,TOP,z-.76,z+.76);shade(s*8.6,z,2.1,2.1)
  block(s*8.6,.14,z,1.9,.28,1.9,ink,{coat:STEEL});for(const a of [-1,1])lamp(s*8.6+a*.83,3,z,.02,4.6,.07,c);sticker('stripes',s*8.6-s*.82,.55,z,1.1,.32,-s*Math.PI/2);sticker('code',s*8.6-s*.82,1.8,z,.36,.36,-s*Math.PI/2);beacons.push([s*8.6-s*.86,3.4,z+.5])
 }
 // Server stacks: tall ones in the aisles, chest-high ones to shoot over
 const stack=(x,z,w,d,h,turn=0)=>{cover(x,z,w,d,h,0x1e2429,{coat:STEEL});const face=turn?[[0,1],[0,-1]]:[[1,0],[-1,0]];block(x,h+.03,z,w+.06,.06,d+.06,mid,{coat:STEEL})
  for(const [a,b] of face){const L=turn?w:d,at=a?w/2:d/2,m=Math.floor(L/.62);for(let i=0;i<m;i++){const o=(i-(m-1)/2)*(L/m);block(x+a*(at+.012)+(turn?o:0),h/2,z+b*(at+.012)+(turn?0:o),turn?L/m-.07:.02,h-.16,turn?.02:L/m-.07,ink,{coat:STEEL})
   for(let j=0;j<Math.floor(h/.17)-1;j++){const y=.18+j*.17,v=Math.sin(i*12.9+j*78.2+x*3+z)*43758.5%1;lamp(x+a*(at+.026)+(turn?o-.13:0),y,z+b*(at+.026)+(turn?0:o-.13),turn?.05:.01,.022,turn?.01:.05,Math.abs(v)>.72?0xff5a3a:Math.abs(v)>.3?c:0x1d5a50);if(Math.abs(v)>.45)lamp(x+a*(at+.026)+(turn?o+.04:0),y,z+b*(at+.026)+(turn?0:o+.04),turn?.14:.01,.010,turn?.01:.14,0x2a6f8f)}}}}
 for(const s of [-1,1]){stack(s*13.2,13.4,1.1,5,2.3);stack(s*13.2,-7.2,1.1,5.4,2.3);stack(s*13.4,-15,1.1,3,2.3);stack(s*4.6,8.2,2.6,.9,1.12,1);stack(s*5.4,-13.4,2.6,.9,1.12,1);stack(s*11.6,-2.6,.9,2.2,1.12)}
 for(const s of [-1,1])for(const z of [13.4,-7.2])for(let j=0;j<4;j++)block(s*(13.2+(j-1.5)*.2),5.7,z+(j%2-.5)*1.4,.07,6.8,.07,[0x9a3324,0x1b2024,0x2f5a72,0x1b2024][j])
 // Consoles by the lift
 for(const s of [-1,1]){cover(s*4.4,14.6,2.1,.8,1.05,dark,{coat:STEEL});block(s*4.4,1.09,14.6,2.2,.07,.95,pale,{coat:STEEL});for(const a of [-.55,.55]){block(s*4.4+a,1.47,14.42,.86,.54,.05,ink);screen(s*4.4+a,1.47,14.455,.8,.48,0,a>0?1:0)}}
 // The plinth: three steps of dark steel, a glass case and a beam from above
 const [px,pz]=PLINTH
 for(let i=0;i<3;i++){const m=new T.Mesh(new T.CylinderGeometry(1.55-i*.36,1.62-i*.36,.13,8),new T.MeshStandardMaterial({color:[0x31383f,0x3d464e,0x4b565f][i],metalness:.65,roughness:.38}));m.position.set(px,.065+i*.13,pz);m.rotation.y=Math.PI/8;root.add(m)}
 block(px,.86,pz,.42,.98,.42,0x2a3036,{coat:STEEL});for(const s of [-1,1]){lamp(px+s*.215,.9,pz,.012,.8,.06,c);lamp(px,.9,pz+s*.215,.06,.8,.012,c)}block(px,1.36,pz,.56,.05,.56,pale,{coat:STEEL});wall(px-.34,px+.34,0,1.2,pz-.34,pz+.34);shade(px,pz,2.6,2.6)
 const beam=new T.Mesh(new T.CylinderGeometry(.42,1.3,7.6,28,1,true),new T.ShaderMaterial({uniforms:{k:{value:.1}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,vertexShader:'varying vec2 q;varying vec3 n,e;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);e=-m.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*m;}',fragmentShader:'uniform float k;varying vec2 q;varying vec3 n,e;void main(){float s=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(vec3(.62,.95,1.)*k*smoothstep(0.,.45,q.y)*(.35+.65*q.y)*s*s*2.2,1.);}'}));beam.position.set(px,5.2,pz);root.add(beam)
 const aura=glow(root,px,1.62,pz,2.4,2.4,c);aura.material.opacity=.42

 // End walls. The lift stands in the near one.
 for(const s of [-1,1]){block(s*(2.7+W)/2,TOP/2,H,W-2.7,TOP,.4,mid,{seam:1});wall(s*2.7,s*W,0,TOP,H-.2,H+.2);screen(s*8.4,3.9,H-.24,5.6,2.6,Math.PI,s>0?0:1);block(s*8.4,3.9,H-.215,5.9,2.9,.03,ink);sticker('badge',s*4,2.2,H-.215,1.1,1.1,Math.PI)}
 block(0,6.85,H,5.4,6.3,.4,mid,{seam:1});wall(-2.7,2.7,3.7,TOP,H-.2,H+.2);sign(0,5.1,H-.23,4.6,.8,'金庫  VAULT 05',c,Math.PI)
 for(const s of [-1,1]){block(s*(3.1+W)/2,TOP/2,-H,W-3.1,TOP,.5,mid,{seam:1});wall(s*2.6,s*W,0,TOP,-H-.25,-H+.25);block(s*3.05,2.7,-H+.2,.9,5.4,.7,dark,{coat:STEEL});for(let i=0;i<6;i++)sticker('hazard',s*3.05,.7+i*.82,-H+.56,.42,.42);screen(s*9.8,4.4,-H+.28,6.4,3,0,s>0?1:0);block(s*9.8,4.4,-H+.26,6.8,3.3,.03,ink)}
 block(0,7.7,-H,6.2,4.6,.5,mid,{seam:1,coat:RAW});wall(-3.1,3.1,5.4,TOP,-H-.25,-H+.25);block(0,5.5,-H+.24,7,.6,.8,dark,{coat:RAW});sign(0,6.75,-H+.28,6.4,1.1,'三栄  資産零号  ASSET ZERO',0xff4a36);for(const s of [-1,1])beacons.push([s*2.3,5.6,-H+.7])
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
 const fog=mist(root);k.finish({n:5,color:c,shadeAlpha:.62});glass.finish();polish(root,2*W,2*H,1)
 const nav=pathing(k.walls,{x0:-W-.5,x1:W+.5,z0:-H-.5,z1:H+.5,region:(x,z)=>Math.abs(x)<W-.7&&Math.abs(z)<H-.6})
 const state={open:0,want:0,gates:0,gatesWant:0,red:0};let heat=0
 const level=room({world,root,k,glass,nav,beacons,fog,ceiling:TOP,half:H,hall:W,entry:{x:0,z:H,kind:'main'},exits:[],plinth:PLINTH,far:-H,gates,
  // Opens the blast door (0 to 1) or the soldiers' gates.
  release(open=1){state.want=open},storm(open=1){state.gatesWant=open},shutNow(){Object.assign(state,{open:0,want:0,gates:0,gatesWant:0})},doorway:state,
  inside:(x,z)=>Math.abs(x)<W-.4&&Math.abs(z)<H-.3||Math.abs(x)<2.4&&z<0&&z>-H-5.6&&state.open>.7,
  update(t,dt){rainTime.value=t;fog.time.value=t;this.tick(t,dt)
   state.open=T.MathUtils.clamp(state.open+Math.sign(state.want-state.open)*dt/1.9,0,1);state.gates=T.MathUtils.clamp(state.gates+Math.sign(state.gatesWant-state.gates)*dt/.55,0,1)
   const e=state.open*state.open*(3-2*state.open);leaves.forEach((g,i)=>g.position.x=(i?1:-1)*(1.3+2.45*e));const y=state.open>.7?-50:0;main.min.y=y;main.max.y=5.4+y;for(const g of gates)g.g.position.y=-3.15*state.gates
   heat=T.MathUtils.damp(heat,this.alarmed()?1:0,2.5,dt);const beat=.55+.45*Math.max(0,Math.sin(t*3.4))**2;over.color.setRGB(.9+heat*.1,.96-.80*heat,1-.88*heat);over.intensity=26*(1-.35*heat*beat);sky.intensity=.42-.18*heat
   for(const l of flank){l.color.setRGB(.62+.38*heat,.78-.62*heat,.93-.82*heat);l.intensity=14*(1+.2*heat*beat)}lit.color.setRGB(.91,.97-.72*heat*beat,1-.84*heat*beat);seams.color.set(c).lerp(new T.Color(0xff2a16),heat);door.intensity=13*e
   beam.material.uniforms.k.value=(.105+.015*Math.sin(t*2))*(1-heat);aura.material.opacity=.42*(1-heat);slits.forEach(m=>m.material.color.setRGB(.35+heat*beat,.08,.05))
  }})
 const calm=level.calm;level.calm=()=>{if(!level.hold)calm()}
 const again=level.reset;level.reset=()=>{again.call(level);level.hold=false;level.shutNow();heat=0}
 return level
}
