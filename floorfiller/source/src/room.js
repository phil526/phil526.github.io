// The room you play to: the photo plate drawn exactly through its own camera, relit live (colour wash, LED bars,
// beam spots and mirror-ball dots land on the floor and walls), the 3D crowd standing on the photo's floor, and the
// rig's beams, lasers and strobes in the haze. The view is a crop of the plate camera, so nothing ever slips.
import * as THREE from 'three';
import { VENUES, pixToWorld, worldToPix } from './venues.js';
import { Crowd } from './crowd.js';
import { VideoCrowd } from './videocrowd.js';
import { Lasers } from './lasers.js';
import { Fireworks } from './fireworks.js';

const BG_VS = `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const BG_FS = /* glsl */`
  precision highp float;
  uniform sampler2D uPlate, uNight, uPrev; uniform float uNightMix, uMix, uVideo;
  uniform vec4 uCrop; uniform vec2 uSize; uniform float uF; uniform vec2 uC; uniform float uH;
  uniform vec4 uBox; uniform float uHasBox;
  uniform vec3 uWash; uniform float uWashMix; uniform vec3 uLed; uniform float uLedGain, uLedMask;
  uniform vec4 uSpot[10]; uniform vec3 uSpotCol[10];
  uniform vec4 uBall; uniform vec3 uBallCol; uniform float uBallRot;
  uniform float uStrobe, uHaze, uTime, uExposure; uniform vec3 uHazeCol;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  void main() {
    vec2 pp = uCrop.xy + vec2(vUv.x, 1.0 - vUv.y) * uCrop.zw;           // plate pixels, y down
    vec2 uv = vec2(pp.x / uSize.x, 1.0 - pp.y / uSize.y);
    vec3 base = texture2D(uPlate, uv).rgb;
    if (uMix < 1.0) base = mix(texture2D(uPrev, uv).rgb, base, uMix);
    // video frames (and the poster in video mode) arrive as plain sRGB values: decode them here, the same on every GPU
    if (uVideo > 0.0) base = mix(base / 12.92, pow((base + 0.055) / 1.055, vec3(2.4)), step(0.04045, base));
    if (uNightMix > 0.0) base = mix(base, texture2D(uNight, uv).rgb, uNightMix);
    vec3 d = normalize(vec3((pp.x - uC.x) / uF, -(pp.y - uC.y) / uF, -1.0));
    vec3 cam = vec3(0.0, uH, 0.0);
    float t = 1e5; vec3 N = vec3(0.0, 1.0, 0.0);
    if (d.y < 0.0) { t = uH / -d.y; }
    if (uHasBox > 0.5) {
      float tb = uBox.z / d.z; if (tb > 0.0 && tb < t) { t = tb; N = vec3(0.0, 0.0, 1.0); }
      if (d.x < 0.0) { float tl = uBox.x / d.x; if (tl < t) { t = tl; N = vec3(1.0, 0.0, 0.0); } }
      if (d.x > 0.0) { float tr = uBox.y / d.x; if (tr < t) { t = tr; N = vec3(-1.0, 0.0, 0.0); } }
      if (d.y > 0.0) { float tc = (uBox.w - uH) / d.y; if (tc < t) { t = tc; N = vec3(0.0, -1.0, 0.0); } }
    }
    vec3 P = cam + d * t;
    float lum = dot(base, vec3(0.299, 0.587, 0.114));
    // LED bars and fittings: the saturated, bright reds in the plate, recoloured to the current look
    float sat = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));
    float led = smoothstep(0.32, 0.75, base.r) * smoothstep(0.25, 0.6, sat) * uLedMask;
    // the room's own light recoloured: luminance times the current wash, kept a touch of the original
    vec3 tint = uWash / max(max(uWash.r, uWash.g), max(uWash.b, 1e-3));
    vec3 col = base * mix(vec3(1.0), (0.3 + 0.7 * tint) * (0.38 + 0.22 * uLedGain), uWashMix) + lum * uWash * 0.35 * uWashMix;
    // the video is already lit (red): pull it gently towards the current colour, keep its own light and faces
    if (uVideo > 0.0) {
      vec3 tl = tint / max(dot(tint, vec3(0.299, 0.587, 0.114)), 0.2);
      col = mix(base, min(vec3(lum) * tl, vec3(1.0)), uVideo) * (0.8 + 0.28 * uLedGain);
    }
    col = mix(col, uLed * (0.35 + 1.6 * lum) * uLedGain, led);
    // surface reflectance for live light: a dim, de-saturated version of the photo
    vec3 alb = vec3(0.06) + vec3(lum) * 0.9;
    if (uVideo > 0.0) alb = base * 1.4 + 0.006;      // real people under the light: keep their own colours and contrast
    vec3 add = vec3(0.0);
    if (t < 1e4) {
      for (int i = 0; i < 10; i++) {
        vec4 s = uSpot[i]; if (s.w <= 0.0) continue;
        vec3 sp = s.xyz; float r = 0.55 + 0.05 * length(sp);
        vec3 o = P - sp; float k = exp(-dot(o, o) / (r * r)) * s.w;
        add += uSpotCol[i] * k;
      }
      if (uBall.w > 0.0) {
        vec3 v = P - uBall.xyz; float dist = length(v); v /= dist;
        float az = atan(v.z, v.x) + uBallRot, el = asin(clamp(v.y, -1.0, 1.0));
        vec2 g = vec2(az * 26.0 * max(0.2, cos(el)), el * 26.0);
        vec2 cell = floor(g), f = fract(g) - 0.5;
        float h = hash(cell);
        float sz = 0.08 + 0.12 * hash(cell + 1.7);
        float dot1 = smoothstep(sz + 0.06, sz * 0.5, length((f + (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 0.75) * vec2(1.0, 0.6 + 0.4 * abs(dot(N, v)))));
        float facing = max(0.0, dot(N, -v));
        add += uBallCol * dot1 * step(0.25, h) * (0.5 + h) * uBall.w * facing * 14.0 / (dist * dist + 2.0);
      }
    }
    col += alb * add;
    col += alb * uStrobe * (0.25 + 0.75 * max(N.y, 0.0)) * 1.1;
    // haze: light scattering in the air, more with distance
    float fogK = 1.0 - exp(-min(t, 60.0) * 0.035);
    col += uHazeCol * uHaze * fogK;
    gl_FragColor = vec4(col * uExposure, 1.0);
    #include <colorspace_fragment>
  }`;

const BEAM_VS = /* glsl */`
  varying float vAlong; varying vec3 vN; varying vec3 vW;
  void main() { vAlong = -position.y; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(transpose(inverse(mat3(modelMatrix))) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const BEAM_FS = /* glsl */`
  precision highp float;
  uniform vec3 uCol; uniform float uI, uTime, uCut; uniform vec3 uCam; uniform vec2 uHalo;
  varying float vAlong; varying vec3 vN; varying vec3 vW;
  float n3(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(n3(i), n3(i + vec3(1,0,0)), f.x), mix(n3(i + vec3(0,1,0)), n3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(n3(i + vec3(0,0,1)), n3(i + vec3(1,0,1)), f.x), mix(n3(i + vec3(0,1,1)), n3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  void main() {
    vec3 V = normalize(uCam - vW);
    float edge = abs(dot(normalize(vN), V));
    float core = pow(edge, 3.0) * 0.85 + 0.15 * edge;
    float fall = pow(max(0.0, 1.0 - vAlong), 1.4) * smoothstep(0.0, 0.02, vAlong);
    float haze = 0.55 + 0.9 * noise(vW * 1.3 + vec3(0.0, uTime * 0.25, uTime * 0.1)) * noise(vW * 0.4 - uTime * 0.05);
    // over a video crowd the beam fades out at head height (the people are in the picture, not in 3D)
    float cut = uCut > 0.0 ? smoothstep(uCut - 0.6, uCut + 1.4, vW.y) : 1.0;
    float a = core * fall * haze * uI * cut;
    gl_FragColor = vec4(uCol * a * uHalo.x + uCol * edge * fall * haze * uI * uHalo.y * cut, 1.0);
  }`;

const GLOW_FS = /* glsl */`
  precision highp float; uniform vec3 uCol; uniform float uI; varying vec2 vUv;
  void main() { float r = length(vUv - 0.5) * 2.0; float a = exp(-r * r * 9.0) + 0.25 * exp(-r * r * 2.0); gl_FragColor = vec4(uCol * a * uI, 1.0); }`;
const GLOW_VS = `varying vec2 vUv; void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); mv.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); gl_Position = projectionMatrix * mv; }`;

const PALETTES = [
  [[1, 0.05, 0.03], [1, 0.2, 0.05]],          // club red
  [[0.15, 0.25, 1], [0.6, 0.1, 1]],           // blue / violet
  [[1, 0.45, 0.05], [1, 0.85, 0.5]],          // amber / warm white
  [[0.1, 1, 0.5], [0.2, 0.6, 1]],             // green / cyan
  [[1, 0.1, 0.5], [0.3, 0.1, 1]],             // magenta / indigo
  [[1, 1, 1], [0.8, 0.85, 1]],                // white
];

export class Room {
  constructor(renderer) {
    this.r = renderer;
    this.scene = new THREE.Scene();
    this.bgScene = new THREE.Scene(); this.bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.camera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);
    this.buildFront();
    this.crowd = new Crowd(); this.scene.add(this.crowd.group);
    this.beams = []; this.glows = []; this.lasers = [];
    this.t = 0; this.pan = { x: 0, y: 0 }; this.zoom = 1; this.loader = new THREE.TextureLoader();
    this.look = { pal: 0, mode: 0, modeT: 0, strobe: 0, flash: 0, washMix: 0.65, night: 0 };
  }
  async init(base) { this.base = base; await this.crowd.load(base); }
  tex(url) { return new Promise((res, rej) => this.loader.load(this.base + url, t => { t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; res(t); }, undefined, rej)); }
  async setVenue(key) {
    const V0 = VENUES[key];
    if (this.vc) { this.vc.dispose(); this.vc = null; }
    const useVideo = !!V0.video && this.videoOK !== false;
    // video venues: the still's own camera replaces the plate's; the 3D crowd and balcony cut-out stand down
    const v = this.v = useVideo ? { ...V0, ...V0.video, plate: V0.video.poster, plateNight: null, balcony: null, lights: { ...V0.lights, heads: V0.video.heads, ball: V0.video.ball ? pixToWorld({ ...V0, ...V0.video }, ...V0.video.ball) : V0.lights.ball } } : V0;
    this.key = key; this.video = useVideo;
    const [plate, night] = await Promise.all([this.tex(v.plate), v.plateNight ? this.tex(v.plateNight) : null]);
    this.posters = null;
    if (useVideo) {
      plate.colorSpace = THREE.NoColorSpace; plate.needsUpdate = true;
      // venues with more than one still (quiet/busy, sunset/night): each set's poster stands in while its clips load
      if (V0.video.sets) {
        this.posters = {};
        await Promise.all(Object.entries(V0.video.sets).map(async ([k, s]) => { const t = s.poster === v.plate ? plate : await this.tex(s.poster); t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true; this.posters[k] = t; }));
      }
      this.vc = new VideoCrowd(this.base, V0.video); this.vcStart = this.vc.start(); this.vSet = null;
    }
    this.bgScene.clear();
    const U = this.bgU = {
      uPlate: { value: plate }, uNight: { value: night || plate }, uNightMix: { value: 0 }, uPrev: { value: plate }, uMix: { value: 1 }, uVideo: { value: useVideo ? (this.vGrade ?? 0.22) : 0 },
      uCrop: { value: new THREE.Vector4(0, 0, v.W, v.H) }, uSize: { value: new THREE.Vector2(v.W, v.texH || v.H) },
      uF: { value: v.f }, uC: { value: new THREE.Vector2(v.cx, v.cy) }, uH: { value: v.h },
      uBox: { value: v.box ? new THREE.Vector4(v.box.x0, v.box.x1, v.box.z1, v.box.y1) : new THREE.Vector4() }, uHasBox: { value: v.box ? 1 : 0 },
      uWash: { value: new THREE.Color(...v.wash) }, uWashMix: { value: 0 }, uLed: { value: new THREE.Color(...v.led) }, uLedGain: { value: 1 }, uLedMask: { value: key === 'field' || useVideo ? 0 : 1 },
      uSpot: { value: Array.from({ length: 10 }, () => new THREE.Vector4()) }, uSpotCol: { value: Array.from({ length: 10 }, () => new THREE.Color()) },
      uBall: { value: new THREE.Vector4() }, uBallCol: { value: new THREE.Color(1, 0.95, 0.9) }, uBallRot: { value: 0 },
      uStrobe: { value: 0 }, uHaze: { value: 0.02 }, uHazeCol: { value: new THREE.Color(0.3, 0.05, 0.05) }, uTime: { value: 0 }, uExposure: { value: 1 },
    };
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: BG_VS, fragmentShader: BG_FS, uniforms: U, depthWrite: false, depthTest: false }));
    bg.frustumCulled = false; this.bgScene.add(bg);
    // rig
    for (const b of this.beams) this.scene.remove(b.mesh);
    for (const g of this.glows) this.scene.remove(g);
    this.beams = []; this.glows = [];
    // balcony rail: an invisible cut-out at the rail's plane, so the photo's slab edge and rail stay in front of the
    // people up there (solid fascia and top rail, see-through mesh with uprights every 12 cm)
    if (this.balcOcc) { this.scene.remove(this.balcOcc); this.balcOcc.geometry.dispose(); this.balcOcc = null; }
    if (v.balcony) {
      const b = v.balcony, w = b.x1 - b.x0 + 3, y0 = b.y - 0.6, hgt = b.top - y0;
      const og = new THREE.PlaneGeometry(w, hgt); og.translate(b.x0 - 1.5 + w / 2, y0 + hgt / 2, b.front);
      const om = new THREE.ShaderMaterial({ colorWrite: false, depthWrite: true, uniforms: { uY: { value: new THREE.Vector2(b.y, b.top) } },
        vertexShader: 'varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform vec2 uY; varying vec3 vW;
          void main() {
            float solid = step(vW.y, uY.x + 0.06) + step(uY.y - 0.08, vW.y) + step(abs(vW.y - (uY.x + uY.y) * 0.5), 0.025);
            float bar = step(fract(vW.x * 8.0), 0.22) + step(fract(vW.x * 0.45), 0.03);
            if (solid + bar < 0.5) discard;
            gl_FragColor = vec4(0.0);
          }` });
      this.balcOcc = new THREE.Mesh(og, om); this.balcOcc.renderOrder = -10; this.balcOcc.frustumCulled = false; this.scene.add(this.balcOcc);
    }
    const cone = new THREE.CylinderGeometry(0.02, 1, 1, 28, 1, true); cone.translate(0, -0.5, 0);
    const heads = [];
    // heads from the still: pixel x, y, height in m (and a 4th 1 = a delay tower with four heads on top)
    for (const [px, py, y, tw] of v.lights.heads || []) {
      const w = pixToWorld(v, px, py, y);
      if (tw) for (let k = 0; k < 4; k++) heads.push({ x: w.x + (k - 1.5) * 0.55, y: w.y, z: w.z, tower: true }); else heads.push(w);
    }
    if (key === 'loft' && !useVideo) for (const s of v.lights.spots) heads.push(s);
    if (key === 'field') {
      // the stage roof is behind and above the camera: a line of beams fires out over the crowd
      for (let i = 0; i < 12; i++) heads.push({ x: (i - 5.5) * 2.4, y: 9.5, z: 1.5 });
      // and four heads on top of each delay tower in the plate, firing up and over the field after dark
      if (!useVideo) for (const tx of [-15.3, 12.6]) for (let k = 0; k < 4; k++) heads.push({ x: tx + (k - 1.5) * 0.55, y: 9.4, z: -38, tower: true });
    }
    heads.forEach((h, i) => {
      const mk = (halo) => new THREE.ShaderMaterial({ vertexShader: BEAM_VS, fragmentShader: BEAM_FS, uniforms: { uCol: { value: new THREE.Color(1, 0, 0) }, uI: { value: 0 }, uTime: { value: 0 }, uCam: { value: new THREE.Vector3(0, v.h, 0) }, uCut: { value: useVideo ? (v.cut ?? 2.3) : 0 }, uHalo: { value: new THREE.Vector2(halo ? 0 : 1, (halo ? 0.07 : 0.15) * (useVideo ? 0.45 : 1)) } },
        transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const mat = mk(false), hmat = mk(true);
      const mesh = new THREE.Mesh(cone, mat); mesh.position.set(h.x, h.y, h.z); mesh.frustumCulled = false;
      const halo = new THREE.Mesh(cone, hmat); halo.frustumCulled = false; halo.scale.set(3.2, 1, 3.2); mesh.add(halo); mesh.userData.halo = halo;
      this.scene.add(mesh);
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ vertexShader: GLOW_VS, fragmentShader: GLOW_FS, uniforms: { uCol: { value: new THREE.Color() }, uI: { value: 0 } }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      glow.position.copy(mesh.position); glow.scale.setScalar(key === 'field' ? 2.2 : 0.9); this.scene.add(glow); this.glows.push(glow);
      this.beams.push({ mesh, mat, hmat, glow, home: h, tower: !!h.tower, sp: null, i, dir: new THREE.Vector3(0, -1, 0), pan: 0, tilt: 0, len: 10, I: 0, side: h.x < 0 ? -1 : 1, small: key === 'loft' });
    });
    this.buildLasers(key, v, useVideo);
    if (this.fw) { this.scene.remove(this.fw.pts); this.fw = null; }
    if (key === 'field') this.fw = new Fireworks(this.scene);
    this.crowd.populate(v, Math.round(v.crowd.max * (v.crowd.max > 100 ? (this.crowdScale || 1) : 1)), key.length * 101, this.instantCrowd ?? v.crowd.start);
    this.present = v.crowd.start;
    this.crowd.group.visible = !useVideo; this.poster = plate;
    const cu = this.crowd.uniforms;
    cu.uCam.value.set(0, v.h, 0);
    cu.uFogNear.value = key === 'field' ? 15 : 4; cu.uFogFar.value = key === 'field' ? 90 : (v.box ? -v.box.z1 * 1.6 : 30);
    this.layout(this.vp || { w: 16, h: 9 });
  }
  // v0.11 lasers: emitters on the back wall (club) or over the stage behind the camera (festival), fanning over the crowd
  buildLasers(key, v, useVideo) {
    if (this.lz) { this.lz.dispose(); this.lz = null; }
    const toCam = (p, y, z = 1.5) => new THREE.Vector3(-p.x * 0.4, y - p.y, z - p.z);
    const em = [];
    if (key === 'field') {
      for (const x of [-4.5, 4.5]) em.push({ x, y: 8.5, z: 1.2, aim: new THREE.Vector3(-x * 0.2, -1.2, -40), spread: 0.75, n: 10, len: 150, r: 0.09, gain: 0.9 });
    } else if (useVideo && key === 'box') {
      for (const px of [470, 810]) { const p = pixToWorld(v, px, 62, 5.6); em.push({ ...p, aim: toCam(p, 2.05), spread: 0.85, n: 10, len: 22, r: 0.018 }); }
    } else if (useVideo && key === 'loft') {
      const p = pixToWorld(v, 647, 135, 2.75); em.push({ ...p, aim: toCam(p, 1.7), spread: 0.8, n: 6, len: 10, r: 0.012, gain: 0.6 });
    } else if (v.box) {
      for (const x of [-3, 3]) { const p = { x, y: v.box.y1 * 0.7, z: v.box.z1 + 0.5 }; em.push({ ...p, aim: toCam(p, Math.min(3.2, v.box.y1 * 0.5)), spread: 0.85, n: key === 'loft' ? 6 : 10, len: -v.box.z1 * 1.3, r: 0.014, gain: key === 'loft' ? 0.55 : 1 }); }
    }
    if (em.length) this.lz = new Lasers(this.scene, em, { cut: useVideo ? (key === 'field' ? 3.2 : 1.9) : 0, camY: v.h });
  }
  // fit the plate crop to the viewport's shape: the widest view the photo allows, then zoom and pan inside it
  // The front of the booth (or the stage deck at the festival), right in front of the DJ: it sits along the bottom of
  // the room view, so the dancers disappear behind it instead of being cut off by the edge of the screen.
  buildFront() {
    const g = this.front = new THREE.Group();
    const dark = new THREE.MeshBasicMaterial({ color: 0x050506 });
    this.frontTop = new THREE.MeshBasicMaterial({ color: 0x141416 });
    const top = new THREE.Mesh(new THREE.BoxGeometry(6, 0.04, 0.16), this.frontTop); top.position.set(0, -0.02, -0.42); g.add(top);
    this.frontEdge = new THREE.MeshBasicMaterial({ color: 0x2a2a2e }); const edge = new THREE.Mesh(new THREE.BoxGeometry(6, 0.006, 0.006), this.frontEdge); edge.position.set(0, 0.001, -0.34); g.add(edge);
    const face = new THREE.Mesh(new THREE.BoxGeometry(6, 1.2, 0.04), dark); face.position.set(0, -0.62, -0.5); g.add(face);
    this.frontLed = new THREE.MeshBasicMaterial({ color: 0xff2010 });
    const led = new THREE.Mesh(new THREE.BoxGeometry(6, 0.012, 0.012), this.frontLed); led.position.set(0, -0.06, -0.52); g.add(led);
    // monitor wedges at the corners, angled back at the DJ
    const grille = new THREE.MeshBasicMaterial({ color: 0x0b0b0d }), rim = new THREE.MeshBasicMaterial({ color: 0x1a1a1d });
    for (const sx of [-1, 1]) {
      const w = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.3, 0.36), rim); w.add(box);
      const gr = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.25), grille); gr.position.z = 0.182; w.add(gr);
      w.rotation.set(-0.5, sx * -0.4, 0); w.position.set(sx * 1.6, -0.1, -0.3); g.add(w);
    }
    this.scene.add(g);
  }
  placeFront() {
    const v = this.v, c = this.crop; if (!v || !c) return;
    // put the front's top edge at 93% down the view (a bit lower at the festival, where it's the stage edge)
    const z = 1.1, want = c.y0 + c.ch * (this.key === 'field' ? 0.96 : 0.955);
    const y = v.h - (want - v.cy) * z / v.f;
    this.front.position.set(0, y, -z + 0.25);
    this.front.visible = true;
  }
  // vp = the room's viewport; hud = how many px at its top are covered by the waveforms.
  // The crop puts the horizon (eye level, where the dancers' heads are) at view.hz of the uncovered part.
  layout(vp, hud = 0) {
    this.vp = vp; this.hud = hud; const v = this.v; if (!v) return;
    const A = vp.w / vp.h;
    let ch = v.H * 0.985, cw = ch * A;
    if (cw > v.W * 0.985) { cw = v.W * 0.985; ch = cw / A; }
    cw /= this.zoom; ch /= this.zoom;
    const hudF = Math.min(0.5, hud / vp.h);
    const want = hudF + (1 - hudF) * (v.view.hz ?? 0.45);          // where in the view the horizon should sit
    const cxp = v.W * v.view.u + this.pan.x * (v.W - cw) * 0.5;
    const cyp = v.cy - (want - 0.5) * ch + this.pan.y * (v.H - ch) * 0.5;
    let x0 = Math.min(Math.max(0, cxp - cw / 2), v.W - cw), y0 = Math.min(Math.max(0, cyp - ch / 2), v.H - ch);
    this.crop = { x0, y0, cw, ch };
    if (this.bgU) this.bgU.uCrop.value.set(x0, y0, cw, ch);
    // the matching perspective: a centred frame around the principal point, then the crop as a view offset
    const fullW = 2 * Math.max(v.cx, v.W - v.cx), fullH = 2 * Math.max(v.cy, v.H - v.cy);
    const cam = this.camera;
    cam.fov = 2 * Math.atan((fullH / 2) / v.f) * 180 / Math.PI; cam.aspect = fullW / fullH;
    cam.position.set(0, v.h, 0); cam.rotation.set(0, 0, 0);
    cam.setViewOffset(fullW, fullH, (fullW / 2 - v.cx) + x0, (fullH / 2 - v.cy) + y0, cw, ch);
    cam.updateProjectionMatrix();
    this.placeFront();
  }
  // music: { beat, bpm, energy, section, kick, drop, build, breakdown, playing, level }
  update(dt, m) {
    this.t += dt; const v = this.v; if (!v) return;
    if (this.vc) {
      // which still the crowd should be on: The Loft fills up as the set goes well, the festival goes dark
      if (this.posters) {
        const cur = this.vSet || this.vc.set;
        if (this.key === 'loft') { const fr = this.present / Math.max(1, v.crowd.max); this.vSet = cur === 'busy' ? (fr < 0.42 ? 'quiet' : 'busy') : (fr > 0.58 ? 'busy' : 'quiet'); }
        else if (this.key === 'field') { const n = this.look.night || 0; this.vSet = cur === 'night' ? (n < 0.4 ? 'sunset' : 'night') : (n > 0.6 ? 'night' : 'sunset'); }
        m.set = this.vSet;
      }
      this.vc.update(dt, m);
      const t = this.vc.texture(), p = this.vc.prevTexture();
      const poster = (this.posters && this.posters[this.vc.set]) || this.poster;
      this.bgU.uPlate.value = t || poster;
      this.bgU.uPrev.value = p || t || poster; this.bgU.uMix.value = p ? this.vc.mix : 1;
    }
    const L = this.look, U = this.bgU, cu = this.crowd.uniforms;
    const e = m.playing ? m.energy : 0;
    const beatF = m.beat % 1, bar = Math.floor(m.beat / 4), beat = Math.floor(m.beat);
    // change the look every 8 bars, and on every drop
    if (m.playing && (bar !== L.lastBar)) {
      L.lastBar = bar;
      if (bar % 8 === 0 || m.dropHit) { L.pal = (L.pal + 1 + (bar * 7 % 3)) % PALETTES.length; if (this.key === 'loft' && L.pal === 5) L.pal = 0; L.mode = (L.mode + 1) % 5; }
    }
    const pal = PALETTES[m.breakdown ? 1 : L.pal];
    const c1 = new THREE.Color(...pal[0]), c2 = new THREE.Color(...pal[1]);
    // strobe: on the beat through the last bars of a build, a burst on the drop
    // Reduced (default): one short flash per beat at most (under 3 a second). Full: a fast 1-frame chase on the drop.
    let strobe = 0;
    const flashOn = (rate, duty) => ((this.t * rate) % 1) < duty ? 1 : 0;
    if (m.build > 0.5 && m.playing) strobe = (beatF < 0.05 ? 1 : 0) * (m.build - 0.5) * 2 * (this.key === 'loft' ? 0.3 : 0.6);
    if (m.dropHit > 0) strobe = Math.max(strobe, (this.fullFlash ? flashOn(9, 0.18) : (beatF < 0.06 ? 1 : 0)) * m.dropHit * (this.fullFlash ? 0.8 : 0.5));
    L.flash = Math.max(L.flash - dt * 6, 0);
    U.uStrobe.value = strobe * 0.9; cu.uStrobe.value = strobe * 0.7;
    // wash colour follows the palette, LED bars pulse with the kick
    const washTarget = new THREE.Color().copy(c1).lerp(c2, 0.3 + 0.3 * Math.sin(this.t * 0.2));
    U.uWash.value.lerp(washTarget, Math.min(1, dt * 1.5));
    U.uWashMix.value = this.key === 'field' ? 0 : 1;
    U.uLed.value.lerp(c1, Math.min(1, dt * 3));
    if (this.frontLed) { this.frontLed.color.copy(U.uLed.value).multiplyScalar(0.5 + 0.5 * U.uLedGain.value); this.frontTop.color.setRGB(0.008, 0.008, 0.009).lerp(U.uLed.value, 0.008); this.frontEdge.color.setRGB(0.03, 0.03, 0.034).lerp(U.uLed.value, 0.05); }
    U.uLedGain.value = 0.35 + 0.65 * (0.25 + 0.75 * e) * (0.55 + 0.45 * (m.kick || 0));
    if (this.fw) this.fw.update(dt);
    if (this.lz) { if (this.key === 'field') this.lz.scale = 0.12 + 0.88 * (this.look.night || 0); this.lz.update(dt, m, this.fullFlash); }
    U.uHaze.value = 0.015 + 0.05 * e + (this.lz ? 0.05 * this.lz.level : 0); U.uHazeCol.value.copy(c1).multiplyScalar(0.35);
    U.uTime.value = this.t;
    // the rig
    const nb = this.beams.length; let si = 0;
    for (const s of U.uSpot.value) s.w = 0;
    this.beams.forEach((b, i) => {
      const k = i / Math.max(1, nb - 1) - 0.5, ph = m.beat * Math.PI / 2;
      let pan = 0, tilt = 0.35, I = 0;
      const mode = m.breakdown ? 4 : L.mode;
      if (b.tower) {
        // delay-tower heads: a mirrored fan into the night sky that sweeps on the phrase
        const side = b.home.x < 0 ? -1 : 1, kk = (i % 4) - 1.5;
        tilt = Math.PI - (0.75 + 0.2 * Math.abs(kk) + 0.2 * Math.sin(ph * 0.25 + kk));
        pan = side * (0.5 + kk * 0.28) + 0.35 * Math.sin(ph * 0.125) * side;
        I = (0.2 + 0.8 * e) * (0.08 + 0.92 * (this.look.night || 0)) * (m.dropHit ? 1.4 : 1);
      } else if (this.key === 'field') {
        // fan out over the crowd from behind
        tilt = 1.15 + 0.25 * Math.sin(ph * 0.5 + i);
        pan = k * 1.3 + 0.35 * Math.sin(ph * 0.25 + (i % 2 ? 0 : Math.PI));
        I = (0.25 + 0.75 * e) * (m.dropHit ? 1.4 : 1);
      } else if (b.small) {
        // the loft's four little spots: slow drifts around the floor
        pan = Math.sin(this.t * 0.4 + i * 1.7) * 0.6; tilt = 0.25 + 0.2 * Math.sin(this.t * 0.31 + i);
        I = 0.15 + 0.4 * e;
      } else {
        switch (mode) {
          case 0: pan = k * 1.6 * Math.sin(ph * 0.25); tilt = 0.45 + 0.25 * Math.sin(ph * 0.5 + i); break;            // fan
          case 1: pan = 0.8 * Math.sin(ph * 0.5); tilt = 0.4 + 0.3 * Math.cos(ph * 0.5); break;                      // sweep together
          case 2: pan = k * 2.0; tilt = 0.2 + 0.5 * (0.5 + 0.5 * Math.sin(ph + i * 0.8)); break;                        // wave
          case 3: pan = Math.sin(this.t * 1.3 + i * 2.1) * 0.9; tilt = 0.3 + 0.35 * Math.sin(this.t * 1.7 + i); break; // ballyhoo
          case 4: pan = k * 0.9; tilt = 1.0 + 0.15 * Math.sin(this.t * 0.4 + i); break;                               // breakdown: up and slow
        }
        I = m.breakdown ? 0.35 : (0.15 + 0.85 * e) * (m.build > 0.6 ? 0.6 : 1);
        if (m.dropHit > 0) I *= 1.5;
      }
      if (!m.playing) I *= 0.2;
      b.I += (I - b.I) * Math.min(1, dt * 5);
      // moving heads have motors: glide to the new position instead of snapping (about 3 rad/s)
      if (!b.sp) b.sp = { pan, tilt };
      const maxStep = dt * 3.2;
      b.sp.pan += Math.max(-maxStep, Math.min(maxStep, pan - b.sp.pan)); b.sp.tilt += Math.max(-maxStep, Math.min(maxStep, tilt - b.sp.tilt));
      pan = b.sp.pan; tilt = b.sp.tilt;
      // direction: straight down, tilted towards the back of the room (+ for the field: out over the crowd), panned
      const dir = new THREE.Vector3(Math.sin(pan) * Math.sin(tilt), -Math.cos(tilt), -Math.cos(pan) * Math.sin(tilt));
      if (this.key === 'field') dir.set(Math.sin(pan) * Math.sin(tilt), -Math.cos(tilt), -Math.cos(pan) * Math.sin(tilt));
      dir.normalize();
      // length: until it hits a surface
      let len = 40;
      const o = b.home;
      if (dir.y < 0) len = Math.min(len, o.y / -dir.y);
      if (v.box) {
        if (dir.z < 0) len = Math.min(len, (v.box.z1 - o.z) / dir.z);
        if (dir.x < 0) len = Math.min(len, (v.box.x0 - o.x) / dir.x);
        if (dir.x > 0) len = Math.min(len, (v.box.x1 - o.x) / dir.x);
      }
      const half = b.small ? 0.07 : b.tower ? 0.022 : this.key === 'field' ? 0.03 : 0.032;
      b.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
      b.mesh.scale.set(len * Math.tan(half), len, len * Math.tan(half));
      // colour changes cross-fade over about 150 ms (moving heads' colour wheels aren't instant either)
      if (!b.col) b.col = new THREE.Color().copy(i % 2 ? c2 : c1);
      b.col.lerp(i % 2 ? c2 : c1, Math.min(1, dt * 7));
      const col = b.col;
      b.mat.uniforms.uCol.value.copy(col);
      b.mat.uniforms.uI.value = b.hmat.uniforms.uI.value = b.I * (b.small ? 0.35 : b.tower ? 1.3 : this.key === 'field' ? 0.9 : 1.15) * (this.video ? (this.vBeam ?? 0.6) : 1);
      b.hmat.uniforms.uCol.value.copy(col); b.hmat.uniforms.uTime.value = this.t;
      b.mat.uniforms.uTime.value = this.t;
      // the lens glows when it points our way
      const toCam = new THREE.Vector3(0, v.h, 0).sub(o).normalize();
      b.glow.material.uniforms.uCol.value.copy(col);
      b.glow.material.uniforms.uI.value = b.I * (0.25 + 1.8 * Math.pow(Math.max(0, dir.dot(toCam)), 6));
      if (si < 10 && len < 39) {
        const hit = o.clone ? o.clone() : new THREE.Vector3(o.x, o.y, o.z);
        const hp = new THREE.Vector3(o.x, o.y, o.z).addScaledVector(dir, len);
        U.uSpot.value[si].set(hp.x, hp.y, hp.z, b.I * (b.small ? 0.6 : 0.9) * (this.video ? 0.16 : 1));
        U.uSpotCol.value[si].copy(col);
        if (si < 8) { cu.uSpots.value[si].set(hp.x, hp.z, 0.6 + len * 0.05, hp.y < 0.3 ? b.I * 0.5 : 0); cu.uSpotCol.value[si].copy(col); }
        si++;
      }
    });
    for (let i = si; i < 8; i++) cu.uSpots.value[i].w = 0;
    // mirror ball in the loft
    if (this.key === 'loft') {
      const bl = v.lights.ball;
      U.uBall.value.set(bl.x, bl.y, bl.z, m.playing ? 0.25 + 0.5 * e : 0.05);
      U.uBallRot.value = this.t * 0.25;
      cu.uBall.value.copy(U.uBall.value); cu.uBallRot.value = U.uBallRot.value;
    } else { U.uBall.value.w = 0; cu.uBall.value.w = 0; }
    // crowd light
    cu.uWash.value.copy(U.uWash.value).multiplyScalar(this.key === 'field' ? 0 : 0.09 + 0.06 * e);
    cu.uRim.value.copy(c1).lerp(c2, 0.5).multiplyScalar(0.35 + 1.1 * e);
    cu.uKey.value.setRGB(0.035, 0.03, 0.028).multiplyScalar(this.key === 'loft' ? 1.3 : 1);
    cu.uFog.value.copy(U.uHazeCol.value).multiplyScalar(0.25);
    if (this.key === 'field') {
      // sunset to night: the sky plate crossfades and the crowd loses the sun
      const n = this.look.night;
      U.uNightMix.value = this.video ? 0 : n;   // the video festival has its own night still
      cu.uWash.value.setRGB(0.5, 0.4, 0.38).multiplyScalar(0.22 * (1 - n)).add(new THREE.Color(0.05, 0.06, 0.12).multiplyScalar(n));
      cu.uKey.value.setRGB(0.08, 0.065, 0.06).multiplyScalar(1 - n * 0.7);   // sun is behind them: soft sky fill on faces, the sun as a hot rim
      cu.uRimDir.value.set(0, 0.25, -1);
      cu.uRim.value.copy(c1).lerp(c2, 0.5).multiplyScalar((0.15 + 0.7 * e) * (0.3 + 0.7 * n)).add(new THREE.Color(1.0, 0.55, 0.3).multiplyScalar(1.5 * (1 - n)));
      cu.uFog.value.setRGB(0.16, 0.1, 0.07).multiplyScalar(1 - n).add(new THREE.Color(0.015, 0.02, 0.04).multiplyScalar(n));
      U.uHazeCol.value.copy(c1).multiplyScalar(0.2 * n);
      // the video festival is lit by the sun until dark: only pull it towards the show colours at night
      if (this.video) U.uVideo.value = 0.0001 + (this.vGrade ?? 0.22) * 0.9 * n;
    }
    // crowd
    this.crowd.sunShadow = this.key === 'field' ? Math.max(0, 1 - 1.6 * (this.look.night || 0)) * 0.8 : 0;
    if (!this.video) this.crowd.update(dt, m.beat, e, this.present, m.dropHit);
  }
  render(r, x, y, w, h) {
    r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.setScissorTest(true);
    r.autoClear = false; r.clear();
    r.render(this.bgScene, this.bgCam);
    r.render(this.scene, this.camera);
  }
}
