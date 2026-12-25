import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {glow} from './city'
import {kit,STONE,STEEL,RAW,PAINT,steel,ink} from './kit'
import {skyline} from './tower'
import {burst,resetSparks,tickSparks} from './sparks'
import {skin} from './people'
import {flyingCar} from './car'
import castURL from './models/cast.glb?url'

// The opening, played with the game's own graphics: his dark apartment, the
// holodeck that switches itself on, the go-between nobody can make out, the
// flight into Neo Tokyo, and the car setting him down in the street.
const CALLER='Unknown caller',HUNTER='The Hunter',{lerp,clamp,smoothstep}=T.MathUtils
const FLIGHT=30.4,LANDING=39,END=48.4
export const film={length:END,subs:[
 [1,4.2,'','SHINJUKU  //  02:14'],
 [8,10.4,CALLER,'Do not get up, hunter.'],
 [10.8,14.2,CALLER,'I speak for someone who does not give names.'],
 [14.8,17,HUNTER,'I told you people. I am done.'],
 [17.7,19.9,CALLER,'Sanei Labs. Fifth floor vault.'],
 [20.2,21.6,CALLER,'One microchip.'],
 [21.8,24.8,CALLER,'Bring it to me, and name your price.'],
 [26,28.9,HUNTER,'One job. Then you lose this number.'],
 [FLIGHT+1,FLIGHT+4.4,'','NEO TOKYO  //  2099'],
 [LANDING+4.4,LANDING+7,HUNTER,'One street. Five floors.'],
 [LANDING+7.3,LANDING+9,HUNTER,'Then I get paid.']]}
// Where the car stands in the street, and where he starts beside it.
export const PARKED=[2.15,115.6],START=[.45,115.4]
const beam={value:0},clock={value:0}
let cast=null
const waiting=new Promise(done=>{
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder)
 loader.load(castURL,g=>{cast=g;done()},undefined,e=>{console.warn('cast',e);done()})
})
export const prologueReady=waiting
function actor(name,material=skin){
 const root=cast.scene.getObjectByName(name),mixer=new T.AnimationMixer(root),acts={}
 root.traverse(o=>{if(o.isMesh){o.material=material;o.frustumCulled=false}})
 for(const c of cast.animations)if(c.name.startsWith(name+'|'))acts[c.name.split('|')[1]]=mixer.clipAction(c)
 let cur
 return {root,mixer,acts,play(clip,fade=.6,once=false){
 const a=acts[clip];if(!a||a===cur)return
 a.reset();if(once){a.setLoop(T.LoopOnce);a.clampWhenFinished=true}a.play();if(cur)cur.crossFadeTo(a,fade,false);cur=a
 }}
}
// The caller is only an outline: a black figure with a cold rim, torn by static.
const ghost=new T.MeshBasicMaterial({color:0xffffff,transparent:true,vertexColors:true,side:T.DoubleSide})
ghost.onBeforeCompile=s=>{
 s.uniforms.beam=beam;s.uniforms.clock=clock
 s.vertexShader='uniform float beam,clock;varying vec3 gn,gv;varying float gy;\n'+s.vertexShader.replace('#include <project_vertex>',`
 float h=(modelMatrix*vec4(transformed,1.)).y,tear=step(.955,fract(sin(floor(h*13.)*7.1+floor(clock*11.)*3.7)*437.5));
 #include <project_vertex>
 mvPosition.x+=tear*.16*sin(clock*60.)*(1.3-beam);gl_Position=projectionMatrix*mvPosition;
 gn=normalize(transformedNormal);gv=normalize(-mvPosition.xyz);gy=h;`)

 s.fragmentShader='uniform float beam,clock;varying vec3 gn,gv;varying float gy;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 float rim=pow(1.-abs(dot(normalize(gn),normalize(gv))),1.9),line=.72+.28*sin(gy*230.-clock*9.);
 float grain=fract(sin(dot(gl_FragCoord.xy+floor(clock*24.),vec2(12.99,78.23)))*4375.5);
 float grow=smoothstep(gy-.12,gy+.02,beam*2.25),front=exp(-abs(gy-beam*2.25)*16.)*step(beam,.97);
 vec3 c=vec3(.002,.007,.011)+vec3(.20,.78,1.)*pow(rim,1.5)*line*.8+vec3(.05,.17,.22)*step(.95,grain)*line+vec3(.003,.014,.02)*line+front*vec3(.6,1.2,1.4);
 // Skin is painted almost black in the model: there is no face to see.
 c=mix(vec3(.001,.004,.006),c,smoothstep(.006,.018,vColor.r));
 gl_FragColor=vec4(c,grow*(.95+.05*rim)*(.9+.1*sin(clock*37.)));`)
}
const flick=t=>Math.max(0,Math.sin(t*61)*Math.sin(t*37.3)*Math.sin(t*13.1))
function windowPane(w,h){
 const m=new T.ShaderMaterial({uniforms:{sky:{value:skyline},t:clock},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;uniform sampler2D sky;uniform float t;
 vec2 layer(vec2 uv,vec2 k,float s){vec2 g=uv*k;float seed=fract(sin(floor(g.x)*37.56+s)*893.03);g.y+=t*(.12+seed*.5)+seed*9.;vec2 q=fract(g)-.5;float d=step(.35,seed)*(1.-smoothstep(.05,.3,length(q*vec2(1.,.42)+vec2(0.,.05))));return vec2(d,d*q.x);}
 void main(){
 vec2 a=layer(v,vec2(46.,7.),1.),b=layer(v+.37,vec2(88.,15.),5.);float d=a.x+b.x*.6;
 vec3 c=texture2D(sky,vec2(.18+.55*v.x,.30+.5*v.y)+vec2(a.y+b.y,-d)*.03).rgb;
 gl_FragColor=vec4(c*vec3(.62,.86,1.05)*(1.05+.7*d)+d*vec3(.025,.05,.06),1.);
 #include <colorspace_fragment>
 }`})
 return new T.Mesh(new T.PlaneGeometry(w,h),m)
}
function apartment(rifle){
 const world=new T.Scene();world.background=new T.Color(0x020304)
 const k=kit(world,{accent:0x4fd8ff,dim:1,recipe:`
 vec3 roomLight(vec3 p,vec3 n,vec3 r,out float gloss){
 // Cold light from the window, broken by blinds; a dying red sign outside; the holodeck.
 vec3 w=vec3(clamp(p.x,-1.9,1.9),1.55,-2.6)-p;float d=length(w)+.3;
 float slat=.35+.65*smoothstep(.2,.8,abs(fract((p.y+p.z*.42)*5.2)-.5)*2.);
 vec3 e=vec3(.10,.17,.24)*(max(0.,dot(n,w/d))+.12)*2.2/(d*d*.5+.7)*slat;
 float sign_=.55+.45*step(.12,fract(clock*.37))*step(.2,fract(clock*2.9+.3));
 vec3 q=vec3(-2.6,2.0,-3.4)-p;float qd=length(q);e+=vec3(.55,.05,.07)*sign_*(max(0.,dot(n,q/qd))+.05)*slat/(qd*qd*.35+1.);
 vec3 h=vec3(1.55,.75,.35)-p;float hd=length(h)+.12;e+=accent*alarm*(max(0.,dot(n,h/hd))+.08)/(hd*hd*.9+.25)*.62;
 gloss=(exp(-pow(abs(p.x+r.x*(-2.6-p.z)/min(-.05,r.z))-1.,2.)*2.)*step(r.z,-.05)*step(abs(p.y+r.y*(-2.6-p.z)/min(-.05,r.z)-1.6),.8))*.10;
 return e*dim+vec3(.0045,.006,.0085);
 }`}),{block,lamp,sticker,shade}=k
 const wood=0x4a3526,wall=0x6d7377,cloth=0x2c3338
 block(0,-.05,.4,7,.1,7,0x4d4640,{coat:STONE,seam:true});block(0,2.75,.4,7,.1,7,0x55595c,{coat:RAW})
 for(const s of [-1,1]){block(s*2.75,1.35,-2.7,1.5,2.8,.2,wall,{coat:RAW});block(s*3.3,1.35,.4,.2,2.8,7,wall,{coat:RAW,seam:true})}
 block(0,.3,-2.7,4.2,.6,.2,wall,{coat:RAW});block(0,2.62,-2.7,4.2,.3,.2,wall,{coat:RAW})
 const pane=windowPane(4.2,1.95);pane.position.set(0,1.55,-2.82);world.add(pane)
 for(const x of [-2.05,-.68,.68,2.05])block(x,1.55,-2.66,.07,1.95,.09,ink);block(0,.62,-2.6,4.3,.05,.3,steel);for(const y of [.62,2.5])block(0,y,-2.66,4.2,.07,.09,ink)
 // Blinds, one of them hanging crooked
 for(let i=0;i<9;i++)block(-1.36,2.44-i*.075,-2.55,1.3,.008,.055,0x3a4045,{rx:.7,rz:.004*i});for(let i=0;i<15;i++)block(1.36,2.44-i*.075,-2.55,1.3,.008,.055,0x3a4045,{rx:.7,rz:-.011*Math.max(0,i-7)})
 // Low sofa he sits on, facing the holodeck
 block(-1.35,.17,.4,.86,.24,2.1,cloth,{coat:RAW});block(-1.33,.34,-.08,.8,.15,.96,cloth,{coat:RAW});block(-1.33,.34,.9,.8,.15,.96,cloth,{coat:RAW});block(-1.84,.5,.4,.2,.72,2.1,cloth,{coat:RAW,rz:.1});for(const z of [-.72,1.52])block(-1.36,.36,z,.9,.46,.17,cloth,{coat:RAW})
 shade(-1.35,.4,1.1,2.2)
 // Table: bottle, glass, tools, a ramen cup, the pistol cells
 block(-.2,.33,.45,.62,.045,1.25,wood,{coat:STEEL});for(const x of [-.46,.06])for(const z of [-.1,1])block(x,.16,z,.04,.32,.04,ink);shade(-.2,.45,.7,1.3)
 block(-.32,.47,.02,.07,.22,.07,0x3a2210,{coat:STONE});block(-.32,.61,.02,.028,.08,.028,0x3a2210,{coat:STONE});block(-.18,.395,.1,.065,.08,.065,0x6f7d84,{coat:STONE});block(-.05,.40,.93,.1,.1,.1,0xa8321f);block(-.3,.362,.78,.24,.012,.17,0x1a1c1e,{ry:.3});lamp(-.3,.37,.78,.03,.004,.03,0xff5a30)
 // Holodeck disc
 for(let i=0;i<16;i++){const a=i*Math.PI/8;block(1.55+.5*Math.cos(a),.06,.35+.5*Math.sin(a),.2,.12,.12,i%4?0x2c3238:0x4a5157,{coat:STEEL,ry:-a+Math.PI/2})}
 block(1.55,.05,.35,.84,.1,.84,0x15191d,{coat:STEEL});block(1.55,.05,.35,.84,.1,.84,0x15191d,{coat:STEEL,ry:.785});shade(1.55,.35,1.3,1.3)
 block(1.05,.02,.95,.9,.03,.04,ink,{ry:.7});block(2.2,.02,.1,1.1,.03,.035,ink,{ry:.4})
 // Shelves, kitchen, washing line, pipes, posters
 for(const y of [.95,1.4,1.85]){block(3.05,y,.6,.3,.035,1.9,wood,{coat:STEEL});for(let i=0;i<9;i++){const h=.08+((i*37+y*50)%17)*.012;block(3.04,y+h/2+.02,-.25+i*.21,.13+(i%3)*.03,h,.07+((i*13)%7)*.012,[0x5a6066,0x7a3a28,0x2f4a52,0x8a8472,0x3a3d42][(i+Math.round(y*3))%5])}}
 lamp(3.0,1.02,1.1,.02,.02,.02,0x40ff9a);lamp(3.0,1.47,.1,.02,.02,.02,0xff4030)
 block(-2.9,.45,-1.7,.6,.9,1.5,0x3c4246,{coat:STEEL,seam:true});block(-2.9,.92,-1.7,.64,.05,1.55,0x565d61,{coat:STEEL});for(let i=0;i<4;i++)block(-2.95+(i%2)*.14,.99+.03*(i%3),-2.2+i*.24,.12,.1+.05*(i%2),.12,[0x9a9a92,0x2f3438,0x7a4a30,0x8d979e][i])
 for(const y of [2.45,2.55])block(0,y,3.2,6.6,.05,.05,0x4a4f52);block(-3.15,2.5,.4,.06,.06,6.8,0x6a3a2c);block(-3.15,2.38,.4,.05,.05,6.8,0x4a4f52)
 sticker('poster1',-3.19,1.5,.8,.75,1.05,Math.PI/2);sticker('crack',-3.19,1.7,-.6,1,1,Math.PI/2);sticker('drip',3.19,2.0,-1.6,1.2,1.4,-Math.PI/2);sticker('drip',-2.75,2.0,-2.59,.9,1.2)
 k.finish({n:0,shadeAlpha:.75})
 if(rifle){rifle.position.set(-.12,.395,.38);rifle.rotation.set(0,.12,Math.PI/2);rifle.scale.setScalar(.92);world.add(rifle)}
 // Lights for the two figures; the walls carry their own
 const lampLight=new T.PointLight(0xffb070,1.5,3.6,1.6);lampLight.position.set(-.15,1.5,2.1);world.add(lampLight);const cold=new T.DirectionalLight(0x86b4dc,1.15);cold.position.set(1.2,2.4,-4);world.add(cold,new T.AmbientLight(0x16202c,.5))
 const red=new T.PointLight(0xff2a30,2.2,7);red.position.set(-2.7,1.9,-2);const holo=new T.PointLight(0x62dcff,0,6,1.4);holo.position.set(1.15,1.15,.35);world.add(red,holo)
 // The beam that carries the picture, and the sparks it starts with
 const cone=new T.Mesh(new T.CylinderGeometry(.62,.36,2.2,40,1,true),new T.ShaderMaterial({uniforms:{beam,clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
 vertexShader:'varying vec2 v;varying vec3 n,e;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec2 v;varying vec3 n,e;uniform float beam,clock;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.6),s=.65+.35*sin(v.y*150.-clock*14.),d=.7+.3*sin(v.x*90.+clock*3.);gl_FragColor=vec4(vec3(.16,.62,.85)*f*s*d*beam*(1.-v.y)*(1.-v.y)*.34,1.);}'}))
 cone.position.set(1.55,1.2,.35);world.add(cone)
 const core=glow(world,1.55,.16,.35,1.9,.9,0x6fe4ff);core.material.opacity=0
 // Motes hanging in the light
 const dust=new Float32Array(150*3);for(let i=0;i<150;i++){dust[i*3]=(Math.random()-.5)*5;dust[i*3+1]=Math.random()*2.5;dust[i*3+2]=-2.2+Math.random()*4.5}
 const motes=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(dust,3)),new T.PointsMaterial({color:0x9fc4dc,size:.008,transparent:true,opacity:.35,depthWrite:false}));world.add(motes)
 return {world,light(v,t){beam.value=v>1?1:v;k.u.alarm.value=v*.62*(.85+.15*Math.sin(t*23));k.u.clock.value=t;holo.intensity=v*4.2*(.86+.14*Math.sin(t*29));core.material.opacity=v*.6;cone.visible=v>.01;red.intensity=2.2*(.55+.45*(t*.37%1>.12?1:0)*((t*2.9+.3)%1>.2?1:0));motes.position.y=.05*Math.sin(t*.2)}}
}
// Neo Tokyo from the air.
const BLOCK=34
function city(){
 const world=new T.Scene();world.background=new T.Color(0x1a2a35)
 const m=new T.ShaderMaterial({uniforms:{clock},vertexShader:`varying vec3 p,n;varying float id,far;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);p=w.xyz;n=normal;id=fract(sin(instanceMatrix[3].x*12.9+instanceMatrix[3].z*7.7)*437.5);vec4 v=viewMatrix*w;far=-v.z;gl_Position=projectionMatrix*v;}`,
 fragmentShader:`varying vec3 p,n;varying float id,far;uniform float clock;
 float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*4375.5);}
 void main(){
 vec2 f=abs(n.x)>.5?p.zy:p.xy;vec2 g=f/vec2(1.5+id,2.9),c=floor(g),q=abs(fract(g)-.5);
 float s=h(c+id*31.),on=step(.66-.2*id,s)*step(.18,h(vec2(c.y,id)));
 float w=(1.-smoothstep(.30,.36,q.x))*(1.-smoothstep(.24,.30,q.y));
 vec3 tone=mix(vec3(1.,.62,.3),vec3(.45,.8,1.),step(.55,fract(s*7.+id)));
 vec3 col=vec3(.012,.017,.024)*(1.+.6*h(floor(f*.4)))+tone*on*w*(.25+1.1*fract(s*13.));
 // Ribs, bright edges and a band of light every so often
 col+=vec3(.012,.018,.024)*step(.46,q.x);
 vec3 neon=id<.3?vec3(1.,.12,.3):id<.6?vec3(.1,.85,1.):id<.8?vec3(1.,.5,.12):vec3(.5,.2,1.);
 col+=neon*(1.-smoothstep(.02,.09,abs(fract(f.y/(19.+id*13.))-.5)*19.))*.9*step(.35,fract(id*17.));
 if(n.y>.5)col=vec3(.01,.013,.017);
 // Street glow rises from below, haze takes the distance
 col+=vec3(.42,.12,.13)*exp(-max(0.,p.y+22.)*.075)*.5+vec3(.004,.014,.020);
 vec3 fog=mix(vec3(.055,.024,.038),vec3(.010,.026,.040),smoothstep(-26.,24.,p.y));
 gl_FragColor=vec4(mix(col,fog,1.-exp(-far*far*.000085)),1.);
 #include <colorspace_fragment>
 }`})
 const rows=16,o=new T.Object3D(),towers=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,rows*8),list=[]
 let seed=5;const r=()=>(seed=(seed*16807)%2147483647)/2147483647
 for(let i=0;i<rows;i++)for(let j=0;j<8;j++){const s=j<4?-1:1,lane=j%4,w=15+r()*9,tall=48+r()*62+(lane>0?26:0);list.push({x:s*(19+lane*23+r()*4),z:-i*BLOCK-r()*7,w,d:20+r()*9,h:tall})}
 list.forEach((b,i)=>{o.position.set(b.x,b.h/2-40,b.z);o.scale.set(b.w,b.h,b.d);o.updateMatrix();towers.setMatrixAt(i,o.matrix)})
 towers.frustumCulled=false;world.add(towers)
 const back=new T.Mesh(new T.PlaneGeometry(420,180),new T.MeshBasicMaterial({map:skyline,color:0x7f9aac,fog:false}));back.position.set(0,24,-430);world.add(back)
 // The street far below: wet tarmac, crossings and the glow of the shops
 const road=new T.Mesh(new T.PlaneGeometry(200,560),new T.ShaderMaterial({uniforms:{clock},vertexShader:'varying vec3 p;varying float far;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;vec4 v=viewMatrix*w;far=-v.z;gl_Position=projectionMatrix*v;}',
 fragmentShader:`varying vec3 p;varying float far;uniform float clock;float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*4375.5);}
 void main(){float x=abs(p.x);vec3 c=vec3(.01,.012,.016);float shop=exp(-abs(x-9.)*.55);vec2 g=floor(vec2(p.x*.3+20.,p.z*.16));c+=mix(vec3(1.,.28,.12),vec3(.15,.75,1.),step(.6,h(g)))*shop*(.2+.8*h(g+3.));
 for(int i=0;i<4;i++){float l=float(i)*2.4-3.6,d=i<2?1.:-1.;float car=step(.86,h(vec2(floor(p.z*.12+d*clock*2.4),float(i))));c+=(i<2?vec3(1.,.12,.06):vec3(.9,.95,1.))*car*exp(-abs(p.x-l)*3.)*1.2;}
 gl_FragColor=vec4(mix(c,vec3(.055,.024,.038),1.-exp(-far*far*.00006)),1.);
 #include <colorspace_fragment>
 }`}));road.rotation.x=-Math.PI/2;road.position.set(0,-40,-220);world.add(road)
 // Upright signs and walking adverts on the fronts of the towers
 const words=['三栄研究所','新東京','電脳','夜市','サイバネ','再生','酒','未来'],colors=['#ff3b52','#4fe8ff','#ffae42','#c77bff']
 const boards=list.filter((b,i)=>i%8===0||i%8===4).slice(0,26).map((b,i)=>{
 const c=document.createElement('canvas');c.width=128;c.height=512;const g=c.getContext('2d'),col=colors[i%4];g.fillStyle='#04070a';g.fillRect(0,0,128,512);g.strokeStyle=col;g.lineWidth=6;g.strokeRect(6,6,116,500);g.fillStyle=col;g.shadowColor=col;g.shadowBlur=18;g.font='bold 84px sans-serif';g.textAlign='center';[...words[i%8]].slice(0,5).forEach((k,j)=>g.fillText(k,64,100+j*92))
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;const s=Math.sign(b.x),q=new T.Mesh(new T.PlaneGeometry(4.6,18),new T.MeshBasicMaterial({map,color:0xdddddd,side:T.DoubleSide}));q.position.set(b.x-s*(b.w/2+2.6),2+((i*37)%19),b.z+b.d/2-1);world.add(q);const gl=glow(world,q.position.x,q.position.y,q.position.z+.4,17,30,new T.Color(col).getHex());gl.material.opacity=.2;return q})
 // Other traffic, in lanes above and below
 const lanes=[];const count=70,tails=new T.InstancedMesh(new T.BoxGeometry(1.3,.16,3.4),new T.MeshBasicMaterial(),count)
 for(let i=0;i<count;i++){const away=i%2;lanes.push({x:(away?5.5:-6)+((i*7)%3)*2.6*(away?1:-1),y:[-15,-8,11,19][i%4]+((i*13)%5)*.4,z:-((i*53)%480),v:away?16+i%9:-34-i%11});tails.setColorAt(i,new T.Color(away?0xff3018:0xe8f6ff))}
 tails.frustumCulled=false;world.add(tails)
 const drops=new Float32Array(1500*6);for(let i=0;i<1500;i++){const x=(Math.random()-.5)*26,y=(Math.random()-.5)*20,z=-Math.random()*36;drops.set([x,y,z,x+.02,y+.34,z+.42],i*6)}
 const rain=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(drops,3)),new T.LineBasicMaterial({color:0xa8dcf4,transparent:true,opacity:.2,depthWrite:false}));rain.frustumCulled=false
 world.add(rain,new T.HemisphereLight(0x5f8aa8,0x7a2c38,1.6));const key=new T.DirectionalLight(0xa8d8ff,1.6);key.position.set(-6,10,4);world.add(key)
 return {world,rain,tick(t){lanes.forEach((l,i)=>{o.position.set(l.x,l.y,-(((-l.z-l.v*t*-1)%480+480)%480));o.scale.set(1,1,1);o.rotation.set(0,0,0);o.updateMatrix();tails.setMatrixAt(i,o.matrix)});tails.instanceMatrix.needsUpdate=true}}
}
// api: {scene, walls, env, rifle, show(world,cam,o), street(t,dt,cam,wet), sfx(name,...)}
export function prologue(api){
 const cam=new T.PerspectiveCamera(40,1,.025,180),eye=new T.Vector3(),look=new T.Vector3()
 const car=flyingCar(api.env);let hero,caller,home,sky,t=0,done=new Set(),shot=-1
 const box=new T.Box3(new T.Vector3(PARKED[0]-.98,0,PARKED[1]-2.35),new T.Vector3(PARKED[0]+.98,1.15,PARKED[1]+2.35))
 const once=(at,fn)=>{if(t>=at&&!done.has(at)){done.add(at);fn()}}
 const from=(a,b,k)=>eye.set(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)),to=(a,b,k)=>look.set(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k))
 const aim=(fov,shake=0)=>{cam.fov=fov;cam.position.copy(eye);cam.lookAt(look);cam.rotation.x+=shake*.004*Math.sin(t*9.1);cam.rotation.z+=shake*.004*Math.sin(t*7.3);cam.updateProjectionMatrix()}
 // The car waits in the street with its doors up from then on.
 function park(){
 api.scene.add(car);car.position.set(PARKED[0],0,PARKED[1]);car.rotation.set(0,0,0);car.pose(1,.25)
 if(!api.walls.includes(box))api.walls.push(box);if(hero)hero.root.removeFromParent()
 }
 function start(){
 api.hands(false); t=0;done=new Set();shot=-1;const i=api.walls.indexOf(box);if(i>=0)api.walls.splice(i,1)
 if(cast&&!hero){hero=actor('hunter');caller=actor('broker',ghost)}
 home??=apartment(api.rifle?.());sky??=city();resetSparks(home.world)
 if(hero){home.world.add(hero.root,caller.root);hero.root.position.set(-1.28,0,.42);hero.root.rotation.set(0,Math.PI/2,0);hero.play('slump',0);caller.root.position.set(1.55,.1,.35);caller.root.scale.setScalar(.88);caller.root.rotation.set(0,-Math.PI/2,0);caller.play('idle',0)}
 }
 function tick(time,dt){
 t=time;clock.value=t;cam.aspect=api.aspect();cam.near=.025
 if(t<FLIGHT)room(dt);else if(t<LANDING)flight(dt);else street(dt)
 }
 function room(dt){
 const off=t>29?0:1,on=t<5.6?0:t<7.3?.75*(flick(t)>.12?1:.12)*smoothstep(t,5.6,5.8):off*Math.min(1,.55+(t-7.3)*.6),v=t>28.6&&t<29?(flick(t*1.3)>.15?.8:.1):on
 const spot=new T.Vector3(1.55,.16,.35)
 once(5.55,()=>{api.sfx('spark');api.sfx('hum',true)});for(const a of [5.6,6.05,6.3,6.9])once(a,()=>{burst(spot.clone(),new T.Vector3(-.3,1,.2),22,3.2,0x9fe8ff);if(a>5.7)api.sfx('spark',.5)})
 once(5.95,()=>hero?.play('look',.55));once(7.3,()=>api.sfx('form'));once(8,()=>api.sfx('mumble',2.1));once(10.8,()=>api.sfx('mumble',3.1))
 once(14.6,()=>hero?.play('refuse',.8));once(17.35,()=>api.sfx('caller'));once(20.6,()=>hero?.play('look',.7));once(24.9,()=>hero?.play('slump',1.3));once(27.4,()=>hero?.play('look',.7));once(28.6,()=>api.sfx('spark',.6));once(29,()=>api.sfx('hum',false))
 if(hero){hero.mixer.update(dt);caller.mixer.update(dt);caller.root.visible=t>7.2&&t<29}
 tickSparks(dt);home.light(v,t);if(t>7.2&&t<9)beam.value=clamp((t-7.2)/1.2,0,1)
 // Shots
 if(t<3.6){const k=smoothstep(t,-1.2,4.4);from([.55,1.3,3.9],[.35,1.22,3.0],k);to([-.05,1.05,-1],[-.1,1.0,-1],k);aim(46)}
 else if(t<5.5){const k=(t-3.6)/1.9;from([.42,.72,1.35],[.36,.74,1.28],k);to([-1.0,.82,.42],[-1.0,.84,.42],k);aim(31)}
 else if(t<7.9){const k=smoothstep(t,5.5,7.9);from([-.55,.55,2.35],[-.45,.7,2.5],k);to([1.25,.55,.3],[1.2,1.0,.3],k);aim(44,t<7.3?1.6:0)}
 else if(t<10.6){const k=(t-7.9)/2.7;from([-2.5,1.38,1.55],[-2.4,1.36,1.45],k);to([1.4,1.12,.2],[1.4,1.14,.2],k);aim(43)}
 else if(t<14.5){const k=(t-10.6)/3.9;from([-.05,1.02,1.15],[.12,1.1,1.05],k);to([1.55,1.72,.36],[1.55,1.74,.36],k);aim(42)}
 else if(t<17.4){const k=(t-14.5)/2.9;from([.05,1.04,1.4],[-.02,1.05,1.32],k);to([-1.0,1.0,.44],[-1.0,1.0,.44],k);aim(35)}
 else if(t<20.1){const k=(t-17.4)/2.7;from([.2,1.35,3.5],[.1,1.3,3.25],k);to([.2,1.16,.1],[.2,1.16,.1],k);aim(49)}
 else if(t<24.9){const k=(t-20.1)/4.8;from([.62,1.44,1.0],[.80,1.5,.86],k);to([1.55,1.80,.36],[1.55,1.82,.36],k);aim(38)}
 else if(t<28.4){const k=(t-24.9)/3.5;from([-.12,.86,1.25],[-.28,.92,1.12],k);to([-1.05,.94,.43],[-1.06,1.0,.43],k);aim(33)}
 else {const k=(t-28.4)/2;from([.75,1.3,3.5],[.75,1.32,3.75],k);to([-.15,1.0,-.6],[-.15,1.0,-.6],k);aim(46)}
 api.show(home.world,cam,{time:t,black:Math.max(1-t/1.6,smoothstep(t,29.7,30.3)),lens:0})
 }
 function flight(dt){
 const u=t-FLIGHT;if(car.parent!==sky.world){sky.world.add(car);car.pose(0,1)}
 once(FLIGHT,()=>api.sfx('fly',LANDING-FLIGHT))
 const z=-14-u*27,x=1.6*Math.sin(u*.62+.4),y=6-u*.55-3.2*smoothstep(u,5.4,8.6),bank=-.62*Math.cos(u*.62+.4)*.42
 car.position.set(x,y+.06*Math.sin(u*2.3),z);car.rotation.set(-.03-.1*smoothstep(u,5.4,7),-.10*Math.cos(u*.62+.4),bank,'YXZ')
 sky.tick(t);if(hero){hero.play('drive',0);car.add(hero.root);hero.root.position.set(-.40,-.02,.18);hero.root.rotation.set(0,Math.PI,0);hero.root.scale.setScalar(.92);hero.mixer.update(dt)}
 if(u<3.6){const k=smoothstep(u,0,3.6);eye.set(x*.5+lerp(5.5,1.2,k),y+lerp(5.2,1.9,k),z+lerp(13.5,8.4,k));look.set(x*.8,y+lerp(1.5,1.1,k),z-9);aim(50,1.2)}
 else if(u<5.9){const k=(u-3.6)/2.3;eye.set(x-3.1+k*.5,y+.55,z-4.7+k*.9);look.set(x+.1,y+.62,z+.1);aim(36,1.8)}
 else{const k=smoothstep(u,5.9,8.6);eye.set(x*.6+1.0,y+1.5+k*.5,z+6.6-k*.6);look.set(x*.5,y-1.2,z-11);aim(54,1.6)}
 sky.rain.position.set(eye.x,eye.y+((-u*13)%5),eye.z);sky.rain.rotation.set(0,u>3.6&&u<5.9?Math.PI+.6:0,0)
 api.show(sky.world,cam,{time:t,black:Math.max(1-u/.5,smoothstep(u,8.2,8.6)),lens:.55,rush:.35})
 }
 function street(dt){
 const u=t-LANDING;if(car.parent!==api.scene){api.scene.add(car);car.rotation.set(0,0,0);if(hero){hero.root.scale.setScalar(.95)}}
 once(LANDING,()=>api.sfx('land'));once(LANDING+2.6,()=>api.sfx('doors'));once(LANDING+4.2,()=>api.sfx('hunter'))
 const drop=1-smoothstep(u,-.3,2.3),open=clamp((u-2.6)/1.5,0,1)
 car.position.set(PARKED[0],drop*drop*4.6+.12*(1-smoothstep(u,1.7,2.6))+.012*Math.sin(t*3)*(1-open),PARKED[1]+drop*1.1);car.rotation.x=.07*drop;car.pose(open,Math.max(.25,1-smoothstep(u,1.6,2.8)))
 // He swings out under the raised door, straightens up and walks to his mark.
 if(hero){
 if(u<3.75){hero.play('drive',0);if(hero.root.parent!==car)car.add(hero.root);hero.root.position.set(-.40,-.02,.18);hero.root.rotation.set(0,Math.PI,0)}
 else{
 if(hero.root.parent!==api.scene)api.scene.add(hero.root)
 once(LANDING+3.75,()=>hero.play('stepOut',.18,true));once(LANDING+6.0,()=>hero.play('walk',.35));once(LANDING+7.15,()=>hero.play('idle',.4))
 const a=smoothstep(u,3.75,4.7),b=smoothstep(u,4.4,5.8),c=smoothstep(u,5.9,7.4),px=PARKED[0]-.40
 hero.root.position.set(lerp(lerp(px,px-.42,a),START[0]+.12,b)-c*.12,lerp(.0,0,a),lerp(PARKED[1]+.18,START[1]+.35,b)-c*.35)
 hero.root.rotation.y=lerp(lerp(Math.PI,Math.PI*1.5,smoothstep(u,3.75,4.45)),Math.PI,smoothstep(u,5.2,6.3))
 }
 hero.mixer.update(dt)
 }
 if(u<2.5){const k=smoothstep(u,0,2.5);from([-2.7,.75,121.2],[-2.5,.9,120.6],k);look.set(PARKED[0]-.5,.9+car.position.y*.55,PARKED[1]);aim(50,.8)}
 else if(u<5.9){const k=smoothstep(u,2.5,5.9);from([-2.3,1.15,113.1],[-2.15,1.3,113.6],k);to([1.35,.95,115.7],[1.0,1.05,115.6],k);aim(44)}
 else{const k=smoothstep(u,5.9,9.2),h=smoothstep(u,8.3,9.4);from([-.15,1.62,119.6],[START[0]-.02,1.66,117.2],k);eye.lerp(new T.Vector3(START[0],1.6,START[1]+.15),h);to([.9,1.35,112],[START[0]+.35,1.5,106],k);aim(lerp(50,77,h),.7);if(hero)hero.root.visible=h<.42}
 if(hero&&u<8)hero.root.visible=true
 api.street(t,dt,cam)
 api.show(api.scene,cam,{time:t,black:1-u/.45,lens:.8,rush:u>8.2?Math.sin(clamp((u-8.2)/1.2,0,1)*Math.PI)*.9:0})
 }
 // Draw one frame of each place ahead of time so the cuts do not stutter.
 function warm(){for(const at of [2,FLIGHT+2]){t=at;tick(at,.01)}t=0}
 return {start(){start();warm();done=new Set();start()},tick,park,length:END,car,stop(){api.sfx('hum',false);resetSparks(api.scene);api.hands(true);park()}}
}
