import {securityLights,SIRENS,sirenUniforms} from './security'
import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {V,glow} from './city'
import {monitor} from './workspace'
import {glazing} from './glass'
import {detailMaps,fogMap,hangarMaps} from './surfaces'
import {mirror,start as quality,plain as lean} from './quality'
import {STICKERS,stickerMap,CELLS} from './signage'
import {grilles} from './grilles'
export {detailMaps}

// Building blocks shared by every interior: textured boxes lit by long strip
// lights, lamps, collision walls, screens, stickers, a polished floor and the
// grid that guards find their way with. Each room adds its own light recipe.
const plain=new T.BoxGeometry(),plane=new T.PlaneGeometry(1,1)
// Surface layers, see tools/make_surfaces.py.
export const PAINT=0,STONE=1,STEEL=2,RAW=3,TILE=6,VINYL=7,QUILT=8,HEX=9
// The hangar's, in full colour, see tools/make_hangar.py. Only a kit made with skins has them. The colour
// of a piece tints its paint; rust stays rust. CRATE fits its picture to the box, a fresh one per square of it.
export const SLAB=20,PANELS=21,DECK=22,CORRUGATED=23,CRATE=24,PLATE=26
export const white=0xdfe3e2,bone=0xc3c8c8,steel=0x2a3036,ink=0x101418,duct=0x34383c
// Panel seams, chips and rubbed bare metal for machines that have no UVs. The
// maps are laid on from the part's own three sides, so they move with it.
export function weathered(material,size=2.4,layer=RAW){
 material.onBeforeCompile=s=>{
 s.uniforms.relief={value:detailMaps()}
 s.vertexShader='varying vec3 own,ownN;varying mat3 toView;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n own=position;ownN=normal;toView=normalMatrix;')
 s.fragmentShader='varying vec3 own,ownN;varying mat3 toView;uniform sampler2DArray relief;\nvec3 rel;vec3 flat3;\n'+s.fragmentShader
 .replace('#include <color_fragment>',`#include <color_fragment>
 flat3=abs(normalize(ownN));
 vec2 at=(flat3.y>.62?own.xz:flat3.x>flat3.z?own.zy:own.xy)*${size.toFixed(2)};
 rel=texture(relief,vec3(at,${layer.toFixed(1)})).rgb;
 float big=texture(relief,vec3(at*.31+.37,${layer.toFixed(1)})).b,chip=smoothstep(.60,.76,rel.b*.6+big*.5);
 diffuseColor.rgb*=.62+.76*mix(rel.b,big,.45);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.44,.46),chip*.5);
 diffuseColor.rgb*=1.-.35*smoothstep(.1,-.25,own.y)*big;`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 tx=flat3.x>flat3.z&&flat3.y<=.62?vec3(0.,0.,1.):vec3(1.,0.,0.),ty=flat3.y>.62?vec3(0.,0.,1.):vec3(0.,1.,0.);
 vec2 tilt=(rel.rg*2.-1.)*.55*(1.-smoothstep(9.,22.,length(vViewPosition)));
 normal=normalize(normal+normalize(toView*tx)*tilt.x+normalize(toView*ty)*tilt.y);}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+.35*(.5-rel.b),.16,.95);')
 .replace('#include <opaque_fragment>',`float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=vec3(.16,.25,.30)*edge;
 #include <opaque_fragment>`)
 }
 return material
}
let grime,blob
function grimeMap(){
 const c=document.createElement('canvas');c.width=c.height=256
 const g=c.getContext('2d');let seed=11
 const r=()=>(seed=(seed*16807)%2147483647)/2147483647
 g.fillStyle='#c8c8c8';g.fillRect(0,0,256,256)
 for(let i=0;i<150;i++){
 const x=r()*256,y=r()*256,s=10+r()*52,k=r()>.5?255:70
 for(const ox of [-256,0,256])for(const oy of [-256,0,256]){
 const b=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,s)
 b.addColorStop(0,`rgba(${k},${k},${k},.09)`);b.addColorStop(1,`rgba(${k},${k},${k},0)`)
 g.fillStyle=b;g.fillRect(x+ox-s,y+oy-s,2*s,2*s)
 }}
 for(let i=0;i<900;i++){g.fillStyle=`rgba(40,42,44,${r()*.12})`;g.fillRect(r()*256,r()*256,1+r()*2,1)}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
}
function shadowBlob(){
 const c=document.createElement('canvas');c.width=c.height=64
 const g=c.getContext('2d');g.filter='blur(7px)';g.fillStyle='#000';g.fillRect(13,13,38,38)
 return new T.CanvasTexture(c)
}
// What every room's light recipe is written with; needs a global float shine.
export const LIGHTS=`
 // Light from a long tube running along z at x, y.
 float strip(vec3 p,vec3 n,float x,float y,float k){
 vec2 d=vec2(x-p.x,y-p.y);float r=length(d)+.35;
 return k*(max(0.,dot(n.xy,d/r))+.24*abs(n.z)+.1)/(r+.8);
 }
 // The same tube seen in a polished surface.
 float sheen(vec3 p,vec3 r,float x,float y,float w){
 float l=length(r.xy)+.0001;vec2 d=r.xy/l,q=vec2(x,y)-p.xy;
 float t=dot(q,d),miss=q.x*d.y-q.y*d.x;w+=(1.-shine)*.22*max(t,0.);
 return step(0.,t)*exp(-miss*miss/(w*w))*l*l*(.05+.05*shine)/(w+.05);
 }`
// Painted concrete, stone, steel or raw concrete. Joints, bevels and grime come
// from world position, the fine relief from the texture array, and the light
// from `recipe`, GLSL that answers the room's own strip lights.
export function surface(u,recipe,skins=false){
 const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.5,metalness:.06})
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,u)
 s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
 attribute vec2 seam;uniform vec3 origin;
 varying vec3 wp,wn,lp,sz,ln;varying vec2 sm;`).replace('#include <begin_vertex>',`#include <begin_vertex>
 mat3 inst=mat3(instanceMatrix);sz=vec3(length(inst[0]),length(inst[1]),length(inst[2]));
 lp=position*sz;ln=normal;sm=seam;
 wn=mat3(modelMatrix)*(inst*(normal/sz));
 wp=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz-origin;`)
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 uniform sampler2D grime,cloud;uniform highp sampler2DArray relief;uniform vec3 accent,origin,room;uniform float dim,alarm,clock,lux;${skins?'uniform highp sampler2DArray skins,skinRelief;':''}
 varying vec3 wp,wn,lp,sz,ln;varying vec2 sm;
 vec3 tilted;float shine;
 ${LIGHTS}
 ${SIRENS}
 ${recipe}
 ${/float wetAt/.test(recipe)?'':'float wetAt(vec3 p){return 0.;}'}
 float edgeOf(vec2 q,vec2 h){vec2 e=abs(q)-h;return max(e.x,e.y);}
 // The slope of a small step round a box, for tilting the surface there
 vec2 step_(vec2 q,vec2 h,float w){vec2 e=abs(q)-h;float d=max(e.x,e.y),k=max(0.,1.-abs(d)/w);return (e.x>e.y?vec2(sign(q.x),0.):vec2(0.,sign(q.y)))*k;}`).replace('#include <color_fragment>',`#include <color_fragment>
 vec3 flatN=normalize(wn),an=abs(flatN);
 vec2 guv=an.y>.5?wp.xz:an.x>.5?wp.zy:wp.xy;
 int layer=int(sm.y+.5);${skins?'int skin=layer-20;if(skin>=0)layer=3;':''}
 float size=layer==1?.62:layer==2?.9:layer==3?.36:layer==6?.83:layer==8?.55:layer==9?.70:.5;
 vec3 rel=${skins?'skin>=0?vec3(.5):':''}texture(relief,vec3(guv*size,float(layer))).rgb;
 vec2 tilt=(rel.rg*2.-1.)*(layer==1?.10:layer==2?.5:layer==3?.75:layer==7?.22:layer==8?.60:.55);
 vec3 tx=an.x>.5?vec3(0.,0.,1.):vec3(1.,0.,0.),ty=an.y>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);
 float seen=length(wp+origin-cameraPosition),close_=1.-smoothstep(4.,13.,seen),clear_=1.-smoothstep(16.,42.,seen),marks=0.;
 // Up close every surface has a second, finer grain; paint and steel carry the marks of use.
${lean?'':` if(seen<3.2){vec3 grit=texture(relief,vec3(guv*size*13.7+.57,float(layer))).rgb;float k_=1.-smoothstep(1.4,3.2,seen);tilt+=(grit.rg*2.-1.)*(layer==1?.03:.22)*k_;rel.b+=(grit.b-.5)*.40*k_;}
 if(close_>0.){vec3 fine_=texture(relief,vec3(guv*size*4.3+.21,float(layer))).rgb;tilt+=(fine_.rg*2.-1.)*(layer==1?.05:.30)*close_;rel.b+=(fine_.b-.5)*.55*close_;}
 if(layer!=1&&layer<6&&lux<.5){vec3 worn=texture(relief,vec3(guv*vec2(.31,.47)+.4,5.)).rgb;marks=smoothstep(.60,.76,worn.b);tilt+=(worn.rg*2.-1.)*.30*clear_;}`}
${skins?` float gleam=0.;
 if(skin>=0){
 float across_=skin==0?6.:skin==1?6.8:skin==2?6.:skin==3?2.6:3.;vec2 suv=vec2(guv.x,-guv.y)/across_;
 if(skin==4){vec3 q=lp;bool top=abs(ln.y)>.5;vec2 at=top?q.xz:abs(ln.x)>.5?q.zy:q.xy,fd=top?sz.xz:abs(ln.x)>.5?sz.zy:sz.xy;if(top)skin=5;suv=vec2((at.x/fd.x+.5)*max(1.,floor(fd.x/fd.y+.5)),.5-at.y/fd.y);}
 vec3 paint=texture(skins,vec3(suv,float(skin))).rgb,bump=texture(skinRelief,vec3(suv,float(skin))).rgb;
 float rust=smoothstep(.22,.55,(paint.r-paint.b)/max(paint.r,.01));
 diffuseColor.rgb=2.5*paint*mix(diffuseColor.rgb,vec3(.36),rust*step(2.5,float(skin)));
 tilt=tilt*.35+(bump.rg*2.-1.)*clear_;gleam=bump.b;marks=0.;
 }
`:''} tilted=normalize(flatN+tx*tilt.x+ty*tilt.y);
 shine=layer==1?.92:layer==2?.72:layer==3?.1:layer==6?.98:layer==7?.80:layer==8?.62:layer==9?.80:.5;
${skins?' if(skin>=0)shine=gleam;\n':''} float mott=texture2D(grime,guv*.17).r;
 diffuseColor.rgb*=(.66+.5*mott)*(1.+(rel.b-.5)*(layer==1?1.1:layer==2?.9:layer==3?1.25:layer==6?1.35:layer==9?1.4:.8));
 shine*=.7+.6*mott;
 if(layer==6||layer==9)shine*=smoothstep(.22,.42,rel.b);
 // Standing water: it lies flat, darkens what is under it and shines.
 float wet=flatN.y>.5?wetAt(wp):0.;
 if(wet>0.){wet*=smoothstep(.40,.56,texture2D(cloud,guv*.11+.6).r+wet*.18);vec2 r_=vec2(texture2D(cloud,guv*.9+clock*.021).r,texture2D(cloud,guv.yx*.9-clock*.017).r)-.5;tilted=normalize(mix(tilted,normalize(flatN+vec3(r_.x,0.,r_.y)*.10),wet));diffuseColor.rgb*=1.-.42*wet;shine=mix(shine,1.5,wet);}
 if(lux<.5){
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*(layer==0?.62:1.3),marks*.5);
 float cloudy=texture2D(cloud,guv*.043+.3).r;diffuseColor.rgb*=.80+.40*smoothstep(.30,.68,cloudy);
 if(an.y<.5){// old leaks from above, black heel and trolley marks along the foot
 float leak=smoothstep(.53,.68,texture2D(cloud,vec2(guv.x*.31,guv.y*.014+.2)).r)*smoothstep(.40,.62,texture2D(cloud,guv*.05).r)*(layer==2?.5:1.);diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.61,.52),leak*.8);shine*=1.-.5*leak;
 float scuff=smoothstep(.56,.70,texture2D(cloud,vec2(guv.x*.11,guv.y*1.7)).r)*exp(-pow((wp.y-.22)*6.,2.));diffuseColor.rgb*=1.-.55*scuff;}
 else if(flatN.y>0.){float trail=smoothstep(.50,.68,texture2D(cloud,guv*.037).r);diffuseColor.rgb*=1.-.24*trail;shine*=1.-.35*trail;}
 }else if(layer==0||layer==1){// marble: warm stone with broken grey and gold veins
 vec2 q=guv*.060,w=vec2(texture2D(cloud,q*.9).r,texture2D(cloud,q.yx*.9+.4).r)*.42;float n1=texture2D(cloud,q+w).r,n2=texture2D(cloud,q.yx*1.7+w.yx+.7).r,v1=1.-smoothstep(.0,.030,abs(n1-.5)),v2=1.-smoothstep(.0,.014,abs(n2-.52));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.60,.57,.56),v1*(.25+.6*n2));diffuseColor.rgb*=mix(vec3(1.),vec3(.98,.70,.40),v2*.60);diffuseColor.rgb*=.90+.22*n1;if(layer==0)shine=min(1.,shine+.35);}
 vec3 ed=.5*sz-abs(lp)+step(.5,abs(ln))*9.;
 float eb=min(ed.x,min(ed.y,ed.z));
 float bevel=1.-smoothstep(.003,.013,eb);
 diffuseColor.rgb*=mix(.86,1.,smoothstep(0.,.09,eb))*(1.+.35*bevel);
 // Dirt gathers low on walls and wears off along the edges.
 if(an.y<.5)diffuseColor.rgb*=1.-(layer==3?.4:.2)*(1.-smoothstep(0.,.55,wp.y))*(.4+mott);
 if(sm.x>.5){
 vec2 cell=an.y>.5?vec2(2.):vec2(2.,1.2);
 vec2 g=abs(fract(guv/cell+.5)-.5)*cell;
 float line=min(g.x,g.y),lineW=1.-smoothstep(.004,.012,line);
 diffuseColor.rgb*=1.-.5*lineW;shine*=1.-.6*lineW;
 vec2 id=floor(guv/cell+.5);float odd=fract(sin(dot(id,vec2(12.9,78.2)))*437.5);
 diffuseColor.rgb*=.95+.1*odd;shine*=.8+.4*odd;
 // Each wall panel is one of a few kinds: framed, louvred, a service hatch, ribbed, or plain with its label.
 if(an.y<.5&&lux<.5&&sz.y>1.6){vec2 q=(fract(guv/cell+.5)-.5)*cell;float kind=fract(odd*7.31+id.x*.37),dark=0.;vec2 bend=vec2(0.);
 if(kind<.30){vec2 h=cell*.5-vec2(.15);float d=edgeOf(q,h);bend=-step_(q,h,.016);dark=.34*exp(d*26.)*step(d,0.)+.45*(1.-smoothstep(.0,.006,abs(d-.010)));diffuseColor.rgb*=1.-.08*step(d,0.);
 float band=step(abs(q.y+h.y-.07),.018)*step(d,0.)*step(kind,.12);diffuseColor.rgb=mix(diffuseColor.rgb,accent*.4+.05,band*.8);}
 else if(kind<.44){// louvres with room behind them: the eye meets the top of a slat, its underside, or the dark
 vec2 c=q-vec2(0.,-.10),h=vec2(.70,.30);float d=edgeOf(c,h),in_=step(d,0.);vec3 vd=normalize(wp+origin-cameraPosition);
 float dz=max(.12,-dot(vd,flatN)),vy=dot(vd,ty)+dz*.75,f=fract((c.y+h.y)*18.),to=(vy>0.?1.-f:f)/(18.*max(abs(vy),1e-4)),z=to*dz,nose=min(f,1.-f)/18.,px=fwidth(c.y);
 float lit=z<.05?(vy>0.?.34:.92)*mix(1.,.25,z*20.):.05;lit=mix(lit,f<.5?1.12:.62,1.-smoothstep(.005-px*.5,.005+px*.5,nose));lit=mix(lit,.8,1.-smoothstep(.006,.012,abs(abs(c.x)-.24)));lit=mix(.45,lit,1.-smoothstep(.007,.02,px));
 bend=-step_(c,h+.018,.014);dark=in_*(1.-lit)+.55*(1.-smoothstep(.0,.006,abs(d-.034)));}
 else if(kind<.56){vec2 c=q-vec2(.42,.02),h=vec2(.36,.42);float d=edgeOf(c,h);bend=step_(c,h,.013);dark=.62*(1.-smoothstep(.003,.009,abs(d)));vec2 l=c-vec2(-.27,0.);dark=max(dark,step(edgeOf(l,vec2(.022,.055)),0.)*.75);
 vec2 tag=c-vec2(.08,.27);float t_=step(edgeOf(tag,vec2(.15,.045)),0.),ink=step(.42,fract(sin(floor(tag.x*95.)*12.9+odd*40.)*437.))*step(abs(tag.y),.026);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.62,.42,.06),vec3(.02),ink),t_*.85);}
 else if(kind<.70){vec2 h=vec2(.80,.50);float in_=step(edgeOf(q,h),0.),s=fract(q.x*8.);bend=vec2((s-.5)*2.*smoothstep(.5,.2,abs(s-.5)),0.)*in_-step_(q,h,.014);dark=in_*.34*smoothstep(.30,.0,min(s,1.-s));}
 else{vec2 tag=q-vec2(-.72,.42);float t_=step(edgeOf(tag,vec2(.13,.035)),0.),ink=step(.5,fract(sin(floor(tag.x*120.)*78.2+odd*90.)*437.))*step(abs(tag.y),.018);dark=.55*t_*ink;float g_=q.y+.18;if(kind>.85){dark=max(dark,.45*(1.-smoothstep(.002,.006,abs(g_))));bend=vec2(0.,(1.-smoothstep(.0,.012,abs(g_)))*sign(g_));}}
 diffuseColor.rgb*=1.-dark*mix(.45,1.,clear_);tilted=normalize(tilted+(tx*bend.x+ty*bend.y)*.62*clear_);}
 // Painted walls: a hard-wearing darker coat to the height of a trolley, a line in the floor's colour over it.
 if(layer==0&&an.y<.5&&lux<.5&&sz.y>2.4){float low=1.-smoothstep(1.225,1.232,wp.y),line_=smoothstep(1.245,1.252,wp.y)*(1.-smoothstep(1.293,1.30,wp.y));diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.455,.50),low);diffuseColor.rgb=mix(diffuseColor.rgb,accent*.42*(.5+mott)+.02,line_*(1.-.8*marks));diffuseColor.rgb*=1.-.12*smoothstep(4.,9.,wp.y);}
 // Fixing bolts in the corners of each panel.
 if(an.y<.5){float dot_=length(g-vec2(.09));diffuseColor.rgb*=mix(1.,.45,(1.-smoothstep(.012,.018,dot_)))+.4*(1.-smoothstep(.005,.009,abs(dot_-.021)));}
 }
 // Undersides: a grid of perforated tiles.
 if(${skins?'skin<0&&':''}flatN.y<-.5&&lux<.5&&sz.x>1.8&&sz.z>1.8){vec2 q=(fract(wp.xz/1.2)-.5)*1.2;float d=max(abs(q.x),abs(q.y)),hole=length(fract(wp.xz*22.)-.5);diffuseColor.rgb*=(1.-.55*smoothstep(.578,.590,d)*mix(.3,1.,clear_))*(1.-.5*(1.-smoothstep(.20,.27,hole))*step(d,.52)*close_)*(.84+.24*fract(sin(dot(floor(wp.xz/1.2),vec2(12.9,78.2)))*437.5));}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.9,.28,min(shine,1.2));')
 .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(tilted,0.)).xyz)*(dot(normal,normalize((viewMatrix*vec4(flatN,0.)).xyz))<0.?-1.:1.);')
 .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 vec3 glance=reflect(normalize(wp+origin-cameraPosition),tilted);
 float gloss;vec3 lit_=roomLight(wp+flatN*.02,tilted,glance,gloss)+sirens(wp,tilted);
 float fres=.35+.65*pow(1.-abs(dot(glance,tilted)),3.);
 totalEmissiveRadiance+=diffuseColor.rgb*lit_+vec3(.9,.97,1.)*gloss*fres*shine;`)
 }
 return m
}
// Wet-look polished floor: the reflection grows towards the horizon.
// skip: what is not worth drawing a second time in the reflection.
export function polish(root,w,d,strength,x=0,z=0,skip){
 if(!quality.polish)return new T.Object3D()
 const sh=Reflector.ReflectorShader
 const floor=new Reflector(new T.PlaneGeometry(w,d),{textureWidth:512,textureHeight:300,multisample:0,shader:{...sh,
 vertexShader:sh.vertexShader.replace('varying vec4 vUv;','varying vec4 vUv;varying vec3 vW;').replace('vUv = textureMatrix','vW=(modelMatrix*vec4(position,1.)).xyz;vUv = textureMatrix'),
 fragmentShader:sh.fragmentShader.replace('varying vec4 vUv;','varying vec4 vUv;varying vec3 vW;').replace(/vec4 base =[^]*?1\.0 \);/,`
 vec2 uv=vUv.xy/vUv.w;
 vec3 view=normalize(cameraPosition-vW);
 vec3 c=.34*texture2D(tDiffuse,uv).rgb;
 for(int j=1;j<=3;j++){
 vec2 d=vec2(.0011,.0052)*float(j);
 c+=.11*(texture2D(tDiffuse,uv+d).rgb+texture2D(tDiffuse,uv-d).rgb);
 }
 gl_FragColor=vec4(c,${strength.toFixed(2)}*(.16+.62*pow(1.-abs(view.y),2.6)));`)}})
 floor.material.transparent=true;floor.material.depthWrite=false
 if(skip){const mirror=floor.onBeforeRender;floor.onBeforeRender=function(...a){for(const o of skip)o.visible=false;mirror.apply(this,a);for(const o of skip)o.visible=true}}
 floor.rotation.x=-Math.PI/2;floor.position.set(x,.006,z);root.add(mirror(floor))
 return floor
}
// Collects a room's pieces and turns them into a handful of draw calls.
// coat: the usual surface layer for a colour, unless the piece names its own.
// lux: 0 for working buildings with panelled, much-used walls, 1 for marble.
export function kit(root,{lux=0,recipe,accent=0xffffff,dim=.36,origin=[0,0,0],room=[1,1,1],coat,walls=[],material,skins=false}={}){
 grime??=grimeMap();blob??=shadowBlob()
 const u=material?.u??{grime:{value:grime},relief:{value:detailMaps()},accent:{value:new T.Color(accent)},dim:{value:dim},alarm:{value:0},clock:{value:0},lux:{value:lux},cloud:{value:fogMap()},origin:{value:new V(...origin)},room:{value:new V(...room)},...sirenUniforms(),...skins&&hangarMaps()}
 const m=material??surface(u,recipe,skins);m.u=u
 const solid=[],lit=[],shades=[],screens=[[],[]],stickers=[],updates=[],dummy=new T.Object3D(),tint=new T.Color()
 const layerOf=c=>{if(coat!==undefined)return coat;tint.set(c);return tint.r+tint.g+tint.b<.42?STEEL:PAINT}
 function put(list,x,y,z,w,h,d,color,o={}){
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(o.rx||0,o.ry||0,o.rz||0);dummy.updateMatrix()
 list.push({m:dummy.matrix.clone(),c:color,s:o.seam?1:0,k:o.coat??layerOf(color)})
 }
 const block=(x,y,z,w,h,d,color=white,o)=>put(solid,x,y,z,w,h,d,color,o)
 const lamp=(x,y,z,w,h,d,color=accent,o)=>put(lit,x,y,z,w,h,d,color,o)
 const wall=(x0,x1,y0,y1,z0,z1)=>{const b=new T.Box3(new V(Math.min(x0,x1),y0,Math.min(z0,z1)),new V(Math.max(x0,x1),y1,Math.max(z0,z1)));walls.push(b);return b}
 const shade=(x,z,w,d,y=.012)=>{dummy.position.set(x,y,z);dummy.rotation.set(-Math.PI/2,0,0);dummy.scale.set(w*1.7,d*1.7,1);dummy.updateMatrix();shades.push(dummy.matrix.clone())}
 // Something solid enough to hide behind, standing on the floor.
 function cover(x,z,w,d,h,color=white,o){block(x,h/2,z,w,h,d,color,o);shade(x,z,w,d);return wall(x-w/2,x+w/2,0,h,z-d/2,z+d/2)}
 function screen(x,y,z,w,h,ry,kind=0,rx=0){dummy.position.set(x,y,z);dummy.rotation.set(rx,ry,0,'YXZ');dummy.scale.set(w,h,1);dummy.updateMatrix();dummy.rotation.order='XYZ';screens[kind].push(dummy.matrix.clone())}
 // A sticker on a wall (ry) or, with flat, painted on the floor.
 function sticker(name,x,y,z,w,h,ry=0,flat=false,tone=0xffffff){dummy.position.set(x,y,z);dummy.rotation.set(flat?-Math.PI/2:0,flat?0:ry,flat?ry:0);dummy.scale.set(w,h,1);dummy.updateMatrix();stickers.push({m:dummy.matrix.clone(),k:STICKERS.indexOf(name),c:tone})}
 // Vents, gratings and fans, see grilles.js.
 const vents=grilles(root,u),grille=vents.add
 function batch(list,geo,mat,colors=true){
 if(!list.length)return null
 const o=new T.InstancedMesh(geo,mat,list.length)
 list.forEach((b,i)=>{o.setMatrixAt(i,b.m||b);if(colors&&b.c!==undefined)o.setColorAt(i,tint.set(b.c))})
 o.frustumCulled=false;root.add(o);return o
 }
 // n and color: what the monitors show.
 function finish({n=0,color=accent,shadeAlpha=.62}={}){
 if(solid.length){
 const geo=plain.clone();geo.setAttribute('seam',new T.InstancedBufferAttribute(new Float32Array(solid.flatMap(b=>[b.s,b.k])),2))
 batch(solid,geo,m)
 }
 this.lit=batch(lit,plain,new T.MeshBasicMaterial())?.material
 batch(shades,plane,new T.MeshBasicMaterial({map:blob,transparent:true,depthWrite:false,opacity:shadeAlpha}))
 for(let k=0;k<2;k++)if(screens[k].length){
 const src=monitor(k?0x7fefff:color,n);src.transparent=true;src.opacity=.86;src.blending=T.AdditiveBlending;src.side=T.DoubleSide;src.depthWrite=false
 batch(screens[k],plane,src)
 }
 if(stickers.length){
  const geo=plane.clone();geo.setAttribute('cell',new T.InstancedBufferAttribute(new Float32Array(stickers.map(s=>s.k)),1))
 const sm=new T.MeshBasicMaterial({map:stickerMap(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,color:new T.Color().setScalar(.62)})
 sm.onBeforeCompile=s=>{s.vertexShader='attribute float cell;\n'+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
  vMapUv=(uv*.984+.008+vec2(mod(cell,${CELLS[0]}.),${CELLS[1]-1}.-floor(cell/${CELLS[0]}.)))/vec2(${CELLS[0]}.,${CELLS[1]}.);`)}
  batch(stickers,geo,sm)
 }
 vents.finish()
 }
 return {root,u,material:m,grille,block,lamp,wall,walls,cover,shade,screen,sticker,updates,batch,finish,dummy}
}
// The same kit for architecture drawn at a smaller scale: everything handed to it is s times as
// wide and as tall, and sz times as long measured from z0. Turned pieces need sz to match s.
export function grown(k,s,sz=1,z0=0){
 const at=z=>z0+(z-z0)*sz,box=f=>(x,y,z,w,h,d,...o)=>f(x*s,y*s,at(z),w*s,h*s,d*sz,...o)
 return {...k,block:box(k.block),lamp:box(k.lamp),cover:(x,z,w,d,h,...o)=>k.cover(x*s,at(z),w*s,d*sz,h*s,...o),
 wall:(x0,x1,y0,y1,z0_,z1)=>k.wall(x0*s,x1*s,y0*s,y1*s,at(z0_),at(z1)),shade:(x,z,w,d,y)=>k.shade(x*s,at(z),w*s,d*sz,y),
 screen:(x,y,z,w,h,...o)=>k.screen(x*s,y*s,at(z),w*s,h*s,...o),sticker:(name,x,y,z,w,h,...o)=>k.sticker(name,x*s,y>.02?y*s:y,at(z),w*s,h*s,...o),
 grille:(kind,x,y,z,w,h,...o)=>k.grille(kind,x*s,y*s,at(z),w*s,h*s,...o)}
}
// Walkable grid, half a metre to a cell. region says where guards may go.
export function pathing(walls,{x0,x1,z0,z1,region}){
 const CELL=.5,COLS=Math.ceil((x1-x0)/CELL),ROWS=Math.ceil((z1-z0)/CELL)
 const grid=new Uint8Array(COLS*ROWS),dist=new Uint16Array(COLS*ROWS),queue=new Int32Array(COLS*ROWS),from=new Int32Array(COLS*ROWS)
 let stale=true
 function survey(){
 stale=false
 for(let j=0;j<ROWS;j++)for(let i=0;i<COLS;i++)grid[j*COLS+i]=region(x0+(i+.5)*CELL,z0+(j+.5)*CELL)?0:1
 for(const w of walls){
 if(w.min.y>1||w.max.y<.2)continue
 const a=Math.max(0,Math.ceil((w.min.x-.4-x0)/CELL-.5)),b=Math.min(COLS-1,Math.floor((w.max.x+.4-x0)/CELL-.5))
 const e=Math.max(0,Math.ceil((w.min.z-.4-z0)/CELL-.5)),g=Math.min(ROWS-1,Math.floor((w.max.z+.4-z0)/CELL-.5))
 if(b>=a)for(let j=e;j<=g;j++)grid.fill(1,j*COLS+a,j*COLS+b+1)
 }
 }
 const fresh=()=>{if(stale)survey()}
 const cellOf=p=>{const i=Math.floor((p.x-x0)/CELL),j=Math.floor((p.z-z0)/CELL);return i<0||j<0||i>=COLS||j>=ROWS?-1:j*COLS+i}
 const at=k=>({x:x0+(k%COLS+.5)*CELL,z:z0+(Math.floor(k/COLS)+.5)*CELL})
 // Nearest open cell, for a player standing in a lift or on a desk.
 function open(p,reach=6){
 const i=Math.min(COLS-1,Math.max(0,Math.floor((p.x-x0)/CELL))),j=Math.min(ROWS-1,Math.max(0,Math.floor((p.z-z0)/CELL)))
 for(let r=0;r<=reach;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){
 if(Math.max(Math.abs(a),Math.abs(b))!==r)continue
 const x=i+a,y=j+b;if(x>=0&&y>=0&&x<COLS&&y<ROWS&&!grid[y*COLS+x])return y*COLS+x
 }
 return -1
 }
 // Distance from every open cell to the player, so a whole squad can chase cheaply.
 function flow(p){
 fresh();dist.fill(65535);let head=0,tail=0
 const start=open(p,10);if(start<0)return
 dist[start]=0;queue[tail++]=start
 while(head<tail){
 const k=queue[head++],next=dist[k]+1,c=k%COLS
 for(const o of [1,-1,COLS,-COLS]){const m=k+o;if(m>=0&&m<dist.length&&!grid[m]&&dist[m]>next&&!(o===1&&c===COLS-1)&&!(o===-1&&!c)){dist[m]=next;queue[tail++]=m}}
 }
 }
 function downhill(p,out){
 const k=cellOf(p);if(k<0)return false
 let best=dist[k],bx=0,bz=0
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
 const m=k+j*COLS+i;if(m<0||m>=dist.length||dist[m]>=best)continue
 if(i&&j&&(grid[k+i]||grid[k+j*COLS]))continue
 best=dist[m];bx=i;bz=j
 }
 if(!bx&&!bz)return false
 const t=at(k+bz*COLS+bx);out.set(t.x-p.x,0,t.z-p.z).normalize();return true
 }
 const free=p=>{fresh();const k=cellOf(p);return k>=0&&!grid[k]}
 // Shortest way from one point to another as a list of corners, nearest first.
 function route(a,b){
 fresh()
 const start=open(a,3),goal=open(b,2);if(start<0||goal<0)return null
 from.fill(-1);from[start]=start;let head=0,tail=0;queue[tail++]=start
 while(head<tail&&from[goal]<0){
 const k=queue[head++],c=k%COLS
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
 const m=k+j*COLS+i
 if(m<0||m>=from.length||from[m]>=0||grid[m]||c+i<0||c+i>=COLS||(i&&j&&(grid[k+i]||grid[k+j*COLS])))continue
 from[m]=k;queue[tail++]=m
 }}
 if(from[goal]<0)return null
 const path=[]
 for(let k=goal,step=0;k!==start;k=from[k]){const d=k-from[k];if(d!==step||path.length===0){path.push(at(k));step=d}}
 return path.reverse()
 }
 // Standing room beside anything a guard could crouch or step behind.
 const spots=[]
 function hides(){
 spots.length=0
 for(const w of walls){
 if(w.glass||w.min.y>.1||w.max.y<.85||w.max.x-w.min.x>9||w.max.z-w.min.z>9)continue
 const cx=(w.min.x+w.max.x)/2,cz=(w.min.z+w.max.z)/2,low=w.max.y<1.3
 for(const [x,z] of [[cx,w.min.z-.55],[cx,w.max.z+.55],[w.min.x-.55,cz],[w.max.x+.55,cz],[w.min.x+.1,w.min.z-.55],[w.max.x-.1,w.min.z-.55],[w.min.x-.55,w.min.z+.2],[w.max.x+.55,w.min.z+.2]])
 if(region(x,z))spots.push({x,z,low})
 }
 }
 return {flow,downhill,free,route,spots,hides,changed(){stale=true}}
}
// Ties a finished room together for the game: walls, paths, alarm and glass.
export function room({world,root,k,glass,nav,cabinets=[],beacons,...rest}){
 let alarm=0
 const level={}
 nav.hides()
 if(glass)glass.onBreak=p=>{nav.changed();level.broken?.(p)}
 // Red lights on the walls, dark until someone gives the alarm.
 const lights=beacons?.length?securityLights(root,k.u,beacons):null
 function tick(t,dt=0,at){
 k.u.clock.value=t;k.u.alarm.value=T.MathUtils.damp(k.u.alarm.value,alarm,2.5,dt)
 lights?.(t,dt,k.u.alarm.value,at)
 for(const fn of k.updates)fn(t);glass?.update(dt)
 }
 return Object.assign(level,{world,root,walls:k.walls,glass,cabinets,flow:nav.flow,downhill:nav.downhill,free:nav.free,route:nav.route,spots:nav.spots,changed:nav.changed,
 heightAt:()=>0,tick,raise(){alarm=1},calm(){alarm=0},alarmed:()=>alarm>0,
 reset(){glass?.reset();cabinets.forEach(c=>c.reset());rest.grid?.reset();rest.fog?.clear();nav.changed();alarm=0;k.u.alarm.value=0},
 update:tick},rest)
}
export {glazing}
