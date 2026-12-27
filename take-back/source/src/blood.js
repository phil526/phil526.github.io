// The look of blood: the spray of droplets and mist when a round lands, the spatter atlas for walls and floors,
// pools that spread out over the floor with a wet sheen and dry darker from the edge, blood soaking into
// clothing round each wound (worked out on the body's own skin, so it bends with him), torn stumps, and blood
// on the bodycam lens for close kills.
//
// Reference notes (what this aims at): a gunshot throws thousands of tiny drops, nearly all under a millimetre,
// so it reads as a fine mist and speckle with only a few big drops, thinning out with distance; the puff lasts
// a tenth of a second or two. Fresh blood is a deep, glossy red, near black where it is thick; it soaks into
// cloth as a dark wet patch that spreads and runs downwards; pools spread slowly, merge, and dry from the rim
// inward to a dull brown-black.
import * as T from 'three'

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const rnd = (a, b) => a + Math.random() * (b - a)

// ------------------------------------------------------------------------------------------------ noise (GLSL)
export const NOISE = `
float bH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bH(i),bH(i+vec2(1,0)),f.x),mix(bH(i+vec2(0,1)),bH(i+vec2(1,1)),f.x),f.y);}
float bF(vec2 p){return bN(p)*.5+bN(p*2.03+1.7)*.25+bN(p*4.11+5.3)*.125+bN(p*8.17+9.1)*.0625;}
float bH3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float bN3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(bH3(i),bH3(i+vec3(1,0,0)),f.x),mix(bH3(i+vec3(0,1,0)),bH3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(bH3(i+vec3(0,0,1)),bH3(i+vec3(1,0,1)),f.x),mix(bH3(i+vec3(0,1,1)),bH3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`

// ------------------------------------------------------------------------------------------------ the spray
// One point cloud for every droplet in flight. Fine ones are the mist and speckle (they slow fast in the air and
// fade); heavy ones fly on, fall and leave a mark where they land.
export class Spray {
  constructor(scene, N = 2400) {
    this.N = N; this.n = 0
    this.p = new Float32Array(N * 3); this.v = new Float32Array(N * 3); this.age = new Float32Array(N); this.life = new Float32Array(N)
    this.size = new Float32Array(N); this.drag = new Float32Array(N); this.heavy = new Uint8Array(N); this.shade = new Float32Array(N)
    const g = new T.BufferGeometry()
    this.aPos = new T.BufferAttribute(new Float32Array(N * 3), 3).setUsage(T.DynamicDrawUsage)
    this.aSize = new T.BufferAttribute(new Float32Array(N), 1).setUsage(T.DynamicDrawUsage)
    this.aAlpha = new T.BufferAttribute(new Float32Array(N), 1).setUsage(T.DynamicDrawUsage)
    this.aShade = new T.BufferAttribute(new Float32Array(N), 1).setUsage(T.DynamicDrawUsage)
    g.setAttribute('position', this.aPos); g.setAttribute('aSize', this.aSize); g.setAttribute('aAlpha', this.aAlpha); g.setAttribute('aShade', this.aShade)
    g.setDrawRange(0, 0)
    this.mat = new T.ShaderMaterial({
      uniforms: { scale: { value: 400 }, col: { value: new T.Color(.14, .011, .007) }, lum: { value: 1 }, fogColor: { value: new T.Color() }, fogDensity: { value: 0 } },
      transparent: true, depthWrite: false,
      vertexShader: `attribute float aSize,aAlpha,aShade;uniform float scale;varying float vA,vS,vD;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
          float px=aSize*scale/max(.05,-mv.z);gl_PointSize=clamp(px,1.,48.);
          // a drop smaller than a pixel still shows, only fainter
          vA=aAlpha*clamp(px*px,0.,1.);vS=aShade;vD=-mv.z;}`,
      fragmentShader: `uniform vec3 col,fogColor;uniform float lum,fogDensity;varying float vA,vS,vD;
        void main(){vec2 c=gl_PointCoord*2.-1.;float r=dot(c,c);if(r>1.)discard;
          // a lit bead: brighter towards the top, a dark rim
          float lit=.75+.5*(.5-gl_PointCoord.y)-r*.35;
          vec3 o=col*vS*lit*lum;
          float f=1.-exp(-fogDensity*fogDensity*vD*vD);
          gl_FragColor=vec4(mix(o,fogColor,f),vA*(1.-r*r*.6));}`,
    })
    this.pts = new T.Points(g, this.mat); this.pts.frustumCulled = false; this.pts.renderOrder = 6
    scene.add(this.pts)
    // each drop also drawn as a short streak along its motion (what a camera shutter sees of a fast drop)
    const lg = new T.BufferGeometry()
    this.lPos = new T.BufferAttribute(new Float32Array(N * 6), 3).setUsage(T.DynamicDrawUsage)
    this.lA = new T.BufferAttribute(new Float32Array(N * 2), 1).setUsage(T.DynamicDrawUsage)
    lg.setAttribute('position', this.lPos); lg.setAttribute('aAlpha', this.lA); lg.setDrawRange(0, 0)
    this.lmat = new T.ShaderMaterial({
      uniforms: this.mat.uniforms, transparent: true, depthWrite: false,
      vertexShader: `attribute float aAlpha;varying float vA,vD;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vA=aAlpha;vD=-mv.z;}`,
      fragmentShader: `uniform vec3 col,fogColor;uniform float lum,fogDensity;varying float vA,vD;void main(){float f=1.-exp(-fogDensity*fogDensity*vD*vD);gl_FragColor=vec4(mix(col*lum*.8,fogColor,f),vA);}`,
    })
    this.lines = new T.LineSegments(lg, this.lmat); this.lines.frustumCulled = false; this.lines.renderOrder = 6
    scene.add(this.lines)
  }
  // add one droplet: p position, v velocity, size in metres, life seconds, drag per second, heavy leaves a mark
  add(p, v, size, life, drag, heavy = false, shade = 1) {
    let i = this.n
    if (i >= this.N) { i = Math.random() * this.N | 0 } else this.n++
    this.p[i * 3] = p.x; this.p[i * 3 + 1] = p.y; this.p[i * 3 + 2] = p.z
    this.v[i * 3] = v.x; this.v[i * 3 + 1] = v.y; this.v[i * 3 + 2] = v.z
    this.age[i] = 0; this.life[i] = life; this.size[i] = size; this.drag[i] = drag; this.heavy[i] = heavy ? 1 : 0; this.shade[i] = shade
  }
  // a cone of droplets: dir (unit), spread (radians), count, speed range, size range
  cone(p, dir, spread, count, s0, s1, z0, z1, life, drag, heavy = false, shade = 1) {
    const u = Math.abs(dir.y) < .9 ? V(0, 1, 0).cross(dir).normalize() : V(1, 0, 0).cross(dir).normalize(), w = dir.clone().cross(u)
    for (let k = 0; k < count; k++) {
      const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * Math.tan(spread)
      const d = dir.clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(w, Math.sin(a) * r).normalize()
      // most drops are tiny (the size spread is skewed hard towards the small end)
      const t = Math.pow(Math.random(), 2.2)
      this.add(p, d.multiplyScalar(rnd(s0, s1) * (1.15 - t * .5)), z0 + (z1 - z0) * t, life * rnd(.6, 1.2), drag * (1.3 - t * .6), heavy, shade * rnd(.75, 1.15))
    }
  }
  // returns the heavy drops that hit something this frame: [{ p, v }]
  update(dt, world, camera, fog) {
    const hits = [], P = this.p, Vv = this.v
    for (let i = 0; i < this.n; i++) {
      this.age[i] += dt
      if (this.age[i] >= this.life[i]) {
        // swap the last one into this slot
        const j = --this.n
        if (j !== i) { for (let k = 0; k < 3; k++) { P[i * 3 + k] = P[j * 3 + k]; Vv[i * 3 + k] = Vv[j * 3 + k] } this.age[i] = this.age[j]; this.life[i] = this.life[j]; this.size[i] = this.size[j]; this.drag[i] = this.drag[j]; this.heavy[i] = this.heavy[j]; this.shade[i] = this.shade[j] }
        i--; continue
      }
      const k = Math.exp(-this.drag[i] * dt)
      Vv[i * 3] *= k; Vv[i * 3 + 2] *= k; Vv[i * 3 + 1] = Vv[i * 3 + 1] * k - 9.8 * dt * (this.heavy[i] ? 1 : .6)
      const nx = P[i * 3] + Vv[i * 3] * dt, ny = P[i * 3 + 1] + Vv[i * 3 + 1] * dt, nz = P[i * 3 + 2] + Vv[i * 3 + 2] * dt
      if (this.heavy[i]) {
        _p.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); _d.set(nx, ny, nz).sub(_p); const L = _d.length()
        const h = L > 1e-5 ? world.visRay(_p, _d.divideScalar(L), L + .01) : null
        if (h) { hits.push({ p: _p.clone().addScaledVector(_d, h.t), n: h.n.clone(), v: V(Vv[i * 3], Vv[i * 3 + 1], Vv[i * 3 + 2]), s: this.size[i] }); this.age[i] = this.life[i]; continue }
      }
      P[i * 3] = nx; P[i * 3 + 1] = ny; P[i * 3 + 2] = nz
    }
    // to the GPU
    const ap = this.aPos.array, as = this.aSize.array, aa = this.aAlpha.array, ah = this.aShade.array
    for (let i = 0; i < this.n; i++) {
      ap[i * 3] = P[i * 3]; ap[i * 3 + 1] = P[i * 3 + 1]; ap[i * 3 + 2] = P[i * 3 + 2]
      const f = this.age[i] / this.life[i]
      as[i] = this.size[i]; aa[i] = this.heavy[i] ? 1 - f * f * f : (1 - f) * (1 - f); ah[i] = this.shade[i]
    }
    this.aPos.needsUpdate = this.aSize.needsUpdate = this.aAlpha.needsUpdate = this.aShade.needsUpdate = true
    this.pts.geometry.setDrawRange(0, this.n)
    const lp = this.lPos.array, la = this.lA.array, sh = .013
    for (let i = 0; i < this.n; i++) {
      const sp2 = Vv[i * 3] * Vv[i * 3] + Vv[i * 3 + 1] * Vv[i * 3 + 1] + Vv[i * 3 + 2] * Vv[i * 3 + 2], a = sp2 > 4 ? aa[i] * Math.min(1, (sp2 - 4) / 12) * .85 : 0
      lp[i * 6] = P[i * 3]; lp[i * 6 + 1] = P[i * 3 + 1]; lp[i * 6 + 2] = P[i * 3 + 2]
      lp[i * 6 + 3] = P[i * 3] - Vv[i * 3] * sh; lp[i * 6 + 4] = P[i * 3 + 1] - Vv[i * 3 + 1] * sh; lp[i * 6 + 5] = P[i * 3 + 2] - Vv[i * 3 + 2] * sh
      la[i * 2] = a; la[i * 2 + 1] = a * .15
    }
    this.lPos.needsUpdate = this.lA.needsUpdate = true
    this.lines.geometry.setDrawRange(0, this.n * 2)
    // pixels per metre at 1 m
    if (camera) this.mat.uniforms.scale.value = (innerHeight * Math.min(2, devicePixelRatio || 1)) * .5 / Math.tan(camera.fov * Math.PI / 360)
    if (fog) { this.mat.uniforms.fogColor.value.copy(fog.color); this.mat.uniforms.fogDensity.value = fog.density || 0 }
    return hits
  }
  reset() { this.n = 0; this.pts.geometry.setDrawRange(0, 0); this.lines.geometry.setDrawRange(0, 0) }
}
const _p = V(), _d = V()

// ------------------------------------------------------------------------------------------------ mist puff
let _mist
export function mistTex() {
  if (_mist) return _mist
  const S = 128, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d')
  // a dense core breaking up into wisps and specks at the edge
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * 6.283, d = Math.pow(Math.random(), .8) * S * .32, gx = S / 2 + Math.cos(a) * d, gy = S / 2 + Math.sin(a) * d
    const r = S * (.05 + Math.random() * .12) * (1 - d / (S * .45)), gr = x.createRadialGradient(gx, gy, 0, gx, gy, Math.max(2, r))
    gr.addColorStop(0, `rgba(255,255,255,${.18 + Math.random() * .22})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, S, S)
  }
  for (let i = 0; i < 90; i++) { const a = Math.random() * 6.283, d = S * (.18 + Math.random() * .3); x.fillStyle = `rgba(255,255,255,${.3 + Math.random() * .5})`; x.beginPath(); x.arc(S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d, .6 + Math.random() * 1.6, 0, 7); x.fill() }
  _mist = new T.CanvasTexture(c); return _mist
}

// ------------------------------------------------------------------------------------------------ spatter atlas
// 4 cells of 512: 0 back-spatter thrown one way, 1 runs (drips running down a wall), 2 drops that fell on a
// floor, 3 smear. Painted as fine speckle with a few big drops, as real gunshot spatter is.
let _tex
export function spatterTex() {
  if (_tex) return _tex
  const W = 2048, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d')
  const red = a => `rgba(${38 + Math.random() * 30 | 0},${2 + Math.random() * 3 | 0},${2 + Math.random() * 3 | 0},${a})`
  const drop = (x, y, r, ang, stretch, a) => {
    g.fillStyle = red(a); g.beginPath(); g.ellipse(x, y, r * stretch, r, ang, 0, 7); g.fill()
    // a tail on stretched drops (the direction it travelled)
    if (stretch > 1.6) { g.beginPath(); g.ellipse(x + Math.cos(ang) * r * stretch * 1.4, y + Math.sin(ang) * r * stretch * 1.4, r * .35, r * .25, ang, 0, 7); g.fill() }
  }
  // 0: cone of spatter, source on the left middle, thrown to the right
  {
    const ox = 40, oy = 256
    for (let i = 0; i < 2600; i++) {
      const t = Math.pow(Math.random(), .9), ang = (Math.random() - .5) * (.5 + 1.1 * Math.random()), dist = 20 + t * 440
      const x = ox + Math.cos(ang) * dist, y = oy + Math.sin(ang) * dist * 1.1
      const big = Math.random() < .02, r = big ? 3 + Math.random() * 6 * (1 - t) : .5 + Math.random() * 1.6 * (1 - t * .7)
      drop(x, y, r, ang, 1 + t * 2.2 * Math.random(), .45 + Math.random() * .5)
    }
    // the dense heart near the wound side
    for (let i = 0; i < 60; i++) drop(ox + 10 + Math.random() * 60, oy + (Math.random() - .5) * 50, 3 + Math.random() * 9, 0, 1 + Math.random(), .85)
  }
  // 1: runs down a wall, from a stain at the top
  {
    const ox = 512 + 256
    for (let i = 0; i < 40; i++) drop(ox + (Math.random() - .5) * 120, 60 + (Math.random() - .5) * 40, 4 + Math.random() * 12, 0, 1.3, .8)
    for (let i = 0; i < 9; i++) {
      const x0 = ox + (Math.random() - .5) * 110, w = 2 + Math.random() * 4, L = 120 + Math.random() * 300
      g.fillStyle = red(.85); g.beginPath(); g.moveTo(x0 - w, 60); g.lineTo(x0 + w, 60)
      let x = x0; for (let y = 60; y < 60 + L; y += 8) { x += (Math.random() - .5) * 1.4; g.lineTo(x + w * (1 - (y - 60) / L * .4), y) }
      for (let y = 60 + L; y > 60; y -= 8) g.lineTo(x0 - w * (1 - (y - 60) / L * .4), y); g.fill()
      g.beginPath(); g.ellipse(x, 60 + L, w * 1.5, w * 2.2, 0, 0, 7); g.fill()
    }
  }
  // 2: drops that fell on a floor: round, with a few with crowns of spines, satellites round them
  {
    const ox = 1024 + 256, oy = 256
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * 6.283, d = Math.pow(Math.random(), .6) * 210, x = ox + Math.cos(a) * d, y = oy + Math.sin(a) * d, r = 3 + Math.random() * 11 * (1 - d / 260)
      drop(x, y, r, 0, 1, .8 + Math.random() * .2)
      if (r > 8) for (let s = 0; s < 10; s++) { const b = Math.random() * 6.283; drop(x + Math.cos(b) * r * 1.25, y + Math.sin(b) * r * 1.25, r * .22, b, 2, .8) }
      for (let s = 0; s < 6; s++) { const b = Math.random() * 6.283, dd = r * (1.6 + Math.random() * 2); drop(x + Math.cos(b) * dd, y + Math.sin(b) * dd, .6 + Math.random() * 1.4, b, 1.3, .7) }
    }
  }
  // 3: a smear, wiped across (drag mark)
  {
    const ox = 1536 + 256
    for (let i = 0; i < 900; i++) { const y = 100 + Math.random() * 320, x = ox + (Math.random() - .5) * 150 * (1 - Math.abs(y - 260) / 260); g.fillStyle = red(.06 + Math.random() * .2); g.fillRect(x, y, 1 + Math.random() * 3, 10 + Math.random() * 60) }
    for (let i = 0; i < 14; i++) { const x = ox + (Math.random() - .5) * 120; g.fillStyle = red(.5); g.fillRect(x, 120 + Math.random() * 40, 1.5 + Math.random() * 2, 120 + Math.random() * 200) }
  }
  _tex = new T.CanvasTexture(c); _tex.colorSpace = T.SRGBColorSpace; _tex.anisotropy = 8
  return _tex
}

// ------------------------------------------------------------------------------------------------ pools
// An instanced quad per pool. The shape is worked out in the shader: a noisy edge that creeps outwards as it
// grows (so it spreads like a liquid, finding its way, rather than scaling up), a thin bright rim and a thick
// near-black middle, glossy while wet, and dull brown from the rim inwards as it dries.
export function poolMaterial() {
  const m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: .06, metalness: 0, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, envMapIntensity: .1 })
  m.customProgramCacheKey = () => 'tb-pool'
  m.userData.sky = { value: new T.Color(.5, .5, .5) }
  m.onBeforeCompile = s => {
    s.uniforms.skyCol = m.userData.sky
    s.vertexShader = 'attribute vec3 aPool;\nvarying vec3 vPool;varying vec2 vQ;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvPool=aPool;vQ=uv*2.-1.;')
    s.fragmentShader = 'varying vec3 vPool;varying vec2 vQ;uniform vec3 skyCol;\n' + NOISE + s.fragmentShader
      .replace('#include <map_fragment>', `
        // vPool: x = how far it has spread (0-1), y = seed, z = how dry (0-1)
        vec2 q=vQ;float sd=vPool.y*37.;
        float n=bF(q*1.6+sd)+bF(q*4.2+sd*1.7)*.35;
        // two side lobes where more ran out, blended into the main pool (no pool is one round puddle)
        vec2 o1=vec2(sin(sd),cos(sd*1.3))*.22,o2=vec2(cos(sd*2.1),sin(sd*.7))*.25;
        float r0=length(q),r1=length(q-o1)*1.35,r2=length(q-o2)*1.6;
        float h1=clamp(.5+.5*(r1-r0)/.14,0.,1.),rm=mix(r1,r0,h1)-.14*h1*(1.-h1);
        float h2=clamp(.5+.5*(r2-rm)/.12,0.,1.);rm=mix(r2,rm,h2)-.12*h2*(1.-h2);
        float r=rm*max(.86,1.+(n-.66)*.85);
        float edge=vPool.x;
        float a=smoothstep(edge,edge-.035,r);
        if(a<.01)discard;
        float thick=smoothstep(0.,.3,edge-r);
        float dry=clamp(vPool.z*(1.4-thick*.9),0.,1.);
        vec3 fresh=mix(vec3(.014,.0008,.0007),vec3(.0028,.00012,.0001),thick);
        vec3 old=mix(vec3(.02,.006,.004),vec3(.008,.0025,.0018),thick);
        diffuseColor.rgb=mix(fresh,old,dry);
        diffuseColor.a*=a*mix(.9,1.,smoothstep(0.,.05,edge-r));
      `)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.05,.55,dry)+(1.-thick)*.08;')
      // a torch or lamp glints off it, but a tight light on near-mirror blood must not bloom into a white disc
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(.05));')
      // wet: the sky (or the room's light) mirrored in it, strongest at a low angle, broken up a little by the
      // surface; this is what makes a pool read as liquid rather than paint
      .replace('#include <opaque_fragment>', `{vec3 vd=normalize(vViewPosition);float fr=min(.2,.03+.97*pow(1.-clamp(dot(normal,vd),0.,1.),5.));
        float rip=.85+.3*bN(vQ*18.+vPool.y*9.);
        outgoingLight+=skyCol*vec3(1.,.62,.58)*fr*rip*(1.-dry)*smoothstep(0.,.08,thick+.02)*.9;}
        #include <opaque_fragment>`)
  }
  return m
}

// ------------------------------------------------------------------------------------------------ soaking in
// Each wound keeps a spot on the body's own (unposed) surface. The skin shader darkens and wets the cloth round
// it, a patch that grows for a few seconds and runs further downwards than up, with a dark hole in the middle.
export const MAXW = 8
export function soakMaterial(base) {
  const m = base.clone()
  const U = { wounds: { value: Array.from({ length: MAXW }, () => new T.Vector4(0, 0, 0, 0)) }, wdir: { value: Array.from({ length: MAXW }, () => new T.Vector3(0, -1, 0)) }, wn: { value: 0 }, gs: { value: 1 } }
  const prev = base.onBeforeCompile, key = base.customProgramCacheKey?.() || 'std'
  m.customProgramCacheKey = () => key + '-soak'
  m.onBeforeCompile = (s, r) => {
    prev?.call(base, s, r)
    Object.assign(s.uniforms, U)
    s.vertexShader = 'varying vec3 vBind;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind=position;')
    s.fragmentShader = `varying vec3 vBind;uniform vec4 wounds[${MAXW}];uniform vec3 wdir[${MAXW}];uniform int wn;uniform float gs;\n` + NOISE + s.fragmentShader
      .replace('#include <normal_fragment_begin>', `
        float soak=0.,hole=0.,core=0.;
        for(int i=0;i<${MAXW};i++){if(i>=wn)break;vec4 w=wounds[i];
          vec3 d=vBind-w.xyz,wd=wdir[i];float dn=dot(d,wd);vec3 lat=d-dn*wd;
          // runs down further than it creeps up or sideways
          float dist=length(lat)+max(dn,0.)*.38+max(-dn,0.)*1.25;
          float ns=(bN3(vBind/gs*38.)-.5)*.5+(bN3(vBind/gs*110.)-.5)*.22;
          float u=dist/max(w.w,1e-5)+ns;
          soak=max(soak,smoothstep(1.,.55,u));core=max(core,smoothstep(.55,.1,u));
          hole=max(hole,smoothstep(.016*gs,.006*gs,length(d)));}
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.2,.032,.027)+vec3(.014,.0005,.0004),soak*.96);
        diffuseColor.rgb*=1.-core*.55;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.0005,.0004),hole);
        roughnessFactor=mix(roughnessFactor,.2,soak*.85);
        #include <normal_fragment_begin>`)
  }
  m.userData.soak = U
  return m
}

// ------------------------------------------------------------------------------------------------ torn stumps
// a ragged cap of flesh: a squashed, lumpy dome, red with darker clots, with a frayed ring of cloth round it
let _cap
export function stumpParts() {
  if (_cap) return _cap
  const g = new T.IcosahedronGeometry(1, 3), p = g.attributes.position, col = new Float32Array(p.count * 3), v = V()
  const h = (x, y, z) => { const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return s - Math.floor(s) }
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    const n = h(Math.round(v.x * 4), Math.round(v.y * 4), Math.round(v.z * 4)) * .35 + h(Math.round(v.x * 9), Math.round(v.y * 9), Math.round(v.z * 9)) * .2
    v.multiplyScalar(.8 + n); v.y *= v.y > 0 ? .55 : .9
    p.setXYZ(i, v.x, v.y, v.z)
    const k = h(v.x * 7, v.y * 7, v.z * 7), dark = k < .35
    col[i * 3] = dark ? .045 : .13 + k * .08; col[i * 3 + 1] = dark ? .002 : .008 + k * .01; col[i * 3 + 2] = dark ? .002 : .008
  }
  g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals()
  const flesh = new T.MeshStandardMaterial({ vertexColors: true, roughness: .28, metalness: 0, envMapIntensity: 1.6 })
  // frayed cloth: a ring with a torn lower edge
  const rg = new T.CylinderGeometry(1.05, 1.15, .7, 18, 3, true), rp = rg.attributes.position
  for (let i = 0; i < rp.count; i++) { v.fromBufferAttribute(rp, i); if (v.y < 0) { v.y -= h(v.x * 5, 0, v.z * 5) * .7; v.x *= .92 + h(v.z, v.x, 1) * .2; v.z *= .92 + h(v.x, v.z, 2) * .2 } rp.setXYZ(i, v.x, v.y, v.z) }
  rg.computeVertexNormals()
  const cloth = new T.MeshStandardMaterial({ color: 0x3a1a10, roughness: .8, side: T.DoubleSide })
  // the muscle face: fibres running across it, white sinew and darker clots (a canvas texture over the vertex colours)
  { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')
    x.fillStyle = '#b8b0b0'; x.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 900; i++) { const y = Math.random() * 256, l = 20 + Math.random() * 80, xx = Math.random() * 256, b = 120 + Math.random() * 135 | 0
      x.strokeStyle = `rgba(${b},${b * .7 | 0},${b * .7 | 0},.5)`; x.lineWidth = .6 + Math.random() * 1.6; x.beginPath(); x.moveTo(xx, y); x.quadraticCurveTo(xx + l / 2, y + (Math.random() - .5) * 10, xx + l, y + (Math.random() - .5) * 6); x.stroke() }
    for (let i = 0; i < 14; i++) { x.strokeStyle = 'rgba(255,245,230,.55)'; x.lineWidth = 1 + Math.random() * 2; x.beginPath(); const y = Math.random() * 256; x.moveTo(0, y); x.bezierCurveTo(80, y + (Math.random() - .5) * 60, 170, y + (Math.random() - .5) * 60, 256, y + (Math.random() - .5) * 30); x.stroke() }
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(30,0,0,${.3 + Math.random() * .5})`; x.beginPath(); x.ellipse(Math.random() * 256, Math.random() * 256, 3 + Math.random() * 14, 2 + Math.random() * 8, Math.random() * 3, 0, 7); x.fill() }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; flesh.map = t }
  // the bone: a jagged broken end, with the dark marrow showing in the break
  const bone = new T.CylinderGeometry(.22, .26, 1, 10, 3); bone.translate(0, .5, 0)
  { const bp = bone.attributes.position; for (let i = 0; i < bp.count; i++) { v.fromBufferAttribute(bp, i); if (v.y > .99) { v.y += (h(v.x * 9, v.z * 9, 3) - .5) * .5 } bp.setXYZ(i, v.x, v.y, v.z) } bone.computeVertexNormals() }
  const boneMat = new T.MeshStandardMaterial({ color: 0xb8a68a, roughness: .55 })
  const marrow = new T.CircleGeometry(.17, 10); marrow.rotateX(-Math.PI / 2)
  const marrowMat = new T.MeshStandardMaterial({ color: 0x3a0806, roughness: .3 })
  // the layer of skin and yellow fat round the edge of the cut, between the cloth and the muscle
  const fat = new T.TorusGeometry(.93, .13, 6, 22); fat.rotateX(Math.PI / 2)
  { const fp = fat.attributes.position; for (let i = 0; i < fp.count; i++) { v.fromBufferAttribute(fp, i); const k = 1 + (h(v.x * 6, v.z * 6, 5) - .5) * .18; v.x *= k; v.z *= k; v.y += (h(v.z * 7, v.x * 7, 6) - .5) * .12; fp.setXYZ(i, v.x, v.y, v.z) } fat.computeVertexNormals() }
  const fatMat = new T.MeshStandardMaterial({ color: 0xc89a6a, roughness: .5 })
  // torn shreds of skin and muscle hanging off the rim
  const shred = new T.PlaneGeometry(.22, 1, 1, 4); shred.translate(0, .5, 0)
  { const sp = shred.attributes.position; for (let i = 0; i < sp.count; i++) { v.fromBufferAttribute(sp, i); const t = v.y; v.x *= 1 - t * .75; v.z = t * t * .45; sp.setXYZ(i, v.x, v.y, v.z) } shred.computeVertexNormals() }
  const shredMat = new T.MeshStandardMaterial({ color: 0x5a0a06, roughness: .35, side: T.DoubleSide })
  _cap = { g, flesh, rg, cloth, bone, boneMat, marrow, marrowMat, fat, fatMat, shred, shredMat }
  return _cap
}
// a stump mesh group sized for the limb (r = limb radius in metres), cap facing +y
export function makeStump(r) {
  const S = stumpParts(), grp = new T.Group()
  const cap = new T.Mesh(S.g, S.flesh); cap.scale.setScalar(r); grp.add(cap)
  const ring = new T.Mesh(S.rg, S.cloth); ring.scale.set(r, r, r); ring.position.y = -r * .25; grp.add(ring)
  const bn = new T.Mesh(S.bone, S.boneMat); bn.scale.set(r * .42, r * .55, r * .42); bn.position.y = -r * .05; grp.add(bn)
  const mw = new T.Mesh(S.marrow, S.marrowMat); mw.scale.set(r * .42, 1, r * .42); mw.position.y = r * .5; grp.add(mw)
  const ft = new T.Mesh(S.fat, S.fatMat); ft.scale.setScalar(r); ft.position.y = r * .08; grp.add(ft)
  for (let i = 0, n = 3 + (Math.random() * 3 | 0); i < n; i++) {
    const a = Math.random() * 6.283, sh = new T.Mesh(S.shred, S.shredMat); sh.scale.set(r * (.8 + Math.random() * .8), r * (.35 + Math.random() * .6), r)
    sh.position.set(Math.cos(a) * r * .9, -r * .1, Math.sin(a) * r * .9); sh.rotation.set(0, -a + Math.PI / 2, 0); sh.rotateX(.15 + Math.random() * .5); grp.add(sh) }   // flared out past the cut
  grp.traverse(o => { if (o.isMesh) o.castShadow = true })
  return grp
}
