/* Trocadero Arcade: the walk-in hall (26 Dec 2026).
   A photoreal-styled basement arcade you walk into from the front page. Every cabinet
   runs one of the arcade's games: walk up to it (or tap it) and press A / Enter / Play.
   Built with three.js; bundled to hall/hall.js by build.mjs. Source of truth: hall/src/hall.js */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { buildTextures } from './textures.js';
import { HazePass } from './haze.js';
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
  // signs and marquees are drawn with the site's fonts, so give them a moment to arrive
  const fontsIn = document.fonts ? Promise.all(['700 100px Rubik', '500 100px Rubik', '100px Bungee', '40px "Press Start 2P"'].map(f => document.fonts.load(f).catch(() => 0))) : Promise.resolve();
  Promise.race([fontsIn, new Promise(r => setTimeout(r, 1200))]).then(() => { try { start(); } catch (e) { giveUp(e); } });
}

const HT = (window.__hallT = { load: performance.now() }); // start-up timings, read by tests
function start(){
HT.start = performance.now();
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
scene.fog = new THREE.FogExp2(0x0d0b0a, LO ? 0.022 : 0.024);

const camera = new THREE.PerspectiveCamera(62, 16/9, 0.05, 60);
camera.rotation.order = 'YXZ';

const pmrem = new THREE.PMREMGenerator(renderer);
// Every environment map in the hall is made at one size, so materials compile once instead of once per map size.
const ENV_SIZE = LO ? 64 : 128;
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04, 0.1, 100, { size: ENV_SIZE }).texture;
scene.environment = envTex;
scene.environmentIntensity = 0.22;

const TX = buildTextures(THREE, renderer);
HT.textures = performance.now(); HT.pTex = renderer.info.programs.length;
const texReady = TX.ready().then(() => { HT.tex = performance.now(); });

/* ---------------- layout ---------------- */
const WALL_X = 2.5;
const CAB_BACK_X = 2.36;            // cabinet backs against the walls
const CAB_ORIGIN_X = CAB_BACK_X - 0.40;
const ROWS = Math.ceil(N / 2);
const rowZ = r => -1.9 - r*0.80 - Math.floor(r/5)*1.05;
const LAST_Z = rowZ(ROWS - 1);
const END_Z = LAST_Z - 3.2;          // far wall
const ZMAX = 1.1, ZMIN = LAST_Z - 0.9;
const INTRO_Z = 4.75, INTRO_LEN = 8.2; // the walk-in starts on the street steps (4th step down)
const XMAX = 1.18;

/* ---------------- materials ---------------- */
// soot clouds, damp patches and a blackened crown, sampled in world space so the 1.8 m brick tile never reads as a repeat
function withMacro(mat, amount){
  mat.onBeforeCompile = sh => {
    sh.uniforms.tMacro = { value: TX.macro };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos; uniform sampler2D tMacro; float dampK;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        vec3 mac = texture2D(tMacro, vec2(vWPos.z*0.045 + vWPos.x*0.02, vWPos.y*0.11 + vWPos.x*0.05)).rgb;
        float crown = smoothstep(2.2, 3.5, vWPos.y);
        float streak = texture2D(tMacro, vec2(vWPos.z*0.55 + vWPos.x*0.3, vWPos.y*0.018)).b;      // water runs down from the crown
        float sootK = mix(0.32, 1.18, smoothstep(0.28, 0.72, mac.r)) * mix(1.0, 0.55, crown) * mix(1.0, 0.62, smoothstep(0.52, 0.7, streak) * smoothstep(0.6, 2.4, vWPos.y));
        dampK = smoothstep(0.58, 0.72, mac.g) * ${amount.toFixed(2)};
        diffuseColor.rgb *= sootK * mix(1.0, 0.7, dampK);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= mix(1.0, 0.6, dampK); roughnessFactor = max(roughnessFactor, 0.6);')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular *= 0.35;'); // old stock brick is matte: full highlights made it look glazed
  };
  return mat;
}
const M = {
  brick: withMacro(new THREE.MeshStandardMaterial({ map: TX.brickC, normalMap: TX.brickN, normalScale: new THREE.Vector2(0.85, 0.85), roughnessMap: TX.brickR, roughness: 1, color: 0xffffff }), 1),
  tileWall: new THREE.MeshStandardMaterial({ map: TX.wallTile, roughness: 0.35, color: 0xd8d4c8 }),
  ceil: new THREE.MeshStandardMaterial({ map: TX.concrete, roughness: 0.95, color: 0x8a8a86 }),
  duct: new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.8, roughness: 0.55, map: TX.ductC, bumpMap: TX.ductB, bumpScale: 1.5 }),
  pipe: new THREE.MeshStandardMaterial({ color: 0x3a3d3f, metalness: 0.6, roughness: 0.5 }),
  cable: new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.7 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: 0.7, map: TX.woodDark }),
  black: new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.55 }),
  blackGloss: new THREE.MeshStandardMaterial({ color: 0x060607, roughness: 0.55, metalness: 0.0 }),
  bezel: new THREE.MeshStandardMaterial({ color: 0x030303, roughness: 0.62, metalness: 0.0, envMapIntensity: 0.15 }), // satin black: at grazing angles a glossier one read as grey plastic
  shroud: new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 0.9, side: THREE.BackSide }),
  none: new THREE.MeshBasicMaterial({ visible: false }),
  blackDS: new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.6, side: THREE.DoubleSide }),
  metal: new THREE.MeshStandardMaterial({ color: 0x8b8d91, metalness: 0.9, roughness: 0.35, map: TX.grime }),
  chromeTrim: new THREE.MeshStandardMaterial({ color: 0xb08a3a, metalness: 0.75, roughness: 0.38 }),
  shaft: new THREE.MeshStandardMaterial({ color: 0xc8c8cc, metalness: 0.9, roughness: 0.25 }),
  redBall: new THREE.MeshPhysicalMaterial({ color: 0xd8121c, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.06, metalness: 0, specularIntensity: 0.6, transparent: true, opacity: 0.05, envMapIntensity: 0.5, depthWrite: false }),
  tube: new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1).multiplyScalar(2.4) }),
  tubeTeal: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.75, 1.0, 0.95).multiplyScalar(2.2) }),
  neonRed: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.06, 0.08).multiplyScalar(4.5) }),
  paper: new THREE.MeshStandardMaterial({ map: TX.flyers, color: 0x403c38, roughness: 0.3, transparent: true, alphaTest: 0.4 }), // soggy flyers, darkened by the wet
  box: new THREE.MeshStandardMaterial({ map: TX.cardboard, roughness: 0.92 }),
  poster: new THREE.MeshStandardMaterial({ map: TX.posters, roughness: 0.85, transparent: true, alphaTest: 0.3 }),
  graffiti: new THREE.MeshStandardMaterial({ map: TX.graffiti, roughness: 0.8, transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
};
M.glass.userData.noSpec = true;
// The screen's own spill light sits in front of the tube; on real CRT glass you see the room, not a hot dot from the
// tube itself, so glass keeps its environment reflection but drops direct-light highlights.
M.bezel.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular *= 0.2;'); };
M.glass.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular = vec3(0.0);'); };
const BTN_COLS = [0xe4262f, 0xf3c623, 0x2a7de1, 0xe4262f, 0xf3c623, 0x2a7de1];
const btnMats = BTN_COLS.map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15, emissive: c, emissiveIntensity: 0.08 }));

/* ---------------- floor: wet clay pavers with a real reflection ---------------- */
const floorLen = ZMAX + 0.6 - END_Z;
const floorGeo = new THREE.PlaneGeometry(WALL_X*2, floorLen); // Reflector needs the plane's own +Z as its normal, so rotate the mesh, not the geometry
{ const uv = floorGeo.attributes.uv, p = floorGeo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i)/1.6, p.getY(i)/1.6); }
let reflector = null;
if (!LO) {
  reflector = new Reflector(floorGeo, {
    clipBias: 0.003,
    textureWidth: Math.round(innerWidth * DPR * (HI ? 0.6 : 0.4)),
    textureHeight: Math.round(innerHeight * DPR * (HI ? 0.6 : 0.4)),
    multisample: 0,
  });
}
const reflTM = reflector ? reflector.material.uniforms.textureMatrix : null;
const floorMat = new THREE.MeshStandardMaterial({ map: TX.paverC, normalMap: TX.paverN, normalScale: new THREE.Vector2(1, 1), roughness: 1, metalness: 0, envMapIntensity: LO ? 1.0 : 0.3 });
if (reflector) floorMat.defines = Object.assign(floorMat.defines || {}, { HAS_REFL: '' });
floorMat.onBeforeCompile = sh => {
  sh.uniforms.tData = { value: TX.paverD };
  sh.uniforms.tMacro = { value: TX.macro };
  if (reflector) { sh.uniforms.tRefl = { value: reflector.getRenderTarget().texture }; sh.uniforms.textureMatrix = reflTM; }
  // Lights in this scene stand in for screens, neon and bulbs; on wet floor their real reflections come from the mirror
  // pass, so point-light highlights (hot dots in mid-air positions) are dropped wherever the mirror exists.
  if (reflector) sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular = vec3(0.0);');
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', '#include <common>\nuniform mat4 textureMatrix; varying vec4 vUvR; varying vec3 vWPos;')
    .replace('#include <project_vertex>', '#include <project_vertex>\nvUvR = textureMatrix * vec4(position, 1.0); vWPos = (modelMatrix * vec4(position, 1.0)).xyz;');
  sh.fragmentShader = sh.fragmentShader
    .replace('#include <common>', '#include <common>\nuniform sampler2D tData, tMacro, tRefl; varying vec4 vUvR; varying vec3 vWPos; float wetK, puddle;')
    .replace('#include <roughnessmap_fragment>', `
      vec4 dat = texture2D(tData, vMapUv);
      vec3 mac = texture2D(tMacro, vWPos.xz*0.09 + vec2(0.31, 0.17)).rgb;
      float damp = smoothstep(0.3, 0.55, mac.g);                                   // most of the floor is damp
      puddle = smoothstep(0.56, 0.63, mac.g + (dat.b - 0.55)*0.35 + (mac.b - 0.5)*0.08); // standing water in the dips
      wetK = clamp(max(max(dat.r*damp*0.7, puddle), damp*0.4), 0.0, 1.0);
      float roughnessFactor = mix(mix(dat.g, 0.3, damp*0.8), 0.05, puddle);   // mirror only in the puddles, satin where it's just damp
      diffuseColor.rgb *= mix(1.0, 0.45, wetK) * mix(0.75, 1.2, mac.b) * mix(0.7, 1.1, mac.r);`)
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, nonPerturbedNormal, puddle*0.94));')
    .replace('#include <opaque_fragment>', `
      #ifdef HAS_REFL
      vec2 dist = (normal.xy - nonPerturbedNormal.xy) * 0.32;                       // each paver's tilt breaks the mirror into strips
      vec4 pr = vUvR; pr.xy += dist * pr.w;
      float bl = (roughnessFactor*0.05 + 0.0015) * pr.w;
      vec3 refl = texture2DProj(tRefl, pr).rgb * 0.30
        + texture2DProj(tRefl, pr + vec4(bl, 0.0, 0.0, 0.0)).rgb * 0.12 + texture2DProj(tRefl, pr - vec4(bl, 0.0, 0.0, 0.0)).rgb * 0.12
        + texture2DProj(tRefl, pr + vec4(0.0, bl*3.0, 0.0, 0.0)).rgb * 0.13 + texture2DProj(tRefl, pr - vec4(0.0, bl*3.0, 0.0, 0.0)).rgb * 0.13
        + texture2DProj(tRefl, pr + vec4(0.0, bl*6.0, 0.0, 0.0)).rgb * 0.10 + texture2DProj(tRefl, pr - vec4(0.0, bl*6.0, 0.0, 0.0)).rgb * 0.10;
      float NdV = clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0);
      float F = 0.02 + 0.98*pow(1.0 - NdV, 5.0);
      refl = min(refl, vec3(5.0));                                                 // no fireflies from bulbs through tilted pavers
      outgoingLight += refl * (F*0.85 + 0.05) * mix(0.1, 1.0, max(puddle, dat.r*damp*0.5)) * (1.0 - roughnessFactor*0.7);
      #endif
      #include <opaque_fragment>`);
};
let floor = reflector || new THREE.Mesh(floorGeo, floorMat);
floor.material = floorMat; floorMat.userData.noSpec = true; // the mirror already shows the bulbs
floor.rotation.x = -Math.PI/2; floor.position.z = (ZMAX + 0.6 + END_Z)/2;
scene.add(floor);

const bulbGeo0 = new THREE.SphereGeometry(0.035, 12, 10);
/* ---------------- room shell: a Victorian railway arch (Philip picked draft 3) ---------------- */
const room = new THREE.Group(); scene.add(room);
const SPRING = 1.8, APEX = 3.6;                       // vault springs from the walls at 1.8 m, crown at 3.6 m
const VR = (WALL_X*WALL_X + (APEX - SPRING)**2) / (2*(APEX - SPRING));
const VCY = APEX - VR;                                 // circle centre height
const VA = Math.asin(WALL_X / VR);                     // half angle of the arch
const vaultY = x => VCY + Math.sqrt(Math.max(0, VR*VR - x*x));
const wallXAt = y => y <= SPRING ? WALL_X : Math.sqrt(Math.max(0, VR*VR - (y - VCY)**2)); // inner face of the arch at height y
const zFront = ZMAX + 0.6, zBack = END_Z;
const hallLen = zFront - zBack, zMid = (zFront + zBack)/2;
function vaultGeo(a0, a1, z0, z1, segA, segZ){
  const g = new THREE.BufferGeometry(), pos = [], uv = [], nor = [], idx = [];
  for (let j = 0; j <= segZ; j++) for (let i = 0; i <= segA; i++) {
    const a = a0 + (a1 - a0)*i/segA, z = z0 + (z1 - z0)*j/segZ;
    pos.push(VR*Math.sin(a), VCY + VR*Math.cos(a), z);
    nor.push(-Math.sin(a), -Math.cos(a), 0);
    uv.push(z/1.8, (a*VR)/1.8);                            // courses run along the length, like the photo
  }
  for (let j = 0; j < segZ; j++) for (let i = 0; i < segA; i++) {
    const a = j*(segA + 1) + i, b = a + 1, c = a + segA + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}
const vaultMat = withMacro(M.brick.clone(), 1);
room.add(new THREE.Mesh(vaultGeo(-VA, VA, zBack, zFront, 48, 24), vaultMat));
function wall(w, h, mat, x, y, z, ry){
  const g = new THREE.PlaneGeometry(w, h);
  const uv = g.attributes.uv; for (let i=0;i<uv.count;i++) uv.setXY(i, uv.getX(i)*w/1.8, uv.getY(i)*h/1.8);
  const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.rotation.y = ry; room.add(m); return m;
}
wall(hallLen, SPRING, M.brick, -WALL_X, SPRING/2, zMid, Math.PI/2);
wall(hallLen, SPRING, M.brick,  WALL_X, SPRING/2, zMid, -Math.PI/2);
// end walls: a brick face filling the arch, with a smaller arched opening in each
const revealMat = withMacro(M.brick.clone(), 1); revealMat.side = THREE.DoubleSide;
const thresholdMat = new THREE.MeshStandardMaterial({ map: TX.concrete, color: 0x7a746c, roughness: 0.45 });
function archFace(z, facing, openW, openH, mat){
  const s = new THREE.Shape(); s.moveTo(-WALL_X, 0); s.lineTo(WALL_X, 0); s.lineTo(WALL_X, SPRING);
  for (let k = 0; k <= 32; k++) { const a = VA - 2*VA*k/32; s.lineTo(VR*Math.sin(a), VCY + VR*Math.cos(a)); }
  s.lineTo(-WALL_X, 0);
  const hole = new THREE.Path(); const hr = openW/2, hs = openH - hr;
  hole.moveTo(-hr, 0); hole.lineTo(-hr, hs); hole.absarc(0, hs, hr, Math.PI, 0, true); hole.lineTo(hr, 0); hole.lineTo(-hr, 0);
  s.holes.push(hole);
  const g = new THREE.ShapeGeometry(s, 24);
  const uv = g.attributes.uv, p = g.attributes.position; for (let i=0;i<uv.count;i++) uv.setXY(i, p.getX(i)/1.8, p.getY(i)/1.8);
  const m = new THREE.Mesh(g, mat); m.position.z = z; if (facing < 0) m.rotation.y = Math.PI; room.add(m);
  { const outer = new THREE.Mesh(g, mat); outer.position.z = z + facing*0.45; outer.rotation.y = facing < 0 ? 0 : Math.PI; room.add(outer); } // the wall has a far side too (you see it from outside during the walk-in)
  // brick reveal around the opening
  const rv = new THREE.Mesh(new THREE.CylinderGeometry(hr, hr, 0.45, 24, 1, true, -Math.PI/2, Math.PI), revealMat);
  rv.rotation.x = -Math.PI/2; rv.position.set(0, hs, z - facing*0.22); room.add(rv);
  for (const sx of [-hr, hr]) { const j = new THREE.Mesh(new THREE.PlaneGeometry(0.45, hs), revealMat); j.position.set(sx, hs/2, z - facing*0.22); j.rotation.y = sx < 0 ? Math.PI/2 : -Math.PI/2; room.add(j); }
  // worn stone threshold through the thickness of the wall (was a black gap)
  const th = new THREE.Mesh(new THREE.PlaneGeometry(hr*2 + 0.02, 0.47), thresholdMat); th.rotation.x = -Math.PI/2; th.position.set(0, 0.006, z - facing*0.22); room.add(th);
  return { hr, hs };
}
const endFace = archFace(zBack, 1, 1.7, 2.7, M.brick);
const frontFace = archFace(zFront, -1, 2.3, 3.0, M.brick);
const outsideLamp = new THREE.Vector3(), exitGlow = new THREE.Vector3(); // for the haze
{ // beyond the far opening: a short back corridor to a fire door under a green exit sign
  const er = endFace.hr, es = endFace.hs, eLen = 2.8, ez = zBack - 0.45;
  const ev = new THREE.CylinderGeometry(er, er, eLen, 20, 1, true, -Math.PI/2, Math.PI);
  { const uv = ev.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i)*Math.PI*er/1.8, uv.getY(i)*eLen/1.8); }
  const evMat = withMacro(M.brick.clone(), 1); evMat.side = THREE.BackSide;
  const evM = new THREE.Mesh(ev, evMat); evM.rotation.x = -Math.PI/2; evM.position.set(0, es, ez - eLen/2); room.add(evM);
  for (const sx of [-1, 1]) wall(eLen, es, M.brick, sx*er, es/2, ez - eLen/2, -sx*Math.PI/2);
  const ef = new THREE.PlaneGeometry(er*2, eLen); { const uv = ef.attributes.uv, p = ef.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i)/1.6, p.getY(i)/1.6); }
  const efm = new THREE.Mesh(ef, new THREE.MeshStandardMaterial({ map: TX.paverC, normalMap: TX.paverN, roughness: 0.3, color: 0x8a8a8a })); efm.rotation.x = -Math.PI/2; efm.position.set(0, 0.001, ez - eLen/2); room.add(efm);
  // end wall with the fire door
  const endW = new THREE.Mesh(new THREE.PlaneGeometry(er*2, es + er), M.brick); endW.position.set(0, (es + er)/2, ez - eLen); room.add(endW);
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x4a4d50, roughness: 0.55, metalness: 0.5, map: TX.grime });
  const fd = new THREE.Mesh(new THREE.BoxGeometry(0.92, 2.04, 0.05), doorMat); fd.position.set(0, 1.02, ez - eLen + 0.03); room.add(fd);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.06, 0.06), new THREE.MeshStandardMaterial({ color: 0xb8b8b8, metalness: 0.9, roughness: 0.35 })); bar.position.set(0, 1.0, ez - eLen + 0.09); room.add(bar);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.02, 2.1, 0.03), new THREE.MeshStandardMaterial({ color: 0x1c1d1f, roughness: 0.6 })); frame.position.set(0, 1.05, ez - eLen + 0.012); room.add(frame);
  const ex = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.05), [M.black, M.black, M.black, M.black, new THREE.MeshBasicMaterial({ map: TX.exitSign, color: new THREE.Color(1.6, 1.6, 1.6) }), M.black]);
  ex.position.set(0, 2.32, ez - eLen + 0.05); room.add(ex);
  const exL = new THREE.PointLight(0x40ff70, 1.6, 3.5, 2); exL.position.set(0, 2.2, ez - eLen + 0.4); room.add(exL); exitGlow.copy(exL.position);
  const warm = new THREE.PointLight(0xffb070, 2.5, 4.5, 2); warm.position.set(0, es + er - 0.25, ez - 1.2); room.add(warm);
  const wb = new THREE.Mesh(bulbGeo0, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.6, 0.25).multiplyScalar(4) })); wb.position.copy(warm.position); wb.position.y += 0.05; room.add(wb);
  // street darkness behind the entrance
  // outside the entrance: a short brick passage and steps up to the street, under a cold bulkhead lamp
  const pr = frontFace.hr, ps = frontFace.hs, pLen = 3.4, z0 = zFront + 0.45;
  const pv = new THREE.CylinderGeometry(pr, pr, pLen, 24, 1, true, -Math.PI/2, Math.PI);
  { const uv = pv.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i)*Math.PI*pr/1.8, uv.getY(i)*pLen/1.8); }
  const pvMat = withMacro(M.brick.clone(), 1); pvMat.side = THREE.BackSide;
  const pvM = new THREE.Mesh(pv, pvMat); pvM.rotation.x = -Math.PI/2; pvM.position.set(0, ps, z0 + pLen/2); room.add(pvM);
  for (const sx of [-1, 1]) wall(pLen, ps, M.brick, sx*pr, ps/2, z0 + pLen/2, -sx*Math.PI/2);
  const pfMat = new THREE.MeshStandardMaterial({ map: TX.paverC, normalMap: TX.paverN, roughness: 0.35, color: 0x9a9a9a });
  const pf = new THREE.PlaneGeometry(pr*2, pLen); { const uv = pf.attributes.uv, p = pf.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i)/1.6, p.getY(i)/1.6); }
  const pfm = new THREE.Mesh(pf, pfMat); pfm.rotation.x = -Math.PI/2; pfm.position.set(0, 0.001, z0 + pLen/2); room.add(pfm);
  const stepMat = new THREE.MeshStandardMaterial({ color: 0x5b5652, roughness: 0.6, map: TX.concrete });
  for (let k = 0; k < 6; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(pr*2, 0.17*(k + 1), 0.3), stepMat); st.position.set(0, 0.085*(k + 1), z0 + 1.7 + k*0.3); room.add(st); }
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(pr*2, ps + pr), new THREE.MeshBasicMaterial({ map: TX.street, fog: false, color: new THREE.Color(0.85, 0.85, 0.9) }));
  sky.position.set(0, (ps + pr)/2 + 0.6, z0 + pLen - 0.01); sky.rotation.y = Math.PI; room.add(sky);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.06), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.8, 0.9, 1.0).multiplyScalar(2.2) }));
  lamp.position.set(0, ps + pr - 0.12, z0 + 1.4); lamp.rotation.x = Math.PI/2; room.add(lamp);
  const cold = new THREE.PointLight(0xdfe4ff, 8, 7, 2); cold.position.set(0, ps + pr - 0.35, z0 + 1.6); room.add(cold); outsideLamp.copy(cold.position);
  // sodium street light spilling down the steps from outside, so the way out reads as a way out
  const street = new THREE.PointLight(0xffb468, 14, 6, 2); street.position.set(0.3, ps + pr - 0.2, z0 + pLen - 0.3); room.add(street);
  // wet stone nosings catch the light on each step
  for (let k = 0; k < 6; k++) { const n = new THREE.Mesh(new THREE.BoxGeometry(pr*2 - 0.02, 0.025, 0.05), new THREE.MeshStandardMaterial({ color: 0x8a8580, roughness: 0.25 })); n.position.set(0, 0.17*(k + 1) - 0.012, z0 + 1.7 + k*0.3 - 0.13); room.add(n); }
}
// ducts and cables along the vault (right of the crown, like the photo)
{
  const dx = 1.05, dy = vaultY(1.05) - 0.34;
  const dLen = hallLen - 3.2, dMid = zBack + 3.2 + dLen/2;   // stops short of the far wall and turns up into the vault
  const dGeo = new THREE.CylinderGeometry(0.22, 0.22, dLen, 32, 1, true);
  { const uv = dGeo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i)*dLen/1.2); }
  const duct = new THREE.Mesh(dGeo, M.duct);
  duct.rotation.x = Math.PI/2; duct.position.set(dx, dy, dMid); room.add(duct);
  const elbow = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.22, 12, 16, Math.PI/2), M.duct);
  elbow.rotation.y = Math.PI/2; elbow.position.set(dx, dy + 0.3, zBack + 3.2); room.add(elbow);
  for (let z = zFront; z > zBack + 3.3; z -= 1.5) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.012, 6, 24), M.metal); band.position.set(dx, dy, z); room.add(band); }
  for (let z = zFront - 0.75; z > zBack + 3.4; z -= 1.5) { // hanger: two drop rods and a strap under the duct
    for (const ox of [-0.24, 0.24]) { const top = vaultY(dx + ox), len = top - dy; const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, len, 5), M.metal); rod.position.set(dx + ox, dy + len/2, z); room.add(rod); }
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.228, 0.008, 4, 20, Math.PI), M.metal); strap.rotation.z = Math.PI; strap.position.set(dx, dy, z); room.add(strap);
  }
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, hallLen, 10), M.pipe);
  p1.rotation.x = Math.PI/2; p1.position.set(1.62, vaultY(1.62) - 0.12, zMid); room.add(p1);
  for (let k = 0; k < 3; k++) {
    const pts = []; const x = -0.9 + k*0.28;
    for (let z = zFront; z >= zBack; z -= 0.5) pts.push(new THREE.Vector3(x, vaultY(x) - 0.06 - 0.14*Math.abs(Math.sin((z + k)*0.8)), z));
    room.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, 0.011, 5), M.cable));
  }
}

/* ---------------- lights: hanging Edison bulbs ---------------- */
const hemi = new THREE.HemisphereLight(0x6a4a36, 0x140a06, 0.04); scene.add(hemi);
const bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.55, 0.2).multiplyScalar(9) });
// ST64-style squirrel-cage filament bulb: clear amber glass, a glowing filament cage, brass E27 cap
const bulbGeo = new THREE.LatheGeometry([[0.0, -0.075], [0.018, -0.072], [0.03, -0.062], [0.036, -0.045], [0.037, -0.025], [0.033, -0.005], [0.022, 0.012], [0.015, 0.024], [0.0145, 0.03]].map(([r, y]) => new THREE.Vector2(r, y)), 20);
const glassBulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.075, 0.035, 0.012), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const capGeo = new THREE.CylinderGeometry(0.0135, 0.0135, 0.026, 12); capGeo.translate(0, 0.043, 0);
const capMat = new THREE.MeshStandardMaterial({ color: 0x8a6a3a, metalness: 1, roughness: 0.35 }); capMat.userData.bulbs = true; // its own bulb would blow it out
const filGeo = (() => { // eight vertical loops between two small rings, like the real cage
  const pts = [], loops = 8, segs = 96;
  for (let i = 0; i <= segs; i++) { const t = i/segs, a = t*Math.PI*2, w = 0.5 - 0.5*Math.cos(t*Math.PI*2*loops);
    const r = 0.004 + 0.012*w; pts.push(new THREE.Vector3(Math.cos(a)*r, -0.052 + 0.034*w, Math.sin(a)*r)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 240, 0.0009, 3, true);
})();
const bulbs = [];
const BULB_POS = [];      // every bulb lights the room through bulbify(), no point-light budget needed
let bk = 0;
for (let z = zFront - 1.2; z > zBack + 0.6; z -= 2.1, bk++) {
  for (const sx of [-1.15, 1.15]) {
    const top = vaultY(sx), drop = 0.45 + (bk % 3)*0.12;
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, drop, 4), M.cable); cord.position.set(sx, top - drop/2, z); room.add(cord);
    const b = new THREE.Group(); b.position.set(sx, top - drop - 0.04, z); room.add(b); bulbs.push(b);
    b.add(new THREE.Mesh(bulbGeo, glassBulbMat), new THREE.Mesh(capGeo, capMat));
    const fil = new THREE.Mesh(filGeo, bulbMat); fil.rotation.y = bk*1.7 + sx; b.add(fil);
    BULB_POS.push(b.position.clone().add(new THREE.Vector3(0, -0.035, 0)));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: TX.glow, color: 0xff9a4a, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.scale.setScalar(0.34); halo.position.copy(b.position).y -= 0.035; room.add(halo);
  }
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
  const s = neonSign(TX.neonTrocadero, 2.6, 0.57, new THREE.Color(1.5, 1.5, 1.5));
  s.position.set(0, endFace.hs + endFace.hr + 0.3, zBack + 0.03); scene.add(s);
  // soft red wash on the brick (radial, no card edge), the mounting rail, and the cable down to a transformer box
  const back = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.6), new THREE.MeshBasicMaterial({ map: TX.glow, color: new THREE.Color(0.24, 0.03, 0.035), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  back.position.copy(s.position); back.position.z -= 0.012; scene.add(back);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.035, 0.03), M.black); rail.position.copy(s.position); rail.position.y -= 0.17; rail.position.z -= 0.02; scene.add(rail);
  const tb = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.1), new THREE.MeshStandardMaterial({ color: 0x2a2b2d, roughness: 0.5, metalness: 0.6 })); tb.position.set(1.65, s.position.y - 0.45, zBack + 0.05); scene.add(tb);
  const cab0 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(1.15, s.position.y - 0.17, zBack + 0.01), new THREE.Vector3(1.45, s.position.y - 0.3, zBack + 0.012), new THREE.Vector3(1.62, s.position.y - 0.32, zBack + 0.012)]), 12, 0.006, 5), M.cable); scene.add(cab0);
}
{ // hanging ARCADE box sign over the aisle
  const g = new THREE.Group(); g.position.set(0, APEX - 0.62, rowZ(6) + 0.3); scene.add(g);
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.44, 0.09), new THREE.MeshStandardMaterial({ color: 0x0a0a0b, roughness: 0.75, metalness: 0.3 })); g.add(box);
  for (const s of [1, -1]) { const face = neonSign(TX.neonArcade, 1.22, 0.42, new THREE.Color(1.6, 1.6, 1.6)); face.position.z = s*0.052; if (s < 0) face.rotation.y = Math.PI; g.add(face); }
  for (const sx of [-0.5, 0.5]) { const ch = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.5, 4), M.metal); ch.position.set(sx, 0.45, 0); g.add(ch); }
  const L = new THREE.PointLight(0xff3040, 1.2, 3.0, 2); L.position.y = -0.35; g.add(L);
}
{ // small sign by the door
  const s = neonSign(TX.neonFar, 1.3, 0.42, new THREE.Color(2.0, 2.0, 2.0)); s.position.set(0, frontFace.hs + frontFace.hr + 0.25, zFront - 0.03); s.rotation.y = Math.PI; scene.add(s);
}
// red neon tube round the entrance arch, on the passage side: the first thing you see coming down the steps
const doorNeonLights = [];
{
  const r = frontFace.hr - 0.07, hs = frontFace.hs, z = zFront + 0.62, pts = []; // just inside the passage mouth
  pts.push(new THREE.Vector3(-r, 0.22, z));
  for (let k = 0; k <= 24; k++) { const a = Math.PI - Math.PI*k/24; pts.push(new THREE.Vector3(Math.cos(a)*r, hs + Math.sin(a)*r, z)); }
  pts.push(new THREE.Vector3(r, 0.22, z));
  const path = new THREE.CurvePath(); for (let k = 0; k < pts.length - 1; k++) path.add(new THREE.LineCurve3(pts[k], pts[k + 1]));
  const tubeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.07, 0.1).multiplyScalar(7) });
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(path, 120, 0.013, 6, false), tubeMat));
  // clips holding it to the brick, and soft red light on the brick around it
  for (let k = 0; k < pts.length; k += 4) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.03), M.black); c.position.copy(pts[k]).multiplyScalar(1).setX(pts[k].x*1.04); c.position.y = hs + (pts[k].y - hs)*1.04; if (pts[k].y <= hs) c.position.y = pts[k].y; scene.add(c); }
  const wash = new THREE.PointLight(0xff2034, 0.7, 3.0, 1.8); wash.position.set(0, hs + 0.2, z + 0.6); scene.add(wash);
  doorNeonLights.push(new THREE.Vector3(-r, 1.0, z), new THREE.Vector3(r, 1.0, z), new THREE.Vector3(0, hs + r, z));
}

/* ---------------- posters, rubbish ---------------- */
function rnd(seed){ let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const rand = rnd(26122026);
{
  const posterSpots = [];
  for (let r = 5; r < ROWS; r += 5) posterSpots.push((rowZ(r-1) + rowZ(r))/2);
  posterSpots.push(-1.0, LAST_Z - 1.1);
  let pk = 0;
  posterSpots.forEach(z => {
    for (const side of [-1, 1]) {
      // a layered fly-poster cluster on the wall, following its slight curve
      const pw = TX.posterWall(GAMES, 31 + pk++*17);
      const mat = new THREE.MeshStandardMaterial({ map: pw.map, normalMap: pw.normal, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.5, transparent: true, alphaTest: 0.4 });
      const y0 = 0.98 + rand()*0.1, hgt = 1.1;
      const g = new THREE.PlaneGeometry(1.0, hgt, 1, 8); const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const yy = y0 + hgt/2 + p.getY(i); p.setZ(i, WALL_X - wallXAt(yy)); }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat); m.position.set(side*(WALL_X - 0.012), y0 + hgt/2, z + (rand()-0.5)*0.1);
      m.rotation.y = -side*Math.PI/2; scene.add(m);
    }
  });
  for (let k = 0; k < 14; k++) {
    const cell = Math.floor(rand()*8);
    const g = new THREE.PlaneGeometry(0.21, 0.3); g.rotateX(-Math.PI/2);
    const uv = g.attributes.uv; for (let i=0;i<uv.count;i++) uv.setXY(i, (cell%4 + uv.getX(i))/4, (Math.floor(cell/4) + uv.getY(i))/2);
    const m = new THREE.Mesh(g, M.paper);
    const side = rand() < 0.5 ? -1 : 1;
    m.position.set(side*(0.55 + rand()*0.8), 0.004 + k*0.0002, ZMAX - 0.6 - rand()*(ZMAX - END_Z - 1));
    m.rotation.y = rand()*6.28; scene.add(m);
  }
  for (const [x, z, s] of [[1.55, END_Z + 0.55, 1.0]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.42*s, 0.34*s, 0.36*s), M.box);
    b.position.set(x, 0.17*s, z); b.rotation.y = rand()*0.6 - 0.3; scene.add(b);
    if (s > 0.85) { const b2 = b.clone(); b2.scale.setScalar(0.75); b2.position.y = 0.34*s + 0.13*s; b2.rotation.y += 0.5; scene.add(b2); }
  }
}


/* ---------------- cabinets ---------------- */
// Three body shapes (z forward, y up, metres), so the rows don't read as one cabinet copied 30 times:
// A the classic upright traced from the ChatGPT side view, B a squarer, more upright Japanese-style body,
// C an 80s cabinet with a laid-back screen and a tall marquee tilted toward you.
const CAB_W = 0.656;
const VARIANTS = [
  { profile: [[-0.40, 0.03], [0.30, 0.03], [0.30, 0.86], [0.46, 0.93], [0.46, 1.00], [0.13, 1.09], [0.08, 1.13], [-0.03, 1.58], [0.17, 1.66], [0.17, 1.86], [0.10, 1.93], [-0.40, 1.93]],
    kick: [0.30, 0.86], cpA: [0.46, 1.00], cpB: [0.13, 1.09], scrA: [0.08, 1.13], scrB: [-0.03, 1.58], mqA: [0.17, 1.66], mqB: [0.17, 1.86], top: 1.93, topFront: 0.10, back: -0.40 },
  { profile: [[-0.42, 0.03], [0.30, 0.03], [0.30, 0.84], [0.44, 0.90], [0.44, 0.96], [0.16, 1.02], [0.12, 1.06], [0.02, 1.52], [0.20, 1.58], [0.20, 1.84], [-0.42, 1.84]],
    kick: [0.30, 0.84], cpA: [0.44, 0.96], cpB: [0.16, 1.02], scrA: [0.12, 1.06], scrB: [0.02, 1.52], mqA: [0.20, 1.58], mqB: [0.20, 1.84], top: 1.84, topFront: 0.20, back: -0.42 },
  { profile: [[-0.38, 0.03], [0.28, 0.03], [0.28, 0.80], [0.44, 0.86], [0.44, 0.93], [0.12, 1.02], [0.06, 1.05], [-0.08, 1.50], [0.10, 1.62], [0.16, 1.88], [0.06, 1.98], [-0.38, 1.98]],
    kick: [0.28, 0.80], cpA: [0.44, 0.93], cpB: [0.12, 1.02], scrA: [0.06, 1.05], scrB: [-0.08, 1.50], mqA: [0.10, 1.62], mqB: [0.16, 1.88], top: 1.98, topFront: 0.06, back: -0.38 },
];
function quadBetween(a, b, w){ // plane spanning profile points a->b across width w; normal faces forward/up
  const len = Math.hypot(b[0]-a[0], b[1]-a[1]);
  const g = new THREE.PlaneGeometry(w, len);
  const m = new THREE.Mesh(g);
  m.position.set(0, (a[1]+b[1])/2, (a[0]+b[0])/2);
  m.rotation.x = -Math.atan2(b[0]-a[0], b[1]-a[1]);
  return m;
}
const HOLE_W = 0.535, SCR_W = 0.56, SCR_H = 0.42, RECESS = 0.075;
VARIANTS.forEach(V => {
  const zs = V.profile.map(p => p[0]), minZ = Math.min(...zs), maxZ = Math.max(...zs), H = V.top;
  const sideShape = new THREE.Shape(V.profile.map(([z, y]) => new THREE.Vector2(z, y)));
  V.sideGeo = new THREE.ExtrudeGeometry(sideShape, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.006, bevelSegments: 2, curveSegments: 4 });
  V.sideGeo.rotateY(-Math.PI/2);
  { const pos = V.sideGeo.attributes.position, nor = V.sideGeo.attributes.normal, uv = V.sideGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) { let u = (pos.getZ(i) - minZ)/(maxZ - minZ); if (nor.getX(i) > 0) u = 1 - u; uv.setXY(i, u, pos.getY(i)/H); } }
  const cp = [V.kick, [V.cpA[0], V.kick[1] + (V.cpA[1] - V.kick[1])*0.5], V.cpA, V.cpB, [V.scrA[0] + 0.02, V.cpB[1]], [V.scrA[0] + 0.02, V.kick[1]]];
  V.cpGeo = new THREE.ExtrudeGeometry(new THREE.Shape(cp.map(([z, y]) => new THREE.Vector2(z, y))), { depth: CAB_W, bevelEnabled: false });
  V.cpGeo.rotateY(-Math.PI/2); V.cpGeo.translate(CAB_W/2, 0, 0);
  V.cpAngle = Math.atan2(V.cpB[1] - V.cpA[1], V.cpA[0] - V.cpB[0]);
  V.cpLen = Math.hypot(V.cpA[0] - V.cpB[0], V.cpA[1] - V.cpB[1]);
  V.scrAngle = Math.atan2(V.scrA[0] - V.scrB[0], V.scrB[1] - V.scrA[1]);
  V.scrLen = Math.hypot(V.scrA[0] - V.scrB[0], V.scrB[1] - V.scrA[1]);
  V.normal = new THREE.Vector3(0, Math.sin(V.scrAngle), Math.cos(V.scrAngle));
  V.bezelCentre = new THREE.Vector3(0, (V.scrA[1] + V.scrB[1])/2, (V.scrA[0] + V.scrB[0])/2);
  V.screenLocal = V.bezelCentre.clone().addScaledVector(V.normal, -RECESS);
  // bezel: the front face with a rounded window; the tube sits RECESS behind it inside a black shroud
  const holeH = Math.min(0.395, V.scrLen - 0.04); // the bezel overlaps the tube's curved edge, as on a real cabinet
  const bs = new THREE.Shape(); bs.moveTo(-CAB_W/2, -V.scrLen/2); bs.lineTo(CAB_W/2, -V.scrLen/2); bs.lineTo(CAB_W/2, V.scrLen/2); bs.lineTo(-CAB_W/2, V.scrLen/2); bs.lineTo(-CAB_W/2, -V.scrLen/2);
  const hole = new THREE.Path(); const hw = HOLE_W/2, hh = holeH/2, rr = 0.03;
  hole.moveTo(-hw + rr, -hh); hole.lineTo(hw - rr, -hh); hole.quadraticCurveTo(hw, -hh, hw, -hh + rr); hole.lineTo(hw, hh - rr); hole.quadraticCurveTo(hw, hh, hw - rr, hh);
  hole.lineTo(-hw + rr, hh); hole.quadraticCurveTo(-hw, hh, -hw, hh - rr); hole.lineTo(-hw, -hh + rr); hole.quadraticCurveTo(-hw, -hh, -hw + rr, -hh);
  bs.holes.push(hole);
  V.bezelGeo = new THREE.ShapeGeometry(bs, 6);
  V.holeH = holeH;
  V.shroudGeo = new THREE.BoxGeometry(HOLE_W, holeH, RECESS);
  V.marqueeLen = Math.hypot(V.mqB[0] - V.mqA[0], V.mqB[1] - V.mqA[1]);
});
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
      // scanlines and aperture grille fade out once they get finer than a pixel, so distant screens don't shimmer
      float sl = uv.y*300.0, slw = clamp(1.0 - fwidth(sl)*1.2, 0.0, 1.0);
      c *= mix(0.89, 0.78 + 0.22*sin(sl*3.14159), slw);
      float gx = uv.x*640.0, gw = clamp(1.0 - fwidth(gx)*1.2, 0.0, 1.0);
      float m = mod(floor(gx), 3.0);
      c *= mix(vec3(1.0), m < 1.0 ? vec3(1.12,0.94,0.94) : m < 2.0 ? vec3(0.94,1.12,0.94) : vec3(0.94,0.94,1.12), 0.7*gw);
      vec2 d = uv - 0.5; c *= 1.0 - dot(d,d)*1.3;
      c *= 0.99 + 0.01*sin(time*57.0 + seed*40.0);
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
const joyBall = new THREE.SphereGeometry(0.022, 20, 14);
const joyShaft = new THREE.CylinderGeometry(0.005, 0.005, 0.07, 8);
const joyBase = new THREE.CylinderGeometry(0.03, 0.034, 0.012, 20);
const btnGeo = new THREE.CylinderGeometry(0.0145, 0.0145, 0.012, 20);
const btnRim = new THREE.CylinderGeometry(0.018, 0.018, 0.006, 20);
const slotGeo = new THREE.BoxGeometry(0.03, 0.05, 0.012);
const footGeo = new THREE.CylinderGeometry(0.03, 0.035, 0.03, 12);
const TRIMS = [
  new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.38 }),                 // black T-moulding
  new THREE.MeshStandardMaterial({ color: 0x6e0b0e, roughness: 0.36 }),                 // red
  new THREE.MeshStandardMaterial({ color: 0x9a9ca0, roughness: 0.4, metalness: 0.95 }),  // chrome
];
const coinDoorMat = new THREE.MeshStandardMaterial({ map: TX.coinDoor, metalness: 0.75, roughness: 0.42, emissiveMap: TX.coinDoorE, emissive: new THREE.Color(1, 1, 1), emissiveIntensity: 1.6 });
const cpoGeo = new THREE.PlaneGeometry(0.656, 0.342); cpoGeo.rotateX(-Math.PI/2);
const shadowMat = new THREE.MeshBasicMaterial({ map: TX.glow, color: 0x000000, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.NormalBlending });

const pressTex = TX.pressStart;

GAMES.forEach((g, i) => {
  const side = i % 2 === 0 ? -1 : 1; // even = left wall
  const row = Math.floor(i / 2);
  const V = VARIANTS[[0, 1, 0, 2, 1, 0, 2, 0, 1, 2, 0, 1][i % 12]];
  const cab = new THREE.Group();
  cab.position.set(side * (CAB_BACK_X + V.back), 0, rowZ(row));
  cab.rotation.y = side < 0 ? Math.PI/2 : -Math.PI/2;
  cab.rotation.y += (rand() - 0.5) * 0.04; // not quite square, like a real floor
  scene.add(cab);

  const art = TX.sideArt(g, i);
  const sw = 0.95 + rand()*0.1, shh = 0.97 + rand()*0.05; cab.scale.set(sw, shh, 1);
  const sideMat = new THREE.MeshStandardMaterial({ map: art.map, roughness: art.style === 0 ? 0.5 : 0.42, roughnessMap: TX.wear, metalness: 0.0 });
  sideMats.push(sideMat);
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(V.sideGeo, [sideMat, TRIMS[art.trim]]);
    p.position.x = sx > 0 ? CAB_W/2 + 0.022 : -CAB_W/2; cab.add(p);
  }
  const body = new THREE.Group(); cab.add(body);
  const kick = new THREE.Mesh(new THREE.PlaneGeometry(CAB_W, V.kick[1] - 0.03), new THREE.MeshStandardMaterial({ map: art.front, roughness: 0.65, roughnessMap: TX.wear }));
  kick.position.set(0, 0.03 + (V.kick[1] - 0.03)/2, V.kick[0]); body.add(kick);
  const cp = new THREE.Mesh(V.cpGeo, [M.black, M.black]); body.add(cp);
  const bez = new THREE.Mesh(V.bezelGeo, M.bezel); bez.position.copy(V.bezelCentre); bez.rotation.x = -V.scrAngle; body.add(bez);
  const shroud = new THREE.Mesh(V.shroudGeo, [M.shroud, M.shroud, M.shroud, M.shroud, M.none, M.none]);
  shroud.position.copy(V.bezelCentre).addScaledVector(V.normal, -RECESS/2); shroud.rotation.x = -V.scrAngle; body.add(shroud);
  const topM = new THREE.Mesh(new THREE.PlaneGeometry(CAB_W, V.topFront - V.back), M.wood); topM.rotation.x = -Math.PI/2; topM.position.set(0, V.top, (V.topFront + V.back)/2); body.add(topM);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(CAB_W, V.top - 0.03), M.wood); back.rotation.y = Math.PI; back.position.set(0, 0.03 + (V.top - 0.03)/2, V.back); body.add(back);
  const hood = quadBetween(V.scrB, V.mqA, CAB_W); hood.material = M.blackDS; body.add(hood);
  const lip = quadBetween(V.cpB, V.scrA, CAB_W); lip.material = M.blackDS; body.add(lip); // closes the slot under the bezel
  body.add(V.coreMesh || (V.coreMesh = (() => { const zf = Math.min(V.scrA[0], V.scrB[0]) - RECESS - 0.02, d = zf - V.back - 0.01;
    const m = new THREE.Mesh(new THREE.BoxGeometry(CAB_W - 0.004, V.top - 0.05, d), M.black); m.position.set(0, 0.03 + (V.top - 0.05)/2, V.back + 0.005 + d/2); return m; })()).clone());
  // marquee: a backlit print behind glass, tilted with the cabinet's own top
  const mqq = quadBetween(V.mqA, V.mqB, CAB_W - 0.02); const mq = new THREE.Mesh(new THREE.PlaneGeometry(CAB_W - 0.02, V.marqueeLen), new THREE.MeshBasicMaterial({ map: art.marquee, color: new THREE.Color(1.35, 1.35, 1.35) }));
  mq.position.copy(mqq.position); mq.rotation.copy(mqq.rotation); mq.translateZ(0.004); body.add(mq);
  // screen, set back in the shroud
  const smat = new THREE.ShaderMaterial({
    uniforms: { map: { value: art.screen }, pressTex: { value: pressTex }, time: { value: 0 }, focus: { value: 0 }, seed: { value: rand() }, ready: { value: 0 }, boot: { value: 0 },
      fogColor: { value: scene.fog.color }, fogDensity: { value: scene.fog.density } },
    vertexShader: screenShader.vertexShader, fragmentShader: screenShader.fragmentShader,
  });
  screenMats.push(smat);
  const scr = new THREE.Mesh(screenGeo, smat);
  scr.position.copy(V.screenLocal); scr.rotation.x = -V.scrAngle; body.add(scr);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(HOLE_W, V.holeH), M.glass);
  glass.position.copy(V.bezelCentre).addScaledVector(V.normal, -0.012); glass.rotation.x = -V.scrAngle; body.add(glass);
  // control panel hardware
  const panel = new THREE.Group(); body.add(panel);
  panel.position.set(0, (V.cpA[1] + V.cpB[1])/2 + 0.002, (V.cpA[0] + V.cpB[0])/2);
  panel.rotation.x = V.cpAngle;
  const cpo = new THREE.Mesh(cpoGeo, new THREE.MeshStandardMaterial({ map: art.panel, roughness: 0.32 })); cpo.position.y = 0.0015; cpo.scale.z = V.cpLen/0.342; panel.add(cpo);
  const jb = new THREE.Mesh(joyBase, M.black); jb.position.set(-0.17, 0.006, 0.0); panel.add(jb);
  const js = new THREE.Mesh(joyShaft, M.shaft); js.position.set(-0.17, 0.04, 0.0); panel.add(js);
  const ball = new THREE.Mesh(joyBall, M.redBall); ball.position.set(-0.17, 0.08, 0.0); panel.add(ball);
  const bpos = [[0.02, 0.025], [0.075, 0.035], [0.13, 0.035], [0.035, -0.03], [0.09, -0.02], [0.145, -0.02]];
  bpos.forEach(([x, z], k) => {
    const rim = new THREE.Mesh(btnRim, M.black); rim.position.set(x, 0.003, z*V.cpLen/0.342); panel.add(rim);
    const b = new THREE.Mesh(btnGeo, btnMats[k]); b.position.set(x, 0.008, z*V.cpLen/0.342); panel.add(b);
  });
  // coin door
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.3, 0.008), coinDoorMat);
  door.position.set(0, Math.min(0.55, V.kick[1] - 0.24), V.kick[0] + 0.004); body.add(door);
  const cs = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.25), shadowMat); cs.rotation.x = -Math.PI/2; cs.position.set(0, 0.003, (V.kick[0] + V.back)/2 + 0.05); cab.add(cs);
  for (const [x, z] of [[-0.28, V.kick[0] - 0.06], [0.28, V.kick[0] - 0.06], [-0.28, V.back + 0.08], [0.28, V.back + 0.08]]) { const f = new THREE.Mesh(footGeo, M.black); f.position.set(x, 0.015, z); cab.add(f); }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.0), new THREE.MeshBasicMaterial({ map: TX.glow, color: 0x000000, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  glow.rotation.x = -Math.PI/2; glow.position.set(0, 0.006, V.kick[0] + 0.45); glow.visible = false; cab.add(glow); // real spill comes from the screen lights

  [scr, mq, kick, bez, cp, glass].forEach(m => { m.userData.cab = i; clickables.push(m); });
  cab.updateMatrixWorld(true);
  const screenWorld = V.screenLocal.clone().applyMatrix4(cab.matrixWorld);
  const normalWorld = V.normal.clone().transformDirection(cab.matrixWorld);
  cabinets.push({ i, g, side, row, cab, smat, glow, screenWorld, normalWorld, colour: new THREE.Color(0.5, 0.5, 0.6), artReady: art.ready });
  art.ready.then(col => {
    const c = cabinets[i]; c.colour.copy(col);
    smat.uniforms.ready.value = 1;
  });
});

/* ---------------- bulb light on every lit surface ---------------- */
// All the Edison bulbs light the brick, floor and cabinets analytically (inverse square, Lambert + GGX),
// so the vault gets a warm pool over every bulb like the photos, at the cost of one loop per pixel.
const bulbU = { uBulbP: { value: BULB_POS }, uBulbC: { value: new THREE.Color(1.0, 0.56, 0.26).multiplyScalar(LO ? 3.4 : 3.4) } };
function bulbify(mat){
  if (!mat || mat.userData.bulbs || !(mat.isMeshStandardMaterial)) return;
  mat.userData.bulbs = true;
  // defines go on the material itself: set inside onBeforeCompile they'd change the shader's cache key after its
  // first compile, and every material would get built twice
  mat.defines = Object.assign(mat.defines || {}, { NB: BULB_POS.length }); if (!LO && !mat.userData.noSpec) mat.defines.BULB_SPEC = '';
  const prev = mat.onBeforeCompile, key = prev.toString();
  mat.onBeforeCompile = (sh, r) => {
    prev.call(mat, sh, r);
    Object.assign(sh.uniforms, bulbU);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBW;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvBW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBW; uniform vec3 uBulbP[NB]; uniform vec3 uBulbC;')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      {
        vec3 wN = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
        for (int i = 0; i < NB; i++) {
          vec3 L = uBulbP[i] - vBW; float d2 = dot(L, L); vec3 l = L * inversesqrt(d2);
          float ndl = dot(wN, l);
          if (ndl <= 0.0) continue;
          vec3 rad = uBulbC * ndl / (d2 + 0.03);
          reflectedLight.directDiffuse += rad * BRDF_Lambert(material.diffuseContribution);
          #ifdef BULB_SPEC
          reflectedLight.directSpecular += rad * BRDF_GGX(normalize((viewMatrix * vec4(l, 0.0)).xyz), geometryViewDir, normal, material);
          #endif
        }
      }`);
  };
  mat.customProgramCacheKey = () => key + '|bulbs' + BULB_POS.length;
  mat.needsUpdate = true;
}
scene.traverse(o => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach(bulbify); });

/* ---------------- reflections: a probe of the real room ---------------- */
// Glossy things (glass, joystick balls, buttons, metal, wet brick) reflect the arcade itself, not a studio.
const probePos = new THREE.Vector3(0, 1.45, (rowZ(0) + LAST_Z)/2);
let envPm = null;
function bakeEnv(){
  // keep the current environment while baking (a dark room bounce), so no extra shader variants get compiled
  const prevEnv = scene.environment, prevFog = scene.fog.density;
  scene.fog.density *= 0.5;
  const next = pmrem.fromScene(scene, 0, 0.05, 40, { size: ENV_SIZE, position: probePos });
  scene.fog.density = prevFog;
  scene.environment = next.texture; scene.environmentIntensity = 0.5; // the room's own bounce only: pools of light come from the bulbs
  if (envPm) envPm.dispose(); else if (prevEnv && prevEnv !== next.texture) prevEnv.dispose?.();
  envPm = next;
}
// NVIDIA SimReady props (CC BY 4.0), slimmed in Blender: a wet floor sign by a puddle, a mop bucket left by the wall
const propsReady = new Promise(res => {
  new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load('hall/props/hallprops.glb', gl => {
    const get = n => gl.scene.getObjectByName(n);
    const place = (n, x, z, ry) => { const o = get(n); if (!o) return; o.removeFromParent(); o.position.set(x, 0, z); o.rotation.set(0, ry, 0); scene.add(o); o.traverse(m => { if (m.isMesh) bulbify(m.material); });
      // soft contact shadow sized to the prop's footprint, so it sits on the floor instead of floating
      const bb = new THREE.Box3().setFromObject(o), sz = bb.getSize(new THREE.Vector3());
      const cs = new THREE.Mesh(new THREE.PlaneGeometry(sz.x*1.5 + 0.12, sz.z*1.5 + 0.12), shadowMat); cs.rotation.x = -Math.PI/2;
      cs.position.set((bb.min.x + bb.max.x)/2, 0.004, (bb.min.z + bb.max.z)/2); cs.renderOrder = 1; scene.add(cs); };
    place('wetsign', 0.9, rowZ(3) + 0.3, 0.5);
    place('mopbucket', -1.62, (rowZ(4) + rowZ(5))/2 - 0.05, 2.4);
    warmUp.then(() => { if (!renderer.compileAsync) return; renderer.setRenderTarget(rt); const j = renderer.compileAsync(scene, camera); renderer.setRenderTarget(null); return j; }).catch(() => {}).then(res); // the props' shaders, off the main thread too
  }, undefined, e => { console.warn('[hall] props', e); res(); });
});
Promise.all([...cabinets.map(c => c.artReady), propsReady, texReady]).then(() => { HT.art = performance.now(); setTimeout(bakeEnv, 50); });

/* ---------------- post-processing ---------------- */
const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: HI ? 4 : 0 });
rt.depthTexture = new THREE.DepthTexture(1, 1); // the haze reads scene depth
const composer = new EffectComposer(renderer, rt);
const scenePass = new RenderPass(scene, camera);
{ const draw = scenePass.render.bind(scenePass); scenePass.render = (r, w, read, dt, mask) => { sceneDepth = read.depthTexture; draw(r, w, read, dt, mask); }; }
let sceneDepth = null; // the composer swaps targets, so note which one the scene went into this frame
composer.addPass(scenePass);
// Compile every shader up front, in parallel where the browser allows (KHR_parallel_shader_compile), while the
// boot card is up; drawing only starts once they're ready, so the first frames don't stall on compiles.
let warmed = false;
// Compile for the HDR target the composer draws into (linear, no tone mapping), the same variant every frame uses.
renderer.setRenderTarget(rt);
const warmJob = renderer.compileAsync ? renderer.compileAsync(scene, camera) : Promise.resolve();
renderer.setRenderTarget(null);
HT.pCompile = renderer.info.programs.length;
const warmUp = warmJob.catch(() => {}).then(() => { HT.pWarm = renderer.info.programs.length; bakeEnv(); HT.pBake = renderer.info.programs.length; warmed = true; HT.warm = performance.now(); });
// ground-truth ambient occlusion on PC: contact darkening where cabinets meet the floor and the walls meet the vault
let gtao = null;
if (HI) {
  gtao = new GTAOPass(scene, camera, 960, 540);
  gtao.output = GTAOPass.OUTPUT.Default; gtao.blendIntensity = 0.9;
  gtao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.5, thickness: 1.0, scale: 1.0, samples: 12 });
  gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
  // glows, glass, sprites and decals don't occlude anything
  const hide = [];
  const collect = () => { hide.length = 0; scene.traverse(o => { const m = o.material; if (o.isSprite || o.isPoints || o.isLine || (m && !Array.isArray(m) && (m.transparent || m.blending === THREE.AdditiveBlending || m.visible === false))) hide.push(o); }); };
  // and the floor mirror must not re-render its reflection during the normals pass
  let floorOBR = null; const noop = () => {};
  gtao._overrideVisibility = function(){ if (!hide.length) collect(); for (const o of hide) if (o.visible) { o.visible = false; this._visibilityCache.push(o); }
    if (typeof floor !== 'undefined' && floor.onBeforeRender !== noop) { floorOBR = floor.onBeforeRender; floor.onBeforeRender = noop; } };
  const restoreVis = gtao._restoreVisibility.bind(gtao);
  gtao._restoreVisibility = function(){ restoreVis(); if (floorOBR) { floor.onBeforeRender = floorOBR; floorOBR = null; } };
  composer.addPass(gtao);
  propsReady.then(() => { hide.length = 0; });
}
/* smoky haze: every bulb, neon and screen light glows through drifting smoke (haze.js) */
const hazeLights = [];
const addHaze = (p, c, k) => { const L = { p, c: new THREE.Color(c).multiplyScalar(k) }; hazeLights.push(L); return L; };
const WARM = new THREE.Color(1.0, 0.56, 0.26);
for (const p of BULB_POS) addHaze(p, WARM, 0.022);
addHaze(signLight.position, 0xff2a30, 0.035);                                  // TROCADERO over the far arch
addHaze(new THREE.Vector3(0, APEX - 0.62, rowZ(6) + 0.3), 0xff3046, 0.05);     // hanging ARCADE box
addHaze(tealLight.position, 0x30ffe0, 0.035);
for (const L of doorNeonLights) addHaze(L, 0xff1830, 0.028);                   // red neon round the entrance
addHaze(outsideLamp, 0xdfe4ff, 0.05);                                          // cold bulkhead lamp in the passage
addHaze(exitGlow, 0x40ff70, 0.03);                                             // exit sign down the back corridor
const hazeScreens = LO ? [] : screenLights.map(L => addHaze(L.position, 0x000000, 1));
const hazePass = new HazePass(camera, hazeLights, { scale: HI ? 0.5 : LO ? 0.33 : 0.4, density: 1, ambient: new THREE.Color(0.014, 0.010, 0.008) });
{ const draw = hazePass.render.bind(hazePass); hazePass.render = (r, w, read, dt, mask) => { hazePass.depthTexture = sceneDepth; draw(r, w, read, dt, mask); }; }
composer.addPass(hazePass);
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
      vec2 ca = d * 0.0006 * amount;
      vec3 c = vec3(texture2D(tDiffuse, vUv + ca).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - ca).b);
      c *= 1.0 - r2*1.25;
      c = mix(vec3(dot(c, vec3(0.299,0.587,0.114))), c, 1.06);
      c = max(c - 0.012, 0.0) * 1.015;                   // a little toe: real blacks, not milky grey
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
 <div class="h-credit">Props: NVIDIA SimReady Assets (huggingface.co/datasets/nvidia/simready-assets), CC BY 4.0. Simplified and re-textured for Trocadero Arcade.</div>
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
  HT.release = performance.now(); audio.start(); last = performance.now(); requestAnimationFrame(frame);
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
  pos.set(0, 1.62 + (INTRO_Z - 3.55)*0.5667, INTRO_Z); yaw = -0.02; pitch = -0.14; introT = 0;
  $('h-skip').classList.add('on');
}
sstore.set('arcade.hall.seen', '1');
// hold the doors (boot card up, intro clock stopped) until the art and props are in, then fade up
let held = true;
// reveal once the first few rows (what you see from the door) have their art; the rest fill in under the fog
Promise.race([Promise.all([...cabinets.slice(0, 10).map(c => c.artReady), propsReady, warmUp, texReady]), new Promise(r => setTimeout(r, R.classList.contains('hall-poster') ? 3500 : 2500))]).then(() => {
  held = false; HT.reveal = performance.now(); TX.openArtGate();
  // with the still of this view on top, draw a frame underneath first and then let the still fade away;
  // without it, fade up from black as before
  if (R.classList.contains('hall-poster')) { grade.uniforms.fade.value = 0; requestAnimationFrame(() => requestAnimationFrame(() => R.classList.remove('hall-boot'))); }
  else { grade.uniforms.fade.value = 1; R.classList.remove('hall-boot'); }
});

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
    if (lookDrag.moved > 6) { glide = null; lockFocus = -1; yaw -= dx * 0.0042; pitch = THREE.MathUtils.clamp(pitch - dy * 0.0036, -0.75, 0.6); } // drag left = look left, drag up = look up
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
const KEEP_OUT = [[0.9, rowZ(3) + 0.3, 0.42], [-1.62, (rowZ(4) + rowZ(5))/2 - 0.05, 0.5]]; // wet floor sign, mop bucket
function clampPos(){
  pos.x = THREE.MathUtils.clamp(pos.x, -XMAX, XMAX); pos.z = THREE.MathUtils.clamp(pos.z, ZMIN, introT >= 0 ? INTRO_Z + 0.1 : ZMAX);
  for (const [kx, kz, kr] of KEEP_OUT) { const dx = pos.x - kx, dz = pos.z - kz, d = Math.hypot(dx, dz); if (d < kr && d > 1e-4) { pos.x = kx + dx/d*kr; pos.z = kz + dz/d*kr; } }
}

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
let manual = false;
function frame(now){
  if (!running) return;
  requestAnimationFrame(frame);
  if (!warmed) { last = now; return; }
  const dt = Math.max(0, Math.min(0.05, (now - last)/1000)); last = now; // rAF time can be earlier than the setup's clock
  if (!manual) tick(dt);
}
function tick(dt, draw = true){
  elapsed += dt;

  // intro walk through the door
  if (introT >= 0) {
    if (!held) introT += dt;
    // a beat at the top of the street steps, then down through the haze, under the red neon and in
    const k = Math.min(1, introT/INTRO_LEN), w = Math.max(0, (introT - 1.1)/(INTRO_LEN - 1.1)), e = w < 0.5 ? 2*w*w : 1 - Math.pow(-2*w + 2, 2)/2;
    const z = THREE.MathUtils.lerp(INTRO_Z, -0.6, e);
    const ground = Math.max(0, z - 3.55)*0.5667, onStep = z > 3.7 ? Math.pow(Math.sin(Math.PI*(z - 3.7)/0.3), 2) : 0;
    pos.set(Math.sin(introT*1.3)*0.03, 1.62 + ground - onStep*0.012 + (z < 3.6 ? Math.sin(z*8.7)*0.01 : 0), z);
    yaw = Math.sin(introT*0.55)*0.05 - 0.02; pitch = THREE.MathUtils.lerp(-0.02, -0.14, THREE.MathUtils.smoothstep(z, 3.0, 4.6)) + Math.sin(introT*0.9)*0.012;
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
    c.glow.material.color.copy(c.colour).multiplyScalar((0.04 + u.focus.value*0.08) * flick);
  }
  lightPick.sort((a, b) => a[0] - b[0]);
  screenLights.forEach((L, k) => {
    const c = lightPick[k] && lightPick[k][1]; if (!c) return;
    L.position.copy(c.screenWorld).addScaledVector(c.normalWorld, 1.0); L.position.y -= 0.15;
    L.color.copy(c.colour).lerp(new THREE.Color(1, 1, 1), 0.25);
    L.intensity = (1.6 + c.smat.uniforms.focus.value*1.2) * (0.9 + 0.1*Math.sin(elapsed*13 + c.i));
  });
  // fluorescent flicker on one tube
  bulbMat.color.setRGB(1.0, 0.55, 0.2).multiplyScalar(9 * (0.96 + 0.04*Math.sin(elapsed*23) * Math.sin(elapsed*7.3)));
  hazePass.uniforms.time.value = elapsed;
  hazeScreens.forEach((H, k) => { const L = screenLights[k]; H.c.copy(L.color).multiplyScalar(L.intensity*0.0045); });

  if (floor.material.uniforms?.time) floor.material.uniforms.time.value = elapsed;
  grade.uniforms.time.value = elapsed;
  grade.uniforms.fade.value = THREE.MathUtils.damp(grade.uniforms.fade.value, launching && !glide ? 1 : 0, 8, dt);
  audio.update(pos, yaw, cabinets, focus, dt);

  // behind the loading card only one frame is drawn (it builds the post passes and uploads textures); after that
  // the GPU stays free for decoding and uploading art until the reveal
  if (draw && (!held || firstFrame)) composer.render(dt);
  if (firstFrame) { firstFrame = false; HT.firstFrame = performance.now(); HT.pFirst = renderer.info.programs.length; }
}
HT.scene = performance.now(); HT.pScene = renderer.info.programs.length;
audio.start();
requestAnimationFrame(frame);

// hooks for checks and screenshots
window.__hall = {
  tier, cabinets: N,
  goTo: i => goToCab(i, false),
  intro: () => { glide = null; lockFocus = -1; introT = 0; }, // the first frame of the walk-in, for the boot posters
  pose: (x, z, y, p) => { glide = null; lockFocus = -1; introT = -1; pos.set(x, 1.62, z); yaw = y; pitch = p ?? -0.03; },
  state: () => ({ x: pos.x, z: pos.z, yaw, pitch, focus, launching, intro: introT }),
  ready: () => Promise.all([...cabinets.map(c => c.artReady), propsReady, warmUp, texReady]),
  progs: () => renderer.info.programs.map(p => p.name + ' | ' + p.cacheKey.length + ' | ' + p.cacheKey.slice(0, 60)),
  unbulbed: () => { const s = {}; scene.traverse(o => { if (!o.isMesh) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.isMeshStandardMaterial && !m.userData.bulbs) { const k = (o.name || o.parent?.name || '?') + ':' + (m.map ? 'map' : '') + (m.transparent ? 'T' : ''); s[k] = (s[k] || 0) + 1; } }); }); return s; },
  info: () => ({ programs: renderer.info.programs.length, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, textures: renderer.info.memory.textures, t: window.__hallT }),
  pick: (x, y) => pick(x, y),
  noLaunch: () => { T.urlOf = () => 'about:blank#launched'; },
  manual: on => { manual = on; },                       // stop the clock; advance() renders exact frames
  advance: (dt, n = 1) => { for (let k = 0; k < n; k++) tick(dt, k === n - 1); return elapsed; },
  bakeEnv: () => bakeEnv(),
  props: () => propsReady.then(() => ['wetsign', 'mopbucket'].map(n => { const o = scene.getObjectByName(n); if (!o) return [n, 'missing']; const m = o.children[0]; return [n, m && m.type, m && m.material && m.material.type, m && m.material && [m.material.transparent, m.material.opacity, m.material.alphaTest, !!m.material.map, m.material.map && m.material.map.image && m.material.map.image.width, m.visible, m.frustumCulled]]; })),
};
}
