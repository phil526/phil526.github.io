// People: the enemy in tan field uniforms and your squad in black, on rigged soldier bodies driven by motion
// capture (the rig, clips and painted maps come from Nightfall's tools/make_troops.py, CC0 MakeHuman bodies
// and CMU mocap). Here they are recoloured, given the compound's habits and a simple squad mind.
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { clone as skClone } from 'three/addons/utils/SkeletonUtils.js'
import { pick as pickFn, protects as protectsFn, corner as cornerFn } from './cover.js'
import { addGear } from './gear.js'
import { BONES } from './gore.js'

const files = import.meta.glob('../models/*', { query: '?url', import: 'default', eager: true })
const file = n => files['../models/' + n]
const V = (x, y, z) => new T.Vector3(x, y, z)
const LOOKS = ['rifleman', 'scout', 'officer']
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder)
const tl = new T.TextureLoader()
const src = {}
export const ready = Promise.all(LOOKS.map(n => loader.loadAsync(file(n + '.glb')).then(g => { src[n] = g }))).catch(e => console.warn('soldiers', e))
// The bank's hostages (tools/make_civs.py, CC0 MakeHuman bodies on the same rig as the soldiers): Hale the
// manager in an overcoat and tie, Dana the teller, and customers Marcus, Ruth and Kenji. Loaded with the bank.
export const STAFF = ['hale', 'dana', 'marcus', 'ruth', 'kenji']
let staffP = null
export const staffReady = () => staffP ??= Promise.all(STAFF.map(n => loader.loadAsync(file(n + '.glb')).then(g => { src[n] = g }))).catch(e => console.warn('staff', e))
// what an unarmed doctor does in place of a soldier's moves
const STAFF_ALIAS = { march: 'patrol', crouchWalk: 'patrol', rest: 'idle', radio: 'tablet', crouchIdle: 'cower', aim: 'stand', hit: 'yield', die1: 'cower', die2: 'cower', die3: 'cower', run: 'jog' }
const staffMats = {}
function staffSkin(look) {
  if (staffMats[look]) return staffMats[look]
  const load = (n, srgb) => { const t = tl.load(file(`${look}_${n}.webp`)); t.flipY = false; t.anisotropy = 4; if (srgb) t.colorSpace = T.SRGBColorSpace; return t }
  const orm = load('body_orm')
  return (staffMats[look] = {
    p_body: new T.MeshStandardMaterial({ map: load('body_base', true), normalMap: load('body_normal'), roughnessMap: orm, metalnessMap: orm, aoMap: orm, roughness: 1, metalness: 1 }),
    p_hair: new T.MeshStandardMaterial({ map: load('hair', true), alphaTest: .42, side: T.DoubleSide, roughness: .5 }),
  })
}

const mats = {}
// faction: 'brigade' (the Vrana Brigade militia, desert camo), 'halberd' (Halberd Group's contractors, grey and
// ranger green), 'doctor' (scrubs), or none (your own squad in black)
const fixedGeo = {}
function skin(look, team, faction) {
  const k = look + team + (faction || '')
  if (mats[k]) return mats[k]
  const load = (n, srgb) => { const t = tl.load(file(`${look}_${n}.webp`)); t.flipY = false; t.channel = 1; t.anisotropy = 4; if (srgb) t.colorSpace = T.SRGBColorSpace; return t }
  const m = new T.MeshStandardMaterial({ map: load('base', true), normalMap: load('normal'), roughness: .86, metalness: 0 })
  // The painted maps are grey urban camo; repaint them in the shader, in linear light. Your squad wears black
  // multicam-style kit, the enemy a desert three-colour pattern. The painted shading is kept as detail, dark
  // painted parts (plates, pouches, webbing, boots, the gun) become the hard-kit colour, skin is left alone.
  const camo = faction === 'halberd'
    ? 'vec3 cA=vec3(.105,.11,.095),cB=vec3(.06,.064,.056),cC=vec3(.16,.158,.135);vec3 hk=vec3(.072,.078,.062);'
    : faction === 'doctor'
    ? 'vec3 cA=vec3(.10,.30,.30),cB=vec3(.085,.26,.26),cC=vec3(.11,.32,.31);vec3 hk=vec3(.05,.07,.07);'
    : faction === 'robber'
    ? 'vec3 cA=vec3(.028,.028,.031),cB=vec3(.026,.026,.029),cC=vec3(.030,.029,.031);vec3 hk=vec3(.021,.021,.023);'
    : faction === 'civ'
    ? 'vec3 cA=vec3(.075,.07,.068),cB=vec3(.07,.066,.064),cC=vec3(.08,.075,.07);vec3 hk=vec3(.035,.04,.055);'
    : team === 'enemy'
    ? 'vec3 cA=vec3(.32,.25,.16),cB=vec3(.17,.125,.08),cC=vec3(.23,.215,.14);vec3 hk=vec3(.25,.19,.115);'
    : 'vec3 cA=vec3(.030,.031,.033),cB=vec3(.021,.021,.023),cC=vec3(.038,.038,.036);vec3 hk=vec3(.017,.017,.019);'
  m.customProgramCacheKey = () => 'tb-skin-' + team + (faction || '')   // the two teams' shaders differ only in constants: keep them apart
  // robbers: which bones carry the face (seen through the balaclava's eye slot) and the legs (dark jeans, not combat trousers)
  const ru = m.userData.ru = { uHeadB: { value: -1 }, uLegB: { value: [-1, -1, -1, -1, -1, -1, -1, -1] } }
  m.onBeforeCompile = s => {
    if (faction === 'robber') {
      Object.assign(s.uniforms, ru)
      s.vertexShader = 'uniform float uHeadB;uniform float uLegB[8];varying float vHeadW,vLegW;\n' + s.vertexShader.replace('#include <skinning_vertex>', `#include <skinning_vertex>
        vHeadW=0.;vLegW=0.;
        for(int k=0;k<4;k++){float bi=skinIndex[k],bw=skinWeight[k];if(abs(bi-uHeadB)<.5)vHeadW+=bw;
          for(int j=0;j<8;j++)if(abs(bi-uLegB[j])<.5)vLegW+=bw;}`)
      s.fragmentShader = 'varying float vHeadW,vLegW;\n' + s.fragmentShader
    }
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      {vec3 c=diffuseColor.rgb;float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));float l=dot(c,vec3(.3,.59,.11));
       float skinK=smoothstep(.06,.14,mx-mn)*step(c.b,c.g)*step(c.g,c.r);
       ${faction === 'robber' ? 'skinK=0.;' : ''}   // robbers: balaclava and gloves, no skin (the eyes are their own little mesh in the eye slot)
       ${camo}
       vec2 q=vMapUv*vec2(26.,26.);
       float n1=tbN(q)*.65+tbN(q*2.3+5.1)*.35, n2=tbN(q*1.7+11.3)*.6+tbN(q*4.1+2.)*.4;
       vec3 cl=mix(cA,cB,smoothstep(.56,.6,n1));cl=mix(cl,cC,smoothstep(.6,.64,n2));
       float hard=1.-smoothstep(.035,.07,l);
       vec3 re=mix(cl,hk,hard)*${faction === 'robber' ? '(.9+clamp(l,0.,.6)*.25)' : team === 'enemy' || faction ? '(.55+clamp(l,0.,.6)*1.6)' : '(.7+clamp(l,0.,.6)*.8)'};   // robbers: plain dark clothes, the painted camo only as faint shading; your squad: black kit that stays dark in the torch
       ${faction === 'robber' ? 're=mix(re,vec3(.022,.03,.05)*(.8+clamp(l,0.,.6)*.6),smoothstep(.5,.9,vLegW)*(1.-hard*.7));' : ''}   // worn dark denim
       diffuseColor.rgb=mix(re,c,skinK);}`)
      .replace('void main() {', `float tbH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float tbN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(tbH(i),tbH(i+vec2(1,0)),f.x),mix(tbH(i+vec2(0,1)),tbH(i+vec2(1,1)),f.x),f.y);}
      void main() {`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n      roughnessFactor=mix(.9,.55,1.-smoothstep(.035,.07,dot(texture2D(map,vMapUv).rgb,vec3(.3,.59,.11))));')
  }
  return (mats[k] = m)
}
const bone = (root, n) => { let f; root.traverse(o => { if (!f && o.isBone && (o.name === n || new RegExp('^' + n + '_\\d+$').test(o.name))) f = o }); return f }
const node = (root, n) => { let f; root.traverse(o => { if (!f && (o.name === n || new RegExp('^' + n + '_\\d+$').test(o.name))) f = o }); return f }

let flashTex
function muzzleSprite() {
  if (!flashTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 1, 32, 32, 31); gr.addColorStop(0, 'rgba(255,250,230,1)'); gr.addColorStop(.25, 'rgba(255,190,90,.85)'); gr.addColorStop(1, 'rgba(255,90,20,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); flashTex = new T.CanvasTexture(c) }
  const s = new T.Sprite(new T.SpriteMaterial({ map: flashTex, color: new T.Color(3, 2.4, 1.6), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.scale.setScalar(.4); s.visible = false; return s
}
let beamMat
function torchBeam() {
  beamMat ||= new T.ShaderMaterial({
    vertexShader: 'varying vec3 vN;varying vec3 vV;varying float vY;void main(){vY=-position.y;vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;vN=normalMatrix*normal;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=abs(dot(normalize(vN),normalize(vV)));float a=pow(f,2.)*pow(max(0.,1.-vY/9.),1.8)*.11;gl_FragColor=vec4(vec3(1.,.93,.8)*a,1.);}',
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
  })
  const g = new T.CylinderGeometry(.03, 1.5, 9, 18, 1, true); g.translate(0, -4.5, 0); g.rotateX(-Math.PI / 2 + .12)
  const b = new T.Mesh(g, beamMat); b.position.set(.12, 1.32, .35); b.renderOrder = 5
  const s = new T.Sprite(new T.SpriteMaterial({ map: muzzleSprite().material.map, color: new T.Color(2.4, 2.2, 1.9), blending: T.AdditiveBlending, depthWrite: false, transparent: true }))
  s.scale.setScalar(.22); s.position.set(.12, 1.32, .38); const grp = new T.Group(); grp.add(b, s); return grp
}
let shadowTex
function blob() {
  if (!shadowTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); shadowTex = new T.CanvasTexture(c) }
  const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .015; return m
}

// a soft contact shadow under everyone's feet, so a kneeling hostage or a crouched suspect sits on the floor
// even where no shadow-casting light reaches (shared geometry and material)
let _blob = null
function contactShadow() {
  if (!_blob) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); // alphaMap reads the green channel, so paint the falloff as grey on opaque black (transparent white pixels
    // keep full green and gave a hard-edged disc)
    g.addColorStop(0, 'rgb(255,255,255)'); g.addColorStop(.3, 'rgb(150,150,150)'); g.addColorStop(.7, 'rgb(30,30,30)'); g.addColorStop(1, 'rgb(0,0,0)')
    x.fillStyle = '#000'; x.fillRect(0, 0, 64, 64); x.fillStyle = g; x.fillRect(0, 0, 64, 64)
    const geo = new T.PlaneGeometry(.95, .95); geo.rotateX(-Math.PI / 2)
    _blob = { geo, mat: new T.MeshBasicMaterial({ color: 0, alphaMap: new T.CanvasTexture(c), transparent: true, opacity: .62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }) }
  }
  const m = new T.Mesh(_blob.geo, _blob.mat); m.position.y = .012; m.renderOrder = 1; return m
}
export class Soldier {
  constructor(game, o) {
    this.game = game; this.team = o.team; this.look = o.look || 'rifleman'
    this.faction = o.faction || (o.team === 'enemy' ? 'brigade' : null)
    this.g = new T.Group(); this.g.position.copy(o.p); this.yaw = o.yaw || 0; this.g.rotation.y = this.yaw
    this.blob = contactShadow(); this.g.add(this.blob)
    this.hp = o.hp || 100; this.dead = false; this.alert = 0; this.state = o.state || 'idle'
    this.post = o.p.clone(); this.home = o.yaw || 0; this.crouch = !!o.crouch; this.rusher = !!o.rush; this.group = o.group || 0
    this.patrol = o.patrol || null; this.pi = 0; this.wait = Math.random() * 3
    this.fireT = 1 + Math.random(); this.burst = 0; this.seen = 0; this.lastSeen = null; this.react = 0; this.flinch = 0
    this.vel = V(0, 0, 0); this.anim = ''; this.think = Math.random() * .2; this.idleClip = o.idle || (Math.random() < .3 ? 'rest' : 'idle')
    this.headP = V(); this.faceP = V(); this.chestP = V(); this.pelvisP = V(); this.muzzleP = V()
    const root = skClone(src[this.look].scene.getObjectByName(this.look) || src[this.look].scene)
    this.staff = STAFF.includes(this.look)
    const mat = this.staff ? null : skin(this.look, this.team, this.faction), sm = this.staff && staffSkin(this.look)
    this.faces = []
    root.traverse(m => { if (m.isMesh) { m.material = sm ? sm[m.material.name] || sm.p_body : mat; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; if (m.morphTargetInfluences) this.faces.push(m) } })
    // root hangs from a tilt group pivoting at his feet, which a death can topple (gore.js)
    this.root = root; this.tilt = new T.Group(); this.tilt.add(root); this.g.add(this.tilt); this.g.add(this.shadow = blob())
    // the packed 8-bit normals in the soldier files came out scrambled, which the torch showed as white speckle
    // ("snow camo"): rebuild them once per mesh as floats from the shape itself
    if (!this.staff) root.traverse(m => { if (m.isSkinnedMesh) { const u = m.geometry.uuid; if (!fixedGeo[u]) { const g = m.geometry.clone(); g.deleteAttribute('normal'); g.computeVertexNormals(); fixedGeo[u] = g } m.geometry = fixedGeo[u] } })
    if (!this.staff) addGear(this, root, this.team, this.faction)
    this.talk = 0; this.blinkT = 2 + Math.random() * 3
    // a patrol torch: a soft beam and a hot spot ahead of the chest (the light itself is faked, it costs nothing)
    if (o.torch) { this.torchFx = torchBeam(); this.g.add(this.torchFx) }
    this.mixer = new T.AnimationMixer(root); this.actions = {}
    for (const c of src[this.look].animations) if (c.name.startsWith(this.look + '|')) { const k = c.name.split('|')[1]; this.actions[k] = this.mixer.clipAction(c) }
    this.bones = {}; for (const n of BONES) this.bones[n] = bone(root, n)
    this.head = bone(root, 'head'); this.neck = bone(root, 'neck_01'); this.spine = bone(root, 'spine_03'); this.pelvis = bone(root, 'pelvis')
    this.muzzle = node(root, this.look + '_muzzle')
    this.flash = muzzleSprite(); game.scene.add(this.flash)
    game.scene.add(this.g)
    this.play(this.crouch ? 'crouchIdle' : this.idleClip, 0)
    this.mixer.update(Math.random() * 3)
  }
  play(n, fade = .25, once = false, rate = 1) {
    if (this.staff && !this.actions[n]) n = STAFF_ALIAS[n] || 'idle'
    const a = this.actions[n]; if (!a) return
    if (this.anim === n && !once) { a.setEffectiveTimeScale(rate); return }
    const prev = this.actions[this.anim]
    a.reset(); a.setLoop(once ? T.LoopOnce : T.LoopRepeat, once ? 1 : Infinity); a.clampWhenFinished = once; a.setEffectiveTimeScale(rate); a.setEffectiveWeight(1); a.play()
    if (prev && prev !== a) a.crossFadeFrom(prev, fade, false)
    this.anim = n
  }
  // Hit test against a ray: the head, then a capsule round each part of him (torso, upper and lower arms and
  // legs), so a round hits the part it actually reaches. Returns {t (where it enters), head, bone} or null.
  hit(o, d) {
    if (this.dead) return null
    let best = null
    const hs = this.headP, toC = hs.clone().sub(o), tc = toC.dot(d)
    if (tc > 0) { const dd = toC.lengthSq() - tc * tc; if (dd < .13 * .13) best = { t: tc - Math.sqrt(.13 * .13 - dd), head: true, bone: 'head', pt: o.clone().addScaledVector(d, tc - Math.sqrt(Math.max(0, .1 * .1 - dd))) } }
    const segHit = (a, b, r, bone) => {
      // closest approach between the ray and segment ab; the round enters the capsule a little before that
      const u = b.clone().sub(a), w0 = o.clone().sub(a), A = d.dot(d), B = d.dot(u), C = u.dot(u), D = d.dot(w0), E = u.dot(w0)
      const den = A * C - B * B; let sc = den > 1e-6 ? (B * E - C * D) / den : 0, tcc = den > 1e-6 ? (A * E - B * D) / den : 0
      tcc = Math.max(0, Math.min(1, tcc)); sc = Math.max(0, (B * tcc - D) / A)
      const p = o.clone().addScaledVector(d, sc), q = a.clone().addScaledVector(u, tcc), dist = p.distanceTo(q)
      if (dist < r) {
        const t = Math.max(0, sc - Math.sqrt(r * r - dist * dist))
        // the hit test is generous; where the round really meets cloth is a little further in (for the blood)
        const ri = r * .68, pt = o.clone().addScaledVector(d, Math.max(0, sc - Math.sqrt(Math.max(0, ri * ri - dist * dist))))
        if (!best || t < best.t) best = { t, head: false, bone, pt }
      }
    }
    const Bn = this.bones
    if (Bn?.pelvis && Bn.foot_l && Bn.hand_r) {
      const w = n => Bn[n].getWorldPosition(V())
      segHit(this.pelvisP, this.chestP, .19, 'pelvis'); segHit(this.chestP, w('neck_01'), .17, 'spine_03')
      for (const s of ['l', 'r']) {
        const ua = w('upperarm_' + s), la = w('lowerarm_' + s), ha = w('hand_' + s), th = w('thigh_' + s), ca = w('calf_' + s), fo = w('foot_' + s)
        if (Bn['upperarm_' + s].scale.x > .01) segHit(ua, la, .07, 'upperarm_' + s)
        if (Bn['lowerarm_' + s].scale.x > .01 && Bn['upperarm_' + s].scale.x > .01) segHit(la, ha, .06, 'lowerarm_' + s)
        if (Bn['thigh_' + s].scale.x > .01) segHit(th, ca, .1, 'thigh_' + s)
        if (Bn['calf_' + s].scale.x > .01 && Bn['thigh_' + s].scale.x > .01) segHit(ca, fo, .08, 'calf_' + s)
      }
      // the chest bone sits low: a round to the upper chest should be "spine_03"
      if (best?.bone === 'pelvis' && o.clone().addScaledVector(d, best.t).y > (this.pelvisP.y + this.chestP.y) / 2) best.bone = 'spine_03'
    } else {
      segHit(this.pelvisP, this.chestP, .25, 'spine_03')
      segHit(this.g.position.clone().add(V(0, .3, 0)), this.pelvisP, .2, 'pelvis')
    }
    return best
  }
  // info (optional): { p hit point, dir, weapon, zone } for a round, { frag, k, p } for a grenade (blood and deaths: gore.js)
  damage(n, head, from, info) {
    if (this.dead) return
    const GR = this.game.gore
    if (info && GR) { if (info.frag) GR.hit(this, { p: this.chestP.clone().add(V(0, -.15, 0)), dir: this.chestP.clone().sub(info.p), weapon: 'frag' }); else if (info.p) GR.hit(this, info) }
    this.hp -= head ? 999 : n
    this.flinch = .35
    if (this.team === 'enemy') {
      this.alert = Math.max(this.alert, 1); this.react = Math.min(this.react, .15); if (from) this.lastSeen = from.clone()
      // hit out in the open: run for cover now; hit while peeking: duck back in
      if (this.hp > 0) { if (!this.cover || this.tac === 'free') this.coverT = Math.min(this.coverT ?? 0, .05); else if (this.tac === 'peek') { this.tac = 'hide'; this.hideT = 1.2 + Math.random() } }
    }
    if (this.hp <= 0) this.die(head, from, info)
    else { if (!head) this.play('hit', .08, true, 1.3); if (Math.random() < .45) this.game.audio.voice('hurt', this.g.position) }
  }
  // the first one to spot you calls it out (one shout every few seconds across the map)
  shout(G) { const now = performance.now(); if (this.team !== 'enemy' || now - (G.lastShout || 0) < 4000) return; G.lastShout = now; G.audio.voice('shout', this.g.position) }
  die(head, from, info) {
    this.dead = true; this.hp = 0; if (this.blob) this.blob.visible = false; if (this.cover) this.cover.taken = null
    if (this.team === 'enemy') { const G = this.game; G.bark?.(this, 'mandown'); for (const e of G.enemies) if (!e.dead && e !== this && e.team === 'enemy' && e.faction === this.faction && e.g.position.distanceTo(this.g.position) < 12) { e.suppress = Math.min(3, (e.suppress || 0) + 1.2); if (!e.alert) { e.alert = 1; e.react = .5 + Math.random() * .5; e.lastSeen = (from || G.player.pos).clone() } } }
    if (this.game.gore) this.game.gore.kill(this, { ...(info || {}), head, from: from || this.game.player.pos })
    else this.play(['die1', 'die2', 'die3'][Math.random() * 3 | 0], .12, true)
    if (!head || Math.random() < .3) this.game.audio.voice('die', this.g.position)
    this.game.onKill(this, head)
  }
  updateBones() {
    this.g.updateMatrixWorld(true)
    this.head.getWorldPosition(this.headP); this.headP.y += .06; this.faceP.copy(this.headP); this.faceP.y -= .03
    this.spine.getWorldPosition(this.chestP); this.pelvis.getWorldPosition(this.pelvisP)
    if (this.muzzle) this.muzzle.getWorldPosition(this.muzzleP); else this.muzzleP.copy(this.chestP)
  }
  face(target, dt, rate = 6) {
    const want = Math.atan2(target.x - this.g.position.x, target.z - this.g.position.z)
    let d = want - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d))
    this.yaw += d * Math.min(1, dt * rate); this.g.rotation.y = this.yaw
    return Math.abs(d)
  }
  move(dir, speed, dt) {
    const w = this.game.world, p = this.g.position
    p.addScaledVector(dir, speed * (this.limp > 0 ? .55 : 1) * dt); w.collide(p, .32, 1.7, .45)   // a leg wound slows him
    const gy = w.ground(p.x, p.z, p.y + .1, .5); p.y += (gy - p.y) * Math.min(1, dt * 12)
  }
  update(dt, G) {
    if (!this.fall?.rag) this.mixer.update(dt)   // a ragdoll drives the bones once he is down
    // the doctors' faces: the mouth moves while they talk (this.talk > 0), and they blink
    if (this.faces.length) {
      this.blinkT -= dt; if (this.blinkT < -.14) this.blinkT = 2 + Math.random() * 4
      const t = performance.now() / 1000, open = this.talk > 0 ? Math.max(0, Math.sin(t * 13) * .5 + Math.sin(t * 7.3) * .35) * .8 : 0
      this.talk = Math.max(0, this.talk - dt)
      for (const f of this.faces) { f.morphTargetInfluences[0] = open; f.morphTargetInfluences[1] = this.blinkT < 0 ? 1 : 0 }
    }
    if (this.strobe) this.strobe.emissiveIntensity = (G.nvK || 0) > .1 && performance.now() % 1400 < 80 ? 60 : 0
    this.flash.visible = this.flashT > 0; this.flashT -= dt
    if (this.dead) { if (this.torchFx) this.torchFx.visible = false; this.game.gore?.updateFall(this, dt); this.updateBones(); return }
    this.flinch = Math.max(0, this.flinch - dt); this.limp = Math.max(0, (this.limp || 0) - dt); this.armHit = Math.max(0, (this.armHit || 0) - dt)
    if (this.script) this.script(dt, this)   // a story scene drives this soldier
    else if (this.team === 'enemy') this.enemyMind(dt, G); else this.allyMind(dt, G)
    this.updateBones()
    if (this.flash.visible) this.flash.position.copy(this.muzzleP)
  }
  sees(target, range) {
    const eye = this.g.position.clone().add(V(0, this.crouch ? 1.1 : 1.6, 0))
    if (eye.distanceTo(target) > range) return false
    return this.game.world.clear(eye, target) && !this.game.nades?.blocks(eye, target)
  }
  enemyMind(dt, G) {
    const P = G.player, pe = P.eye
    // developer mode: frozen where they stand
    if (G.dev && !G.dev.ai) { this.play(this.crouch ? 'crouchIdle' : 'idle', .3); return }
    this.think -= dt
    if (this.think <= 0) {
      this.think = .18
      const d = this.g.position.distanceTo(P.pos)
      const range = (G.map.night ? 26 : 42) + (P.torch ? 22 : 0) + (this.alert ? 25 : 0)
      const ang = Math.atan2(P.pos.x - this.g.position.x, P.pos.z - this.g.position.z) - this.yaw
      const inFov = this.alert || Math.abs(Math.atan2(Math.sin(ang), Math.cos(ang))) < 1.15 || d < 4
      this.canSee = !P.dead && !P.down && inFov && this.sees(pe.clone().add(V(0, -.2, 0)), range)
      if (this.canSee) {
        if (!this.alert) { this.react = G.diff.react * (.7 + Math.random() * .6); G.alertNear(this.g.position, 22, this); this.shout(G); G.bark?.(this, 'contact') }
        this.alert = 1; this.seen += .18; this.lastSeen = P.pos.clone()
      } else this.seen = Math.max(0, this.seen - .09)
      // the player's gun is on me: out in the open, get to cover; peeking, sometimes duck back in
      if (this.canSee && !this.rusher && P.fwd) {
        const to = this.chestP.clone().sub(pe), L = to.length()
        if (L > 1 && to.dot(P.fwd) / L > Math.cos(Math.min(.2, .9 / L + .03))) {
          if (this.tac === 'free') this.coverT = Math.min(this.coverT ?? 0, .1)
          else if (this.tac === 'peek' && Math.random() < .22) { this.tac = 'hide'; this.hideT = .7 + Math.random() * .9 }
        }
      }
      // allies are targets too, but only when the player is not in view
      this.target = this.canSee ? 'player' : null
      // two sides of the enemy at war with each other (the militia and the contractors sent to clean up)
      if (!this.canSee && G.factionWar) {
        let best = null, bd = 34
        for (const e of G.enemies) {
          if (e.dead || e.faction === this.faction) continue
          const d2 = this.g.position.distanceTo(e.g.position); if (d2 < bd && this.sees(e.headP, 34)) { bd = d2; best = e }
        }
        if (best) { this.target = best; if (!this.alert) { this.alert = 1; this.react = .4 + Math.random() * .6 } this.lastSeen = best.g.position.clone() }
      }
      if (!this.canSee && this.alert) {
        for (const a of G.allies) if (!a.dead && this.g.position.distanceTo(a.g.position) < 30 && this.sees(a.headP, 30)) { this.target = a; break }
      }
    }
    if (!this.alert) {
      // patrol or stand at the post
      if (this.patrol) {
        const t = this.patrol[this.pi], dir = t.clone().sub(this.g.position); dir.y = 0
        if (dir.length() < .4) { this.wait -= dt; this.play('idle'); if (this.wait <= 0) { this.pi = (this.pi + 1) % this.patrol.length; this.wait = 2 + Math.random() * 3 } }
        else { this.face(t, dt, 3); this.move(dir.normalize(), 1.2, dt); this.play('patrol', .3, false, .95) }
      } else this.play(this.crouch ? 'crouchIdle' : this.idleClip)
      return
    }
    this.react -= dt
    this.suppress = Math.max(0, (this.suppress || 0) - dt * .8)
    // stunned by a flashbang: blind, deaf, staggering
    if (this.stun > 0) { this.stun -= dt; this.play('stunned', .15); this.crouch = false; return }
    // running from a grenade: a beat to see it, then away from it as fast as he can
    if (this.evade) {
      const ev = this.evade
      if (ev.wait > 0) ev.wait -= dt
      else {
        ev.t -= dt; const dir = this.g.position.clone().sub(ev.from); dir.y = 0
        if (dir.lengthSq() < .01) dir.set(Math.random() - .5, 0, Math.random() - .5)
        dir.normalize(); this.face(this.g.position.clone().add(dir), dt, 10); this.move(dir, 4.4, dt); this.play('sprint', .15); this.crouch = false
        if (this.cover) { this.cover.taken = null; this.cover = null } this.tac = 'free'; this.coverT = .3
        if (ev.t <= 0) this.evade = null
        return
      }
    }
    this.tactics(dt, G)
    // shooting in bursts, only when the soldier is up and looking (never while hiding or running)
    this.fireT -= dt
    this.coverFire = Math.max(0, (this.coverFire || 0) - dt)
    // changing magazines: tucked in behind cover if there is any, crouched where he stands if not
    if (this.reloadT > 0) {
      this.reloadT -= dt
      if (this.reloadT <= 0) this.mag = 26 + (Math.random() * 6 | 0)
      else if (this.tac !== 'move') { if (this.tac === 'peek') { this.tac = 'hide'; this.hideT = this.reloadT + .3 } return }
    }
    const up = this.tac !== 'hide' && this.tac !== 'move' || this.tac === 'move' && this.rusher
    if (this.target && up && this.react <= 0 && this.fireT <= 0 && this.flinch <= 0 && G.dev?.fire !== false) {
      if (this.burst <= 0) this.burst = (this.coverFire > 0 ? 4 : 2) + (Math.random() * 3 | 0)
      this.burst--; this.fireT = this.burst > 0 ? .11 + Math.random() * .05 : G.diff.pause * (this.coverFire > 0 ? .45 : 1) * (.7 + Math.random() * .8)
      this.shoot(G)
      this.mag = (this.mag ?? 20 + (Math.random() * 10 | 0)) - 1
      if (this.mag <= 0) {
        this.reloadT = 2.3 + Math.random() * .6; this.burst = 0
        if (this.tac === 'peek') { this.tac = 'hide'; this.hideT = this.reloadT + .3 } else if (this.tac === 'free') this.crouch = true
        G.bark?.(this, 'reload'); G.audio.play?.('reload', { pos: this.g.position, vol: .5, vary: .1 })
      }
    }
  }
  // Fighting from cover: run to a point that hides you from the threat, crouch, pop up (or lean out) to shoot,
  // duck when shot at, move again when flanked; flankers swing round the side; everyone pushes up if they lose you.
  tactics(dt, G) {
    const P = G.player, w = G.world, sp = this.g.position
    const tgtPos = this.target === 'player' ? P.pos : this.target ? this.target.g.position : this.lastSeen
    const threat = this.target === 'player' ? P.eye.clone() : this.target ? this.target.headP.clone() : this.lastSeen ? this.lastSeen.clone().setY(this.lastSeen.y + 1.5) : null
    if (!this.tac) {
      this.tac = 'free'; this.coverT = Math.random() * .6; this.cycle = 0; this.lostT = 0; this.from = sp.clone()
      // a few in each group go round the side
      G.flankers = G.flankers || {}
      const k = this.group || 0
      if (!this.rusher && (G.flankers[k] || 0) < (G.diff.flank ?? 1) && Math.random() < .45) { this.role = 'flank'; G.flankers[k] = (G.flankers[k] || 0) + 1 }
    }
    this.coverT -= dt
    const lost0 = this.lostT
    this.lostT = this.canSee || this.target ? 0 : this.lostT + dt
    if (lost0 < 3.5 && this.lostT >= 3.5 && this.tac !== 'hide' && !G.enemies.some(e => !e.dead && e.canSee)) G.bark?.(this, 'lost')
    if (this.react > 0 || !threat) { if (tgtPos) this.face(tgtPos, dt, 7); this.play(this.crouch ? 'crouchAim' : 'aim', .2); return }
    // rushers: straight at you
    if (this.rusher) {
      const d = sp.distanceTo(tgtPos)
      if (d > 6) { const dir = tgtPos.clone().sub(sp); dir.y = 0; dir.normalize(); this.face(tgtPos, dt, 7); this.move(dir, 2.6, dt); this.play(this.target ? 'aimWalk' : 'jog', .25); this.tac = 'move' }
      else { this.tac = 'free'; this.face(tgtPos, dt, 7); this.play('aim', .2) }
      return
    }
    const cov = G.cover || []
    // (re)choose cover: none yet, the old one no longer hides us, or we lost the enemy for a while (push up)
    if (this.coverT <= 0 && this.tac !== 'move') {
      this.coverT = 2.5 + Math.random() * 2
      const stale = this.cover && !protectsFn(w, this.cover, threat)
      const push = this.lostT > 5 && this.lastSeen
      if (!this.cover || stale || push) {
        const flank = this.role === 'flank' && !this.flanked ? (this.from || sp) : null
        let c = pickFn(w, G.nav, cov, this, threat, { flank, max: flank ? 16 : 12, closer: push ? Math.hypot(sp.x - threat.x, sp.z - threat.z) : 0 })
        // nothing built for it here: any corner, doorway or room edge that hides him will do
        if (!c && !flank && !push && (!this.cover || stale)) c = cornerFn(w, G.nav, this, threat, { max: 11 })
        if (c && c !== this.cover) {
          if (this.cover) this.cover.taken = null
          this.cover = c; c.taken = this; this.tac = 'move'; this.moveT = 0; this.lastP = sp.clone(); this.path = c.path ? c.path.slice() : [c.p.clone()]
          if (flank) { this.flanked = true; G.onFlank?.(this); G.bark?.(this, 'flank') }
          else if (this.target && sp.distanceTo(c.p) > 3) {
            // moving between cover with the enemy in sight: ask the others to keep his head down
            G.bark?.(this, push ? 'push' : 'move')
            for (const e of G.enemies) if (!e.dead && e !== this && e.team === 'enemy' && e.faction === this.faction && e.target && e.g.position.distanceTo(sp) < 18) e.coverFire = 2.2
          }
        } else if (stale) { this.cover.taken = null; this.cover = null; this.tac = 'free' }
        if (!c && flank) { this.flanked = true; this.coverT = 0 }
        if (push) this.lostT = 0
      }
    }
    if (this.tac === 'move' && this.cover) {
      while (this.path.length > 1 && Math.hypot(this.path[0].x - sp.x, this.path[0].z - sp.z) < .4) this.path.shift()
      const goal = this.path.length > 1 ? this.path[0] : this.cover.p, dir = goal.clone().sub(sp); dir.y = 0
      const d = dir.length() + (this.path.length > 1 ? 5 : 0)
      this.moveT += dt
      if (d < .3) { this.tac = 'hide'; this.hideT = .6 + Math.random() * 1.2; this.crouch = this.cover.low; return }
      dir.normalize()
      this.face(d > 2 || !tgtPos ? goal : tgtPos, dt, 8)
      this.move(dir, this.role === 'flank' ? 3.9 : 3.4, dt)
      this.play(d > 2 ? 'sprint' : 'crouchWalk', .2, false, d > 2 ? 1 : 1.3)
      this.crouch = false
      // stuck on something: give this point up
      if (this.moveT > 1.2) { if (sp.distanceTo(this.lastP) < .35) { this.cover.bad = this; this.cover.taken = null; this.cover = null; this.tac = 'free'; this.coverT = 0 } this.moveT = 0; this.lastP = sp.clone() }
      return
    }
    if (this.cover && (this.tac === 'hide' || this.tac === 'peek')) {
      const c = this.cover
      if (tgtPos) this.face(tgtPos, dt, 6)
      if (this.tac === 'hide') {
        // tall cover: stay tucked in behind it
        if (!c.low) { const dir = c.p.clone().sub(sp); dir.y = 0; if (dir.length() > .08) { this.move(dir.normalize(), 2.2, dt); this.play(dir.x * Math.cos(this.yaw) - dir.z * Math.sin(this.yaw) > 0 ? 'strafeL' : 'strafeR', .15) } else this.play('ready', .3) }
        else { this.crouch = true; this.play('crouchIdle', .25) }
        this.hideT -= dt * (this.suppress > 1 ? .35 : 1)
        if (this.hideT <= 0) { this.tac = 'peek'; this.peekT = 1.1 + Math.random() * 1.4; this.cycle++ }
      } else {
        if (c.low) { this.crouch = false; this.play('aim', .2) }
        else {
          const dir = c.lean.clone().sub(sp); dir.y = 0
          if (dir.length() > .08) { this.move(dir.normalize(), 2.4, dt); this.play(dir.x * Math.cos(this.yaw) - dir.z * Math.sin(this.yaw) > 0 ? 'strafeL' : 'strafeR', .15) } else this.play('aim', .2)
        }
        this.peekT -= dt
        if (this.peekT <= 0 || this.suppress > 1.6 || this.flinch > 0 && Math.random() < .5) { this.tac = 'hide'; this.hideT = .9 + Math.random() * 1.6 + this.suppress * .5 }
      }
      return
    }
    // no cover to be had: hold, shooting, and step sideways now and then
    this.crouch = false
    if (tgtPos) this.face(tgtPos, dt, 7)
    this.strafeT = (this.strafeT ?? 1 + Math.random() * 2) - dt
    if (this.strafeT < 0) {
      const side = this.strafeDir || (Math.random() < .5 ? -1 : 1)
      const dir = V(Math.cos(this.yaw) * side, 0, -Math.sin(this.yaw) * side)
      this.move(dir, 1.7, dt); this.play(side > 0 ? 'strafeR' : 'strafeL', .15); this.strafeDir = side
      if (this.strafeT < -.7) { this.strafeT = 1.4 + Math.random() * 2.5; this.strafeDir = 0 }
    } else if (!this.target && this.lastSeen && sp.distanceTo(this.lastSeen) > 3 && this.lostT > 2.5) {
      const dir = this.lastSeen.clone().sub(sp); dir.y = 0; dir.normalize(); this.move(dir, 1.6, dt); this.play('aimWalk', .25)
    } else if (this.flinch <= 0) this.play('aim', .2)
  }
  shoot(G) {
    this.flashT = .05; this.flash.material.rotation = Math.random() * 6
    G.audio.gunshot('enemy', G.map.inside, this.g.position)
    const from = this.muzzleP.clone()
    if (this.target === 'player') {
      const P = G.player, d = from.distanceTo(P.eye)
      // hit chance: worse far away, against a moving or crouched target, in the first second of contact
      let ch = G.diff.acc * (G.dev?.acc ?? 1) * (this.armHit > 0 ? .6 : 1) * Math.min(1, 9 / (d + 3)) * (P.moving ? .65 : 1) * (P.crouched ? .75 : 1) * Math.min(1, .35 + this.seen * .5)
      const hitIt = Math.random() < ch
      const aim = P.eye.clone().add(V(0, -.35, 0))
      if (!hitIt) aim.add(V((Math.random() - .5) * 1.6, (Math.random() - .5) * 1.0, (Math.random() - .5) * 1.6))
      G.fx.tracer(from, aim, true)
      { const dd = aim.clone().sub(from), L = dd.length(); dd.divideScalar(L); const wh = G.world.ray(from, dd, L); G.breach.shootGlass(from, dd, wh ? wh.t : L) }
      if (hitIt) G.hurtPlayer(G.diff.dmg * (.8 + Math.random() * .4), from)
      else { G.fx.whiz(from, aim); const dir = aim.clone().sub(from).normalize(), h = G.world.ray(from, dir, 80); if (h) G.fx.impact(from.clone().addScaledVector(dir, h.t), h.n, false) }
    } else if (this.target) {
      const aim = this.target.chestP.clone().add(V((Math.random() - .5) * .8, (Math.random() - .5) * .6, (Math.random() - .5) * .8))
      G.fx.tracer(from, aim, true)
      const dir = aim.clone().sub(from).normalize(), h = G.world.ray(from, dir, 80)
      G.breach.shootGlass(from, dir, h ? h.t : from.distanceTo(aim))
      if (h) G.fx.impact(from.clone().addScaledVector(dir, h.t), h.n, false)
      // a rival is fair game; your own squad's bodies are not ours to settle here
      if (this.target.faction && this.target.team === 'enemy' && this.target.faction !== this.faction && !this.target.dead && Math.random() < (this.faction === 'halberd' ? .34 : .2)) {
        if (!h || h.t > from.distanceTo(aim) - .5) { this.target.damage(this.faction === 'halberd' ? 40 : 30, false, this.g.position); G.fx.blood(aim, dir) }
      }
    }
  }
  // the player is down: the nearest team mate runs to him (round the furniture), kneels and patches him up
  reviveMind(dt, G) {
    const P = G.player, sp = this.g.position, to = P.pos.clone().sub(sp); to.y = 0
    const d = to.length()
    if (d > 22) { const t = G.trailPoint(4); sp.copy(t) }
    if (d > 1.05) {
      this.rT = (this.rT || 0) - dt
      if (this.rT <= 0 || !this.rpath) { this.rT = 1; const fl = G.nav.flood(sp, 30); this.rpath = G.nav.path(fl, P.pos.clone(), sp.y) || [P.pos.clone()] }
      while (this.rpath.length > 1 && Math.hypot(this.rpath[0].x - sp.x, this.rpath[0].z - sp.z) < .4) this.rpath.shift()
      const goal = this.rpath[0] || P.pos, dir = goal.clone().sub(sp); dir.y = 0; dir.normalize()
      this.face(goal, dt, 9); this.move(dir, d > 3 ? 4.8 : 2.4, dt); this.play('jog', .2, false, 1.15)
      this.crouch = false; P.reviveK = Math.max(0, (P.reviveK || 0) - dt * .5)
      return
    }
    this.face(P.pos, dt, 8); this.crouch = true; this.play('crouchIdle', .3)
    if (!this.medic) { this.medic = true; G.audio.play('medic', { pos: sp, vol: 1.1 }) }
    P.reviveK = (P.reviveK || 0) + dt / 4
    if (P.reviveK >= 1) { this.medic = false; this.crouch = false; this.rpath = null; G.getUp(this) }
  }
  allyMind(dt, G) {
    const P = G.player
    if (P.down && G.reviver === this) return this.reviveMind(dt, G)
    this.think -= dt
    if (this.think <= 0) {
      this.think = .25
      let best = null, bd = 36
      for (const e of G.enemies) { if (e.dead || e.gaveUp || !e.alert && !G.contact) continue; const d = e.g.position.distanceTo(this.g.position); if (d < bd && this.sees(e.chestP, 36)) { bd = d; best = e } }
      this.target = best
    }
    // follow the player's own path, a few metres behind; in a firefight, take the nearest cover close to that spot
    let want = G.trailPoint(2.6 + this.slot * 1.9)
    this.coverT = (this.coverT || 0) - dt
    if (this.target && G.cover) {
      if (this.coverT <= 0) {
        this.coverT = 1.2
        if (this.cover) this.cover.taken = null
        let best = null, bd = 4.5
        for (const c of G.cover) {
          if (c.taken && c.taken !== this) continue
          const d = Math.hypot(c.p.x - want.x, c.p.z - want.z); if (d > bd || Math.abs(c.y - want.y) > 1) continue
          if (!protectsFn(G.world, c, this.target.g.position)) continue
          bd = d; best = c
        }
        this.cover = best; if (best) best.taken = this
      }
      if (this.cover) want = this.cover.p
    } else if (this.cover) { this.cover.taken = null; this.cover = null }
    const dir = want.clone().sub(this.g.position); dir.y = 0
    const dist = dir.length()
    let moving = false
    if (dist > .6) {
      dir.normalize()
      const sp = dist > 6 ? 4.6 : dist > 2 ? 3.2 : 1.6
      this.move(dir, sp, dt); moving = true
      if (!this.target) this.face(want, dt, 6)
      this.play(sp > 4 ? 'jog' : this.target ? 'aimWalk' : 'march', .25, false, sp > 4 ? 1.1 : 1)
    }
    if (dist > 14) { this.g.position.copy(want) }
    if (this.target) {
      this.face(this.target.g.position, dt, 8)
      const low = this.cover && !this.cover.tall
      this.fireT -= dt; this.mag = this.mag ?? 14
      // magazine change: drop behind cover and call it
      if (this.mag <= 0) { this.mag = 14; this.fireT = 2.2; if (this.slot === 1 && Math.random() < .6) G.comms?.('o', 'reload') }
      const reloading = this.fireT > 1.2
      if (!moving) this.play(reloading || (low && this.fireT > .35) ? (low ? 'crouchIdle' : 'ready') : low ? 'crouchAim' : 'aim', .2)
      if (this.target?.gaveUp) this.target = null
      if (this.fireT <= 0 && this.target && !this.target.dead) {
        this.mag--
        this.fireT = .55 + Math.random() * .5
        this.flashT = .05
        G.audio.gunshot('enemy', G.map.inside, this.g.position)
        const hitIt = Math.random() < G.diff.ally
        const aim = this.target.chestP.clone(); if (!hitIt) aim.add(V((Math.random() - .5) * 1.2, (Math.random() - .5) * .8, (Math.random() - .5) * 1.2))
        G.fx.tracer(this.muzzleP.clone(), aim, false)
        if (hitIt) { this.target.damage(34, false, this.g.position); G.fx.blood(aim, aim.clone().sub(this.muzzleP).normalize()) }
      }
    } else if (!moving) {
      this.play('ready', .4)
      this.face(P.pos.clone().add(P.fwd.clone().multiplyScalar(8)), dt, 2)
    }
  }
  dispose() { this.game.scene.remove(this.g); this.game.scene.remove(this.flash) }
}
