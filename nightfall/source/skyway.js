import * as T from 'three'
import {current} from './quality'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {glow,texture,tube} from './city'
import {skyline} from './tower'
import {detailMaps} from './kit'
import modelURL from './models/city.glb?url'
import advertURL from '../assets/advert-BbnsHMdX.webp'
import marketURL from '../assets/market-DRZ64UfT.webp'

// Neo Tokyo from the air: a canyon of concrete towers with a lantern-lit market street far
// below. Whole fronts are covered with modelled window bays (tools/make_city.py); every window
// has a room behind it, worked out in the shader from where the eye is looking. Far towers are
// plain boxes that draw the same bays and the same rooms flat.
const STREET=-36,SHOP=4.8,BAY=3,FLOOR=3.2,CANYON=12.5,DETAIL=[34,46,74,74][current()],SPOTS=8
const STYLES=['office','flat','home','balcony']
// Openings of the four kinds of bay (x0,x1,y0,y1) and how deep the glass sits, as in make_city.py
const HOLES='mat4(-1.44,1.44,.92,2.86,-1.08,1.08,.95,2.55,-.55,.95,1.05,2.45,-1.15,1.15,.10,2.55)'
const model={}
export const cityReady=(()=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);return l.loadAsync(modelURL).then(g=>{g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(o.isMesh)model[o.name||o.parent.name]=o.geometry.clone().applyMatrix4(o.matrixWorld)})}).catch(e=>console.warn('city',e))})()
export const share={clock:{value:0},spots:{value:Array.from({length:SPOTS},()=>new T.Vector4())},tints:{value:Array.from({length:SPOTS},()=>new T.Vector3())}}
const COMMON=`
 uniform float clock;
 float h11(float n){return fract(sin(n*91.345)*47453.3);}
 float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
 // Wet air: teal overhead, lit red and amber by the street
 vec3 haze(vec3 c,vec3 p){vec3 d=p-cameraPosition;float far=length(d),k=1.-exp(-pow(far*.0082,1.5));float low=smoothstep(26.,-34.,p.y);
 vec3 air=mix(vec3(.020,.040,.054),vec3(.085,.048,.038),low*low)+vec3(.018,.012,.012)*exp(-abs(p.x)*.12)*low;return mix(c,air,k);}
 // What is behind one window: p on the glass, r the way the eye looks, both in the bay's own space
 vec3 room(vec3 p,vec3 r,float s,int kind){
 float lit=kind==0?.44:.40;bool on=fract(s*17.31)<lit;float hue=fract(s*53.7),deep=2.8+3.2*fract(s*5.3);
 vec3 tone=kind==0?mix(vec3(.72,.95,1.),vec3(1.,.90,.70),step(.45,hue)):hue<.62?vec3(1.,.60,.27):hue<.80?vec3(1.,.82,.58):hue<.92?vec3(.50,.78,1.):vec3(1.,.25,.42);
 r.z=min(r.z,-.04);vec3 q=p+vec3(0.,0.,.25);q.z=0.;vec3 lo=vec3(-1.46,.06,-deep),hi=vec3(1.46,3.0,0.);
 vec3 inv=1./(r+vec3(1e-5)),a=(lo-q)*inv,b=(hi-q)*inv,m=max(a,b);float t=min(m.x,min(m.y,m.z));vec3 hit=q+r*t;
 vec3 wall=mix(vec3(.55,.50,.42),vec3(.42,.46,.48),step(.5,fract(s*7.7)));
 vec3 lamp=vec3(0.,2.7,-deep*.5);float near=1./(1.+dot(hit-lamp,hit-lamp)*.45);vec3 c=wall*(.25+1.5*near);
 if(t==m.y){if(r.y>0.){vec2 g=abs(vec2(hit.x,fract(hit.z/1.9)-.5));c=mix(c*.8,vec3(3.4),step(g.x,kind==0?.55:.22)*step(g.y,kind==0?.16:.12));}else c=mix(vec3(.16,.10,.06),vec3(.12,.13,.14),step(.5,fract(s*3.1)))*(.4+1.6*near);}
 else if(t==m.z){vec2 g=vec2(floor(hit.x*2.2),floor(hit.y*2.6));float k=h21(g+s*97.);if(hit.y<2.3)c*=mix(.35+1.1*k,1.,step(.55,fract(s*11.9)));if(k>.93&&hit.y<1.9)c+=vec3(.2,.9,1.)*1.2;}
 else{float shelf=step(.12,fract(hit.y*1.7))*step(.5,h21(vec2(floor(hit.y*1.7),floor(hit.z*1.4))+s*31.));c*=1.-.6*shelf*step(hit.y,2.2);}
 // Desks, chairs and people stand half way in, dark against the light
 float tm=(-deep*.42-q.z)/r.z;if(tm<t){vec3 w=q+r*tm;float desk=step(w.y,.78+.25*step(.6,h21(vec2(floor(w.x*2.1),s*71.))))*step(.25,h21(vec2(floor(w.x*.9+s*9.),s*13.)));float px=(fract(s*29.)-.5)*1.8+.05*sin(clock*.4+s*40.),body=step(fract(s*41.),.30)*(step(length((w.xy-vec2(px,1.62))/vec2(.11,.14)),1.)+step(length((w.xy-vec2(px,.95))/vec2(.25,.58)),1.));c*=1.-.90*max(desk,min(1.,body));}
 float tv=step(.90,fract(s*61.));if(!on&&tv>0.){return vec3(.10,.26,.42)*near*(1.6+.8*sin(clock*5.+s*90.)*sin(clock*13.));}
 if(!on)return vec3(.006,.008,.010);
 // Blinds in offices, curtains in homes, drawn to a different place in each
 vec2 cloth;if(kind==0){float drop=2.86-1.9*smoothstep(.35,1.,fract(s*23.));cloth=vec2(step(drop,p.y),.45+.55*step(.45,fract(p.y*16.)));}
 else{float w=1.15*smoothstep(.15,.95,fract(s*37.));cloth=vec2(step(1.15-w*(.7+.3*fract(s*3.)),abs(p.x)),.55+.30*sin(p.x*70.)*sin(p.x*23.+s*9.));}
 vec3 through=tone*vec3(1.,.8,.62)*(.30+.35*fract(s*19.))*cloth.y;c=mix(c*tone,through,cloth.x);
 return c*(.75+1.0*fract(s*13.3));}
 vec3 grit;float soak;
`
// Neon near the wall lights it, and the street glows up from below
const NEON=`
 {vec3 nw=inverseTransformDirection(normal,viewMatrix),sum=vec3(0.);
 for(int i=0;i<${SPOTS};i++){vec3 d=spots[i].xyz-wp;float q=dot(d,d);sum+=tints[i]*max(0.,dot(nw,d)/sqrt(q)*.75+.25)*spots[i].w/(6.+q);}
 float up=exp(-max(0.,wp.y+${(-STREET).toFixed(1)})*.075);sum+=vec3(1.,.42,.18)*up*(.25+.75*max(0.,.5-nw.y*.5))*.55+vec3(1.,.45,.2)*up*up*up*2.2;
 totalEmissiveRadiance+=diffuseColor.rgb*sum*shade;}`
const WALL=`
 vec3 masonry(vec3 c,vec3 p,vec3 n,float s){
 vec2 at=abs(n.y)>.6?p.xz:abs(n.x)>abs(n.z)?p.zy:p.xy;grit=texture(relief,vec3(at*.55,1.)).rgb;float broad=texture(relief,vec3(at*.11+.3,3.)).b,fine=texture(relief,vec3(at*1.7,3.)).b;
 float run=noise2(vec2(at.x*3.1,at.y*.10+s*9.))*.6+noise2(vec2(at.x*9.,at.y*.22))*.4;soak=smoothstep(.42,.80,run);
 vec3 tint=s<.3?vec3(.88,.86,.80):s<.55?vec3(.60,.66,.72):s<.75?vec3(.74,.62,.54):vec3(.48,.50,.53);
 c*=tint*(.42+.85*grit.b)*(.45+.95*broad);c=mix(c,c*vec3(.36,.36,.34),soak*.8);c=mix(c,vec3(.15,.065,.03)*c.g*3.5,smoothstep(.72,.9,noise2(at*vec2(2.3,.35)+31.))*.5);return c*(.8+.4*fine);}
`
function finish(s){
 Object.assign(s.uniforms,share,{relief:{value:detailMaps()}})
 s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=haze(outgoingLight,wp);\n#include <opaque_fragment>')
}
// Material for the modelled pieces. kind: which room the glass shows.
function dressed(kind,env,wall=true){
 const m=new T.MeshStandardMaterial({vertexColors:true,envMap:env,envMapIntensity:1.0,side:kind===3||!wall?T.DoubleSide:T.FrontSide})
 m.onBeforeCompile=s=>{
 s.vertexShader='attribute vec2 uv1;'+(wall?'attribute float tone;':'')+'varying vec2 vKind,vShade;varying vec3 wp,own,look,vN;varying float seed,block;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 mat4 seat_=modelMatrix;
 #ifdef USE_INSTANCING
 seat_=modelMatrix*instanceMatrix;
 #endif
 vKind=uv;vShade=uv1;own=position;wp=(seat_*vec4(position,1.)).xyz;mat3 r3=mat3(normalize(seat_[0].xyz),normalize(seat_[1].xyz),normalize(seat_[2].xyz));vN=normalize(r3*normal);look=transpose(r3)*(wp-cameraPosition);vec3 foot=floor(seat_[3].xyz*2.+.5);seed=fract(sin(dot(foot,vec3(12.99,78.23,37.72)))*4375.5);block=${wall?'tone':'.4'};`)
 s.fragmentShader='varying vec2 vKind,vShade;varying vec3 wp,own,look,vN;varying float seed,block;uniform sampler2DArray relief;uniform vec4 spots['+SPOTS+'];uniform vec3 tints['+SPOTS+'];float group,shade;\n'+COMMON+WALL+s.fragmentShader
 .replace('#include <color_fragment>',`group=floor(vShade.x*8.+.5);shade=vShade.y*.85+.15;diffuseColor.rgb*=vColor.rgb*vColor.rgb;grit=vec3(.5);soak=.3;if(group<.5)diffuseColor.rgb=masonry(diffuseColor.rgb,wp,vN,block);`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=group>.5&&group<1.5?.05:clamp(vKind.x-.42*soak-(vN.y>.6?.45:0.)+(grit.b-.5)*.3,.12,1.);')
 .replace('#include <metalnessmap_fragment>','float metalnessFactor=vKind.y;')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n if(group<.5){vec3 tx=abs(vN.x)>.6?vec3(0.,0.,1.):vec3(1.,0.,0.),ty=abs(vN.y)>.6?vec3(0.,0.,1.):vec3(0.,1.,0.);vec2 tilt=(grit.rg*2.-1.)*.45;normal=normalize(normal+(viewMatrix*vec4(tx*tilt.x+ty*tilt.y,0.)).xyz);}')
 .replace('#include <lights_fragment_end>','irradiance*=shade;radiance*=shade;\n#if defined(USE_ENVMAP)\n iblIrradiance*=shade;\n#endif\n#include <lights_fragment_end>')
 .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 ${NEON}
 if(group>.5){if(group<1.5)totalEmissiveRadiance+=${kind<0?`mix(vec3(1.,.72,.42),vec3(.5,.8,1.),step(0.,own.z))*(.25+.35*smoothstep(.5,2.8,own.y))*(.6+.4*sin(own.x*3.1))`:`room(own,normalize(look),seed,${kind})`};
 else totalEmissiveRadiance+=vColor.rgb*vColor.rgb*(group<2.5?6.*smoothstep(-.2,.6,sin(clock*2.1+wp.z)):group<3.5?3.2:1.6);}`)
 finish(s)
 }
 m.customProgramCacheKey=()=>'skyway'+kind+wall
 return m
}
// The same fronts drawn flat, for towers too far away to need the models.
function flatFront(env){
 const m=new T.MeshStandardMaterial({envMap:env,envMapIntensity:.8,color:0xffffff})
 m.onBeforeCompile=s=>{
 s.vertexShader='attribute vec4 plan;varying vec4 vPlan;varying vec3 wp,vN;varying float block;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 vPlan=plan;vN=normal;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);wp=w.xyz;block=plan.w;`)
 s.fragmentShader='varying vec4 vPlan;varying vec3 wp,vN;varying float block;uniform sampler2DArray relief;uniform vec4 spots['+SPOTS+'];uniform vec3 tints['+SPOTS+'];float shade=1.;vec3 inside;float pane_;\n'+COMMON+WALL+s.fragmentShader
 .replace('#include <color_fragment>',`
 inside=vec3(0.);pane_=0.;grit=vec3(.5);soak=.3;vec3 n=normalize(vN);int kind=int(vPlan.z+.5);
 // across, up and into the wall
 vec3 ax=abs(n.x)>.5?vec3(0.,0.,-sign(n.x)):vec3(sign(n.z),0.,0.);float corner=abs(n.x)>.5?vPlan.y:vPlan.x;
 float u=dot(wp,ax)-corner*(ax.x+ax.z),y=wp.y+${(-STREET-SHOP).toFixed(1)};vec2 id=vec2(floor(u/${BAY}.),floor(y/${FLOOR}));vec2 f=vec2(u-(id.x+.5)*${BAY}.,y-id.y*${FLOOR});
 vec3 foot=vec3(wp-ax*f.x);foot.y=${(STREET+SHOP).toFixed(1)}+id.y*${FLOOR};foot+=n*.36;
 float s=fract(sin(dot(floor(foot*2.+.5),vec3(12.99,78.23,37.72)))*4375.5);vec4 hole=${HOLES}[kind];
 diffuseColor.rgb=masonry(vec3(.19),wp,n,block);
 if(abs(n.y)<.5&&y>0.){
 vec2 e=fwidth(vec2(u,y))*.7+.02;float in_=smoothstep(hole.x-e.x,hole.x+e.x,f.x)*smoothstep(hole.y+e.x,hole.y-e.x,f.x)*smoothstep(hole.z-e.y,hole.z+e.y,f.y)*smoothstep(hole.w+e.y,hole.w-e.y,f.y);
 float bars=smoothstep(.05+e.x,.05-e.x*.5,abs(fract((f.x-hole.x)/(hole.y-hole.x)*(kind==1||kind==2?2.:3.)+.5)-.5)*(hole.y-hole.x)*.45);
 vec3 d=normalize(wp-cameraPosition);inside=room(vec3(f,0.),vec3(dot(d,ax),d.y,dot(d,n)),s,kind)*in_*(1.-bars*.85);pane_=in_;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012),in_);
 float ledge=kind==3?smoothstep(.55,.0,abs(f.y-.4)):smoothstep(.12,.05,abs(f.y-.02));diffuseColor.rgb*=1.+.35*ledge-(kind==3?.0:.35*smoothstep(.55,.1,f.y)*step(.12,f.y));
 float col_=smoothstep(.16,.10,abs(abs(f.x)-1.5));diffuseColor.rgb*=1.+.25*col_;}
 `)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(clamp(.85-.45*soak,.2,1.),.06,pane_);')
 .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+NEON+'totalEmissiveRadiance+=inside;')
 finish(s)
 }
 return m
}
// Anything that glows by itself: signs, screens, shops, lanterns, lights of the traffic.
function shining(map,extra='',o={}){
 const m=new T.MeshBasicMaterial({map,...o})
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,share)
 s.vertexShader='varying vec3 wp;varying vec2 st;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 mat4 seat_=modelMatrix;
 #ifdef USE_INSTANCING
 seat_=modelMatrix*instanceMatrix;
 #endif
 wp=(seat_*vec4(position,1.)).xyz;st=uv;`)
 s.fragmentShader='varying vec3 wp;varying vec2 st;\n'+COMMON+s.fragmentShader.replace('#include <opaque_fragment>',extra+'\noutgoingLight=haze(outgoingLight,wp);\n#include <opaque_fragment>')
 }
 m.customProgramCacheKey=()=>'shine'+extra
 return m
}
const WORDS=[['焼き鳥','#ff4a34',1],['麺屋酔','#ff7a3a',0],['新東京','#46e6ff',0],['居酒屋','#ff3a55',1],['電脳街','#ff56c8',0],['三栄','#ff3040',0],['薬局','#5dff9a',1],['酒場','#ffb84a',0]]
export function signFaces(){
 return texture(2048,1024,(g,w,h)=>{WORDS.forEach(([word,color,box],i)=>{
 g.save();g.translate(i*256,0);g.beginPath();g.rect(0,0,256,1024);g.clip();const k=[...word],step=820/k.length
 if(box){const f=g.createLinearGradient(0,0,0,1024);f.addColorStop(0,color);f.addColorStop(.5,color);f.addColorStop(1,'#401010');g.fillStyle=color;g.fillRect(0,0,256,1024);g.globalAlpha=.35;for(let j=0;j<9;j++){g.fillStyle='#000';g.fillRect(0,110*j+4,256,3)}g.globalAlpha=1;g.strokeStyle='#fff';g.lineWidth=8;g.strokeRect(18,18,220,988)}
 else{g.fillStyle='#050608';g.fillRect(0,0,256,1024);tube(g,g=>g.strokeRect(20,20,216,984),color,7)}
 g.textAlign='center';g.textBaseline='middle';const size=Math.min(196,step*.88);g.font=`900 ${size}px "Noto Sans CJK JP","Hiragino Sans","Yu Gothic",sans-serif`
 k.forEach((c,j)=>{const y=100+step*(j+.5);if(box){g.fillStyle='#fff';g.fillText(c,128,y)}else tube(g,g=>g.strokeText(c,128,y),color,7)})
 // Grime along the bottom and dead patches
 g.globalAlpha=.35;for(let j=0;j<26;j++){g.fillStyle='#000';g.fillRect((j*53)%250,900+(j*31)%110,3+(j*7)%14,140)}g.restore()})})
}
// The koi: a body turned from a real outline, ragged fins with rays, all of it light.
export function koi(){
 const school=new T.Group(),u={clock:share.clock}
 const look=fin=>new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:fin?T.DoubleSide:T.FrontSide,blending:T.AdditiveBlending,
 vertexShader:`uniform float clock;varying vec2 v;varying vec3 n,e,p;void main(){v=uv;p=position;vec3 q=position;float back=smoothstep(.35,-1.5,q.x);q.z+=sin(clock*2.2+q.x*2.2)*.26*back*back+${fin?'sin(clock*3.1+uv.x*7.+uv.y*3.)*.05*uv.y':'0.'};n=normalMatrix*normal;vec4 w=modelViewMatrix*vec4(q,1.);e=-w.xyz;gl_Position=projectionMatrix*w;}`,
 fragmentShader:`uniform float clock;varying vec2 v;varying vec3 n,e,p;
 float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*4375.5);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(e))),1.7),line=.80+.20*sin(gl_FragCoord.y*1.6),flick=.94+.06*sin(clock*31.);vec3 c;
 ${fin?`float ray=.35+.65*pow(.5+.5*cos(v.x*130.),2.);float edge=smoothstep(1.,.75,v.y+.12*ns(vec2(v.x*22.,3.)));c=mix(vec3(1.,.40,.10),vec3(1.,.72,.42),v.y)*(ray*.55+.10)*edge*(1.-.45*v.y);`
 :`vec2 g=vec2(v.x*46.,v.y*30.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;float body=smoothstep(.10,.20,v.x)*smoothstep(1.,.93,v.x);float scale=smoothstep(.28,.50,length(f*vec2(1.,.9)+vec2(.16,0.)))*body;
 float patch_=smoothstep(.44,.56,ns(p.xy*2.3+4.)+.25*ns(p.xy*6.));c=mix(vec3(1.,.24,.05),vec3(1.,.66,.36),patch_)*(.30+.62*scale)+vec3(1.,.55,.25)*rim*.9;
 vec2 eye=vec2(p.x-1.20,p.y-.10);float r=length(eye);c=mix(c,vec3(1.,.85,.5)*1.3,smoothstep(.085,.07,r));c=mix(c,vec3(.02,0.,0.),smoothstep(.05,.04,r));
 float gill=smoothstep(.022,.0,abs(length(vec2(p.x-1.22,p.y*.9))-.42))*step(p.x,1.2);c+=vec3(1.,.6,.3)*gill*.7;c*=1.-.6*smoothstep(.03,.0,abs(p.y+.10-(p.x-1.42)*.2))*step(1.36,p.x);`}
 gl_FragColor=vec4(c*line*flick*.95,1.);}`})
 const skin=look(false),fins=look(true)
 // Outline: x along the fish, half height and half width
 const OUT=[[1.56,.03,.03],[1.52,.10,.08],[1.42,.18,.15],[1.22,.29,.23],[.95,.38,.29],[.6,.45,.32],[.2,.45,.30],[-.25,.37,.24],[-.7,.26,.15],[-1.1,.17,.08],[-1.35,.15,.05]]
 const shape=k=>{const a=k*(OUT.length-1),i=Math.min(OUT.length-2,Math.floor(a)),f=a-i,e=f*f*(3-2*f);return OUT[i].map((v,j)=>j?v+(OUT[i+1][j]-v)*e:v+(OUT[i+1][j]-v)*f)}
 const body=new T.PlaneGeometry(1,1,72,36),at=body.attributes.position
 for(let i=0;i<at.count;i++){const k=at.getX(i)+.5,a=(at.getY(i)+.5)*Math.PI*2,[x,h,w]=shape(k),s=Math.sin(a),c=Math.cos(a);at.setXYZ(i,x,h*c*(c<0?.92:1)+.04*Math.sin(k*3),w*s)}
 body.computeVertexNormals();school.add(new T.Mesh(body,skin))
 // A fin grows from a line on the body to a line in the water
 const fin=(root,tip,rag=.05)=>{const g=new T.PlaneGeometry(1,1,24,8),a=g.attributes.position,A=new T.CatmullRomCurve3(root.map(p=>new T.Vector3(...p))),B=new T.CatmullRomCurve3(tip.map(p=>new T.Vector3(...p)));for(let i=0;i<a.count;i++){const u=a.getX(i)+.5,v=a.getY(i)+.5,p=A.getPoint(u).lerp(B.getPoint(u),v*(1-rag*Math.abs(Math.sin(u*19))));a.setXYZ(i,p.x,p.y,p.z)}g.computeVertexNormals();const m=new T.Mesh(g,fins);school.add(m)}
 fin([[.55,.42,0],[.1,.44,0],[-.45,.30,0],[-.8,.24,0]],[[.42,.80,0],[-.15,.95,.02],[-.75,.72,0],[-1.02,.42,0]],.1)
 fin([[-1.2,.12,0],[-1.33,0,0],[-1.2,-.12,0]],[[-2.05,.78,.05],[-1.78,.02,0],[-2.0,-.72,-.05]],.12)
 fin([[-.55,-.28,0],[-.85,-.20,0]],[[-.85,-.72,0],[-1.15,-.45,0]],.1)
 for(const s of [-1,1]){fin([[.85,-.22,.24*s],[.62,-.30,.22*s]],[[.62,-.66,.78*s],[.10,-.62,.62*s]],.1);fin([[.0,-.40,.12*s],[-.2,-.36,.10*s]],[[-.15,-.80,.32*s],[-.52,-.66,.26*s]],.1);fin([[1.46,-.07,.06*s],[1.42,-.09,.06*s]],[[1.50,-.32,.18*s],[1.44,-.34,.18*s]],0)}
 return school
}
// Sanei's own advertisement: a strand of DNA thirty storeys tall turning in the middle of the
// canyon, with a ring of words round it. It is only light, and the traffic flies through it.
const HELIX=[0,0,-92]
export function strand(){
 const g=new T.Group(),R=5.2,H=58,TURN=.21,u={clock:share.clock}
 const light=(extra='')=>new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
 vertexShader:`varying vec3 p,n,e;varying vec2 v;void main(){v=uv;vec4 q=vec4(position,1.);vec3 m=normal;
 #ifdef USE_INSTANCING
 q=instanceMatrix*q;m=mat3(instanceMatrix)*m;
 #endif
 p=q.xyz;n=normalMatrix*m;vec4 w=modelViewMatrix*q;e=-w.xyz;gl_Position=projectionMatrix*w;}`,
 fragmentShader:`varying vec3 p,n,e;varying vec2 v;uniform float clock;float h(float x){return fract(sin(x*12.99)*4375.5);}
 void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(e))),1.4),line=.72+.28*sin(p.y*22.-clock*6.),ends=smoothstep(${(H/2).toFixed(1)},${(H/2-9).toFixed(1)},abs(p.y)),band=pow(.5+.5*sin(p.y*.34-clock*1.7),8.),tear=step(.985,h(floor(p.y*1.3)+floor(clock*9.)*3.1));
 vec3 c=vec3(.07,.42,.70)*(.14+rim*.72)+vec3(.35,.85,1.)*band*.55;${extra}gl_FragColor=vec4(c*line*ends*(1.+tear*1.8)*(.94+.06*sin(clock*29.)),1.);}`})
 const body=light(),rung=light('float mid=abs(v.y-.5);c=mix(vec3(1.,.16,.12),vec3(.16,.75,1.),step(.5,h(floor(p.y*1.05+.5)+3.)+(v.y>.5?.3:-.3)))*(.45+.6*rim)*step(.012,mid);')
 for(const s of [0,Math.PI]){const pts=[];for(let i=0;i<=120;i++){const y=-H/2+H*i/120;pts.push(new T.Vector3(Math.cos(y*TURN+s)*R,y,Math.sin(y*TURN+s)*R))}g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),260,.62,12),body))}
 // Beads up the two rails, and the pairs between them
 const o=new T.Object3D(),n=56,pairs=new T.InstancedMesh(new T.CylinderGeometry(.21,.21,R*2,10,1,true),rung,n),beads=new T.InstancedMesh(new T.SphereGeometry(.98,18,12),body,n*2)
 for(let i=0;i<n;i++){const y=-H/2+H*(i+.5)/n,a=y*TURN;o.position.set(0,y,0);o.rotation.set(0,-a,Math.PI/2);o.updateMatrix();pairs.setMatrixAt(i,o.matrix);for(const s of [0,1]){o.position.set(Math.cos(a+s*Math.PI)*R,y,Math.sin(a+s*Math.PI)*R);o.rotation.set(0,0,0);o.updateMatrix();beads.setMatrixAt(i*2+s,o.matrix)}}
 g.add(pairs,beads)
 const words=texture(4096,256,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);c.textBaseline='middle';c.font='900 168px "Noto Sans CJK JP","Hiragino Sans","Yu Gothic","IPAGothic",sans-serif';c.fillStyle='#9fefff';c.fillText('三栄バイオ',60,136);c.fillText('進化は所有できる',2120,136);c.font='600 128px "Barlow Condensed",sans-serif';c.fillStyle='#ff5a48';c.fillText('SANEI LABS',1010,138);c.fillText('EVOLUTION, OWNED.',3480-20,138,600);c.fillStyle='#2aa8c8';c.fillRect(0,16,w,8);c.fillRect(0,232,w,8)})
 words.wrapS=T.RepeatWrapping;const ring=new T.Mesh(new T.CylinderGeometry(9.4,9.4,3.9,96,1,true),new T.ShaderMaterial({uniforms:{...u,map:{value:words}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying vec2 v;varying float y;void main(){v=uv;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D map;uniform float clock;varying vec2 v;varying float y;void main(){vec2 q=vec2(gl_FrontFacing?v.x:1.-v.x,v.y);vec3 c=texture2D(map,q).rgb;gl_FragColor=vec4(c*(gl_FrontFacing?1.35:.28)*(.78+.22*sin(y*26.-clock*8.)),1.);}'}))
 g.add(ring);g.turn=t=>{pairs.parent.rotation.y=t*.22;ring.rotation.y=-t*.42;ring.position.y=5.5+Math.sin(t*.6)*.8};return g
}
// His own window, seen from the street side: blinds, a red sign over the way, and a man sitting still.
function lodger(){
 const face=texture(512,512,(g,w,h)=>{
 const f=g.createLinearGradient(0,0,w,h);f.addColorStop(0,'#5a1210');f.addColorStop(.45,'#c0582a');f.addColorStop(1,'#e8a860');g.fillStyle=f;g.fillRect(0,0,w,h)
 const q=g.createRadialGradient(330,150,10,330,150,250);q.addColorStop(0,'rgba(255,230,170,.95)');q.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=q;g.fillRect(0,0,w,h)
 // Shelves behind him, then the man, head down, elbows on his knees
 g.fillStyle='rgba(30,10,8,.62)';for(let i=0;i<4;i++){g.fillRect(360,190+i*62,152,8);for(let j=0;j<7;j++)g.fillRect(366+j*21,160+i*62+((j*17)%20),15,34)}
 g.filter='blur(3px)';g.fillStyle='#0a0505';g.beginPath();g.ellipse(196,318,41,52,.16,0,7);g.fill();g.beginPath();g.moveTo(34,512);g.bezierCurveTo(38,436,70,404,150,384);g.lineTo(166,340);g.lineTo(224,344);g.lineTo(232,386);g.bezierCurveTo(300,402,330,440,338,512);g.fill();g.beginPath();g.ellipse(200,296,45,40,.2,0,7);g.fill();g.filter='none'
 g.fillStyle='rgba(8,4,4,.55)';for(let y=0;y<h*.62;y+=17)g.fillRect(0,y,w,8);g.fillStyle='#070606';g.fillRect(w/2-7,0,14,h);g.fillRect(0,0,w,10);g.fillRect(0,h-10,w,10);g.fillRect(0,0,10,h);g.fillRect(w-10,0,10,h)})
 return new T.Mesh(new T.PlaneGeometry(2.5,1.92),shining(face,'outgoingLight*=1.55*(.86+.14*step(-.2,sin(clock*17.)*sin(clock*5.3)));'))
}
export function skyway(env){
 const world=new T.Scene(),o=new T.Object3D(),plans=[],spots=[],signs=[],roofs=[],rails=[],bridges=[],screens=[]
 world.background=new T.Color(.020,.036,.048)
 let seed=11;const r=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=(a,b)=>a+r()*(b-a)
 // ---- Plan of the canyon -------------------------------------------------
 for(const s of [-1,1]){
 let z=34,i=0
 while(z>-330){
 const n=5+Math.floor(r()*4),w=5+Math.floor(r()*3),low=(i+(s>0?1:0))%3===1,floors=low?8+Math.floor(r()*3):i%3===2?15+Math.floor(r()*5):25+Math.floor(r()*9),x=s*(CANYON+Math.round(r()*2)),style=[2,0,3,1,2,3][Math.floor(r()*6)]
 plans.push({s,x,z0:z-n*BAY,z1:z,n,w,floors,style,front:true,top:STREET+SHOP+floors*FLOOR,tone:r()});z-=n*BAY+(i%4===3?7:2.4+r()*2);i++
 }
 for(let lane=1;lane<4;lane++)for(z=30-lane*9;z>-360;z-=30+lane*7){const n=7+Math.floor(r()*3),w=7+Math.floor(r()*3),floors=17+lane*5+Math.floor(r()*12);plans.push({s,x:s*(CANYON+lane*29-6+r()*5),z0:z-n*BAY,z1:z,n,w,floors,style:Math.floor(r()*4),top:STREET+SHOP+floors*FLOOR,tone:r()})}
 }
 // ---- Towers -------------------------------------------------------------
 const plain=flatFront(env),boxes=new T.InstancedMesh(new T.BoxGeometry(1,1,1),plain,plans.length),plan=new Float32Array(plans.length*4),kinds=STYLES.map((n,i)=>dressed(i,env)),steel=dressed(-1,env,false)
 plans.forEach((b,i)=>{
 const inset=b.front?.36:0,cx=b.x+b.s*b.w*BAY/2,cz=(b.z0+b.z1)/2;b.cx=cx;b.cz=cz
 o.position.set(cx,(b.top+STREET)/2,cz);o.rotation.set(0,0,0);o.scale.set(b.w*BAY-inset*2,b.top-STREET,b.n*BAY-inset*2);o.updateMatrix();boxes.setMatrixAt(i,o.matrix);plan.set([b.x,b.z0,b.style,b.tone],i*4)
 // Rail round the roof, plant on top
 const W=b.w*BAY,D=b.n*BAY,y=b.top+.42;for(const [px,pz,sx,sz] of [[cx-W/2+.12,cz,.3,D+.1],[cx+W/2-.12,cz,.3,D+.1],[cx,cz-D/2+.12,W+.1,.3],[cx,cz+D/2-.12,W+.1,.3]])rails.push([px,y,pz,sx,1.0,sz])
 if(b.top<34||!b.front)roofs.push([cx-b.s*(W/2-5.6),b.top,cz+pick(-1,1)*(D/2-5.4),b.s>0?0:Math.PI])
 if(!b.front)return
 // Fronts made of real bays: the side on the canyon and the two ends
 const cells=[];for(let f=0;f<b.floors;f++){const y=STREET+SHOP+f*FLOOR;for(let j=0;j<b.n;j++)cells.push([b.x,y,b.z0+(j+.5)*BAY,-b.s*Math.PI/2]);for(let j=0;j<Math.min(3,b.w);j++){const x=b.x+b.s*(j+.5)*BAY;cells.push([x,y,b.z1,0],[x,y,b.z0,Math.PI])}}
 const g=model[STYLES[b.style]];if(!g)return
 b.bays=new T.InstancedMesh(g.clone(),kinds[b.style],cells.length);b.bays.geometry.setAttribute('tone',new T.InstancedBufferAttribute(new Float32Array(cells.length).fill(b.tone),1));cells.forEach(([x,y,z,a],k)=>{o.position.set(x,y,z);o.rotation.set(0,a,0);o.scale.setScalar(1);o.updateMatrix();b.bays.setMatrixAt(k,o.matrix)});b.bays.computeBoundingSphere();b.bays.visible=false;world.add(b.bays)
 // Signs down the corner nearest the eye, small ones crowding in towards the street
 const side=(y,size,word,z)=>signs.push({x:b.x-b.s*2.3*size,y,z,size,word,s:b.s})
 side(Math.min(b.top-6*1.1,pick(-14,12)),pick(1.0,1.45),Math.floor(r()*8),b.z1-.9);if(r()>.45)side(pick(-20,-8),pick(.8,1.1),Math.floor(r()*8),(b.z0+b.z1)/2)
 for(let k=0;k<3;k++)side(STREET+pick(6,14),pick(.36,.62),Math.floor(r()*8),b.z0+(k+.4)*b.n*BAY/3)
 if(b.top<0)screens.push({x:cx-b.s*(W/2-6.5),y:b.top,z:b.z0+4.6,tint:screens.length%2})
 })
 boxes.geometry.setAttribute('plan',new T.InstancedBufferAttribute(plan,4));boxes.frustumCulled=false;world.add(boxes)
 const many=(geometry,material,list,set)=>{if(!geometry||!list.length)return;const m=new T.InstancedMesh(geometry,material,list.length);list.forEach((v,i)=>{o.rotation.set(0,0,0);o.scale.setScalar(1);set(v,i,m);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.frustumCulled=false;world.add(m);return m}
 const slab=new T.BoxGeometry(1,1,1);{const n=slab.attributes.position.count,c=new Float32Array(n*3).fill(.45),k=new Float32Array(n*2),q=new Float32Array(n*2);for(let i=0;i<n;i++){k[i*2]=.8;q[i*2+1]=1}slab.setAttribute('color',new T.BufferAttribute(c,3));slab.setAttribute('uv',new T.BufferAttribute(k,2));slab.setAttribute('uv1',new T.BufferAttribute(q,2))}
 many(slab,steel,rails,([x,y,z,a,b,c])=>{o.position.set(x,y,z);o.scale.set(a,b,c)})
 many(model.roof,steel,roofs,([x,y,z,a])=>{o.position.set(x,y,z);o.rotation.y=a})
 // Covered bridges from one side to the other
 for(const [z,y] of [[-46,-12],[-104,17],[-150,-17],[-196,8],[-262,-9]])bridges.push([z,y]);many(model.bridge,steel,bridges,([z,y])=>{o.position.set(0,y,z);o.scale.set((CANYON*2+5)/20,1,1)})
 // ---- Signs and screens --------------------------------------------------
 const faces=signFaces(),SIGN=new T.PlaneGeometry(2.2,9);many(model.signframe,steel,signs,v=>{o.position.set(v.x,v.y,v.z);o.scale.setScalar(v.size);if(v.s>0)o.scale.x*=-1})
 {const pos=[],uv=[],idx=[];for(const v of signs)for(const f of [1,-1]){const b=pos.length/3,a=SIGN.attributes;for(let i=0;i<4;i++){pos.push(v.x+a.position.getX(i)*v.size*f,v.y+a.position.getY(i)*v.size,v.z+f*.16*v.size);uv.push((v.word+.02+a.uv.getX(i)*.96)/8,a.uv.getY(i))}idx.push(b,b+2,b+1,b+2,b+3,b+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);const m=new T.Mesh(g,shining(faces,'outgoingLight*=1.7*(h11(floor(st.x*8.)+floor(wp.z*.2))>.86?.55+.45*step(.2,sin(clock*23.)*sin(clock*7.1)):1.);'));m.frustumCulled=false;world.add(m)}
 for(const v of signs)if(v.size>.7)spots.push({p:new T.Vector3(v.x,v.y,v.z+1),c:new T.Color(WORDS[v.word][1]).multiplyScalar(1),k:46*v.size})
 const advert=new T.TextureLoader().load(advertURL);advert.colorSpace=T.SRGBColorSpace;advert.anisotropy=4
 many(model.hoarding,steel,screens,v=>o.position.set(v.x,v.y,v.z))
 screens.forEach((v,i)=>{const m=new T.Mesh(new T.PlaneGeometry(8,12),shining(advert,`{vec2 q=st*vec2(96.,144.),f=fract(q)-.5;float d=smoothstep(.62,.30,length(f)),far=smoothstep(26.,70.,length(wp-cameraPosition));outgoingLight*=mix(d*1.7,1.,far)*1.5*(.93+.07*sin(st.y*40.-clock*5.));${v.tint?'outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.4)))*vec3(.35,1.15,1.35),.75);':''}float cut=step(.985,h21(vec2(floor(st.y*24.),floor(clock*9.))));outgoingLight*=1.-.6*cut;}`));m.position.set(v.x,v.y+9,v.z+.02);world.add(m);spots.push({p:new T.Vector3(v.x,v.y+9,v.z+3),c:v.tint?new T.Color(.3,.9,1):new T.Color(1,.25,.22),k:150})})
 // ---- The street far below -----------------------------------------------
 const market=new T.TextureLoader().load(marketURL);market.colorSpace=T.SRGBColorSpace;market.anisotropy=8
 {const pos=[],uv=[],idx=[];for(const b of plans)if(b.front)for(let j=0,n=Math.max(1,Math.round(b.n*BAY/12));j<n;j++){const L=b.n*BAY/n,z0=b.z0+j*L,k=Math.floor(r()*4),x=b.x-b.s*.12,q=pos.length/3,flip=b.s>0;for(const [a,h] of [[0,0],[1,0],[0,1],[1,1]]){pos.push(x,STREET+h*4.6,flip?z0+(1-a)*L:z0+a*L);uv.push(.004+a*.992,(3-k+.01+h*.98)/4)}flip?idx.push(q,q+2,q+1,q+1,q+2,q+3):idx.push(q,q+1,q+2,q+1,q+3,q+2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);const m=new T.Mesh(g,shining(market,'outgoingLight*=2.1;',{side:T.DoubleSide}));m.frustumCulled=false;world.add(m)}
 const road=new T.Mesh(new T.PlaneGeometry(60,420),new T.ShaderMaterial({uniforms:share,vertexShader:'varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:COMMON+`varying vec3 wp;void main(){
 vec2 p=wp.xz;float x=abs(p.x),wet=smoothstep(.38,.62,noise2(p*vec2(.45,.16))),rip=noise2(p*vec2(5.,1.2)+clock*.3)-.5;vec3 c=vec3(.016,.017,.019)*(.6+.8*noise2(p*3.));
 // Paving, kerb, crossings and centre line
 c=mix(c,vec3(.034,.033,.032)*(.7+.5*step(.06,fract(p.x*1.1))*step(.06,fract(p.y*1.1))),step(7.2,x));c+=vec3(.05)*step(abs(x-7.2),.12);float cross_=step(mod(p.y+4.,46.),3.4);c=mix(c,vec3(.20,.20,.19)*(.5+.5*noise2(p*2.)),cross_*step(x,6.8)*step(.5,fract(p.x*.62)));c+=vec3(.10,.085,.04)*step(x,.09)*step(.45,fract(p.y*.2))*(1.-cross_);
 // Shops and lanterns lie in the wet as long smears
 float cell=floor((p.y+rip*2.)/6.);vec3 neon=mix(vec3(1.,.30,.10),mix(vec3(.12,.75,1.),vec3(1.,.18,.42),step(.5,h11(cell+7.))),step(.55,h11(cell+sign(p.x)*31.)));
 c+=neon*exp(-abs(x-10.5+rip*.8)*.36)*(.10+.75*wet)*(.5+.5*h11(cell+3.));c+=vec3(1.,.36,.10)*(.05+.30*wet)*(.5+.5*sin((p.y+rip*3.)*.785))*exp(-x*.10);
 gl_FragColor=vec4(haze(c,wp),1.);
 #include <colorspace_fragment>
 }`}));road.rotation.x=-Math.PI/2;road.position.set(0,STREET,-150);world.add(road)
 // Strings of paper lanterns, their cords, and people under umbrellas
 const paper=[],cords=[];for(let z=26;z>-320;z-=6.5){const y=STREET+pick(5.6,8.2),a=pick(-2,2),n=9;for(let i=0;i<=n;i++){const k=i/n,x=-CANYON+k*CANYON*2,q=[x,y-1.9*Math.sin(k*Math.PI),z+a*(k-.5)];if(i&&i<n)paper.push([...q,pick(.75,1.1),r()]);if(i<n){const k2=(i+1)/n;cords.push(...q.slice(0,1),q[1]+.4,q[2],-CANYON+k2*CANYON*2,y-1.9*Math.sin(k2*Math.PI)+.4,z+a*(k2-.5))}}}
 const lantern=new T.SphereGeometry(.42,14,10);{const p=lantern.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setXYZ(i,p.getX(i)*(1+.04*Math.cos(y*60)),y*1.12,p.getZ(i)*(1+.04*Math.cos(y*60)))}}
 many(lantern,shining(null,'{float rib=.8+.2*cos(st.y*75.),mid=smoothstep(.0,.45,st.y)*smoothstep(1.,.62,st.y);outgoingLight*=(.5+2.1*mid)*rib;if(st.y<.07||st.y>.93)outgoingLight=vec3(.02);}'),paper,(v,i,m)=>{o.position.set(v[0],v[1],v[2]);o.scale.setScalar(v[3]);m.setColorAt(i,new T.Color().setRGB(1,v[4]>.8?.55:.20+.12*v[4],v[4]>.8?.18:.05))})
 {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(cords,3));const l=new T.LineSegments(g,new T.LineBasicMaterial({color:0x0a0807}));l.frustumCulled=false;world.add(l)}
 const crowd=[];for(let i=0;i<420;i++){const side=r()>.5?1:-1;crowd.push({x:side*(r()>.35?pick(7.6,11.4):pick(1,7)),z:pick(-315,24),v:pick(.6,1.4)*(r()>.5?1:-1),c:r(),h:pick(1.5,1.8)})}
 const brolly=new T.ConeGeometry(.55,.26,8,1,true),coat=new T.CylinderGeometry(.13,.22,1.35,6),cloth=new T.MeshStandardMaterial({roughness:.35,side:T.DoubleSide,envMap:env});cloth.onBeforeCompile=s=>{s.vertexShader='varying vec3 wp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;');s.fragmentShader='varying vec3 wp;\n'+COMMON+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.2,.55,.25)*.8;');finish(s)}
 const tops=many(brolly,cloth,crowd,(v,i,m)=>{m.setColorAt(i,new T.Color().setHSL(v.c,v.c>.6?.6:.05,v.c>.85?.45:.07))}),coats=many(coat,cloth,crowd,(v,i,m)=>{m.setColorAt(i,new T.Color().setHSL(v.c*3%1,.2,.05))})
 // ---- Traffic: low cars in lanes, each with its lamps and a wash of light -
 const wedge=new T.BoxGeometry(1.9,.62,4.2,4,3,6);{const p=wedge.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const e=Math.abs(z)/2.1;if(y>.1){x*=.74;z*=.62;y+=.16*(1-e)}else x*=1-.12*e*e;p.setXYZ(i,x,y,z)}wedge.computeVertexNormals()}
 const hull=new T.MeshStandardMaterial({color:0x0c0f13,roughness:.18,metalness:.6,envMap:env,envMapIntensity:1.6});hull.onBeforeCompile=s=>{s.vertexShader='varying vec3 wp;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;');s.fragmentShader='varying vec3 wp;\n'+COMMON+s.fragmentShader;finish(s)}
 const lanes=[];for(let i=0;i<46;i++){const away=i%2;lanes.push({x:(away?6.6:-6.8)+((i*7)%3-1)*1.3,y:[-13,-6,14,20][i%4]+((i*13)%5)*.5,z:-((i*53)%330),v:away?17+i%9:-32-i%11,away})}
 const hulls=many(wedge,hull,lanes,()=>{}),flare=texture(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);for(const [i,a] of [[0,1],[.08,.8],[.25,.25],[1,0]])q.addColorStop(i,'rgba(255,255,255,'+a+')');g.fillStyle=q;g.fillRect(0,0,128,128)})
 const beads=new Float32Array(lanes.length*4*3),hues=new Float32Array(lanes.length*4*3),lampG=new T.BufferGeometry();lampG.setAttribute('position',new T.BufferAttribute(beads,3));lampG.setAttribute('color',new T.BufferAttribute(hues,3))
 lanes.forEach((l,i)=>{for(let k=0;k<4;k++)hues.set(k<2?[1.6,.16,.07]:[1.3,1.5,1.7],(i*4+k)*3)});const lampsOn=new T.Points(lampG,new T.PointsMaterial({size:2.1,map:flare,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));lampsOn.frustumCulled=false;world.add(lampsOn)
 // ---- Air: steam off the roofs, a search light, far city, cloud ----------
 const puff=texture(256,256,g=>{for(let i=0;i<60;i++){const x=128+Math.cos(i*2.4)*i*1.25,y=128+Math.sin(i*2.4)*i*1.25,q=g.createRadialGradient(x,y,0,x,y,44);q.addColorStop(0,'rgba(255,255,255,.055)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,256,256)}}),steam=[]
 for(const b of plans)if(b.front&&b.top<16)for(let k=0;k<5;k++){const s=new T.Sprite(new T.SpriteMaterial({map:puff,transparent:true,depthWrite:false,color:b.top<0?0x8a7f78:0x5e7480,opacity:.3}));world.add(s);steam.push({s,x:b.cx-b.s*4,y:b.top+1,z:b.cz+(k-2)*.5,k:k/5+r()*.1})}
 const beamer=(x,y,z)=>{const g=new T.Group(),m=new T.Mesh(new T.CylinderGeometry(.35,7,60,32,1,true).translate(0,-30,0),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:share,vertexShader:'varying vec2 v;varying vec3 n,e;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec2 v;varying vec3 n,e;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),2.2);gl_FragColor=vec4(vec3(.62,.80,.92)*f*pow(v.y,1.6)*.20,1.);}'}));g.add(m);glow(g,0,0,0,5,5,0xd8f0ff);g.position.set(x,y,z);world.add(g);return g}
 const search=[beamer(-CANYON-3,33,-118),beamer(CANYON+4,24,-222)]
 const back=new T.Mesh(new T.PlaneGeometry(420,210),new T.MeshBasicMaterial({map:skyline,color:0x6f8a98}));back.position.set(0,38,-395);world.add(back);const behind=back.clone();behind.rotation.y=Math.PI;behind.position.z=150;world.add(behind)
 const fish=koi();fish.scale.setScalar(4.6);world.add(fish);const halo=glow(world,0,0,0,30,17,0xff5a1c);halo.material.opacity=.20;const fishSpot={p:fish.position,c:new T.Color(1,.40,.12),k:420};spots.push(fishSpot)
 const helix=strand();helix.position.set(...HELIX);world.add(helix);let swim=-152;const helixSpots=[-14,4,20].map(y=>({p:new T.Vector3(HELIX[0],y,HELIX[2]),c:new T.Color(.16,.62,1),k:330}));spots.push(...helixSpots)
 // The flat on the canyon wall he looks out of
 const own=plans.find(b=>b.front&&b.s<0&&b.z0<-20&&b.floors>24)||plans.find(b=>b.front&&b.s<0),flat=lodger(),home={x:own.x-.10,y:STREET+SHOP+FLOOR*13+1.72,z:own.z0+BAY*(Math.floor(own.n/2)+.5)};flat.position.set(home.x+.62,home.y,home.z);flat.rotation.y=Math.PI/2;world.add(flat)
 const drops=new Float32Array(2200*6);for(let i=0;i<2200;i++){const x=(r()-.5)*28,y=(r()-.5)*22,z=-r()*38;drops.set([x,y,z,x+.02,y+.30,z+.05],i*6)}
 const rain=new T.LineSegments(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(drops,3)),new T.LineBasicMaterial({color:0xa8d4ec,transparent:true,opacity:.17,depthWrite:false}));rain.frustumCulled=false
 world.add(rain,new T.HemisphereLight(0x6f9cb8,0x4a2c22,1.05));const key=new T.DirectionalLight(0xa8d0ec,1.0);key.position.set(-5,10,6);world.add(key)
 const glossy=[...kinds,steel,plain,cloth,hull],q=new T.Vector3()
 return {world,rain,plans,home,helix,
 // Moves the advertisement down the canyon; and the koi with it; no
 // argument puts them back where they stand
 strand(x=HELIX[0],z=HELIX[2],pool=-152){swim=pool;helix.position.set(x,0,z);for(const s of helixSpots){s.p.x=x;s.p.z=z}},
 far(){for(const b of plans)if(b.bays)b.bays.visible=false},
 shine(map){for(const m of glossy)m.envMap=map},
 // eye: where it is seen from, so that only what is near is built out
 tick(t,eye){
 share.clock.value=t
 lanes.forEach((l,i)=>{const z=-(((-l.z-l.v*t*-1)%330+330)%330)+10,y=l.y+.15*Math.sin(t*1.3+i);o.position.set(l.x,y,z);o.scale.setScalar(eye&&Math.hypot(l.x-eye.x,y-eye.y,z-eye.z)<11?1e-4:1);o.rotation.set(0,l.away?0:Math.PI,0);o.updateMatrix();hulls.setMatrixAt(i,o.matrix);const d=l.away?1:-1;for(let k=0;k<4;k++){const f=k<2?1:-1;beads.set([l.x+(k%2?-.62:.62),o.scale.x<.5?-900:y,z+d*f*(k<2?2.0:2.2)],(i*4+k)*3)}})
 hulls.instanceMatrix.needsUpdate=true;lampG.attributes.position.needsUpdate=true
 crowd.forEach((c,i)=>{const z=c.z+Math.sin(t*.05*c.v+i)*8;o.rotation.set(0,0,0);o.scale.setScalar(1);o.position.set(c.x,STREET+c.h+.18,z);o.updateMatrix();tops.setMatrixAt(i,o.matrix);o.position.y=STREET+.72;o.updateMatrix();coats.setMatrixAt(i,o.matrix)});tops.instanceMatrix.needsUpdate=coats.instanceMatrix.needsUpdate=true
 for(const p of steam){const k=(p.k+t*.11)%1;p.s.position.set(p.x+k*3.2,p.y+k*11,p.z+k*2);p.s.scale.setScalar(2.4+k*10);p.s.material.opacity=.36*Math.sin(Math.PI*Math.min(1,k*1.05))*(1-k*.4);p.s.material.rotation=p.k*9+k}
 search[0].rotation.set(-.5+.2*Math.sin(t*.5),0,.5+.25*Math.sin(t*.37));search[1].rotation.set(-.2,0,-.8+.3*Math.sin(t*.43+2))
 helix.turn(t)
 fish.position.set(1.5+1.2*Math.sin(t*.4),12.5+.9*Math.sin(t*.7),swim+3*Math.cos(t*.31));fish.rotation.set(0,Math.PI-.55+.18*Math.sin(t*.45),.06*Math.sin(t*.8));halo.position.copy(fish.position)
 if(eye){for(const b of plans)if(b.bays)b.bays.visible=b.z0-DETAIL<eye.z&&b.z1+DETAIL>eye.z
 // The strongest lamps round about light the walls
 spots.sort((a,b)=>b.k/(30+q.copy(b.p).sub(eye).lengthSq())-a.k/(30+q.copy(a.p).sub(eye).lengthSq()));for(let i=0;i<SPOTS;i++){const s=spots[i];share.spots.value[i].set(s.p.x,s.p.y,s.p.z,s.k);share.tints.value[i].set(s.c.r,s.c.g,s.c.b)}}
 }}
}
