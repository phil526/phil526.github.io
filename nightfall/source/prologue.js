import * as T from 'three'
import {glow,texture} from './city'
import {skyline} from './tower'
import {burst,resetSparks,tickSparks} from './sparks'
import {flyingCar,carReady} from './car'
import {loadHero,hunter,stranger,heroLight} from './hero'
import {cityReady,skyway} from './skyway'
import {loadHome,home as furnished,lamps} from './home'
import {q,start as quality,plain} from './quality'
import {ready,shaders,idle} from './warmup'

// The opening, played with the game's own graphics: his dark apartment, the
// holodeck that switches itself on, the go-between nobody can make out, the
// flight into Neo Tokyo, and the car setting him down in the street.
const CALLER='Unknown caller',HUNTER='The Hunter',{lerp,clamp,smoothstep}=T.MathUtils
// Seconds: OPEN is the city before the room; the rest count from the cut to the room.
const OPEN=6.4,FLIGHT=36.8,LANDING=48,END=57.4,on=(a,b,...q)=>[OPEN+a,OPEN+b,...q]
// Everything said out loud: when it starts, how long the voice lasts, the recording, the words.
const SAID=[
 [8,2.15,'caller1','Do not get up, hunter.'],
 [10.7,3.55,'caller2','I speak for someone who does not give names.'],
 [14.8,2.5,'hunter1','I told you people. I am done.'],
 [17.7,3.35,'caller3','Sanei Labs. The fifth floor vault.'],
 [21.2,3.75,'caller4','There is a microchip inside it, no bigger than your thumbnail.'],
 [25.2,2.65,'caller5','No one has ever walked out with it.'],
 [28.3,2.8,'caller6','Bring it to me, and you may name your price.'],
 [32.3,2.95,'hunter2','One job. Then you lose this number.'],
 [LANDING+4.3,2.45,'hunter3','One street. Five floors.'],
 [LANDING+7.2,1.3,'hunter4','Then I get paid.']]
const speaking=(t,who)=>SAID.some(([a,d,k])=>k.startsWith(who)&&t>a+.05&&t<a+d-.15)
// For as long as the film is still loading
const TITLES=['Neo Tokyo, 2099','Everything here belongs to somebody','You take back what they lock away','Tonight, Sanei Labs']
export const film={length:OPEN+END,titles:TITLES,subs:[
 [1,4.4,'','NEO TOKYO  //  2099'],
 on(1,4.2,'','SHINJUKU  //  02:14'),
 on(FLIGHT+1,FLIGHT+4.4,'','SANEI LABS  //  2 KM'),
 ...SAID.map(([a,d,k,words])=>on(a,a+d+.3,k[0]==='c'?CALLER:HUNTER,words))].sort((a,b)=>a[0]-b[0])}
// Where the car stands in the street, and where he starts beside it.
export const PARKED=[2.15,115.6],START=[.45,115.4]
// How far down the car's seat takes him: his hair clears the roof lining by a hand.
const SEAT=-.07
const beam={value:0},clock={value:0}
// Only when the film is drawn live: as a video (quality.js filmed) the hunter and his flat never load.
let asked=null
export const prologueReady=()=>asked??=Promise.all([loadHero(),loadHome(),carReady,cityReady])
// The caller is only light: a man in a long coat, a black hole for a face, torn by static.
const ghost=(part,real)=>{
 if(!['cloth','metal','skin','hair'].includes(part))return null
 const m=new T.MeshStandardMaterial({normalMap:part==='hair'?null:real?.normalMap,normalScale:new T.Vector2(1.5,1.5),map:part==='hair'?real.map:null,alphaTest:part==='hair'?.38:0,transparent:part!=='hair',side:T.DoubleSide})
 m.onBeforeCompile=s=>{
 s.uniforms.beam=beam;s.uniforms.clock=clock
 s.vertexShader='uniform float beam,clock;varying float gy,gx;\n'+s.vertexShader.replace('#include <project_vertex>',`
 vec4 stood=modelMatrix*vec4(transformed,1.);float h=stood.y,tear=step(.965,fract(sin(floor(h*17.)*7.1+floor(clock*11.)*3.7)*437.5));
 #include <project_vertex>
 mvPosition.x+=tear*.08*sin(clock*60.)*(1.3-beam);gl_Position=projectionMatrix*mvPosition;gy=h;gx=stood.z;`)
 s.fragmentShader='uniform float beam,clock;varying float gy,gx;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 eyeward=normalize(vViewPosition),below=normalize((viewMatrix*vec4(-.35,-1.,.55,0.)).xyz),back=normalize((viewMatrix*vec4(.6,.5,-.7,0.)).xyz);
 float rim=pow(1.-abs(dot(normal,eyeward)),2.1),under=pow(max(0.,dot(normal,below)*.5+.5),3.),edge_=pow(max(0.,dot(normal,back)),3.);
 float fine=smoothstep(1.6,.5,fwidth(gy*560.)),line=.80+.20*sin(gy*560.-clock*9.)*fine-.14*step(.93,sin(gy*41.-clock*2.)),grain=fract(sin(dot(gl_FragCoord.xy+floor(clock*24.),vec2(12.99,78.23)))*4375.5);
 float grow=smoothstep(gy-.12,gy+.02,beam*2.25),front=exp(-abs(gy-beam*2.25)*16.)*step(beam,.97);
 vec3 c=vec3(.004,.016,.023)+vec3(.16,.70,.95)*(rim*.85+under*.42+edge_*.30)*line+vec3(.05,.17,.22)*step(.95,grain)*line*.6;
 ${part==='skin'?'c=vec3(.001,.004,.006)+vec3(.10,.42,.55)*pow(rim,2.)*.5*line;':part==='hair'?'c=vec3(.006,.024,.032)+vec3(.12,.52,.70)*(rim*.5+edge_*.5+under*.10)*line;':''}
 // Static keeps tearing across where his eyes should be
 ${part==='cloth'?'':`{float strip=floor(gy*170.),bar=step(.42,fract(sin(strip*12.9+floor(clock*13.)*7.7)*437.5))*smoothstep(.060,.035,abs(gy-1.755));c=mix(c,vec3(.14,.55,.72)*(.3+1.1*fract(strip*.37+clock*3.)),bar*.85);}`}
 c+=front*vec3(.6,1.2,1.4);
 outgoingLight=c;diffuseColor.a=${part==='hair'?'1.':'grow*(.90+.10*rim)*(.92+.08*sin(clock*37.))'};${part==='hair'?'if(grow<.5)discard;':''}
 #include <opaque_fragment>`)
 }
 m.customProgramCacheKey=()=>'ghost'+part
 return m
}
const flick=t=>Math.max(0,Math.sin(t*61)*Math.sin(t*37.3)*Math.sin(t*13.1))
// The window. The city beyond it is alive: drawn every frame from where the camera stands and
// laid behind wet glass, blurred by the mist on it and sharp again inside every drop. A still
// photograph of the same place serves where there is no camera, for the room's own reflections.
const outsideView={value:null},still={value:null},live={value:0},storm={value:0}
function windowPane(w,h){
 const m=new T.ShaderMaterial({uniforms:{view:outsideView,still,live,storm,t:clock},
 vertexShader:'varying vec2 v;varying vec3 ray;varying vec4 at;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);ray=p.xyz-cameraPosition;gl_Position=at=projectionMatrix*viewMatrix*p;}',
 fragmentShader:`varying vec2 v;varying vec3 ray;varying vec4 at;uniform sampler2D view,still;uniform float t,live,storm;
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
 float resting(vec2 uv){uv*=38.;vec2 id=floor(uv);vec3 n=h3(id+3.);vec2 p=(n.xy-.5)*.7;float d=length(fract(uv)-.5-p),life=fract(t*.05+n.z);return smoothstep(.32*n.z+.06,0.,d)*fract(n.z*10.)*smoothstep(0.,.05,life)*smoothstep(1.,.5,life);}
 vec2 water(vec2 uv){vec2 a=runs(uv,1.7),b=runs(uv*1.7+3.1,1.9);float s=resting(uv)+resting(uv*1.6+7.)*.7;return vec2(a.x+b.x*.7+s*.8,max(a.y,b.y*.7)+smoothstep(.1,.5,s));}
 vec3 city(vec2 q,float l){return live>.5?textureLod(view,q,l).rgb:textureLod(still,q,l+1.).rgb;}
 void main(){
 vec2 uv=v*vec2(2.2,1.);vec2 c=water(uv),e=vec2(.0016,0.);vec2 n=vec2(water(uv+e).x-c.x,water(uv+e.yx).x-c.x);
 vec3 d=normalize(ray);vec2 q=live>.5?at.xy/at.w*.5+.5:.5+vec2(d.x/2.,d.y)/max(.2,-d.z)*.62+vec2(0.,.05);
 float mist=(.06+.62*smoothstep(.42,.0,v.y)+.26*smoothstep(.34,.5,abs(v.x-.5)))*(1.-min(1.,c.y));
 vec3 sharp=city(q-n*.5,mist*2.9);
 vec3 far=city(q,5.);
 vec3 o=mix(sharp,far,.34*mist)*1.35+far*.08+vec3(.012,.020,.026)*mist;o=o*(1.+storm*1.3)+vec3(.10,.14,.19)*storm*(.3+.7*v.y);
 o=o/(1.+max(0.,max(o.r,max(o.g,o.b))-.9)*.55);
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
 const beamOf=(c,at,aim,angle,power,shadow)=>{const l=new T.SpotLight(c,power,0,angle,.6,1.6);l.position.set(...at);l.target.position.set(...aim);world.add(l,l.target);if(shadow&&quality.shadow){l.castShadow=true;l.shadow.mapSize.set(quality.shadow,quality.shadow);l.shadow.camera.near=.4;l.shadow.camera.far=14;l.shadow.bias=-.0006;l.shadow.normalBias=.012;l.shadow.radius=5}return l}
 const red=beamOf(0xff2028,[3.4,2.7,-4.4],[-1.1,.9,.4],.3,60,true),holo=beamOf(0x86c4ff,[1.5,1.25,.36],[-1.1,.95,.42],.62,0,true),cold=beamOf(0x8fc4ec,[.3,2.5,-3.1],[-1.1,.9,.4],.6,16)
 const lamp=new T.PointLight(0xff9a4c,.7,5,1.6);lamp.position.set(1.0,1.0,-2.1);const soft=new T.PointLight(0x9cc0e0,.5,6,1.2);soft.position.set(.7,1.5,2.6);world.add(lamp,soft)
 // The beam that carries the picture, and the sparks it starts with
 const cone=new T.Mesh(new T.CylinderGeometry(.62,.24,2.2,48,1,true),new T.ShaderMaterial({uniforms:{beam,clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
 vertexShader:'varying vec2 v;varying vec3 n,e;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec2 v;varying vec3 n,e;uniform float beam,clock;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.6),s=.65+.35*sin(v.y*150.-clock*14.),d=.7+.3*sin(v.x*90.+clock*3.);gl_FragColor=vec4(vec3(.16,.62,.85)*f*s*d*beam*(1.-v.y)*(1.-v.y)*.34,1.);}'}))
 cone.position.set(1.55,1.2,.35);world.add(cone)
 const core=glow(world,1.55,.16,.35,1.5,.7,0x6fe4ff);core.material.opacity=0
 // Light through the blinds: the sign over the way and whatever is flying past, hanging in the dust
 const shaft={clock,sign_:{value:0},pass:{value:0},at:{value:0}},rays=new T.InstancedMesh(new T.PlaneGeometry(6.4,2.9),new T.ShaderMaterial({uniforms:shaft,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
 vertexShader:'varying vec3 p;void main(){vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
 fragmentShader:`varying vec3 p;uniform float clock,sign_,pass,at;
 float h(vec3 q){return fract(sin(dot(q,vec3(12.99,78.23,37.7)))*4375.5);}float ns(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 // Where this speck's light came through the window, for a lamp off to one side
 float through(vec3 q,vec2 lean){float far=q.z+2.9;vec2 w=q.xy-vec2(0.,1.55)-lean*far;float soft=.05+.06*far,open=smoothstep(2.08+soft,2.08-soft,abs(w.x))*smoothstep(.96+soft,.96-soft,abs(w.y));open*=smoothstep(.0,.05+soft,abs(abs(w.x)-.70)-.02);float slat=.5+.5*sin(w.y*52.);return open*mix(slat*slat*1.5,.55,min(1.,soft*3.2));}
 void main(){float dust=.45+.9*ns(p*vec3(2.3,2.3,2.3)+vec3(clock*.09,-clock*.05,clock*.04))*ns(p*6.-clock*.07),fade=smoothstep(4.6,.2,p.z+2.9)*smoothstep(0.,.25,p.y);
 vec3 c=vec3(1.,.13,.12)*through(p,vec2(-.34,-.36))*sign_+vec3(.62,.82,1.)*through(p,vec2(at,-.42))*pass+vec3(.20,.36,.46)*through(p,vec2(.12,-.30))*.55;gl_FragColor=vec4(c*dust*fade*.026,1.);}`}),20)
 {const o=new T.Object3D();for(let i=0;i<20;i++){o.position.set(0,1.45,-2.8+i*.20);o.updateMatrix();rays.setMatrixAt(i,o.matrix)}rays.frustumCulled=false;rays.renderOrder=3;world.add(rays)}
 // Code pouring down the inside of the beam while the deck holds the picture
 const code=texture(1024,1024,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);const set='アイウエオカキクケコサシスセソ0123456789ABCDEF三栄零';let n=7;const q=()=>(n=(n*16807)%2147483647)/2147483647;g.textAlign='center';g.font='22px "IBM Plex Mono","IPAGothic",monospace';for(let i=0;i<34;i++){const run=6+q()*22,y0=q()*40;for(let j=0;j<40;j++){const d=(j-y0+80)%40;if(d>run)continue;const k=1-d/run;g.fillStyle=`rgba(${120+100*k|0},${220+30*k|0},255,${(k*k).toFixed(2)})`;g.fillText(set[Math.floor(q()*set.length)],15+i*30,((40-j)*25.6)%1024)}}})
 code.wrapS=code.wrapT=T.RepeatWrapping;const pour=new T.Mesh(new T.CylinderGeometry(.60,.46,2.1,48,1,true),new T.ShaderMaterial({uniforms:{map:{value:code},clock,beam},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D map;uniform float clock,beam;varying vec2 v;void main(){vec2 q=vec2(v.x*2.,v.y*1.35+clock*.11);float ends=smoothstep(0.,.12,v.y)*smoothstep(1.,.55,v.y);gl_FragColor=vec4(texture2D(map,q).rgb*vec3(.35,.85,1.)*ends*beam*(gl_FrontFacing?.75:1.15),1.);}'}));pour.position.set(1.55,1.18,.35);pour.renderOrder=2;world.add(pour)
 const hoops=[0,1,2].map(i=>{const m=new T.Mesh(new T.TorusGeometry(.66+.05*i,.0035,6,96,Math.PI*(1.1+.3*i)),new T.MeshBasicMaterial({color:i===1?0xff4a3a:0x7fe8ff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));m.position.set(1.55,.4+i*.62,.35);world.add(m);return m})
 // What he is sent to fetch, turning in the light beside the caller
 const chip=new T.Group(),lines=new T.ShaderMaterial({uniforms:{clock,on:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
 vertexShader:'varying vec3 p,n,e;void main(){p=position;n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);e=-q.xyz;gl_Position=projectionMatrix*q;}',
 fragmentShader:`varying vec3 p,n,e;uniform float clock,on;float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*4375.5);}
 void main(){vec2 q=p.xz/.1;float a=max(abs(q.x),abs(q.y)),w=fwidth(a)*1.2+.006,l=0.;
 l+=smoothstep(w,0.,abs(a-.97))+smoothstep(w,0.,abs(a-.86))*.6+smoothstep(w,0.,abs(a-.40))+smoothstep(w,0.,abs(a-.30))*.7;
 // Tracks run out from the die to the edge, each with a pulse in it
 vec2 r=abs(q.x)>abs(q.y)?q.yx:q;float lane=floor(r.x*9.),bend=.5+.32*h(vec2(lane,3.)),x=fract(r.x*9.+smoothstep(bend,bend+.08,abs(r.y))*.45)-.5;float track=smoothstep(.12+w*6.,.05,abs(x))*step(.40,a)*step(a,.86);l+=track*(.35+1.2*smoothstep(.12,0.,abs(fract(abs(r.y)-clock*.5+h(vec2(lane,sign(r.y))))-.5)));
 l+=step(a,.30)*(.35+.4*step(.5,h(floor(q*22.)+floor(clock*3.))));float rim=pow(1.-abs(dot(normalize(n),normalize(e))),1.5);
 gl_FragColor=vec4(vec3(.22,.80,1.)*(l*.95+rim*.35+.05)*(.86+.14*sin(p.x*900.+clock*8.))*on,1.);}`})
 chip.add(new T.Mesh(new T.BoxGeometry(.2,.022,.2),lines));{const pin=new T.InstancedMesh(new T.BoxGeometry(.008,.006,.034),lines,40),o=new T.Object3D();for(let i=0;i<40;i++){const s=i%4,k=(Math.floor(i/4)-4.5)*.019;o.position.set(s<2?k:(s<3?-1:1)*.117,-.004,s<2?(s?1:-1)*.117:k);o.rotation.y=s<2?0:Math.PI/2;o.updateMatrix();pin.setMatrixAt(i,o.matrix)}chip.add(pin)}
 chip.position.set(1.23,1.60,.37);world.add(chip)
 // Motes hanging in the light
 const dust=new Float32Array(260*3);for(let i=0;i<260;i++){dust[i*3]=(Math.random()-.5)*5;dust[i*3+1]=Math.random()*2.5;dust[i*3+2]=-2.2+Math.random()*4.5}
 const motes=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(dust,3)),new T.PointsMaterial({color:0x9fc4dc,size:.006,transparent:true,opacity:.3,depthWrite:false}));world.add(motes)
 const set=(k,v)=>lamps[k].value.fromArray(LAMPS[k]).multiplyScalar(v)
 const out={world,flat,rifle,light(v,t){
 beam.value=v>1?1:v;const lit=v*(.86+.09*Math.sin(t*23)+.05*Math.sin(t*61)),blinkOff=(t*.37%1>.12?1:.12)*((t*2.9+.3)%1>.16?1:.35)
 set('city',3.0+storm.value*7);set('sign',1.15*(.35+.65*blinkOff));set('deck',lit*2.4);set('warm',2.6);set('fill',1.15)
 const pass=((t+2.2)%7.4)/2.1,sweep=pass<1?Math.sin(pass*Math.PI):0;set('traffic',sweep*sweep*2.2)
 if(flat){flat.clock.value=t;flat.beam.value=v}
 shaft.sign_.value=.55+.75*blinkOff;shaft.pass.value=sweep*1.9;shaft.at.value=lerp(.7,-.7,clamp(pass,0,1));pour.visible=v>.3&&t>7.4;pour.rotation.y=t*.12;hoops.forEach((m,i)=>{m.visible=v>.3&&t>7.4&&!(t>10.6&&t<14.5)&&!(t>21.1&&t<25.1)&&!(t>28.1&&t<31.9);m.rotation.set(Math.PI/2+.05*Math.sin(t*.8+i),0,(i%2?-1:1)*t*(.5+.2*i));m.position.y=.4+i*.62+.10*Math.sin(t*.7+i*2);m.material.opacity=.55*v})
 red.intensity=34*(.35+.65*blinkOff);holo.intensity=lit*13;cold.intensity=30;core.material.opacity=v*.5;cone.visible=v>.01;rays.visible=true;const shown=smoothstep(t,21.7,22.3)*(1-smoothstep(t,31.2,31.8));chip.visible=shown>0;lines.uniforms.on.value=shown*(flick(t*.7)>.25?.4:1);chip.scale.setScalar(.38+.28*shown);chip.rotation.set(.95,.55+.35*Math.sin(t*.9),.42+.2*Math.sin(t*.7),'ZXY');motes.position.y=.05*Math.sin(t*.2);motes.material.opacity=.18+.2*v
 heroLight.side.set(.35,.35,-1);heroLight.edge.setRGB(.30,.52,.70);heroLight.fill.setRGB(.060+.055*lit,.068+.075*lit,.084+.10*lit)
 },
 // Photographs the room for everything polished to reflect, once with the holodeck off (0) and once on (1).
 reflection(renderer,hide,v){
 const pm=new T.PMREMGenerator(renderer),at={size:plain?128:256,position:new T.Vector3(.3,1.15,.9)},was=hide.map(o=>o?.visible);hide.forEach(o=>{if(o)o.visible=false})
 flat?.reflect(api.env);out.light(v,3);cone.visible=rays.visible=pour.visible=false;const map=pm.fromScene(world,.012,.05,30,at).texture;hide.forEach((o,i)=>{if(o)o.visible=was[i]});pm.dispose();return map
 },
 shine(on){if(!out.maps||out.shown===on)return;out.shown=on;flat?.reflect(out.maps[on]);out.people?.(out.maps[on])}}
 return out
}
// api: {scene, walls, env, rifle, show(world,cam,o), street(t,dt,cam,wet), sfx(name,...)}
export function prologue(api){
 const cam=new T.PerspectiveCamera(40,1,.025,700),eye=new T.Vector3(),look=new T.Vector3()
 const car=flyingCar(api.env);let hero,caller,home,sky,t=0,done=new Set(),shot=-1
 const box=new T.Box3(new T.Vector3(PARKED[0]-1.2,0,PARKED[1]-2.4),new T.Vector3(PARKED[0]+1.2,1.15,PARKED[1]+2.4))
 // Silent while the pictures are made ready: those frames must not set off the sounds that go with them
 let quiet=false,dry=false;const show=(world,eye,o)=>{if(!dry)api.show(world,eye,{open:1-smoothstep(t,LANDING+8,END),...o})},sfx=(...a)=>{if(!quiet)api.sfx(...a)}
 const once=(at,fn)=>{if(t>=at&&!done.has(at)){done.add(at);fn()}}
 const from=(a,b,k)=>eye.set(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)),to=(a,b,k)=>look.set(lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k))
 // blur: how shallow the lens is; it stays focused on whatever it is aimed at unless told how far
 const lens={focus:2,blur:0},aim=(fov,shake=0,blur=.016,focus=0)=>{lens.blur=blur;lens.focus=focus||eye.distanceTo(look);cam.fov=fov;cam.position.copy(eye);cam.lookAt(look);cam.rotation.x+=shake*.004*Math.sin(t*9.1);cam.rotation.z+=shake*.004*Math.sin(t*7.3);cam.updateProjectionMatrix()}
 // The room hangs between the towers: this turns a place in it into a place in the city.
 const berth=new T.Matrix4().makeRotationY(-.10).setPosition(-5.2,3.2,-16),spare=new T.Vector3(),pane=new T.Box3(new T.Vector3(-2.1,.57,-2.95),new T.Vector3(2.1,2.53,-2.85)),frustum=new T.Frustum(),outlook=new T.PerspectiveCamera()
 let view,passer,frame=0,made=false
 // Lightning, now and then: two quick strokes and a long fade.
 const strikes=[1.5,19.2,33.6],bolt=t=>{let v=0;for(const s of strikes){const u=t-s;if(u>0&&u<1.4)v=Math.max(v,u<.07?1:u<.14?.25:u<.2?.9:.8*Math.exp(-(u-.2)*4.5))}return v}
 // What the film needs made ahead of time, in the order it is needed. Each of these is a heavy
 // piece of work for the graphics card, so they are handed over one at a time and the next waits
 // until the card has finished: all at once is what makes a small card give up.
 const shut=()=>[hero?.root,caller?.root]
 function pieces(){
 const r=api.renderer,rt=api.target(),here=()=>shaders(r,sky.world,cam,rt),inside=()=>shaders(r,home.world,cam,rt),stand=new T.PerspectiveCamera(78,2,.1,900),maps=[]
 const place=()=>{stand.position.set(-5,4,-18);stand.lookAt(4,-3,-120);stand.updateMatrixWorld();clock.value=3;sky.tick(3,stand.position)}
 return [
 ()=>{sky=skyway(api.env);place()},()=>ready(r,[[sky.world,cam,rt]]),
 // The air over the canyon, for the wet walls and the car to reflect
 ()=>{place();sky.helix.visible=false;if(plain)sky.far();const pm=new T.PMREMGenerator(r),air=pm.fromScene(sky.world,.01,.1,500,{size:plain?128:256,position:new T.Vector3(0,2,-70)}).texture;pm.dispose();sky.shine(air);sky.air=air;sky.helix.visible=true},here,
 // What can be seen from his window, taken once from between the towers
 ()=>{const photo=new T.WebGLRenderTarget(plain?1024:2048,plain?512:1024,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,type:T.HalfFloatType}),old=r.getRenderTarget();place();sky.helix.visible=sky.rain.visible=false;r.setRenderTarget(photo);r.render(sky.world,stand);r.setRenderTarget(old);sky.helix.visible=sky.rain.visible=true;still.value=photo.texture;live.value=0},
 ()=>{home=apartment(api);home.people=m=>hero?.env(m);cast();home.flat?.reflect(api.env)},()=>ready(r,[[home.world,cam,rt]]),
 ()=>{maps[0]=home.reflection(r,shut(),0)},()=>{maps[1]=quality.shadow?home.reflection(r,shut(),1):maps[0]},()=>{home.maps=maps;home.shine(0)},inside,
 // One frame of each place, so the cuts do not stutter
 // each set up first without drawing it, for the shaders of whoever has just walked in
 ...[1,OPEN-1,OPEN+2,OPEN+12].flatMap(at=>[()=>{dry=true;tick(at,.01);dry=false},at<OPEN?here:inside,()=>tick(at,.01)])]
 }
 // The flight comes half a minute in, so the car and its driver are made ready while the film is running,
 // without moving either of them. rest: how long to leave the card alone between pictures.
 const later=rest=>ready(api.renderer,[car,hero?.root].filter(Boolean).map(o=>[sky.world,cam,api.target(),o]),undefined,rest)
 // Already made once, and given up since: only the pictures and the shapes have to go back
 const again=()=>[()=>ready(api.renderer,[[sky.world,cam,api.target()]]),()=>ready(api.renderer,[[home.world,cam,api.target()]])]
 // The same view, drawn again for each frame that has the window in it.
 function outdoors(){
 cam.updateMatrixWorld();if(!frustum.setFromProjectionMatrix(outlook.projectionMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)).intersectsBox(pane))return
 const r=api.renderer,h=r.getDrawingBufferSize(new T.Vector2()),k=Math.min(1,q().view/h.x);view??=new T.WebGLRenderTarget(4,4,{samples:quality.viewSmooth,type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const w=Math.round(h.x*k),H=Math.round(h.y*k);if(view.width!==w||view.height!==H)view.setSize(w,H)
 outlook.fov=cam.fov;outlook.aspect=cam.aspect;outlook.near=Math.max(1,cam.position.z+2.9);outlook.far=700;outlook.updateProjectionMatrix();outlook.matrixAutoUpdate=false;outlook.matrix.multiplyMatrices(berth,cam.matrixWorld);outlook.matrixWorldNeedsUpdate=true;outlook.updateMatrixWorld()
 spare.setFromMatrixPosition(outlook.matrixWorld);sky.strand(7,-235);sky.tick(t+OPEN,spare);sky.rain.position.set(spare.x,spare.y+((-t*13)%5),spare.z-5);sky.rain.rotation.set(0,0,0)
 // Somebody goes by, close: his lamps are what sweeps the room
 if(!passer){passer=flyingCar(sky.air);passer.pose(0,.9,.9)}const p=((t+2.2)%7.4)/2.1;passer.visible=p<1.25;if(passer.parent!==sky.world)sky.world.add(passer);passer.time(t);spare.set(lerp(17,-17,p),2.2+.5*p,-12.5).applyMatrix4(berth);passer.position.copy(spare);passer.rotation.set(0,Math.PI/2-.10,.10,'YXZ')
 const old=r.getRenderTarget();r.setRenderTarget(view);r.render(sky.world,outlook);r.setRenderTarget(old);outsideView.value=view.texture;live.value=1
 }
 // The car waits in the street with its doors up from then on.
 function park(){
 api.scene.add(car);car.position.set(PARKED[0],0,PARKED[1]);car.rotation.set(0,0,0);car.pose(1,.25)
 if(!api.walls.includes(box))api.walls.push(box);if(hero)hero.root.removeFromParent()
 }
 function start(){
 api.hands(false);api.finer?.(true);t=0;done=new Set();shot=-1;const i=api.walls.indexOf(box);if(i>=0)api.walls.splice(i,1)
 if(!hero){hero=hunter();hero?.env(api.env);caller=stranger(ghost)}
 if(home){resetSparks(home.world);cast()}
 }
 // The two of them in the room, as the film finds them.
 function cast(){
 if(hero&&caller){home.world.add(hero.root,caller.root);hero.root.position.set(-1.28,0,.42);hero.root.rotation.set(0,Math.PI/2,0);hero.root.scale.setScalar(.92);hero.play('slump',0);caller.root.position.set(1.55,.1,.35);caller.root.scale.set(1.04,.98,1.04);caller.root.rotation.set(0,-Math.PI/2+.15,0)}
 }
 function tick(time,dt){
 t=time-OPEN;clock.value=time;car.time(time);cam.aspect=api.aspect();cam.near=.025
 if(t<0)city(dt);else if(t<FLIGHT)room(dt);else if(t<LANDING)flight(dt);else street(dt)
 }
 // Down out of the rain between the towers, past the hologram, to one lit window.
 function city(dt){
 const u=t+OPEN,w=sky.home;lit([-.4,.5,.6],[.16,.22,.30],[.05,.05,.06]);once(-OPEN,()=>sfx('fly',5.6))
 if(u<3.9){const k=u/3.9,e=k*k*(3-2*k);from([5.4,31,-6],[-1.5,16.5,-27],.55*k+.45*e);to([-1.5,13,-92],[.4,5,-92],e);aim(lerp(50,46,k),.5,.004)}
 else{const k=smoothstep(u,3.7,7);from([w.x+15,w.y+3.4,w.z+9],[w.x+4.3,w.y+.35,w.z+1.3],k);look.set(w.x,lerp(w.y-.3,w.y,k),w.z);aim(lerp(44,36,k),.5)}
 sky.strand();sky.tick(time_(),eye);sky.rain.position.set(eye.x,eye.y+((-u*13)%5),eye.z);sky.rain.rotation.set(0,u<3.9?0:Math.PI/2,0)
 show(sky.world,cam,{...lens,time:time_(),black:Math.max(0,u<3.9?smoothstep(u,3.72,3.88)*.85:1-smoothstep(u,3.9,4.2)-.15,smoothstep(u,5.9,6.35)),lens:.5})
 }
 const time_=()=>t+OPEN
 function room(dt){
 const off=t>35.6?0:1,on=t<5.6?0:t<7.3?.75*(flick(t)>.12?1:.12)*smoothstep(t,5.6,5.8):off*Math.min(1,.55+(t-7.3)*.6),v=t>35.2&&t<35.6?(flick(t*1.3)>.15?.8:.1):on
 const spot=new T.Vector3(1.55,.16,.35)
 once(5.55,()=>{sfx('spark');sfx('hum',true)});for(const a of [5.6,6.05,6.3,6.9])once(a,()=>{burst(spot.clone(),new T.Vector3(-.3,1,.2),22,3.2,0x9fe8ff);if(a>5.7)sfx('spark',.5)})
 once(5.95,()=>hero?.play('look',.55));once(7.3,()=>sfx('form'));for(const [a,,k] of SAID)if(a<FLIGHT)once(a,()=>sfx('say',k))
 once(14.6,()=>hero?.play('refuse',.8));once(21.6,()=>hero?.play('look',.7));once(26.2,()=>hero?.play('slump',1.3));once(31.6,()=>hero?.play('look',.8));once(35.2,()=>sfx('spark',.6));once(35.6,()=>sfx('hum',false))
 // He looks worn out until the picture forms, then sets his jaw; his mouth moves on his own lines
 hero?.face(t<5.8?'tired':t<10.6?'wary':t<17.4?'hard':t<31?'wary':'hard',speaking(t,'hunter')?1:0)
 if(hero){hero.tick(dt);caller.mixer.update(dt);caller.root.visible=t>7.2&&t<35.6}
 for(const s of strikes)once(s+.9,()=>sfx('thunder'));for(const s of [5.7,13.1,20.5,27.9,35.3])once(s,()=>sfx('pass'));storm.value=bolt(t)
 tickSparks(dt);home.light(v,t);home.shine(v>.4?1:0);if(t>7.2&&t<9)beam.value=clamp((t-7.2)/1.2,0,1)
 // Shots
 if(t<3.6){const k=smoothstep(t,-1.2,4.4);from([.55,1.3,3.9],[.35,1.22,3.0],k);to([-.05,1.05,-1],[-.1,1.0,-1],k);aim(46)}
 else if(t<5.5){const k=(t-3.6)/1.9;from([.42,.72,1.35],[.36,.74,1.28],k);to([-1.0,.82,.42],[-1.0,.84,.42],k);aim(31)}
 else if(t<7.9){const k=smoothstep(t,5.5,7.9);from([-.55,.55,2.35],[-.45,.7,2.5],k);to([1.25,.55,.3],[1.2,1.0,.3],k);aim(44,t<7.3?1.6:0)}
 else if(t<10.6){const k=(t-7.9)/2.7;from([-2.5,1.38,1.55],[-2.4,1.36,1.45],k);to([1.4,1.12,.2],[1.4,1.14,.2],k);aim(43)}
 else if(t<14.5){const k=(t-10.6)/3.9;from([-.05,1.02,1.15],[.12,1.1,1.05],k);caller?.head.getWorldPosition(look);look.y-=.06;aim(42)}
 else if(t<17.5){const k=(t-14.5)/2.9;from([.05,1.04,1.4],[-.02,1.05,1.32],k);to([-1.0,1.0,.44],[-1.0,1.0,.44],k);aim(35)}
 else if(t<21.1){const k=(t-17.5)/3.6;from([.2,1.35,3.5],[.1,1.3,3.25],k);to([.2,1.16,.1],[.2,1.16,.1],k);aim(49)}
 else if(t<25.1){const k=(t-21.1)/4;from([.62,1.44,1.0],[.80,1.5,.86],k);caller?.head.getWorldPosition(look);aim(38,0,.009)}
 else if(t<28.1){const k=(t-25.1)/3;from([.30,1.12,1.30],[.16,1.08,1.18],k);to([-1.02,1.02,.43],[-1.04,1.0,.43],k);aim(30)}
 else if(t<31.9){const k=smoothstep(t,27.6,32.4);from([-1.75,1.30,1.25],[-1.35,1.36,1.02],k);to([1.4,1.36,.28],[1.45,1.46,.30],k);aim(lerp(34,28,k),0,.012)}
 else if(t<35.5){const k=(t-31.9)/3.6;from([-.12,.86,1.25],[-.28,.92,1.12],k);to([-1.05,.94,.43],[-1.06,1.0,.43],k);aim(33)}
 else {const k=(t-35.5)/2;from([.75,1.3,3.5],[.75,1.32,3.75],k);to([-.15,1.0,-.6],[-.15,1.0,-.6],k);aim(46)}
 if(!dry&&!api.blind?.()&&quality.window&&(live.value<.5||frame++%quality.window===0))outdoors()
 show(home.world,cam,{...lens,time:t,black:Math.max(1-t/1.6,smoothstep(t,36.2,36.75)),lens:0})
 }
 // The light that outlines him, for each place he is seen in
 const lit=(side,edge,fill)=>{heroLight.side.set(...side);heroLight.edge.setRGB(...edge);heroLight.fill.setRGB(...fill)}
 function flight(dt){
 const u=t-FLIGHT;if(passer)passer.visible=false;sky.strand(-2,-318,-262);const inside=u>5.9&&u<8.5;lit([-.4,.5,.6],[.16,.22,.30],[.05,.05,.06]);if(car.parent!==sky.world){sky.world.add(car);car.pose(0,1,1);car.shine(sky.air);hero?.env(sky.air)}
 once(FLIGHT,()=>sfx('fly',LANDING-FLIGHT))
 // Along the canyon, past the window side, then a dive for the lanterns
 const dive=smoothstep(u,8.3,11.8),z=-14-u*24+dive*20,x=1.6*Math.sin(u*.62+.4),y=6-u*.55-dive*26,bank=-.62*Math.cos(u*.62+.4)*.42
 car.position.set(x,y+.06*Math.sin(u*2.3),z);car.rotation.set(-.03-.42*smoothstep(u,8.2,9.8)*(1-.6*smoothstep(u,10.4,11.4)),-.10*Math.cos(u*.62+.4),bank,'YXZ')
 if(hero){hero.face('hard');hero.play('drive',0);car.add(hero.root);hero.root.position.set(-.40,SEAT,.18);hero.root.rotation.set(0,Math.PI,0);hero.root.scale.setScalar(.92);hero.tick(dt)}
 car.hud(u>3.4&&u<8.6,t,{speed:312+9*Math.sin(u*1.7)+70*dive,height:Math.max(0,y+36),left:Math.max(0,2100-u*188),roll:-bank,warn:u>8})
 if(u<3.6){const k=smoothstep(u,0,3.6);eye.set(x*.5+lerp(5.2,2.4,k),y+lerp(6.4,3.0,k),z+lerp(12.5,7.6,k));look.set(x*.8-lerp(.5,0,k),y+lerp(-.6,.1,k),z-lerp(7,8,k));aim(52,1.2,.006)}
 else if(u<5.9){const k=(u-3.6)/2.3;eye.set(x-3.1+k*.5,y+.55,z-4.7+k*.9);look.set(x+.1,y+.62,z+.1);aim(36,1.8)}
 else if(inside){
 // Over his shoulder, the canyon coming at the glass
 const k=smoothstep(u,5.9,8.5);car.updateMatrixWorld();eye.set(lerp(.16,.09,k),lerp(1.08,1.03,k),lerp(.58,.46,k)).applyMatrix4(car.matrixWorld);look.set(-.30,.86,-1.6).applyMatrix4(car.matrixWorld);aim(58,1.4,.004,9)}
 else{const k=smoothstep(u,8.5,11.2);eye.set(x*.6-2.1+k*1.2,y+2.4+k*2.6,z+6.6);look.set(x*.7,y-1.2-k*3.2,z-7);aim(56,1.6,.006)}
 sky.tick(t,eye);sky.rain.position.set(eye.x,eye.y+((-u*13)%5),eye.z);sky.rain.rotation.set(0,u>3.6&&u<5.9?Math.PI+.6:0,0)
 show(sky.world,cam,{...lens,time:t,black:Math.max(1-u/.5,smoothstep(u,10.8,11.2)),lens:inside?.15:.55,rush:.09+.10*dive})
 }
 function street(dt){
 const u=t-LANDING;car.hud(false);lit(u<5.9?[-.9,.55,-.5]:[.2,.5,-1],[.70,.42,.32],[.075,.066,.070]);if(car.parent!==api.scene){api.scene.add(car);car.rotation.set(0,0,0);car.shine(api.env);hero?.env(api.env);if(hero){hero.root.scale.setScalar(.95)}}
 once(LANDING,()=>sfx('land'));once(LANDING+2.6,()=>sfx('doors'));for(const [a,,k] of SAID)if(a>LANDING)once(a,()=>sfx('say',k))
 const drop=1-smoothstep(u,-.3,2.3),open=clamp((u-2.6)/1.5,0,1)
 car.position.set(PARKED[0],drop*drop*4.6+.12*(1-smoothstep(u,1.7,2.6))+.012*Math.sin(t*3)*(1-open),PARKED[1]+drop*1.1);car.rotation.x=.07*drop;car.pose(open,Math.max(.25,1-smoothstep(u,1.6,2.8)))
 hero?.face('hard',speaking(t,'hunter')?1:0)
 // He swings out under the raised door, straightens up and walks to his mark.
 if(hero){
 if(u<3.75){hero.play('drive',0);if(hero.root.parent!==car)car.add(hero.root);hero.root.position.set(-.40,SEAT,.18);hero.root.rotation.set(0,Math.PI,0)}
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
 else if(u<5.9){const k=smoothstep(u,2.5,5.9);from([-2.55,1.0,114.2],[-2.2,1.32,114.7],k);to([1.35,.95,115.75],[.95,1.08,115.65],k);aim(43)}
 else{const k=smoothstep(u,5.9,9.2),h=smoothstep(u,8.3,9.4);from([-.15,1.62,119.6],[START[0]-.02,1.66,117.2],k);eye.lerp(new T.Vector3(START[0],1.6,START[1]+.15),h);to([.9,1.35,112],[START[0]+.35,1.5,106],k);aim(lerp(50,77,h),.7);if(hero)hero.root.visible=h<.42}
 if(hero&&u<8)hero.root.visible=true
 api.street(t,dt,cam)
 show(api.scene,cam,{...lens,time:t,black:1-u/.45,lens:.8,rush:u>8.2?Math.sin(clamp((u-8.2)/1.2,0,1)*Math.PI)*.9:0})
 }
 // Hands the pictures and shapes of places no longer on screen back to the graphics card's
 // memory. They go up again by themselves if the film is ever played twice.
 function release(){
 if(!home||!sky)return
 view?.dispose()
 const free=o=>{if(o===home?.rifle)return;if((o.isMesh||o.isPoints||o.isLine)&&!o.isSprite){o.geometry.dispose();for(const m of [o.material].flat())for(const v of Object.values(m))if(v?.isTexture&&!v.isRenderTargetTexture&&v!==skyline)v.dispose()}o.children.forEach(free)}
 for(const o of [home?.world,sky?.world,hero?.root,caller?.root])if(o)free(o)
 }
 // Gets everything onto the graphics card and starts. going() says whether he is still waiting for it.
 async function prepare(going,progress){
 quiet=true;try{start();const list=made?again():pieces();let n=0
 for(const piece of list){if(!going())return;await piece();await idle(api.renderer);progress(++n/list.length)}
 made=true}finally{quiet=false}
 done=new Set();start()
 }
 return {later,get debug(){return {home,sky,hero}},prepare,tick,park,length:OPEN+END,car,stop(){sfx('hum',false);resetSparks(api.scene);api.hands(true);api.finer?.(false);park();release()}}
}
