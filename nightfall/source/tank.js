import * as T from 'three'

// The front of the tank he wakes in: the pane that cracks under his fists, the water that goes out with
// it, and the screen over the doctors' heads with his readings on it. breakout.js drives it.
const GLASS=-7.94,W=1.9,H=2.5,MID=1.72
const water=uniforms=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms,
 vertexShader:`uniform float t;varying vec2 u;varying float deep;
 void main(){u=uv;float v=1.-uv.y,gone=smoothstep(.1,1.5,t),top=2.5*(1.-gone);
 // Over the sill in a sheet, then flat across the floor
 float fall=min(1.,v/.42),run=max(0.,v-.42)/.58;vec3 p;
 p.x=(uv.x-.5)*mix(1.8,4.4,run)*(1.+.12*fall);p.z=${GLASS.toFixed(2)}-(.25+.85*min(1.,t*3.5))*fall-2.6*run*min(1.,t*1.5);
 p.y=max(.03+.05*sin(v*30.+t*16.+uv.x*7.)*(1.-run)*(1.-gone),top*(1.-fall*fall)+.03);deep=1.-run;
 p.x+=.05*sin(v*17.-t*12.)*fall;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform float t;varying vec2 u;varying float deep;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){float v=1.-u.y,a=noise(vec2(u.x*9.,v*7.-t*7.)),b=noise(vec2(u.x*26.,v*17.-t*13.)),foam=smoothstep(.62,.95,a*.6+b*.5);
 float side=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x),reach=smoothstep(min(1.05,t*2.2),min(1.05,t*2.2)-.18,v),fade=(1.-smoothstep(.75,1.,v))*(1.-smoothstep(1.3,2.6,t));
 gl_FragColor=vec4(mix(vec3(.10,.42,.32),vec3(.80,1.,.94),foam*.8+.12),side*reach*fade*(.26+.62*foam*mix(.6,1.,deep)));}`})
export function tank(root,glow){
 const c=document.createElement('canvas');c.width=512;c.height=674;const g=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 const pane=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}));pane.position.set(0,MID,GLASS);pane.renderOrder=1;root.add(pane)
 const u={t:{value:9}},flood=new T.Mesh(new T.PlaneGeometry(1,1,18,34),water(u));flood.frustumCulled=false;flood.visible=false;flood.renderOrder=3;root.add(flood)
 // ---- his readings
 const s=document.createElement('canvas');s.width=512;s.height=176;const q=s.getContext('2d'),seen=new T.CanvasTexture(s);seen.colorSpace=T.SRGBColorSpace
 const board=new T.Mesh(new T.PlaneGeometry(1.72,.59),new T.MeshBasicMaterial({map:seen,transparent:true,depthWrite:false}));board.position.set(0,2.56,-9.25);board.rotation.x=.24;root.add(board)
 const lamp=glow(root,0,2.56,-9.3,3.4,1.9,0xff2a1a);lamp.material.opacity=0
 let shown='',alarm=0
 const paint=(t,k)=>{
 const hot=k>.35,flash=hot&&Math.sin(t*9)>0,tone=hot?'#ff5a40':'#8fffd8',rate=Math.round(34+k*138),gene=Math.round(2+k*59)
 q.clearRect(0,0,512,176);q.fillStyle=hot?(flash?'rgba(120,12,6,.72)':'rgba(56,8,6,.66)'):'rgba(4,34,28,.62)';q.fillRect(0,0,512,176);q.strokeStyle=tone;q.lineWidth=3;q.strokeRect(3,3,506,170)
 q.fillStyle=tone;q.font='bold 21px monospace';q.textAlign='left';q.fillText('SUBJECT K',16,32);q.textAlign='right';q.fillText(hot?'!! WAKING !!':'ASLEEP',496,32)
 q.textAlign='left';q.font='bold 17px monospace';q.fillText('HEART',16,150);q.fillText('GENE',352,150);q.font='bold 40px monospace';q.fillText(rate,80,156);q.fillText(gene+'%',408,156)
 q.beginPath();q.lineWidth=3;const wide=170-k*112;for(let x=14;x<498;x+=3){const w=((x+t*150)%wide)/wide,y=w>.42&&w<.60?(w<.47?-(w-.42)*760*(.55+k*.45):w<.53?-38*(.55+k*.45)+(w-.47)*1150*(.55+k*.45):31*(.55+k*.45)-(w-.53)*443*(.55+k*.45)):Math.sin(x*.07)*1.5;q.lineTo(x,80+y)}q.stroke()
 seen.needsUpdate=true}
 // Cracks run out from where a fist landed: long forks, and rings between them.
 let seed=5;const r=()=>(seed=(seed*16807)%2147483647)/2147483647
 function fork(x,y,h,len,w){const from=[x,y];g.beginPath();g.moveTo(x,y);while(len>0){const d=10+r()*22;h+=(r()-.5)*.55;x+=Math.cos(h)*d;y+=Math.sin(h)*d;g.lineTo(x,y);len-=d;if(w>1&&r()<.22){g.stroke();fork(x,y,h+(r()<.5?-1:1)*(.4+r()*.6),len*.6,w*.6);g.beginPath();g.moveTo(x,y)}}g.lineWidth=w;g.stroke();return from}
 function crack(n){
 const x=n===1?292:n===2?218:256,y=348-n*4,long=[0,120,210,420][n]
 const bloom=g.createRadialGradient(x,y,2,x,y,20+n*9);bloom.addColorStop(0,'rgba(240,255,250,.5)');bloom.addColorStop(1,'rgba(220,255,244,0)');g.fillStyle=bloom;g.fillRect(x-90,y-90,180,180)
 g.strokeStyle='rgba(236,255,249,.85)';const spokes=9+n*4;for(let i=0;i<spokes;i++)fork(x,y,i/spokes*6.283+(r()-.5)*.3,long*(.55+r()*.6),1.5)
 g.lineWidth=.9;for(let k=1;k<=n+1;k++){const R=k*24+r()*10;g.beginPath();for(let i=0;i<=spokes;i++){const a=i/spokes*6.283,d=R*(.8+r()*.4);g.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}g.stroke()}
 tex.needsUpdate=true}
 paint(0,0)
 const it={glass:true,
 // whole: the pane is in and he is asleep behind it
 reset(whole){g.clearRect(0,0,512,674);tex.needsUpdate=true;seed=5;pane.visible=it.glass=whole;flood.visible=false;u.t.value=9;alarm=whole?0:1;shown='';lamp.material.opacity=0;paint(0,alarm)},
 crack,
 burst(){pane.visible=it.glass=false;flood.visible=true;u.t.value=0},
 // worry: how alarming his readings are, 0 to 1
 tick(dt,t,worry){
 if(flood.visible){u.t.value+=dt;if(u.t.value>2.7)flood.visible=false}
 alarm+=(worry-alarm)*(1-Math.exp(-dt*1.6));const now=Math.floor(t*12);if(now!==shown){shown=now;paint(t,alarm)}
 lamp.material.opacity=alarm>.35?.16+.14*Math.sin(t*9):0
 }}
 return it
}
