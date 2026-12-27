import * as T from 'three'
import {detailMaps} from './surfaces'

// World-space facade shader for the street's apartment blocks: brick,
// stone and tiled fronts with window grids, sills, cornices, rain staining
// and lit rooms. It works on any box size, so the batched instanced blocks
// keep one draw call per colour.
export const FLOOR=3.2,BASE=4.4,BAY=1.6
// dead: the same fronts fifty years under water, dark behind the glass and green to above a man's head.
export function facadeMaterial(dead=false){
 const m=new T.MeshStandardMaterial({color:0xffffff,roughness:.82,metalness:.04})
 m.onBeforeCompile=s=>{
 s.uniforms.lightning={value:0};s.uniforms.relief={value:detailMaps()}
 m.userData.shader=s
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 fP;varying vec3 fN;')
 .replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
 vec4 fw=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 fw=instanceMatrix*fw;
 #endif
 fP=(modelMatrix*fw).xyz;
 vec3 fn=objectNormal;
 #ifdef USE_INSTANCING
 fn=mat3(instanceMatrix)*fn;
 #endif
 fN=normalize(mat3(modelMatrix)*fn);`)
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 fP;varying vec3 fN;uniform float lightning;uniform highp sampler2DArray relief;vec2 fTilt;
 float fh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float fnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){return fnoise(p)*.62+fnoise(p*2.7)*.38;}
 vec3 fAlbedo;float fRough;vec3 fGlow;float fHeight;
 void facade(){
 vec3 n=normalize(fN);
 float side=n.x>0.?1.:0.;
 float u=abs(n.x)>.5?fP.z*sign(n.x):fP.x*-sign(n.z+.0001);
 float y=fP.y;
 float id=floor((fP.z+6.)/8.)+side*17.+(abs(n.x)>.5?0.:41.);
 float style=floor(fh(vec2(id,3.1))*4.);
 vec3 tint=style<1.?vec3(.40,.17,.11):style<2.?vec3(.27,.14,.11):style<3.?vec3(.47,.43,.38):vec3(.62,.62,.6);
 tint*=.75+.5*fh(vec2(id,7.));
 // Masonry
 float course=style<2.?.075:style<3.?.42:.11, unit=style<2.?.23:style<3.?.9:.11;
 float row=floor(y/course),bu=u/unit+.5*mod(row,2.);
 vec2 cell=vec2(floor(bu),row);
 vec2 f=vec2(fract(bu),fract(y/course));
 float mortarW=style<3.?.08:.06;
 float mortar=1.-smoothstep(0.,mortarW,min(f.x,1.-f.x)*unit/course*.5)*smoothstep(0.,mortarW*1.6,min(f.y,1.-f.y));
 // Courses too fine for the screen settle into their average instead of glittering
 vec2 fine_=fwidth(vec2(u/unit,y/course));float seen=1.-smoothstep(.15,.40,max(fine_.x,fine_.y));mortar=mix(style<2.?.28:.14,mortar,seen);
 vec3 col=tint*(1.+(.44*fh(cell)-.22)*seen)*(1.-.5*mortar);
 col=mix(col,vec3(.55,.53,.5)*.6,mortar*(style<2.?.65:.3));
 fHeight=-mortar*.6*seen;
 // The faces of the stones themselves, chipped and pitted, and whole patches gone darker
 vec3 rough_=texture(relief,vec3(vec2(u,y)*.55+cell*.37*seen,3.)).rgb,broad_=texture(relief,vec3(vec2(u,y)*.085+id*.31,3.)).rgb;fTilt=(rough_.rg*2.-1.)*.55+(broad_.rg*2.-1.)*.25;
 col*=(.52+1.4*rough_.b)*(.52+1.25*broad_.b);
 // Grime: darker at street level, rain streaks under every sill.
 float grime=fbm(vec2(u*.6,y*.12))*.6+fnoise(vec2(u*3.,y*.25))*.4;
 float streak=fnoise(vec2(u*5.,y*.08))*fnoise(vec2(u*11.,1.));
 col*=mix(.55,1.05,grime)*(1.-.35*streak)*(1.-.35*smoothstep(8.,0.,y));
 fRough=.86-.32*streak-.30*smoothstep(.52,.36,broad_.b);
 fGlow=vec3(0.);
 if(abs(n.y)>.5){fAlbedo=vec3(.06,.065,.07)*(.6+grime*.6);fRough=.5;fHeight=0.;fTilt=vec2(0.);return;}
 // Windows above the shop floor.
 float k=floor((y-${BASE.toFixed(2)})/${FLOOR.toFixed(2)}),vy=y-${BASE.toFixed(2)}-k*${FLOOR.toFixed(2)};
 float cu=floor(u/${BAY.toFixed(2)}),hu=u-cu*${BAY.toFixed(2)};
 float upper=step(${BASE.toFixed(2)},y);
 // Cornice band at each floor line.
 float band=upper*(1.-step(.22,vy))*step(.001,vy);
 col=mix(col,tint*1.25+.06,band*.8);fHeight+=band*.3;
 vec2 w=vec2(hu-.8,vy-1.45);
 vec2 hw=vec2(.43,.78);
 vec2 frame=abs(w)-hw;
 float inWin=upper*step(max(frame.x,frame.y),0.);
 float surround=upper*step(max(frame.x,frame.y),.09)*(1.-inWin);
 float sill=upper*step(abs(w.x),.56)*step(abs(w.y+hw.y+.07),.06);
 col=mix(col,vec3(.5,.48,.45)*.75,max(surround*.85,sill));
 fHeight+=sill*.7+surround*.25;
 // Rain stain dripping from the sill corners.
 float drip=upper*step(abs(abs(w.x)-.4),.05)*smoothstep(-hw.y-1.4,-hw.y,w.y)*step(w.y,-hw.y)*fnoise(vec2(u*20.,y*2.));
 col*=1.-.4*drip;
 if(inWin>0.){
 float r=fh(vec2(cu+id*13.,k));
 vec2 q=(w+hw)/(hw*2.);
 float mullion=step(abs(q.x-.5),.025)+step(abs(q.y-.62),.02);
 vec3 glass=vec3(.02,.03,.04)+vec3(.05,.07,.09)*q.y;
 if(r<.3){
 vec3 room=r<.1?vec3(1.,.62,.3):r<.18?vec3(.55,.75,1.):r<.24?vec3(1.,.3,.6):vec3(.9,.85,.7);
 float blinds=r>.16?.55+.45*step(.5,fract(q.y*14.)):1.;
 float curtain=smoothstep(.0,.25,q.x)*smoothstep(1.,.75,q.x);
 float lamp=.35+.65*smoothstep(1.2,.0,length(q-vec2(.5,.8)));
 fGlow=room*blinds*mix(.25,1.,curtain)*lamp*(.9+.1*sin(r*90.))*1.35;
 glass=room*.03;
 }else if(r>.93){glass=vec3(.0);fHeight-=.5;}
 fTilt=vec2(0.);col=mix(glass,vec3(.08),mullion);fGlow*=1.-mullion;
 fRough=.08+.5*mullion;
 }
 ${dead?'fGlow*=step(.965,fh(vec2(cu*3.1+id,k+5.)));float moss=fnoise(vec2(u*1.3,y*.7))*.6+fnoise(vec2(u*5.,y*3.))*.4,tide=smoothstep(3.4,.5,y+moss*2.2);col=mix(mix(col,vec3(dot(col,vec3(.33))),.3)*.62,vec3(.045,.085,.055)*(.5+moss),tide*.85+.35*smoothstep(.55,.8,moss));fRough=mix(fRough,.35,tide);':''}
 fAlbedo=col;
 }
 `).replace('#include <map_fragment>','#include <map_fragment>\nfacade();diffuseColor.rgb=fAlbedo;')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=fRough;')
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float hx=dFdx(fHeight),hy=dFdy(fHeight);
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
 vec3 r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
 vec3 grad=sign(det)*(hx*r1+hy*r2)*.9;
 normal=normalize(abs(det)*normal-grad);
 vec3 tx=abs(fN.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.);normal=normalize(normal+(viewMatrix*vec4(tx*fTilt.x+vec3(0.,fTilt.y,0.),0.)).xyz*(1.-smoothstep(14.,40.,length(vViewPosition))));}`)
 .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=fGlow+fAlbedo*lightning*.9;')
 }
 m.customProgramCacheKey=()=>'facade'+dead
 return m
}
