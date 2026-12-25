import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {glow,texture} from './city'
import {detailMaps} from './kit'
import modelURL from './models/car.glb?url'

// The hunter's flying car (tools/make_car.py): a black wedge with four thruster pods, a
// cabin full of instruments and two doors that swing up from the front, scissor style.
// Nose points along -z; y 0 is the road.
const HINGE=[.93,.56,-.92],POD=[1.06,.46,1.5]
let model=null
export const carReady=(()=>{const l=new GLTFLoader();l.setMeshoptDecoder(MeshoptDecoder);return l.loadAsync(modelURL).then(g=>{model={};g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(o.isMesh)model[o.name||o.parent.name]=o})}).catch(e=>console.warn('car',e))})()
// Vertex colour (square root), light group with roughness, metal, shade. Rain stands in beads on
// anything that faces up and runs down anything that does not; dirt gathers low.
function coachwork(m,k){
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,k,{relief:{value:detailMaps()}})
 s.vertexShader='attribute vec2 uv1;varying vec2 vKind,vShade;varying vec3 own,ownN;varying mat3 toView;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vKind=uv;vShade=uv1;own=position;ownN=normal;toView=normalMatrix;')
 s.fragmentShader='varying vec2 vKind,vShade;varying vec3 own,ownN;varying mat3 toView;uniform sampler2DArray relief;uniform float clock,power,wet,inside;uniform vec3 below;float group;vec3 grit;vec4 bead;\n'+`
 vec3 hash3(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 // One layer of standing drops: slope in xy, how much water in z
 vec3 drops(vec2 p,float size){vec2 g=p/size,id=floor(g);vec3 h=hash3(id+7.);vec2 f=fract(g)-.5-(h.xy-.5)*.55;float r=.12+.26*h.z*h.z,d=length(f*vec2(1.,.85))/r;return d<1.&&h.x>.25?vec3(f/r*(1.2-d*.4),1.):vec3(0.);}
 `+s.fragmentShader
 .replace('#include <color_fragment>',`diffuseColor.rgb*=vColor.rgb*vColor.rgb;
 {vec3 an=abs(ownN);vec2 at=an.y>.62?own.xz:an.x>an.z?own.zy:own.xy;grit=texture(relief,vec3(at*2.3,3.)).rgb;float broad=texture(relief,vec3(at*.6+.3,3.)).b;
 float dirt=smoothstep(.75,.15,own.y)*.5+.35*broad;diffuseColor.rgb=mix(diffuseColor.rgb*(.7+.6*grit.b),vec3(.030,.027,.023),dirt*.35*(1.-inside));
 bead=vec4(0.);float near=smoothstep(7.,2.5,length(vViewPosition));
 if(wet>0.&&near>0.){vec3 a=drops(at,.016),b=drops(at+.37,.027);float up=smoothstep(.1,.7,ownN.y);
 if(an.y<.75){vec2 q=vec2(at.x*26.,at.y*1.6+clock*.35);float c=floor(q.x),h=hash3(vec2(c,3.)).x;float line=step(.72,h)*smoothstep(.5,.1,abs(fract(q.x)-.5+.18*sin(at.y*24.+h*9.)))*smoothstep(.0,.35,fract(q.y*(.3+h)+h));a.x+=line*(fract(q.x)-.5)*1.2;b.z=max(b.z*.5,line*.7);}
 bead=vec4((a.xy+b.xy*.8)*near*wet,min(1.,a.z+b.z)*near*wet,up);}}`)
 .replace('#include <roughnessmap_fragment>','group=floor(vKind.x+.001);float roughnessFactor=clamp((vKind.x-group)/.95+(grit.b-.5)*.16,.04,1.);roughnessFactor=mix(roughnessFactor,roughnessFactor*.55,wet*(1.-inside));roughnessFactor=mix(roughnessFactor,.05,bead.z);')
 .replace('#include <metalnessmap_fragment>','float metalnessFactor=vKind.y;')
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 an=abs(ownN),tx=an.x>an.z&&an.y<=.62?vec3(0.,0.,1.):vec3(1.,0.,0.),ty=an.y>.62?vec3(0.,0.,1.):vec3(0.,1.,0.);vec2 tilt=(grit.rg*2.-1.)*(.05+.16*(1.-vShade.y))+bead.xy*.55;normal=normalize(normal+normalize(toView*tx+1e-5)*tilt.x+normalize(toView*ty+1e-5)*tilt.y);}`)
 .replace('#include <clearcoat_normal_fragment_begin>','\n#ifdef USE_CLEARCOAT\n vec3 clearcoatNormal=normal;\n#endif\n')
 .replace('#include <lights_fragment_end>',`float shade=vShade.x*vShade.x;irradiance*=shade;radiance*=mix(.25,1.,shade);
 #if defined(USE_ENVMAP)
 iblIrradiance*=shade;
 #endif
 #ifdef USE_CLEARCOAT
 clearcoatRadiance*=mix(.3,1.,shade);
 #endif
 #include <lights_fragment_end>`)
 .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 if(group>.5){vec3 c=vColor.rgb*vColor.rgb;float on=group<1.5?.7+1.1*power:group<2.5?.5+.8*step(.3,fract(clock*.8+own.z*3.7+own.x*5.1)):group<3.5?.8:group<4.5?2.1:group<5.5?3.2:group<6.5?1.15*(.92+.08*sin(clock*37.)):.6+4.*power;totalEmissiveRadiance+=c*on;diffuseColor.rgb*=.1;}
 // The pads and jets light the car from underneath
 totalEmissiveRadiance+=below*power*max(0.,-ownN.y+.25)*smoothstep(.9,.1,own.y)*(diffuseColor.rgb+.02)*vShade.x;`)
 }
 m.customProgramCacheKey=()=>'car'+m.type
 return m
}
const FLAME=new T.CylinderGeometry(.098,.012,1,28,18,true).translate(0,-.5,0)
export function flyingCar(env){
 const car=new T.Group(),k={clock:{value:0},power:{value:0},wet:{value:1},inside:{value:0},below:{value:new T.Color(.5,1.3,1.6)}},dry={...k,wet:{value:0},inside:{value:1}}
 const paint=coachwork(new T.MeshPhysicalMaterial({vertexColors:true,envMap:env,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.06,side:T.DoubleSide}),k)
 const parts=coachwork(new T.MeshStandardMaterial({vertexColors:true,envMap:env,envMapIntensity:1.35,side:T.DoubleSide}),k),trim=coachwork(new T.MeshStandardMaterial({vertexColors:true,envMap:env,envMapIntensity:.55,side:T.DoubleSide}),dry)
 const pane=new T.MeshPhysicalMaterial({color:0x05080a,metalness:0,roughness:.04,envMap:env,envMapIntensity:1.8,transparent:true,opacity:.34,side:T.DoubleSide,depthWrite:false,specularIntensity:1})
 // Water on the glass
 pane.onBeforeCompile=s=>{Object.assign(s.uniforms,{clock:k.clock});s.vertexShader='varying vec3 own;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n own=position;');s.fragmentShader='varying vec3 own;uniform float clock;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 vec2 p=vec2(own.x+own.z*.4,own.z+own.y)*46.,id=floor(p);vec3 h=fract(sin(vec3(dot(id,vec2(127.1,311.7)),dot(id,vec2(269.5,183.3)),dot(id,vec2(419.2,371.9))))*43758.5);float d=length(fract(p)-.5-(h.xy-.5)*.5),r=.10+.22*h.z*h.z;float b=step(.35,h.x)*smoothstep(r,r*.6,d);
 float graze=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);diffuseColor.a=clamp(.26+.6*graze+b*.18,0.,1.);outgoingLight=outgoingLight*(1.+b*1.4)+vec3(.02,.03,.035)*b;
 #include <opaque_fragment>`)}
 const flame=new T.ShaderMaterial({uniforms:k,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
 vertexShader:'varying vec2 v;varying vec3 n,e;uniform float clock;void main(){v=vec2(uv.x,1.-uv.y);vec3 q=position;q.xz*=1.+.10*sin(clock*47.+position.y*11.)*v.y;vec4 p=modelViewMatrix*vec4(q,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec2 v;varying vec3 n,e;uniform float clock,power;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.5),cut=1.-v.y;float rings=.55+.75*pow(.5+.5*cos(v.y*38.-1.2),5.)*(1.-v.y);vec3 c=mix(vec3(.10,.38,1.),vec3(.75,.93,1.),pow(cut,3.)*f);gl_FragColor=vec4(c*f*cut*cut*rings*(1.9+.35*sin(clock*61.+v.y*9.))*power,1.);}'})
 const doors=[],pods=[],tails=[]
 const wash=[],lights=[glow(car,0,.45,-2.75,3.0,.5,0xc8f2ff),glow(car,0,.66,2.62,2.6,.5,0xff2412)]
 const cabinLight=new T.PointLight(0xffc890,.7,3.0);cabinLight.position.set(-.05,.98,.0);car.add(cabinLight)
 const jets=new T.PointLight(0x7fc4ff,0,9,1.5);jets.position.set(0,-.2,.6);car.add(jets)
 // Everything that waits for the model
 const attach=()=>{
 if(!model?.skin)return
 const piece=(n,mat,to)=>{const o=model[n];if(!o)return;const m=new T.Mesh(o.geometry,mat);m.applyMatrix4(o.matrixWorld);m.name=n;to.add(m);return m}
 piece('skin',paint,car);piece('ends',parts,car);piece('body',parts,car);piece('cabin',trim,car);piece('glass',pane,car).renderOrder=2
 for(const s of [-1,1]){
 const side=new T.Group(),hinge=new T.Group(),leaf=new T.Group();side.scale.x=s;hinge.position.set(...HINGE);leaf.position.copy(hinge.position).negate();hinge.add(leaf);side.add(hinge);car.add(side)
 piece('doorskin',paint,leaf);piece('doorlining',trim,leaf);piece('door',trim,leaf);piece('doorglass',pane,leaf).renderOrder=2;doors.push(hinge)
 for(const z of [-1,1]){const g=new T.Group();g.position.set(POD[0],POD[1],z*POD[2]);side.add(g);piece('pod',parts,g);const f=new T.Mesh(FLAME,flame);f.position.y=-.235;f.renderOrder=3;g.add(f);wash.push(glow(g,0,-.36,0,.85,.85,0x59b4ff));pods.push([g,f])}
 }
 // The two big engines behind
 for(const s of [-1,1]){const f=new T.Mesh(FLAME,flame);f.position.set(s*.43,.435,2.34);f.rotation.x=-Math.PI/2;f.renderOrder=3;car.add(f);tails.push([f,glow(car,s*.43,.435,2.46,1.1,1.1,0x6fc4ff)])}
 car.pose(...last)
 }
 // What he flies by: drawn in light on the inside of the windscreen, only while he is in the air
 const board=document.createElement('canvas');board.width=1024;board.height=512;const ink=board.getContext('2d'),ledger=new T.CanvasTexture(board);ledger.colorSpace=T.SRGBColorSpace
 const hud=new T.Mesh(new T.PlaneGeometry(.78,.39),new T.MeshBasicMaterial({map:ledger,transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:true,side:T.DoubleSide,opacity:.85}));hud.position.set(-.30,.985,-.60);hud.rotation.x=-.42;hud.renderOrder=4;hud.visible=false;car.add(hud);let drawn=-1
 car.hud=(on,t=0,{speed=0,height=0,left=0,roll=0,warn=false}={})=>{
 hud.visible=on;if(!on||Math.abs(t-drawn)<.08)return;drawn=t;const g=ink,W=1024,H=512,C='rgba(120,235,255,',mono=(s,w=500)=>{g.font=`${w} ${s}px "IBM Plex Mono",monospace`};g.clearRect(0,0,W,H);g.lineWidth=3;g.strokeStyle=C+'.9)';g.fillStyle=C+'.95)'
 // Pitch ladder, leaning with the car, and the gate he is aiming for
 g.save();g.translate(W/2,H/2);g.rotate(roll);for(let i=-2;i<=2;i++){const y=i*62+(height*3)%62,w=i?70:120;g.globalAlpha=i?.5:.95;g.beginPath();g.moveTo(-w-46,y);g.lineTo(-46,y);g.moveTo(46,y);g.lineTo(w+46,y);g.stroke()}g.globalAlpha=1;g.restore()
 g.strokeStyle=warn?'rgba(255,90,60,1)':C+'1)';g.lineWidth=4;const r=58+8*Math.sin(t*5);g.beginPath();for(let i=0;i<4;i++){const a=i*Math.PI/2;g.moveTo(W/2+Math.cos(a+.35)*r,H/2+Math.sin(a+.35)*r);g.arc(W/2,H/2,r,a+.35,a+1.2)}g.stroke();g.beginPath();g.moveTo(W/2,H/2-14);g.lineTo(W/2+14,H/2);g.lineTo(W/2,H/2+14);g.lineTo(W/2-14,H/2);g.closePath();g.stroke()
 // Speed on the left, height on the right, each on a moving tape
 g.lineWidth=2;for(const [x,v,s] of [[150,speed,1],[W-150,height,-1]]){g.strokeStyle=C+'.6)';g.beginPath();for(let i=-6;i<=6;i++){const y=H/2+i*28+(v%10)*2.8;g.moveTo(x,y);g.lineTo(x+s*(i%2?14:26),y)}g.stroke();g.strokeStyle=C+'1)';g.strokeRect(x-(s>0?118:-8),H/2-30,110,60)}
 mono(44,600);g.textAlign='right';g.fillText(speed.toFixed(0),140,H/2+15);g.textAlign='left';g.fillText(height.toFixed(0),W-134,H/2+15);mono(20);g.fillText('KM/H',34,H/2-42);g.fillText('ALT M',W-140,H/2-42)
 g.textAlign='center';mono(26,600);g.fillStyle=warn?'rgba(255,110,70,1)':C+'1)';g.fillText(warn?'DESCENT  //  HOLD':'三栄  SANEI LABS',W/2,72);mono(24);g.fillText((left/1000).toFixed(2)+' KM',W/2,104);g.fillStyle=C+'.7)';mono(18);g.fillText('SKYWAY 9  //  LANE CLEAR  //  RAIN',W/2,H-40);g.fillRect(W/2-150,H-74,300*(1-Math.min(1,left/2100)),6);g.strokeStyle=C+'.5)';g.strokeRect(W/2-150,H-74,300,6);ledger.needsUpdate=true
 }
 let last=[0,1,0]
 // open: 0 to 1, driver's side first; power: how hard the jets are working; tilt: 0 standing on
 // them, 1 pushed along by them
 car.pose=(open,power=1,tilt=0)=>{
 last=[open,power,tilt];k.power.value=power
 doors.forEach((h,i)=>{const o=T.MathUtils.clamp(open*1.18-(i?.18:0),0,1),e=o*o*(3-2*o);h.rotation.set(-1.18*e,0,-.16*Math.sin(e*Math.PI*.5))})
 for(const [g,f] of pods){g.rotation.x=-tilt*1.42;f.visible=power>.06;f.scale.set(1,.12+power*(.55+1.25*tilt),1)}
 for(const [f,g] of tails){const v=power*tilt;f.visible=v>.05;f.scale.set(1.25,.2+v*(1.5+.25*power),1.25);g.material.opacity=Math.min(1,v*.85)}
 for(const w of wash)w.material.opacity=Math.max(0,power-.05)*.75
 lights[0].material.opacity=.2+.06*power;cabinLight.intensity=.35+2.6*Math.min(1,open*2);jets.intensity=power*7
 }
 car.time=t=>{k.clock.value=t}
 car.shine=map=>{for(const m of [paint,parts,trim,pane])m.envMap=map}
 car.dry=v=>{k.wet.value=v?0:1}
 car.lights=lights;car.pose(0);if(model)attach();else carReady.then(attach)
 return car
}
