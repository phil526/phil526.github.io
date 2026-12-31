// The two weapons, held in gloved hands in front of the chest camera: a black SWAT rifle with a holographic
// sight (the reticle floats at infinity, so it only lines up when you look straight through the window), a weapon
// light and an IR laser box, and a 12-gauge pump shotgun with a side saddle of red shells and a ghost-ring sight.
// Recoil, sway, sprint carry, the pump cycling after each shot, reloads (magazine drop, shells one at a time), ejected brass and hulls.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { NOISE } from './mats.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'

// The modelled weapons and hands (tools/make_gun.py, baked in Blender) replace the simple
// shapes below as soon as they have loaded.
const files = import.meta.glob('../models/*', { query: '?url', import: 'default', eager: true })
const file = n => files['../models/' + n]
function bakedMat(set) {
  const tl = new T.TextureLoader()
  const load = (n, srgb) => { const t = tl.load(file(`${set}_${n}.webp`)); t.flipY = false; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; return t }
  const orm = load('orm')
  const m = new T.MeshStandardMaterial({ map: load('base', true), normalMap: load('normal'), aoMap: orm, roughnessMap: orm, metalnessMap: orm, roughness: 1, metalness: 1, aoMapIntensity: 1 })
  const gun = set !== 'arms'
  // Metal finish (guns only). The baked metalness map says which parts are steel or aluminium and which are polymer.
  // Metal parts get a lighter specular colour (gunmetal, not black), a tighter sheen and stronger room reflections;
  // their bevelled edges, found from the baked normal map, are worn through the finish to bright bare steel.
  // Polymer grips and furniture stay matte and part dielectric so the rifle still reads in a dark room.
  m.onBeforeCompile = s => {
    s.fragmentShader = 'float gM=0.,gE=0.;\n' + s.fragmentShader
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=max(roughnessFactor*1.1,' + (gun ? '.3' : '.46') + ');')
      .replace('#include <metalnessmap_fragment>', gun ? `#include <metalnessmap_fragment>
        gM=smoothstep(.12,.42,metalnessFactor);
        {vec3 nt=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;gE=smoothstep(.45,.8,length(nt.xy))*gM;}
        metalnessFactor=mix(metalnessFactor*.55,.85,gM);
        diffuseColor.rgb=mix(diffuseColor.rgb,max(diffuseColor.rgb*1.25,vec3(.07,.072,.078)),gM);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.4,.4,.38),gE*.55);
        roughnessFactor=mix(roughnessFactor,roughnessFactor*.72,gM);roughnessFactor=mix(roughnessFactor,.24,gE);` : '#include <metalnessmap_fragment>\nmetalnessFactor*=.6;')
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n' + (gun ? 'radiance*=mix(1.,1.9,gM);' : ''))
  }
  m.customProgramCacheKey = () => 'vm-' + (gun ? 'gun' : 'arms')
  return m
}
// holographic sight reticle: a red 65 MOA ring and centre dot, drawn once into a canvas and laid on the rear
// window with additive blending. Every frame the texture is scaled and slid (holoAim) so the reticle sits at
// infinity: on the bore line, the same size whatever the eye distance, and it slides out of the window when you
// look in from the side, like the real thing.
const HOLO_SPAN = .06   // radians across the texture
function holoReticle() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d')
  x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256)
  x.strokeStyle = x.fillStyle = 'rgb(255,48,24)'; x.shadowColor = 'rgba(255,40,20,.9)'; x.shadowBlur = 5
  const R = 256 * .0205 / HOLO_SPAN
  x.lineWidth = 3.2; x.beginPath(); x.arc(128, 128, R, 0, 7); x.stroke()
  x.beginPath(); x.arc(128, 128, 3.6, 0, 7); x.fill()
  x.lineWidth = 3; for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0]]) { x.beginPath(); x.moveTo(128 + dx * R, 128 + dy * R); x.lineTo(128 + dx * (R + 16), 128 + dy * (R + 16)); x.stroke() }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.ClampToEdgeWrapping
  return new T.MeshBasicMaterial({ map: t, color: new T.Color(2.2, 2.2, 2.2), transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })
}
const _eye = new T.Vector3()
function holoAim(mesh, cam, W, H) {
  _eye.setFromMatrixPosition(cam.matrixWorld); mesh.worldToLocal(_eye)
  const d = Math.max(.03, _eye.z), S = HOLO_SPAN * d, t = mesh.material.map
  if (!isFinite(S) || !isFinite(_eye.x) || !isFinite(_eye.y)) return
  t.repeat.set(W / S, H / S); t.offset.set((S / 2 - W / 2 - _eye.x) / S, (S / 2 - H / 2 - _eye.y) / S)
}

const V = (x, y, z) => new T.Vector3(x, y, z)

// Black anodised aluminium and polymer, worn bright on the edges.
function gunMat(color, rough, metal, wear = .5) {
  const m = new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal })
  m.onBeforeCompile = s => {
    s.vertexShader = 'varying vec3 vOp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvOp=position;')
    s.fragmentShader = 'varying vec3 vOp;\n' + NOISE + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      float w=fbm3(vOp*90.);float sc=vn(vOp*vec3(900.,30.,30.));
      diffuseColor.rgb*=.85+.3*w;diffuseColor.rgb+=vec3(.05,.05,.048)*smoothstep(.72,.9,w)*${wear.toFixed(2)};`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(sc-.5)*.25-(smoothstep(.72,.9,w))*.2,.05,1.);`)
  }
  return m
}
const MAT = {
  anod: gunMat(0x0f1011, .45, .55), poly: gunMat(0x0e0f10, .72, .05, .3), steel: gunMat(0x2a2b2c, .3, .9),
  glove: gunMat(0x0b0b0b, .85, .0, .2), sleeve: gunMat(0x14161a, .95, 0, .1), pad: gunMat(0x2a2b2e, .6, 0, .2),
  brass: new T.MeshStandardMaterial({ color: 0xc8a050, roughness: .3, metalness: 1 }),
  lens: new T.MeshPhysicalMaterial({ color: 0x0a1418, roughness: .05, metalness: .2, clearcoat: 1 }),
  torchLens: new T.MeshStandardMaterial({ color: 0x223, emissive: 0xffffff, emissiveIntensity: 0 }),
}
function parts(list) {
  // list of [material, geometry]; merge by material into meshes
  const by = new Map()
  for (const [m, g] of list) { if (!by.has(m)) by.set(m, []); by.get(m).push(g.index ? g.toNonIndexed() : g) }
  const grp = new T.Group()
  for (const [m, gs] of by) { const ms = new T.Mesh(mergeGeometries(gs), m); grp.add(ms) }
  return grp
}
const box = (m, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0) => { const g = new T.BoxGeometry(w, h, d); g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return [m, g] }
const cyl = (m, x, y, z, r, len, seg = 16, r2) => { const g = new T.CylinderGeometry(r2 ?? r, r, len, seg); g.rotateX(Math.PI / 2); g.translate(x, y, z); return [m, g] }
const cap = (m, a, b, r) => { const d = b.clone().sub(a), L = d.length(), g = new T.CapsuleGeometry(r, L, 4, 10); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); const c = a.clone().add(b).multiplyScalar(.5); g.translate(c.x, c.y, c.z); return [m, g] }

// Gloved hand closed around something: palm block, four curled fingers, thumb, knuckle pad.
function hand(list, at, side, open = 0) {
  const s = side
  list.push(box(MAT.glove, at.x, at.y, at.z, .055, .085, .075))
  for (let i = 0; i < 4; i++) {
    const y = at.y + .03 - i * .022
    list.push(cap(MAT.glove, V(at.x + s * .03, y, at.z - .02), V(at.x + s * .05 * (1 - open), y - .005, at.z - .065), .011))
    list.push(cap(MAT.glove, V(at.x + s * .05 * (1 - open), y - .005, at.z - .065), V(at.x - s * .005, y - .01, at.z - .075 + open * .03), .01))
  }
  list.push(cap(MAT.glove, V(at.x - s * .02, at.y + .03, at.z), V(at.x - s * .035, at.y + .045, at.z - .06), .012))
  list.push(box(MAT.pad, at.x + s * .033, at.y, at.z - .03, .012, .075, .04))
}
function arm(list, wrist, elbow) {
  list.push(cap(MAT.glove, wrist, wrist.clone().lerp(elbow, .12), .036))
  list.push(cap(MAT.sleeve, wrist.clone().lerp(elbow, .1), elbow, .046))
  list.push(cap(MAT.sleeve, wrist.clone().lerp(elbow, .12), wrist.clone().lerp(elbow, .2), .05))
}

function buildCarbine(scopeTex) {
  const L = []
  L.push(box(MAT.anod, 0, -.03, .0, .034, .07, .2), box(MAT.anod, 0, .012, -.02, .032, .045, .24))
  for (let i = 0; i < 12; i++) L.push(box(MAT.anod, 0, .041, -.15 + i * .025, .024, .008, .014))
  L.push(box(MAT.anod, 0, .036, -.08, .016, .006, .32))
  // handguard with rails
  L.push(cyl(MAT.anod, 0, 0, -.27, .028, .3, 8))
  for (const [x, y, rz] of [[0, -.03, 0], [.03, 0, Math.PI / 2], [-.03, 0, Math.PI / 2]]) for (let i = 0; i < 9; i++) L.push(box(MAT.anod, x, y, -.15 - i * .03, rz ? .008 : .022, rz ? .022 : .008, .014))
  L.push(cyl(MAT.steel, 0, 0, -.5, .009, .18, 10), cyl(MAT.steel, 0, 0, -.6, .013, .05, 8))
  for (let i = 0; i < 4; i++) L.push(box(MAT.steel, Math.cos(i * 1.57) * .011, Math.sin(i * 1.57) * .011, -.62, .004, .004, .02))
  // magazine, grip, guard, stock, charging handle
  L.push(box(MAT.poly, 0, -.115, -.035, .024, .14, .065, .14))
  L.push(box(MAT.poly, 0, -.19, -.025, .026, .02, .07, .14))
  L.push(box(MAT.poly, 0, -.09, .075, .03, .1, .042, -.38))
  L.push(box(MAT.anod, 0, -.075, .02, .008, .004, .07))
  L.push(cyl(MAT.anod, 0, -.005, .2, .015, .2, 12))
  L.push(box(MAT.poly, 0, -.02, .27, .04, .075, .12), box(MAT.poly, 0, -.035, .33, .042, .1, .02))
  L.push(box(MAT.anod, 0, .03, .11, .03, .01, .03))
  // angled foregrip
  L.push(box(MAT.poly, 0, -.05, -.25, .026, .04, .06, .5))
  // 4x prism scope
  L.push(box(MAT.anod, 0, .055, -.03, .03, .016, .06))
  L.push(box(MAT.anod, 0, .085, -.01, .048, .052, .11))
  L.push(cyl(MAT.anod, 0, .085, -.085, .027, .05, 20, .025))
  L.push(cyl(MAT.anod, 0, .085, .068, .021, .05, 20, .024))
  L.push(box(MAT.anod, 0, .117, -.01, .012, .012, .03), box(MAT.anod, .028, .088, -.01, .012, .012, .03))
  // weapon light
  L.push(cyl(MAT.anod, .036, -.006, -.34, .014, .11, 14), box(MAT.anod, .028, -.006, -.32, .012, .01, .03))
  const g = parts(L)
  // the scope's eyepiece shows the magnified picture
  const eye = new T.Mesh(new T.CircleGeometry(.0185, 32), scopeLensMat(scopeTex))
  eye.position.set(0, .085, .094); g.add(eye)
  const obj = new T.Mesh(new T.CircleGeometry(.024, 24), MAT.lens); obj.position.set(0, .085, -.111); obj.rotation.y = Math.PI; g.add(obj)
  const tl = new T.Mesh(new T.CircleGeometry(.012, 16), MAT.torchLens); tl.position.set(.036, -.006, -.396); tl.rotation.y = Math.PI; g.add(tl)
  // gloves and sleeves
  const H = []
  hand(H, V(.004, -.088, .07), 1)
  arm(H, V(.03, -.12, .1), V(.21, -.34, .34))
  hand(H, V(-.01, -.06, -.255), -1, .3)
  arm(H, V(-.03, -.09, -.23), V(-.2, -.36, -.02))
  g.add(parts(H))
  return { g, muzzle: V(0, 0, -.64), eject: V(.02, .015, -.02), scope: eye, torch: V(.036, -.006, -.4), mag: [1, 2] }
}
function buildShotgun() {
  const L = []
  L.push(box(MAT.anod, 0, -.006, -.02, .028, .055, .18), cyl(MAT.steel, 0, 0, -.32, .011, .44, 12), cyl(MAT.anod, 0, -.0225, -.3, .011, .4, 12))
  L.push(box(MAT.poly, 0, -.022, -.265, .038, .04, .13), box(MAT.poly, 0, -.09, .075, .03, .1, .042, -.38), box(MAT.poly, 0, -.01, .23, .036, .07, .22))
  const g = parts(L)
  return { g, muzzle: V(0, 0, -.58), eject: V(.016, .006, -.04), torch: V(-.027, -.006, -.51), aimY: .04 }
}
function scopeLensMat(tex) {
  return new T.ShaderMaterial({
    uniforms: { t: { value: tex }, night: { value: 0 }, ads: { value: 0 }, off: { value: new T.Vector2() } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D t;uniform float night,ads;uniform vec2 off;varying vec2 vUv;
      void main(){vec2 p=vUv-.5;float r=length(p);
        vec3 c=texture2D(t,vUv).rgb;
        // low-power variable scope reticle: fine crosshair, heavy posts outside, a horseshoe and a lit centre dot
        vec2 q=p;float ax=abs(q.x),ay=abs(q.y);
        float fine=(step(ax,.0016)+step(ay,.0016))*step(max(ax,ay),.24);
        float post=(step(ax,.0065)*step(.24,ay)+step(ay,.0065)*step(.24,ax))*step(max(ax,ay),.48);
        float shoe=step(abs(length(q)-.075),.0035)*step(-.04,q.y);
        float dot_=smoothstep(.010,.004,length(q));
        vec3 ret=vec3(.015);vec3 lit=vec3(1.,.16,.05)*(2.+night*3.);
        c=mix(c,ret,clamp(fine+post,0.,1.));c=mix(c,lit,clamp(shoe*.9+dot_,0.,1.));
        float sh=smoothstep(.5,.3,length(p+off*.6));
        c*=sh*smoothstep(.5,.44,r);
        // away from the eye the eyepiece is just dark coated glass with a soft sheen
        vec3 gl=vec3(.006,.007,.009)+vec3(.022,.02,.032)*smoothstep(.32,.0,length(p-vec2(-.14,.17)))+vec3(.008,.012,.01)*smoothstep(.5,.25,r);
        c=mix(gl,c,smoothstep(.15,.85,ads));
        gl_FragColor=vec4(c,1.);}`,
  })
}

export const SPECS = {
  carbine: { name: 'Rifle', mag: 50, reserve: 120, rpm: 640, auto: true, dmg: 50, spread: .012, adsSpread: .0018, kick: .028, reload: 1.6, sound: 'carbine' },
  shotgun: { name: 'Shotgun', mag: 7, reserve: 28, rpm: 75, auto: false, dmg: 19, pellets: 9, spread: .045, adsSpread: .032, kick: .085, reload: .347, shell: true, sound: 'shotgun' },
}

export class Weapons {
  constructor(vmScene, renderer) {
    this.vm = vmScene
    this.scopeRT = new T.WebGLRenderTarget(384, 384, { type: T.HalfFloatType })
    this.scopeCam = new T.PerspectiveCamera(13, 1, .05, 400)
    this.rig = new T.Group(); vmScene.add(this.rig)
    this.c = buildCarbine(this.scopeRT.texture); this.s = buildShotgun()
    this.rig.add(this.c.g, this.s.g); this.s.g.visible = false
    for (const o of [this.c.g, this.s.g]) o.traverse(m => { if (m.isMesh) { m.castShadow = false; m.frustumCulled = false } })
    this.flash = this.makeFlash(); this.rig.add(this.flash)
    this.state = { carbine: { ammo: SPECS.carbine.mag, reserve: SPECS.carbine.reserve }, shotgun: { ammo: SPECS.shotgun.mag, reserve: SPECS.shotgun.reserve } }
    this.cur = 'carbine'; this.next = null
    this.t = { fire: 0, reload: 0, swap: 0, kick: 0, flash: 0, sprint: 0, ads: 0, bob: 0, pump: 0 }
    this.kick = V(0, 0, 0); this.kickRot = V(0, 0, 0); this.sway = new T.Vector2()
    this.casings = []
    this.casingGeo = new T.CylinderGeometry(.0045, .0045, .022, 8); this.casingGeo.rotateZ(Math.PI / 2)
    this.torchOn = false
    // where the weapon sits: at the hip and aimed (z of the aimed eyepiece), tilt at the hip
    this.pose = { cHip: V(.124, -.14, -.272), cAimZ: -.095, sHip: V(.108, -.14, -.245), sAimZ: -.115, cTilt: V(-.17, -.04, -.05), lHip: V(0, 0, 0), sTilt: V(-.07, -.05, -.07), sHand: V(0, -.016, 0) }
    this.loadModels()
  }
  loadModels() {
    const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder)
    loader.loadAsync(file('viewmodel.glb')).then(g => this.useModels(g.scene)).catch(e => console.warn('viewmodel', e))
  }
  useModels(root) {
    const sets = { gun: bakedMat('gun'), shotgun: bakedMat('shotgun'), arms: bakedMat('arms') }
    const glow = new T.MeshStandardMaterial({ color: 0x220000, emissive: 0xff2a10, emissiveIntensity: 3 })
    const byName = {}
    root.traverse(o => { if (o.name && !byName[o.name]) byName[o.name] = o })
    const take = (n, set) => {
      const o = byName[n]; if (!o) return null
      o.traverse(m => { if (m.isMesh) { m.material = n.endsWith('_red') ? glow : sets[set]; m.castShadow = false; m.frustumCulled = false } })
      o.removeFromParent(); return o
    }
    const morphMesh = o => { let f = null; o && o.traverse(m => { if (!f && m.isMesh && m.morphTargetInfluences) f = m }); return f }
    // carbine
    const c = this.c, cg = new T.Group()
    for (const n of ['frame', 'frame_red', 'trigger', 'armR']) { const o = take(n, n.startsWith('arm') ? 'arms' : 'gun'); if (o) cg.add(o) }
    c.bolt = take('bolt', 'gun'); c.magM = take('mag', 'gun'); cg.add(c.bolt, c.magM)
    c.armL = new T.Group(); for (const n of ['armL', 'armL_hand']) { const o = take(n, 'arms'); if (o) c.armL.add(o) }
    c.handL = morphMesh(byName.armL_hand); cg.add(c.armL)
    // holographic window: glass with the reticle in the rear frame, plain tinted glass in the front frame
    const holo = new T.Mesh(new T.PlaneGeometry(.0296, .0244), holoReticle()); holo.position.set(0, .062, -.0285); holo.renderOrder = 3
    holo.onBeforeRender = (r, sc, cam) => holoAim(holo, cam, .0296, .0244)
    const fg = new T.Mesh(new T.PlaneGeometry(.0296, .0244), new T.MeshBasicMaterial({ color: 0x2a3550, transparent: true, opacity: .06, depthWrite: false, blending: T.AdditiveBlending }))
    fg.position.set(0, .062, -.1015); fg.renderOrder = 2
    // matte black lining inside the hood, so the tunnel reads as a dark window rather than catching the room light
    const lin = new T.MeshStandardMaterial({ color: 0x050506, roughness: 1, metalness: 0, envMapIntensity: 0 })
    for (const [x, y, w, h, ry, rx] of [[-.0147, .062, .074, .0244, Math.PI / 2, 0], [.0147, .062, .074, .0244, -Math.PI / 2, 0], [0, .0743, .0296, .074, 0, Math.PI / 2], [0, .0497, .0296, .074, 0, -Math.PI / 2]]) {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), lin); m.position.set(x, y, -.065); m.rotation.set(rx, ry, 0); cg.add(m)
    }
    cg.add(holo, fg); c.scope = null; c.holo = holo
    const tl = new T.Mesh(new T.CircleGeometry(.0218, 28), MAT.torchLens); tl.position.set(-.042, .005, -.4405); tl.rotation.y = Math.PI; cg.add(tl)
    c.g.clear(); c.g.add(cg)
    c.muzzle.set(0, 0, -.542); c.eject.set(.018, .006, -.038); c.torch.set(-.042, .005, -.448); c.aimY = .062
    // shotgun: its own frame, trigger and sliding pump; the same two arms as the rifle (the grip sits in the same place)
    const s = this.s, sg = new T.Group()
    for (const n of ['sframe', 'sframe_red', 'strigger']) { const o = take(n, 'shotgun'); if (o) sg.add(o) }
    s.pump = new T.Group(); const pu = take('spump', 'shotgun'); if (pu) s.pump.add(pu)
    const armR = cg.getObjectByName('armR'); if (armR) sg.add(armR.clone())
    s.armL = c.armL.clone(); s.handL = morphMesh(s.armL); s.armL.position.copy(this.pose.sHand)
    s.pump.add(s.armL); sg.add(s.pump)
    const stl = new T.Mesh(new T.CircleGeometry(.0165, 24), MAT.torchLens); stl.position.set(-.027, -.006, -.5065); stl.rotation.y = Math.PI; sg.add(stl)
    s.g.clear(); s.g.add(sg)
    s.muzzle.set(0, 0, -.578); s.eject.set(.016, .006, -.040); s.torch.set(-.027, -.006, -.512); s.aimY = .040
    this.modelled = true
  }
  makeFlash() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .3; x.save(); x.translate(64, 64); x.rotate(a); const gr = x.createLinearGradient(0, 0, 60, 0); gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(1, 'rgba(255,140,40,0)'); x.fillStyle = gr; x.beginPath(); x.moveTo(0, -6); x.lineTo(60, 0); x.lineTo(0, 6); x.fill(); x.restore() }
    const gr = x.createRadialGradient(64, 64, 0, 64, 64, 34); gr.addColorStop(0, 'rgba(255,250,230,1)'); gr.addColorStop(1, 'rgba(255,160,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128)
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace
    const s = new T.Sprite(new T.SpriteMaterial({ map: t, blending: T.AdditiveBlending, depthWrite: false, transparent: true, color: new T.Color(4, 3.2, 2.2) }))
    s.scale.setScalar(.12); s.visible = false; return s
  }
  get spec() { return SPECS[this.cur] }
  get ammo() { return this.state[this.cur] }
  get model() { return this.cur === 'carbine' ? this.c : this.s }
  switchTo(id) { if (id === this.cur || this.next) return false; this.next = id; this.t.swap = .5; this.t.reload = 0; return true }
  startReload() {
    const a = this.ammo, s = this.spec; if (this.t.reload > 0 || this.next || a.ammo >= s.mag || a.reserve <= 0) return false
    // the shotgun loads one shell at a time: the time grows with the shells it needs (fire stops the reload)
    const len = s.shell ? .233 + s.reload * Math.min(s.mag - a.ammo, a.reserve) : s.reload
    this.t.reload = len; this.reloadLen = len; this.loaded = 0; return true
  }
  // Returns true when a shot leaves the barrel this frame.
  tryFire(dt, held, tapped) {
    this.t.fire -= dt
    const s = this.spec, a = this.ammo
    if (s.shell && this.t.reload > 0 && tapped && a.ammo > 0) { this.t.reload = 0; this.t.fire = .15 }   // fire breaks off a shell reload
    if (this.t.reload > 0 || this.next || this.t.swap > 0 || this.t.pump > 0) return false   // fires on the move too, even out of a sprint (pulling the trigger drops the sprint)
    if (!(s.auto ? held : tapped)) return false
    if (this.t.fire > 0) return false
    if (a.ammo <= 0) { this.t.fire = .25; this.dry = true; return false }
    a.ammo--; this.t.fire = 60 / s.rpm
    this.t.flash = s.pellets ? .07 : .05; this.t.kick = 1
    if (s.pellets) { this.t.pump = .62; this.pumped = false; return true }   // the hull comes out when the pump goes back
    const k = s.kick * (this.t.ads > .5 ? .6 : 1)
    this.kick.z += .035 + k * .4; this.kickRot.x += k * (1.6 + Math.random() * .6); this.kickRot.y += (Math.random() - .5) * k * 1.4
    this.eject()
    return true
  }
  eject() {
    const m = new T.Mesh(this.casingGeo, MAT.brass)
    const p = this.model.eject.clone().applyMatrix4(this.model.g.matrix); m.position.copy(p)
    this.rig.add(m); this.casings.push({ m, v: V(.6 + Math.random() * .4, .5 + Math.random() * .3, .15), r: V(Math.random() * 20, Math.random() * 20, 0), life: .6 })
  }
  ejectHull() {
    const m = new T.Mesh(this.hullGeo || (this.hullGeo = new T.CylinderGeometry(.0105, .0105, .062, 10).rotateZ(Math.PI / 2)), this.hullMat || (this.hullMat = new T.MeshStandardMaterial({ color: 0x8a1410, roughness: .45 })))
    m.position.copy(this.s.eject).applyMatrix4(this.s.g.matrix)
    this.rig.add(m); this.casings.push({ m, v: V(.9 + Math.random() * .4, .7 + Math.random() * .3, .2), r: V(Math.random() * 14, Math.random() * 14, 0), life: .7 })
  }
  melee(kind) { this.t.bash = .5; this.t.bashKind = kind }
  update(dt, st) {
    const t = this.t
    t.ads += ((st.aim && t.reload <= 0 && !st.sprint ? 1 : 0) - t.ads) * Math.min(1, dt * 12)
    t.sprint += ((st.sprint && st.moving ? 1 : 0) - t.sprint) * Math.min(1, dt * 7)
    t.bob += dt * (st.speed || 0) * 2.1
    if (t.swap > 0) {
      t.swap -= dt
      if (this.next && t.swap < .25) { this.cur = this.next; this.next = null; this.c.g.visible = this.cur === 'carbine'; this.s.g.visible = this.cur === 'shotgun' }
    }
    let reloadDip = 0, magOut = 0
    if (t.reload > 0) {
      t.reload -= dt
      const k = 1 - t.reload / this.reloadLen
      reloadDip = Math.sin(Math.min(1, k * 1.15) * Math.PI)
      magOut = k > .25 && k < .7 ? 1 : 0
      const s = this.spec, a = this.ammo
      if (s.shell) {
        // a shell goes into the tube every `reload` seconds after a short lift
        const due = Math.min(s.mag - a.ammo + this.loaded, Math.floor(Math.max(0, this.reloadLen - t.reload - .2) / s.reload + 1e-4))
        while (this.loaded < due && a.ammo < s.mag && a.reserve > 0) { a.ammo++; a.reserve--; this.loaded++; this.shellIn = true }
        reloadDip = Math.min(1, Math.min(k * 6, (1 - k) * 6)) * .55
        magOut = 0
        if (t.reload <= 0) this.reloaded = true
      } else if (t.reload <= 0) { const need = s.mag - a.ammo, take = Math.min(need, a.reserve); a.ammo += take; a.reserve -= take; this.reloaded = true }
    }
    // melee: the rifle butt swings out and in, or the gun drops away while you kick
    let bash = 0
    if (t.bash > 0) { t.bash -= dt; const k = 1 - t.bash / .5; bash = k < .3 ? 1 - Math.pow(1 - k / .3, 3) : 1 - (k - .3) / .7 }
    // springs back from recoil
    this.kick.multiplyScalar(Math.exp(-dt * 16)); this.kickRot.multiplyScalar(Math.exp(-dt * 11))
    this.sway.x += (-st.look.x * 2.2 - this.sway.x) * Math.min(1, dt * 10); this.sway.y += (-st.look.y * 2.2 - this.sway.y) * Math.min(1, dt * 10)
    const ads = t.ads, sp = t.sprint, mv = Math.min(1, (st.speed || 0) / 4)
    const shot = this.cur === 'shotgun'
    const P = this.pose
    const hip = (shot ? P.sHip : P.cHip).clone()
    const aim = shot ? V(0, -(this.s.aimY ?? .04), P.sAimZ) : V(0, -(this.c.aimY ?? .085), P.cAimZ)
    const pos = hip.lerp(aim, ads)
    pos.x += Math.sin(t.bob) * .012 * mv * (1 - ads * .7) + this.sway.x * .02
    pos.y += -Math.abs(Math.cos(t.bob)) * .012 * mv * (1 - ads * .7) + this.sway.y * .02 - reloadDip * .07 - (t.swap > 0 ? Math.sin(Math.min(1, t.swap / .5) * Math.PI) * .25 : 0)
    pos.z += this.kick.z
    if (bash) { if (t.bashKind === 'kick') { pos.y -= bash * .14; pos.x += bash * .05 } else { pos.x -= bash * .09; pos.z -= bash * .13; pos.y += bash * .02 } }
    pos.y -= sp * .05; pos.x -= sp * .06
    // breathing
    const br = performance.now() / 1000
    pos.y += Math.sin(br * 1.4) * .002 * (1 - ads * .5)
    this.rig.position.copy(pos)
    // the pump: back and forward after each shot, the gun rocking a little with it
    let pump = 0
    if (t.pump > 0) {
      t.pump -= dt; const k = 1 - t.pump / .62
      pump = k < .25 ? 0 : k < .55 ? (k - .25) / .3 : k < .85 ? 1 - (k - .55) / .3 : 0
      if (!this.pumped && k > .45) { this.pumped = true; this.pumpSound = true; this.ejectHull() }
    }
    pos.z += pump * .012; pos.y -= pump * .006
    const tl = shot ? P.sTilt : P.cTilt
    this.rig.rotation.set((t.bashKind === 'kick' ? -.5 : .15) * bash + tl.x * (1 - ads) + this.kickRot.x * (1 - ads * .3) + reloadDip * (shot ? .35 : .3) + sp * -.55 + this.sway.y * .1, tl.y * (1 - ads) + this.kickRot.y + reloadDip * (shot ? 0 : .12) + sp * .6 + this.sway.x * .12 + (t.bashKind === 'kick' ? 0 : 1.05) * bash, reloadDip * (shot ? .6 : .32) + sp * .35 + Math.sin(t.bob) * .01 * mv + tl.z * (1 - ads) + (t.bashKind === 'kick' ? .3 : .55) * bash, 'XYZ')
    // moving parts: bolt and slide cycle with each shot, the magazine drops and the left hand fetches a new one
    if (this.modelled) {
      const c = this.c, sg = this.s, kk = Math.max(0, t.kick)
      c.bolt.position.z = kk * .055
      if (sg.pump) {
        // the pump slides back 7 cm; on a reload the left hand leaves it to push shells up into the loading port
        const k = shot && t.reload > 0 ? 1 - t.reload / this.reloadLen : 0
        const feed = shot && t.reload > 0 ? Math.min(1, Math.min(k * 8, (1 - k) * 8)) : 0
        sg.pump.position.z = pump * .072
        const bounce = feed ? feed * Math.abs(Math.sin(((this.reloadLen || 0) - t.reload - .2) / SPECS.shotgun.reload * Math.PI)) : 0   // (0 * NaN before the first reload hid the hand)
        sg.armL.position.set(P.sHand.x + .012 * feed, P.sHand.y - .085 * feed + .03 * bounce * feed, P.sHand.z + .225 * feed)
        if (sg.handL && sg.handL.morphTargetInfluences) sg.handL.morphTargetInfluences[0] = feed * .8
      }
      t.kick = Math.max(0, t.kick - dt * 22)
      if (this.cur === 'carbine') {
        const k = t.reload > 0 ? 1 - t.reload / this.reloadLen : 0
        const out = k > .18 && k < .62 ? Math.min(1, (k - .18) * 7) : 0, back = k > .62 ? Math.max(0, 1 - (k - .62) * 6) : out
        c.magM.position.y = -.28 * out * (k < .5 ? 1 : 0) - .02 * back * (k >= .5 ? 1 : 0)
        c.magM.visible = !(k > .3 && k < .5)
        const reach = Math.sin(Math.min(1, k * 1.05) * Math.PI)
        // at the hip the left hand drops back under the magazine well, as in the clip; it rides up onto the handguard to aim
        const hp = (1 - ads) * (1 - reach), H = P.lHip
        c.armL.position.set(.01 * reach + H.x * hp, -.11 * reach + H.y * hp, .19 * reach + H.z * hp)
        if (c.handL && c.handL.morphTargetInfluences) c.handL.morphTargetInfluences[0] = Math.min(1, reach * 1.6) * (k > .4 && k < .62 ? .2 : 1)
      }
    }
    this.flash.visible = t.flash > 0; t.flash -= dt
    if (this.flash.visible) { this.flash.position.copy(this.model.muzzle).applyMatrix4(this.model.g.matrix).add(V(0, 0, -.02)); this.flash.material.rotation = Math.random() * 6; this.flash.scale.setScalar((shot ? .14 : .09) + Math.random() * .08) }
    for (let i = this.casings.length; i--;) {
      const c = this.casings[i]; c.life -= dt; c.v.y -= dt * 9; c.m.position.addScaledVector(c.v, dt); c.m.rotation.x += c.r.x * dt; c.m.rotation.y += c.r.y * dt
      if (c.life <= 0) { this.rig.remove(c.m); this.casings.splice(i, 1) }
    }
    MAT.torchLens.emissiveIntensity = this.torchOn ? 30 : 0
  }
  // World-space muzzle position for tracers and flashes.
  muzzleWorld(camera, out = V(0, 0, 0)) {
    out.copy(this.model.muzzle).applyMatrix4(this.model.g.matrix).applyMatrix4(this.rig.matrix)
    return camera.localToWorld(out)
  }
  torchWorld(camera, out = V(0, 0, 0)) {
    const m = this.model; out.copy(m.torch).applyMatrix4(m.g.matrix).applyMatrix4(this.rig.matrix)
    return camera.localToWorld(out)
  }
  renderScope(renderer, scene, camera, night) {
    if (this.cur !== 'carbine' || !this.c.scope) return
    this.c.scope.material.uniforms.ads.value = this.t.ads
    if (this.t.ads < .02) return
    this.scopeCam.position.copy(camera.position); this.scopeCam.quaternion.copy(camera.quaternion)
    this.scopeCam.fov = 13 - this.t.ads * 3; this.scopeCam.updateProjectionMatrix()
    this.c.scope.material.uniforms.night.value = night
    this.c.scope.material.uniforms.off.value.set(this.sway.x * .4, this.sway.y * .4)
    renderer.setRenderTarget(this.scopeRT); renderer.render(scene, this.scopeCam); renderer.setRenderTarget(null)
  }
}
