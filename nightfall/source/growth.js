import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {V,glow} from './city'
import {burst,puff} from './sparks'
import {flare} from './shots'

// What the owner's laboratories have let into the walls of his tower: black roots with green light running
// along them, skins that close doorways, and the hearts that keep it all alive. Shoot the hearts and the part
// they feed goes dark, dries up and lets go.
export const GREEN=0x59ffb0
const PARTS=4,seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647,{clamp,damp}=T.MathUtils
// The same light in the walls themselves, for the light recipe of a room (see plot in facility.js): where is
// how grown over a place is, 0 to 1, and part which heart it hangs on, both in GLSL and both of p.
export const VEINS=`uniform float vital[${PARTS}];
 vec3 veined(vec3 p,vec3 n,vec3 e,float much,float on){
 if(much<.01)return e;vec3 an=abs(n);vec2 q=an.y>.6?p.xz:an.x>.6?p.zy:p.xy;
 float a=texture2D(cloud,q*.045).r,b=texture2D(cloud,q*.11+.37).r,skin=smoothstep(.62-.42*much,.74-.40*much,a*.7+b*.3);
 float v=1.-smoothstep(0.,.045,abs(b-.5)),w=1.-smoothstep(0.,.03,abs(a-.5)),beat=.45+.55*pow(.5+.5*sin(clock*2.1-a*16.-p.y*.7),3.);
 return mix(e,e*.16,skin)+vec3(.16,1.,.52)*(v*.7+w)*skin*beat*on*(3.2+3.*smoothstep(.85,1.,much));}
`
const CODE=`uniform float t,vital[${PARTS}];uniform vec3 fogColor;uniform float fogDensity,alarm;`
const material=()=>new T.ShaderMaterial({uniforms:{t:{value:0},vital:{value:new Array(PARTS).fill(1)},fogColor:{value:new T.Color()},fogDensity:{value:.02},alarm:{value:0}},
 vertexShader:`attribute vec3 run;varying vec3 n,e,r;varying float y;uniform float t,vital[${PARTS}];void main(){r=run;float on=vital[int(run.z+.5)];vec3 q=position-normal*(1.-on)*run.y*.45+normal*run.y*.10*sin(t*2.2-run.x*1.4)*on;vec4 m=modelViewMatrix*vec4(q,1.);n=normalMatrix*normal;e=-m.xyz;y=normal.y;gl_Position=projectionMatrix*m;}`,
 fragmentShader:CODE+`varying vec3 n,e,r;varying float y;
 void main(){vec3 N=normalize(n),E=normalize(e);float on=vital[int(r.z+.5)],f=max(0.,dot(N,E)),rim=pow(1.-f,2.6),wet=pow(max(0.,dot(N,normalize(E+vec3(.2,.8,.3)))),42.);
 // Rings in the hide, and pulses of light that travel along it
 float ring=.80+.12*sin(r.x*17.+sin(r.x*5.)*3.+N.x*2.)+.12*sin(N.x*9.+N.y*7.+r.x*3.),go=pow(.5+.5*sin(r.x*1.5-t*2.6+r.z),12.),seam=smoothstep(.90,1.,sin(N.x*5.+N.y*4.+r.x*5.+sin(r.x*8.3+N.z*3.)*1.6))+.6*smoothstep(.93,1.,sin(N.y*6.-N.x*3.-r.x*9.+sin(r.x*3.1)*2.));
 vec3 c=vec3(.020,.030,.027)*ring*(.5+.5*y+.35)+vec3(.10,.16,.14)*rim*.55+vec3(.5,.62,.58)*wet*.5;
 c+=vec3(.10,.95,.45)*on*(seam*(.10+.8*go)+go*(.20+.45*rim));c=mix(c,vec3(.045,.042,.038)*ring+rim*.03,(1.-on)*.8);
 c+=vec3(.25,.01,.005)*alarm*rim*.6;float d=length(e)*fogDensity;c=mix(fogColor,c,exp(-d*d));gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})
// A skin of it stretched over a doorway, w wide and h high. off: 0 whole, 1 gone.
const veil=()=>new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{t:{value:0},off:{value:0}},vertexShader:'varying vec2 v;varying vec3 e;uniform float t;void main(){v=uv;vec3 q=position;q.z+=.07*sin(t*1.7+uv.x*7.)*sin(uv.y*3.14)*sin(uv.x*3.14);vec4 m=modelViewMatrix*vec4(q,1.);e=-m.xyz;gl_Position=projectionMatrix*m;}',
 fragmentShader:`varying vec2 v;varying vec3 e;uniform float t,off;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}
 vec2 cell(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=vec2(h(i+g),h(i+g+7.3))+g-f;float d=dot(o,o);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(vec2(a,b));}
 void main(){vec2 p=v*vec2(5.,5.);vec2 a=cell(p),b=cell(p*2.3+4.);float rib=1.-smoothstep(.02,.16,a.y-a.x),fine=1.-smoothstep(.02,.10,b.y-b.x),edge=min(min(v.x,1.-v.x),min(v.y,1.-v.y));
 float gone=off*1.35-(rib*.35+(1.-smoothstep(0.,.5,edge))*.4);if(gone>.0&&a.x*.9+h(floor(p*9.))*.12<gone*1.3)discard;
 float beat=pow(.5+.5*sin(t*2.2-a.x*6.+p.y),4.);vec3 c=vec3(.012,.022,.019)+vec3(.03,.05,.045)*fine+vec3(.05,.42,.22)*(rib*(.35+.65*beat)+fine*.16)*(1.-off)+vec3(.04,.24,.13)*(1.-a.x)*.5*(1.-off);
 gl_FragColor=vec4(c,.90+.1*rib);
 #include <colorspace_fragment>
 }`})
const at=new V(),near=new V(),up=new V(0,1,0)
// Puts it into a building made with plot(). s.k.u needs k.u.vital, which this adds: put VEINS in the recipe's
// `more` when it is used on the walls as well.
export function growth(s,{seed=5}={}){
 const {root,k}=s,r=seeded(seed),parts=[],mat=material(),vital=mat.uniforms.vital.value,want=new Array(PARTS).fill(1),hearts=[],skins=[],rand=q=>(r()-.5)*q
 k.u.vital={value:vital};let eye=null
 // One root through the given places, r0 thick where it starts and r1 where it ends
 function vine(points,r0=.12,r1=.02,part=0,round=7){
  const curve=new T.CatmullRomCurve3(points.map(p=>p.isVector3?p:new V(...p))),long=curve.getLength(),n=clamp(Math.round(long*2.2),5,34),g=new T.TubeGeometry(curve,n,1,round),p=g.attributes.position,m=g.attributes.normal,run=new Float32Array(p.count*3),phase=r()*9
  for(let i=0;i<=n;i++){const u=i/n,w=(r0+(r1-r0)*u**.8)*(1+.20*Math.sin(u*long*3.1+phase)+.12*Math.sin(u*long*7.7));for(let j=0;j<=round;j++){const q=i*(round+1)+j;at.fromBufferAttribute(p,q);near.fromBufferAttribute(m,q);at.addScaledVector(near,w-1);p.setXYZ(q,at.x,at.y,at.z);run.set([u*long+phase,w,part],q*3)}}
  g.setAttribute('run',new T.BufferAttribute(run,3));g.deleteAttribute('uv');parts.push(g);return curve
 }
 // Lumps: eggs, knots, the swellings where roots meet
 function lump(x,y,z,a,b=a,c=a,part=0){const m=new T.IcosahedronGeometry(1,2),p=m.attributes.position,run=new Float32Array(p.count*3),h=r()*9;for(let i=0;i<p.count;i++){at.fromBufferAttribute(p,i);const w=1+.10*Math.sin(at.x*5+h)*Math.sin(at.y*6-h)+.05*Math.sin(at.z*11);m.attributes.normal.setXYZ(i,at.x,at.y,at.z);p.setXYZ(i,x+at.x*a*w,y+at.y*b*w,z+at.z*c*w);run.set([at.y*2+h,Math.min(a,b,c)*.5,part],i*3)}m.setAttribute('run',new T.BufferAttribute(run,3));m.deleteAttribute('uv');const ix=new Uint32Array(p.count);for(let i=0;i<ix.length;i++)ix[i]=i;m.setIndex(new T.BufferAttribute(ix,1));parts.push(m)}
 // Roots spreading over a flat wall from one place. face: the way the wall looks, [x, z] or 'up' and 'down'
 function crawl(x,y,z,face,{n=7,long=4,r0=.12,part=0,down=.3,box}={}){
  const flat=typeof face==='string',nx=flat?0:face[0],nz=flat?0:face[1],ny=flat?(face==='up'?1:-1):0,U=flat?[1,0,0]:[nz,0,-nx],W=flat?[0,0,1]:[0,1,0]
  for(let i=0;i<n;i++){let h=(i+r()*.7)/n*Math.PI*2,a=0,b=0;const pts=[],l=long*(.55+.6*r()),m=6;for(let j=0;j<=m;j++){const lift=.05+.11*r()*(j?1:0)+(j===0?r0*.6:0);let px=x+U[0]*a+nx*lift,py=y+W[1]*b+ny*lift,pz=z+U[2]*a+W[2]*b+nz*lift;if(box){px=clamp(px,box[0],box[1]);py=clamp(py,box[2],box[3]);pz=clamp(pz,box[4],box[5])}pts.push(new V(px,Math.max(.03,py),pz));h+=rand(1.1);a+=Math.cos(h)*l/m;b+=Math.sin(h)*l/m-(flat?0:down*l/m*.5)}vine(pts,r0*(.7+.6*r()),.012,part,6)}
 }
 // Ropes of it hanging from above, some with an egg at the end
 function hang(x,z,top,n,{long=2.6,wide=2,part=0,egg=.3}={}){for(let i=0;i<n;i++){const a=x+rand(wide*2),b=z+rand(wide*2),l=long*(.3+.8*r());vine([[a,top+.1,b],[a+rand(.3),top-l*.4,b+rand(.3)],[a+rand(.5),top-l,b+rand(.5)]],.05+.05*r(),.015,part,5);if(r()<egg)lump(a,top-l-.12,b,.13,.2,.13,part)}}
 // Something to shoot at: a heart as big as a head and more, held in a claw of roots
 function heart(x,y,z,{size=.62,part=0,hp=14,face=[0,1],name='HEART'}={}){
  const g=new T.Group();g.position.set(x,y,z);root.add(g);const own=new T.ShaderMaterial({uniforms:{t:{value:0},hit:{value:0},on:{value:1}},vertexShader:'varying vec3 n,e,p;uniform float t,on;void main(){p=position;float b=pow(.5+.5*sin(t*4.2),4.);vec3 q=position*(1.+(.12*b+.05*sin(position.y*9.+t*3.))*on-.30*(1.-on));vec4 m=modelViewMatrix*vec4(q,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}',
   fragmentShader:'varying vec3 n,e,p;uniform float t,hit,on;void main(){float f=abs(dot(normalize(n),normalize(e))),rim=pow(1.-f,1.8),b=pow(.5+.5*sin(t*4.2),4.);float v=pow(.5+.5*sin(p.y*15.+sin(p.x*13.+t)*2.2+sin(p.z*12.)*1.5),14.)+.5*pow(.5+.5*sin(p.x*21.-p.z*17.+sin(p.y*19.)*2.),18.);vec3 c=vec3(.03,.42,.20)*(.35+.9*f*(.4+b))+vec3(.35,1.,.62)*(v*.9+rim*.5)*(.5+b);gl_FragColor=vec4(c*on+vec3(.03,.035,.03)*(1.-on)+vec3(1.)*hit*.8,1.);\n#include <colorspace_fragment>\n}'})
  const geo=new T.IcosahedronGeometry(size,4),p=geo.attributes.position;for(let i=0;i<p.count;i++){at.fromBufferAttribute(p,i);const l=1+.16*Math.sin(at.y*7/size*.6)+.10*Math.sin(at.x*9/size*.6);p.setXYZ(i,at.x*l*.86,at.y*l*1.12,at.z*l*.86)}geo.computeVertexNormals()
  const m=new T.Mesh(geo,own);g.add(m);const halo=glow(root,x+face[0]*.3,y,z+face[1]*.3,size*5.4,size*5.4,GREEN);halo.material.opacity=.55
  for(let i=0;i<7;i++){const a=i*Math.PI*2/7+rand(.4),R=size*(1.5+.5*r()),ux=face[1]*Math.cos(a),uz=-face[0]*Math.cos(a),uy=Math.sin(a),B=-size*.8;vine([[x+ux*R*1.7+face[0]*B,Math.max(.05,y+uy*R*1.7),z+uz*R*1.7+face[1]*B],[x+ux*R*1.15+face[0]*.1,Math.max(.05,y+uy*R*1.15),z+uz*R*1.15+face[1]*.1],[x+ux*size*.55+face[0]*size*.86,Math.max(.05,y+uy*size*.55),z+uz*size*.55+face[1]*size*.86]],size*.24,size*.04,part,6)}
  const e={boss:true,heart:true,turret:true,name,g,p:g.position,hp,max:hp,down:0,flinch:0,duck:0,stun:0,alert:true,memory:0,pulse:new T.Object3D(),aura:new T.Object3D(),head:new T.Object3D(),part}
  const ray=new T.Ray(),R=size*1.22
  e.open=()=>false
  e.probe=(from,d)=>{if(!e.hp||e.asleep)return null;const s=at.copy(g.position).sub(from).dot(d);if(s<0)return null;ray.set(from,d).closestPointToPoint(g.position,near);const o=near.distanceToSquared(g.position);if(o>R*R)return null;const q=Math.max(0,s-Math.sqrt(R*R-o));return {dist:q,point:from.clone().addScaledVector(d,q)}}
  e.take=(amount,kind)=>{if(!e.hp||e.asleep)return 0;own.uniforms.hit.value=1;if(eye&&eye.distanceTo(g.position)>24)amount*=.3;e.hp=Math.max(0,e.hp-amount*(kind==='heavy'?1.6:1));puff(g.position,.3,.5,0x1f6a48);if(!e.hp)burstOpen(e);return amount}
  const o={e,own,halo,flash:0,fresh(){e.hp=e.max;own.uniforms.on.value=1;halo.material.opacity=.55}};hearts.push(o);return e
 }
 const api={vine,lump,crawl,hang,heart,vital,want,mat,list:hearts,onBurst:null,
  // Closes the doorway d (see door() in facility.js) until its skin is told to go
  skin(d,z,w,h,x=0){const m=new T.Mesh(new T.PlaneGeometry(w,h,16,16),veil());m.position.set(x,h/2,z);root.add(m);const o={m,d,off:0,go:false};skins.push(o);return o},
  // Every heart on that part is dead
  dead:part=>hearts.filter(o=>o.e.part===part).every(o=>!o.e.hp),
  left:part=>hearts.filter(o=>o.e.part===part&&o.e.hp).length,
  // The nearest live heart on that part
  next(part,p){let b=null,d=1e9;for(const {e} of hearts)if(e.hp&&e.part===part){const q=Math.hypot(e.p.x-p.x,e.p.z-p.z);if(q<d){d=q;b=e}}return b},
  arm(enemies){for(const {e} of hearts)if(!enemies.includes(e))enemies.push(e)},
  finish(){if(parts.length){const m=new T.Mesh(mergeGeometries(parts),mat);m.frustumCulled=false;root.add(m);api.mesh=m;parts.length=0}const f=s.world.fog;mat.uniforms.fogColor.value.copy(f.color);mat.uniforms.fogDensity.value=f.density
   k.updates.push(t=>{mat.uniforms.t.value=t;if(k.u.alarm)mat.uniforms.alarm.value=k.u.alarm.value;for(const o of hearts){o.own.uniforms.t.value=t+o.e.p.x}for(const o of skins)o.m.material.uniforms.t.value=t})},
  tick(dt,p){eye=p;for(let i=0;i<PARTS;i++)vital[i]=damp(vital[i],want[i],1.5,dt)
   for(const o of hearts){const u=o.own.uniforms;u.hit.value=Math.max(0,u.hit.value-dt*7);u.on.value=damp(u.on.value,o.e.hp?1:0,5,dt);o.halo.material.opacity=.55*u.on.value}
   for(const o of skins)if(o.go&&o.off<1){o.off=Math.min(1,o.off+dt/1.4);o.m.material.uniforms.off.value=o.off;o.m.visible=o.off<1}},
  reset(){want.fill(1);vital.fill(1);for(const o of hearts)o.fresh();for(const o of skins){o.go=false;o.off=0;o.m.visible=true;o.m.material.uniforms.off.value=0}}}
 function burstOpen(e){const p=e.p;flare(p.clone(),160,0x7fffc0,4,14);burst(p,up,40,6,0x7fffc0);for(let i=0;i<7;i++)puff(at.copy(p).add(near.set(rand(1),rand(1),rand(1))),.6+.5*r(),1.2,i%2?0x2f8a5c:0x14301f);api.onBurst?.(e)}
 return api
}
