// The picture: scene and weapon are drawn into a half-float target, lamps bloom, and the last pass turns it into
// chest-camera footage: a barrel fisheye with a round, colour-fringed housing edge, exposure that hunts, sensor
// grain, a faint green-cast digital grade, blurred faces (bodycam redaction), a red wash when hit and the slump
// to grey when the wearer goes down. Round 4 adds the wearer's own head: slipping in and out of consciousness
// (ko: smeared, doubled, tunnelled sight; lid: eyelids closing over the picture), a blast shock ring, smudges on
// the lens that catch bright light, and the burnt-in after-image of a flashbang (a frozen copy of that moment).
import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { CopyShader } from 'three/addons/shaders/CopyShader.js'

// Contact shadows: occlusion worked out from the depth of the world picture alone (no extra scene draw),
// so corners, skirting lines, the undersides of beds and the joints of stairs go dark like the clip.
class AOPass extends Pass {
  constructor(camera) {
    super(); this.camera = camera; this.samples = 10
    this.mat = new T.ShaderMaterial({
      uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, projInv: { value: new T.Matrix4() }, py: { value: 1 }, res: { value: new T.Vector2(1, 1) }, radius: { value: .85 }, strength: { value: 2.1 }, N: { value: 10 },
        beam: { value: 0 }, beamDir: { value: new T.Vector3(0, 0, -1) }, beamCol: { value: new T.Color(0xdfe6ff) }, air: { value: new T.Color(0x000000) }, time: { value: 0 } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `uniform sampler2D tDiffuse,tDepth;uniform mat4 projInv;uniform vec2 res;uniform float py,radius,strength,beam,time;uniform int N;uniform vec3 beamDir,beamCol,air;varying vec2 vUv;
        vec3 vpos(vec2 uv){float d=texture2D(tDepth,uv).x;vec4 v=projInv*vec4(uv*2.-1.,d*2.-1.,1.);return v.xyz/v.w;}
        float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float vn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
        // light scattered by the dusty air between the lens and whatever the ray hits: the torch's beam (the torch rides
        // just beside the lens, so the angle to its axis is the same all along a ray and the falloff integrates in closed
        // form) plus a faint room haze that lifts long views out of pure black
        vec3 scatter(vec3 P,float far){
          float L=far>0.?30.:min(length(P),30.);vec3 r=normalize(P);float ct=dot(r,beamDir);
          float I=smoothstep(.86,.985,ct)*.75+smoothstep(.74,.9,ct)*.25;
          float F=atan(L*.32)/.32;
          float n=vn2(vUv*vec2(res.x/res.y,1.)*5.+vec2(time*.05,-time*.03))*.6+vn2(vUv*13.+vec2(-time*.08,time*.04))*.4;
          return beamCol*beam*I*F*(.55+.9*n)+air*(1.-exp(-L*.09))*(.75+.5*n);}
        void main(){
          vec4 c=texture2D(tDiffuse,vUv);float d=texture2D(tDepth,vUv).x;
          if(d>=.99999){vec3 Pf=vpos(vUv);gl_FragColor=vec4(c.rgb+scatter(Pf,1.)*.5,c.a);return;}
          vec3 P=vpos(vUv);vec3 n=normalize(cross(dFdx(P),dFdy(P)));if(dot(n,P)>0.)n=-n;
          float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          float rs=min(.12,radius*py*.5/max(.1,-P.z));float ao=0.;
          for(int i=0;i<16;i++){if(i>=N)break;
            float t=(float(i)+ign)/float(N);float a=float(i)*2.39996+ign*6.2832;
            vec2 o=vec2(cos(a),sin(a))*rs*(.15+.85*t*t);o.x*=res.y/res.x;
            vec3 v=vpos(vUv+o)-P;float vv=dot(v,v);
            ao+=max(0.,dot(v,n)*inversesqrt(vv+1e-4)-.12)*(1.-smoothstep(0.,radius*radius,vv));}
          ao=clamp(ao/float(N)*strength,0.,.8)*smoothstep(45.,12.,-P.z);
          gl_FragColor=vec4(c.rgb*(1.-ao)+scatter(P,0.),c.a);}`,
    })
    this.quad = new FullScreenQuad(this.mat)
  }
  setSize(w, h) { this.mat.uniforms.res.value.set(w, h) }
  render(renderer, writeBuffer, readBuffer) {
    const u = this.mat.uniforms
    u.tDiffuse.value = readBuffer.texture; u.tDepth.value = readBuffer.depthTexture
    u.time.value = performance.now() / 1000
    u.projInv.value.copy(this.camera.projectionMatrixInverse); u.py.value = this.camera.projectionMatrix.elements[5]; u.N.value = this.samples
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer); this.quad.render(renderer)
  }
}

// Keeps a copy of the picture at one moment (asked for with grab = true): the flashbang's burnt-in after-image.
class GrabPass extends Pass {
  constructor() { super(); this.needsSwap = false; this.grab = false; this.rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType }); this.mat = new T.ShaderMaterial(CopyShader); this.quad = new FullScreenQuad(this.mat) }
  setSize(w, h) { this.rt.setSize(Math.max(4, w >> 1), Math.max(4, h >> 1)) }
  render(renderer, writeBuffer, readBuffer) {
    if (!this.grab) return
    this.grab = false; this.mat.uniforms.tDiffuse.value = readBuffer.texture
    renderer.setRenderTarget(this.rt); this.quad.render(renderer)
  }
}

export const MAXFACES = 8
const Bodycam = {
  uniforms: {
    tDiffuse: { value: null }, res: { value: new T.Vector2(1, 1) }, time: { value: 0 }, exposure: { value: 1 },
    hurt: { value: 0 }, dead: { value: 0 }, low: { value: 0 }, k: { value: .32 }, zoom: { value: 1 }, ring: { value: .96 },
    faces: { value: Array.from({ length: MAXFACES }, () => new T.Vector4(-1, -1, -1, -1)) }, nFaces: { value: 0 },
    grain: { value: .032 }, tint: { value: new T.Vector3(1, 1, 1) }, sat: { value: .82 }, flash: { value: 0 }, nv: { value: 0 }, blind: { value: 0 },
    ko: { value: 0 }, lid: { value: 0 }, shock: { value: new T.Vector4(.5, .5, 0, 0) }, dirt: { value: 1 }, glare: { value: 0 }, tGhost: { value: null }, ghost: { value: 0 }, haze: { value: new T.Vector4(.5, .5, .5, 0) },
    lensB: { value: new T.Vector4(.5, .5, 0, 0) },
  },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `
uniform sampler2D tDiffuse,tGhost;uniform vec2 res;uniform float time,exposure,hurt,dead,low,k,zoom,ring,grain,sat,flash,nv,blind,ko,lid,dirt,glare,ghost;uniform vec3 tint;uniform vec4 shock,haze,lensB;
uniform vec4 faces[${MAXFACES}];uniform int nFaces;varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 toSRGB(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
vec2 lens(vec2 uv,float s){
  // barrel distortion normalised so the frame corners still sample the frame corners (no black edges); with a
  // housing (ring < 2) the old round-fisheye framing is kept
  float a=res.x/res.y;vec2 p=(uv*2.-1.);p.x*=a;float r2=dot(p,p)/(a*a);
  if(ring<2.){float R=max(a*ring,1.28),R2=(R/a)*(R/a),z=1./(1.+k*R2+.06*R2*R2);p*=zoom*z*(1.+k*r2*s+.06*r2*r2*s);}
  else{float rc=1.+1./(a*a);p*=zoom*(1.+k*r2*s+.3*k*r2*r2*s)/(1.+k*rc+.3*k*rc*rc);}
  p.x/=a;return p*.5+.5;
}
vec2 redact(vec2 s){
  for(int i=0;i<${MAXFACES};i++){if(i>=nFaces)break;vec4 f=faces[i];
    if(s.x>f.x&&s.x<f.z&&s.y>f.y&&s.y<f.w){vec2 sz=f.zw-f.xy;float c=max(sz.x,sz.y)/5.;vec2 cell=vec2(c*res.y/res.x,c);
      return f.xy+(floor((s-f.xy)/cell)+.5)*cell;}}
  return s;
}
vec3 fetch(vec2 s){return texture2D(tDiffuse,redact(s)).rgb;}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
// greasy thumb smears and dried droplets on the housing glass (fixed to the lens, so they never move)
float smudge(vec2 q){float n=vn(q*1.7)*.6+vn(q*4.3+3.1)*.28+vn(q*11.+7.)*.12;float sp=smoothstep(.8,.97,vn(q*9.+1.7))*.5;
  return smoothstep(.42,.9,n)*.7+sp;}
void main(){
  float a=res.x/res.y;vec2 p=vUv*2.-1.;p.x*=a;float r=length(p);
  float R=ring<2.?max(a*ring,1.28):sqrt(a*a+1.);
  float edge=smoothstep(R*.55,R,r);
  vec2 dir=normalize(p+1e-5);
  // the picture swims as he fades: a slow breathing zoom and a drunken drift
  vec2 uv=vUv;
  if(ko>.001){uv=.5+(uv-.5)*(1.-ko*.05*(.5+.5*sin(time*1.3)));
    uv+=vec2(sin(time*.9+uv.y*3.1),cos(time*.7+uv.x*2.3))*.006*ko;}
  // blast shock ring: a ripple of refraction running out from where it went off
  if(shock.w>.001){vec2 sp=vUv-shock.xy;sp.x*=a;float sd=length(sp),sr=shock.z*1.9;
    float sw=exp(-pow((sd-sr)*11.,2.))*(1.-shock.z);uv+=normalize(sp+1e-5)/vec2(a,1.)*sw*shock.w*.045;}
  float ca=(ring<2.?.0025+.016*edge*edge:.0012+.0055*edge*edge)+ko*.012;
  vec2 L0=lens(uv,1.);
  vec3 c;
  c.r=fetch(L0+dir*ca*.5/vec2(a,1.)).r;
  c.g=fetch(L0).g;
  c.b=fetch(L0-dir*ca*.6/vec2(a,1.)).b;
  if(ko>.001){
    // smeared towards the middle (radial blur) and seen double, the second image sliding in and out
    vec3 acc=c;vec2 cd=L0-.5;
    for(int i=1;i<6;i++){acc+=fetch(L0-cd*(float(i)/5.)*.075*ko);}
    acc/=6.;
    vec2 dv=vec2(.05*(.55+.45*sin(time*.83)),.012*sin(time*1.13))*ko;
    vec3 dbl=fetch(L0+dv);
    c=mix(c,acc,min(1.,ko*1.1));
    c=mix(c,(c+dbl)*.62,min(.85,ko*1.2));
  }
  // lens smudges light up around anything very bright (lamps, muzzle flash, the searchlight)
  float dk=0.;
  if(dirt>.001){
    // brightness here (the bloom has already spread every lamp into a soft halo, so this follows that halo;
    // sampling offset points instead printed four little copies of each lamp round it)
    float bl=dot(c,vec3(.299,.587,.114))*exposure*1.6;
    dk=smudge(vUv*vec2(a,1.))*(min(1.2,max(0.,bl-1.)*.12)+glare*.5)*dirt;
    // halation: cheap sensors bleed a warm red fringe round hard light
    c+=vec3(.5,.12,.04)*min(.6,max(0.,bl-.8)*.05)*dirt;
  }
  // blood on the lens: a spray of specks and a few beads round where it came from, lit from behind (red and
  // see-through), the big beads bending the picture a little; it thins out as it dries
  if(lensB.z>.001){vec2 q=vUv*vec2(a,1.);vec2 cq=lensB.xy*vec2(a,1.);float cd=length(q-cq);
    // out of focus (the glass is right in front of the lens): soft-edged, see-through, warped shapes
    vec2 wq=q+vec2(vn(q*6.+lensB.w),vn(q*6.+lensB.w+9.))*.08;wq.y+=(1.-lensB.z)*.16*vn(vec2(q.x*9.,lensB.w));
    float fall=smoothstep(.6,.05,cd)*lensB.z;
    float sp=smoothstep(.5,.82,vn(wq*26.+lensB.w))*smoothstep(.3,.8,vn(wq*5.+lensB.w*1.3));
    vec2 bq=wq*8.+lensB.w*2.1;float bb=vn(bq),bead=smoothstep(.56,.86,bb)*smoothstep(.35,.75,vn(wq*3.+lensB.w));
    float m=clamp((sp*.85+bead)*fall*1.9,0.,1.);
    // what is behind a drop is bent and blurred (a fat lens right on the glass)
    vec2 rf=L0+(vec2(bb,vn(wq*8.+7.))-.5)*.05*bead;
    vec3 under=(fetch(rf+vec2(.008,0.))+fetch(rf-vec2(.008,0.))+fetch(rf+vec2(0.,.008))+fetch(rf-vec2(0.,.008)))*.25;
    float rim=smoothstep(.0,.45,m)*smoothstep(1.,.55,m);
    // one soft highlight on the upper edge of each bead
    float hi=clamp((bead-smoothstep(.56,.86,vn(bq+vec2(-.09,.09))))*3.,0.,1.)*fall;
    c=mix(c,mix(c,under,.35+.65*bead)*vec3(.46,.08,.065)+vec3(.012,0.,0.),m*.9);c*=1.-rim*.3;c+=vec3(.16,.1,.09)*hi*.35;}
  // exposure, a touch of flare when the gun fires
  c*=exposure*(1.+flash*.35);
  c+=vec3(1.,.9,.74)*min(dk,1.)*.32;
  // inside a smoke screen: the picture drowns in lit grey, only what is right in front still shows
  if(haze.w>.001){float hn=vn(vUv*vec2(a,1.)*3.+vec2(time*.07,time*.03))*.5+vn(vUv*9.-time*.05)*.25;
    c=mix(c,haze.rgb*(.8+hn*.5),clamp(haze.w*(.82+hn*.25),0.,.97));}
  vec3 raw=c;
  c=aces(c*1.05);
  // digital bodycam grade: slight green-cyan cast in the shadows, warm highs, lowered saturation
  float l=dot(c,vec3(.299,.587,.114));
  c=mix(vec3(l),c,sat*(1.-dead*.85));
  c=mix(c*vec3(.88,.99,1.05),c*vec3(1.02,1.0,.96),smoothstep(.15,.7,l))*tint;
  c=pow(c,vec3(1.04));
  c=max(c-.0035,0.)/(1.-.0035);   // a toe: the darkest tones go to black instead of a milky grey
  // night vision: the image intensifier lifts the dark, all in phosphor green, with scintillation and a hint
  // of the fibre-optic honeycomb; bright lights bloom out
  if(nv>.001){
    float L=dot(raw,vec3(.299,.587,.114))*3.2;L=1.-exp(-L*1.5);L=pow(L,1.25);
    float sc=hash(floor(vUv*res*.5)+fract(time*29.)*57.)-.5;
    L=L*(.88+sc*.35)+sc*.07;
    vec2 hc=fract(vUv*res/vec2(3.,2.6));L*=.94+.06*smoothstep(.1,.4,abs(hc.x-.5)+abs(hc.y-.5));
    vec3 g=vec3(.26,1.,.40)*L+vec3(.01,.035,.02);
    c=mix(c,g,nv);
  }
  // hit: red wash strongest at the edge of the housing; very low health pulses
  float pul=.5+.5*sin(time*5.);
  vec3 red=vec3(.55,.03,.02);
  c=mix(c,c*vec3(1.25,.35,.3)+red*.25,clamp(hurt*(.45+.55*edge)+low*.25*pul*edge,0.,.85));
  c*=1.-dead*.45;
  // half conscious: colour drains, a bruised warm cast, and the world closes in to a tunnel
  if(ko>.001){
    float kl=dot(c,vec3(.299,.587,.114));
    c=mix(c,vec3(kl)*vec3(1.08,.9,.84),ko*.6);
    float tun=smoothstep(mix(R*.85,R*.18,ko),mix(R*1.15,R*.78,ko),r);
    c*=1.-tun*min(1.,ko*1.25);
  }
  // flashbang: everything burns white, then the after-image of that frozen moment fades
  c=mix(c,vec3(1.,.99,.96),clamp(blind,0.,1.));
  if(ghost>.001){vec3 gh=aces(texture2D(tGhost,L0).rgb*exposure*2.2);float gl=dot(gh,vec3(.299,.587,.114));
    c=max(c,vec3(gl)*vec3(1.,.96,.9)*ghost)+gh*ghost*.25;}
  // round housing: dark rim with an orange/blue fringe, black outside
  if(ring<2.){
    float rim=smoothstep(R,R-.05,r);
    float fr=smoothstep(R-.11,R-.02,r)*rim;
    c+=fr*(vec3(.35,.16,.04)*max(0.,dir.x)+vec3(.05,.12,.3)*max(0.,-dir.x))*(.5+l);
    c*=mix(.0,1.,rim)*(1.-.55*smoothstep(R*.6,R,r));
  } else c*=1.-.62*smoothstep(R*.38,R*1.05,r)*(.75+.25*smoothstep(R*.6,R,r));   // a soft, wide vignette
  // eyelids: heavy, closing from top and bottom; light through them glows a dull blood red
  if(lid>.001){
    float px=p.x/a,py=vUv.y*2.-1.;
    float op=(1.-lid)*1.2*(1.-.3*px*px)-lid*.12;
    float e=abs(py)-op;float sh=smoothstep(-.22-.1*(1.-lid),.06,e);
    vec3 skin=vec3(.012,.002,.0015)+vec3(.06,.008,.004)*exp(-max(e,0.)*4.)*(1.-lid*.6);
    c=mix(c,skin,sh);
  }
  // sensor grain and a little row noise
  // added in display space (in linear light it turned the shadows into heavy noise), weighted to the midtones,
  // a fresh pattern 24 times a second like a real sensor
  vec3 o=toSRGB(max(c,0.));float lo=dot(o,vec3(.299,.587,.114));
  float g=hash(vUv*res+fract(floor(time*24.)*.618)*91.)-.5;
  o+=g*grain*(.35+1.6*lo*(1.-lo));
  o+=(hash(vec2(floor(vUv.y*res.y*.5),floor(time*24.)))-.5)*.004;
  gl_FragColor=vec4(max(o,0.),1.);
}`,
}

export function makePipeline(renderer, scene, vmScene, camera) {
  const size = renderer.getDrawingBufferSize(new T.Vector2())
  const rt = new T.WebGLRenderTarget(size.x, size.y, { type: T.HalfFloatType, samples: 0 })
  rt.depthTexture = new T.DepthTexture(size.x, size.y, T.FloatType)
  const composer = new EffectComposer(renderer, rt)
  const main = new RenderPass(scene, camera)
  const ao = new AOPass(camera)
  const vm = new RenderPass(vmScene, camera); vm.clear = false; vm.clearDepth = true
  const bloom = new UnrealBloomPass(new T.Vector2(size.x / 2, size.y / 2), .55, .7, 1.6)
  const cam = new ShaderPass(Bodycam)
  const grab = new GrabPass()
  // one bad pixel (NaN or infinity from a light right on a surface, seen in software rendering) would be smeared
  // over the whole screen by the bloom and kept alive by the ghosting feedback: zero it and cap the brightness first
  const clean = new ShaderPass({
    uniforms: { tDiffuse: { value: null } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D tDiffuse;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);if(any(isnan(c))||any(isinf(c)))c=vec4(0.,0.,0.,1.);gl_FragColor=min(c,vec4(48.));}',
  })
  composer.addPass(main); composer.addPass(ao); composer.addPass(vm); composer.addPass(clean); composer.addPass(bloom); composer.addPass(grab); composer.addPass(cam)
  const u = cam.material.uniforms
  u.tGhost.value = grab.rt.texture
  return {
    composer, u, bloom, ao, grab,
    setSize(w, h) { composer.setSize(w, h); u.res.value.set(w, h); bloom.resolution.set(w / 2, h / 2) },
    render() { composer.render() },
  }
}

// Where the faces are: each head's box in the undistorted picture, if it can be seen.
const tmp = new T.Vector3()
export function faceRects(camera, heads, out) {
  let n = 0
  for (const h of heads) {
    if (n >= MAXFACES) break
    tmp.copy(h.p).project(camera)
    if (tmp.z > 1 || tmp.z < -1) continue
    const d = camera.position.distanceTo(h.p)
    if (d > 40) continue
    const s = (h.r || .16) / (d * Math.tan(camera.fov * Math.PI / 360))
    const cx = tmp.x * .5 + .5, cy = tmp.y * .5 + .5, sx = s * .5 / camera.aspect, sy = s * .5
    if (cx + sx < 0 || cx - sx > 1 || cy + sy < 0 || cy - sy > 1) continue
    out[n++].set(cx - sx, cy - sy * 1.05, cx + sx, cy + sy * 1.1)
  }
  return n
}
