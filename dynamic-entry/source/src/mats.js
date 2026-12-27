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
    peel: .45, brick: .3, det: 1, stain: .6, dirt: .7, rough: .85, metal: 0, tint: 0xffffff, tileA: 0xd8d2c0, tileB: 0x39403a, tile: .5,
    ...o,
  }
  const m = new T.MeshStandardMaterial({ color: p.tint, roughness: p.rough, metalness: p.metal })
  const u = {
    tBase: { value: tex(p.base + '_base', true) }, tNorm: { value: tex(p.bump + '_normal') }, tOrm: { value: tex(p.base + '_orm') },
    tBrick: { value: tex('wall.brick-red_base', true) }, tBrickN: { value: tex('wall.brick-red_normal') },
    tConc: { value: tex('wall.concrete_base', true) },
    tGW: { value: tex('grunge.wall') }, tGC: { value: tex('grunge.cf') }, uDet: { value: p.det },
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
uniform sampler2D tBase,tNorm,tOrm,tBrick,tBrickN,tConc,tGW,tGC;uniform float uDet;uniform int uKind;uniform float uScale,uDado,uFloor,uStorey,uPeel,uBrick,uStain,uDirt,uRough,uTile,uTime,uWet;
uniform vec3 uLower,uUpper,uTileA,uTileB;
${NOISE}
vec3 gN;float gR;float gAO;
// photographed grime (Nano Banana textures turned into tileable detail): returns the deviation and its slope
vec3 grime(sampler2D t,vec2 p,vec2 sz,int ch){vec2 e=1./vec2(textureSize(t,0));vec2 q=p/sz;
  vec4 a=texture2D(t,q),b=texture2D(t,q+vec2(e.x,0.)),c=texture2D(t,q+vec2(0.,e.y));
  float d=ch==0?a.r:a.g,dx=ch==0?b.r:b.g,dy=ch==0?c.r:c.g;return vec3(d*2.-1.,d-dx,d-dy);}
` + s.fragmentShader
      .replace('#include <map_fragment>', `
  vec3 an=abs(vWn);int ax=an.x>an.y&&an.x>an.z?0:an.y>an.z?1:2;
  vec2 uv=ax==0?vWp.zy:ax==1?vWp.xz:vWp.xy;
  vec3 col=texture2D(tBase,uv/uScale).rgb;vec3 nm=texture2D(tNorm,uv/uScale).xyz*2.-1.;
  // the photographed finish's own occlusion and roughness (ORM: r = AO, g = roughness)
  vec3 orm=texture2D(tOrm,uv/uScale).rgb;
  float big=fbm(vWp*vec3(.55,.8,.55)),mid=fbm3(vWp*2.3+3.),fine=vn(vWp*14.);
  float ly=mod(vWp.y-uFloor,uStorey);
  gR=uRough;gAO=1.;
  if(uKind==0||uKind==1){
    // paint: two tones split at the dado, a thin dark band where they meet; old institutional colours, dulled
    float hz=ax==0?vWp.z:vWp.x;
    vec3 paint=ly<uDado?uLower:uUpper;
    paint=mix(vec3(dot(paint,vec3(.3,.59,.11))),paint,.8)*.9;
    paint*=1.-.35*smoothstep(.025,.0,abs(ly-uDado));
    paint*=.8+.32*mid;
    if(uKind==1)paint=uUpper*(.8+.35*mid);
    // grime mottling across the whole wall: blotches and freckles of dark mould
    float mott=fbm(vWp*vec3(3.1,2.2,3.1)+11.);
    paint*=.78+.34*smoothstep(.25,.75,mott);
    float frk=smoothstep(.72,.8,vn(vWp*vec3(38.,30.,38.)))*smoothstep(.35,.7,mid);
    paint=mix(paint,paint*vec3(.42,.45,.38),frk*.8*uDirt);
    // two layers come away: small flakes of the top coat show the older, paler coat; big patches go to plaster
    float coat=smoothstep(.61,.64,fbm3(vWp*vec3(5.5,4.2,5.5)+4.)+.15*fine)*step(.5,uPeel+.2);
    paint=mix(paint,mix(paint,vec3(.62,.64,.58),.35)*(.9+.2*fine),coat*.8);
    float peel=smoothstep(uPeel+.13,uPeel+.155,big+.18*mid);
    float brick=smoothstep(1.-uBrick*.4,1.-uBrick*.4+.03,big+.22*fine+.1*mid)*step(.01,uBrick);
    vec3 plaster=mix(col*vec3(.84,.82,.77),vec3(dot(paint,vec3(.3,.59,.11)))*1.2,.45)*(.7+.3*fine);
    vec3 b=texture2D(tBrick,uv/1.4).rgb;vec3 bn=texture2D(tBrickN,uv/1.4).xyz*2.-1.;
    col=mix(paint,plaster,peel);
    // the edge of a paint flake catches light and throws a hairline shadow
    float edge=smoothstep(.0,.025,abs(big+.18*mid-uPeel-.142));
    float cedge=smoothstep(.0,.02,abs(fbm3(vWp*vec3(5.5,4.2,5.5)+4.)+.15*fine-.625));
    col*=mix(mix(.62,1.,edge)*mix(.8,1.,cedge),1.,1.-step(.01,uPeel));   // the peel's edge lines only where paint peels
    {vec3 g=grime(tGW,vec2(hz,vWp.y),vec2(2.4,1.2),ly<uDado&&uKind==0?1:0);
     col*=max(.2,1.+g.x*1.25*uDet);nm.xy+=g.yz*7.*uDet;}
    col=mix(col,b*.8,brick);nm=mix(nm*.6,bn,brick);
    // hairline cracks wandering through the plaster, wider where the wall is worst
    float crn=fbm3(vec3(hz*1.7,vWp.y*1.2,2.)+.08*fine);
    float crk=(1.-smoothstep(0.,.005+.007*mid,abs(crn-.5)))*smoothstep(.42,.62,big)*min(1.,uDet*1.6);
    col=mix(col,col*.28,crk*.85);nm.xy+=vec2(.35,-.2)*crk;
    nm.xy+=(1.-cedge)*vec2(.25)*step(.5,uPeel+.2);
    gR=mix(mix(.62,.92,peel),.95,brick);
    // water runs: long thin vertical streaks from the ceiling and the sills, rust-brown and green-grey
    float streak=fbm3(vec3(hz*6.,vWp.y*.35,1.))*smoothstep(uStorey,uStorey*.45,ly);
    float run=smoothstep(.55,.85,streak)*uStain;
    float drip=smoothstep(.62,.9,vn(vec3(hz*22.,vWp.y*.5+hz*.3,3.)))*smoothstep(.3,.6,vn(vec3(hz*3.,vWp.y*.9,5.)));
    col=mix(col,col*vec3(.55,.42,.3),run*.8);
    col=mix(col,col*vec3(.5,.52,.44),drip*.75*uStain);
    // damp, mould and dirt at the skirting, soot under the ceiling
    float damp=smoothstep(1.1,0.,ly)*(.5+.5*big)*uDirt;
    col*=1.-damp*.6;col=mix(col,col*vec3(.7,.78,.6),damp*.5);
    col*=1.-.5*smoothstep(uStorey-.7,uStorey,ly)*uDirt*(.4+.6*mid);
    if(uKind==1){col*=mix(.6,1.,smoothstep(0.,1.4,vWp.y-uFloor));}
  } else if(uKind==7){
    // a clean photographed finish (ambientCG, CC0): the photo carries the detail, so only a whisper of wear on top.
    // uTile 1 = the photo is a neutral grey that the tint colours (paint, carpet); walls split at the dado into two tones.
    bool wallF=ax!=1;
    vec3 tc=uTile>.5?(wallF&&uDado>0.?(ly<uDado?uLower:uUpper):uTileA)*col*2.:col*uTileA;
    if(wallF&&uDado>0.){
      tc*=1.-.45*smoothstep(.03,.0,abs(ly-uDado));                       // dado rail
      float sk=step(ly,.12);tc=mix(tc,uLower*.55,sk);                    // skirting board
      tc*=1.-.4*smoothstep(.16,.12,ly)*(1.-sk);                          // its shadow line
    }
    tc*=.94+.1*big;                                                      // light, broad unevenness only
    if(wallF)tc*=mix(.55,1.,smoothstep(0.,.45,ly))*mix(.6,1.,smoothstep(uStorey,uStorey-.6,ly));   // contact shadow where wall meets floor and ceiling
    float sc=wallF?smoothstep(.9,0.,ly)*.18*uDirt:smoothstep(.55,.8,fbm3(vWp*.6+2.))*.25*uDirt;
    col=tc*(1.-sc);
    nm.xy*=uDet;
    gR=uRough*(.55+orm.g*.9);
  } else if(uKind==2||uKind==3||uKind==4){
    if(uKind==3){
      vec2 t=uv/uTile;vec2 f=fract(t);float ch=mod(floor(t.x)+floor(t.y),2.);
      vec3 tc=mix(uTileA,uTileB,ch)*(.85+.25*vn(vec3(floor(t),1.)*7.));
      float grout=max(smoothstep(.03,.0,min(f.x,1.-f.x)),smoothstep(.03,.0,min(f.y,1.-f.y)));
      // no two tiles alike: value drift, some crazed or cracked, yellowed with age, grime worked into the edges
      vec2 tid=floor(t);float th=h13(vec3(tid,3.)),th2=h13(vec3(tid,8.));
      tc*=mix(.8,1.04,th);tc=mix(tc,tc*vec3(.9,.84,.7),smoothstep(.3,.8,big)*.7);
      float tcr=step(.84,th)*(1.-smoothstep(0.,.018,abs(f.y-(f.x*(th2*1.6-.8)+th2*.6+.2))));
      float edgeG=smoothstep(.12,.0,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));
      tc=mix(tc,tc*.55,tcr*.9);tc*=1.-edgeG*.22*uDirt;
      col=mix(tc*(.92+.12*col.r),vec3(.18,.17,.15),grout);
      float chip=smoothstep(.78,.8,fbm3(vWp*3.1));col=mix(col,texture2D(tConc,uv/1.3).rgb*.8,chip);
      gR=mix(.35,.9,max(grout,chip));
    }
    if(uKind==4){col=mix(texture2D(tConc,uv/2.2).rgb*vec3(.9,.91,.93),col*.85,smoothstep(.4,.7,big));
      vec2 g2=vWp.xz;
      // patched repairs: squares of newer, darker surface with a sharp edge
      vec2 pc=floor(g2/3.4),pf=fract(g2/3.4);float ph=h13(vec3(pc,9.));
      float patchk=step(.8,ph)*step(.1+ph*.1,pf.x)*step(pf.x,.86)*step(.18,pf.y)*step(pf.y,.78+ph*.1);
      col=mix(col,col*vec3(.58,.6,.62),patchk);
      // a network of cracks, some filled with black sealant
      float cn=fbm3(vec3(g2*.85,3.)+.06*fine);
      float ck=(1.-smoothstep(0.,.01+.012*fine,abs(cn-.5)))*smoothstep(.3,.6,big+.2);
      float seal=(1.-smoothstep(0.,.03,abs(fbm3(vec3(g2*.3,4.))-.5)))*smoothstep(.45,.7,mid);
      col=mix(col,vec3(.035),seal*.6);col=mix(col,col*.3,ck*.9);nm.xy+=vec2(.3,.2)*ck;
      // oil and water stains, with a faint sheen
      float oil=smoothstep(.66,.8,fbm3(vec3(g2*1.1,17.)));col=mix(col,col*.42,oil*.7);gR=mix(gR,.4,oil*.8);
      // aggregate speckle
      col*=1.-smoothstep(.76,.8,vn(vec3(g2*55.,1.)))*.25;col+=smoothstep(.86,.9,vn(vec3(g2*65.,4.)))*.045;
    }
    if(uKind==2){
      // scuffs from boots and dragged furniture, worn smooth paths, pale dust settled in the quiet corners
      float sc=smoothstep(.78,.9,vn(vec3(uv.x*26.,uv.y*2.2,7.)))*smoothstep(.4,.7,mid);
      float sc2=smoothstep(.8,.92,vn(vec3(uv.x*2.,uv.y*24.,11.)))*smoothstep(.5,.75,big);
      col=mix(col,col*.55,max(sc,sc2)*.55);
      float wear=smoothstep(.5,.78,fbm3(vWp*.22+2.));col=mix(col,col*1.16,wear*.45);gR=mix(gR,gR*.65,wear);
      float dust=smoothstep(.56,.8,fbm(vWp*.8+5.))*uDirt;col=mix(col,vec3(.3,.29,.26)+col*.35,dust*.3);gR=mix(gR,1.,dust*.5);
    }
    {vec3 g=grime(tGC,uv,vec2(2.6),1);float k=uKind==3?.95:1.1;col*=max(.25,1.+g.x*k*uDet);nm.xy+=g.yz*5.*uDet;}
    // dirt, debris dust and footpaths
    float dirt=smoothstep(.35,.75,big)*uDirt;
    col=mix(col,col*vec3(.55,.48,.4),dirt*.7);
    col*=.85+.25*fine;
    // puddles where it is wet: dark mirrors
    float pud=smoothstep(.58,.64,fbm(vWp*.35+7.))*uWet;
    col*=1.-pud*.45;gR=mix(gR,.06,pud);gR=mix(gR,gR*.55,uWet*.6);
    nm=mix(nm,vec3(0,0,1),pud);
  } else if(uKind==5){
    col*=.85+.25*mid;
    float run=smoothstep(.6,.85,fbm3(vWp*vec3(.8,1.,.8)))*uStain;col=mix(col,col*vec3(.5,.42,.32),run);
    // black mould spreading in blotches, plaster fallen in patches
    float mould=smoothstep(.48,.72,fbm(vWp*1.3+2.)+.12*fine)*uDirt;
    col=mix(col,col*vec3(.22,.24,.2),mould*.85);
    {vec3 g=grime(tGC,uv,vec2(3.),0);col*=max(.15,1.+g.x*1.2*uDet);nm.xy+=g.yz*6.*uDet;}
    // old leaks: brown tide-mark rings with a paler stained middle
    float lk=fbm3(vWp*.55+1.);
    float tide=(smoothstep(.6,.615,lk)-smoothstep(.625,.645,lk))+(smoothstep(.66,.67,lk)-smoothstep(.675,.69,lk))*.7;
    col=mix(col,col*vec3(.5,.4,.27),tide*.75*uStain);col=mix(col,col*vec3(.82,.74,.6),smoothstep(.62,.7,lk)*.45*uStain);
    float fall=smoothstep(.7,.73,fbm3(vWp*2.2+9.));col=mix(col,col*vec3(.75,.7,.62),fall);nm.xy+=fall*.3;
    gR=.95;
  } else {
    col*=.85+.3*mid;
    col=mix(col,col*vec3(.55,.45,.35),smoothstep(.6,.8,big)*uStain);
    {vec3 g=grime(tGC,uv,vec2(1.6),1);col*=max(.3,1.+g.x*.7*uDet*uStain);}
  }
  // the finish's own occlusion darkens its crevices; its roughness map breaks up the sheen
  float aoW=uKind<=1?.25:uKind==6?.3:uKind==7?.7:.55;
  col*=mix(1.,orm.r,aoW);
  if(uKind!=7)gR=clamp(gR*mix(1.,.55+orm.g*.9,uKind<=1?.2:.5),.04,1.);else gR=clamp(gR,.04,1.);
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
