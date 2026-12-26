import * as T from 'three'

// Vents, gratings and extractor fans. Each is one flat square whose shader looks along the ray
// into the wall behind it: slats and bars have real thickness, cover one another as he walks past
// and let him see the fan or the pipes at the back. All of a room's grilles are one draw call.
//  louvre: angled slats    fan: hexagonal mesh over a turning fan
//  grate: a floor grating over a lit service duct    slot: punched plate over a lamp
export const GRILLES=['louvre','fan','grate','slot']
const quad=new T.PlaneGeometry(1,1)
const material=u=>new T.ShaderMaterial({uniforms:{accent:u.accent,alarm:u.alarm,clock:u.clock,dim:u.dim,cloud:u.cloud,relief:u.relief,haze:{value:new T.Color(0)},thick:{value:0}},
 polygonOffset:true,polygonOffsetFactor:-1,
 vertexShader:`attribute float kind;varying vec3 p,e;varying vec2 size;varying float k,seed,flat_,seen;
 void main(){
 mat4 m=modelMatrix*instanceMatrix;size=vec2(length(m[0].xyz),length(m[1].xyz));k=kind;
 mat3 r=mat3(normalize(m[0].xyz),normalize(m[1].xyz),normalize(m[2].xyz));
 p=vec3(position.xy*size,0.);e=transpose(r)*(cameraPosition-m[3].xyz);flat_=abs(r[2].y);seed=fract(dot(m[3].xyz,vec3(.37,.71,.53)));
 vec4 v=viewMatrix*m*vec4(position,1.);seen=length(v.xyz);gl_Position=projectionMatrix*v;}`,
 fragmentShader:`uniform vec3 accent,haze;uniform float alarm,clock,dim,thick;uniform sampler2D cloud;uniform highp sampler2DArray relief;
 varying vec3 p,e;varying vec2 size;varying float k,seed,flat_,seen;
 float box(vec2 q,vec2 h){vec2 d=abs(q)-h;return max(d.x,d.y);}
 vec2 hexAt(vec2 q){const vec2 s=vec2(1.,1.732);vec2 a=mod(q,s)-s*.5,b=mod(q-s*.5,s)-s*.5;return dot(a,a)<dot(b,b)?a:b;}
 float hex(vec2 q){q=abs(q);return max(dot(q,vec2(.5,.866)),q.x);}
 // What is behind: a fan in a round shroud with a dull lamp beyond it, in metres from the middle.
 vec3 fan(vec2 q,float r,float px){
 float d=length(q),a=atan(q.y,q.x)+clock*(2.6+2.*seed)+d*2.2/r,blade=smoothstep(.18,.30,abs(fract(a*.7958)-.5)),hub=smoothstep(r*.24+px,r*.24-px,d);
 vec3 back=accent*(.10+.22*exp(-d*d/(r*r)*2.))+vec3(.03,.035,.04);
 vec3 c=mix(vec3(.016,.018,.02)*(1.+2.*max(0.,sin(a*5.))),back,blade*step(d,r*.93));
 c=mix(c,vec3(.10,.11,.12)*(1.2-.7*d/(r*.24)),hub);c=mix(c,accent*.8,smoothstep(r*.05+px,r*.05-px,d));
 float rim=smoothstep(.02*r+px,0.,abs(d-r*.96));return mix(c,vec3(.12,.13,.14),rim)*step(d,r*1.02)+vec3(.012,.014,.016)*step(r*1.02,d);
 }
 void main(){
 float px=max(fwidth(p.x),fwidth(p.y)),near_=1.-smoothstep(.006,.022,px);
 vec3 d=normalize(p-e);vec2 h=size*.5;float edge=box(p.xy,h);
 float rim=k>1.5&&k<2.5?.045:.055,in_=box(p.xy,h-rim);
 vec3 grain=texture(relief,vec3((p.xy+seed*7.)*1.7,2.)).rgb;float dirt=texture2D(cloud,(p.xy+seed*9.)*.45).r;
 vec3 metal=vec3(.40,.43,.45)*(.62+.6*grain.b)*(.72+.5*dirt),c;
 float up=.62+.38*smoothstep(-h.y,h.y,p.y);
 if(in_>0.){
 // Frame: a bevelled lip with a countersunk screw every so often
 float lip=smoothstep(.012,.0,in_),outer=smoothstep(-.010,0.,edge);c=metal*(1.-.55*lip+.35*outer*step(0.,p.y)-.25*outer*step(p.y,0.));
 vec2 n=max(vec2(1.),floor((size-2.*rim)/.55)),q=p.xy;vec2 g=(size-vec2(rim))/n;q=abs(p.xy);
 vec2 s=abs(p.x)>h.x-rim?vec2(h.x-rim*.5,(floor((p.y+h.y-rim*.5)/g.y+.5))*g.y-h.y+rim*.5):vec2(0.);
 vec2 t=abs(p.x)>h.x-rim?vec2(abs(p.x)-s.x,p.y-s.y):vec2(p.x-(floor((p.x+h.x-rim*.5)/g.x+.5)*g.x-h.x+rim*.5),abs(p.y)-(h.y-rim*.5));
 float sd=length(t),slot_=step(abs(dot(t,vec2(.6,.8))),.0016)*step(sd,.008);c*=1.-near_*(.55*(1.-smoothstep(.0085,.0115,sd))*smoothstep(.0065,.0085,sd)+.7*slot_);c*=1.+near_*.3*(1.-smoothstep(.006,.008,sd));
 }else{
 float shadow=smoothstep(0.,-.05,box(p.xy+vec2(0.,.0),h-rim)),top=smoothstep(h.y-rim,h.y-rim-.09,p.y);shadow=.35+.65*shadow*mix(.45,1.,top);
 float deep=max(.12,-d.z);
 if(k<.5){
 // Slats lean outwards at the foot: the eye sees the lit top of each, or between them.
 const float S=.062,L=.052,LEAN=.75;float y=p.y+h.y,vy=d.y-d.z*LEAN,at=y/S,f=fract(at),to=vy>0.?(1.-f)*S/max(vy,1e-4):f*S/max(-vy,1e-4),z=to*deep;
 float far_=.30/deep;vec3 back=fan(p.xy+d.xy*far_,min(.42,max(h.x,h.y)*.8),px)*.9;
 float w=.012,nose=min(f,1.-f)*S;
 vec3 slat=metal*(vy>0.?.30:.95)*mix(1.,.28,z/L);
 c=mix(back,slat,step(z,L)*step(abs(p.x+d.x*to),h.x-rim+.02));
 float front=1.-smoothstep(w*.5-px*.5,w*.5+px*.5,nose);c=mix(c,metal*(f<.5?1.15:.62),front);
 // Stiffeners every half metre
 float b=abs(mod(p.x+.25,.5)-.25);c=mix(c,metal*.8,1.-smoothstep(.009,.009+px,b));
 c=mix(vec3(.13,.14,.15),c,near_)*shadow;
 }else if(k<1.5){
 float S=.034;vec2 q=p.xy/S;float a=hex(hexAt(q)),b=hex(hexAt((p.xy+d.xy*.010/deep)/S)),aa=max(px/S,.02);
 float hole=1.-smoothstep(.40-aa,.40+aa,a),hole2=1.-smoothstep(.40-aa,.40+aa,b);
 float n=max(1.,floor(size.x/size.y+.5)),cell=(size.x-2.*rim)/n;vec2 m=vec2((fract((p.x+h.x-rim)/cell)-.5)*cell,p.y)+d.xy*.09/deep;
 vec3 back=fan(m,min(cell,size.y-2.*rim)*.47,px);
 c=mix(metal*.9,mix(metal*.26,back*1.5,hole2),hole);c=mix(mix(metal*.4,back,.55),c,near_)*shadow;
 }else if(k<2.5){
 // Bearing bars across, twisted rods along; pipes and a work light in the duct below
 const float B=.036,R=.11,D=.032;float f=fract(p.x/B),t=abs(f-.5)*B,aa=px*.6;
 float vx=d.x,to=vx>0.?(1.-f)*B/max(vx,1e-4):f*B/max(-vx,1e-4),z=to*deep;
 vec2 b=p.xy+d.xy*.42/deep;float pipe=fract(b.x*4.2+.2)-.5,row=floor(b.x*4.2+.2),round_=sqrt(max(0.,1.-pipe*pipe*5.5));
 vec3 pc=mod(row,3.)<.5?vec3(.34,.10,.06):mod(row,3.)<1.5?vec3(.32,.35,.36):vec3(.36,.27,.08);
 float lamp_=exp(-pow(abs(fract(b.y*.42+seed)-.5)*7.,2.));
 vec3 back=(abs(pipe)<.42?pc*round_*(1.-.5*smoothstep(.03,.0,abs(fract(b.y*1.1)-.5)*.2)):vec3(.02))*(.12+1.1*lamp_)+accent*.16*lamp_;
 vec3 side=metal*.42*mix(1.,.3,z/D);c=mix(back,side,step(z,D));
 float bar=smoothstep(B*.5-.0055-aa,B*.5-.0055+aa,t),rod=1.-smoothstep(.0045-aa,.0045+aa,abs(fract(p.y/R)-.5)*R);
 c=mix(c,metal*.95*(.8+.4*step(.5,fract(p.y/.011))*near_),max(bar,rod*.9));c=mix(mix(metal*.36,back,.45),c,near_);c*=.45+.55*smoothstep(0.,-.03,in_);
 }else{
 vec2 g=vec2(.105,.034);float row=floor(p.y/g.y);vec2 q=vec2(mod(p.x+mod(row,2.)*g.x*.5,g.x)-g.x*.5,mod(p.y,g.y)-g.y*.5);
 float s=length(vec2(max(0.,abs(q.x)-.034),q.y))-.0085;vec2 q2=q+d.xy*.008/deep;float s2=length(vec2(max(0.,abs(q2.x)-.034),q2.y))-.0085,aa=max(px*.7,.0008);
 vec3 back=accent*(.55+.25*sin(clock*1.3+seed*20.));c=mix(metal*.95,mix(metal*.3,back,1.-smoothstep(-aa,aa,s2)),1.-smoothstep(-aa,aa,s));c=mix(mix(metal,back,.2),c,near_)*shadow;
 }}
 c*=(flat_>.5?.75:up)*dim*2.1;c+=vec3(.5,.02,.01)*alarm*.25*(.5+.5*sin(clock*4.6))*dot(c,vec3(.4))*3.;
 c=mix(haze,c,exp(-thick*thick*seen*seen));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
// u: the room's own uniforms, so the grilles follow its light, its colour and its alarm.
export function grilles(root,u){
 const list=[],o=new T.Object3D()
 return {
 // On a wall (ry), or with lie: 1 in the floor facing up, -1 in a ceiling facing down.
 add(kind,x,y,z,w,h,ry=0,lie=0){o.position.set(x,y,z);o.rotation.set(-lie*Math.PI/2,lie?0:ry,lie?ry:0);o.scale.set(w,h,1);o.updateMatrix();list.push([o.matrix.clone(),GRILLES.indexOf(kind)])},
 finish(){
 if(!list.length)return
 const geo=quad.clone();geo.setAttribute('kind',new T.InstancedBufferAttribute(new Float32Array(list.map(l=>l[1])),1))
 const m=new T.InstancedMesh(geo,material(u),list.length);list.forEach(([a],i)=>m.setMatrixAt(i,a));m.frustumCulled=false;root.add(m)
 m.onBeforeRender=(r,scene)=>{const f=scene.fog,v=m.material.uniforms;if(f){v.haze.value.copy(f.color);v.thick.value=f.density||0}m.material.uniformsNeedUpdate=true}
 }}
}
