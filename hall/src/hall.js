/* Trocadero Arcade: the walk-in hall (26 Dec 2026).
   A photoreal-styled basement arcade you walk into from the front page. Every cabinet
   runs one of the arcade's games: walk up to it (or tap it) and press A / Enter / Play.
   Built with three.js; bundled to hall/hall.js by build.mjs. Source of truth: hall/src/hall.js */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { buildTextures } from './textures.js';
import { HallAudio } from './audio.js';

const T = window.TrocaderoGames;
const R = document.documentElement;
const Q = location.search;
const store = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch(e){} } };
const sstore = { get(k){ try { return sessionStorage.getItem(k); } catch(e){ return null; } }, set(k,v){ try { sessionStorage.setItem(k,v); } catch(e){} } };

function giveUp(why){
  R.classList.remove('hall-on','hall-boot');
  document.getElementById('hall')?.remove();
  if (why) console.warn('[hall]', why);
}

if (!T || !R.classList.contains('hall-on')) {
  giveUp();
} else {
  try { start(); } catch (e) { giveUp(e); }
}

function start(){
const GAMES = T.list;
const N = GAMES.length;
const isXbox = T.isXbox;
const touchy = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 1;
const isIPad = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const qm = /[?&]q=(low|mid|high)\b/.exec(Q);
const tier = qm ? qm[1] : isXbox ? 'low' : (isIPad || touchy) ? 'mid' : 'high';
const HI = tier === 'high', LO = tier === 'low';
const CAPTURE = /[?&]hallcapture\b/.test(Q);

/* ---------------- renderer ---------------- */
const host = document.getElementById('hall');
const canvas = document.createElement('canvas');
canvas.className = 'h-cv';
host.prepend(canvas);
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: CAPTURE });
} catch (e) { giveUp('no WebGL'); return; }
if (!renderer.capabilities.isWebGL2) { giveUp('WebGL2 needed'); return; }
const DPR = Math.min(window.devicePixelRatio || 1, HI ? 1.5 : tier === 'mid' ? 1.25 : 1);
renderer.setPixelRatio(DPR);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020304);
scene.fog = new THREE.FogExp2(0x0e0f0e, LO ? 0.03 : 0.034);

const camera = new THREE.PerspectiveCamera(62, 16/9, 0.05, 60);
camera.rotation.order = 'YXZ';

const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.22;

const TX = buildTextures(THREE, renderer);

/* ---------------- layout ---------------- */
const WALL_X = 2.5;
const CAB_BACK_X = 2.36;            // cabinet backs against the walls
const CAB_ORIGIN_X = CAB_BACK_X - 0.40;
const ROWS = Math.ceil(N / 2);
const rowZ = r => -1.9 - r*0.80 - Math.floor(r/5)*1.05;
const LAST_Z = rowZ(ROWS - 1);
const END_Z = LAST_Z - 3.2;          // far wall
const ZMAX = 1.1, ZMIN = LAST_Z - 0.9;
const XMAX = 1.18;

/* ---------------- materials ---------------- */
const M = {
  brick: new THREE.MeshStandardMaterial({ map: TX.brick, roughnessMap: TX.brickRough, bumpMap: TX.brickRough, bumpScale: 2.2, roughness: 1, color: 0xb9a69a }),
  tileWall: new THREE.MeshStandardMaterial({ map: TX.wallTile, roughness: 0.35, color: 0xd8d4c8 }),
  ceil: new THREE.MeshStandardMaterial({ map: TX.concrete, roughness: 0.95, color: 0x8a8a86 }),
  duct: new THREE.MeshStandardMaterial({ color: 0x8a8f90, metalness: 0.55, roughness: 0.62, map: TX.grime }),
  pipe: new THREE.MeshStandardMaterial({ color: 0x3a3d3f, metalness: 0.6, roughness: 0.5 }),
  cable: new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.7 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.7, map: TX.woodDark }),
  black: new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.55 }),
  blackGloss: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.18, metalness: 0.1 }),
  metal: new THREE.MeshStandardMaterial({ color: 0x8b8d91, metalness: 0.9, roughness: 0.35, map: TX.grime }),
  chromeTrim: new THREE.MeshStandardMaterial({ color: 0xb08a3a, metalness: 0.75, roughness: 0.38 }),
  shaft: new THREE.MeshStandardMaterial({ color: 0xc8c8cc, metalness: 0.9, roughness: 0.25 }),
  redBall: new THREE.MeshPhysicalMaterial({ color: 0xd8121c, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.18, metalness: 0, specularIntensity: 0.25, transparent: true, opacity: 0.05, envMapIntensity: 1.0, depthWrite: false }),
  tube: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1).multiplyScalar(2.4) }),
  tubeTeal: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.75, 1.0, 0.95).multiplyScalar(2.2) }),
  neonRed: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.06, 0.08).multiplyScalar(4.5) }),
  paper: new THREE.MeshStandardMaterial({ map: TX.flyers, roughness: 0.9, transparent: true, alphaTest: 0.4 }),
  box: new THREE.MeshStandardMaterial({ map: TX.cardboard, roughness: 0.92 }),
  poster: new THREE.MeshStandardMaterial({ map: TX.posters, roughness: 0.85, transparent: true, alphaTest: 0.3 }),
  graffiti: new THREE.MeshStandardMaterial({ map: TX.graffiti, roughness: 0.8, transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
};
const BTN_COLS = [0xe4262f, 0xf3c623, 0x2a7de1, 0xe4262f, 0xf3c623, 0x2a7de1];
const btnMats = BTN_COLS.map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15, emissive: c, emissiveIntensity: 0.08 }));

/* ---------------- floor: wet chequered tiles with a real reflection ---------------- */
const floorLen = ZMAX + 0.6 - END_Z;
const floorGeo = new THREE.PlaneGeometry(WALL_X*2, floorLen); // Reflector needs the plane's own +Z as its normal, so rotate the mesh, not the geometry
let floor;
if (!LO) {
  const FloorShader = {
    name: 'WetTileReflector',
    uniforms: {
      color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null },
      tTiles: { value: TX.floor }, tWet: { value: TX.floorWet }, time: { value: 0 },
      fogColor: { value: scene.fog.color }, fogDensity: { value: scene.fog.density },
    },
    vertexShader: /* glsl */`
      uniform mat4 textureMatrix; varying vec4 vUvR; varying vec2 vUv; varying float vDepth; varying vec3 vView;
      void main(){ vUv = vec2(position.x, position.y) / 0.5;
        vView = cameraPosition - (modelMatrix * vec4(position, 1.0)).xyz;
        vUvR = textureMatrix * vec4(position, 1.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0); vDepth = -mv.z;
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: /* glsl */`
      uniform sampler2D tDiffuse, tTiles, tWet; uniform float time; uniform vec3 fogColor; uniform float fogDensity;
      varying vec4 vUvR; varying vec2 vUv; varying float vDepth; varying vec3 vView;
      void main(){
        vec2 tuv = vUv * 0.25;                       // 4 tiles per texture repeat
        vec3 tile = texture2D(tTiles, tuv).rgb;
        vec4 w = texture2D(tWet, tuv * 0.37);
        float wet = w.r;                              // 1 = standing water
        vec2 ripple = (w.gb - 0.5) * 0.018 * (1.0 - wet*0.6);
        vec4 p = vUvR; p.xy += ripple * p.w;
        vec2 px = vec2(1.0/512.0) * p.w * (1.6 - wet*1.3);
        vec3 refl = texture2DProj(tDiffuse, p).rgb * 0.4
          + texture2DProj(tDiffuse, p + vec4(px.x, 0., 0., 0.)).rgb * 0.15
          + texture2DProj(tDiffuse, p - vec4(px.x, 0., 0., 0.)).rgb * 0.15
          + texture2DProj(tDiffuse, p + vec4(0., px.y*2., 0., 0.)).rgb * 0.15
          + texture2DProj(tDiffuse, p - vec4(0., px.y*2., 0., 0.)).rgb * 0.15;
        float cosv = clamp(normalize(vView).y, 0.0, 1.0);
        float fres = 0.04 + 0.96*pow(1.0 - cosv, 5.0);
        float k = mix(0.16, 0.92, wet) * mix(0.35, 1.0, fres) + wet*0.08;
        vec3 col = tile * (0.32 - wet*0.18) + refl * k;
        float f = exp(-pow(fogDensity * vDepth, 2.0));
        col = mix(fogColor, col, clamp(f, 0.0, 1.0));
        gl_FragColor = vec4(col, 1.0);
      }`,
  };
  floor = new Reflector(floorGeo, {
    shader: FloorShader, clipBias: 0.003,
    textureWidth: Math.round(innerWidth * DPR * (HI ? 0.6 : 0.4)),
    textureHeight: Math.round(innerHeight * DPR * (HI ? 0.6 : 0.4)),
    multisample: 0,
  });
  floor.material.uniforms.tTiles.value = TX.floor;
  floor.material.uniforms.tWet.value = TX.floorWet;
} else {
  { const uv = floorGeo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i)*WALL_X, uv.getY(i)*floorLen/4); }
  floor = new THREE.Mesh(floorGeo, new THREE.MeshStandardMaterial({ map: TX.floorStd, roughnessMap: TX.floorWetStd, roughness: 1, metalness: 0.0, envMapIntensity: 2.5 }));
}
floor.rotation.x = -Math.PI/2; floor.position.z = (ZMAX + 0.6 + END_Z)/2;
scene.add(floor);

/* ---------------- room shell: a Victorian railway arch (Philip picked draft 3) ---------------- */
const room = new THREE.Group(); scene.add(room);
const SPRING = 1.8, APEX = 3.6;                       // vault springs from the walls at 1.8 m, crown at 3.6 m
const VR = (WALL_X*WALL_X + (APEX - SPRING)**2) / (2*(APEX - SPRING));
const VCY = APEX - VR;                                 // circle centre height
const VA = Math.asin(WALL_X / VR);                     // half angle of the arch
const vaultY = x => VCY + Math.sqrt(Math.max(0, VR*VR - x*x));
const zFront = ZMAX + 0.6, zBack = END_Z;
const hallLen = zFront - zBack, zMid = (zFront + zBack)/2;
function vaultGeo(a0, a1, z0, z1, segA, segZ){
  const g = new THREE.BufferGeometry(), pos = [], uv = [], nor = [], idx = [];
  for (let j = 0; j <= segZ; j++) for (let i = 0; i <= segA; i++) {
    const a = a0 + (a1 - a0)*i/segA, z = z0 + (z1 - z0)*j/segZ;
    pos.push(VR*Math.sin(a), VCY + VR*Math.cos(a), z);
    nor.push(-Math.sin(a), -Math.cos(a), 0);
    uv.push(z/2, (a*VR)/2);                            // courses run along the length, like the photo
  }
  for (let j = 0; j < segZ; j++) for (let i = 0; i < segA; i++) {
    const a = j*(segA + 1) + i, b = a + 1, c = a + segA + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}
const vaultMat = M.brick.clone(); vaultMat.side = THREE.DoubleSide; vaultMat.color.set(0xd8b8a4);
room.add(new THREE.Mesh(vaultGeo(-VA, VA, zBack, zFront, 48, 24), vaultMat));
function wall(w, h, mat, x, y, z, ry){
  const g = new THREE.PlaneGeometry(w, h);
  const uv = g.attributes.uv; for (let i=0;i<uv.count;i++) uv.setXY(i, uv.getX(i)*w/2, uv.getY(i)*h/2);
  const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.rotation.y = ry; room.add(m); return m;
}
wall(hallLen, SPRING, M.brick, -WALL_X, SPRING/2, zMid, Math.PI/2);
wall(hallLen, SPRING, M.brick,  WALL_X, SPRING/2, zMid, -Math.PI/2);
// end walls: a brick face filling the arch, with a smaller arched opening in each
function archFace(z, facing, openW, openH, mat){
  const s = new THREE.Shape(); s.moveTo(-WALL_X, 0); s.lineTo(WALL_X, 0); s.lineTo(WALL_X, SPRING);
  for (let k = 0; k <= 32; k++) { const a = VA - 2*VA*k/32; s.lineTo(VR*Math.sin(a), VCY + VR*Math.cos(a)); }
  s.lineTo(-WALL_X, 0);
  const hole = new THREE.Path(); const hr = openW/2, hs = openH - hr;
  hole.moveTo(-hr, 0); hole.lineTo(-hr, hs); hole.absarc(0, hs, hr, Math.PI, 0, true); hole.lineTo(hr, 0); hole.lineTo(-hr, 0);
  s.holes.push(hole);
  const g = new THREE.ShapeGeometry(s, 24);
  const uv = g.attributes.uv, p = g.attributes.position; for (let i=0;i<uv.count;i++) uv.setXY(i, p.getX(i)/2, p.getY(i)/2);
  const m = new THREE.Mesh(g, mat); m.position.z = z; if (facing < 0) m.rotation.y = Math.PI; room.add(m);
  // brick reveal around the opening
  const rv = new THREE.Mesh(new THREE.CylinderGeometry(hr, hr, 0.45, 24, 1, true, -Math.PI/2, Math.PI), M.brick);
  rv.rotation.x = Math.PI/2; rv.rotation.z = Math.PI; rv.position.set(0, hs, z - facing*0.22); room.add(rv);
  for (const sx of [-hr, hr]) { const j = new THREE.Mesh(new THREE.PlaneGeometry(0.45, hs), M.brick); j.position.set(sx, hs/2, z - facing*0.22); j.rotation.y = sx < 0 ? Math.PI/2 : -Math.PI/2; room.add(j); }
  return { hr, hs };
}
const endFace = archFace(zBack, 1, 1.7, 2.7, M.brick);
const frontFace = archFace(zFront, -1, 2.3, 3.0, M.brick);
{ // beyond the far opening: a glowing back room
  const glowWall = new THREE.Mesh(new THREE.PlaneGeometry(4, 3.4), new THREE.MeshBasicMaterial({ map: TX.backRoom, color: new THREE.Color(0.75, 0.75, 0.75), fog: false }));
  glowWall.position.set(0, 1.7, zBack - 2.2); room.add(glowWall);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.4), new THREE.MeshStandardMaterial({ color: 0x1a0d0c, roughness: 0.3 })); fl.rotation.x = -Math.PI/2; fl.position.set(0, 0.001, zBack - 1.1); room.add(fl);
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.4), M.brick); w.position.set(sx*0.95, 1.7, zBack - 1.1); w.rotation.y = -sx*Math.PI/2; room.add(w); }
  // street darkness behind the entrance
  const back = new THREE.Mesh(new THREE.PlaneGeometry(6, 5), new THREE.MeshBasicMaterial({ map: TX.street, fog: false })); back.position.set(0, 2, zFront + 3.2); back.rotation.y = Math.PI; scene.add(back);
}
// iron ribs every few metres, like the arch's old supports
for (let z = zFront - 0.6; z > zBack + 0.4; z -= 4.2) {
  const rib = new THREE.Mesh(vaultGeo(-VA, VA, z - 0.09, z + 0.09, 32, 1), M.pipe); rib.scale.set(0.985, 1, 1); rib.position.y = VCY*0.015; room.add(rib);
}
// ducts and cables along the vault (right of the crown, like the photo)
{
  const dx = 1.05, dy = vaultY(1.05) - 0.34;
  const dLen = hallLen - 1.1, dMid = zBack + 1.1 + dLen/2;   // stops short of the far wall and turns up into the vault
  const duct = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, dLen, 20, 1, true), M.duct);
  duct.rotation.x = Math.PI/2; duct.position.set(dx, dy, dMid); room.add(duct);
  const elbow = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.22, 12, 16, Math.PI/2), M.duct);
  elbow.rotation.y = Math.PI/2; elbow.position.set(dx, dy + 0.3, zBack + 1.1); room.add(elbow);
  for (let z = zFront; z > zBack + 1.2; z -= 1.5) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.012, 6, 24), M.metal); band.position.set(dx, dy, z); room.add(band); }
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, hallLen, 10), M.pipe);
  p1.rotation.x = Math.PI/2; p1.position.set(1.62, vaultY(1.62) - 0.12, zMid); room.add(p1);
  for (let k = 0; k < 3; k++) {
    const pts = []; const x = -0.9 + k*0.28;
    for (let z = zFront; z >= zBack; z -= 0.5) pts.push(new THREE.Vector3(x, vaultY(x) - 0.06 - 0.14*Math.abs(Math.sin((z + k)*0.8)), z));
    room.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.011, 5), M.cable));
  }
}

/* ---------------- lights: hanging Edison bulbs ---------------- */
scene.add(new THREE.HemisphereLight(0x6a4a36, 0x140a06, 0.45));
const bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.55, 0.2).multiplyScalar(5) });
const bulbGeo = new THREE.SphereGeometry(0.035, 12, 10); bulbGeo.scale(1, 1.35, 1);
const bulbs = [];
let lightBudget = LO ? 3 : HI ? 7 : 5, bk = 0;
for (let z = zFront - 1.2; z > zBack + 0.6; z -= 2.1, bk++) {
  for (const sx of [-1.15, 1.15]) {
    const top = vaultY(sx), drop = 0.45 + (bk % 3)*0.12;
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, drop, 4), M.cable); cord.position.set(sx, top - drop/2, z); room.add(cord);
    const b = new THREE.Mesh(bulbGeo, bulbMat); b.position.set(sx, top - drop - 0.04, z); room.add(b); bulbs.push(b);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glow, color: 0xff9a4a, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.scale.setScalar(0.55); halo.position.copy(b.position); room.add(halo);
  }
  if (lightBudget-- > 0 && (bk % 2 === 0 || HI)) {
    const L = new THREE.PointLight(0xffa860, 8, 10, 1.3); L.position.set(0, vaultY(1.15) - 0.75, z); room.add(L);
  }
}
const haze = []; // soft haze sheets that catch the light
if (!LO) for (let z = zFront - 2; z > zBack + 1; z -= 3.2) {
  const h = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), new THREE.MeshBasicMaterial({ map: TX.haze, color: 0x3a8f84, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  h.position.set(0, 1.6, z); room.add(h); haze.push(h);
}
const signLight = new THREE.PointLight(0xff2030, 5, 6, 1.6); signLight.position.set(0, 2.6, zBack + 0.9); scene.add(signLight);
const tealLight = new THREE.PointLight(0x30ffe0, 2.2, 5.5, 1.6); tealLight.position.set(-1.2, 2.6, (zFront + zBack)/2 + 2); scene.add(tealLight);
// cabinet screen lights: a small pool that follows the nearest cabinets
const SCREEN_LIGHTS = LO ? 2 : HI ? 6 : 4;
const screenLights = [];
for (let k = 0; k < SCREEN_LIGHTS; k++) { const L = new THREE.PointLight(0xffffff, 0, 2.6, 1.7); scene.add(L); screenLights.push(L); }

/* ---------------- neon signs ---------------- */
function neonSign(tex, w, h, colour){
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, color: colour, fog: false }));
}
{ // TROCADERO arching over the far opening, like the photo
  const s = neonSign(TX.neonTrocadero, 2.3, 0.58, new THREE.Color(4.2, 4.2, 4.2));
  s.position.set(0, endFace.hs + endFace.hr + 0.3, zBack + 0.03); scene.add(s);
  const back = neonSign(TX.neonTrocaderoGlow, 2.5, 0.68, new THREE.Color(1.1, 0.25, 0.25)); back.position.copy(s.position); back.position.z -= 0.005; scene.add(back);
}
{ // hanging ARCADE box sign over the aisle
  const g = new THREE.Group(); g.position.set(0, APEX - 0.95, rowZ(6) + 0.3); scene.add(g);
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.4, 0.08), M.black); g.add(box);
  for (const s of [1, -1]) { const face = neonSign(TX.neonArcade, 1.2, 0.38, new THREE.Color(4, 4, 4)); face.position.z = s*0.045; if (s < 0) face.rotation.y = Math.PI; g.add(face); }
  for (const sx of [-0.5, 0.5]) { const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.75, 4), M.metal); ch.position.set(sx, 0.57, 0); g.add(ch); }
  const L = new THREE.PointLight(0xff3040, 2.4, 3.5, 1.8); g.add(L);
}
{ // small sign by the door
  const s = neonSign(TX.neonFar, 1.3, 0.42, new THREE.Color(3, 3, 3)); s.position.set(0, frontFace.hs + frontFace.hr + 0.25, zFront - 0.03); s.rotation.y = Math.PI; scene.add(s);
}

/* ---------------- posters, rubbish ---------------- */
function rnd(seed){ let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const rand = rnd(26122026);
{
  const posterSpots = [];
  for (let r = 5; r < ROWS; r += 5) posterSpots.push((rowZ(r-1) + rowZ(r))/2);
  posterSpots.push(-1.0, LAST_Z - 1.1);
  posterSpots.forEach(z => {
    for (const side of [-1, 1]) {
      const cell = Math.floor(rand()*8), w = 0.5, h = 0.72;
      const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv;
      for (let i=0;i<uv.count;i++) uv.setXY(i, (cell%4 + uv.getX(i))/4, (Math.floor(cell/4) + uv.getY(i))/2);
      const m = new THREE.Mesh(g, M.poster); m.position.set(side*(WALL_X - 0.012), 1.15 + rand()*0.25, z + (rand()-0.5)*0.12);
      m.rotation.y = -side*Math.PI/2; m.rotation.z = (rand()-0.5)*0.08; scene.add(m);
    }
  });
  // graffiti low on the end walls and the vault foot
  for (const side of [-1, 1]) {
    const g = new THREE.PlaneGeometry(1.4, 0.5); const uv = g.attributes.uv; for (let i=0;i<uv.count;i++) uv.setX(i, uv.getX(i)*0.3 + (side < 0 ? 0.1 : 0.6));
    const m = new THREE.Mesh(g, M.graffiti); m.position.set(side*1.75, 1.45, zBack + 0.02); scene.add(m);
  }
  for (let k = 0; k < 26; k++) {
    const cell = Math.floor(rand()*8);
    const g = new THREE.PlaneGeometry(0.21, 0.3); g.rotateX(-Math.PI/2);
    const uv = g.attributes.uv; for (let i=0;i<uv.count;i++) uv.setXY(i, (cell%4 + uv.getX(i))/4, (Math.floor(cell/4) + uv.getY(i))/2);
    const m = new THREE.Mesh(g, M.paper);
    const side = rand() < 0.5 ? -1 : 1;
    m.position.set(side*(0.55 + rand()*0.8), 0.004 + k*0.0002, ZMAX - 0.6 - rand()*(ZMAX - END_Z - 1));
    m.rotation.y = rand()*6.28; scene.add(m);
  }
  for (const [x, z, s] of [[1.22, rowZ(3) - 0.42, 1], [1.2, rowZ(8) - 0.42, 0.8], [-1.25, rowZ(11) - 0.42, 0.9], [1.3, END_Z + 0.7, 1.1]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.42*s, 0.34*s, 0.36*s), M.box);
    b.position.set(x, 0.17*s, z); b.rotation.y = rand()*0.6 - 0.3; scene.add(b);
    if (s > 0.85) { const b2 = b.clone(); b2.scale.setScalar(0.75); b2.position.y = 0.34*s + 0.13*s; b2.rotation.y += 0.5; scene.add(b2); }
  }
}


/* ---------------- cabinets ---------------- */
const PROFILE = [ // side outline (z forward, y up), metres, traced from the ChatGPT side view
  [-0.40, 0.03], [0.30, 0.03], [0.30, 0.86], [0.46, 0.93], [0.46, 1.00], [0.13, 1.09],
  [0.08, 1.13], [-0.03, 1.58], [0.17, 1.66], [0.17, 1.86], [0.10, 1.93], [-0.40, 1.93],
];
const minZ = -0.40, maxZ = 0.46, H = 1.93;
const sideShape = new THREE.Shape(PROFILE.map(([z, y]) => new THREE.Vector2(z, y)));
const sideGeo = new THREE.ExtrudeGeometry(sideShape, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.006, bevelSegments: 2, curveSegments: 4 });
sideGeo.rotateY(-Math.PI/2); // shape x -> world z, extrusion -> world -x
{ // UVs for the side art: map the outline box to 0..1, flipped per face so art reads correctly from outside
  const pos = sideGeo.attributes.position, nor = sideGeo.attributes.normal, uv = sideGeo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i), y = pos.getY(i), nx = nor.getX(i);
    let u = (z - minZ) / (maxZ - minZ); if (nx > 0) u = 1 - u;
    uv.setXY(i, u, y / H);
  }
}
const cpShape = new THREE.Shape([[0.30, 0.86], [0.46, 0.93], [0.46, 1.00], [0.13, 1.09], [0.10, 1.09], [0.10, 0.86]].map(([z, y]) => new THREE.Vector2(z, y)));
const cpGeo = new THREE.ExtrudeGeometry(cpShape, { depth: 0.656, bevelEnabled: false });
cpGeo.rotateY(-Math.PI/2); cpGeo.translate(0.328, 0, 0);
function quadBetween(a, b, w){ // plane spanning profile points a->b across width w; normal faces forward/up
  const len = Math.hypot(b[0]-a[0], b[1]-a[1]);
  const g = new THREE.PlaneGeometry(w, len);
  const m = new THREE.Mesh(g);
  m.position.set(0, (a[1]+b[1])/2, (a[0]+b[0])/2);
  m.rotation.x = -Math.atan2(b[0]-a[0], b[1]-a[1]);
  return m;
}
const cabinets = [];
const clickables = [];
const screenMats = [];
const sideMats = [];
const screenGeo = new THREE.PlaneGeometry(0.56, 0.42, 16, 12);
{ // bulge the CRT
  const p = screenGeo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i)/0.28, y = p.getY(i)/0.21; p.setZ(i, 0.018*(1 - Math.min(1, (x*x + y*y)*0.5))); }
  screenGeo.computeVertexNormals();
}
const screenShader = {
  vertexShader: /* glsl */`varying vec2 vUv; varying float vDepth; void main(){ vUv = uv; vec4 mv = modelViewMatrix*vec4(position,1.0); vDepth = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: /* glsl */`
    uniform sampler2D map, pressTex; uniform float time, focus, seed, ready, boot; uniform vec3 fogColor; uniform float fogDensity;
    varying vec2 vUv; varying float vDepth;
    void main(){
      vec2 uv = vUv*2.0 - 1.0; uv *= 1.0 + vec2(uv.y*uv.y*0.06, uv.x*uv.x*0.08); uv = uv*0.5 + 0.5;
      float inside = step(0.0, uv.x)*step(uv.x, 1.0)*step(0.0, uv.y)*step(uv.y, 1.0);
      float t = time*0.045 + seed*6.28;
      float s = 1.06 + 0.05*sin(t);
      vec2 o = vec2(sin(t*0.83), cos(t*0.61))*0.025;
      vec2 tuv = (uv - 0.5)/vec2(s*1.0, s*1.333) + 0.5 + o;   // 16:9 art on a 4:3 tube: show the middle
      tuv.x = (tuv.x - 0.5)*0.75 + 0.5;
      vec3 c = texture2D(map, tuv).rgb * ready;
      c = pow(c, vec3(1.25)) * 1.25;            // phosphor contrast
      float scan = 0.78 + 0.22*sin(uv.y*3.14159*300.0);
      c *= scan;
      float m = mod(floor(uv.x*640.0), 3.0);
      c *= mix(vec3(1.0), m < 1.0 ? vec3(1.12,0.94,0.94) : m < 2.0 ? vec3(0.94,1.12,0.94) : vec3(0.94,0.94,1.12), 0.7);
      vec2 d = uv - 0.5; c *= 1.0 - dot(d,d)*1.3;
      c *= 0.96 + 0.04*sin(time*57.0 + seed*40.0);
      float roll = smoothstep(0.0, 0.04, abs(fract(uv.y*0.5 - time*0.08 + seed) - 0.5)); c *= 0.93 + 0.07*roll;
      float blink = step(0.45, fract(time*0.9));
      vec2 puv = vec2((uv.x - 0.2)/0.6, (uv.y - 0.07)/0.13);
      if (puv.x > 0.0 && puv.x < 1.0 && puv.y > 0.0 && puv.y < 1.0) { vec4 p = texture2D(pressTex, puv); c = mix(c, p.rgb*1.6, p.a*(0.35 + 0.65*focus)*blink); }
      c += vec3(0.9,1.0,1.0) * boot * (1.0 - smoothstep(0.0, 0.02 + boot*0.5, abs(uv.y - 0.5)));
      float edge = smoothstep(0.0, 0.02, uv.x)*smoothstep(1.0, 0.98, uv.x)*smoothstep(0.0, 0.02, uv.y)*smoothstep(1.0, 0.98, uv.y);
      c *= edge*inside*(1.05 + focus*0.3);
      float f = exp(-pow(fogDensity*vDepth, 2.0)); c = mix(fogColor, c, clamp(f + 0.4, 0.0, 1.0));
      gl_FragColor = vec4(c, 1.0);
    }`,
};
const marqueeGeo = new THREE.PlaneGeometry(0.64, 0.19);
const bezelGeo = (() => { const m = quadBetween([0.08, 1.13], [-0.03, 1.58], 0.656); return m.geometry; })();
const joyBall = new THREE.SphereGeometry(0.022, 20, 14);
const joyShaft = new THREE.CylinderGeometry(0.005, 0.005, 0.07, 8);
const joyBase = new THREE.CylinderGeometry(0.03, 0.034, 0.012, 20);
const btnGeo = new THREE.CylinderGeometry(0.0145, 0.0145, 0.012, 20);
const btnRim = new THREE.CylinderGeometry(0.018, 0.018, 0.006, 20);
const slotGeo = new THREE.BoxGeometry(0.03, 0.05, 0.012);
const footGeo = new THREE.CylinderGeometry(0.03, 0.035, 0.03, 12);
const slotMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.08, 0.06).multiplyScalar(3.2) });

const pressTex = TX.pressStart;
const CP_A = [0.46, 1.00], CP_B = [0.13, 1.09];
const cpAngle = Math.atan2(CP_B[1] - CP_A[1], CP_A[0] - CP_B[0]); // panel slope
const SCR_A = [0.08, 1.13], SCR_B = [-0.03, 1.58];
const scrAngle = Math.atan2(SCR_A[0] - SCR_B[0], SCR_B[1] - SCR_A[1]);
const SCREEN_LOCAL = new THREE.Vector3(0, (SCR_A[1] + SCR_B[1])/2 + 0.01, (SCR_A[0] + SCR_B[0])/2 + 0.012);
const SCREEN_NORMAL_LOCAL = new THREE.Vector3(0, Math.sin(scrAngle), Math.cos(scrAngle));

GAMES.forEach((g, i) => {
  const side = i % 2 === 0 ? -1 : 1; // even = left wall
  const row = Math.floor(i / 2);
  const cab = new THREE.Group();
  cab.position.set(side * CAB_ORIGIN_X, 0, rowZ(row));
  cab.rotation.y = side < 0 ? Math.PI/2 : -Math.PI/2;
  cab.rotation.y += (rand() - 0.5) * 0.04; // not quite square, like a real floor
  scene.add(cab);

  const art = TX.sideArt(g, i);
  const sideMat = new THREE.MeshStandardMaterial({ map: art.map, roughness: 0.62, roughnessMap: TX.wear, metalness: 0.0 });
  sideMats.push(sideMat);
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(sideGeo, [sideMat, M.chromeTrim]);
    p.position.x = sx > 0 ? 0.35 : -0.328; cab.add(p);
  }
  // body panels
  const body = new THREE.Group(); cab.add(body);
  const kick = new THREE.Mesh(new THREE.PlaneGeometry(0.656, 0.83), new THREE.MeshStandardMaterial({ map: art.front, roughness: 0.65, roughnessMap: TX.wear }));
  kick.position.set(0, 0.03 + 0.415, 0.30); body.add(kick);
  const cp = new THREE.Mesh(cpGeo, [M.black, new THREE.MeshStandardMaterial({ map: art.panel, roughness: 0.4 })]); body.add(cp);
  const bez = new THREE.Mesh(bezelGeo, M.blackGloss); body.add(bez);
  bez.position.set(0, (SCR_A[1] + SCR_B[1])/2, (SCR_A[0] + SCR_B[0])/2 - 0.002); bez.rotation.x = -scrAngle;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(0.656, 0.5), M.wood); top.rotation.x = -Math.PI/2; top.position.set(0, 1.93, -0.15); body.add(top);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(0.656, 1.9), M.wood); back.rotation.y = Math.PI; back.position.set(0, 0.98, -0.40); body.add(back);
  const hood = new THREE.Mesh(new THREE.PlaneGeometry(0.656, 0.215), M.black); hood.position.set(0, 1.62, 0.07); hood.rotation.x = Math.PI/2 + 0.38; body.add(hood);
  // speaker grille strip under the marquee
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.012), M.tube); strip.position.set(0, 1.655, 0.165); body.add(strip);
  // marquee
  const mq = new THREE.Mesh(marqueeGeo, new THREE.MeshBasicMaterial({ map: art.marquee, color: new THREE.Color(1.25, 1.25, 1.25) }));
  mq.position.set(0, 1.765, 0.172); body.add(mq);
  const mqGlass = new THREE.Mesh(marqueeGeo, M.glass); mqGlass.position.set(0, 1.765, 0.178); body.add(mqGlass);
  // screen
  const smat = new THREE.ShaderMaterial({
    uniforms: { map: { value: art.screen }, pressTex: { value: pressTex }, time: { value: 0 }, focus: { value: 0 }, seed: { value: rand() }, ready: { value: 0 }, boot: { value: 0 },
      fogColor: { value: scene.fog.color }, fogDensity: { value: scene.fog.density } },
    vertexShader: screenShader.vertexShader, fragmentShader: screenShader.fragmentShader,
  });
  screenMats.push(smat);
  const scr = new THREE.Mesh(screenGeo, smat);
  scr.position.copy(SCREEN_LOCAL); scr.rotation.x = -scrAngle; body.add(scr);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), M.glass);
  glass.position.copy(SCREEN_LOCAL).addScaledVector(SCREEN_NORMAL_LOCAL, 0.024); glass.rotation.x = -scrAngle; body.add(glass);
  // control panel hardware
  const panel = new THREE.Group(); body.add(panel);
  panel.position.set(0, (CP_A[1] + CP_B[1])/2 + 0.002, (CP_A[0] + CP_B[0])/2);
  panel.rotation.x = cpAngle;
  const jb = new THREE.Mesh(joyBase, M.black); jb.position.set(-0.17, 0.006, 0.0); panel.add(jb);
  const js = new THREE.Mesh(joyShaft, M.shaft); js.position.set(-0.17, 0.04, 0.0); panel.add(js);
  const ball = new THREE.Mesh(joyBall, M.redBall); ball.position.set(-0.17, 0.08, 0.0); panel.add(ball);
  const bpos = [[0.02, 0.025], [0.075, 0.035], [0.13, 0.035], [0.035, -0.03], [0.09, -0.02], [0.145, -0.02]];
  bpos.forEach(([x, z], k) => {
    const rim = new THREE.Mesh(btnRim, M.black); rim.position.set(x, 0.003, z); panel.add(rim);
    const b = new THREE.Mesh(btnGeo, btnMats[k]); b.position.set(x, 0.008, z); panel.add(b);
  });
  // coin door
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.3), new THREE.MeshStandardMaterial({ map: TX.coinDoor, metalness: 0.7, roughness: 0.45 }));
  door.position.set(0, 0.55, 0.303); body.add(door);
  for (const sx of [-0.03, 0.03]) { const sl = new THREE.Mesh(slotGeo, slotMat); sl.position.set(sx, 0.62, 0.306); body.add(sl); }
  for (const [x, z] of [[-0.28, 0.24], [0.28, 0.24], [-0.28, -0.32], [0.28, -0.32]]) { const f = new THREE.Mesh(footGeo, M.black); f.position.set(x, 0.015, z); cab.add(f); }
  // floor glow in front of the cabinet
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.0), new THREE.MeshBasicMaterial({ map: TX.glow, color: 0x000000, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  glow.rotation.x = -Math.PI/2; glow.position.set(0, 0.006, 0.75); cab.add(glow);

  [scr, mq, kick, bez, cp].forEach(m => { m.userData.cab = i; clickables.push(m); });
  cab.updateMatrixWorld(true);
  const screenWorld = SCREEN_LOCAL.clone().applyMatrix4(cab.matrixWorld);
  const normalWorld = SCREEN_NORMAL_LOCAL.clone().transformDirection(cab.matrixWorld);
  cabinets.push({ i, g, side, row, cab, smat, glow, screenWorld, normalWorld, colour: new THREE.Color(0.5, 0.5, 0.6), artReady: art.ready });
  art.ready.then(col => {
    const c = cabinets[i]; c.colour.copy(col);
    glow.material.color.copy(col).multiplyScalar(0.3);
    smat.uniforms.ready.value = 1;
  });
});

/* ---------------- post-processing ---------------- */
const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: HI ? 4 : 0 });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), LO ? 0.35 : 0.42, 0.42, 0.92);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, fade: { value: 0 }, amount: { value: LO ? 0.0 : 1.0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float time, fade, amount; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)))*43758.5453); }
    void main(){
      vec2 d = vUv - 0.5; float r2 = dot(d, d);
      vec2 ca = d * 0.0016 * amount;
      vec3 c = vec3(texture2D(tDiffuse, vUv + ca).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - ca).b);
      c *= 1.0 - r2*1.25;
      c = mix(vec3(dot(c, vec3(0.299,0.587,0.114))), c, 1.08);
      c += (h(vUv*vec2(1920.0,1080.0) + fract(time)*97.0) - 0.5) * 0.03 * amount;
      c *= 1.0 - fade;
      gl_FragColor = vec4(c, 1.0);
    }`,
});
composer.addPass(grade);

/* ---------------- UI ---------------- */
host.insertAdjacentHTML('beforeend', `
 <div class="h-top">
  <span class="h-logo"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="40" width="44" height="16" rx="5" fill="#ff3d4a"/><rect x="29" y="16" width="6" height="28" rx="3" fill="#d9d2e3"/><circle cx="32" cy="14" r="10" fill="#ffc43a"/></svg>Trocadero <b>Arcade</b></span>
  <span class="h-btns">
   <button type="button" class="h-b" id="h-list" title="Show every game as a list (L)">Game list</button>
   <button type="button" class="h-b" id="h-mute"></button>
   <button type="button" class="h-b h-fs" id="h-fs" title="Full screen" aria-label="Full screen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg></button>
  </span>
 </div>
 <div class="h-card" id="h-card" hidden>
  <span class="h-genre" id="h-genre"></span>
  <h2 id="h-title"></h2>
  <p id="h-blurb"></p>
  <button type="button" class="h-play" id="h-play"><span class="h-k">A</span>Play</button>
 </div>
 <div class="h-hint" id="h-hint"></div>
 <div class="h-stick" id="h-stick" hidden><i></i></div>
 <div class="h-fade" id="h-fade"><div id="h-fadetxt"></div></div>
 <div class="h-skip" id="h-skip">Press any key to skip</div>`);
const $ = id => document.getElementById(id);
const card = $('h-card'), hint = $('h-hint'), fadeEl = $('h-fade'), fadeTxt = $('h-fadetxt');
const isPadUser = () => padSeen;
let padSeen = isXbox;
function setHint(){
  hint.innerHTML = padSeen
    ? '<span><b>L</b> stick walk</span><span><b>R</b> stick look</span><span><b>✥</b> next cabinet</span><span><b>A</b> play</span><span><b>Y</b> game list</span>'
    : touchy
    ? '<span>Drag to look</span><span>Left thumb to walk</span><span>Tap a cabinet to go to it, tap again to play</span>'
    : '<span><b>W A S D</b> walk</span><span><b>Drag</b> look</span><span><b>← →</b> next cabinet</span><span><b>Enter</b> play</span><span>Click a cabinet</span>';
}
setHint();

/* ---------------- audio ---------------- */
const audio = new HallAudio(store.get('arcade.mute') === '1');
const muteBtn = $('h-mute');
const showMute = () => { muteBtn.textContent = audio.muted ? 'Sound off' : 'Sound on'; muteBtn.setAttribute('aria-pressed', String(audio.muted)); };
showMute();
muteBtn.addEventListener('click', () => { audio.setMuted(!audio.muted); store.set('arcade.mute', audio.muted ? '1' : '0'); showMute(); if (!audio.muted) audio.tick(); });
['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, () => audio.unlock(), { passive: true }));

/* ---------------- full screen ---------------- */
const fsBtn = $('h-fs');
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
const canFs = !!(R.requestFullscreen || R.webkitRequestFullscreen);
if (!canFs) fsBtn.hidden = true;
fsBtn.addEventListener('click', () => {
  try {
    if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (R.requestFullscreen || R.webkitRequestFullscreen).call(R);
  } catch (e) {}
});

/* ---------------- list view ---------------- */
let running = true;
function toList(){
  sstore.set('arcade.view', 'list');
  running = false; audio.stop();
  R.classList.remove('hall-on');
  host.hidden = true;
  const i = focus >= 0 ? focus : 0;
  window.TrocaderoGames.focus?.(i);
}
function toHall(){
  sstore.set('arcade.view', 'hall');
  R.classList.add('hall-on'); host.hidden = false; running = true; launching = false;
  fadeEl.classList.remove('on'); grade.uniforms.fade.value = 0;
  audio.start(); last = performance.now(); requestAnimationFrame(frame);
}
$('h-list').addEventListener('click', toList);
window.TrocaderoHall = { open: toHall, close: toList };

/* ---------------- camera state ---------------- */
const pos = new THREE.Vector3(0, 1.62, ZMAX);
let yaw = 0, pitch = -0.03;
const vel = new THREE.Vector3();
let glide = null;           // {from, to, yaw0, yaw1, p0, p1, t, dur, done}
let focus = -1, shownFocus = -2;
let introT = -1;
let fromGame = false;
try { const r = document.referrer; if (r && r.indexOf(location.origin + '/') === 0) { const p = new URL(r).pathname; fromGame = !(p === '/' || p === '/index.html'); } } catch (e) {}
if (/[?&]walkin\b/.test(Q)) fromGame = false;
const seen = sstore.get('arcade.hall.seen') === '1';
const lastRepo = store.get('arcade.last');
const lastIdx = GAMES.findIndex(g => g.repo === lastRepo);

function poseFor(i, near){
  const c = cabinets[i];
  const p = c.screenWorld.clone().addScaledVector(new THREE.Vector3(c.normalWorld.x, 0, c.normalWorld.z).normalize(), near ? 0.5 : 1.12);
  p.y = near ? 1.5 : 1.62;
  p.x = THREE.MathUtils.clamp(p.x, -1.35, 1.35);
  const d = c.screenWorld.clone().sub(p);
  const y = Math.atan2(-d.x, -d.z);
  const pt = Math.atan2(d.y, Math.hypot(d.x, d.z));
  return { p, y, pt };
}
function angDiff(a, b){ let d = b - a; while (d > Math.PI) d -= 2*Math.PI; while (d < -Math.PI) d += 2*Math.PI; return d; }
function glideTo(p, y, pt, dur, done){
  glide = { from: pos.clone(), to: p.clone(), yaw0: yaw, yaw1: yaw + angDiff(yaw, y), p0: pitch, p1: pt, t: 0, dur, done };
}
function goToCab(i, sound = true){
  if (i < 0 || i >= N) return;
  const ps = poseFor(i, false);
  glideTo(ps.p, ps.y, ps.pt, 0.85, null);
  lockFocus = i;
  if (sound) audio.tick();
}
let lockFocus = -1;

if (fromGame && lastIdx >= 0) {
  const ps = poseFor(lastIdx, false); pos.copy(ps.p); yaw = ps.y; pitch = ps.pt; lockFocus = lastIdx;
} else if (seen || reduce || CAPTURE) {
  pos.set(0, 1.62, -0.6); yaw = 0;
} else {
  pos.set(0, 1.62, 2.6); yaw = 0; pitch = -0.02; introT = 0;
  $('h-skip').classList.add('on');
}
sstore.set('arcade.hall.seen', '1');

/* ---------------- input ---------------- */
const keys = {};
let lookDrag = null, stick = null, lastTap = 0;
function anyInput(){ if (introT >= 0) endIntro(); }
function endIntro(){
  if (introT < 0) return;
  introT = -1; $('h-skip').classList.remove('on');
  glideTo(new THREE.Vector3(0, 1.62, -0.6), 0, -0.03, 0.6, null);
}
addEventListener('keydown', e => {
  if (!running || e.ctrlKey || e.metaKey || e.altKey) return;
  if (globalThis.TrocaderoPad?.open) return;
  anyInput();
  const k = e.key;
  keys[k.toLowerCase()] = true;
  if (/^Gamepad/.test(k)) { padSeen = true; setHint(); }
  const dir = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd', GamepadDPadLeft: 'l', GamepadDPadRight: 'r', GamepadDPadUp: 'u', GamepadDPadDown: 'd' }[k];
  if (dir) { e.preventDefault(); if (!e.repeat || true) step(dir); return; }
  if (k === 'Enter' || k === ' ' || k === 'GamepadA') { e.preventDefault(); if (!e.repeat) play(); return; }
  if (k === 'l' || k === 'L' || k === 'GamepadY') { e.preventDefault(); toList(); return; }
  if (k === 'GamepadLeftShoulder' || k === 'PageUp') { e.preventDefault(); goToCab(Math.max(0, (focus < 0 ? 0 : focus) - 1)); return; }
  if (k === 'GamepadRightShoulder' || k === 'PageDown') { e.preventDefault(); goToCab(Math.min(N - 1, (focus < 0 ? -1 : focus) + 1)); return; }
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

function step(dir){
  const cur = focus >= 0 ? focus : lockFocus;
  if (cur < 0) { goToCab(0); return; }
  const c = cabinets[cur];
  if (dir === 'u' || dir === 'd') { // turn to the cabinet across the aisle
    const other = c.side < 0 ? cur + 1 : cur - 1;
    if (other >= 0 && other < N) goToCab(other);
    return;
  }
  // left / right on screen: along the same wall
  // facing the left wall (looking -x), screen-right is deeper (-z); facing the right wall, screen-right is back towards the door
  const deeper = (dir === 'r') === (c.side < 0);
  const next = cur + (deeper ? 2 : -2);
  if (next >= 0 && next < N) goToCab(next);
  else if (deeper && cur + 1 < N && c.side < 0) goToCab(cur + 1);
}

const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function pick(x, y){
  const r = canvas.getBoundingClientRect();
  ndc.set(((x - r.left)/r.width)*2 - 1, -((y - r.top)/r.height)*2 + 1);
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(clickables, false)[0];
  return hit && hit.distance < 9 ? hit.object.userData.cab : -1;
}
canvas.addEventListener('pointerdown', e => {
  anyInput();
  const r = canvas.getBoundingClientRect();
  if (e.pointerType === 'touch' && e.clientX < r.left + r.width*0.38 && e.clientY > r.top + r.height*0.45 && !stick) {
    stick = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0 };
    const s = $('h-stick'); s.hidden = false; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.firstChild.style.transform = '';
  } else {
    lookDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: 0, t: performance.now() };
  }
  try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
});
canvas.addEventListener('pointermove', e => {
  if (stick && e.pointerId === stick.id) {
    stick.dx = THREE.MathUtils.clamp((e.clientX - stick.x0)/50, -1, 1); stick.dy = THREE.MathUtils.clamp((e.clientY - stick.y0)/50, -1, 1);
    $('h-stick').firstChild.style.transform = `translate(${stick.dx*34}px,${stick.dy*34}px)`;
    return;
  }
  if (lookDrag && e.pointerId === lookDrag.id) {
    const dx = e.clientX - lookDrag.x, dy = e.clientY - lookDrag.y;
    lookDrag.x = e.clientX; lookDrag.y = e.clientY; lookDrag.moved += Math.abs(dx) + Math.abs(dy);
    if (lookDrag.moved > 6) { glide = null; lockFocus = -1; yaw += dx * 0.0042; pitch = THREE.MathUtils.clamp(pitch + dy * 0.0036, -0.75, 0.6); }
  }
});
function endPointer(e){
  if (stick && e.pointerId === stick.id) { stick = null; $('h-stick').hidden = true; return; }
  if (lookDrag && e.pointerId === lookDrag.id) {
    const tap = lookDrag.moved < 10 && performance.now() - lookDrag.t < 600;
    lookDrag = null;
    if (tap && e.type === 'pointerup') {
      const i = pick(e.clientX, e.clientY);
      if (i >= 0) { if (i === focus && dist(i) < 1.6) play(); else goToCab(i); }
    }
  }
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', e => { e.preventDefault(); anyInput(); glide = null; lockFocus = -1; const f = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)); pos.addScaledVector(f, -Math.sign(e.deltaY) * 0.35); clampPos(); }, { passive: false });
canvas.addEventListener('mousemove', e => { if (lookDrag) return; const i = pick(e.clientX, e.clientY); canvas.style.cursor = i >= 0 ? 'pointer' : 'grab'; });
$('h-play').addEventListener('click', () => play());

function dist(i){ const c = cabinets[i]; return Math.hypot(c.screenWorld.x - pos.x, c.screenWorld.z - pos.z); }
function clampPos(){ pos.x = THREE.MathUtils.clamp(pos.x, -XMAX, XMAX); pos.z = THREE.MathUtils.clamp(pos.z, ZMIN, introT >= 0 ? 3 : ZMAX); }

/* gamepad */
const padHeld = {};
function readPad(){
  let pads = [];
  try { pads = [...(globalThis.TrocaderoPad?.read?.() ?? navigator.getGamepads?.() ?? [])].filter(Boolean); } catch (e) {}
  if (!pads.length) return null;
  const p = pads.find(g => g.buttons.some(b => b.pressed) || g.axes.some(v => Math.abs(v) > 0.3)) || pads[0];
  return p;
}
function padFrame(dt){
  const p = readPad(); if (!p) return { mx: 0, my: 0, lx: 0, ly: 0 };
  const dz = v => Math.abs(v) < 0.18 ? 0 : (v - Math.sign(v)*0.18)/0.82;
  const b = i => !!(p.buttons[i] && p.buttons[i].pressed);
  const out = { mx: dz(p.axes[0] || 0), my: dz(p.axes[1] || 0), lx: dz(p.axes[2] || 0), ly: dz(p.axes[3] || 0) };
  const edge = (k, on, fn) => { if (on && !padHeld[k]) { padHeld[k] = true; fn(); } else if (!on) padHeld[k] = false; };
  const any = p.buttons.some(x => x.pressed) || out.mx || out.my || out.lx || out.ly;
  if (any) { if (!padSeen) { padSeen = true; setHint(); } anyInput(); audio.unlock(); }
  if (globalThis.TrocaderoPad?.open) return { mx: 0, my: 0, lx: 0, ly: 0 };
  edge('a', b(0), () => play());
  edge('y', b(3), () => toList());
  edge('x', b(2), () => { const f = focus >= 0 ? focus : 0; globalThis.TrocaderoPad?.show?.(GAMES[f].repo); });
  edge('lb', b(4), () => goToCab(Math.max(0, (focus < 0 ? 0 : focus) - 1)));
  edge('rb', b(5), () => goToCab(Math.min(N - 1, (focus < 0 ? -1 : focus) + 1)));
  edge('u', b(12), () => step('u')); edge('d', b(13), () => step('d'));
  edge('l', b(14), () => step('l')); edge('r', b(15), () => step('r'));
  return out;
}

/* ---------------- launching a game ---------------- */
let launching = false;
function play(){
  if (launching) return;
  const i = focus >= 0 ? focus : -1;
  if (i < 0) { if (lockFocus >= 0) goToCab(lockFocus); else if (introT < 0) goToCab(nearestAhead()); return; }
  const g = GAMES[i];
  launching = true;
  audio.chime();
  store.set('arcade.last', g.repo);
  try { window.ArcadeStats?.track('game_launch', { game: g.repo, position: i + 1, from: 'hall' }); } catch (e) {}
  if (padSeen) globalThis.TrocaderoPad?.enter?.(g.repo);
  const ps = poseFor(i, true);
  cabinets[i].smat.uniforms.boot.value = 1;
  glideTo(ps.p, ps.y, ps.pt, 0.75, () => {
    fadeTxt.innerHTML = `Loading ${T.esc(g.title)}<small>The bigger games can take a few seconds.</small>`;
    fadeEl.classList.add('on');
    setTimeout(() => {
      if (T.framed) { window.open(T.urlOf(g), '_blank', 'noopener'); setTimeout(() => { launching = false; fadeEl.classList.remove('on'); goToCab(i, false); }, 400); }
      else location.href = T.urlOf(g);
    }, 380);
  });
}
function nearestAhead(){
  let best = 0, bd = 1e9;
  cabinets.forEach(c => { const d = Math.hypot(c.screenWorld.x - pos.x, c.screenWorld.z - pos.z); if (d < bd) { bd = d; best = c.i; } });
  return best;
}
addEventListener('pageshow', e => { if (e.persisted) { launching = false; fadeEl.classList.remove('on'); grade.uniforms.fade.value = 0; if (focus >= 0) goToCab(focus, false); } });

/* ---------------- focus ---------------- */
const fwd = new THREE.Vector3(), tmp = new THREE.Vector3();
function updateFocus(){
  if (lockFocus >= 0) { focus = lockFocus; return; }
  fwd.set(-Math.sin(yaw)*Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw)*Math.cos(pitch));
  let best = -1, bs = 1e9;
  for (const c of cabinets) {
    tmp.copy(c.screenWorld).sub(pos);
    const d = tmp.length(); if (d > 2.4) continue;
    tmp.divideScalar(d);
    const cos = tmp.dot(fwd); if (cos < 0.8) continue;
    const s = d * (2 - cos) * (c.i === focus ? 0.85 : 1);
    if (s < bs) { bs = s; best = c.i; }
  }
  focus = best;
}
function showCard(){
  if (shownFocus === focus) return;
  shownFocus = focus;
  if (focus < 0) { card.hidden = true; return; }
  const g = GAMES[focus];
  $('h-genre').textContent = g.genre; $('h-title').textContent = g.title; $('h-blurb').textContent = g.blurb;
  $('h-play').setAttribute('aria-label', `Play ${g.title}`);
  card.hidden = false; card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
  audio.tick();
}

/* ---------------- resize ---------------- */
function resize(){
  const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight;
  renderer.setSize(w, h, false);
  composer.setSize(w, h);
  bloom.resolution.set(w/(LO ? 3 : 2), h/(LO ? 3 : 2));
  camera.aspect = w/h;
  camera.fov = w/h < 1 ? 78 : 62;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

/* ---------------- frame ---------------- */
let last = performance.now(), elapsed = 0, stepDist = 0, firstFrame = true;
const lightPick = [];
function frame(now){
  if (!running) return;
  requestAnimationFrame(frame);
  const dt = Math.max(0, Math.min(0.05, (now - last)/1000)); last = now; elapsed += dt; // rAF time can be earlier than the setup's clock

  // intro walk through the door
  if (introT >= 0) {
    introT += dt;
    const k = Math.min(1, introT/4.2), e = k < 0.5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2)/2;
    pos.set(Math.sin(introT*1.6)*0.02, 1.62 + Math.sin(introT*7.5)*0.012, THREE.MathUtils.lerp(2.6, -0.6, e));
    yaw = Math.sin(introT*0.7)*0.06; pitch = -0.02 + Math.sin(introT*0.9)*0.015;
    if (k >= 1) { introT = -1; $('h-skip').classList.remove('on'); }
  }

  const pad = padFrame(dt);
  // free walking
  let mx = 0, mz = 0;
  if (keys['w']) mz += 1; if (keys['s']) mz -= 1; if (keys['a']) mx -= 1; if (keys['d']) mx += 1;
  if (keys['q']) yaw += dt*1.6; if (keys['e']) yaw -= dt*1.6;
  mx += pad.mx; mz -= pad.my;
  if (stick) { mx += stick.dx; mz -= stick.dy; }
  if (pad.lx || pad.ly) { glide = null; lockFocus = -1; yaw -= pad.lx * dt * 2.2; pitch = THREE.MathUtils.clamp(pitch - pad.ly * dt * 1.6, -0.75, 0.6); }
  if (mx || mz) {
    if (glide && !glide.done) glide = null;
    lockFocus = -1;
    const len = Math.min(1, Math.hypot(mx, mz));
    const n = Math.hypot(mx, mz), speed = 2.1 * len;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw);
    const wx = (fx*mz + rx*mx)/n, wz = (fz*mz + rz*mx)/n;
    vel.x = THREE.MathUtils.damp(vel.x, wx * speed, 10, dt);
    vel.z = THREE.MathUtils.damp(vel.z, wz * speed, 10, dt);
  } else { vel.x = THREE.MathUtils.damp(vel.x, 0, 12, dt); vel.z = THREE.MathUtils.damp(vel.z, 0, 12, dt); }
  if (introT < 0 && !glide) { pos.x += vel.x*dt; pos.z += vel.z*dt; clampPos(); }
  const moving = Math.hypot(vel.x, vel.z);
  if (glide) {
    glide.t += dt/glide.dur;
    const k = Math.min(1, glide.t), e = 1 - Math.pow(1 - k, 3);
    pos.lerpVectors(glide.from, glide.to, e);
    yaw = THREE.MathUtils.lerp(glide.yaw0, glide.yaw1, e);
    pitch = THREE.MathUtils.lerp(glide.p0, glide.p1, e);
    if (k >= 1) { const d = glide.done; glide = null; if (d) d(); }
  }
  // head bob + footsteps
  const walkAmt = Math.max(moving/2.1, glide ? 0.6 : 0);
  stepDist += (moving + (glide ? 1.2 : 0)) * dt;
  if (stepDist > 0.72) { stepDist = 0; if (introT < 0) audio.step(); }
  camera.position.set(pos.x, pos.y + (introT < 0 ? Math.sin(elapsed*9)*0.012*walkAmt : 0), pos.z);
  camera.rotation.set(pitch, yaw, Math.sin(elapsed*4.5)*0.0025*walkAmt);

  updateFocus();
  showCard();

  // screens + their light on the floor and nearby faces
  lightPick.length = 0;
  for (const c of cabinets) {
    const u = c.smat.uniforms;
    u.time.value = elapsed;
    u.focus.value = THREE.MathUtils.damp(u.focus.value, c.i === focus ? 1 : 0, 6, dt);
    if (u.boot.value > 0 && !launching) u.boot.value = Math.max(0, u.boot.value - dt*2);
    const d = Math.hypot(c.screenWorld.x - pos.x, c.screenWorld.z - pos.z);
    lightPick.push([d, c]);
    const flick = 0.85 + 0.15*Math.sin(elapsed*3 + c.i);
    c.glow.material.color.copy(c.colour).multiplyScalar((0.18 + u.focus.value*0.22) * flick);
  }
  lightPick.sort((a, b) => a[0] - b[0]);
  screenLights.forEach((L, k) => {
    const c = lightPick[k] && lightPick[k][1]; if (!c) return;
    L.position.copy(c.screenWorld).addScaledVector(c.normalWorld, 0.7); L.position.y -= 0.35;
    L.color.copy(c.colour).lerp(new THREE.Color(1, 1, 1), 0.25);
    L.intensity = (1.6 + c.smat.uniforms.focus.value*1.2) * (0.9 + 0.1*Math.sin(elapsed*13 + c.i));
  });
  // fluorescent flicker on one tube
  bulbMat.color.setRGB(1.0, 0.55, 0.2).multiplyScalar(5 * (0.96 + 0.04*Math.sin(elapsed*23) * Math.sin(elapsed*7.3)));
  haze.forEach((h, k) => { h.material.opacity = 0.13 + 0.04*Math.sin(elapsed*0.4 + k); h.position.x = Math.sin(elapsed*0.07 + k)*0.3; });

  if (floor.material.uniforms?.time) floor.material.uniforms.time.value = elapsed;
  grade.uniforms.time.value = elapsed;
  grade.uniforms.fade.value = THREE.MathUtils.damp(grade.uniforms.fade.value, launching && !glide ? 1 : 0, 8, dt);
  audio.update(pos, yaw, cabinets, focus, dt);

  composer.render(dt);
  if (firstFrame) { firstFrame = false; R.classList.remove('hall-boot'); }
}
audio.start();
requestAnimationFrame(frame);

// hooks for checks and screenshots
window.__hall = {
  tier, cabinets: N,
  goTo: i => goToCab(i, false),
  pose: (x, z, y, p) => { glide = null; lockFocus = -1; introT = -1; pos.set(x, 1.62, z); yaw = y; pitch = p ?? -0.03; },
  state: () => ({ x: pos.x, z: pos.z, yaw, pitch, focus, launching, intro: introT }),
  ready: () => Promise.all(cabinets.map(c => c.artReady)),
  pick: (x, y) => pick(x, y),
  noLaunch: () => { T.urlOf = () => 'about:blank#launched'; },
};
}
