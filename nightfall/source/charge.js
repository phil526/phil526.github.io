import * as T from 'three'

// What a charged arm looks like: a skin of light that fills from the elbow to the knuckles,
// veins crawling through it, and short arcs jumping between the plates.
export const ELBOW=new T.Vector3(-.37,-.235,.17),FIST=new T.Vector3(-.005,-.045,-.245)
const BITS=44
const m4=new T.Matrix4(),q=new T.Quaternion(),axis=new T.Vector3(0,0,1),mid=new T.Vector3(),span=new T.Vector3(),none=new T.Matrix4().makeScale(0,0,0)
const cold=new T.Color(.16,.72,1),hot=new T.Color(1,.62,.22)
export function energy(hand){
 const u={power:{value:0},fill:{value:1},time:{value:0},flash:{value:0},tone:{value:cold.clone()}},skins=[]
 const material=place=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{...u,place:{value:place}},
 vertexShader:`uniform mat4 place;varying vec3 at,n,eye;
 #include <morphtarget_pars_vertex>
 #include <skinning_pars_vertex>
 void main(){
 #include <beginnormal_vertex>
 #include <morphinstance_vertex>
 #include <morphnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <morphtarget_vertex>
 #include <skinning_vertex>
 at=(place*vec4(transformed,1.)).xyz;n=normalize(normalMatrix*objectNormal);
 vec4 m=modelViewMatrix*vec4(transformed,1.);m.xyz+=n*.0016;eye=-m.xyz;gl_Position=projectionMatrix*m;
 }`,
 fragmentShader:`uniform float power,fill,time,flash;uniform vec3 tone;varying vec3 at,n,eye;
 float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}
 float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){
 vec3 along=vec3(${FIST.x-ELBOW.x},${FIST.y-ELBOW.y},${FIST.z-ELBOW.z});
 float s=dot(at-vec3(${ELBOW.x},${ELBOW.y},${ELBOW.z}),along)/dot(along,along);
 float lit=1.-smoothstep(fill*1.12-.05,fill*1.12+.02,s),front=exp(-pow((s-fill*1.12)*16.,2.))*step(fill,.995);
 vec3 p=at*46.;p-=along*time*9.;
 float vein=1.-abs(noise(p)*2.-1.);vein=pow(vein,9.)+.5*pow(1.-abs(noise(p*2.3+7.)*2.-1.),11.);
 float rim=pow(1.-abs(dot(normalize(n),normalize(eye))),2.4),beat=.75+.25*sin(time*7.-s*9.),knuckle=smoothstep(.72,1.,s);
 float k=lit*power*(vein*(.9+.8*power)+rim*(.3+.4*power)+knuckle*power*.22)*beat+front*(.5+rim)+flash*(.12+.6*rim)*smoothstep(.2,1.,s);
 gl_FragColor=vec4(mix(tone,vec3(1.),clamp(vein*power*.4+flash*.25,0.,.85))*k,1.);
 }`})
 const arcs=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0x8fe6ff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),BITS)
 arcs.frustumCulled=false;arcs.renderOrder=5;hand.add(arcs);for(let i=0;i<BITS;i++)arcs.setMatrixAt(i,none)
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.25,'#ffffff70');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)
 const halo=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),color:cold,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));halo.position.copy(FIST);hand.add(halo)
 let next=0,used=0;const a=new T.Vector3(),b=new T.Vector3()
 const spot=(v,s,wide)=>v.lerpVectors(ELBOW,FIST,s).add(mid.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(wide))
 return {
 // One skin over each solid piece of the arm. It shares the piece's shape, fingers included.
 // place: where the piece lies in the arm's space, when it does not hang straight from it.
 cover(o,place){
 const m=material(place?place.clone():new T.Matrix4().compose(o.position,o.quaternion,o.scale)),s=o.isSkinnedMesh?new T.SkinnedMesh(o.geometry,m):new T.Mesh(o.geometry,m)
 s.position.copy(o.position);s.quaternion.copy(o.quaternion);s.scale.copy(o.scale);s.frustumCulled=false;s.renderOrder=3;s.under=o
 if(o.isSkinnedMesh)s.bind(o.skeleton,o.bindMatrix);if(o.morphTargetInfluences)s.morphTargetInfluences=o.morphTargetInfluences
 ;(place?o.parent:hand).add(s);skins.push(s)
 },
 tick(t,{glow,fill:charge,flash},surge){
 const seen=glow>.02||flash>.01;u.power.value=glow;u.fill.value=charge;u.flash.value=flash;u.time.value=t;u.tone.value.lerpColors(cold,hot,surge*.85)
 for(const s of skins)s.visible=seen&&s.under.visible
 halo.visible=glow>.3&&charge>=1||glow>.8||flash>.02;halo.material.color.copy(u.tone.value).multiplyScalar(Math.max(0,glow-.3)*.45+flash*.42);halo.scale.setScalar(.16+.10*glow+.05*flash)
 if(t<next&&t>next-1)return
 next=t+.035;const had=used;used=0
 const bolts=glow>1.1?5:glow>.7?3:glow>.3&&Math.random()<.16?1:0
 for(let i=0;i<bolts;i++){
 let s=glow>1.1?.25+Math.random()*.6:.1+Math.random()*.7;spot(a,s,.09)
 for(let k=0;k<8&&used<BITS;k++){s=Math.min(1.04,s+.02+Math.random()*.05);spot(b,s,.085);span.subVectors(b,a);const l=span.length();q.setFromUnitVectors(axis,span.multiplyScalar(1/l));const w=.0006+.0009*Math.min(1.5,glow)*Math.random();arcs.setMatrixAt(used++,m4.compose(mid.addVectors(a,b).multiplyScalar(.5),q,span.set(w,w,l)));a.copy(b)}
 }
 for(let i=used;i<Math.max(had,used);i++)arcs.setMatrixAt(i,none)
 if(had||used)arcs.instanceMatrix.needsUpdate=true
 }}
}
