// The crowd: 29 MakeHuman clubbers (tools/make_clubbers.py), drawn with instanced GPU skinning.
// Each body is one InstancedMesh; the bone matrices for every clip live in a float texture and every person
// samples their own clip, blended between two clips while they change mood, locked to the master deck's beat.
import * as THREE from 'three';

export const CLIP = { idle: 0, groove: 1, bounce: 2, hands: 3, sway: 4, shuffle: 5, point: 6 };
// Philip's mix (27 Dec): about 60% Black, 20% white, 5% Asian, 15% mixed and other backgrounds; 60% women.
const MIX = { black: 0.60, white: 0.20, asian: 0.05, mixed: 0.15 };
const WOMEN = 0.60;

const LOOK = /* glsl */`
  // the per-person look: skin stays as built; white garments become one of a few night-out colours (a quarter stay
  // white); every other colour is hue-shifted and dimmed a little, so outfits never repeat exactly
  vec3 look(vec3 col, vec2 lk, inout float skin, bool given) {
    float lum = dot(col, vec3(0.3, 0.59, 0.11));
    vec3 sat = col - lum;
    float warm = (col.r - col.b) / max(col.r, 1e-3);
    if (!given) skin = step(col.b, col.g) * step(col.g, col.r) * smoothstep(0.1, 0.22, warm) * (1.0 - smoothstep(0.75, 0.9, warm)) * step(0.004, lum);
    float pick = fract(lk.x * 13.71 + 0.37);
    vec3 tint = pick < 0.25 ? col : pick < 0.45 ? vec3(0.012) : pick < 0.58 ? vec3(0.03, 0.035, 0.06) : pick < 0.68 ? vec3(0.13, 0.012, 0.025)
              : pick < 0.78 ? vec3(0.05, 0.055, 0.025) : pick < 0.88 ? vec3(0.32, 0.2, 0.1) : vec3(0.5, 0.42, 0.04);
    float white = smoothstep(0.3, 0.55, lum) * (1.0 - smoothstep(0.03, 0.1, length(sat))) * (1.0 - skin);
    col = mix(col, tint, white);
    lum = dot(col, vec3(0.3, 0.59, 0.11)); sat = col - lum;
    float h = lk.x * (1.0 - skin);
    vec3 rot = sat * cos(h) + cross(vec3(0.577), sat) * sin(h) + vec3(0.577) * dot(vec3(0.577), sat) * (1.0 - cos(h));
    return max(vec3(0.0), (lum + rot) * mix(lk.y * 0.8, 1.0, skin));
  }`;

const VS = /* glsl */`
  precision highp float;
  precision highp sampler2D;
  uniform sampler2D uBones; uniform float uFrames, uBeat, uTime, uClips, uBounce;
  attribute vec4 skinIndex; attribute vec4 skinWeight; attribute vec3 color;
  attribute vec4 iPose;   // x, z, yaw, scale
  attribute float iLift;  // standing height (balcony), metres
  attribute vec4 iAnim;   // clipA, clipB, blend, phase (beats)
  attribute vec4 iLook;   // tint hue shift, brightness, fade (0..1), mirror (+1 / -1)
  varying vec3 vCol; varying vec3 vN; varying vec3 vW; varying float vFade; varying float vH; varying float vSkin;
  #ifdef HAS_MAP
  varying vec2 vUv; varying vec2 vLook; attribute float aSkin;
  #endif
  ${LOOK}
  mat4 bone(float clip, float frame, float b) {
    float y = clip * uFrames + frame + 0.5;
    float x = b * 3.0;
    vec4 r0 = texture2D(uBones, vec2((x + 0.5) / 66.0, y / (uFrames * uClips)));
    vec4 r1 = texture2D(uBones, vec2((x + 1.5) / 66.0, y / (uFrames * uClips)));
    vec4 r2 = texture2D(uBones, vec2((x + 2.5) / 66.0, y / (uFrames * uClips)));
    return mat4(vec4(r0.x, r1.x, r2.x, 0.0), vec4(r0.y, r1.y, r2.y, 0.0), vec4(r0.z, r1.z, r2.z, 0.0), vec4(r0.w, r1.w, r2.w, 1.0));
  }
  mat4 skin(float clip, float f0, float f1, float t) {
    mat4 m = mat4(0.0);
    for (int i = 0; i < 4; i++) {
      float w = skinWeight[i]; if (w <= 0.0) continue;
      float b = skinIndex[i];
      m += w * ((1.0 - t) * bone(clip, f0, b) + t * bone(clip, f1, b));
    }
    return m;
  }
  void main() {
    float beats = uBeat + iAnim.w;
    float fr = fract(beats / 4.0) * uFrames;
    float f0 = floor(fr), t = fr - f0, f1 = mod(f0 + 1.0, uFrames);
    mat4 M = skin(iAnim.x, f0, f1, t);
    if (iAnim.z > 0.001) M = M * (1.0 - iAnim.z) + skin(iAnim.y, f0, f1, t) * iAnim.z;
    vec3 p = (M * vec4(position, 1.0)).xyz;
    vec3 n = mat3(M) * normal;
    p.x *= iLook.w; n.x *= iLook.w;
    p *= iPose.w;
    float c = cos(iPose.z), s = sin(iPose.z);
    p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
    n = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
    // knees give on every kick: a small dip on the beat, bigger when the room is going, never the same for two people
    float bh = fract(sin(iPose.x * 12.9898 + iPose.y * 78.233) * 43758.5453);
    float kb = fract(beats); float dip = -uBounce * (0.012 + 0.028 * bh) * exp(-kb * 6.0) * smoothstep(0.0, 0.04, kb) ;
    vec3 w = p + vec3(iPose.x, iLift + dip * smoothstep(0.3, 1.2, position.y) * iPose.w, iPose.y);
    vW = w; vN = normalize(n); vH = position.y;
    // vertex colours are sRGB bytes -> linear, with a per-person tint so outfits never repeat exactly
    vec3 col = pow(color, vec3(2.2));
    float skin = 0.0;
    #ifdef HAS_MAP
    skin = aSkin;
    vCol = look(col, iLook.xy, skin, true);
    #else
    vCol = look(col, iLook.xy, skin, false);
    #endif
    #ifdef HAS_MAP
    vUv = uv; vLook = iLook.xy;
    #endif
    vSkin = skin;
    vFade = iLook.z;
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  }`;

const FS = /* glsl */`
  precision highp float;
  uniform vec3 uWash, uKey, uRim, uRimDir, uFog; uniform float uFogNear, uFogFar, uStrobe, uExposure;
  uniform vec4 uSpots[8]; uniform vec3 uSpotCol[8]; uniform vec3 uCam;
  uniform vec4 uBall; uniform float uBallRot;
  varying vec3 vCol; varying vec3 vN; varying vec3 vW; varying float vFade; varying float vH; varying float vSkin;
  #ifdef HAS_MAP
  uniform sampler2D uMap; varying vec2 vUv; varying vec2 vLook;
  #endif
  ${LOOK}
  float bayer(vec2 p) { vec2 q = mod(floor(p), 4.0); return mod(q.x * 2.0 + q.y * 3.0 + q.x * q.y * 5.0, 16.0) / 16.0; }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    if (vFade < 0.999 && bayer(gl_FragCoord.xy) > vFade) discard;
    vec3 N = normalize(vN); vec3 V = normalize(uCam - vW);
    if (dot(N, V) < -0.2) N = -N;
    float dist = length(uCam - vW);
    vec3 L = vec3(0.0), S = vec3(0.0);
    // soft wash from the room, darker towards the feet
    L += uWash * (0.55 + 0.45 * N.y) * (0.35 + 0.65 * smoothstep(0.0, 1.6, vH));
    // booth spill: only the first rows catch it
    vec3 Lk = normalize(uCam - vW + vec3(0.0, 1.2, 0.0));
    float near = 1.0 / (1.0 + 0.05 * dist * dist);
    float kd = max(0.0, dot(N, Lk)); L += uKey * kd * kd * (0.5 + 1.4 * near);   // squared: shape on faces, not a flat flash
    // rim light from the rig behind and above: the classic club silhouette
    vec3 Lr = normalize(uRimDir);
    float rim = pow(1.0 - max(0.0, dot(N, V)), 2.4);
    L += uRim * (max(0.0, dot(N, Lr)) * 0.6 + rim * smoothstep(-0.2, 0.6, N.y + 0.3) * 1.1);
    // pools of light on the floor (moving-head spots) light whoever stands in them, mostly from above
    for (int i = 0; i < 8; i++) {
      vec4 s = uSpots[i]; if (s.w <= 0.0) continue;
      float d = length(vW.xz - s.xy);
      float k = exp(-d * d / (s.z * s.z)) * s.w;
      L += uSpotCol[i] * k * (0.3 + 0.7 * max(0.0, N.y + 0.2));
      S += uSpotCol[i] * k * 0.5 * pow(max(0.0, dot(N, normalize(vec3(0.0, 1.0, 0.0) + V))), 18.0);
    }
    // mirror-ball dots crawl over people too
    if (uBall.w > 0.0) {
      vec3 v = vW + vec3(0.0, vH * 0.0, 0.0) - uBall.xyz; float db = length(v); v /= db;
      float az = atan(v.z, v.x) + uBallRot, el = asin(clamp(v.y, -1.0, 1.0));
      vec2 g = vec2(az * 26.0 * max(0.2, cos(el)), el * 26.0);
      vec2 cell = floor(g), f = fract(g) - 0.5;
      float h = hash(cell);
      float sz = 0.08 + 0.12 * hash(cell + 1.7);
      float dot1 = smoothstep(sz + 0.06, sz * 0.5, length(f + (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 0.75));
      L += vec3(1.0, 0.95, 0.9) * dot1 * step(0.25, h) * (0.5 + h) * uBall.w * max(0.0, dot(N, -v)) * 6.0 / (db * db + 2.0);
    }
    // strobe from the rig: tops of heads and shoulders
    L += vec3(uStrobe) * (0.15 + 0.85 * max(0.0, N.y));
    vec3 base = vCol; float skinF = vSkin;
    #ifdef HAS_MAP
    // Tripo bodies: the same look, worked out per pixel on the photo texture
    base = look(pow(texture2D(uMap, vUv).rgb, vec3(2.2)), vLook, skinF, true);
    #endif
    // skin sheen: dark skin reads by its highlights, not by being lifted to grey
    vec3 H = normalize(Lk + V), Hr = normalize(Lr + V);
    float fres = 0.04 + 0.96 * pow(1.0 - max(0.0, dot(N, V)), 5.0);
    vec3 sheen = (uKey * (0.5 + 1.4 * near) * pow(max(0.0, dot(N, H)), 28.0) * 1.6 + uRim * pow(max(0.0, dot(N, Hr)), 16.0) * 0.9 + uWash * 0.25 * fres) * skinF;
    #ifdef HAS_MAP
    // photo-textured bodies already carry their skin shading: a strong sheen turns them into chrome statues
    vec3 c = (base * L * mix(vec3(1.0), vec3(1.06, 0.98, 0.94), skinF) + sheen * 0.25 + S * (0.12 + 0.12 * skinF)) * uExposure;
    #else
    vec3 c = (base * L * mix(vec3(1.0), vec3(1.12, 0.96, 0.9), skinF) + sheen * 0.8 + S * (0.15 + 0.5 * skinF)) * uExposure;
    #endif
    float fd = clamp((dist - uFogNear) / (uFogFar - uFogNear), 0.0, 1.0);
    c = mix(c, uFog, fd * 0.7);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;

function rngf(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export class Crowd {
  constructor() { this.group = new THREE.Group(); this.people = []; this.meshes = []; this.ready = false; }
  async load(base) {
    // 3D-scanned crowd (ChatGPT turnarounds made 3D in Higgsfield, photo-textured), packed separately. It replaces the
    // MakeHuman crowd; ?tp=0 shows the old crowd only, ?tp=mix shows both. The old crowd is only downloaded when needed.
    const tpMode = new URLSearchParams(location.search).get('tp');
    let tp = null;
    if (tpMode !== '0') {
      try {
        const [tm, tb] = await Promise.all([fetch(base + 'crowd/tp.json').then(r => r.ok ? r.json() : null), fetch(base + 'crowd/tp.bin').then(r => r.ok ? r.arrayBuffer() : null)]);
        if (tm && tb && tm.bodies.length) tp = { man: tm, bin: tb };
      } catch (e) { tp = null; }
    }
    const useOld = !tp || tpMode === 'mix';
    let man = tp && tp.man, bin = null;
    if (useOld) [man, bin] = await Promise.all([fetch(base + 'crowd/crowd.json').then(r => r.json()), fetch(base + 'crowd/crowd.bin').then(r => r.arrayBuffer())]);
    const texLoader = new THREE.TextureLoader();
    this.man = man; this.F = man.frames;
    const viewIn = (B) => (T, [off, n]) => new T(B, off, n);
    this.uniforms = {
      uBeat: { value: 0 }, uTime: { value: 0 }, uBounce: { value: 0 }, uFrames: { value: man.frames },
      uWash: { value: new THREE.Color(0.05, 0.01, 0.01) }, uKey: { value: new THREE.Color(0.06, 0.05, 0.05) },
      uRim: { value: new THREE.Color(0.3, 0.05, 0.05) }, uRimDir: { value: new THREE.Vector3(0, 0.6, -1) },
      uFog: { value: new THREE.Color(0.02, 0.0, 0.0) }, uFogNear: { value: 4 }, uFogFar: { value: 30 },
      uStrobe: { value: 0 }, uExposure: { value: 1 }, uCam: { value: new THREE.Vector3(0, 1.7, 0) },
      uSpots: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) },
      uSpotCol: { value: Array.from({ length: 8 }, () => new THREE.Color()) },
      uBall: { value: new THREE.Vector4() }, uBallRot: { value: 0 }, uClips: { value: man.clips.length },
    };
    const list = [...(useOld ? man.bodies.map(b => [b, bin]) : []), ...(tp ? tp.man.bodies.map(b => [b, tp.bin]) : [])];
    this.bodies = list.map(([b, B]) => {
      const view = viewIn(B);
      const g = new THREE.InstancedBufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(view(Float32Array, b.pos), 3));
      g.setAttribute('normal', new THREE.BufferAttribute(view(Int8Array, b.nrm), 3, true));
      g.setAttribute('color', new THREE.BufferAttribute(view(Uint8Array, b.col), 3, true));
      g.setAttribute('skinIndex', new THREE.BufferAttribute(view(Uint8Array, b.si), 4, false));
      g.setAttribute('skinWeight', new THREE.BufferAttribute(view(Uint8Array, b.sw), 4, true));
      g.setIndex(new THREE.BufferAttribute(view(Uint16Array, b.idx), 1));
      // the bone texture: 22 bones x 3 rows wide, clips x frames tall
      const nb = man.bones.length, F = man.frames, nc = man.clips.length;
      const data = new Float32Array(nb * 3 * 4 * F * nc);
      man.clips.forEach((c, ci) => {
        const m = view(Float32Array, b.clips[c]);
        for (let f = 0; f < F; f++) for (let bi = 0; bi < nb; bi++) for (let r = 0; r < 3; r++) {
          const src = ((f * nb + bi) * 3 + r) * 4, dst = (((ci * F + f) * nb * 3) + bi * 3 + r) * 4;
          data[dst] = m[src]; data[dst + 1] = m[src + 1]; data[dst + 2] = m[src + 2]; data[dst + 3] = m[src + 3];
        }
      });
      const tex = new THREE.DataTexture(data, nb * 3, F * nc, THREE.RGBAFormat, THREE.FloatType);
      tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.needsUpdate = true;
      const uni = { ...this.uniforms, uBones: { value: tex } }, defines = {};
      if (b.uv && b.tex) {
        g.setAttribute('uv', new THREE.BufferAttribute(view(Uint16Array, b.uv), 2, true));
        g.setAttribute('aSkin', new THREE.BufferAttribute(b.skin ? view(Uint8Array, b.skin) : new Uint8Array(b.verts), 1, true));
        const map = texLoader.load(base + 'crowd/' + b.tex);
        map.flipY = false; map.colorSpace = THREE.NoColorSpace; map.anisotropy = 2;
        uni.uMap = { value: map }; defines.HAS_MAP = 1;
      }
      const mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: uni, defines, side: THREE.DoubleSide });
      return { info: b, geo: g, mat, tex };
    });
    this.ready = true;
  }
  // pick a body for a new person so the crowd follows the asked-for mix
  pickBody(r) {
    const want = r();
    let acc = 0, eth = 'black';
    for (const [k, w] of Object.entries(MIX)) { acc += w; if (want < acc) { eth = k; break; } }
    const gender = r() < WOMEN ? 'female' : 'male';
    let pool = this.bodies.filter(b => b.info.ethnic === eth && b.info.gender === gender);
    if (!pool.length) pool = this.bodies.filter(b => b.info.ethnic === eth);
    if (!pool.length) pool = this.bodies;
    return pool[Math.floor(r() * pool.length)];
  }
  // spread `n` people over the venue's floor polygon, nearest first in the list = last to leave
  populate(venue, n, seed = 7, present = 0) {
    for (const m of this.meshes) { this.group.remove(m); }
    this.meshes = []; this.people = [];
    const r = rngf(seed);
    const poly = venue.floor, keep = venue.keepOut || [];
    const inPoly = (x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
    const minx = Math.min(...poly.map(p => p[0])), maxx = Math.max(...poly.map(p => p[0]));
    const minz = Math.min(...poly.map(p => p[1])), maxz = Math.max(...poly.map(p => p[1]));
    const pts = [];
    const big = n > 300, spacing = n > 600 ? 0.5 : big ? 0.47 : 0.75;
    let tries = 0;
    while (pts.length < n && tries < n * 400) {
      tries++;
      // denser towards the booth: sample z with a bias
      let x, z;
      if (pts.length && r() < 0.55) {
        // people come in groups: stand next to someone already there
        const o = pts[Math.floor(r() * pts.length)], a = r() * Math.PI * 2, d = spacing * (1.05 + 0.4 * r());
        x = o.x + Math.cos(a) * d; z = o.z + Math.sin(a) * d;
      } else {
        const u = r();
        z = maxz - (maxz - minz) * Math.pow(u, n > 600 ? 1.5 : big ? 1.05 : 0.75);
        x = minx + (maxx - minx) * r();
      }
      if (!inPoly(x, z)) continue;
      if (keep.some(([x0, z0, x1, z1]) => x > Math.min(x0, x1) && x < Math.max(x0, x1) && z < Math.max(z0, z1) && z > Math.min(z0, z1))) continue;
      const sp = spacing * (0.8 + 0.4 * r()) * (1 + (-z) * 0.01);
      if (pts.some(p => (p.x - x) ** 2 + (p.z - z) ** 2 < sp * sp)) continue;
      pts.push({ x, z });
    }
    // order: closest to the floor's centre front first (they arrive first and leave last)
    for (const p of pts) p.k = Math.hypot(p.x * 0.55, p.z - maxz) + r() * 4.5;
    // balcony: a loose row along the rail, standing up there; they drift in through the night
    const bal = venue.balcony;
    if (bal) {
      const m = Math.round(bal.n * Math.min(1, n / venue.crowd.max)); let bt = 0;
      while (m > 0 && pts.filter(p => p.y).length < m && bt++ < m * 200) {
        const z = bal.z0 + (bal.z1 - bal.z0) * Math.pow(r(), 1.6), x = bal.x0 + (bal.x1 - bal.x0) * r();
        if (pts.some(p => p.y && (p.x - x) ** 2 + (p.z - z) ** 2 < 0.36)) continue;
        pts.push({ x, z, y: bal.y, k: 3 + r() * 16 });
      }
    }
    pts.sort((a, b) => a.k - b.k);
    const byBody = new Map();
    const placed = [];
    pts.forEach((p, i) => {
      // no twins: re-pick if the same body already stands within a couple of metres
      let body = this.pickBody(r);
      for (let t = 0; t < 6 && placed.some(q => q.body === body && (q.x - p.x) ** 2 + (q.z - p.z) ** 2 < 5.0); t++) body = this.pickBody(r);
      placed.push({ body, x: p.x, z: p.z });
      const face = Math.atan2(-p.x, -p.z) + (r() - 0.5) * (p.y ? 0.3 : 0.7);     // towards the booth, roughly (scale below: grown-ups only, short builds scaled up)
      const social = r() < 0.18;                                     // some turn to their mates
      const person = { i, body, x: p.x, z: p.z, y: p.y || 0, yaw: face + (social ? (r() < 0.5 ? 1 : -1) * (0.9 + r() * 0.8) : 0),
        scale: Math.max(0.94 + r() * 0.1, 1.64 / (body.info.height || 1.7)), phase: Math.floor(r() * 4) + (r() - 0.5) * 0.2, style: r(), delay: 0, hue: (r() - 0.5) * 0.8, bright: 0.8 + r() * 0.35,
        mirror: r() < 0.5 ? -1 : 1, clip: CLIP.idle, target: CLIP.idle, blend: 0, prev: CLIP.idle, fade: i < present ? 1 : 0, want: 0, lazy: r(), keen: r(), slot: -1 };
      this.people.push(person);
      if (!byBody.has(body)) byBody.set(body, []);
      byBody.get(body).push(person);
    });
    for (const [body, list] of byBody) {
      const g = body.geo.clone();
      const N = list.length;
      const pose = new Float32Array(N * 4), anim = new Float32Array(N * 4), look = new Float32Array(N * 4);
      g.setAttribute('iPose', new THREE.InstancedBufferAttribute(pose, 4).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute('iAnim', new THREE.InstancedBufferAttribute(anim, 4).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute('iLook', new THREE.InstancedBufferAttribute(look, 4).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute('iLift', new THREE.InstancedBufferAttribute(new Float32Array(list.map(p => p.y)), 1));
      g.instanceCount = N;
      const mesh = new THREE.Mesh(g, body.mat); mesh.frustumCulled = false; mesh.userData = { list };
      list.forEach((p, k) => { p.slot = k; p.mesh = mesh; });
      this.meshes.push(mesh); this.group.add(mesh);
    }
    // contact shadows: one soft dark disc under each person, hidden while they're not on the floor
    if (this.shadows) { this.group.remove(this.shadows); this.shadows.geometry.dispose(); }
    const sg = new THREE.PlaneGeometry(1, 1); sg.rotateX(-Math.PI / 2);
    const sm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uK: { value: venue.crowd.max > 600 ? 0.5 : 0.72 } },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform float uK; varying vec2 vUv; void main() { float r = length(vUv - 0.5) * 2.0; gl_FragColor = vec4(0.0, 0.0, 0.0, uK * smoothstep(1.0, 0.15, r)); }' });
    this.shadows = new THREE.InstancedMesh(sg, sm, this.people.length); this.shadows.frustumCulled = false; this.shadows.renderOrder = -1;
    this.group.add(this.shadows); this.shadowT = 0; this.updateShadows();
    this.writeAll();
    return pts.length;
  }
  updateShadows() {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    // low sun behind the crowd (festival at sunset): the shadows stretch out towards the stage
    const st = this.sunShadow || 0, up = new THREE.Vector3(0, 1, 0);
    this.people.forEach((p, k) => {
      const s = p.fade > 0.5 ? 0.62 * p.scale : 0, L = 1 + 3.2 * st;
      const d = Math.hypot(p.x, p.z) || 1, dx = -p.x / d, dz = -p.z / d;
      q.setFromAxisAngle(up, Math.atan2(dx, dz));
      m.compose(v.set(p.x + dx * 0.55 * (L - 1) * s, p.y + 0.004, p.z + dz * 0.55 * (L - 1) * s), q, sc.set(s * (1 - 0.25 * st), 1, s * 0.85 * L));
      this.shadows.setMatrixAt(k, m);
    });
    this.shadows.instanceMatrix.needsUpdate = true;
  }
  writeAll() {
    for (const m of this.meshes) {
      const { list } = m.userData; const g = m.geometry;
      const P = g.attributes.iPose.array, A = g.attributes.iAnim.array, L = g.attributes.iLook.array;
      list.forEach((p, k) => {
        P.set([p.x, p.z, p.yaw, p.scale], k * 4);
        A.set([p.prev, p.clip, p.blend, p.phase], k * 4);
        L.set([p.hue, p.bright, p.fade, p.mirror], k * 4);
      });
      g.attributes.iPose.needsUpdate = g.attributes.iAnim.needsUpdate = g.attributes.iLook.needsUpdate = true;
    }
  }
  // energy 0..1 drives what people do; present = how many of the list are on the floor
  update(dt, beat, energy, present, drop) {
    if (!this.ready) return;
    this.uniforms.uBeat.value = beat; this.uniforms.uTime.value += dt; this.uniforms.uBounce.value += (Math.min(1, Math.max(0, (energy - 0.25) / 0.6)) - this.uniforms.uBounce.value) * Math.min(1, dt);
    const n = this.people.length;
    for (let k = 0; k < n; k++) {
      const p = this.people[k];
      p.want = k < present ? 1 : 0;
      p.fade += Math.sign(p.want - p.fade) * Math.min(Math.abs(p.want - p.fade), dt * 5);
      // what this person feels like doing at this energy: everyone has a style (some shuffle, some sway, some point)
      const e = energy + (p.keen - 0.5) * 0.35, st = p.style;
      let t;
      if (e < 0.22) t = st < 0.5 ? CLIP.idle : CLIP.sway;
      else if (e < 0.55) t = st < 0.45 ? CLIP.groove : st < 0.75 ? CLIP.sway : CLIP.shuffle;
      else if (e < 0.8) t = st < 0.35 ? CLIP.bounce : st < 0.65 ? CLIP.shuffle : st < 0.85 ? CLIP.groove : CLIP.point;
      else t = p.keen > 0.78 ? CLIP.hands : st < 0.4 ? CLIP.bounce : st < 0.7 ? CLIP.shuffle : CLIP.point;
      // on a drop about a third throw their hands up, others point, the rest keep doing their thing
      if (drop > 0) { if (p.keen > 0.72) t = CLIP.hands; else if (p.keen > 0.58) t = CLIP.point; }
      if (t !== p.target && p.blend === 0) {
        // changes ripple through the room over a couple of bars instead of all at once
        if (Math.random() < dt * (0.5 + 1.5 * p.keen) * (drop > 0 ? 3 : 1)) { p.target = t; p.prev = p.clip; p.clip = t; p.blend = 0.0001; p.dir = 1; }
      }
      if (p.blend > 0) { p.blend += dt * 2.5; if (p.blend >= 1) { p.blend = 0; p.prev = p.clip; } }
    }
    if (this.shadows && (this.shadowT += dt) > 0.3) { this.shadowT = 0; this.updateShadows(); }
    for (const m of this.meshes) {
      const { list } = m.userData; const g = m.geometry;
      const A = g.attributes.iAnim.array, L = g.attributes.iLook.array;
      for (let k = 0; k < list.length; k++) {
        const p = list[k];
        A[k * 4] = p.blend > 0 ? p.prev : p.clip; A[k * 4 + 1] = p.clip; A[k * 4 + 2] = p.blend > 0 ? Math.min(1, p.blend) : 0;
        L[k * 4 + 2] = p.fade;
      }
      g.attributes.iAnim.needsUpdate = true; g.attributes.iLook.needsUpdate = true;
    }
  }
}
