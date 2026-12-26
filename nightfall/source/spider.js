import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {V,glow} from './city'
import {neonEnvironment} from './viewmodel'
import modelURL from './models/walker.glb?url'

// The body of the iron spider (tools/make_walker.py): what it is made of, how its legs find the floor, the
// rams that work them, the armour that comes off, the crane it hangs from and the marks it puts on the floor.
// What it does with all of that is in walker.js.
// SIZE: how much bigger than the model. THIGH and ANKLE are in the model's own units.
export const SIZE=1.5,THIGH=1.75,ANKLE=2.71,HANG=9.1,HOME=[0,-18.5]
const {clamp}=T.MathUtils,up=new V(0,1,0),a=new V(),b=new V(),c=new V(),x_=new V(),y_=new V(),z_=new V(),m4=new T.Matrix4(),inv=new T.Matrix4(),none=new T.Matrix4().makeScale(0,0,0)
let file
export const load=()=>file??=(()=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);return l.loadAsync(modelURL).then(g=>{const out={};g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(!o.isMesh)return;let n=o;while(!n.name||/^mesh/i.test(n.name))n=n.parent;out[n.name]=o.geometry.clone().applyMatrix4(o.matrixWorld)});return out})})()

// Corners carry their own colour, roughness, metal, light group and shade. The rest is drawn on: seams in the
// plating, oil that has run down it, bare metal along the wear, and the black of what has been burnt.
function skin(env){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,envMap:env,envMapIntensity:1.5})
 m.u={glow:{value:[0,0,.2,.1,0]},burnt:{value:0},struck:{value:0},lids:{value:9},tone:{value:new T.Color(0xff3a20)},angry:{value:0},harm:{value:0},leak:{value:0},t:{value:0}}
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,m.u)
  s.vertexShader='attribute vec2 uv1;varying vec2 kind,flag;varying vec3 own,flat_;varying float seed;uniform float harm;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n kind=uv;flag=uv1;own=position;flat_=normal;seed=0.;\n#ifdef USE_INSTANCING\nseed=float(gl_InstanceID)*7.31;\n#endif\n transformed+=sin(position.yzx*5.3+position.zxy*3.1+seed)*.045*harm*harm;')
  s.fragmentShader=`varying vec2 kind,flag;varying vec3 own,flat_;varying float seed;uniform float glow[5],burnt,struck,lids,angry,harm,leak,t;uniform vec3 tone;float worn,run_,hole,ember,crack_;int group;
   float h3(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
   float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
   \n`+s.fragmentShader
  .replace('#include <color_fragment>',`group=int(flag.x*8.+.5);float plain=group==0||group==4?1.:0.;worn=n3(own*vec3(9.,3.5,9.))*.6+n3(own*31.)*.4;run_=0.;
   diffuseColor.rgb=vColor.rgb*vColor.rgb;diffuseColor.rgb*=mix(1.,(.8+.62*worn)*1.3,plain);
   if(plain>.5){
    vec3 an=abs(flat_);vec2 q=an.y>.6?own.xz:an.x>.6?own.zy:own.xy,cell=floor(q/vec2(.71,.53)+vec2(.5,.31)),inner,g=abs(fract(q/vec2(.71,.53)+vec2(.5,.31))-.5)*vec2(.71,.53);float fine=1.-smoothstep(.02,.06,fwidth(q.x)+fwidth(q.y)),seam=(1.-smoothstep(.0022,.0058,min(g.x,g.y)))*fine*(1.-kind.y),bolt=(1.-smoothstep(.007,.011,length(g-vec2(.030))))*fine*(1.-kind.y);
    // Within its seams each plate differs a little: some are darker, some have a row of vents, all are dirtier at the edge
    float own2=h3(vec3(cell,an.y>.6?1.:an.x>.6?2.:3.)),paint=1.-kind.y;inner=fract(q/vec2(.71,.53)+vec2(.5,.31))-.5;
    float vent=step(.62,own2)*step(abs(inner.x),.27)*step(abs(inner.y),.20)*smoothstep(.30,.42,abs(fract(inner.y*13.)-.5))*fine*paint;
    diffuseColor.rgb*=mix(1.,(.70+.42*fract(own2*7.3))*(1.-.42*exp(-min(g.x,g.y)*26.)),paint);diffuseColor.rgb*=1.-.86*vent;
    diffuseColor.rgb*=mix(vec3(.50,.53,.58),vec3(1.),max(kind.y,smoothstep(.12,.5,vColor.r-vColor.b)));diffuseColor.rgb*=1.-.55*seam;diffuseColor.rgb*=1.-.4*bolt;
    run_=smoothstep(.50,.74,n3(vec3(own.x*13.,own.y*1.1+3.,own.z*13.)))*(1.-an.y*.8);diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.35,.29),run_*.75);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.32,.31),(1.-kind.y)*smoothstep(.80,.86,worn));
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(1.25,.92,.62),vec3(.72,.84,1.35),n3(own*3.1)),kind.y*.55);
   }
   // What the fight has done to it: soot spreads out of the holes, bare metal curls up round their edges and what is left inside still burns
   hole=ember=crack_=0.;
   if(harm+leak>.01){float scar=n3(own*2.1+seed)*.62+n3(own*6.7+seed)*.38,cut=mix(.76,.50,harm),in_=smoothstep(cut-.03,cut+.03,scar),rim=smoothstep(cut-.075,cut-.035,scar)*(1.-in_),far=1.-smoothstep(.05,.16,fwidth(own.x)+fwidth(own.y)+fwidth(own.z)),vein=abs(n3(own*7.9-seed)-.5);
    hole=in_*plain*smoothstep(0.,.06,harm);float torn=rim*plain*smoothstep(0.,.06,harm)*step(.42,n3(own*23.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.10+vec3(.006,.005,.005),hole*.95);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.43,.40),torn*.8);
    diffuseColor.rgb*=1.-.45*plain*harm*smoothstep(cut-.22,cut-.05,scar)*(1.-torn);crack_=(1.-smoothstep(.0,.013+.02*in_*harm,vein))*plain*smoothstep(.50,.66,n3(own*3.3+seed+4.));ember=(crack_+.10*smoothstep(.62,.80,n3(own*13.)))*hole*far;}
   diffuseColor.rgb*=mix(1.,.12,plain*smoothstep(1.-burnt,1.12-burnt,n3(own*2.7)));`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(kind.x-.14*(1.-kind.y)+(.5-worn)*.35-run_*.22+hole*.4,.08,.95);')
  .replace('#include <metalnessmap_fragment>','float metalnessFactor=max(kind.y,.42)*plain;')
  .replace('#include <lights_fragment_end>','irradiance*=mix(.25,1.,flag.y);radiance*=mix(.2,1.,flag.y);\n#include <lights_fragment_end>')
  .replace('#include <emissivemap_fragment>',`{vec3 own_=vColor.rgb*vColor.rgb;if(group==1){float in_=clamp(dot(normal,normalize(vViewPosition)),0.,1.);own_*=.10+.55*pow(in_,1.6)+2.4*pow(in_,12.);own_+=vec3(.45,.28,.22)*pow(in_,50.);}
   if(group==1||group==2)own_=mix(own_,tone*max(own_.r,max(own_.g,own_.b)),angry);
   totalEmissiveRadiance+=own_*(1.-plain)*glow[group]*3.*(group==1?step(abs(own.x),lids):1.);}
   if(group==4)totalEmissiveRadiance+=vec3(1.,.25,.05)*glow[4]*.8*smoothstep(.45,1.1,own.z);totalEmissiveRadiance+=vec3(1.5,.30,.035)*ember*max(0.,harm-.22)*1.9*(1.-.85*burnt)*(.65+.35*sin(t*3.+own.x*4.+own.z*5.+seed))+vec3(5.,1.5,.30)*crack_*leak*leak*.8*(.75+.25*sin(t*47.+own.y*9.));totalEmissiveRadiance+=struck*plain*vec3(.35,.14,.08)*flag.y;`)
 }
 return m
}
function lettering(){
 const k=document.createElement('canvas');k.width=1024;k.height=256;const g=k.getContext('2d');g.fillStyle='#e8e2d2';g.textBaseline='middle'
 g.font='400 150px Anton,Impact,sans-serif';g.fillText('MIKAGE',10,84);g.font="900 74px 'Noto Sans JP','Yu Gothic',sans-serif";g.fillText('鉄蜘蛛  T-4',14,208);g.fillStyle='#ff7a22';g.fillRect(560,30,20,196);g.font='400 170px Anton,Impact,sans-serif';g.fillText('04',620,130)
 g.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){g.globalAlpha=.5*Math.random();g.fillRect(Math.random()*1024,Math.random()*256,Math.random()*26,1+Math.random()*3)}
 const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const onFloor=(map,o)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,...o}));m.renderOrder=1;return m}
function shadow(){
 const k=document.createElement('canvas');k.width=k.height=128;const g=k.getContext('2d'),r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(0,0,0,.8)');r.addColorStop(.5,'rgba(0,0,0,.45)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128)
 return onFloor(new T.CanvasTexture(k))
}
// The floor where it came down: slabs broken from the middle outwards.
function cracks(){
 const k=document.createElement('canvas');k.width=k.height=512;const g=k.getContext('2d'),r=g.createRadialGradient(256,256,10,256,256,250);r.addColorStop(0,'rgba(8,8,8,.85)');r.addColorStop(.3,'rgba(14,13,12,.5)');r.addColorStop(1,'rgba(20,18,16,0)');g.fillStyle=r;g.fillRect(0,0,512,512);g.lineCap='round'
 const line=(x,y,h,l,w)=>{for(let n=0;n<l;n++){const nx=x+Math.cos(h)*17,ny=y+Math.sin(h)*17;g.strokeStyle='rgba(170,164,150,.35)';g.lineWidth=w+1.6;g.beginPath();g.moveTo(x+1,y+1.6);g.lineTo(nx+1,ny+1.6);g.stroke();g.strokeStyle='rgba(3,3,3,.95)';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();x=nx;y=ny;h+=(Math.random()-.5)*.9;w*=.88;if(w>1.4&&Math.random()<.3)line(x,y,h+(Math.random()<.5?-.8:.8),l-n-2,w*.7)}}
 for(let i=0;i<11;i++)line(256,256,i*.571+Math.random()*.3,9+Math.random()*5,8.5)
 return onFloor(new T.CanvasTexture(k),{polygonOffsetFactor:-3})
}
// Every warning on the floor is one sheet of light. kind: 0 a ring that fills up, 1 a lane with chevrons running
// down it, 2 a fan that fills the way the leg will come, 3 five lines. k: how far the blow has built, 0 to 1.
function sign(){
 const u={kind:{value:0},k:{value:0},t:{value:0},size:{value:new T.Vector4(1,1,1,1)},wide:{value:1},tone:{value:new T.Color()}}
 const m=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:u,transparent:true,blending:T.AdditiveBlending,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,
 vertexShader:'varying vec2 q;uniform float wide;void main(){q=position.xz*wide;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 q;uniform float k,t;uniform int kind;uniform vec4 size;uniform vec3 tone;
 float band(float d,float w){return 1.-smoothstep(w*.5,w,abs(d));}
 void main(){float v=0.,r=length(q),blink=.72+.28*step(.5,fract(t*(3.+7.*k)));
 if(kind==0){float R=size.x;v=band(r-R,.07)*1.3+step(r,R*k)*.30+step(r,R)*.08+band(r-R*k,.05)*.8;float a=fract(atan(q.x,q.y)*1.9099);v+=step(abs(r-R*1.07),.07)*step(a,.5)*.7;}
 else if(kind==1){float w=size.x,l=size.y,in_=step(abs(q.x),w)*step(0.,q.y)*step(q.y,l),c=step(.55,fract((q.y+abs(q.x)*.9)/1.7-t*1.8));v=in_*(.07+.30*c*(.35+.65*step(q.y,l*k)))+band(abs(q.x)-w,.07)*step(0.,q.y)*step(q.y,l)*1.1;}
 else if(kind==2){float a=atan(q.x,q.y)*size.w,A=size.z,in_=step(abs(a),A)*step(size.x,r)*step(r,size.y),f=step((A-a)/(2.*A),k);v=in_*(.08+.26*f*(.6+.4*step(.5,fract(a*4.+t*3.))))+band(r-size.y,.07)*step(abs(a),A)+band(r-size.x,.05)*step(abs(a),A)*.6+in_*band((A-a)/(2.*A)-k,.02);}
 else{for(int i=0;i<5;i++){float h=(float(i)-2.)*size.x,s=q.x*sin(h)+q.y*cos(h),d=q.x*cos(h)-q.y*sin(h),j=.10*(sin(s*5.+t*31.+h*9.)+sin(s*11.3-t*47.));float on_=step(1.2,s)*step(s,size.y);v+=on_*(band(abs(d)-size.z,.05)*.55+step(abs(d),size.z)*(.05+.16*step(s,size.y*k))+band(d-j,.05)*step(s,size.y*k)*1.2);}}
 v*=blink*smoothstep(0.,.12,k+.04);gl_FragColor=vec4(tone*v*1.7,1.);}`}))
 m.position.y=.045;m.visible=false;m.frustumCulled=false;m.renderOrder=2
 return {mesh:m,u,hide(){m.visible=false},show(kind,at,yaw,k,t,size,tone){m.visible=true;m.position.set(at.x,.045,at.z);m.rotation.y=yaw;u.kind.value=kind;u.k.value=k;const w=[2.3*size[0],2.1*size[1],2.1*size[1],2.1*size[1]][kind];u.wide.value=w;m.scale.set(w,1,w);u.t.value=t;u.size.value.set(...size,1,1,1,1);u.tone.value.copy(tone)}}
}
// Boxes in the same steel as the machine, for the crane.
function box(w,h,d,x,y,z,color,rough,metal,group=0,rz=0){
 const g=new T.BoxGeometry(w,h,d).rotateZ(rz).translate(x,y,z),n=g.attributes.position.count,t=new T.Color(color),ink=new Float32Array(n*3),flag=new Float32Array(n*2);for(let i=0;i<n;i++){ink.set([Math.sqrt(t.r),Math.sqrt(t.g),Math.sqrt(t.b)],i*3);flag.set([group/8,1],i*2);g.attributes.uv.setXY(i,rough,metal)}
 g.setAttribute('color',new T.BufferAttribute(ink,3));g.setAttribute('uv1',new T.BufferAttribute(flag,2));return g
}
// One clamp: a ram down from the trolley, a jaw at the end, a lamp that says it is locked.
const clampShape=()=>mergeGeometries([box(.26,1.1,.30,0,-.55,0,0xb8860f,.5,.2),box(.14,2,.16,0,-1.5,0,0x9aa2a6,.22,.95),box(.34,.42,.40,0,-2.35,0,0x2b3034,.5,.6),box(.16,.62,.44,.24,-2.62,0,0xb8860f,.5,.2),box(.46,.14,.44,.06,-2.9,0,0x3a4146,.45,.7),box(.06,.12,.1,-.2,-2.3,0,0xff5a20,.4,0,2),box(.05,.5,.34,.33,-2.6,0,0x101214,.7,.2)])

export function spider(root,renderer){
 const mat=skin(neonEnvironment(renderer)),G=new T.Group(),body=new T.Group(),head=new T.Group(),spin=new T.Group(),plate=new T.Group(),dark=shadow(),crack=cracks(),mark=sign()
 G.name='walker';G.add(body,dark,crack,mark.mesh);body.scale.setScalar(SIZE);body.add(head,plate);head.position.set(0,.46,.1);head.rotation.order='YXZ';spin.position.set(-1.06,.19,.62);head.add(spin);crack.visible=false;root.add(G)
 const legs=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([sx,sz],i)=>{const hip=new T.Group(),thigh=new T.Group(),shin=new T.Group(),foot=new T.Group();hip.position.set(sx*1.05,-.06,sz);thigh.position.z=.38;shin.position.z=THIGH;hip.add(thigh);thigh.add(shin);body.add(hip);foot.scale.setScalar(SIZE);G.add(foot);return {sx,sz,i,hip,thigh,shin,foot,at:new V(),from:new V(),to:new V(),t:1,lift:.6,knee:new V(),top:new V()}})
 const pulse=new T.Object3D();pulse.position.set(-1.06,.19,1.85);head.add(pulse)
 // The light in its eyes, seen from across the hangar: one soft patch each side of its face
 const eyes=[1,-1].map(s=>{const o=glow(body,s*.27,.09,1.86,.95,.60,0xff2a14);o.material.opacity=0;return o})
 // Shoulder armour and fangs ride on the hull; the armour can be torn off and thrown.
 const guards=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([sx,sz])=>{const g=new T.Group();g.position.set(sx*1.04,.43,sz);g.rotation.y=sz<0?Math.PI:0;body.add(g);return {g,sx,sz,on:true,p:new V(),v:new V(),r:new T.Euler(),w:new V(),rest:false}})
 const fangs=[1,-1].map(sx=>{const g=new T.Group();g.rotation.order='YXZ';g.position.set(sx*.25,-.20,1.58);g.rotation.set(.05,sx*.05,0);body.add(g);return {g,sx,on:true,p:new V(),v:new V(),r:new T.Euler(),w:new V(),rest:false}}),loose=[]
 const clamps=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([sx,sz])=>({sx,sz,open:0,want:0})),batch={}
 const it={G,body,head,spin,plate,legs,pulse,mat,glow:mat.u.glow.value,dark,crack,mark,guards,fangs,clamps,eyes,ready:false,gape:0}
 load().then(g=>{
  const add=(to,n)=>to.add(new T.Mesh(g[n],mat));add(body,'hull');add(plate,'cover');add(head,'turret');add(spin,'barrels')
  const many=(n,count,geo=g[n])=>{const o=new T.InstancedMesh(geo,mat,count);o.instanceMatrix.setUsage(T.DynamicDrawUsage);G.add(o);batch[n]=o}
  for(const n of ['guard','hip','thigh','shin','foot'])many(n,4);many('fang',2);many('sleeve',8);many('rod',8);many('clamp',4,clampShape())
  const ink=new T.MeshStandardMaterial({map:lettering(),transparent:true,roughness:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,envMap:mat.envMap,envMapIntensity:.6}),word=(w,x,y,z,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w/4),ink);m.position.set(x,y,z);m.rotation.y=ry;return m}
  head.add(word(.86,1.386,.29,-.10,Math.PI/2));G.traverse(o=>{o.frustumCulled=false});it.ready=true
 }).catch(e=>console.warn('walker',e))
 // A ram: two halves, each fixed at its own end and pointing at the other.
 const ram=(i,leg,A,av,B,bv)=>{
  a.set(...av).applyMatrix4(A.matrixWorld);b.set(...bv).applyMatrix4(B.matrixWorld);x_.setFromMatrixColumn(leg.hip.matrixWorld,0).normalize();z_.subVectors(b,a).normalize();y_.crossVectors(z_,x_).normalize()
  const s=body.scale.x;m4.makeBasis(x_.clone().multiplyScalar(s),y_.multiplyScalar(s),c.copy(z_).multiplyScalar(s)).setPosition(a);batch.sleeve.setMatrixAt(i,m4.premultiply(inv))
  z_.negate();y_.crossVectors(z_,x_).normalize();m4.makeBasis(x_.multiplyScalar(s),y_.multiplyScalar(s),z_.multiplyScalar(s)).setPosition(b);batch.rod.setMatrixAt(i,m4.premultiply(inv))
 }
 // Two bones from hip to ankle, the knee always above. yaw: which way the body faces.
 it.reach=yaw=>{
  body.updateMatrixWorld(true);const back=m4.clone().copy(body.matrixWorld).invert()
  for(const l of legs){
   if(l.gone){l.foot.quaternion.copy(l.hip.quaternion).multiply(l.gone.set);root.worldToLocal(l.foot.position.set(0,0,ANKLE).applyMatrix4(l.shin.matrixWorld));continue}
   a.copy(l.at).setY(l.at.y+.24*SIZE);root.localToWorld(a);a.applyMatrix4(back).sub(l.hip.position);const turn=Math.atan2(a.x,a.z),out=Math.max(.3,Math.hypot(a.x,a.z)-.38),drop=a.y
   const d=clamp(Math.hypot(out,drop),ANKLE-THIGH+.05,THIGH+ANKLE-.02),knee=Math.acos(clamp((THIGH*THIGH+d*d-ANKLE*ANKLE)/(2*THIGH*d),-1,1)),rise=Math.atan2(drop,out)+knee,bend=Math.acos(clamp((THIGH*THIGH+ANKLE*ANKLE-d*d)/(2*THIGH*ANKLE),-1,1))
   l.hip.rotation.y=turn;l.thigh.rotation.x=-rise;l.shin.rotation.x=Math.PI-bend;l.hip.updateMatrixWorld(true)
   root.worldToLocal(l.shin.getWorldPosition(l.knee));root.worldToLocal(l.thigh.getWorldPosition(l.top))
   // The foot goes where the shin really ends, so nothing comes apart when a leg is asked too much of
   root.worldToLocal(l.foot.position.set(0,0,ANKLE).applyMatrix4(l.shin.matrixWorld));l.foot.position.y-=.24*SIZE;l.foot.rotation.y=yaw+turn
  }
 }
 // Hands every moving part its place for this frame.
 it.pose=()=>{
  if(!it.ready)return
  inv.copy(root.matrixWorld).invert();const put=(n,i,o)=>batch[n].setMatrixAt(i,m4.multiplyMatrices(inv,o.matrixWorld)),lying=(n,i,q)=>batch[n].setMatrixAt(i,m4.makeRotationFromEuler(q.r).scale(a.setScalar(SIZE)).setPosition(q.p))
  legs.forEach((l,i)=>{l.foot.updateMatrixWorld(true);put('hip',i,l.hip);put('thigh',i,l.thigh);put('shin',i,l.shin);put('foot',i,l.foot);ram(i*2,l,l.thigh,[0,-.20,.82],l.shin,[0,-.17,.62]);ram(i*2+1,l,l.hip,[0,-.24,.20],l.thigh,[0,-.19,.56])})
  guards.forEach((q,i)=>q.on?put('guard',i,q.g):lying('guard',i,q))
  fangs.forEach((q,i)=>{if(!q.on)return lying('fang',i,q);q.g.rotation.x=.12-.62*it.gape;q.g.rotation.y=q.sx*(.04+.42*it.gape);q.g.updateMatrixWorld(true);put('fang',i,q.g)})
  clamps.forEach((q,i)=>{const k=q.open;batch.clamp.setMatrixAt(i,k>=1?none:m4.makeRotationY(q.sx<0?Math.PI:0).multiply(inv.makeRotationZ(k*.75)).setPosition(q.sx*(1.26+.1*k),12.35+k*1.2,HOME[1]+q.sz*1.05))})
  for(const n in batch)batch[n].instanceMatrix.needsUpdate=true
 }
 it.tick=(dt,floor)=>{
  for(const q of clamps)q.open=Math.min(q.want,q.open+dt*(q.open<.35?3.4:.9))
  for(const s of loose)tumble(s,dt,floor)
  for(const q of [...guards,...fangs])if(!q.on&&!q.rest){q.v.y-=17*dt;q.p.addScaledVector(q.v,dt);q.r.x+=q.w.x*dt;q.r.y+=q.w.y*dt;q.r.z+=q.w.z*dt;const y=floor(q.p.x,q.p.z)+.16;if(q.p.y<y){q.p.y=y;const hard=-q.v.y;q.v.y*=-.32;q.v.x*=.6;q.v.z*=.6;q.w.multiplyScalar(.45);q.landed=hard>1.2?hard:0;if(hard<1.2){q.rest=true;q.r.x=Math.round(q.r.x/Math.PI)*Math.PI;q.r.z=Math.round(q.r.z/Math.PI)*Math.PI}}}
 }
 // A leg or the turret, blown right off: it turns over in the air, comes down on whichever end is lowest and falls flat.
 const mid=new V(),low=new V(),turn_=new T.Quaternion()
 function throw_(o,points,v,w){G.attach(o);const s={o,points,v:v.clone(),w:w.clone(),age:0,still:false,hit:0};loose.push(s);return s}
 function tumble(s,dt,floor){
  if(s.still||dt<=0)return
  s.age+=dt;s.v.y-=16*dt;const o=s.o,place=p=>a.copy(p).multiplyScalar(SIZE).applyQuaternion(o.quaternion).add(o.position),middle=()=>{mid.set(0,0,0);for(const p of s.points)mid.add(place(p));mid.divideScalar(s.points.length)}
  middle();const spin=s.w.length();if(spin>1e-3){turn_.setFromAxisAngle(b.copy(s.w).divideScalar(spin),spin*dt);o.position.sub(mid).applyQuaternion(turn_).add(mid);o.quaternion.premultiply(turn_)}
  o.position.addScaledVector(s.v,dt);middle();let deep=0;for(const p of s.points){place(p);const d=floor(a.x,a.z)+.16-a.y;if(d>deep){deep=d;low.copy(a)}}
  if(deep>0){o.position.y+=deep;if(s.v.y<-2.5)s.hit=-s.v.y;s.v.y=s.v.y<-2.5?-s.v.y*.24:0;s.v.x*=.72;s.v.z*=.72;b.subVectors(mid,low);s.w.multiplyScalar(Math.exp(-dt*7));s.w.x+=b.z*dt*13;s.w.z-=b.x*dt*13;if(s.age>1.5&&s.w.length()<.35&&Math.abs(s.v.y)<.4)s.still=true}
  if(s.age>7)s.still=true;if(Math.abs(mid.x)>18)s.v.x*=-.4,o.position.x-=Math.sign(mid.x)*.1;if(mid.z<-34||mid.z>-1.5)s.v.z*=-.4,o.position.z+=mid.z<-20?.1:-.1
 }
 it.sever=(l,v,w)=>{if(l.gone)return;const top=new V(),knee=new V(0,0,0),end=new V(0,0,ANKLE);l.hip.updateWorldMatrix(true,true);m4.copy(l.hip.matrixWorld).invert();knee.applyMatrix4(l.shin.matrixWorld).applyMatrix4(m4);end.applyMatrix4(l.shin.matrixWorld).applyMatrix4(m4);const foot=l.foot.quaternion.clone();const s=throw_(l.hip,[top,knee,end],v,w);l.gone={s,set:l.hip.quaternion.clone().invert().multiply(foot)};return s}
 it.behead=(v,w)=>{if(it.headless)return;it.headless=throw_(head,[[1.2,.1,.5],[-1.2,.1,.5],[1,.1,-.7],[-1,.1,-.7],[.4,.65,-.4],[-.4,.65,-.4],[-1.06,.2,1.6]].map(p=>new V(...p)),v,w);return it.headless}
 it.loose=loose
 const mend=()=>{loose.length=0;if(it.headless){it.headless=null;body.add(head);head.position.set(0,.46,.1);head.scale.setScalar(1);head.rotation.set(0,0,0,'YXZ')}for(const l of legs)if(l.gone){l.gone=null;body.add(l.hip);l.hip.position.set(l.sx*1.05,-.06,l.sz);l.hip.scale.setScalar(1);l.hip.quaternion.identity();l.foot.quaternion.identity()}}
 // One shoulder's armour goes flying, away from the body.
 it.tear=(i,hard=1)=>it.rip(guards[i],hard)
 it.rip=(q,hard=1)=>{if(!q.on)return null;q.on=q.rest=false;q.g.getWorldPosition(q.p);root.worldToLocal(q.p);q.r.setFromRotationMatrix(m4.extractRotation(q.g.matrixWorld));q.v.copy(q.p).sub(body.position).setY(0).normalize().multiplyScalar((3+Math.random()*2.5)*hard).setY(5.5*hard);q.w.set(Math.random()*9-4.5,Math.random()*6-3,Math.random()*9-4.5);return q.p}
 it.whole=()=>{mend();for(const q of [...guards,...fangs]){q.on=true;q.rest=false}for(const q of clamps)q.open=q.want=0;plate.visible=true;crack.visible=false;it.gape=0;mark.hide()}
 // A place on the body, in the room
 it.spot=(o,x,y,z,of=body)=>root.worldToLocal(of.localToWorld(o.set(x,y,z)))
 return it
}
