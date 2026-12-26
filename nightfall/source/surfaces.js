import * as T from 'three'
import {plain,start} from './quality'
import surfaceURL from './textures/surface-detail.webp'
import hangarURL from './textures/hangar.webp'
import hangarReliefURL from './textures/hangar-relief.webp'

// The surfaces everything in the game is made of, see tools/make_surfaces.py, and the weather that
// has got at whatever stands outside.
const LAYER=plain?512:1024
let surfaces,hangar
// A strip of square pictures becomes the layers of one tiling texture.
function layers(url,size,count,then=()=>{}){
 const data=new Uint8Array(size*size*count*4).fill(128),t=new T.DataArrayTexture(data,size,size,count)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
 t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;then(t)
 const img=new Image()
 img.onload=()=>{
 const c=document.createElement('canvas');c.width=size;c.height=size*count
 const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(img,0,0,size,size*count)
 data.set(g.getImageData(0,0,size,size*count).data);t.needsUpdate=true
 }
 img.src=url
 return t
}
// Ten tiling materials in one texture array: red and green tilt the surface, blue is its tone.
export const detailMaps=()=>surfaces??=layers(surfaceURL,LAYER,10)
// The hangar's own seven, with their colours, see tools/make_hangar.py. Loaded when it is first built.
export const hangarMaps=()=>hangar??={skins:{value:layers(hangarURL,start.pictures<1024?512:plain?768:1024,7,t=>{t.colorSpace=T.SRGBColorSpace})},skinRelief:{value:layers(hangarReliefURL,LAYER,7)}}
let fog
// Soft cloud that tiles, for the smog, the steam and the dirt on the walls.
export function fogMap(){
 if(fog)return fog
 const N=256,data=new Uint8Array(N*N*4);let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647,sum=new Float32Array(N*N);let total=0
 for(let o=0,cells=4,amp=1;o<6;o++,cells*=2,amp*=.56){
 const g=Array.from({length:cells*cells},r);total+=amp
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*cells,v=y/N*cells,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,k=a*a*(3-2*a),l=b*b*(3-2*b),at=(p,q)=>g[(q%cells)*cells+p%cells];sum[y*N+x]+=amp*((at(i,j)*(1-k)+at(i+1,j)*k)*(1-l)+(at(i,j+1)*(1-k)+at(i+1,j+1)*k)*l)}
 }
 for(let i=0;i<N*N;i++){const v=Math.min(255,Math.max(0,((sum[i]/total-.5)*1.5+.5)*255));data.set([v,v,v,255],i*4)}
 fog=new T.DataTexture(data,N,N);fog.wrapS=fog.wrapT=T.RepeatWrapping;fog.magFilter=T.LinearFilter;fog.minFilter=T.LinearMipmapLinearFilter;fog.generateMipmaps=true;fog.anisotropy=4;fog.needsUpdate=true
 return fog
}
// Street metal, plaster and shutters: relief you can see up close, rain running down in streaks,
// rust under it and a dark wet foot. Laid on in world space over whatever map the piece has.
export function outdoors(m){
 m.onBeforeCompile=s=>{
 s.uniforms.relief={value:detailMaps()}
 s.vertexShader='varying vec3 oP,oN;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 {mat4 q=modelMatrix;
 #ifdef USE_INSTANCING
 q=modelMatrix*instanceMatrix;
 #endif
 oP=(q*vec4(position,1.)).xyz;oN=mat3(q)*(normal/vec3(dot(q[0].xyz,q[0].xyz),dot(q[1].xyz,q[1].xyz),dot(q[2].xyz,q[2].xyz)));}`)
 s.fragmentShader='varying vec3 oP,oN;uniform highp sampler2DArray relief;vec3 oR,oF;float oWet;vec3 oA;\n'+s.fragmentShader
 .replace('#include <color_fragment>',`#include <color_fragment>
 oA=abs(normalize(oN));vec2 at=oA.y>.6?oP.xz:oA.x>oA.z?oP.zy:oP.xy;
 oR=texture(relief,vec3(at*.42,3.)).rgb;oF=texture(relief,vec3(at*1.9+.3,5.)).rgb;
 float broad=texture(relief,vec3(at*.09+.6,3.)).b,run=texture(relief,vec3(at.x*.55,at.y*.035,0.)).b,runs=smoothstep(.50,.36,run)*step(oA.y,.6);
 oWet=clamp(runs+smoothstep(.55,.42,broad)*.6+smoothstep(.9,.0,oP.y)*.35,0.,1.);
 diffuseColor.rgb*=(.55+1.25*oR.b)*(.62+1.*broad)*(.75+.5*oF.b);
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.50,.47,.45),oWet*.75);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.082,.032)*(.4+1.2*oF.b),smoothstep(.60,.70,broad*.55+oF.b*.25+(1.-run)*.28)*.55*step(oA.y,.6));`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+.30*(.5-oR.b)-.34*oWet,.14,1.);')
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float near_=1.-smoothstep(8.,26.,length(vViewPosition));vec2 tilt=((oR.rg*2.-1.)*.55+(oF.rg*2.-1.)*.40)*near_;
 vec3 tx=oA.x>oA.z&&oA.y<=.6?vec3(0.,0.,1.):vec3(1.,0.,0.),ty=oA.y>.6?vec3(0.,0.,1.):vec3(0.,1.,0.);normal=normalize(normal+(viewMatrix*vec4(tx*tilt.x+ty*tilt.y,0.)).xyz);}`)
 }
 m.customProgramCacheKey=()=>'outdoors'
 return m
}
