import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {glow} from './city'
import {skyline} from './tower'
import {burst,resetSparks,tickSparks} from './sparks'
import {skin} from './people'
import {flyingCar,carReady} from './car'
import {loadHero,hunter,heroLight} from './hero'
import {loadHome,home as furnished,lamps} from './home'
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
export const prologueReady=Promise.all([waiting,loadHero(),loadHome(),carReady])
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
// The window: a photograph of the city outside, found by where each ray goes so that it
// shifts as the camera moves, blurred by wet glass and sharp again inside every drop.
const outsideView={value:null}
function windowPane(w,h){
 const m=new T.ShaderMaterial({uniforms:{view:outsideView,t:clock,sign_:{value:0}},
 vertexShader:'varying vec2 v;varying vec3 ray;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);ray=p.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*p;}',
 fragmentShader:`varying vec2 v;varying vec3 ray;uniform sampler2D view;uniform float t,sign_;
 float h1(float n){return fract(sin(n*91.345)*47453.3);}
 vec3 h3(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 // Drops that run: height of the water in x, how clear the glass is behind them in y
 vec2 runs(vec2 uv,float k){
 uv*=k;vec2 a=vec2(5.,1.);vec2 st=uv*a;float col=floor(st.x);st.y+=t*.055*(.6+h1(col))+h1(col+3.)*7.;vec2 id=vec2(col,floor(st.y));vec3 n=h3(id*37.+11.);vec2 f=fract(st)-vec2(.5,0.);
 float x=(n.x-.5)*.6,wob=sin(uv.y*22.+sin(uv.y*13.))*.12*(.5-abs(x));x+=wob;float beat=fract(t*.10*(.5+n.y)+n.z),y=1.-(beat<.86?beat/.86*.8:.8-(beat-.86)*5.7);
 float d=length((f-vec2(x,y))*a.yx),main_=smoothstep(.36,.0,d)*step(.35,n.y);
 float r=sqrt(smoothstep(1.,y,f.y)),trail=smoothstep(.22*r,.10*r*r,abs(f.x-x))*smoothstep(-.02,.02,f.y-y)*r*step(.35,n.y);
 float beads=smoothstep(.28,0.,length(vec2(f.x-x,(fract(f.y*9.)-.5)*.55)))*trail;
 return vec2(main_+beads*.6,trail);}
 float still(vec2 uv){uv*=38.;vec2 id=floor(uv);vec3 n=h3(id+3.);vec2 p=(n.xy-.5)*.7;float d=length(fract(uv)-.5-p),life=fract(t*.05+n.z);return smoothstep(.32*n.z+.06,0.,d)*fract(n.z*10.)*smoothstep(0.,.05,life)*smoothstep(1.,.5,life);}
 vec2 water(vec2 uv){vec2 a=runs(uv,1.7),b=runs(uv*1.7+3.1,1.9);float s=still(uv)+still(uv*1.6+7.)*.7;return vec2(a.x+b.x*.7+s*.8,max(a.y,b.y*.7)+smoothstep(.1,.5,s));}
 vec3 city(vec2 q,float l){return textureLod(view,q,l).rgb;}
 void main(){
 vec2 uv=v*vec2(2.2,1.);vec2 c=water(uv),e=vec2(.0016,0.);vec2 n=vec2(water(uv+e).x-c.x,water(uv+e.yx).x-c.x);
 vec3 d=normalize(ray);vec2 q=.5+vec2(d.x/2.,d.y)/max(.2,-d.z)*.62+vec2(0.,.05);
 float mist=(.55+.45*smoothstep(1.,.0,v.y))*(1.-min(1.,c.y));
 vec3 sharp=city(q-n*.75,1.2+mist*2.7);
 vec3 far=city(q,4.6);
 vec3 o=mix(sharp,far,.30*mist)*1.55+far*.16+vec3(.012,.020,.026)*mist;
 o+=vec3(.5,.7,.8)*pow(max(0.,dot(normalize(vec3(-n*9.,1.)),normalize(vec3(-.5,.7,.45)))),24.)*min(1.,c.x)*.16;
 gl_FragColor=vec4(o,1.);
 #include <colorspace_fragment>
 }`})
 return new T.Mesh(new T.PlaneGeometry(w,h),m)
}
const LAMPS={city:[.42,.76,1],sign:[1,.075,.10],deck:[.22,.80,1],warm:[1,.55,.24],traffic:[.75,.88,1],fill:[.50,.64,.82]}
function apartment(api){
 const world=new T.Scene();world.background=new T.Color(0x010203)
 const flat=furnished();if(flat)world.add(flat.root)
 const pane=windowPane(4.2,1.95);pane.position.set(0,1.55,-2.90);world.add(pane)
 const rifle=api.rifle?.()
 if(rifle){rifle.position.set(-.27,.455,.62);rifle.rotation.set(0,.16,Math.PI/2);rifle.scale.setScalar(.92);world.add(rifle)}
 // Lamps for the two people; the room itself carries its own light
 const beamOf=(c,at,aim,angle,power,shadow)=>{const l=new T.SpotLight(c,power,0,angle,.6,1.6);l.position.set(...at);l.target.position.set(...aim);world.add(l,l.target);if(shadow){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.camera.near=.4;l.shadow.camera.far=14;l.shadow.bias=-.0006;l.shadow.normalBias=.012;l.shadow.radius=5}return l}
 const red=beamOf(0xff2028,[3.4,2.7,-4.4],[-1.1,.9,.4],.3,60,true),holo=beamOf(0x5fd8ff,[1.5,1.25,.36],[-1.1,.95,.42],.62,0,true),cold=beamOf(0x8fc4ec,[.3,2.5,-3.1],[-1.1,.9,.4],.6,16)
 const lamp=new T.PointLight(0xff9a4c,.7,5,1.6);lamp.position.set(1.0,1.0,-2.1);const soft=new T.PointLight(0x9cc0e0,.5,6,1.2);soft.position.set(.7,1.5,2.6);world.add(lamp,soft)
 // The beam that carries the picture, and the sparks it starts with
 const cone=new T.Mesh(new T.CylinderGeometry(.62,.24,2.2,48,1,true),new T.ShaderMaterial({uniforms:{beam,clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
 vertexShader:'varying vec2 v;varying vec3 n,e;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec2 v;varying vec3 n,e;uniform float beam,clock;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.6),s=.65+.35*sin(v.y*150.-clock*14.),d=.7+.3*sin(v.x*90.+clock*3.);gl_FragColor=vec4(vec3(.16,.62,.85)*f*s*d*beam*(1.-v.y)*(1.-v.y)*.34,1.);}'}))
 cone.position.set(1.55,1.2,.35);world.add(cone)
 const core=glow(world,1.55,.16,.35,1.5,.7,0x6fe4ff);core.material.opacity=0
 // Motes hanging in the light
 const dust=new Float32Array(260*3);for(let i=0;i<260;i++){dust[i*3]=(Math.random()-.5)*5;dust[i*3+1]=Math.random()*2.5;dust[i*3+2]=-2.2+Math.random()*4.5}
 const motes=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(dust,3)),new T.PointsMaterial({color:0x9fc4dc,size:.006,transparent:true,opacity:.3,depthWrite:false}));world.add(motes)
 const set=(k,v)=>lamps[k].value.fromArray(LAMPS[k]).multiplyScalar(v)
 const out={world,flat,light(v,t){
 beam.value=v>1?1:v;const lit=v*(.86+.09*Math.sin(t*23)+.05*Math.sin(t*61)),blinkOff=(t*.37%1>.12?1:.12)*((t*2.9+.3)%1>.16?1:.35)
 set('city',3.0);set('sign',1.9*(.35+.65*blinkOff));set('deck',lit*2.4);set('warm',2.6);set('fill',.6)
 const pass=((t+2.2)%7.4)/2.1,sweep=pass<1?Math.sin(pass*Math.PI):0;set('traffic',sweep*sweep*2.2)
 if(flat){flat.clock.value=t;flat.beam.value=v}
 red.intensity=60*(.35+.65*blinkOff);holo.intensity=lit*17;cold.intensity=16;core.material.opacity=v*.5;cone.visible=v>.01;motes.position.y=.05*Math.sin(t*.2);motes.material.opacity=.18+.2*v
 heroLight.side.set(.35,.35,-1);heroLight.edge.setRGB(.30,.52,.70);heroLight.fill.setRGB(.030+.05*lit,.040+.12*lit,.052+.15*lit)
 },
 // Photographs the room for everything polished to reflect, with the holodeck off and on.
 reflections(renderer,hide){
 const pm=new T.PMREMGenerator(renderer),at={size:256,position:new T.Vector3(.3,1.15,.9)},was=hide.map(o=>o?.visible);hide.forEach(o=>{if(o)o.visible=false})
 flat?.reflect(api.env);const maps=[0,1].map(v=>{out.light(v,3);cone.visible=false;return pm.fromScene(world,.012,.05,30,at).texture});hide.forEach((o,i)=>{if(o)o.visible=was[i]});pm.dispose();out.maps=maps;out.shine(0);return maps
 },
 shine(on){if(!out.maps||out.shown===on)return;out.shown=on;flat?.reflect(out.maps[on]);out.people?.(out.maps[on])}}
 return out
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
 const box=new T.Box3(new T.Vector3(PARKED[0]-1.2,0,PARKED[1]-2.4),new T.Vector3(PARKED[0]+1.2,1.15,PARKED[1]+2.4))
 const once=(at,fn)=>{if(t>=at&&!done.has(at)){done.add(at);fn()}}
 const from=(a,b,k)=>eye.set(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)),to=(a,b,k)=>look.set(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k))
 // blur: how shallow the lens is; it stays focused on whatever it is aimed at unless told how far
 const lens={focus:2,blur:0},aim=(fov,shake=0,blur=.016,focus=0)=>{lens.blur=blur;lens.focus=focus||eye.distanceTo(look);cam.fov=fov;cam.position.copy(eye);cam.lookAt(look);cam.rotation.x+=shake*.004*Math.sin(t*9.1);cam.rotation.z+=shake*.004*Math.sin(t*7.3);cam.updateProjectionMatrix()}
 // What can be seen from his window, taken once from between the towers.
 function photograph(){
 const r=api.renderer,rt=new T.WebGLRenderTarget(2048,1024,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,type:T.HalfFloatType}),eye=new T.PerspectiveCamera(78,2,.1,900)
 eye.position.set(-3,9,-22);eye.lookAt(4,3,-120);eye.updateMatrixWorld();clock.value=3;sky.tick(3);sky.rain.visible=false;const old=r.getRenderTarget();r.setRenderTarget(rt);r.render(sky.world,eye);r.setRenderTarget(old);sky.rain.visible=true;outsideView.value=rt.texture
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;home.people=m=>hero?.env(m);home.reflections(r,[hero?.root,caller?.root])
 }
 // The car waits in the street with its doors up from then on.
 function park(){
 api.scene.add(car);car.position.set(PARKED[0],0,PARKED[1]);car.rotation.set(0,0,0);car.pose(1,.25)
 if(!api.walls.includes(box))api.walls.push(box);if(hero)hero.root.removeFromParent()
 }
 function start(){
 api.hands(false);api.finer?.(true);t=0;done=new Set();shot=-1;const i=api.walls.indexOf(box);if(i>=0)api.walls.splice(i,1)
 if(cast&&!hero){hero=hunter();hero?.env(api.env);caller=actor('broker',ghost)}
 sky??=city();if(!home){home=apartment(api);photograph()}resetSparks(home.world)
 if(hero){home.world.add(hero.root,caller.root);hero.root.position.set(-1.28,0,.42);hero.root.rotation.set(0,Math.PI/2,0);hero.play('slump',0);caller.root.position.set(1.55,.1,.35);caller.root.scale.setScalar(.88);caller.root.rotation.set(0,-Math.PI/2,0);caller.play('idle',0)}
 }
 function tick(time,dt){
 t=time;clock.value=t;car.time(t);cam.aspect=api.aspect();cam.near=.025
 if(t<FLIGHT)room(dt);else if(t<LANDING)flight(dt);else street(dt)
 }
 function room(dt){
 const off=t>29?0:1,on=t<5.6?0:t<7.3?.75*(flick(t)>.12?1:.12)*smoothstep(t,5.6,5.8):off*Math.min(1,.55+(t-7.3)*.6),v=t>28.6&&t<29?(flick(t*1.3)>.15?.8:.1):on
 const spot=new T.Vector3(1.55,.16,.35)
 once(5.55,()=>{api.sfx('spark');api.sfx('hum',true)});for(const a of [5.6,6.05,6.3,6.9])once(a,()=>{burst(spot.clone(),new T.Vector3(-.3,1,.2),22,3.2,0x9fe8ff);if(a>5.7)api.sfx('spark',.5)})
 once(5.95,()=>hero?.play('look',.55));once(7.3,()=>api.sfx('form'));once(8,()=>api.sfx('mumble',2.1));once(10.8,()=>api.sfx('mumble',3.1))
 once(14.6,()=>hero?.play('refuse',.8));once(17.35,()=>api.sfx('caller'));once(20.6,()=>hero?.play('look',.7));once(24.9,()=>hero?.play('slump',1.3));once(27.4,()=>hero?.play('look',.7));once(28.6,()=>api.sfx('spark',.6));once(29,()=>api.sfx('hum',false))
 if(hero){hero.tick(dt);caller.mixer.update(dt);caller.root.visible=t>7.2&&t<29}
 tickSparks(dt);home.light(v,t);home.shine(v>.4?1:0);if(t>7.2&&t<9)beam.value=clamp((t-7.2)/1.2,0,1)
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
 api.show(home.world,cam,{...lens,time:t,black:Math.max(1-t/1.6,smoothstep(t,29.7,30.3)),lens:0})
 }
 function flight(dt){
 const u=t-FLIGHT;if(car.parent!==sky.world){sky.world.add(car);car.pose(0,1,1);hero?.env(api.env)}
 once(FLIGHT,()=>api.sfx('fly',LANDING-FLIGHT))
 const z=-14-u*27,x=1.6*Math.sin(u*.62+.4),y=6-u*.55-3.2*smoothstep(u,5.4,8.6),bank=-.62*Math.cos(u*.62+.4)*.42
 car.position.set(x,y+.06*Math.sin(u*2.3),z);car.rotation.set(-.03-.1*smoothstep(u,5.4,7),-.10*Math.cos(u*.62+.4),bank,'YXZ')
 sky.tick(t);if(hero){hero.play('drive',0);car.add(hero.root);hero.root.position.set(-.40,-.02,.18);hero.root.rotation.set(0,Math.PI,0);hero.root.scale.setScalar(.92);hero.tick(dt)}
 if(u<3.6){const k=smoothstep(u,0,3.6);eye.set(x*.5+lerp(5.5,1.2,k),y+lerp(5.2,1.9,k),z+lerp(13.5,8.4,k));look.set(x*.8,y+lerp(1.5,1.1,k),z-9);aim(50,1.2)}
 else if(u<5.9){const k=(u-3.6)/2.3;eye.set(x-3.1+k*.5,y+.55,z-4.7+k*.9);look.set(x+.1,y+.62,z+.1);aim(36,1.8)}
 else{const k=smoothstep(u,5.9,8.6);eye.set(x*.6+1.0,y+1.5+k*.5,z+6.6-k*.6);look.set(x*.5,y-1.2,z-11);aim(54,1.6)}
 sky.rain.position.set(eye.x,eye.y+((-u*13)%5),eye.z);sky.rain.rotation.set(0,u>3.6&&u<5.9?Math.PI+.6:0,0)
 api.show(sky.world,cam,{...lens,time:t,black:Math.max(1-u/.5,smoothstep(u,8.2,8.6)),lens:.55,rush:.35})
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
 hero.tick(dt)
 }
 if(u<2.5){const k=smoothstep(u,0,2.5);from([-2.7,.75,121.2],[-2.5,.9,120.6],k);look.set(PARKED[0]-.5,.9+car.position.y*.55,PARKED[1]);aim(50,.8)}
 else if(u<5.9){const k=smoothstep(u,2.5,5.9);from([-2.3,1.15,113.1],[-2.15,1.3,113.6],k);to([1.35,.95,115.7],[1.0,1.05,115.6],k);aim(44)}
 else{const k=smoothstep(u,5.9,9.2),h=smoothstep(u,8.3,9.4);from([-.15,1.62,119.6],[START[0]-.02,1.66,117.2],k);eye.lerp(new T.Vector3(START[0],1.6,START[1]+.15),h);to([.9,1.35,112],[START[0]+.35,1.5,106],k);aim(lerp(50,77,h),.7);if(hero)hero.root.visible=h<.42}
 if(hero&&u<8)hero.root.visible=true
 api.street(t,dt,cam)
 api.show(api.scene,cam,{...lens,time:t,black:1-u/.45,lens:.8,rush:u>8.2?Math.sin(clamp((u-8.2)/1.2,0,1)*Math.PI)*.9:0})
 }
 // Draw one frame of each place ahead of time so the cuts do not stutter.
 function warm(){for(const at of [2,FLIGHT+2]){t=at;tick(at,.01)}t=0}
 return {get debug(){return {home,sky,hero}},start(){start();warm();done=new Set();start()},tick,park,length:END,car,stop(){api.sfx('hum',false);resetSparks(api.scene);api.hands(true);api.finer?.(false);park()}}
}
