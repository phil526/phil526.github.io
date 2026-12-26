// The picture: scene and weapon are drawn into a half-float target, lamps bloom, and the last pass turns it into
// chest-camera footage: a barrel fisheye with a round, colour-fringed housing edge, exposure that hunts, sensor
// grain, a faint green-cast digital grade, blurred faces (bodycam redaction), a red wash when hit and the slump
// to grey when the wearer goes down.
import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js'

// Contact shadows: occlusion worked out from the depth of the world picture alone (no extra scene draw),
// so corners, skirting lines, the undersides of beds and the joints of stairs go dark like the clip.
class AOPass extends Pass {
  constructor(camera) {
    super(); this.camera = camera; this.samples = 10
    this.mat = new T.ShaderMaterial({
      uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, projInv: { value: new T.Matrix4() }, py: { value: 1 }, res: { value: new T.Vector2(1, 1) }, radius: { value: .85 }, strength: { value: 2.1 }, N: { value: 10 } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `uniform sampler2D tDiffuse,tDepth;uniform mat4 projInv;uniform vec2 res;uniform float py,radius,strength;uniform int N;varying vec2 vUv;
        vec3 vpos(vec2 uv){float d=texture2D(tDepth,uv).x;vec4 v=projInv*vec4(uv*2.-1.,d*2.-1.,1.);return v.xyz/v.w;}
        void main(){
          vec4 c=texture2D(tDiffuse,vUv);float d=texture2D(tDepth,vUv).x;
          if(d>=.99999){gl_FragColor=c;return;}
          vec3 P=vpos(vUv);vec3 n=normalize(cross(dFdx(P),dFdy(P)));if(dot(n,P)>0.)n=-n;
          float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          float rs=min(.12,radius*py*.5/max(.1,-P.z));float ao=0.;
          for(int i=0;i<16;i++){if(i>=N)break;
            float t=(float(i)+ign)/float(N);float a=float(i)*2.39996+ign*6.2832;
            vec2 o=vec2(cos(a),sin(a))*rs*(.15+.85*t*t);o.x*=res.y/res.x;
            vec3 v=vpos(vUv+o)-P;float vv=dot(v,v);
            ao+=max(0.,dot(v,n)*inversesqrt(vv+1e-4)-.12)*(1.-smoothstep(0.,radius*radius,vv));}
          ao=clamp(ao/float(N)*strength,0.,.8)*smoothstep(45.,12.,-P.z);
          gl_FragColor=vec4(c.rgb*(1.-ao),c.a);}`,
    })
    this.quad = new FullScreenQuad(this.mat)
  }
  setSize(w, h) { this.mat.uniforms.res.value.set(w, h) }
  render(renderer, writeBuffer, readBuffer) {
    const u = this.mat.uniforms
    u.tDiffuse.value = readBuffer.texture; u.tDepth.value = readBuffer.depthTexture
    u.projInv.value.copy(this.camera.projectionMatrixInverse); u.py.value = this.camera.projectionMatrix.elements[5]; u.N.value = this.samples
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer); this.quad.render(renderer)
  }
}

export const MAXFACES = 8
const Bodycam = {
  uniforms: {
    tDiffuse: { value: null }, res: { value: new T.Vector2(1, 1) }, time: { value: 0 }, exposure: { value: 1 },
    hurt: { value: 0 }, dead: { value: 0 }, low: { value: 0 }, k: { value: .32 }, zoom: { value: 1 }, ring: { value: .96 },
    faces: { value: Array.from({ length: MAXFACES }, () => new T.Vector4(-1, -1, -1, -1)) }, nFaces: { value: 0 },
    grain: { value: .032 }, tint: { value: new T.Vector3(1, 1, 1) }, sat: { value: .82 }, flash: { value: 0 }, nv: { value: 0 }, blind: { value: 0 },
  },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `
uniform sampler2D tDiffuse;uniform vec2 res;uniform float time,exposure,hurt,dead,low,k,zoom,ring,grain,sat,flash,nv,blind;uniform vec3 tint;
uniform vec4 faces[${MAXFACES}];uniform int nFaces;varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 toSRGB(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
vec2 lens(vec2 uv,float s){
  float a=res.x/res.y;vec2 p=(uv*2.-1.);p.x*=a;float r2=dot(p,p)/(a*a);
  float R=max(a*ring,1.28),R2=(R/a)*(R/a),z=1./(1.+k*R2+.06*R2*R2);
  p*=zoom*z*(1.+k*r2*s+.06*r2*r2*s);p.x/=a;return p*.5+.5;
}
vec2 redact(vec2 s){
  for(int i=0;i<${MAXFACES};i++){if(i>=nFaces)break;vec4 f=faces[i];
    if(s.x>f.x&&s.x<f.z&&s.y>f.y&&s.y<f.w){vec2 sz=f.zw-f.xy;float c=max(sz.x,sz.y)/5.;vec2 cell=vec2(c*res.y/res.x,c);
      return f.xy+(floor((s-f.xy)/cell)+.5)*cell;}}
  return s;
}
vec3 fetch(vec2 s){return texture2D(tDiffuse,redact(s)).rgb;}
void main(){
  float a=res.x/res.y;vec2 p=vUv*2.-1.;p.x*=a;float r=length(p);
  float R=max(a*ring,1.28);
  float edge=smoothstep(R*.55,R,r);
  float ca=.0025+.016*edge*edge;
  vec2 dir=normalize(p+1e-5);
  vec3 c;
  c.r=fetch(lens(vUv,1.)+dir*ca*.5/vec2(a,1.)).r;
  c.g=fetch(lens(vUv,1.)).g;
  c.b=fetch(lens(vUv,1.)-dir*ca*.6/vec2(a,1.)).b;
  // exposure, a touch of flare when the gun fires
  c*=exposure*(1.+flash*.35);
  vec3 raw=c;
  c=aces(c*1.05);
  // digital bodycam grade: slight green-cyan cast in the shadows, warm highs, lowered saturation
  float l=dot(c,vec3(.299,.587,.114));
  c=mix(vec3(l),c,sat*(1.-dead*.85));
  c=mix(c*vec3(.92,1.02,1.0),c*vec3(1.04,1.0,.94),smoothstep(.15,.7,l))*tint;
  c=pow(c,vec3(1.04));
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
  // flashbang: everything burns white, then the after-image fades
  c=mix(c,vec3(1.,.99,.96),clamp(blind,0.,1.));
  // round housing: dark rim with an orange/blue fringe, black outside
  float rim=smoothstep(R,R-.05,r);
  float fr=smoothstep(R-.11,R-.02,r)*rim;
  c+=fr*(vec3(.35,.16,.04)*max(0.,dir.x)+vec3(.05,.12,.3)*max(0.,-dir.x))*(.5+l);
  c*=mix(.0,1.,rim)*(1.-.55*smoothstep(R*.6,R,r));
  // sensor grain and a little row noise
  float g=hash(vUv*res+fract(time*13.1)*91.)-.5;
  c+=g*grain*(.6+.8*(1.-l));
  c+=(hash(vec2(floor(vUv.y*res.y*.5),floor(time*30.)))-.5)*.008;
  gl_FragColor=vec4(toSRGB(max(c,0.)),1.);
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
  composer.addPass(main); composer.addPass(ao); composer.addPass(vm); composer.addPass(bloom); composer.addPass(cam)
  const u = cam.material.uniforms
  return {
    composer, u, bloom, ao,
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
