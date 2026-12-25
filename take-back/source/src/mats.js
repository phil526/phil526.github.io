// Surfaces for every map. Everything is mapped in world space (boxes are axis-aligned), so walls, floors and
// props need no UVs: each face picks the two world axes it lies across. The photographed CC0 finishes
// (Poly Haven, via the fitout-assets npm package) give the base grain; weathering is worked out per pixel:
// two-tone institutional paint that peels to plaster and brick, rust streaks under sills and from the
// ceiling, damp at the skirting, soot up top, and grime that collects in corners.
import * as T from 'three'

const files = import.meta.glob('../textures/*.webp', { query: '?url', import: 'default', eager: true })
const loader = new T.TextureLoader()
const cache = {}
export function tex(name, srgb = false) {
  const k = name + srgb
  if (cache[k]) return cache[k]
  const t = loader.load(files['../textures/' + name + '.webp'])
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.anisotropy = 8
  if (srgb) t.colorSpace = T.SRGBColorSpace
  return (cache[k] = t)
}

export const NOISE = `
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.07+vec3(5.1,1.3,7.7);a*=.5;}return s;}
`

// One shader for every weathered surface. kind: 0 painted wall, 1 exterior render, 2 floor, 3 tiles (chequer),
// 4 ground (asphalt/dirt), 5 ceiling, 6 bare material (wood, metal, concrete props).
const shared = { time: { value: 0 }, wet: { value: 0 } }
export const matTime = shared.time
export const matWet = shared.wet

export function surface(o = {}) {
  const p = {
    kind: 0, base: 'wall.plaster-white', bump: 'wall.plaster-white', scale: 1.4,
    lower: 0x4f6b5e, upper: 0xc9c1a6, dado: 1.35, floor: 0, storey: 3.3,
    peel: .45, brick: .3, stain: .6, dirt: .7, rough: .85, metal: 0, tint: 0xffffff, tileA: 0xd8d2c0, tileB: 0x39403a, tile: .5,
    ...o,
  }
  const m = new T.MeshStandardMaterial({ color: p.tint, roughness: p.rough, metalness: p.metal })
  const u = {
    tBase: { value: tex(p.base + '_base', true) }, tNorm: { value: tex(p.bump + '_normal') },
    tBrick: { value: tex('wall.brick-red_base', true) }, tBrickN: { value: tex('wall.brick-red_normal') },
    tConc: { value: tex('floor.concrete_base', true) },
    uKind: { value: p.kind }, uScale: { value: p.scale }, uLower: { value: new T.Color(p.lower) }, uUpper: { value: new T.Color(p.upper) },
    uDado: { value: p.dado }, uFloor: { value: p.floor }, uStorey: { value: p.storey },
    uPeel: { value: p.peel }, uBrick: { value: p.brick }, uStain: { value: p.stain }, uDirt: { value: p.dirt }, uRough: { value: p.rough },
    uTileA: { value: new T.Color(p.tileA) }, uTileB: { value: new T.Color(p.tileB) }, uTile: { value: p.tile },
    uTime: shared.time, uWet: shared.wet,
  }
  m.userData.u = u
  m.customProgramCacheKey = () => 'surf' + p.kind
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u)
    s.vertexShader = 'varying vec3 vWp;varying vec3 vWn;\n' + s.vertexShader.replace('#include <worldpos_vertex>',
      `#include <worldpos_vertex>
      vec4 wpp=vec4(transformed,1.);vec3 wnn=objectNormal;
      #ifdef USE_INSTANCING
      wpp=instanceMatrix*wpp;wnn=mat3(instanceMatrix)*wnn;
      #endif
      vWp=(modelMatrix*wpp).xyz;
      vWn=normalize(mat3(modelMatrix)*wnn);`)
    s.fragmentShader = `varying vec3 vWp;varying vec3 vWn;
uniform sampler2D tBase,tNorm,tBrick,tBrickN,tConc;uniform int uKind;uniform float uScale,uDado,uFloor,uStorey,uPeel,uBrick,uStain,uDirt,uRough,uTile,uTime,uWet;
uniform vec3 uLower,uUpper,uTileA,uTileB;
${NOISE}
vec3 gN;float gR;float gAO;
` + s.fragmentShader
      .replace('#include <map_fragment>', `
  vec3 an=abs(vWn);int ax=an.x>an.y&&an.x>an.z?0:an.y>an.z?1:2;
  vec2 uv=ax==0?vWp.zy:ax==1?vWp.xz:vWp.xy;
  vec3 col=texture2D(tBase,uv/uScale).rgb;vec3 nm=texture2D(tNorm,uv/uScale).xyz*2.-1.;
  float big=fbm(vWp*vec3(.55,.8,.55)),mid=fbm3(vWp*2.3+3.),fine=vn(vWp*14.);
  float ly=mod(vWp.y-uFloor,uStorey);
  gR=uRough;gAO=1.;
  if(uKind==0||uKind==1){
    // paint: two tones split at the dado, a thin dark band where they meet
    vec3 paint=ly<uDado?uLower:uUpper;
    paint*=1.-.35*smoothstep(.025,.0,abs(ly-uDado));
    paint*=.86+.28*mid;
    if(uKind==1)paint=uUpper*(.8+.35*mid);
    float peel=smoothstep(uPeel+.05,uPeel+.075,big+.18*mid);
    float brick=smoothstep(1.-uBrick*.55,1.-uBrick*.55+.03,big+.22*fine+.1*mid)*step(.01,uBrick);
    vec3 plaster=col*vec3(1.02,.98,.9)*(.8+.3*fine);
    vec3 b=texture2D(tBrick,uv/1.4).rgb;vec3 bn=texture2D(tBrickN,uv/1.4).xyz*2.-1.;
    col=mix(paint,plaster,peel);
    // the edge of a paint flake catches light and throws a hairline shadow
    float edge=smoothstep(.0,.025,abs(big+.18*mid-uPeel-.062));
    col*=mix(.72,1.,edge);
    col=mix(col,b*.85,brick);nm=mix(nm*.6,bn,brick);
    gR=mix(mix(.62,.92,peel),.95,brick);
    // rust and water streaks run down from the ceiling and sills
    float streak=fbm3(vec3((ax==0?vWp.z:vWp.x)*6.,vWp.y*.35,1.))*smoothstep(uStorey,uStorey*.45,ly);
    float run=smoothstep(.55,.85,streak)*uStain;
    col=mix(col,col*vec3(.55,.42,.3),run*.8);
    // damp, mould and dirt at the skirting, soot under the ceiling
    float damp=smoothstep(.9,0.,ly)*(.5+.5*big)*uDirt;
    col*=1.-damp*.55;col=mix(col,col*vec3(.75,.8,.62),damp*.4);
    col*=1.-.4*smoothstep(uStorey-.5,uStorey,ly)*uDirt*(.4+.6*mid);
    if(uKind==1){col*=mix(.6,1.,smoothstep(0.,1.4,vWp.y-uFloor));}
  } else if(uKind==2||uKind==3||uKind==4){
    if(uKind==3){
      vec2 t=uv/uTile;vec2 f=fract(t);float ch=mod(floor(t.x)+floor(t.y),2.);
      vec3 tc=mix(uTileA,uTileB,ch)*(.85+.25*vn(vec3(floor(t),1.)*7.));
      float grout=max(smoothstep(.03,.0,min(f.x,1.-f.x)),smoothstep(.03,.0,min(f.y,1.-f.y)));
      col=mix(tc*(.92+.12*col.r),vec3(.18,.17,.15),grout);
      float chip=smoothstep(.78,.8,fbm3(vWp*3.1));col=mix(col,texture2D(tConc,uv/1.3).rgb*.8,chip);
      gR=mix(.35,.9,max(grout,chip));
    }
    if(uKind==4){col=mix(texture2D(tConc,uv/2.2).rgb*vec3(.9,.91,.93),col*.85,smoothstep(.4,.7,big));}
    // dirt, debris dust and footpaths
    float dirt=smoothstep(.35,.75,big)*uDirt;
    col=mix(col,col*vec3(.55,.48,.4),dirt*.7);
    col*=.85+.25*fine;
    // puddles where it is wet: dark mirrors
    float pud=smoothstep(.58,.64,fbm(vWp*.35+7.))*uWet;
    col*=1.-pud*.45;gR=mix(gR,.06,pud);gR=mix(gR,gR*.55,uWet*.6);
    nm=mix(nm,vec3(0,0,1),pud);
  } else if(uKind==5){
    col*=.9+.2*mid;
    float run=smoothstep(.6,.85,fbm3(vWp*vec3(.8,1.,.8)))*uStain;col=mix(col,col*vec3(.5,.42,.32),run);
    gR=.95;
  } else {
    col*=.85+.3*mid;
    col=mix(col,col*vec3(.55,.45,.35),smoothstep(.6,.8,big)*uStain);
  }
  diffuseColor.rgb*=col;
  gN=nm;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;')
      .replace('#include <normal_fragment_maps>', `
  {vec3 tx=ax==0?vec3(0,0,1):vec3(1,0,0),ty=ax==1?vec3(0,0,1):vec3(0,1,0);
   vec3 wn=normalize(vWn+(tx*gN.x+ty*gN.y)*.85);
   normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`)
  }
  return m
}

// Plain PBR with a little procedural wear, for props and machinery.
export function prop(color, o = {}) {
  return surface({ kind: 6, base: o.base || 'wall.concrete', bump: o.bump || o.base || 'wall.concrete', tint: color, rough: o.rough ?? .7, metal: o.metal ?? 0, stain: o.stain ?? .5, scale: o.scale ?? 1 })
}

export const emissive = (c, i = 1) => new T.MeshStandardMaterial({ color: 0x000000, emissive: c, emissiveIntensity: i, roughness: .4 })
