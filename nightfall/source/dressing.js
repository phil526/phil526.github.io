import * as T from 'three'
import {plain} from './quality'
import marketURL from './textures/market.webp'

// What makes a hall look lived in: painted shop fronts and machines cut out of the street's own picture,
// cloths hung to sag between posts, light falling through a hole, and a koi that swims in the air.
// Each kind is one draw call however many of them a place has.

// Pieces of textures/market.webp, in the units of a 700 px copy: x0, y0, x1, y1
export const CUT={bar:[165,2,640,172],ramen:[68,18,112,165],menu:[116,20,164,158],gyoza:[640,12,692,158],drinkA:[152,180,258,346],drinkB:[264,180,370,346],drinkC:[374,180,478,346],drinkD:[482,180,580,346],drinks:[152,180,580,346],girl:[92,183,145,288],city:[588,183,640,290],camera:[648,190,690,243],konbini:[18,352,58,405],atm:[28,410,60,465],shop:[72,352,658,522],clinic:[24,578,68,645],arms:[82,575,238,682],bodies:[462,575,645,682],neon:[120,530,392,572]}
let sheet
const market=()=>{if(!sheet){sheet=new T.TextureLoader().load(marketURL);sheet.colorSpace=T.SRGBColorSpace;sheet.anisotropy=4}return sheet}
// Lit pictures. ry 0 looks towards +z. bright: 1 as painted; more for a lamp behind it
export function pictures(root){
 const pos=[],uv=[],col=[],index=[],m=new T.Matrix4(),v=new T.Vector3(),e=new T.Euler(),q=new T.Quaternion(),one=new T.Vector3(1,1,1),c=new T.Color()
 return {add(name,x,y,z,w,h,ry=0,bright=1,tint=0xffffff){
   const [x0,y0,x1,y1]=CUT[name],n=pos.length/3;m.compose(new T.Vector3(x,y,z),q.setFromEuler(e.set(0,ry,0)),one);c.set(tint).multiplyScalar(bright)
   for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){v.set((a-.5)*w,(b-.5)*h,0).applyMatrix4(m);pos.push(v.x,v.y,v.z);uv.push((x0+(x1-x0)*a)/700,1-(y1+(y0-y1)*b)/700);col.push(c.r,c.g,c.b)}
   index.push(n,n+1,n+2,n,n+2,n+3)},
  finish(){if(!index.length)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(index);root.add(new T.Mesh(g,new T.MeshBasicMaterial({map:market(),vertexColors:true})))}}
}
// Cloth between four corners, hanging lowest in the middle. from, to: [x, y, z]; wide: across; sag: metres.
// glow: how much of the light above it comes through
export function cloths(root,light=[1,.72,.45]){
 const pos=[],uv=[],col=[],index=[],c=new T.Color(),N=8,M=5
 return {add(from,to,wide,sag,color,{stripe=0,ragged=.12,seed=1}={}){
   const n=pos.length/3,dx=to[0]-from[0],dz=to[2]-from[2],l=Math.hypot(dx,dz)||1,nx=-dz/l,nz=dx/l;let s=seed*7919+1;const r=()=>(s=(s*16807)%2147483647)/2147483647;c.set(color)
   for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const u=i/N,w=j/M-.5,drop=sag*4*u*(1-u)*(1-.25*Math.cos(w*6.28))+.05*Math.sin(u*17+w*9+seed),edge=(j===0||j===M?(r()-.5)*ragged:0);pos.push(from[0]+dx*u+nx*(w*wide+edge),from[1]+(to[1]-from[1])*u-drop,from[2]+dz*u+nz*(w*wide+edge));uv.push(u*l,(w+.5)*wide);const k=stripe&&Math.floor((w+.5)*wide/stripe)%2?1.5:1;col.push(Math.min(1,c.r*k),Math.min(1,c.g*k),Math.min(1,c.b*k))}
   for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=n+i*(M+1)+j;index.push(a,a+1,a+M+2,a,a+M+2,a+M+1)}},
  finish(){if(!index.length)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(index);g.computeVertexNormals()
   root.add(new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,fog:true,uniforms:T.UniformsUtils.merge([T.UniformsLib.fog,{lamp:{value:new T.Vector3(...light)}}]),vertexShader:'attribute vec3 color;varying vec3 c,n;varying vec2 q;\n#include <fog_pars_vertex>\nvoid main(){c=color;n=normal;q=uv;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader:`uniform vec3 lamp;varying vec3 c,n;varying vec2 q;float h(vec2 a){return fract(sin(dot(a,vec2(12.98,78.23)))*4375.5);}
 #include <fog_pars_fragment>
 void main(){float weave=.86+.14*sin(q.x*310.)*sin(q.y*310.),patch_=.82+.3*h(floor(q*vec2(.9,1.3))),fold=.75+.35*sin(q.x*5.+q.y*2.),stain=.75+.25*sin(q.x*1.7+3.*sin(q.y*2.1));
 vec3 l=gl_FrontFacing==(n.y>0.)?vec3(.34):vec3(.62)*lamp;gl_FragColor=vec4(c*l*weave*patch_*fold*stain*1.1,1.);
 #include <colorspace_fragment>
 #include <fog_fragment>
 }`})))}}
}
// Light through a hole in the roof: two crossed sheets of it, and dust that turns in them
export function rays(root,updates,list){
 const g=new T.PlaneGeometry(1,1),mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:{value:0}},vertexShader:'attribute vec3 tone;varying vec2 q;varying vec3 c;void main(){q=uv;c=tone;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position.x*(1.+.9*(.5-position.y)),position.yz,1.);}',
  fragmentShader:'uniform float t;varying vec2 q;varying vec3 c;void main(){float w=mix(1.9,1.,q.y),x=(q.x-.5)*2.,a=smoothstep(1.,.15,abs(x))*(.62+.38*sin(q.x*23.+t*.13)*sin(q.x*9.-t*.21))*smoothstep(0.,.35,q.y)*smoothstep(1.,.9,q.y);gl_FragColor=vec4(c*a,1.);}'})
 const mesh=new T.InstancedMesh(g,mat,list.length*2),o=new T.Object3D(),tone=new Float32Array(list.length*6),c=new T.Color()
 list.forEach(([x,y,z,w,h,color,k=.2],i)=>{c.set(color).multiplyScalar(k);for(const j of [0,1]){o.position.set(x,y-h/2,z);o.rotation.set(0,j*Math.PI/2+.4,0);o.scale.set(w,h,1);o.updateMatrix();mesh.setMatrixAt(i*2+j,o.matrix);tone.set([c.r,c.g,c.b],(i*2+j)*3)}})
 g.setAttribute('tone',new T.InstancedBufferAttribute(tone,3));mesh.frustumCulled=false;mesh.renderOrder=3;root.add(mesh);updates.push(t=>{mat.uniforms.t.value=t})
}
// Two koi made of light, turning round each other over the stalls: what is left of an old advertisement
export function koi(root,updates,x,y,z,w,h){
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:{value:0},fine:{value:plain?0:1}},vertexShader:'varying vec2 q;varying float d;void main(){q=(uv-.5)*vec2(3.,1.35);vec4 v=modelViewMatrix*vec4(position,1.);d=-v.z;gl_Position=projectionMatrix*v;}',
  fragmentShader:`uniform float t,fine;varying vec2 q;varying float d;
 float h(vec2 a){return fract(sin(dot(a,vec2(12.98,78.23)))*4375.5);}
 // A fish drawn along its own spine: s runs from the nose (0) to the end of the tail (1)
 vec3 fish(vec2 p,float ph,vec3 hue){
  float a=t*.34+ph;vec2 c=vec2(cos(a)*.86,sin(a)*.27),v=vec2(-sin(a)*.86,cos(a)*.27);float way=atan(v.y,v.x);p-=c;p=mat2(cos(way),-sin(way),sin(way),cos(way))*p;p.x=.30-p.x;
  float s=p.x/.92,bend=.055*sin(s*5.2-t*4.2+ph)*smoothstep(.1,1.,s);p.y-=bend;float y=abs(p.y),in_=step(0.,s)*step(s,1.);
  float body=.088*pow(max(0.,sin(3.1416*pow(clamp(s/.84,0.,1.),.60))),.75)+.010*step(s,.8),tail=s>.76?(s-.76)*.62:0.,fork=1.-smoothstep(.0,.05,(s-.86)-y*1.5)*step(.86,s),wide=max(body*step(s,.80),tail*fork);
  float fin=smoothstep(.0,.02,s-.24)*smoothstep(.46,.36,s)*step(y,body+(s-.22)*.62+.02*sin(t*3.+ph))+.6*smoothstep(.0,.02,s-.58)*smoothstep(.70,.64,s)*step(y,body+(s-.57)*.5),k=smoothstep(.012,-.012,y-wide)*in_,edge=smoothstep(.016,.0,abs(y-wide))*in_*step(.004,wide);
  vec2 sc=vec2(s*34.,p.y*44.);sc.x+=.5*mod(floor(sc.y),2.);float scale=.55+.45*smoothstep(.55,.2,length(fract(sc)-.5)),spot=smoothstep(.52,.60,.5+.5*sin(s*11.+ph*3.)*cos(p.y*19.+s*4.));
  vec3 o=mix(hue*.75,vec3(1.,.93,.86),1.-spot)*k*mix(1.,scale,fine)*.62+hue*edge*1.1+hue*fin*(.22+.18*sin(p.y*150.))*(1.-k);
  o+=vec3(1.)*smoothstep(.016,.008,length(vec2(s-.075,(y-.040)*.92)))*in_;return o;}
 void main(){vec3 c=fish(q,0.,vec3(1.,.26,.12))+fish(q*1.06,3.1416,vec3(.20,.75,1.));
  // Ripples under them, scan lines, and a tear in the picture now and then
  float r=length(q*vec2(1.,2.1));c+=vec3(.10,.42,.60)*.16*smoothstep(.06,.0,abs(fract(r*1.6-t*.16)-.5)*.3)*smoothstep(1.5,.3,r);
  float px=max(d*.004,.004);c*=mix(1.,.62+.38*sin(q.y*420.+t*6.),smoothstep(.05,.02,px)*fine);c*=.88+.12*step(.06,h(vec2(floor(t*9.),floor(q.y*22.))));
  c*=smoothstep(1.5,1.2,abs(q.x))*smoothstep(.675,.52,abs(q.y));gl_FragColor=vec4(c*.95,1.);
 #include <colorspace_fragment>
 }`})
 const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.renderOrder=3;root.add(m);updates.push(t=>{mat.uniforms.t.value=t});return m
}
