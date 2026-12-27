import * as T from 'three'
import {V,glow} from './city'
import {steel,ink,STEEL,RAW,PAINT,PLATE,DECK,CRATE,QUILT} from './kit'
import {plot,front,door,finish,crate,racks,bench,cupboard,tanks,glazed,NAME,KANJI} from './facility'
import {residents} from './people'
import {floorVault} from './vaults'
import advertURL from '../assets/advert-BbnsHMdX.webp'

// Level four: the night train, forward carriage by carriage. Nothing here moves but the city, which goes by
// on both sides in one draw call (rush), and the lamps along the track that sweep through the windows.
const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647
const RED=0xff2418,W=6.6,H=3.5
// The next door has to know his face or be told; every one of these opens by itself.
// ---------------------------------------------------------------- the city going by
// deck: how far below the floor the track is. near: how close the first towers stand.
export function rush(k,{deck=1.3,near=17,seed=5}={}){
 const {root}=k,r=seeded(seed),L=520,n=760,geo=new T.BoxGeometry(1,1,1).translate(0,.5,0),a=new Float32Array(n*4),b=new Float32Array(n*4)
 // kinds: 0 a tower, 1 a mast, 2 its lamp, 3 the lit edge of the viaduct, 4 dark works on a roof, 5 a road with its cars
 let i=0;const put=(x,z,y,w,h,d,kind,s=r())=>{a.set([x,z,y,s],i*4);b.set([w,h,d,kind],i*4);i++}
 for(let j=0;j<150;j++){const e=j%2?1:-1,row=Math.floor(j/2)%5,w=7+r()*10,h=26+r()*r()*90+row*9,d=8+r()*13,x=e*(near+w/2+row*15+r()*5),z=j/150*L*5+r()*9,top=h-deck-14,s=r();put(x,z,-deck-34,w,h+20,d,0,s)
  // It steps in towards the top; tanks, a lift house and an aerial with a lamp stand on it
  if(row<4){const t=r();if(t<.55){const k=.5+r()*.25,u=6+r()*16;put(x+(r()-.5)*w*.2,z+d*(1-k)/2,top,w*k,u,d*k,0,s);put(x,z+d*.45,top+u,.22,7+r()*9,.22,1)}else{put(x-w*.2,z+d*.2,top,w*.3,2.4,d*.3,4);put(x+w*.22,z+d*.5,top,w*.24,1.6+r()*2,d*.34,4);put(x,z+d*.3,top,.2,6+r()*6,.2,1)}}}
 // Low roofs right under the line, and two roads that run beside it
 for(let j=0;j<44;j++){const e=j%2?1:-1;put(e*(near-4.5+r()*2),j/44*L+r()*4,-deck-22,5+r()*3,15+r()*7,7+r()*6,0)}
 for(const e of [-1,1])for(let j=0;j<13;j++)put(e*(near+8.5+7*(e>0)),j*40,-deck+(e>0?5:-7),6.4,.9,40.1,5,e>0?.2:.7)
 // Masts of the line, each with its lamp, and the lit edge of the viaduct
 for(let j=0;j<18;j++)for(const e of [-1,1]){put(e*6.3,j*L/18,-deck,.34,deck+6.4,.34,1);put(e*5.9,j*L/18,deck>2?4.9:5.6,.9,.09,.5,2)}
 for(let j=0;j<26;j++)put((j%2?1:-1)*6.6,j*20+3,-deck+.75,.12,.10,11,3)
 const poster=new T.TextureLoader().load(advertURL);poster.colorSpace=T.SRGBColorSpace
 const mesh=new T.InstancedMesh(geo,new T.ShaderMaterial({uniforms:{t:{value:0},far:{value:0},L:{value:L},poster:{value:poster}},
  vertexShader:'attribute vec4 a,b;uniform float far,L;varying vec3 p,q,n;varying vec4 k;void main(){k=vec4(b.xyz,b.w+a.w*.9);q=(position+vec3(.5,0.,.5))*b.xyz;float z=mod(a.y+far,L)-L+80.;p=vec3(a.x,a.z,z)+position*b.xyz;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
  fragmentShader:`uniform float t,far;uniform sampler2D poster;varying vec3 p,q,n;varying vec4 k;float h(vec2 a){return fract(sin(dot(a,vec2(12.98,78.23)))*4375.5);}
 void main(){float kind=floor(k.w),s=fract(k.w)/.9;vec3 c;float d=length(p.xz);
 if(kind>4.5){c=vec3(.020,.023,.030);float lane=floor(q.x/1.6),dir=lane<2.?1.:-1.;
  // Cars: white one way, red the other
  float u=q.z+p.z*0.+t*dir*(9.+3.*h(vec2(lane,s))),id=floor(u/7.),f=fract(u/7.);float car=step(.42,h(vec2(id,lane)))*smoothstep(.30,.24,abs(f-.5))*smoothstep(.55,.30,abs(fract(q.x/1.6)-.5));
  if(n.y>.5)c+=mix(vec3(1.,.12,.05),vec3(1.,.86,.62),step(0.,dir))*car*1.5;else c+=vec3(.9,.62,.34)*smoothstep(.16,.0,abs(q.y-.62))*.9*step(abs(n.y),.5);}
 else if(kind>3.5)c=vec3(.020,.024,.032)*(.6+.8*abs(n.x)+.5*max(0.,n.y))+vec3(.10,.03,.02)*step(.8,fract(q.y*1.6));
 else if(kind>2.5)c=vec3(1.,.16,.07)*1.1;else if(kind>1.5)c=vec3(1.,.80,.55)*2.2;
 else if(kind>.5){c=vec3(.03,.034,.04)+vec3(.35,.22,.12)*smoothstep(.75,1.,q.y/k.y)*step(k.x,.33)*0.;if(k.x<.3)c+=vec3(1.6,.14,.06)*smoothstep(.93,.96,q.y/k.y)*(.35+.65*step(.5,fract(t*.45+s)));else c+=vec3(.35,.22,.12)*smoothstep(.75,1.,q.y/k.y);}
 else{bool side=abs(n.x)>.5;vec2 u=side?q.zy:q.xy;float wide=side?k.z:k.x;
  // Four ways of building: small flats, long office floors, tall glass, blind concrete with a few lamps
  float way=floor(s*3.99);vec2 cell=way<1.?vec2(1.05,1.35):way<2.?vec2(2.3,1.5):way<3.?vec2(.8,2.7):vec2(1.5,1.7),id=floor(u/cell),f=fract(u/cell);
  float aa=clamp(d*.006,.02,.3),floor_=h(vec2(id.y,s*71.)),room=h(id+s*91.),busy=way<1.?.62:way<2.?.40+.5*step(.72,floor_):way<3.?.66:.86;
  float on=step(busy,room),pane=smoothstep(.10-aa*.3,.10+aa,f.x)*smoothstep(.90+aa*.3,.90-aa,f.x)*smoothstep(way<2.&&way>=1.?.34:.24,(way<2.&&way>=1.?.34:.24)+aa,f.y)*smoothstep(.86,.86-aa,f.y);
  vec3 warm=mix(vec3(1.,.64,.32),vec3(1.,.84,.62),h(id.yx+3.)),cold=mix(vec3(.42,.80,1.),vec3(.72,.95,.92),h(id+9.)),lamp=way<2.&&way>=1.?mix(cold,warm,step(.8,floor_)):way>=2.&&way<3.?mix(cold*.8,warm,step(.7,room*1.02)):mix(warm,cold,step(.78,h(id+s*7.)));
  // Behind the pane: brighter under its ceiling, sometimes a blind half down or somebody at the window
  float in_=.35+.75*smoothstep(.2,.85,f.y);in_*=mix(1.,.35,step(.7,h(id+21.))*step(.55,f.y));in_*=1.-.75*step(.86,h(id+33.))*smoothstep(.16,.10,abs(f.x-.45))*step(f.y,.62);
  float pier=smoothstep(.16,.05,abs(fract(u.x/(cell.x*4.))-.0))+smoothstep(.84,.95,fract(u.x/(cell.x*4.))),slab=smoothstep(.13,.04,f.y);
  vec3 wall=(way>2.5?vec3(.034,.034,.040):vec3(.018,.024,.034))*(.55+.8*abs(n.x))*(1.+.6*pier+.5*slab)*(.7+.6*h(floor(u/vec2(3.7,5.1))+s));
  // The street far below throws its colours up the lowest floors
  wall+=vec3(.11,.040,.055)*exp(-max(0.,p.y+34.)*.06)+vec3(.02,.045,.06)*smoothstep(-10.,60.,p.y)*.25;
  c=wall+lamp*on*pane*in_*(.65+1.*h(id+3.))*step(abs(n.y),.5);c+=vec3(.020,.032,.048)*pane*(1.-on);
  // A lit service floor every so often; a rail of light round the top of some
  float service=step(.93,h(vec2(floor(u.y/(cell.y*9.)),s*13.)))*step(fract(u.y/(cell.y*9.)),.11);c=mix(c,vec3(.55,.80,.95)*.75*smoothstep(.5,.2,abs(fract(u.x/1.1)-.5)),service*step(abs(n.y),.5));
  c+=(s<.5?vec3(1.,.20,.10):vec3(.20,.85,1.))*1.2*smoothstep(.45,.0,abs(k.y-.7-u.y))*step(.62,h(vec2(s,4.)))*step(abs(n.y),.5);
  // Neon down the corner, a tall sign of stacked letters, or a picture the size of a house
  vec3 hue=s<.2?vec3(1.,.16,.10):s<.45?vec3(.15,.85,1.):s<.7?vec3(1.,.25,.75):vec3(1.,.62,.15);
  float mark=h(vec2(s*17.,2.));
  if(mark<.30&&k.y>24.){float v_=(k.y-6.-u.y)/2.3,m_=floor(v_);vec2 g=vec2((u.x-1.0)/1.7,fract(v_));if(m_>=0.&&m_<7.&&g.x>0.&&g.x<1.){vec2 z_=floor(g*vec2(7.,7.));float ink_=step(.42,h(z_+m_*7.+s*31.))*step(.5,z_.x)*step(z_.x,5.5)*step(.5,z_.y)*step(z_.y,5.5);c=mix(vec3(.012,.012,.016)+hue*.10,hue*1.7,ink_*mix(1.,.55,smoothstep(40.,110.,d)))*step(abs(n.y),.5);}}
  else if(mark<.46&&wide>9.&&k.y>40.){vec2 g=vec2((u.x-1.2)/(wide-2.4),(u.y-(k.y-6.-(wide-2.4)*1.5))/((wide-2.4)*1.5));if(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.){if(side?n.x>0.:n.z<0.)g.x=1.-g.x;vec3 pic=texture2D(poster,g).rgb;c=pic*pic*2.1+pic*.35;c*=.86+.14*sin(u.y*9.-t*3.);}}
  else if(mark<.62)c+=hue*1.5*step(abs(u.x-.9),.16)*step(8.,u.y)*step(u.y,k.y-3.)*(.55+.45*step(.35,fract(u.y*.42)))*step(abs(n.y),.5);
 }
 vec3 air=mix(vec3(.096,.046,.078),vec3(.022,.032,.058),smoothstep(-24.,50.,p.y));float thick=1.-exp(-d*d*(kind>.5&&kind<4.?.00003:.000040));c=mix(c,air,thick*.93);gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}),i)
 geo.setAttribute('a',new T.InstancedBufferAttribute(a.subarray(0,i*4),4));geo.setAttribute('b',new T.InstancedBufferAttribute(b.subarray(0,i*4),4));mesh.frustumCulled=false;root.add(mesh)
 // Sky, and the deck with its two rails running away under him
 const back=new T.Mesh(new T.CylinderGeometry(420,420,360,32,1,true),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){float y=v.y,cl=sin(v.x*37.+sin(y*21.+v.x*11.)*1.4)*.5+.5;vec3 c=mix(vec3(.096,.046,.078),vec3(.010,.015,.030),smoothstep(.34,.80,y));c+=vec3(.05,.03,.045)*cl*smoothstep(.36,.46,y)*smoothstep(.72,.5,y);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'}));back.position.y=30;back.renderOrder=-1;back.frustumCulled=false;root.add(back)
 const track=new T.Mesh(new T.PlaneGeometry(13.6,520).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:mesh.material.uniforms,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 p;uniform float far;void main(){float z=p.z-far,blur=smoothstep(4.,60.,abs(p.z)),s=mix(step(.5,fract(z/1.5)),.5,.65),r=smoothstep(.09,.04,abs(abs(p.x)-1.05))+smoothstep(.09,.04,abs(abs(p.x)-3.1));vec3 c=vec3(.030,.034,.040)*(.6+.7*s)+vec3(.45,.40,.38)*r*.5;c+=vec3(1.,.7,.42)*.16*pow(max(0.,cos(6.2832*(z-6.)/28.889)),14.)*smoothstep(1.5,6.,abs(p.x));gl_FragColor=vec4(mix(c,vec3(.08,.05,.075),1.-exp(-p.z*p.z*.00003)),1.);\n#include <colorspace_fragment>\n}'}));track.position.set(0,-deck,-180);track.frustumCulled=false;root.add(track)
 const u=mesh.material.uniforms
 const it={speed:46,travel:0};let was=0
 // The same distance drives the lamps that sweep the carriage (see sweep)
 k.u.travel={value:0};k.updates.push(t=>{const dt=Math.min(.1,Math.max(0,t-was));was=t;it.travel+=it.speed*dt;k.u.travel.value=u.far.value=it.travel;u.t.value=t})
 return it
}
// The lamps by the track as they sweep the inside of a carriage, for a kit's recipe
const TRAVEL='uniform float travel;\n'
const sweep=k=>`{float a_=6.2832*(p.z-travel+6.67)/28.889,b_=pow(max(0.,cos(a_)),18.)+.6*pow(max(0.,cos(a_+2.6)),30.);e+=vec3(1.,.66,.36)*b_*${k}*smoothstep(.7,1.5,p.y)*smoothstep(.6,3.,abs(p.x))*(1.-.6*abs(n.x));}`
// ---------------------------------------------------------------- a carriage from the inside
// win: [sill, head] of the windows, if it has any
function car(s,{z0,z1,win,paint={},floor=DECK,lamps:color=0xcfe6f2,quilt}){
 const {block,lamp,wall,grille,sticker}=s.k,L=z0-z1,m=(z0+z1)/2,S=W/2,c={wall:0x39434a,rib:0x59646b,roof:0x2c343a,floor:0x6c757a,low:0x2f383e,...paint},n=Math.round(L/2.7)
 s.area(-S+.12,S-.12,z0,z1);block(0,-.1,m,W+.4,.2,L,c.floor,{coat:floor});block(0,H+.1,m,W+.2,.2,L,c.roof,{coat:PLATE})
 block(0,.006,m,1.1,.012,L-.4,0x4a545a,{coat:STEEL});for(const e of [-1,1]){lamp(e*.62,.014,m,.03,.012,L-.6,RED);lamp(e*(S-.03),.10,m,.03,.05,L-.3,0xff6a40)}
 for(const e of [-1,1]){const X=e*S
  wall(X,X+e*.3,0,H+1,z1,z0)
  if(win){block(X+e*.08,win[0]/2,m,.2,win[0],L,c.low,{coat:PLATE});block(X+e*.08,(win[1]+H)/2,m,.2,H-win[1],L,c.wall,{coat:PLATE});block(X-e*.03,win[0],m,.14,.07,L,0x8b969c,{coat:STEEL});block(X-e*.02,win[1],m,.12,.07,L,0x59646b,{coat:STEEL});s.panes.push([X+e*.1,(win[0]+win[1])/2,m,L,win[1]-win[0]])}
  else block(X+e*.08,H/2,m,.2,H,L,c.wall,{coat:quilt?QUILT:PLATE})
  // The shoulder between wall and roof, with the cable runs on it
  block(e*(S-.26),H-.24,m,.09,.78,L,c.wall,{coat:PLATE,rz:e*.80});block(e*(S-.46),H-.50,m,.10,.10,L-.2,0xa03a28,{coat:STEEL});block(e*(S-.30),H-.66,m,.07,.07,L-.2,0xc8a03a,{coat:STEEL})
  lamp(e*1.42,H-.05,m,.26,.05,L-1.2,color);block(e*1.42,H-.02,m,.44,.06,L-.9,steel)
  for(let i=0;i<=n;i++){const z=z0-L*i/n;block(X-e*.07,H/2,z,.20,H,.26,c.rib,{coat:STEEL});block(e*(S-.32),H-.30,z,.16,.86,.26,c.rib,{coat:STEEL,rz:e*.80});if(i<n){const q=z-L/n/2;if(!win)i%3===0?grille('louvre',X-e*.03,2.35,q,1.5,.5,-e*Math.PI/2):i%3===1?sticker(['notice','code','bolt'][i%3],X-e*.03,1.75,q,.55,.55,-e*Math.PI/2):grille('slot',X-e*.03,.6,q,1.4,.4,-e*Math.PI/2);else if(i%2)grille('slot',X-e*.03,.5,q,1.4,.3,-e*Math.PI/2)}}
 }
 for(let i=0;i<=n;i++)block(0,H-.06,z0-L*i/n,W-1.2,.14,.2,c.rib,{coat:STEEL})
}
// The bellows between two carriages
function bellows(s,z0,z1){
 const {block,lamp,wall}=s.k,L=z0-z1,m=(z0+z1)/2;s.area(-.95,.95,z0+.3,z1-.3);block(0,-.08,m,2.3,.16,L+.4,0x59646b,{coat:DECK});for(const e of [-1,1]){wall(e*1.05,e*1.6,0,3,z1,z0);lamp(e*.98,.04,m,.03,.03,L,0xffa030)}
 const n=Math.round(L/.26);for(let i=0;i<n;i++){const z=z0-(i+.5)*L/n,o=i%2?.10:0;for(const e of [-1,1])block(e*(1.12+o),1.3,z,.2,2.7,L/n+.01,i%2?0x0c0f11:0x1b2024,{coat:RAW});block(0,2.62+o,z,2.5,.2,L/n+.01,i%2?0x0c0f11:0x1b2024,{coat:RAW})}
}
// Between two carriages: the end walls, the doors in them and the bellows
function link(s,z0,z1,label,o={}){front(s,z0,W/2+.1,H,{w:1.9,h:2.5,color:0x4a545b,label,tone:o.tone});const a=door(s,0,z0,1.9,2.5,o);bellows(s,z0-.2,z1+.2);front(s,z1,W/2+.1,H,{w:1.9,h:2.5,color:0x4a545b});return a}
function windows(s){
 const m=new T.MeshStandardMaterial({color:0x0a1218,transparent:true,opacity:.26,roughness:.05,metalness:.2,side:T.DoubleSide,depthWrite:false})
 for(const [x,y,z,l,h] of s.panes){const p=new T.Mesh(new T.PlaneGeometry(l,h).rotateY(Math.PI/2),m);p.position.set(x,y,z);p.renderOrder=2;s.root.add(p)}
}
const back=l=>{for(const d of l.doors)d.reset()}
// ---------------------------------------------------------------- 16: the rear carriages
export const REAR={a:[0,-21],b:[-23.6,-45.6],c:[-48.2,-73.2],d:[-75.8,-97]}
export function buildCars(n,f,helpers){
 const R=REAR,box=(z,o)=>({z0:z[0],z1:z[1],w:W,h:H,tubes:[-1.42,1.42],...o})
 const s=plot(f,[box([R.a[0],R.a[1]-1.3],{tone:[1,.80,.56],k:.42}),box([R.a[1]-1.3,R.b[1]-1.3],{tone:[.72,.92,1],k:.44}),box([R.b[1]-1.3,R.c[1]-1.3],{tone:[1,.70,.44],k:.34}),box([R.c[1]-1.3,R.d[1]],{tone:[1,.34,.26],k:.42})],
 {dim:.60,skins:true,fog:0x14161c,density:.012,sky:0xe8f2ff,ground:0x3c4046,more:TRAVEL,extra:sweep('.95'),
 lights:[[0,2.9,-6,0xffd0a0,26,13],[0,2.9,-16,0xffd0a0,26,13],[0,2.9,-30,0xbfe2ff,26,13],[0,2.9,-40,0xbfe2ff,26,13],[0,2.8,-54,0xffb878,26,13],[0,2.8,-66,0xffb878,26,13],[0,2.9,-81,0xff6a50,26,13],[0,2.9,-91,0xff6a50,28,13]]})
 s.sign=helpers.sign;s.panes=[];const {k,root}=s,{block,lamp,wall,cover,shade,sticker,screen}=k,r=seeded(41),put=s.stock.put,city=rush(k,{deck:1.3})
 // ---- A: freight, strapped down
 car(s,{z0:R.a[0],z1:R.a[1],win:[1.55,2.25],lamps:0xffe0b8,paint:{wall:0x4a4640,low:0x3c3a36}})
 block(0,H/2,.12,W+.6,H,.24,0x3b454c,{coat:PLATE});wall(-W/2,W/2,0,H,0,.4);block(0,1.25,-.03,1.9,2.5,.08,0x2a3238,{coat:PLATE});sticker('stripes',0,.5,-.08,1.7,.3,Math.PI);s.sign(0,2.95,-.06,2.6,.36,'貨物  FREIGHT',0xffb060,Math.PI)
 for(const [x,z,w,d,h,c] of [[-2.15,-4.6,2,1.9,1.15,0x4f6656],[2.2,-7.6,1.9,2.3,2.2,0x5f5a4a],[-2.2,-11.2,1.9,2.4,1.5,0x55636a],[2.15,-14.2,2,1.8,1.1,0x4f6656],[-2.25,-17.6,1.8,2,2.2,0x5f5a4a]]){crate(k,x,z,w,d,h,c);const e=Math.sign(x);for(const q of [-.5,.5]){block(x,h+.02,z+q*d*.6,w+.06,.03,.07,0xd9a21c,{coat:RAW});block(x-e*(w/2+.03),h/2,z+q*d*.6,.03,h,.07,0xd9a21c,{coat:RAW})}}
 // What it is all for: his gene in cooled flasks, a light in each
 for(const [x,z] of [[2.3,-3.2],[2.3,-18.2],[-2.3,-7.8]]){cover(x,z,1.5,1.1,1.0,0x8b969c,{coat:STEEL});for(let i=0;i<3;i++){const X=x-.45+i*.45;block(X,1.08,z,.3,.16,.3,steel);lamp(X,1.36,z,.16,.42,.16,0x59ffb0);block(X,1.62,z,.26,.12,.26,steel)}sticker('bio',x-Math.sign(x)*.77,.55,z,.5,.5,-Math.sign(x)*Math.PI/2);glow(root,x,1.4,z,2.2,1.6,0x59ffb0).material.opacity=.32}
 for(const a of [['jerry_can',-2.8,-2,.3],['jerry_can',-2.5,-1.7,1],['cardboard_box',2.5,-10.6,.1],['cardboard_box',2.45,-10.6,.3,.6,.8],['hand_truck',2.7,-19.6,-1.4],['oil_drum',-2.7,-14.6],['plastic_tote',-2.3,-20,.1],['plastic_tote',-2.3,-20,.2,.25]])put(...a)
 link(s,R.a[1],R.b[0],'兵員車  BARRACKS',{tone:0x9fd8ff})
 // ---- B: where the train's soldiers sleep
 car(s,{z0:R.b[0],z1:R.b[1],win:[2.35,2.75],lamps:0xe6f4ff,paint:{wall:0x46525a,low:0x3a464e}})
 for(const e of [-1,1])for(let i=0;i<4;i++){const z=R.b[0]-2.6-i*5.1+(e>0?0:-1.2),x=e*2.72
  if((i+(e>0))%4===3){for(let j=0;j<3;j++){block(x+e*.1,1.05,z-.75+j*.75,.7,2.1,.72,0x4f6a72,{coat:PAINT});for(let q=0;q<3;q++)block(x-e*.26,1.75+q*.08,z-.75+j*.75,.02,.03,.4,ink);block(x-e*.27,1.0,z-.55+j*.75,.03,.2,.04,0xc7ced2,{coat:STEEL})}wall(x-.3,x+.5,0,2.1,z-1.15,z+1.15);shade(x,z,.8,2.3);continue}
  wall(x-.46,x+.5,0,1.75,z-1.05,z+1.05);shade(x,z,1,2.1);for(const y of [.42,1.42]){block(x,y,z,.95,.08,2.1,steel);block(x,y+.12,z,.88,.18,2.0,0xb8bcb4,{coat:RAW});block(x,y+.20,z-.15+(i%2)*.2,.92,.10,1.4,[0x4a5a44,0x54503e,0x3f5060][(i+(y>1))%3],{coat:RAW,rz:.03});block(x,y+.25,z+.78,.6,.12,.36,0xd8d8d0,{coat:RAW})}for(const a of [-1,1])for(const b of [-1,1])block(x+a*.45,1.0,z+b*1.02,.05,2.0,.05,0x8b969c,{coat:STEEL})
  sticker(['notes','badge','poster2'][i%3],e*(W/2-.03),1.95,z,.5,.42,-e*Math.PI/2)}
 cover(0,-31.4,1.1,1.8,.78,0x59646b,{coat:STEEL});for(let i=0;i<9;i++)block(-.4+r()*.8,.80,-32.1+r()*1.4,.1,.006,.14,0xe8e4d8,{coat:RAW,ry:r()*3});block(.3,.90,-31,.09,.2,.09,0x7a3a2a,{coat:PAINT});cover(.9,-39.2,1,1.2,1.0,0x4f6656,{coat:CRATE});cover(-.9,-42.4,1,1.2,1.0,0x5f5a4a,{coat:CRATE})
 link(s,R.b[1],R.c[0],'展望車  OBSERVATION',{tone:0xffb878})
 // ---- C: the officers' lounge. Windows to the floor, and the whole city in them.
 car(s,{z0:R.c[0],z1:R.c[1],win:[.55,2.75],lamps:0xffd0a0,floor:RAW,paint:{wall:0x4a2f22,low:0x3a2418,floor:0x5a2a24,roof:0x2a1c16,rib:0x8a6a3a}})
 for(const e of [-1,1])for(let i=0;i<5;i++){const z=R.c[0]-2.8-i*3.1,x=e*2.36;if(i===4&&e<0)continue
  for(const q of [-1,1]){block(x,.24,z+q*.82,1.7,.44,.62,0x7a1f1c,{coat:RAW});block(x,.74,z+q*1.14,1.7,.92,.18,0x8a2420,{coat:RAW});block(x-e*.86,.6,z+q*.95,.06,1.2,.56,0x4a2a18,{coat:PAINT});block(x-e*.86,1.22,z+q*.95,.08,.05,.60,0x8a6a3a,{coat:STEEL});wall(x-.86,x+.86,0,1.2,z+q*.95-.32,z+q*.95+.32)}
  block(x+.0,.72,z,1.4,.05,.72,0x3a2014,{coat:PAINT});block(x,.36,z,.1,.7,.1,0x8a6a3a,{coat:STEEL});wall(x-.7,x+.7,0,.75,z-.36,z+.36);lamp(x+e*.4,1.0,z,.14,.16,.14,0xffc078);block(x+e*.4,.82,z,.04,.2,.04,0x8a6a3a,{coat:STEEL});glow(root,x+e*.4,1.02,z,1.3,1.1,0xffa050).material.opacity=.34
  for(let q=0;q<3;q++)block(x-.4+q*.3,.77,z-.2+q*.17,.07,.09,.07,0xd8e4ea,{coat:STEEL})}
 {const z=-66.2;cover(-1.55,z,3.3,.7,1.12,0x3a2014,{coat:PAINT});block(-1.55,1.15,z,3.4,.06,.84,0x8a6a3a,{coat:STEEL});lamp(-1.55,.12,z+.37,3.2,.04,.02,0xffa050);for(let i=0;i<14;i++){const g=[0x2f6a4a,0x8a3a1c,0xc8a050,0x3a5a7a][i%4];block(-3+i*.2,1.35,z-1.42,.08,.30,.08,g,{coat:STEEL});block(-3+i*.2,1.85,z-1.42,.08,.26,.08,g,{coat:STEEL})}for(const y of [1.18,1.70])block(-1.6,y,z-1.42,3.1,.04,.3,0x8a6a3a,{coat:STEEL});block(-1.6,.6,z-1.45,3.1,1.2,.4,0x3a2014,{coat:PAINT});wall(-3.2,0,0,2.2,z-1.65,z-1.2);lamp(-1.6,2.12,z-1.5,3,.03,.03,0xffb060)}
 for(const e of [-1,1]){glazed(s,-63.6,e>0?.95:-3.15,e>0?3.15:-.95,2.5)}
 link(s,R.c[1],R.d[0],'機械兵  UNITS',{tone:RED})
 // ---- D: machines, standing in the dark until they are wanted, and the ladder
 car(s,{z0:R.d[0],z1:R.d[1],lamps:0xff7a60,paint:{wall:0x343c42,low:0x343c42,rib:0x4f5a60}})
 for(const e of [-1,1]){racks(s,e*2.72,-79,-82.2,2.4);racks(s,e*2.72,-86.4,-89.4,2.4)}
 crate(k,1.9,-91.4,1.6,1.4,1.1,0x55636a)
 block(0,H/2,R.d[1]-.12,W+.6,H,.24,0x3b454c,{coat:PLATE});wall(-W/2,W/2,0,H,R.d[1]-.4,R.d[1]);const Z=R.d[1]+.32;for(const e of [-1,1])block(e*.32,H/2,Z,.06,H,.06,0xc8a03a,{coat:STEEL});for(let i=0;i<11;i++)block(0,.25+i*.31,Z,.64,.045,.045,0xc8a03a,{coat:STEEL});block(0,H-.03,Z+.5,1.5,.1,1.5,0xc8a03a,{coat:PLATE});lamp(0,H-.1,Z+.5,1.2,.04,1.2,0x7fa8d8);glow(root,0,H-.6,Z+.6,3.4,3,0x7fb0ff).material.opacity=.42;s.sign(0,2.35,R.d[1]+.06,2.4,.36,'屋上  ROOF ▲',0x9fd8ff);sticker('stripes',0,.013,Z+1.2,1.8,.34,0,true)
 screen(-1.9,1.6,R.d[1]+.03,1.1,.7,0);screen(1.9,1.6,R.d[1]+.03,1.1,.7,0)
 s.beacons.push(...[R.a,R.b,R.c,R.d].map(q=>[2.2,2.75,q[1]+.24,0,.9]))
 windows(s)
 const l=finish(s,f,n,{ceiling:H,hall:3,start:{'':[0,-1.5,0],lounge:[0,-49.6,0]},to:n+1,shine:[W,96,.34,0,-48],rainTime:helpers.rainTime,sight:46,extra:{reach:640,ladder:Z,cabinets:f.vaults.map(([x,z])=>floorVault(k,x,z))}})
 const reset=l.reset;l.reset=function(){reset.call(l);back(l)};return l
}
// ---------------------------------------------------------------- 17: along the roof
export const ROOF=[[0,-20],[-22.2,-42.2],[-44.4,-64.4],[-66.6,-94]]
export function buildRoof(n,f,helpers){
 const s=plot(f,[{z0:4,z1:-94,w:60,h:40,tubes:[-22,22],tone:[.42,.52,.80],k:.10,fill:.16}],{dim:.62,skins:true,fog:0x120e18,density:.006,sky:0x8fa8d8,ground:0x3a2a30,
 lights:[[0,5,-10,0x9fb8ff,40,20],[0,5,-32,0x9fb8ff,40,20],[0,5,-54,0x9fb8ff,40,20],[0,5,-74,0xff9a7a,46,22],[0,5,-90,0xff9a7a,46,22]],
 // Rain on the plates, and the lamps going by over them
 more:TRAVEL+'float wetAt(vec3 p){return .55+.4*smoothstep(.4,.7,texture2D(cloud,p.xz*.11+.2).r);}',
 extra:'{float a_=6.2832*(p.z-travel+6.67)/28.889;e+=vec3(1.,.70,.42)*(pow(max(0.,cos(a_)),8.)*.95+.10)*(.35+.65*max(0.,n.y))*smoothstep(-4.,.5,p.y);}'})
 s.sign=helpers.sign;s.panes=[];const {k,root}=s,{block,lamp,wall,cover,sticker,grille}=k,city=rush(k,{deck:5.1,near:19,seed:9})
 ROOF.forEach(([z0,z1],i)=>{const L=z0-z1,m=(z0+z1)/2
  s.area(-2.75,2.75,z0+(i?0:-.1),z1);block(0,-.12,m,5.6,.24,L,0x59646b,{coat:PLATE});for(const e of [-1,1]){block(e*3.05,-.36,m,.12,.9,L,0x4a545b,{coat:PLATE,rz:e*.85});block(e*3.34,-2.4,m,.16,3.6,L,0x39434a,{coat:PLATE});lamp(e*3.44,-1.5,m,.02,.05,L-.6,RED);lamp(e*2.78,.03,m,.05,.05,L-.4,0xff5a3c);block(e*2.86,.30,m,.05,.05,L-.4,0x8b969c,{coat:STEEL});for(let j=0;j<=L/2.5;j++)block(e*2.86,.14,z0-.2-j*2.5,.05,.32,.05,0x8b969c,{coat:STEEL});for(let j=0;j<7;j++)lamp(e*3.44,-2.5,z0-1.6-j*(L-3)/6,.02,.42,1.5,0xffb878)}
  for(let j=0;j<=L/3.4;j++){block(0,.005,z0-.3-j*3.4,5.6,.05,.14,0x8b969c,{coat:STEEL});if(j%2)sticker('stripes',0,.03,z0-1.4-j*3.4,1.4,.26,0,true)}
  for(const z of [z0-.12,z1+.12])sticker('stripes',0,.032,z,5.2,.4,0,true)
  // The bridge to the next one
  if(i<ROOF.length-1){const q=ROOF[i+1][0],c=(z1+q)/2;s.area(-.95,.95,z1+.3,q-.3);block(0,-.07,c,2.0,.12,z1-q+.3,0x8b969c,{coat:DECK});for(const e of [-1,1]){lamp(e*.98,.02,c,.05,.05,z1-q,0xffa030);block(e*1.0,.5,c,.05,.05,z1-q+.3,0xc8a03a,{coat:STEEL});for(const v of [z1,q])block(e*1.0,.26,v,.06,.52,.06,0xc8a03a,{coat:STEEL})}block(0,-3,c,2.4,4.6,z1-q-.1,ink,{coat:RAW})}
 })
 // Coolers and boxes to get behind, hatches, aerials, the arm that takes the current
 for(const [x,z,w,d,h] of [[-1.5,-6.5,1.8,2.2,1.05],[1.5,-13,1.8,2,1.05],[-1.5,-27,1.9,2.4,1.05],[1.4,-33.5,1.8,2.2,1.05],[-1.5,-39,1.7,1.4,1.05],[1.5,-49.5,1.9,2.2,1.05],[-1.4,-56,1.8,2.2,1.05],[1.5,-61.5,1.7,1.6,1.05],[-1.6,-71,1.7,2.4,1.12],[1.6,-76.4,1.7,2.4,1.12],[-1.6,-82,1.7,2.4,1.12],[1.6,-87.6,1.7,2.0,1.12]]){cover(x,z,w,d,h,0x4a555c,{coat:PLATE});block(x,h+.03,z,w-.2,.06,d-.2,steel);for(const q of [-.25,.25]){block(x,h+.07,z+q*d,w*.66,.05,w*.42,ink,{coat:STEEL});for(let j=0;j<4;j++)block(x,h+.10,z+q*d-.24+j*.16,w*.62,.02,.05,0x8b969c,{coat:STEEL})}for(const e of [-1,1])grille('louvre',x,h*.55,z+e*(d/2+.012),w*.7,h*.55,e>0?0:Math.PI)}
 for(const z of [-17.2,-30.2,-52.6]){block(0,.12,z,1.3,.2,1.3,0x8b969c,{coat:PLATE});lamp(0,.235,z,.9,.02,.9,0xffb060);glow(root,0,.7,z,2.4,1.8,0xffa050).material.opacity=.3}
 for(const [x,z] of [[2.3,-9],[-2.3,-24],[2.3,-46.4],[-2.3,-67.4]]){block(x,1.2,z,.05,2.4,.05,steel);block(x,1.9,z,.5,.03,.03,steel);lamp(x,2.42,z,.06,.06,.06,RED);glow(root,x,2.42,z,.7,.7,RED)}
 // The way down into the car with the gene: shut until the sky is clear
 const DOWN=-92.2;block(0,.10,DOWN,2.6,.2,2.6,0xc8a03a,{coat:PLATE});block(0,.22,DOWN,2.0,.08,2.0,0x2a3238,{coat:PLATE});for(const e of [-1,1])lamp(e*1.16,.22,DOWN,.05,.04,2.3,0x59ffb0);s.sign(0,1.2,-93.7,2.6,.46,'遺伝子車  GENE CAR ▼',0x59ffb0);block(0,.6,-93.8,.1,1.2,.1,steel);const lid=new T.Mesh(new T.BoxGeometry(1.8,.06,1.8),new T.MeshBasicMaterial({color:0x7a1810}));lid.position.set(0,.285,DOWN);root.add(lid);const beam=glow(root,0,1.6,DOWN,3,4.4,0x59ffb0);beam.material.opacity=0
 wall(-3,3,0,3,-95,-94.1);wall(-3,3,0,3,.1,.5)
 // Ahead of the engine, over everything: the tower the line runs to
 const spire=spireOf(root,-330)
 // Low bridges. He has to be under them.
 const gate=()=>{const g=new T.Group();root.add(g);const mat=new T.MeshStandardMaterial({color:0x2c343a,roughness:.5,metalness:.4}),add=(w,h,d,x,y,m=mat)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,0);g.add(q);return q};for(const e of [-1,1])add(.5,9,.5,e*5.4,-1);add(11.4,.66,.7,0,1.86);add(11.4,.3,.5,0,3.1);for(let i=0;i<7;i++)add(.09,1.1,.09,-4.8+i*1.6,2.5);const y=new T.MeshBasicMaterial({color:0xffb020}),d=new T.MeshBasicMaterial({color:0x14120c});for(let i=0;i<12;i++){const q=new T.Mesh(new T.PlaneGeometry(.95,.44),i%2?y:d);q.position.set(-5.2+i*.95,1.86,.36);g.add(q)}const red=new T.MeshBasicMaterial({color:RED});for(const e of [-1,0,1]){add(.5,.3,.1,e*2.4,2.42,red).position.z=.4;glow(g,e*2.4,2.42,.8,3.4,2.4,RED)}g.visible=false;g.frustumCulled=false;return {g,z:0,on:false,done:false}}
 const bars=[gate(),gate()],rain=streaks(root)
 const l=finish(s,f,n,{ceiling:60,hall:15,start:{'':[0,-2.4,0],arena:[0,-63,0]},to:n+1,rainTime:helpers.rainTime,sight:70,extra:{reach:640,bars,down:DOWN,hatch:0,outside:true,
  tickRoof(dt,t){l.hatch=Math.min(1,l.hatch+(l.won?dt/1.2:0));lid.material.color.setHex(l.won?0x59ffb0:0x7a1810);beam.material.opacity=.5*l.hatch;rain(t);spire(t)}}})
 const reset=l.reset;l.reset=function(){reset.call(l);l.won=false;l.hatch=0;for(const b of bars){b.on=false;b.g.visible=false}};return l
}
// Rain that comes at him flat, because he is doing 160 kilometres an hour into it
function streaks(root){
 const n=420,at=new Float32Array(n*6),r=seeded(3);for(let i=0;i<n;i++){const x=(r()-.5)*34,y=r()*13-3,z=-r()*150;at.set([x,y,z,x,y-.16,z-1.5],i*6)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(at,3));const m=new T.ShaderMaterial({uniforms:{t:{value:0}},transparent:true,depthWrite:false,vertexShader:'uniform float t;varying float a;void main(){vec3 p=position;float tail=mod(float(gl_VertexID),2.);p.z=mod(floor(float(gl_VertexID)/2.)*7.31+t*62.,150.)-120.-tail*1.5;a=.30*(1.-tail*.6);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.62,.76,1.,a);}'})
 const o=new T.LineSegments(g,m);o.frustumCulled=false;root.add(o);return t=>{m.uniforms.t.value=t}
}
// The owner's tower, a black blade with a lit seam and his name down it, a kilometre high and coming closer
export function spireOf(root,z){
 const g=new T.Group();g.position.set(0,-36,z);g.scale.setScalar(.8);root.add(g);const m=new T.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:'varying vec3 p;varying vec3 n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p,n;uniform float t;float h(vec2 a){return fract(sin(dot(a,vec2(12.98,78.23)))*4375.5);}void main(){vec2 u=vec2(abs(n.x)>.6?p.z:p.x,p.y)/vec2(2.2,3.);float on=step(.80,h(floor(u)))*step(.2,fract(u.x))*step(.35,fract(u.y));vec3 c=vec3(.014,.012,.022)+vec3(1.,.55,.36)*on*.36;float seam=exp(-abs(p.x)*1.3)*step(.5,n.z);c+=vec3(1.,.09,.05)*seam*(1.2+.4*sin(t*1.7-p.y*.06));vec3 air=mix(vec3(.13,.06,.09),vec3(.03,.035,.06),smoothstep(20.,230.,p.y));gl_FragColor=vec4(mix(c,air,.42),1.);\n#include <colorspace_fragment>\n}`})
 const part=(w0,w1,h,d,x,y,ry=0)=>{const q=new T.Mesh(new T.CylinderGeometry(w1/1.414,w0/1.414,h,4,1).rotateY(Math.PI/4).scale(1,1,d).translate(x,y+h/2,0),m);q.rotation.y=ry;q.frustumCulled=false;g.add(q)}
 part(58,20,300,.8,0,0);part(26,7,210,1,-30,0);part(26,7,190,1,31,0);part(20,1,120,.7,0,300)
 for(const [y,s,o] of [[300,60,.5],[420,40,.8],[180,130,.22]])glow(g,0,y,20,s,s,RED).material.opacity=o
 const c=document.createElement('canvas');c.width=128;c.height=1024;const x=c.getContext('2d');x.fillStyle='#ff4a38';x.shadowColor='#ff4a38';x.shadowBlur=20;x.textAlign='center';x.textBaseline='middle';x.font="900 108px 'Noto Sans JP','Yu Gothic',sans-serif";[...KANJI].forEach((q,i)=>x.fillText(q,64,90+i*126));x.font='400 108px Anton,Impact,sans-serif';[...NAME].forEach((q,i)=>x.fillText(q,64,380+i*112))
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const sign=new T.Mesh(new T.PlaneGeometry(15,118),new T.MeshBasicMaterial({map:tx,transparent:true,fog:false,depthWrite:false}));sign.position.set(-12,190,17);g.add(sign)
 return Object.assign(t=>{m.uniforms.t.value=t},{g})
}
// ---------------------------------------------------------------- 18: the gene car and the engine
export function buildGeneCar(n,f,helpers){
 const A=[0,-24],B=[-26.6,-48],s=plot(f,[{z0:A[0],z1:A[1]-1.3,w:W,h:H,tubes:[-1.42,1.42],tone:[.36,1,.72],k:.34},{z0:A[1]-1.3,z1:B[1],w:W,h:H,tubes:[-1.42,1.42],tone:[1,.66,.44],k:.36}],
 {dim:.58,skins:true,fog:0x0c1614,density:.016,sky:0xc8ffe8,ground:0x24302c,more:TRAVEL,extra:sweep('.8')+`{vec3 d=vec3(0.,1.7,-15.)-p;float r=length(d);e+=vec3(.30,1.,.62)*(max(0.,dot(n,d/r))*.9+.25)*(4.8+1.1*sin(clock*2.2))/(r*r+3.);}`,
 lights:[[0,2.6,-6,0x7fffc8,24,12],[0,2.2,-15,0x59ffb0,46,13],[0,2.9,-32,0xffc090,28,13],[0,2.4,-44,0xffb080,28,13]]})
 s.sign=helpers.sign;s.panes=[];const {k,root}=s,{block,lamp,wall,cover,sticker,screen,grille}=k,r=seeded(23),city=rush(k,{deck:1.3,seed:12})
 car(s,{z0:A[0],z1:A[1],lamps:0xa8ffd8,quilt:true,floor:PLATE,paint:{wall:0x8fa39c,rib:0x59646b,roof:0x39443f,floor:0x74817c}})
 block(0,H/2,.12,W+.6,H,.24,0x3b454c,{coat:PLATE});wall(-W/2,W/2,0,H,0,.4);for(const e of [-1,1])block(e*.32,H/2,-.12,.06,H,.06,0xc8a03a,{coat:STEEL});for(let i=0;i<11;i++)block(0,.25+i*.31,-.12,.64,.045,.045,0xc8a03a,{coat:STEEL})
 tanks(s,[[-2.35,-5.4],[2.35,-5.4],[-2.35,-9.4],[2.35,-9.4],[-2.35,-20],[2.35,-20]],{r:.62,h:2.7,color:0x59ffb0,deep:.5})
 // The vessel: what they have taken out of him in fifty years, and what they mixed it with
 const heart=new T.Group();heart.position.set(0,1.75,-15);root.add(heart);const gene=new T.ShaderMaterial({uniforms:{t:{value:0},on:{value:1}},vertexShader:'varying vec3 n,e,p;uniform float t;void main(){p=position;vec3 q=position*(1.+.07*sin(position.y*9.+t*3.)+.05*sin(position.x*11.-t*4.));vec4 m=modelViewMatrix*vec4(q,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 n,e,p;uniform float t,on;void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(e))),1.6),v=pow(.5+.5*sin(p.y*14.+sin(p.x*9.+t)*2.+t*2.5),6.);gl_FragColor=vec4((vec3(.10,.9,.45)*(.18+rim)+vec3(.8,1.,.85)*v*.8)*on+vec3(.01,.03,.02),1.);\n#include <colorspace_fragment>\n}'})
 const core=new T.Mesh(new T.IcosahedronGeometry(.46,4),gene);heart.add(core);for(let i=0;i<10;i++){const a=i*2.4,pts=[];for(let j=0;j<6;j++)pts.push(new V(Math.sin(a+j*.35)*(.34+j*.12),(i%2?1:-1)*(.12+j*.26),Math.cos(a+j*.35)*(.34+j*.12)));const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),16,.035,6),gene);heart.add(m)}
 const halo=glow(root,0,1.75,-15,4.4,4.4,0x59ffb0);halo.material.opacity=.5
 const shell=new T.Mesh(new T.CylinderGeometry(.98,.98,2.3,40,1,true),new T.MeshStandardMaterial({color:0x9fffd8,transparent:true,opacity:.14,roughness:.05,side:T.DoubleSide,depthWrite:false}));shell.position.set(0,1.75,-15);shell.renderOrder=3;root.add(shell)
 for(const y of [.28,3.18])for(let i=0;i<4;i++)block(0,y,-15,.86,y<1?.56:.5,2.1,0x3b454c,{ry:i*Math.PI/4,coat:STEEL});for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;block(Math.sin(a)*1.03,1.75,-15+Math.cos(a)*1.03,.07,2.4,.07,0x8b969c,{ry:a,coat:STEEL})}wall(-1,1,0,3,-16,-14);k.shade(0,-15,2.2,2.2)
 for(let i=0;i<12;i++){const e=i%2?1:-1;block(e*(1.5+i%3*.5),.10+.05*(i%3),-13+(-i*.4),2.2,.09,.09,[0x1b1f22,0x2f6a52][i%2],{coat:RAW,ry:(r()-.5)*.8})}
 sticker('bio',0,.62,-13.9,.7,.7);screen(-2.9,1.9,-15,1.7,1,Math.PI/2);screen(2.9,1.9,-15,1.7,1,-Math.PI/2)
 const pass=link(s,A[1],B[0],'機関車  ENGINE',{tone:0xffb060,locked:true})
 // ---- the engine. Machinery either side, then the driver's desk and the line ahead.
 car(s,{z0:B[0],z1:B[1],lamps:0xffd0a8,paint:{wall:0x4a4038,low:0x3a322c,rib:0x6c5a44}})
 for(const e of [-1,1])for(let i=0;i<3;i++){const z=-30-i*4.2,x=e*2.5;cover(x,z,1.5,2.5,2.0,0x59503f,{coat:PLATE});for(let j=0;j<5;j++)block(x-e*.77,.5+j*.32,z,.06,.12,2.1,ink,{coat:STEEL});lamp(x-e*.78,1.86,z,.03,.06,2,0xff7a30);block(x-e*.80,1.0,z+.45,.06,.62,.72,0x8b969c,{coat:STEEL});for(let j=0;j<3;j++)lamp(x-e*.84,1.18-j*.18,z+.25+.2*(j%2),.02,.07,.16,[0xff5a3a,0xffb85a,0x59ffb0][j]);sticker(['bolt','hazard','breakers'][i],x-e*.80,1.2,z-.5,.5,.5,-e*Math.PI/2);for(let j=0;j<4;j++)block(x-e*.5,2.12,z-.75+j*.5,.18,.24,.18,0x9a3324,{coat:STEEL});block(x,2.2,z,.5,.5,1.8,0x8a6a3a,{coat:STEEL});for(let j=0;j<3;j++)block(x+e*.2,2.7,z-.8+j*.8,.16,1.4,.16,0x8a6a3a,{coat:STEEL})}
 for(const [x,w] of [[-1.95,2.7],[1.95,2.7]]){block(x,.5,-46.6,w,1,1.1,0x3b454c,{coat:PLATE});block(x,1.04,-46.7,w,.1,1.2,0x20282d,{coat:STEEL,rx:.28});screen(x,1.28,-47.1,w*.8,.42,0,0,-.5);wall(x-w/2,x+w/2,0,1.1,-47.3,-46)}
 for(const [x,w] of [[-2.9,.9],[2.9,.9]])block(x,H/2,B[1]-.1,w,H,.3,0x3b454c,{coat:PLATE});block(0,.55,B[1]-.1,W,1.1,.3,0x3b454c,{coat:PLATE});block(0,3.2,B[1]-.1,W,.7,.3,0x3b454c,{coat:PLATE});for(const x of [-.85,.85])block(x,2,B[1]-.1,.12,2,.24,steel);wall(-W/2,W/2,0,H,B[1]-.4,B[1])
 const spire=spireOf(root,-360)
 // The brake: one long red lever, all the way down
 const lever=new T.Group();lever.position.set(0,.80,-47.42);root.add(lever);{const m=new T.MeshStandardMaterial({color:0x8b969c,metalness:.6,roughness:.35}),red=new T.MeshStandardMaterial({color:0xc82014,roughness:.4,emissive:0x5a0a04}),bar=new T.Mesh(new T.CylinderGeometry(.035,.045,.95,12).translate(0,.47,0),m),grip=new T.Mesh(new T.CapsuleGeometry(.062,.26,6,14).rotateZ(Math.PI/2).translate(0,.98,0),red);lever.add(bar,grip);lever.grip=grip}block(0,.42,-47.42,.5,.84,.5,0xc8a03a,{coat:PLATE});sticker('stripes',0,.55,-47.16,.46,.3);const ping=glow(root,0,1.75,-47.3,1.5,1.2,RED);s.sign(0,3.12,-47.8,3.4,.44,'非常制動  EMERGENCY BRAKE',0xff6a4a)
 s.beacons.push([2.2,2.75,A[1]+.24,0,.9],[-2.2,2.75,A[1]+.24,0,.9])
 windows(s)
 const folk=residents(root,[{id:'driver',who:'officeworker',x:1.4,z:-44.9,look:Math.PI,clip:'idle',hide:[2.6,-45.2]}])
 const l=finish(s,f,n,{ceiling:H,hall:3,start:{'':[0,-1.5,0]},to:n+1,shine:[W,48,.34,0,-24],rainTime:helpers.rainTime,sight:40,extra:{reach:640,city,folk,lever,pass,near:0,brake:0,taken:false,
  tickCab(dt,t){gene.uniforms.t.value=t;gene.uniforms.on.value+=((l.taken?.06:1)-gene.uniforms.on.value)*(1-Math.exp(-dt*2));halo.material.opacity=.5*gene.uniforms.on.value;core.rotation.y=t*.4;lever.rotation.x=-.40+1.32*l.brake;ping.material.opacity=l.brake?0:.3+.25*Math.sin(t*6);spire(t);spire.g.position.z=-360+150*l.near}}})
 const reset=l.reset;l.reset=function(){reset.call(l);back(l);pass.locked=true;l.near=0;folk.reset();l.taken=false;l.brake=0;city.speed=46;gene.uniforms.on.value=1};return l
}
