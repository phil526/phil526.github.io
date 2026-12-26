import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {FIST,ELBOW} from './charge'
import modelURL from './models/leg.glb?url'
import baseURL from './models/leg_base.webp'
import ormURL from './models/leg_orm.webp'
import normalURL from './models/leg_normal.webp'

// What the kick and the slash look like from behind his own eyes (punch.js decides when they land).
// The kick is a leg of its own (tools/make_leg.py) in three stiff pieces, bent at the knee to reach
// wherever the ankle has to be. The slash is a blade of light that runs out of the metal arm past
// his knuckles, and the arc it leaves behind it. All places are measured from the eye.
const {smoothstep,clamp}=T.MathUtils,V=T.Vector3
const THIGH=.43,SHIN=.42
//     u     hip             ankle            foot tips down
const KICK=[[0,.14,-.80,.12,.13,-1.42,-.02,.5],[.20,.13,-.60,.04,.12,-.78,-.30,.35],[.32,.11,-.48,.00,.08,-.44,-.45,.05],[.44,.07,-.40,-.14,.005,-.105,-.90,-.04],[.58,.07,-.40,-.13,.0,-.10,-.88,-.04],[.74,.12,-.55,.02,.10,-.56,-.46,.2],[1,.14,-.80,.12,.13,-1.42,-.02,.5]]
//      u     hand             the way the arm points     the way the back of the hand faces   fingers open   blade ahead of the arm
const REST=[-.17,-.24,-.50,.10,.20,-1,0,1,.3,.1,0]
const OVER=[[0,...REST],[.32,-.42,-.04,-.47,-.36,.50,-.76,.45,.75,.45,-.2,-.45],[.38,-.19,-.17,-.56,.02,.16,-1,.15,.95,.2,-.3,-.05],[.44,.08,-.22,-.54,.46,.05,-.86,-.05,1,.1,-.3,.30],[.58,.23,-.25,-.46,.84,-.04,-.52,-.15,1,.15,-.3,.35],[1,...REST]]
const BACK=[[0,...REST],[.32,.19,-.06,-.43,.84,.40,-.40,.1,.85,.5,-.2,.35],[.38,.00,-.17,-.56,.26,.16,-.97,0,.95,.2,-.3,.05],[.44,-.25,-.21,-.57,-.14,.08,-1,.05,1,.1,-.3,-.45],[.58,-.46,-.24,-.50,-.44,.02,-.9,.1,1,.15,-.3,-.62],[1,...REST]]
function at(rows,u,out){
 let i=0;while(i<rows.length-2&&u>rows[i+1][0])i++
 const a=rows[i],b=rows[i+1];let k=clamp((u-a[0])/(b[0]-a[0]),0,1);if(!i||i===rows.length-2||rows===KICK&&i!==2)k=k*k*(3-2*k)
 for(let j=1;j<a.length;j++)out[j-1]=a[j]+(b[j]-a[j])*k
 return out
}
const row=[],blade=new T.Matrix4(),own=new T.Matrix4(),f=new V(),n=new V(),s=new V(),knee=new V(),hip=new V(),ankle=new V(),pole=new V(),side=new V(),d=new V(),z=new V(),y=new V()
const basis=(m,f,n)=>{f.normalize();n.addScaledVector(f,-n.dot(f)).normalize();s.crossVectors(f,n);return m.makeBasis(f,n,s)}
// How the arm lies in its own model: along to the knuckles, and the way its back faces.
export const ALONG=new V().subVectors(FIST,ELBOW).normalize(),UP=new V(-.35,.85,.35),HAND=new V(0,-.049,-.2195)
basis(own,ALONG,UP).invert()
const REACH=.62,ROOT=new V().copy(FIST).addScaledVector(ALONG,-.115).addScaledVector(UP,.048).sub(HAND),TIP=new V().copy(ROOT).addScaledVector(ALONG,REACH+.03)
const lead=new T.Quaternion(),reach=new V().copy(TIP).sub(ROOT)
// Where the hand is at u, for a slash that throws them right (1) or left (-1).
export function slashing(way,u,place,turn){
 at(way>0?OVER:BACK,u,row);place.set(row[0],row[1],row[2]);turn.setFromRotationMatrix(basis(blade,f.set(row[3],row[4],row[5]),n.set(row[6],row[7],row[8])).multiply(own));lead.setFromAxisAngle(UP,-row[10]);return row[9]
}
// The turn that points the forearm along f with the back of the hand facing n.
export const aimed=(f,n,out,m)=>out.setFromRotationMatrix(basis(m,f,n).multiply(own))
const NOISE=`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`
// Light that covers what is behind it a little as well as adding to it, so it reads on a white wall.
const lit=(uniforms,body)=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms,
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 u;uniform float time,power;${NOISE}\nvoid main(){${body}}`})
export function edge(holder,hand){
 const u={time:{value:0},power:{value:0}}
 // The blade: straight back, curved cutting edge, drawn to a point.
 const g=new T.BufferGeometry(),pos=[],uv=[],idx=[],N=14
 for(let i=0;i<=N;i++){const k=i/N,wide=.030*(1-k**2.6)+.0015,bow=-.022*k*k;for(const e of [-1,0,1]){pos.push(k*REACH,0,bow+e*wide*(e<0?.62:1.05));uv.push(k,e*.5+.5)}if(i)for(const j of [0,1]){const q=(i-1)*3+j;idx.push(q,q+3,q+1,q+1,q+3,q+4)}}
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
 const steel=lit(u,`float cut=u.y,line=exp(-pow((cut-.86)/.10,2.)),spine=exp(-pow((cut-.42)/.10,2.));
 float flow=noise(vec2(u.x*16.-time*13.,cut*5.)),grow=smoothstep(power*1.08,power*1.08-.10,u.x)*step(.001,power),rim=smoothstep(0.,.12,cut)*smoothstep(1.,.93,cut);
 float a=grow*rim*(.38+.35*flow+line+.5*spine);vec3 c=mix(vec3(.05,.62,1.),vec3(.75,.98,1.),clamp(line+.45*spine*flow,0.,1.));
 gl_FragColor=vec4(c*a*1.55,clamp(a*.8,0.,.92));`)
 const mesh=new T.Mesh(g,steel);mesh.frustumCulled=false;mesh.renderOrder=6;mesh.position.copy(ROOT).add(HAND);const straight=mesh.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(ALONG,UP,s.crossVectors(ALONG,UP))).clone();mesh.visible=false;hand.add(mesh)
 // The arc hanging in the air behind it.
 const M=22,trail=new T.BufferGeometry(),tp=new Float32Array((M+1)*6),tu=[],ti=[]
 for(let i=0;i<=M;i++){tu.push(i/M,0,i/M,1);if(i){const q=(i-1)*2;ti.push(q,q+2,q+1,q+1,q+2,q+3)}}
 trail.setAttribute('position',new T.BufferAttribute(tp,3));trail.setAttribute('uv',new T.Float32BufferAttribute(tu,2));trail.setIndex(ti)
 const arc=new T.Mesh(trail,lit({time:u.time,power:{value:0}},`float age=u.x,out_=u.y,band=smoothstep(.12,.9,out_)*smoothstep(1.,.95,out_);
 float torn=noise(vec2(age*7.+time*2.,out_*22.)),fade=pow(1.-age,1.5)*power,line=exp(-pow((out_-.92)/.045,2.));
 float a=fade*(band*(.30+.75*torn*torn)+line*1.15);gl_FragColor=vec4(mix(vec3(.04,.50,.95),vec3(.70,.97,1.),line)*a*1.5,clamp(a*.6,0.,.8));`))
 arc.frustumCulled=false;arc.renderOrder=5;arc.visible=false;holder.add(arc)
 const place=new V(),turn=new T.Quaternion(),p=new V()
 return (t,m)=>{
 const on=m.move==='slash'&&m.u>0;mesh.visible=on;u.time.value=t%50
 if(!on){arc.visible=false;return}
 slashing(m.side,m.u,place,turn);mesh.quaternion.copy(straight).premultiply(lead)
 u.power.value=smoothstep(m.u,.06,.29)*(1-smoothstep(m.u,.60,.80))
 const fade=m.u<.44?1:1-smoothstep(m.u,.455,.60);arc.visible=m.u>.33&&fade>.01;arc.material.uniforms.power.value=fade
 if(!arc.visible)return
 // Worked out from the swing itself and not from past frames, so it is round at any frame rate.
 const head=Math.min(m.u,.47),tail=Math.max(.325,head-.125)
 for(let i=0;i<=M;i++){slashing(m.side,head+(tail-head)*i/M,place,turn);p.copy(ROOT).applyQuaternion(turn).add(place).toArray(tp,i*6);p.copy(reach).applyQuaternion(lead).add(ROOT).applyQuaternion(turn).add(place).toArray(tp,i*6+3)}
 trail.attributes.position.needsUpdate=true
 }
}
export function leg(holder,env,ready){
 const g=new T.Group(),parts={};g.visible=false;holder.add(g)
 for(const k of ['thigh','shin','foot'])g.add(parts[k]=new T.Group())
 const tl=new T.TextureLoader(),tex=(url,c)=>{const t=tl.load(url);t.flipY=false;t.anisotropy=8;if(c)t.colorSpace=T.SRGBColorSpace;return t},orm=tex(ormURL)
 const skin=new T.MeshStandardMaterial({map:tex(baseURL,true),normalMap:tex(normalURL),aoMap:orm,roughnessMap:orm,metalnessMap:orm,metalness:1,roughness:1,envMap:env,envMapIntensity:2.1}),glow=new T.MeshBasicMaterial({color:new T.Color(0x5cf0ff).multiplyScalar(1.25)})
 const loader=new GLTFLoader();loader.setMeshoptDecoder(MeshoptDecoder)
 loader.load(modelURL,({scene})=>{
 const found=[];scene.updateMatrixWorld(true);scene.traverse(o=>{if(o.isMesh)found.push(o)})
 for(const o of found){let q=o;while(q&&!/^(thigh|shin|foot)(_|$)/.test(q.name))q=q.parent;if(!q)continue;const [part,kind]=q.name.split('_'),w=o.matrixWorld.clone();o.material=kind?glow:skin;parts[part].add(o);w.decompose(o.position,o.quaternion,o.scale);o.frustumCulled=false}
 ready()
 })
 const set=(o,from,way)=>{o.position.copy(from);z.copy(way).negate();y.crossVectors(z,side);o.quaternion.setFromRotationMatrix(blade.makeBasis(side,y,z))}
 // It finishes its own way down even if the next blow has already started.
 let u=0,last=0
 return {skin,tick(t,m){
 const dt=clamp(t-last,0,.1);last=t
 if(m.move==='kick'&&m.u>0)u=m.u;else if(u){u=Math.max(u,.58)+dt/.62;if(u>=1)u=0}
 g.visible=u>.02;if(!g.visible)return
 at(KICK,u,row);hip.set(row[0],row[1],row[2]);ankle.set(row[3],row[4],row[5]);d.subVectors(ankle,hip);const long=Math.min(d.length(),THIGH+SHIN-.004);d.normalize()
 // Two bones and the length between them give the bend; the knee goes up and a little out.
 pole.set(.22,1,-.55);pole.addScaledVector(d,-pole.dot(d)).normalize();const along=(THIGH*THIGH-SHIN*SHIN+long*long)/(2*long),up=Math.sqrt(Math.max(0,THIGH*THIGH-along*along))
 knee.copy(hip).addScaledVector(d,along).addScaledVector(pole,up);ankle.copy(hip).addScaledVector(d,long);side.crossVectors(d,pole).normalize()
 set(parts.thigh,hip,f.subVectors(knee,hip).normalize());set(parts.shin,knee,f.subVectors(ankle,knee).normalize());parts.foot.position.copy(ankle);parts.foot.quaternion.copy(parts.shin.quaternion);parts.foot.rotateX(-row[6]*1.6)
 }}
}
