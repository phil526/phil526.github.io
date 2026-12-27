import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {V} from './city'
import {q} from './quality'
import {strikeAt} from './shots'
import {burst,fork,puff} from './sparks'

// What comes off people and machines. The soldiers are men with metal in them: they bleed, and what is
// torn off them trails wires. Androids, drones and sentries have no blood at all and simply come apart.
// Everything wet is one draw (drops in the air and marks on floors and walls), all the small torn pieces are
// another, and an arm, a leg or a head is cut out of the very model it comes off (limbOf), so it matches.
const DROPS=210,MARKS=84,BITS=72,LIMBS=9
const $=id=>document.getElementById(id)
const a=new V(),b=new V(),c=new V(),d=new V(),up=new V(0,1,0),out=new V(0,0,1),none=new V()
const out2=new V(),m4=new T.Matrix4(),m5=new T.Matrix4(),qa=new T.Quaternion(),qb=new T.Quaternion(),tone=new T.Color(),zero=new T.Matrix4().makeScale(0,0,0)
const rnd=(n=1)=>(Math.random()-.5)*2*n,any=list=>list[Math.floor(Math.random()*list.length)]
const drops=[],marks=[],bits=[],limbs=[],stuck=[],leaks=[],pools=[],cut=new Set()
let wet,at,ax,ay,ink,bit,sort,parent,height=()=>0,walls=[],dropTurn=0,markTurn=0,dotTurn=0,bitTurn=0,limbTurn=0,few=1,crowd=[],primed=0

// A switch in Settings, for playing with the family about.
const wanted=()=>$('gore')?.checked!==false

export const machine=e=>!!(e.android||e.drone||e.turret||e.metal)
export const bleeds=e=>!machine(e)&&!e.boss&&!e.sap&&wanted()

// ---------------------------------------------------------------- blood
// Four marks on one sheet: spatter, a burst with rays, a pool, a smear that runs down.
function sheet(){
 const S=1024,H=S/2,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');let s=91
 const r=()=>(s=(s*16807)%2147483647)/2147483647
 const dot=(x,y,w,h=w,turn=0)=>{g.save();g.translate(x,y);g.rotate(turn);g.scale(w,h);const k=g.createRadialGradient(0,0,0,0,0,1);k.addColorStop(0,'#ffffffd0');k.addColorStop(.6,'#ffffffb0');k.addColorStop(1,'#fff0');g.fillStyle=k;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()}
 const cell=(i,draw)=>{g.save();g.beginPath();g.rect(i%2*H,(i>>1)*H,H,H);g.clip();g.translate((i%2+.5)*H,((i>>1)+.5)*H);draw();g.restore()}
 // Thrown outwards: fine mist everywhere, tapering streaks, and a few heavy drops at the ends of them.
 const thrown=(near,far,n)=>{for(let i=0;i<n;i++){const h=r()*6.283,f=near+r()**1.5*(far-near),w=1.3+r()**5*9;dot(Math.cos(h)*f,Math.sin(h)*f,w*(1+r()*1.6),w,h)}}
 const streak=(h,from,to,w)=>{for(let k=0;k<=1;k+=.035){const f=from+(to-from)*k;dot(Math.cos(h+k*.05)*f,Math.sin(h+k*.05)*f,w*2,w*(1.15-k*.95),h)}if(r()<.6)dot(Math.cos(h)*(to+8),Math.sin(h)*(to+8),w*1.5,w*.8,h)}
 const ragged=(x,y,size,n)=>{for(let i=0;i<n;i++){const h=r()*6.283,f=size*Math.sqrt(r());dot(x+Math.cos(h)*f,y+Math.sin(h)*f*.85,size*(.1+r()*.32),size*(.08+r()*.22),r()*3)}}
 cell(0,()=>{thrown(4,236,430);for(let i=0;i<9;i++){const h=r()*6.283,f=r()*150;ragged(Math.cos(h)*f,Math.sin(h)*f,7+r()*13,9)}})
 cell(1,()=>{ragged(0,0,62,70);thrown(40,246,520);for(let i=0;i<42;i++)streak(r()*6.283,34+r()*30,90+r()**1.6*140,1.5+r()*4.2)})
 cell(2,()=>{
  thrown(196,246,26);g.filter='blur(13px)';g.fillStyle='#fff';g.beginPath();for(let i=0;i<=60;i++){const h=i/60*6.283,f=186+Math.sin(h*3+1)*17+Math.sin(h*7)*8+Math.sin(h*2)*12;g.lineTo(Math.cos(h)*f,Math.sin(h)*f)}g.fill();g.filter='none'})
 cell(3,()=>{for(let i=0;i<70;i++)ragged((r()-.5)*190,-176+r()*70,6+r()*17,5);for(let i=0;i<26;i++){const x=(r()-.5)*205,l=60+r()**1.6*340,w=1.8+r()*4.6;for(let y=-170;y<-170+l;y+=5)dot(x+Math.sin(y*.03+i)*2.4,y,w*(1.2-(y+170)/l*.5),8);dot(x+Math.sin((l-170)*.03+i)*2.4,-170+l,w*1.25,w*2)}})
 const t=new T.CanvasTexture(cv);t.anisotropy=4;return t
}
function wetGoods(){
 const N=DROPS+MARKS,geo=new T.InstancedBufferGeometry(),attr=n=>new T.InstancedBufferAttribute(new Float32Array(N*n),n).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));geo.setIndex([0,1,2,0,2,3])
 geo.setAttribute('at',at=attr(3));geo.setAttribute('ax',ax=attr(3));geo.setAttribute('ay',ay=attr(3));geo.setAttribute('ink',ink=attr(3));geo.instanceCount=N
 wet=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{map:{value:sheet()},room:{value:1}},
  // ink: which mark (below nothing: a drop in the air), how solid, how dry
  vertexShader:`attribute vec3 at,ax,ay,ink;varying vec3 look,face,eye;varying vec2 u,flat2;
  void main(){
   look=ink;flat2=position.xy;vec4 p;
   if(ink.x<0.){
    vec4 s=modelViewMatrix*vec4(at,1.),e=modelViewMatrix*vec4(at+ax,1.);vec2 d=e.xy/max(.05,-e.z)-s.xy/max(.05,-s.z);d=length(d)>1e-5?normalize(d):vec2(0.,1.);
    p=mix(s,e,position.y*.5+.5);float w=(ay.x+.0009*-p.z)*smoothstep(.3,1.5,-p.z);p.xy+=vec2(-d.y,d.x)*position.x*w+d*position.y*w;face=vec3(0.);eye=vec3(0.);u=vec2(0.);
   }else{
    vec3 w=at+ax*position.x+ay*position.y;p=modelViewMatrix*vec4(w,1.);face=normalize(cross(ax,ay));eye=cameraPosition-(modelMatrix*vec4(w,1.)).xyz;
    u=(vec2(mod(ink.x,2.),1.-floor(ink.x/2.))+position.xy*.485+.5)*.5;
   }
   gl_Position=ink.y>0.?projectionMatrix*p:vec4(2.,2.,2.,1.);
  }`,
  fragmentShader:`uniform sampler2D map;uniform float room;varying vec3 look,face,eye;varying vec2 u,flat2;
  void main(){
   if(look.x<0.){float k=1.-dot(flat2,flat2);gl_FragColor=vec4(vec3(.15,.005,.005)*room*(.6+.9*k*k),look.y*smoothstep(0.,.3,k));return;}
   float h=texture2D(map,u).a,cover=smoothstep(.3,.5,h);if(cover*look.y<.01)discard;
   // The thick middle is nearly black and the thin rim is red; while it is fresh its edge catches the lights overhead.
   vec2 g=vec2(texture2D(map,u+vec2(.002,0.)).a-h,texture2D(map,u+vec2(0.,.002)).a-h)*1.5;
   vec3 side=normalize(abs(face.y)>.9?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),face)),n=normalize(face*sign(dot(face,eye))-side*g.x-cross(face,side)*g.y),v=normalize(eye);
   float hi=pow(max(0.,dot(n,normalize(v+normalize(vec3(.25,1.,.15)+face*.5)))),46.),rim=pow(1.-max(0.,dot(n,v)),4.);
   vec3 c=mix(vec3(.165,.006,.006),vec3(.05,.0018,.002),smoothstep(.45,1.,h))*mix(1.,.55,look.z);
   gl_FragColor=vec4((c+(hi*mix(vec3(.30,.25,.25),vec3(.09,.075,.075),smoothstep(.75,.95,h))+rim*vec3(.022,.018,.02))*(1.-look.z*.85))*room,cover*look.y*.95);
  }`}))
 wet.frustumCulled=false;wet.renderOrder=1;wet.visible=false
 for(let i=0;i<DROPS;i++)drops.push({p:new V(),v:new V(),life:0,size:.01})
 for(let i=0;i<MARKS;i++)marks.push({on:false})
}
function drop(from,dir,speed,spread=.5,size=.008){
 const s=drops[dropTurn=(dropTurn+1)%Math.round(DROPS*few)];s.p.copy(from);s.life=1.4;s.size=size*(.5+Math.random()*1.1);s.floor=height(from.x,from.z)
 s.v.copy(dir).multiplyScalar(speed*(.35+Math.random()));s.v.x+=rnd(spread*speed);s.v.y+=rnd(spread*speed)+.8;s.v.z+=rnd(spread*speed);wet.visible=true
}
const spray=(from,dir,n,speed,spread,size)=>{for(let i=0,k=Math.max(3,Math.round(n*few));i<k;i++)drop(from,dir,speed,spread,size)}
// A breath of red in the air where it hit, gone in half a second.
const mist=(from,dir,n,size)=>{for(let i=0;i<n;i++)puff(out2.copy(from).addScaledVector(dir,.12+i*.16),size*(.8+Math.random()*.5),.38+Math.random()*.3,0x3d0505)}
// kind: 0 spatter, 1 burst, 2 pool, 3 running down. grow: seconds until it is as big as it gets.
function mark(kind,where,normal,size,{turn=Math.random()*6.283,grow=0,wait=0,tall=1}={}){
 const all=Math.round(MARKS*few),third=Math.round(all*.4),n=size<.3?dotTurn=(dotTurn+1)%third:third+(markTurn=(markTurn+1)%(all-third)),s=marks[n];Object.assign(s,{on:true,kind,age:-wait,size,grow,tall,p:(s.p||new V()).copy(where).addScaledVector(normal,.009+.0007*(n%9)),x:s.x||new V(),y:s.y||new V()})
 if(Math.abs(normal.y)>.9)s.x.set(Math.cos(turn),0,Math.sin(turn));else s.x.crossVectors(up,normal).normalize()
 s.y.crossVectors(normal,s.x);if(Math.abs(normal.y)<.9&&kind!==3)s.x.applyAxisAngle(normal,turn),s.y.applyAxisAngle(normal,turn)
 wet.visible=true;return s
}
// Along the way it was going, whatever is near enough gets marked.
function splash(from,dir,size,reach=4.2,kind=1){
 const w=strikeAt(from,dir,walls,0);if(!w.solid||w.distance>reach)return false
 mark(kind,b.copy(from).addScaledVector(dir,w.distance),w.normal,size*(.75+Math.random()*.5),{wait:w.distance/13,grow:.06});return true
}

// ---------------------------------------------------------------- torn pieces
const STEEL=0x6d757c,DARK=0x1b1e22,FLESH=0x3b0706,MEAT=0x550c0a,COPPER=0xb8682c,WHITE=0xffffff
const PLATE=0,SHARD=1,GIB=2,GRISTLE=3,CABLE=4,GEAR=5,STRUT=6,STUMP=7,SOCKET=8,WOUND=9
// Each kind is a handful of shapes; every piece carries all of them and draws its own. The colour's
// alpha-like fourth number says how polished it is; tinted parts take the colour of whoever lost them.
function pieces(){
 const all=[];let kind=0
 const put=(geo,color,shine=.5,tinted=0)=>{
  const g=geo.index?geo.toNonIndexed():geo;g.deleteAttribute('uv');g.computeVertexNormals();const n=g.attributes.position.count,col=new Float32Array(n*3),own=new Float32Array(n*3);tone.set(color)
  for(let i=0;i<n;i++){tone.toArray(col,i*3);own.set([kind,shine,tinted],i*3)}g.setAttribute('color',new T.BufferAttribute(col,3));g.setAttribute('own',new T.BufferAttribute(own,3));all.push(g)
 }
 const rod=(r,l,x=0,y=0,z=0,rx=0,rz=0,n=5)=>new T.CylinderGeometry(r,r,l,n,1).rotateX(rx).rotateZ(rz).translate(x,y,z)
 const lump=(r,k,seed=1)=>{const g=new T.IcosahedronGeometry(r,1),p=g.attributes.position;for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i);const w=1+k*Math.sin(a.x*90*seed+a.y*61)*Math.cos(a.z*77+seed);p.setXYZ(i,a.x*w,a.y*w*.75,a.z*w)}return g}
 const bent=(w,h,t,bend)=>{const g=new T.BoxGeometry(w,h,t,3,1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/w*2;p.setZ(i,p.getZ(i)-bend*x*x);if(p.getY(i)>0)p.setX(i,p.getX(i)*(.72+.1*Math.sin(x*4)))}return g}
 const wire=(points,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v=>new V(...v))),4,r,3,false)
 const at_=(geo,x,y,z)=>geo.translate(x,y,z)
 put(bent(.15,.12,.016,.03),WHITE,.45,1);put(at_(bent(.11,.05,.012,.02),0,-.02,-.012),DARK,.3)
 kind=SHARD;put(bent(.075,.055,.011,.012),WHITE,.45,1)
 kind=GIB;put(lump(.034,.35),FLESH,.85)
 kind=GRISTLE;put(lump(.038,.4,2),MEAT,.8);put(rod(.009,.13,.01,.05,0,0,.2),STEEL,.9);put(at_(new T.IcosahedronGeometry(.017,0),-.004,.115,0),STEEL,.9)
 kind=CABLE;put(wire([[-.09,0,0],[-.03,.035,.02],[.04,-.01,-.02],[.1,.03,.01]],.0055),DARK,.3);put(wire([[-.08,.01,.01],[-.02,-.02,.03],[.05,.02,.01],[.085,-.02,-.01]],.004),0x24506a,.4);put(rod(.0035,.025,.105,.03,.01,0,1.2,3),COPPER,.9)
 kind=GEAR;put(rod(.036,.022,0,0,0,0,0,9),STEEL,.9);put(rod(.022,.05,0,0,0,0,0,6),DARK,.6);for(let i=0;i<5;i++)put(new T.BoxGeometry(.014,.018,.014).translate(.04,0,0).rotateY(i*1.257),STEEL,.9)
 kind=STRUT;put(rod(.011,.17),STEEL,.95);put(rod(.018,.08,0,-.045),DARK,.5);put(at_(new T.IcosahedronGeometry(.02,0),0,.09,0),STEEL,.9)
 // Ends of limbs. They point along +z.
 kind=STUMP;put(at_(lump(.052,.3,3).scale(1,1,.55),0,0,.004),MEAT,.9);put(rod(.012,.075,.004,.004,.035,Math.PI/2),STEEL,.95);put(at_(new T.IcosahedronGeometry(.019,0),.004,.004,.07),STEEL,.9);put(wire([[.025,.01,0],[.034,.018,.05],[.03,-.02,.085]],.004),DARK,.3);put(wire([[-.026,-.012,0],[-.03,-.02,.04],[-.022,-.055,.06]],.0038),0x7a1410,.6)
 kind=SOCKET;put(rod(.046,.03,0,0,0,Math.PI/2,0,8),DARK,.5);put(rod(.016,.09,0,0,.03,Math.PI/2),STEEL,.95);put(wire([[.025,.01,0],[.05,.03,.05],[.03,-.02,.1]],.005),DARK,.3);put(wire([[-.026,-.012,0],[-.045,-.03,.05],[-.02,-.08,.07]],.0045),0x24506a,.4);put(rod(.004,.02,-.02,-.085,.07,0,0,3),COPPER,.9)
 kind=WOUND;put(at_(lump(.05,.35,4).scale(1,1,.3),0,0,0),FLESH,.95);for(let i=0;i<6;i++)put(new T.TetrahedronGeometry(.02).scale(1.5,.5,1).rotateY(-.6).translate(.056,0,.006).rotateZ(i*1.05+.2*Math.sin(i*5)),DARK,.5);put(rod(.0065,.07,0,.008,.012,0,1.4,4),STEEL,.95);put(rod(.0065,.06,0,-.02,.01,0,1.7,4),STEEL,.95)
 return mergeGeometries(all)
}
function scrap(){
 const geo=pieces(),mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.5})
 geo.setAttribute('sort',sort=new T.InstancedBufferAttribute(new Float32Array(BITS),1))
 mat.onBeforeCompile=s=>{
  s.vertexShader='attribute vec3 own;attribute float sort;varying float shine;\n'+s.vertexShader.replace('#include <color_vertex>','vColor=color;\n#ifdef USE_INSTANCING_COLOR\nvColor=mix(color,instanceColor,own.z);\n#endif\nshine=own.y;').replace('#include <project_vertex>','if(abs(own.x-sort)>.5)transformed=vec3(0.);\n#include <project_vertex>')
  s.fragmentShader='varying float shine;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.85,.22,shine);').replace('#include <metalnessmap_fragment>','float metalnessFactor=vColor.r>vColor.g*2.6?.0:shine*.8;')
   .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*.16+pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*vec3(.05,.06,.07)*shine;\n#include <opaque_fragment>')
 };mat.customProgramCacheKey=()=>'torn'
 bit=new T.InstancedMesh(geo,mat,BITS);bit.frustumCulled=false;bit.visible=false
 for(let i=0;i<BITS;i++){bits.push(body());bit.setMatrixAt(i,zero);bit.setColorAt(i,tone.set(0xffffff))}
}
const body=()=>({on:false,p:new V(),v:new V(),r:new V(),q:new T.Quaternion(),size:1,far:0,n:new V(),rest:0,low:.02})
// Loose in the air: which way, how fast, and the first wall it would meet.
function toss(s,from,dir,speed,spread,spin=14){
 s.on=true;s.awake=true;s.node=null;s.rest=0;s.p.copy(from);s.v.copy(dir).multiplyScalar(speed*(.45+Math.random()*.75));s.v.x+=rnd(spread);s.v.y+=Math.random()*spread*1.1+.6;s.v.z+=rnd(spread);s.r.set(rnd(spin),rnd(spin),rnd(spin))
 a.set(s.v.x,0,s.v.z);const flat=a.length();s.far=60;if(flat>.4){const w=strikeAt(s.p,a.divideScalar(flat),walls,0);if(w.solid){s.far=Math.max(0,w.distance-.06);s.n.copy(w.normal)}}
}
function fall(s,dt){
 s.v.y-=dt*11;const flat=Math.hypot(s.v.x,s.v.z)*dt;s.far-=flat;if(s.far<0){const k=s.v.dot(s.n);if(k<0)s.v.addScaledVector(s.n,-1.35*k);s.v.multiplyScalar(.6);s.far=60}
 s.p.addScaledVector(s.v,dt);const spin=s.r.length();if(spin>.05)s.q.premultiply(qa.setFromAxisAngle(a.copy(s.r).divideScalar(spin),spin*dt))
 const ground=height(s.p.x,s.p.z)+s.low*s.size
 if(s.p.y<ground){
  const hard=-s.v.y;s.p.y=ground;s.v.y=hard>1.1?hard*.34:0;s.v.x*=.62;s.v.z*=.62;s.r.multiplyScalar(.45)
  if(Math.hypot(s.v.x,s.v.z)<.12&&!s.v.y){s.awake=false}
  return hard>1.1?hard:0
 }
 return 0
}
export function shed(kind,from,dir,{count=1,speed=4,spread=1.6,size=1,color=0xffffff}={}){
 for(let i=0,k=Math.max(1,Math.round(count*(few<1?.7:1)));i<k;i++){
  const n=bitTurn=(bitTurn+1)%Math.round(BITS*few),s=bits[n];toss(s,from,dir,speed,spread);s.p.x+=rnd(.09);s.p.y+=rnd(.12);s.p.z+=rnd(.09);s.q.setFromEuler(new T.Euler(rnd(3),rnd(3),rnd(3)));s.size=size*(.75+Math.random()*.6);sort.setX(n,Array.isArray(kind)?any(kind):kind);bit.setColorAt(n,tone.set(color).multiplyScalar(.8+Math.random()*.35))
  s.p.y=Math.max(s.p.y,height(s.p.x,s.p.z)+.05);bit.visible=true
 }
 sort.needsUpdate=true;bit.instanceColor.needsUpdate=true
}
// Fixed to a bone or to a loose limb: goes wherever that goes. facing is in its own frame.
function stick(kind,e,node,where,facing,size=1,color=0xffffff){
 const n=bitTurn=(bitTurn+1)%Math.round(BITS*few),s=bits[n];s.on=true;s.awake=true;s.node=node;s.e=e;s.p.copy(where);s.q.setFromUnitVectors(out,facing).multiply(qa.setFromAxisAngle(out,Math.random()*6.283));s.size=size
 sort.setX(n,kind);sort.needsUpdate=true;bit.setColorAt(n,tone.set(color));bit.instanceColor.needsUpdate=true;bit.visible=true
}

// ---------------------------------------------------------------- limbs
// What hangs from each cut, and how thick it is there. The rifle goes with the hand that holds it.
const PARTS={head:['head',1.15],forearmL:['lowerarm_l',1],armL:['upperarm_l',1.25],forearmR:['lowerarm_r',1],armR:['upperarm_r',1.25],shinL:['calf_l',1.35],shinR:['calf_r',1.35],legL:['thigh_l',1.7],legR:['thigh_r',1.7]}
const cuts=new Map()
const named=(root,n)=>{let f;root.traverse(o=>{if(!f&&o.isBone&&(o.name===n||new RegExp('^'+n+'_\\d+$').test(o.name)))f=o});return f}
const skinned=e=>{if(!e.model)return null;let s;e.model.root.traverse(o=>{if(!s&&o.isSkinnedMesh)s=o});return s}
// The triangles of the model that move with one bone and everything below it, in that bone's own frame.
function limbOf(e,part){
 const key=e.look+part;if(cuts.has(key))return cuts.get(key)
 const mesh=skinned(e),bone=named(e.model.root,PARTS[part][0]);if(!mesh||!bone){cuts.set(key,null);return null}
 const g=mesh.geometry,bones=mesh.skeleton.bones,mine=new Set();bone.traverse(o=>{const i=bones.indexOf(o);if(i>=0)mine.add(i)})
 const si=g.attributes.skinIndex,sw=g.attributes.skinWeight,held=new Uint8Array(si.count)
 for(let i=0;i<si.count;i++){let w=0;for(let k=0;k<4;k++)if(mine.has(si.getComponent(i,k)))w+=sw.getComponent(i,k);held[i]=w>.5?1:0}
 const ix=g.index,list=[];for(let i=0;i<ix.count;i+=3){const x=ix.getX(i),y=ix.getX(i+1),z=ix.getX(i+2);if(held[x]+held[y]+held[z]>1)list.push(x,y,z)}
 const geo=new T.BufferGeometry();for(const n in g.attributes)if(!/^skin/.test(n))geo.setAttribute(n,g.attributes[n]);geo.setIndex(list)
 const own=new T.Matrix4().multiplyMatrices(mesh.skeleton.boneInverses[bones.indexOf(bone)],mesh.bindMatrix),box=new T.Box3(),raw=new T.Box3()
 for(let i=0;i<list.length;i+=3){a.fromBufferAttribute(g.attributes.position,list[i]);raw.expandByPoint(a);box.expandByPoint(a.applyMatrix4(own))}
 geo.boundingSphere=raw.getBoundingSphere(new T.Sphere());geo.boundingBox=raw
 const middle=box.getCenter(new V()),size=box.getSize(new V()),made={geo,own:own.premultiply(new T.Matrix4().makeTranslation(-middle.x,-middle.y,-middle.z)),middle,low:Math.min(size.x,size.y,size.z)*.42};cuts.set(key,made);return made
}
const has=(e,part)=>!!e.model&&!e.gone?.includes(part)
// Takes a part off for good, or until he is next put on a floor, and throws it.
function sever(e,part,dir,speed=4){
 if(!has(e,part))return null
 const cutout=limbOf(e,part),below=part.replace('arm','forearm').replace('leg','shin');if(!cutout||e.gone?.includes(below))return null
 const bone=named(e.model.root,PARTS[part][0]),thick=PARTS[part][1],robot=machine(e);if(bone.scale.x<.5)return null
 e.g.updateMatrixWorld(true)
 const s=limbs[limbTurn=(limbTurn+1)%Math.round(LIMBS*few)];for(const o of bits)if(o.node===s.g)o.on=false
 s.mesh.geometry=cutout.geo;s.mesh.material=skinned(e).material;s.mesh.matrix.copy(cutout.own);s.mesh.visible=true
 m4.copy(parent.matrixWorld).invert().multiply(bone.matrixWorld);a.copy(cutout.middle).applyMatrix4(m4);m4.decompose(b,s.q,c);const grown=c.x
 toss(s,d.copy(a),dir,speed,1.4,8);s.size=1;s.g.scale.setScalar(grown);s.low=cutout.low;s.robot=robot;s.g.position.copy(s.p);s.g.quaternion.copy(s.q);s.g.visible=true;s.g.updateMatrixWorld(true)
 // Both ends of the cut: one on what flew off, one on what is left.
 const facing=bone.position.lengthSq()>1e-6?c.copy(bone.position).normalize():c.set(0,1,0),kind=robot?SOCKET:STUMP
 stick(kind,e,bone.parent,bone.position,facing.clone(),thick)
 stick(kind,null,s.g,a.copy(cutout.middle).negate(),facing.clone().negate().applyQuaternion(qb.copy(bone.quaternion).invert()),thick)
 leaks.push({e,node:bone.parent,where:bone.position.clone(),facing:facing.clone(),left:robot?1.6:2.1,full:2,next:0,robot})
 bone.scale.setScalar(.001);(e.gone??=[]).push(part);if(/^arm|^leg/.test(part))e.gone.push(part.replace('arm','forearm').replace('leg','shin'));cut.add(e);return s
}
// Whole again: the same people are used on every floor.
function mend(e){for(const p of e.gone||[])if(PARTS[p]){const o=e.model&&named(e.model.root,PARTS[p][0]);if(o)o.scale.setScalar(1)}e.gone=null;e.torn=0;e.smashed=false}

// ---------------------------------------------------------------- what happens to them
const TINT={sniper:0x23272d,blade:0x1d2026,breaker:0x33352f,rifleman:0x565c52,heavy:0x3c4146,scout:0x5b5a4c,officer:0x33383f,android:0xaab0b6}
const tint=e=>TINT[e.look]??(e.drone||e.turret?0x4a5157:0x50565c)
const facing=(e,o=d)=>o.set(Math.sin(e.g.rotation.y),0,Math.cos(e.g.rotation.y))
const chestOf=(e,o)=>o.set(e.p.x,e.drone||e.turret?e.p.y:e.p.y+1.18-(e.duck||0)*.8,e.p.z)
// Hit, but still on his feet: a soldier's armour chips and he bleeds; a machine loses a panel, sometimes a forearm.
export function graze(e,where,dir,power=1){
 if(!wet||e.boss||e.sap)return
 const from=where?a.copy(where).clone():chestOf(e,new V()),back=dir?c.copy(dir).negate().setY(.3).normalize().clone():facing(e,c).clone()
 if(machine(e)){
  shed([SHARD,CABLE,PLATE,GEAR],from,back,{count:power>1?4:2,speed:2.8,color:tint(e)})
  if(e.android&&!e.gone&&power>=1&&Math.random()<.42){sever(e,'forearmL',back,2.6);fork(from,.5)}
  return
 }
 shed(SHARD,from,back,{count:power>1?3:1,speed:2.6,color:tint(e)});if(!wanted())return
 mist(from,back,power<1?1:2,.26);spray(from,back,power>1?26:power<1?9:18,2.8,.5,.0115);if(dir){spray(from,dir,power>1?16:9,4.2,.3,.01);splash(from,dir,.24,3,0)}
 cut.add(e);if(e.model?.spine&&(e.torn=(e.torn||0)+1)<3&&dir){
  // Where it went in: torn plate, and what is under it.
  const s=e.model.spine;s.updateWorldMatrix(true,false);m4.copy(s.matrixWorld).invert();const p=chestOf(e,new V());p.y+=.05+rnd(.12);facing(e,b);const front=b.dot(back)>0?1:-1;p.addScaledVector(b,front*.155).addScaledVector(b.set(b.z,0,-b.x),rnd(.09))
  parent.localToWorld(p).applyMatrix4(m4);facing(e,b).multiplyScalar(front).transformDirection(m4);stick(WOUND,e,s,p,b.clone(),.95)
 }
}
const LEFT=['forearmL','armL','shinL','shinR','forearmR','legL','armR'],WORST=['legL','legR','armL','armR','head']
// Dead. how: what did it.
export function ruin(e,where,dir,how=''){
 if(!wet||e.boss||e.sap||(how==='shock'||how==='silent')&&!machine(e))return
 const from=where?a.copy(where).clone():chestOf(e,new V()),away=dir?c.copy(dir).clone():facing(e,c).negate().clone(),big=/heavy|cannon|blast/.test(how),color=tint(e)
 if(how==='blast'){away.y=.55;away.normalize()}
 if(machine(e)){
  shed([PLATE,PLATE,SHARD,GEAR,STRUT,CABLE],from,away,{count:e.smashed?4:big?16:e.drone||e.turret?12:9,speed:big?6:3.6,spread:big?2.6:1.9,color,size:e.drone||e.turret?1.25:1.1})
  if(e.android&&!e.smashed)for(let i=0,n=big?3:1+(Math.random()<.5);i<n;i++)sever(e,/head/.test(how)&&!i?'head':any(big?WORST:[...LEFT,'head']),away,big?6:3.4)
  return
 }
 shed([PLATE,SHARD,SHARD,CABLE],from,away,{count:big?7:4,speed:big?5:3,color})
 if(!wanted())return
 const often=big?1:how==='light'?.3:how==='thrown'||!how&&!where?.12:.6
 if(!e.smashed){
  mist(from,away,big?4:3,big?.6:.42);spray(from,away,big?64:40,big?6.4:4.6,.42,.013);spray(from,b.copy(away).negate().setY(.45).clone(),big?24:18,2.8,.55,.0115)
  splash(from,away,big?.85:.55);for(let i=0;i<(big?3:1);i++)splash(from,b.copy(away).add(d.set(rnd(.45),rnd(.3),rnd(.45))).normalize().clone(),.4,3.6,0)
  if(Math.random()<often){const n=big?1+(Math.random()<(how==='blast'?.8:.45)):1;for(let i=0;i<n;i++)sever(e,any(big?WORST:LEFT),away,big?6.2:3.2)}
  shed([GIB,GIB,GRISTLE],from,away,{count:big?9:3,speed:big?5.2:3,spread:1.8})
 }
 const s=height(e.p.x,e.p.z);mark(1,b.set(e.p.x+away.x*.8,s,e.p.z+away.z*.8).clone(),up,big?1.05:.8,{wait:.25,grow:.1});mark(0,b.set(e.p.x-away.x*.7+rnd(.3),s,e.p.z-away.z*.7+rnd(.3)).clone(),up,.62,{wait:.35,grow:.1})
 leaks.push({e,node:e.model?.spine,left:big?1.8:1.1,full:2,next:0,where:new V(),facing:up.clone()});pools.push({e,t:0,size:big?.98:.84})
}
// Into a wall. A soldier bursts his armour on it and slides down through his own blood; a machine flies to bits.
export function smash(e,where,normal){
 if(!wet||e.boss||e.sap)return
 e.smashed=true;cut.add(e);const color=tint(e),from=a.copy(where).addScaledVector(normal,.1).clone(),n=normal.clone(),flat=Math.abs(n.y)<.5
 if(machine(e)){
  shed([PLATE,PLATE,PLATE,SHARD,GEAR,STRUT,CABLE,CABLE],from,n,{count:20,speed:4.6,spread:2.8,color,size:1.05})
  if(e.android)for(const p of ['head','armL',any(['legL','legR']),'forearmR'].slice(0,few<1?3:4))sever(e,p,n,3.6+Math.random()*2)
  for(let i=0;i<3;i++)fork(from,.7);return
 }
 shed([PLATE,PLATE,SHARD,CABLE],from,n,{count:9,speed:3.8,spread:2.2,color})
 if(!wanted())return
 mist(from,n,4,.6);spray(from,n,60,4.4,.75,.013);shed([GIB,GIB,GRISTLE],from,n,{count:6,speed:3,spread:1.9});sever(e,any(['armL','forearmL','shinL','shinR']),n,3.2)
 if(flat&&strikeAt(from,b.copy(n).negate(),walls,0).distance<.6){mark(1,where,n,.8,{grow:.05});mark(0,b.copy(where).addScaledVector(d.set(n.z,0,-n.x),rnd(.6)).clone().setY(where.y+rnd(.35)),n,.75,{grow:.05});mark(3,b.copy(where).setY(Math.max(height(where.x,where.z)+.5,where.y-.42)).clone(),n,.5,{grow:1.1,wait:.2,tall:1.5})}
 pools.push({e,t:0,size:.95})
}

// ---------------------------------------------------------------- every frame
export function setupGore(){wetGoods();scrap();for(let i=0;i<LIMBS;i++){const g=new T.Group(),mesh=new T.Mesh(new T.BufferGeometry());mesh.matrixAutoUpdate=false;g.add(mesh);g.visible=false;limbs.push(Object.assign(body(),{g,mesh}))}}
export function resetGore(root,level,enemies){
 parent=root;crowd=enemies;primed=0;walls=level.walls;height=(x,z)=>level.heightAt?.(x,z)??0;few=[.45,.6,1,1][q()===undefined?1:['Lowest','Low','Medium','High'].indexOf(q().name)]
 for(const e of cut)mend(e);cut.clear();leaks.length=pools.length=0
 for(const s of drops)s.life=0;for(const s of marks)s.on=false;for(const s of bits)s.on=s.awake=false,s.node=null;for(const s of limbs){s.on=s.awake=false;s.g.visible=false;root.add(s.g)}
 for(let i=0;i<BITS;i++)bit.setMatrixAt(i,zero);bit.instanceMatrix.needsUpdate=true;ink.array.fill(0);ink.needsUpdate=true
 wet.material.uniforms.room.value=level.lab?1.35:1;wet.visible=bit.visible=false;root.add(wet,bit)
}
// One of each is drawn for a single frame as a floor begins, too small to see, so that no shader has to be built in the middle of a fight.
function rehearse(){
 const s=limbs[0];if(primed===1){primed=2;if(!s.on)s.g.visible=false;s.mesh.frustumCulled=true;return}
 const e=crowd.find(e=>e.model&&TINT[e.look]),made=e&&limbOf(e,'forearmL');if(!made)return
 primed=1;wet.visible=bit.visible=true;if(s.on)return
 s.mesh.geometry=made.geo;s.mesh.material=skinned(e).material;s.mesh.frustumCulled=false;s.g.position.copy(e.p);s.g.scale.setScalar(.0001);s.g.visible=true
}
export function tickGore(dt){
 if(!parent||dt<=0)return
 if(primed<2)rehearse()
 for(let i=pools.length;i--;){
  const s=pools[i];s.t+=dt;if(s.e.down<.85&&s.t<2.4||s.t<.5)continue
  pools.splice(i,1);if(!s.e.g.visible)continue
  const hip=s.e.model?.spine;if(hip){hip.updateWorldMatrix(true,false);parent.worldToLocal(a.setFromMatrixPosition(hip.matrixWorld))}else a.copy(s.e.p)
  mark(2,b.set(a.x,height(a.x,a.z),a.z).clone(),up,s.size,{grow:5})
 }
 for(let i=leaks.length;i--;){
  const s=leaks[i];s.left-=dt;if(s.left<=0||!s.node||!s.e.g.visible){leaks.splice(i,1);continue}
  if((s.next-=dt)>0)continue
  s.node.updateWorldMatrix(true,false);parent.worldToLocal(a.copy(s.where).applyMatrix4(s.node.matrixWorld));b.copy(s.facing).transformDirection(s.node.matrixWorld)
  if(s.robot){s.next=.07+Math.random()*.2;fork(a,.24);if(Math.random()<.5)burst(a,b,6,1.8,0xffc254);continue}
  // It comes in beats, each weaker than the last.
  const beat=Math.max(.2,Math.sin(s.left*11));s.next=.03;for(let k=0;k<(few<1?1:2);k++)drop(a,b,2.4*beat*(s.left/s.full+.25),.16,.007)
 }
 if(wet.visible){
  let live=false
  for(let i=0;i<DROPS;i++){
   const s=drops[i];if(s.life<=0){if(ink.getY(i)){ink.setY(i,0);live=true}continue}
   live=true;s.life-=dt;s.v.y-=dt*10.5;s.v.multiplyScalar(1-dt*.9);s.p.addScaledVector(s.v,dt)
   if(s.p.y<s.floor+.01){s.life=0;if(Math.random()<.3)mark(0,a.set(s.p.x,height(s.p.x,s.p.z),s.p.z).clone(),up,.07+s.size*11*Math.random())}
   at.setXYZ(i,s.p.x,s.p.y,s.p.z);ax.setXYZ(i,-s.v.x*.016,-s.v.y*.016,-s.v.z*.016);ay.setXYZ(i,s.size,0,0);ink.setXYZ(i,-1,s.life>0?1:0,0)
  }
  for(let i=0;i<MARKS;i++){
   const s=marks[i],n=DROPS+i;if(!s.on)continue
   const before=s.age;s.age+=dt;if(s.age<0){ink.setXYZ(n,s.kind,0,0);continue}
   if(before>s.grow+30)continue
   live=true;const k=s.grow?Math.min(1,s.age/s.grow):1,e=s.kind===2?.3+.7*(1-(1-k)*(1-k)):s.kind===3?1:.55+.45*k,w=s.size*e,h=s.kind===3?s.size*s.tall*(.25+.75*(1-(1-k)*(1-k))):w
   // What runs down starts at the top and gets longer.
   const y=s.kind===3?s.p.y+(s.size*s.tall-h):s.p.y;at.setXYZ(n,s.p.x,y,s.p.z);ax.setXYZ(n,s.x.x*w,s.x.y*w,s.x.z*w);ay.setXYZ(n,s.y.x*h,s.y.y*h,s.y.z*h);ink.setXYZ(n,s.kind,1,Math.min(1,s.age/30))
  }
  if(live)at.needsUpdate=ax.needsUpdate=ay.needsUpdate=ink.needsUpdate=true
 }
 for(const s of limbs){
  if(!s.on||!s.awake)continue
  const hard=fall(s,dt);if(!s.robot){if(Math.random()<dt*34)drop(s.p,none,1,.7,.007);if(hard>1.4)mark(0,a.set(s.p.x,height(s.p.x,s.p.z),s.p.z).clone(),up,.3)}else if(hard>1.4)burst(s.p,up,7,2)
  s.g.position.copy(s.p);s.g.quaternion.copy(s.q)
 }
 if(!bit.visible)return
 let moved=false
 for(let i=0;i<BITS;i++){
  const s=bits[i]
  if(!s.on){if(s.shown){s.shown=false;bit.setMatrixAt(i,zero);moved=true}continue}
  if(s.node){
   if(s.e&&!s.e.g.visible){bit.setMatrixAt(i,zero);moved=true;continue}
   if(s.e&&s.e.settle===1&&s.still)continue;s.still=s.e?.settle===1
   s.node.updateWorldMatrix(true,false);m4.compose(s.p,s.q,a.setScalar(s.size)).premultiply(s.node.matrixWorld).premultiply(m5.copy(parent.matrixWorld).invert());bit.setMatrixAt(i,m4);s.shown=moved=true;continue
  }
  if(!s.awake&&s.shown===2)continue
  if(s.awake)fall(s,dt);s.shown=s.awake?true:2;bit.setMatrixAt(i,m4.compose(s.p,s.q,a.setScalar(s.size)));moved=true
 }
 if(moved)bit.instanceMatrix.needsUpdate=true
}
