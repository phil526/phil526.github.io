// Blood, wounds and the many ways a man goes down.
// Every round that lands on a soldier throws a mist and droplets, spatters the wall or floor behind him and leaves
// a wound on the body where it went in. Deaths depend on where and how he was hit: a head shot drops him on the
// spot, a round from the front knocks him back off his feet, one from the side spins him down, a leg shot takes
// his legs away, a stagger before the fall, and a frag throws him through the air. Killing hits to a limb, and
// close frags, can take the limb off: the bone is shrunk to nothing on the body, a stump is left, and a copy of
// the limb (cut from a clone of his own mesh, so the sleeve and boot match) flies off and lands.
// Options > Blood and gore: Full / Blood only (no limbs) / Off.
import * as T from 'three'
import { clone as skClone } from 'three/addons/utils/SkeletonUtils.js'
import { Ragdoll } from './ragdoll.js'
import { Spray, mistTex, spatterTex, poolMaterial, soakMaterial, makeStump, stumpParts, MAXW } from './blood.js'

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const rnd = (a, b) => a + Math.random() * (b - a)
const ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k) }

// which bones make up each limb, and where each limb hangs from
const LIMB = {
  calf_l: { parent: 'thigh_l', side: 'l', leg: true }, calf_r: { parent: 'thigh_r', side: 'r', leg: true },
  thigh_l: { parent: 'pelvis', side: 'l', leg: true }, thigh_r: { parent: 'pelvis', side: 'r', leg: true },
  lowerarm_l: { parent: 'upperarm_l', side: 'l' }, lowerarm_r: { parent: 'upperarm_r', side: 'r' },
  upperarm_l: { parent: 'clavicle_l', side: 'l' }, upperarm_r: { parent: 'clavicle_r', side: 'r' },
}
export const BONES = ['pelvis', 'spine_01', 'spine_03', 'neck_01', 'head', 'clavicle_l', 'clavicle_r', 'upperarm_l', 'upperarm_r', 'lowerarm_l', 'lowerarm_r', 'hand_l', 'hand_r', 'thigh_l', 'thigh_r', 'calf_l', 'calf_r', 'foot_l', 'foot_r']

const _a = V(), _b = V(), _c = V(), _q = new T.Quaternion(), _m = new T.Matrix4()
// distance from point p to segment ab
function segDist(p, a, b) { _c.copy(b).sub(a); const L = _c.lengthSq(); let t = L > 1e-6 ? _c.dot(_a.copy(p).sub(a)) / L : 0; t = Math.max(0, Math.min(1, t)); return _b.copy(a).addScaledVector(_c, t).distanceTo(p) }

export class Gore {
  constructor(G, scene) {
    this.G = G; this.scene = scene
    this.later = []; this.rags = []; this.pools = []; this.gibs = []; this.bits = []; this.spurts = []; this.mist = []; this.runs = []; this.soaking = new Set()
    this.lens = { x: .5, y: .5, a: 0, seed: 0 }
    this.spray = new Spray(scene)
    this.mistBase = new T.Color(.2, .028, .022)
    this.mistMat = new T.SpriteMaterial({ map: mistTex(), color: this.mistBase.clone(), transparent: true, depthWrite: false, opacity: .8, fog: true })
    // wall and floor blood: an instanced mesh with its own atlas, recycled; pools have their own
    this.sp = this.decals(420, -5, 3)
    this.pl = this.poolMesh(48)
  }
  decals(N, off, order) {
    const pg = new T.PlaneGeometry(1, 1)
    const m = new T.InstancedMesh(pg, new T.MeshStandardMaterial({ map: spatterTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: off, roughness: .22, metalness: 0, envMapIntensity: 1.5 }), N)
    const cell = new Float32Array(N); m.geometry.setAttribute('cell', new T.InstancedBufferAttribute(cell, 1))
    m.material.customProgramCacheKey = () => 'tb-spatter'
    m.material.onBeforeCompile = s => { s.vertexShader = 'attribute float cell;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_MAP\nvMapUv=vec2(uv.x*.25+cell*.25,uv.y);\n#endif') }
    const zero = new T.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < N; i++) m.setMatrixAt(i, zero)
    m.frustumCulled = false; m.renderOrder = order; this.scene.add(m)
    return { m, cell, N, i: 0 }
  }
  poolMesh(N) {
    const m = new T.InstancedMesh(new T.PlaneGeometry(1, 1), poolMaterial(), N)
    const a = new Float32Array(N * 3); m.geometry.setAttribute('aPool', new T.InstancedBufferAttribute(a, 3))
    const zero = new T.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < N; i++) m.setMatrixAt(i, zero)
    m.frustumCulled = false; m.renderOrder = 2; m.receiveShadow = true; this.scene.add(m)
    return { m, a, N, i: 0 }
  }
  // a ray through the level that only stops at surfaces you can see: some collision boxes are invisible walls
  // (sealed doorways, the edge of the map), and blood must not hang in the air on them. Floors are always real;
  // a wall box is checked once against the drawn level and remembered.
  visRay(o, d, max, depth = 0) {
    const w = this.G.world, h = w.ray(o, d, max); if (!h || h.n.y > .5 || depth > 3) return h
    const b = h.box
    if (b._vis === undefined) {
      const rc = this._rc || (this._rc = new T.Raycaster()); rc.camera = this.G.camera; rc.set(o, d); rc.near = Math.max(0, h.t - .08); rc.far = h.t + .08
      const root = w.root || this.G.map?.root
      b._vis = !root || rc.intersectObject(root, true).some(i => i.object.visible && !i.object.isSprite && !i.object.isPoints)
    }
    if (b._vis) return h
    const o2 = o.clone().addScaledVector(d, h.t + .01), r = this.visRay(o2, d, max - h.t - .01, depth + 1)
    if (r) r.t += h.t + .01
    return r
  }
  get level() { return this.G.settings?.gore || 'full' }
  reset() {
    for (const o of [...this.gibs, ...this.mist, ...this.bits]) this.scene.remove(o.m)
    this.bits = []; this.gibs = []; this.mist = []; this.pools = []; this.spurts = []; this.later = []; this.rags = []; if (this.bodies) this.bodies.length = 0; this.runs = []; this.soaking.clear(); this.lens.a = 0
    this.spray.reset()
    const zero = new T.Matrix4().makeScale(0, 0, 0)
    for (const D of [this.sp, this.pl]) { for (let i = 0; i < D.N; i++) D.m.setMatrixAt(i, zero); D.m.instanceMatrix.needsUpdate = true }
  }
  // a decal on a surface: p point, n normal, cell 0-3, size, u = the direction the spatter runs (along the surface)
  splat(p, n, cell, sx, sy = sx, u = null, D = this.sp) {
    const i = D.i++ % D.N
    // build a basis: z = normal, x = spatter direction projected on the surface (or random)
    const z = n.clone().normalize()
    let x = u ? u.clone().addScaledVector(z, -u.dot(z)) : null
    if (!x || x.lengthSq() < 1e-4) { x = Math.abs(z.y) < .9 ? V(0, 1, 0).cross(z) : V(1, 0, 0).cross(z); x.applyAxisAngle(z, Math.random() * 6.28) }
    x.normalize(); const y = z.clone().cross(x)
    _m.makeBasis(x, y, z); _q.setFromRotationMatrix(_m)
    D.m.setMatrixAt(i, new T.Matrix4().compose(p.clone().addScaledVector(z, .005), _q, V(sx, sy, 1)))
    D.cell[i] = cell; D.m.geometry.attributes.cell.needsUpdate = true; D.m.instanceMatrix.needsUpdate = true
    return { i, p: p.clone().addScaledVector(z, .005), q: _q.clone() }
  }
  zoneOf(bone) {
    if (bone === 'head') return { z: 'head', bone }
    const m = /^(upperarm|lowerarm|thigh|calf)_(l|r)$/.exec(bone)
    if (m) return { z: m[1] === 'thigh' || m[1] === 'calf' ? 'leg' : 'arm', bone, side: m[2] }
    return { z: 'torso', bone: bone || 'spine_03' }
  }
  // where on the body a point is: head, arm_l/r (upper/lower), leg_l/r (upper/lower) or torso
  zone(e, p) {
    const b = e.bones; if (!b?.pelvis) return { z: 'torso' }
    const w = n => b[n].getWorldPosition(V())
    if (p.distanceTo(e.headP) < .17) return { z: 'head', bone: 'head' }
    let best = { z: 'torso', bone: p.y > (e.chestP.y + e.pelvisP.y) / 2 ? 'spine_03' : 'pelvis', d: .13 }
    for (const s of ['l', 'r']) {
      const ua = w('upperarm_' + s), la = w('lowerarm_' + s), ha = w('hand_' + s), th = w('thigh_' + s), ca = w('calf_' + s), fo = w('foot_' + s)
      const tests = [['arm', 'upperarm_' + s, ua, la, .09], ['arm', 'lowerarm_' + s, la, ha, .08], ['leg', 'thigh_' + s, th, ca, .14], ['leg', 'calf_' + s, ca, fo, .11]]
      for (const [z, bn, a, c, r] of tests) { const d = segDist(p, a, c); if (d < r && d < best.d + (z === 'leg' ? .05 : 0)) best = { z, bone: bn, side: s, d } }
    }
    return best
  }

  // ---------------------------------------------------------------------------------------- a round lands
  // info: { p hit point, dir, head, weapon: 'rifle' | 'pistol' | 'enemy' | 'melee' | 'frag' }
  hit(e, info) {
    if (this.level === 'off' || !info?.p) return
    const G = this.G, d = info.dir.clone().normalize(), p = info.p, head = !!info.head
    const big = head ? 1.5 : info.weapon === 'shotgun' ? .7 : info.weapon === 'melee' ? .5 : info.weapon === 'frag' ? 1.2 : 1
    const zn = info.zone || (info.bone ? this.zoneOf(info.bone) : this.zone(e, p))
    info.zone = zn
    const S = this.spray, back = d.clone().negate()
    if (info.weapon !== 'melee') {
      // out of the far side: a fast cone of fine spray (the mist), and a few heavier drops that carry on and land
      S.cone(p.clone().addScaledVector(d, head ? .1 : .16), d, head ? .34 : .42, Math.round(110 * big), 3, 10 * big, .006, .028, .45, 6, false, 1)
      S.cone(p.clone().addScaledVector(d, .06), d.clone().add(V(0, .15, 0)).normalize(), .4, Math.round(12 * big), 3, 7 * big, .008, .02, 2.2, .4, true, .9)
      // a little blow-back out of the entry, towards the shooter
      S.cone(p.clone().addScaledVector(d, head ? -.08 : -.11), back, .7, Math.round(70 * big), 1.2, 4.5, .006, .022, .3, 6, false, 1.1)
      // the puff: a quick burst at the entry, out in front of the cloth where the shooter sees it, and a larger,
      // thinner cloud out of the far side that hangs a moment longer (that is the one you see behind a head)
      const puff = (at, sc, v, life, grow, op, lite) => {
        const s = new T.Sprite(this.mistMat.clone()); s.material.rotation = Math.random() * 6.28; s.position.copy(at); s.scale.setScalar(sc)
        this.scene.add(s); this.mist.push({ m: s, v, t: 0, life, grow, op, lite })
      }
      puff(p.clone().addScaledVector(d, head ? -.1 : -.13), rnd(.09, .13) * big, back.clone().multiplyScalar(rnd(.3, .7)), rnd(.13, .2), rnd(9, 12), .7, 1.25)
      puff(p.clone().addScaledVector(d, head ? -.08 : -.11), rnd(.05, .08) * big, back.clone().multiplyScalar(rnd(.8, 1.4)).add(V(0, .2, 0)), rnd(.08, .12), 14, .55, 1.5)
      for (let i = 0; i < (head ? 3 : 2); i++) puff(p.clone().addScaledVector(d, rnd(.18, .32)), rnd(.14, .22) * big, d.clone().multiplyScalar(rnd(1, 2.4) * big).add(V(0, rnd(0, .3), 0)), rnd(.16, .26) * (head ? 1.3 : 1), rnd(5, 8), head ? .6 : .45, 1.35)
    } else S.cone(p, d.clone().add(V(0, .5, 0)).normalize(), .6, 10, 1, 3, .006, .02, 1.2, 1.5, true, .9)
    // spatter on whatever is behind him (only close behind: past a couple of metres the spray has spread to nothing)
    if (info.weapon !== 'melee') {
      const reach = head ? 3 : 2.2, h = this.visRay(p.clone().addScaledVector(d, .12), d, reach)
      if (h) {
        const hp = p.clone().addScaledVector(d, .12 + h.t), k = 1 - h.t / (reach + .3), sz = (.55 + Math.random() * .35) * big * (.45 + k * .8)
        // the spray lands along its line of travel, so the pattern runs away from him
        this.splat(hp, h.n, 0, sz, sz * .72, d)
        // on a wall it runs down after a moment
        if (h.n.y < .5 && Math.random() < .7 * k) this.runs.push({ p: hp.clone().add(V(0, -.04, 0)), n: h.n.clone(), t: -rnd(.3, .9), w: rnd(.14, .24) * big, L: rnd(.35, .7) * big })
      }
    }
    // where it went in, worked into the cloth (moves and bends with him)
    this.wound(e, p, d, zn.bone, head ? .08 : info.weapon === 'shotgun' ? .1 : info.weapon === 'frag' ? .2 : .18)
    // blood on the lens when it happens right in front of you
    this.lensHit(p, .9)
    // alive and hit in the leg: he limps a while; in the arm: his aim goes
    if (e.hp > 0) { if (zn.z === 'leg') e.limp = Math.max(e.limp || 0, 6); if (zn.z === 'arm') e.armHit = Math.max(e.armHit || 0, 8) }
  }
  lensHit(p, k) {
    const G = this.G, cam = G.camera; if (!cam) return
    const dist = cam.position.distanceTo(p); if (dist > 2.6) return
    const s = p.clone().project(cam); if (s.z > 1 || Math.abs(s.x) > 1.3 || Math.abs(s.y) > 1.3) return
    const a = k * Math.min(1, (2.6 - dist) / 1.4)
    if (a > this.lens.a * .6) { this.lens.x = s.x * .5 + .5; this.lens.y = s.y * .5 + .5; this.lens.seed = Math.random() * 50 }
    this.lens.a = Math.min(1, Math.max(this.lens.a, a))
  }
  // the soaked patch round a wound, kept on the body's own unposed surface (see soakMaterial in blood.js)
  wound(e, p, d, boneName, size) {
    const bn = e.bones?.[boneName] || e.bones?.spine_03; if (!bn) return
    if (!e.soak) {
      // first wound: this man gets his own copy of his materials, with the wound shader added
      e.soak = { meshes: [], list: [] }
      e.root.traverse(o => {
        // his body, and the kit strapped to it (plate carrier, pouches): blood soaks into both
        if (!o.isMesh || !o.material?.isMeshStandardMaterial || o.material.userData.soak) return
        // one copy per mesh: each keeps its wounds in its own space (the shader program itself is shared)
        o.material = soakMaterial(o.material)
        e.soak.meshes.push(o)
      })
    }
    e.root.updateMatrixWorld(true)
    const W = { age: 0, max: size * rnd(.8, 1.2), at: [] }
    for (const o of e.soak.meshes) {
      let M
      if (o.isSkinnedMesh) {
        const i = o.skeleton.bones.indexOf(bn); if (i < 0) { W.at.push(null); continue }
        // world -> his unposed surface, through the one bone (the same sum the skinning shader does, turned round)
        M = new T.Matrix4().multiplyMatrices(o.matrixWorld, o.bindMatrixInverse).multiply(bn.matrixWorld).multiply(o.skeleton.boneInverses[i]).multiply(o.bindMatrix)
      } else {
        // a piece of kit: only if the round landed on (or right by) it
        if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere()
        const bs = o.geometry.boundingSphere, c = bs.center.clone().applyMatrix4(o.matrixWorld), r = bs.radius * V().setFromMatrixColumn(o.matrixWorld, 0).length()
        if (c.distanceTo(p) > r + .12) { W.at.push(null); continue }
        M = o.matrixWorld.clone()
      }
      const inv = M.clone().invert()
      const at = p.clone().addScaledVector(d, .01).applyMatrix4(inv), down = V(0, -1, 0).transformDirection(inv)
      const gs = 1 / (V().setFromMatrixColumn(M, 0).length() || 1)
      W.at.push({ at, down, gs, kit: !o.isSkinnedMesh })
    }
    e.soak.list.push(W); if (e.soak.list.length > MAXW) e.soak.list.shift()
    this.soaking.add(e); this.soakUniforms(e)
  }
  soakUniforms(e) {
    e.soak.meshes.forEach((o, mi) => {
      const U = o.material.userData.soak; if (!U) return
      let n = 0
      for (const W of e.soak.list) {
        const a = W.at[mi]; if (!a) continue
        // grows quickly at first, then slowly over the next few seconds
        const r = (a.kit ? .035 : W.max) * (.12 + .88 * (1 - Math.exp(-W.age * .35)))
        U.wounds.value[n].set(a.at.x, a.at.y, a.at.z, r * a.gs); U.wdir.value[n].copy(a.down); U.gs.value = a.gs; n++
      }
      U.wn.value = n
    })
  }

  // ---------------------------------------------------------------------------------------- he goes down
  // pick how he falls (sets e.fall, which updateFall drives each frame) and maybe take a limb off
  kill(e, info = {}) {
    const G = this.G, P = G.player, from = info.from || P.pos
    const d = info.dir ? info.dir.clone() : e.g.position.clone().sub(from); d.y = Math.max(-.3, Math.min(.3, d.y)); if (d.lengthSq() < 1e-4) d.set(0, 0, 1); d.normalize()
    const f = V(Math.sin(e.yaw), 0, Math.cos(e.yaw)), dot = f.dot(V(d.x, 0, d.z).normalize())
    const zn = info.zone?.z || (info.head ? 'head' : 'torso'), hp = info.p || e.chestP.clone()
    // what he was doing: a running man keeps going as he falls
    const run = { sprint: 5, jog: 3.6, march: 1.6, patrol: 1.3, aimWalk: 1.2, crouchWalk: 1.1, back: -1.2, strafeL: 0, strafeR: 0 }[e.anim] ?? 0
    const vel = f.clone().multiplyScalar(run * rnd(.8, 1))
    const power = info.weapon === 'shotgun' ? 1.25 : info.weapon === 'melee' ? 1.3 : 1
    let style, at = 0, pushes = []
    // real hits do not throw a man across the room: he loses his legs and falls, with a small shove where it hit
    if (info.frag && info.k > .15) {
      style = 'blown'
      const away = e.pelvisP.clone().sub(info.p || from); away.y = 0; away.normalize()
      pushes = [{ at: info.p || from, v: away.multiplyScalar(1.4 + 2.6 * info.k).add(V(0, .8 + 1.8 * info.k, 0)), r: 3.2 }]
    } else if (zn === 'head') {
      style = 'head'; const way = Math.random(), side = V(-d.z, 0, d.x).multiplyScalar(Math.random() < .5 ? 1 : -1)
      // back with the round, slumped forward onto his face, or turned off to one side
      const lean = way < .45 ? d.clone().multiplyScalar(1.3) : way < .8 ? f.clone().multiplyScalar(1.1) : side.multiplyScalar(1.2).addScaledVector(d, .5)
      pushes = [{ at: e.headP, v: d.clone().multiplyScalar(1.5 * power), r: .3 }, { at: e.chestP, v: lean, r: .45 }]
    }
    else if (zn === 'leg') { style = 'legs'; const sd = Math.sign(V(-f.z, 0, f.x).dot(hp.clone().sub(e.pelvisP))) || 1, sv = V(-f.z, 0, f.x).multiplyScalar(sd)
      pushes = [{ at: hp, v: d.clone().multiplyScalar(.8 * power).addScaledVector(sv, .5).add(V(0, -.6, 0)), r: .3 }, { at: e.chestP, v: sv.clone().multiplyScalar(.9).addScaledVector(d, .3), r: .45 }] }
    else if (dot > .35 && !run && Math.random() < .6) { style = 'fallfwd'; e.play(Math.random() < .5 ? 'die1' : 'die3', .08, true, 1.1); at = rnd(.18, .3); pushes = [{ at: e.chestP, v: f.clone().multiplyScalar(1.2), r: .6 }] }
    else if (Math.random() < .45 && !run) {
      // spun down: the round turns him about the shoulder it hit, and he folds as he turns
      style = 'twist'; const side = Math.sign(V(-f.z, 0, f.x).dot(hp.clone().sub(e.chestP))) || 1
      pushes = [{ at: hp, v: d.clone().multiplyScalar(2.2 * power), r: .35 }]; e.fall_twist = side * rnd(1.5, 3)
    }
    else { style = 'drop'; pushes = [{ at: hp, v: d.clone().multiplyScalar(2 * power), r: .5 }] }
    if (style === 'drop' || style === 'twist') { const w = Math.random(), lean = w < .5 ? d.clone().multiplyScalar(rnd(.9, 1.3)) : w < .8 ? f.clone().multiplyScalar(rnd(.8, 1.1)) : V(-d.z, 0, d.x).multiplyScalar((Math.random() < .5 ? 1 : -1) * rnd(.8, 1.1)); pushes.push({ at: e.chestP, v: lean, r: .45 }) }
    if (!e.bones?.pelvis || !e.bones?.foot_l || !e.bones?.hand_r) { style = 'clip'; e.play('die2', .08, true, 1.2) }
    const buckle = style === 'blown' || style === 'fallfwd' ? 0 : style === 'head' ? rnd(.5, 1) : Math.random() < .3 ? rnd(.15, .4) : rnd(.8, 1.4)
    // a head (or spine) hit takes all the tone out at once: the whole body starts down straight away
    const drop = style === 'head' ? rnd(1.6, 2.2) : style === 'legs' ? rnd(.6, 1) : rnd(.4, .9)
    e.fall = { style, t: 0, at, vel, pushes, buckle, drop, twist: e.fall_twist || rnd(-.6, .6) }; e.fall_twist = 0; e.woundBone = info.zone?.bone || (info.head ? 'head' : 'spine_03')
    // limbs
    if (this.level === 'full' && !e.staff) {
      if (info.frag && info.k > .35) {
        // the limbs nearest the blast go first
        const bp = info.p || from, cand = ['calf_l', 'calf_r', 'lowerarm_l', 'lowerarm_r', 'thigh_l', 'thigh_r', 'upperarm_l', 'upperarm_r'].filter(n => e.bones?.[n])
          .map(n => [n, e.bones[n].getWorldPosition(V()).distanceTo(bp) + Math.random() * .6 + (n.startsWith('thigh') || n.startsWith('upper') ? (info.k > .7 ? 0 : 1.2) : 0)]).sort((a, b) => a[1] - b[1])
        const n = info.k > .7 ? 2 + (Math.random() < .4 ? 1 : 0) : 1
        const taken = new Set()
        for (const [b] of cand) { if (taken.size >= n) break; const L = LIMB[b]; if ([...taken].some(t => t.endsWith(L.side) && (t.startsWith('thigh') === b.startsWith('calf') && L.leg || t.startsWith('upper') === b.startsWith('lower') && !L.leg))) continue; taken.add(b) }
        for (const b of taken) this.sever(e, b, info.p || from, 5 + 7 * info.k)
      } else if (info.zone && (info.weapon === 'rifle' || info.weapon === 'shotgun')) {
        const z = info.zone, near = from.distanceTo(e.g.position) < (info.weapon === 'rifle' ? 22 : 10), ap = info.weapon === 'rifle' ? 1 : .45
        const all = G.dev?.gibs
        if ((near || all) && z.z === 'leg' && (all || Math.random() < .55 * ap)) this.sever(e, z.bone, from, 1.8)
        if ((near || all) && z.z === 'arm' && (all || Math.random() < .45 * ap)) this.sever(e, z.bone, from, 1.6)
        // developer switch: any killing shot takes a limb (the nearest to where it hit)
        if (all && !e.severed) this.sever(e, ['calf_l', 'calf_r', 'lowerarm_l', 'lowerarm_r'].sort((a, b) => e.bones[a].getWorldPosition(V()).distanceTo(info.p) - e.bones[b].getWorldPosition(V()).distanceTo(info.p))[0], from, 1.6)
      }
    }
    // a close frag: scraps of flesh and torn cloth thrown out from him, and a drag of blood away from the blast
    if (style === 'blown' && this.level === 'full' && !e.staff && info.k > .3) {
      const S = stumpParts(), away = e.pelvisP.clone().sub(info.p || from).setY(0).normalize()
      for (let i = 0; i < 9; i++) {
        const cloth = i > 5, m = new T.Mesh(cloth ? this.scrapGeo || (this.scrapGeo = new T.PlaneGeometry(1, 1, 2, 2)) : S.g, cloth ? S.cloth : S.flesh)
        m.scale.setScalar(cloth ? rnd(.05, .09) : rnd(.012, .028)); m.position.copy(e.chestP).add(V(rnd(-.2, .2), rnd(-.3, .1), rnd(-.2, .2))); m.rotation.set(rnd(0, 6), rnd(0, 6), rnd(0, 6)); m.castShadow = !cloth
        this.scene.add(m); this.bits.push({ m, v: away.clone().multiplyScalar(rnd(2, 6)).add(V(rnd(-1.5, 1.5), rnd(1.5, 4), rnd(-1.5, 1.5))), spin: V(rnd(-9, 9), rnd(-9, 9), rnd(-9, 9)), cloth })
      }
      while (this.bits.length > 60) this.scene.remove(this.bits.shift().m)
      const gy = this.G.world.ground(e.pelvisP.x, e.pelvisP.z, e.pelvisP.y + .5, 2)
      this.splat(V(e.pelvisP.x, gy + .01, e.pelvisP.z).addScaledVector(away, .6), V(0, 1, 0), 3, .5, 1.4, away)
      this.splat(V(e.pelvisP.x, gy + .01, e.pelvisP.z).addScaledVector(away, 1.1), V(0, 1, 0), 0, 1.2, .8, away)
    }
    // the pool spreads under him once he is down
    if (this.level !== 'off') this.later.push({ t: style === 'blown' ? 1.6 : 1.1, e })
  }
  // a puddle that spreads over the floor under p (size = its final width in metres)
  pool(p, size, delay = 0, fast = false) {
    const w = this.G.world, y = w.ground(p.x, p.z, p.y + .4, 2), D = this.pl, i = D.i++ % D.N
    const q = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), -Math.PI / 2).premultiply(new T.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.random() * 6.28))
    D.m.setMatrixAt(i, new T.Matrix4().compose(V(p.x + rnd(-.1, .1), y + .006 + Math.random() * .002, p.z + rnd(-.1, .1)), q, V(size / .68, size * rnd(.75, .95) / .68, 1)))
    D.m.instanceMatrix.needsUpdate = true
    D.a[i * 3] = 0; D.a[i * 3 + 1] = Math.random(); D.a[i * 3 + 2] = 0; D.m.geometry.attributes.aPool.needsUpdate = true
    this.pools = this.pools.filter(o => o.i !== i)
    this.pools.push({ i, t: -delay, spread: fast ? rnd(11, 14) : rnd(18, 28) })
  }
  // take a limb off: shrink its bone on the body, leave a torn stump, throw a copy of the limb
  sever(e, name, from, force) {
    const b = e.bones?.[name], L = LIMB[name]; if (!b || b.scale.x < .01 || !L) return
    e.updateBones?.(); e.g.updateMatrixWorld(true)
    const at = b.getWorldPosition(V()), par = e.bones[L.parent]
    // which way the limb runs from the joint (towards the next joint down)
    const child = b.children.find(c => c.isBone), out = child ? child.getWorldPosition(V()).sub(at).normalize() : V(0, -1, 0)
    const R = L.leg ? (name.startsWith('thigh') ? .085 : .062) : (name.startsWith('upper') ? .058 : .048)
    // the flying limb: a clone of his whole body with everything but this limb shrunk away
    const cl = skClone(e.root), holder = new T.Group()
    e.root.matrixWorld.decompose(holder.position, holder.quaternion, holder.scale)
    holder.add(cl); this.scene.add(holder); holder.updateMatrixWorld(true)
    cl.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = true } })
    let lb, pel; cl.traverse(o => { if (o.isBone && !lb && (o.name === name || new RegExp('^' + name + '_\\d+$').test(o.name))) lb = o; if (o.isBone && !pel && /^pelvis(_\d+)?$/.test(o.name)) pel = o })
    if (lb && pel) {
      cl.attach(lb)                                 // keep the limb where it is, free of the body
      // the rest of him collapses to a point at the torn end (hidden inside the cap), not off at his hips
      pel.scale.setScalar(1e-4); holder.updateMatrixWorld(true); pel.position.copy(pel.parent.worldToLocal(at.clone())); holder.updateMatrixWorld(true)
      // spin about the middle of the limb, not the joint
      const mid = at.clone().addScaledVector(out, L.leg ? .25 : .16)
      const pivot = new T.Group(); pivot.position.copy(mid); this.scene.add(pivot); pivot.attach(holder)
      const cap = makeStump(R * .95); cap.position.copy(at); cap.quaternion.setFromUnitVectors(V(0, 1, 0), out.clone().negate()); this.scene.add(cap); lb.attach(cap)
      const dir = at.clone().sub(from); dir.y = 0; dir.normalize()
      const blast = force > 4
      this.gibs.push({ m: pivot, v: dir.multiplyScalar(force * rnd(.5, 1)).add(blast ? V(rnd(-1, 1), rnd(2, 4) + force * .25, rnd(-1, 1)) : V(rnd(-.4, .4), rnd(.3, 1.1), rnd(-.4, .4))), spin: V(rnd(-12, 12), rnd(-8, 8), rnd(-12, 12)).multiplyScalar(blast ? 1 : .35), t: 0, rest: false, bleed: 2.5, cap, R, out: out.clone(), lb, bounces: 0 })
      { const g = this.gibs[this.gibs.length - 1], sp = g.v.length(), cap = blast ? 5.5 : 2.5; if (sp > cap) g.v.multiplyScalar(cap / sp) }
      while (this.gibs.length > 14) { const g = this.gibs.shift(); this.scene.remove(g.m) }
    } else this.scene.remove(holder)
    // on the body: the limb shrinks into the joint, a torn stump with the end of the bone stays
    b.scale.setScalar(1e-4)
    if (par) {
      const st = makeStump(R); st.position.copy(at); st.quaternion.setFromUnitVectors(V(0, 1, 0), out); this.scene.add(st); par.attach(st)
      this.spurts.push({ src: st, t: 0, life: rnd(3, 5), next: 0 })
    }
    e.severed = (e.severed || 0) + 1; e.stumpBone = name
    // a burst of it, and the floor round him
    const S = this.spray
    // a fast jet along the line of the blow and out of the wound, most of it on the ground within a moment
    const jet = at.clone().sub(from).setY(0).normalize().add(out).normalize(); jet.y = Math.min(jet.y, .15); jet.normalize()
    S.cone(at, jet, .45, 140, 3, 8, .004, .016, .3, 3, false, 1)
    S.cone(at, jet.clone().add(V(0, .2, 0)).normalize(), .55, 30, 2, 6, .008, .02, 2.4, .3, true, .9)
    for (let i = 0; i < 2; i++) { const s = new T.Sprite(this.mistMat.clone()); s.position.copy(at); s.scale.setScalar(rnd(.14, .2)); this.scene.add(s); this.mist.push({ m: s, v: jet.clone().multiplyScalar(rnd(1, 2.5)), t: 0, life: rnd(.12, .2), grow: 7, op: .6 }) }
    // the cloth above the cut soaks through
    if (par) this.wound(e, at, out.clone().negate(), L.parent, L.leg ? .24 : .18)
    const gy = this.G.world.ground(at.x, at.z, at.y + .2, 3)
    this.splat(V(at.x, gy + .01, at.z), V(0, 1, 0), 2, rnd(.9, 1.3))
    this.lensHit(at, 1)
    this.G.audio?.play?.('debris', { pos: at, vol: .5, rate: 1.4, vary: .1 })
  }

  // ---------------------------------------------------------------------------------------- each frame
  updateFall(e, dt) {
    const F = e.fall; if (!F || F.style === 'clip') return
    F.t += dt
    if (!F.rag && F.t >= F.at) {
      if (!this.bodies) this.bodies = []
      for (let i = this.bodies.length; i--;) if (!this.bodies[i].e.g.parent) this.bodies.splice(i, 1)
      F.rag = new Ragdoll(e, this.G.world, F.vel, F.pushes, { buckle: F.buckle, drop: F.drop, twist: F.twist, others: this.bodies })
      this.bodies.push(F.rag); while (this.bodies.length > 24) this.bodies.shift()
      this.rags.push(F.rag); this.limitRags()
    }
    if (F.rag) F.rag.step(dt)
  }
  // only a few bodies move at once: the oldest are put to sleep where they are
  limitRags() { this.rags = this.rags.filter(r => !r.asleep); while (this.rags.length > 7) this.rags.shift().asleep = true }
  update(dt) {
    const G = this.G, w = G.world; if (!w) return
    // pools start once he is down
    for (let i = this.later.length; i--;) {
      const o = this.later[i]; if ((o.t -= dt) > 0) continue; this.later.splice(i, 1); const e = o.e
      const mid = e.pelvisP.clone().lerp(e.chestP, .45), wb = e.bones?.[e.stumpBone || e.woundBone]
      const at = wb && (e.stumpBone || wb.scale.x > .01) ? wb.getWorldPosition(V()).lerp(mid, e.stumpBone ? .15 : .35) : mid
      this.pool(at, e.severed ? rnd(1.8, 2.2) : rnd(1.3, 1.8), 0, !!e.severed)
      // a second, smaller one where the worst of it runs out (so the shape is not one round puddle)
      this.pool(at.clone().add(V(rnd(-.35, .35), 0, rnd(-.35, .35))), rnd(.7, 1.1), rnd(.8, 2))
    }
    // spray and mist are drawn unlit: match them to how much light there is (dark at night, torch or not)
    const map = G.map || {}, lum = map.night ? (G.player?.torch ? .45 : .14) : map.inside ? .65 : 1
    this.spray.mat.uniforms.lum.value = lum; this.mistLum = lum
    // fine spray and heavy drops; the heavy ones leave a drop mark where they land
    for (const h of this.spray.update(dt, this, G.camera, this.scene.fog)) {
      const sp = h.v.length(), flat = h.n.y > .5
      if (Math.random() < .35) this.splat(h.p, h.n, 2, (h.s * 6 + .03) * rnd(.7, 1.3) * (flat ? 1 : .8), undefined, flat ? null : h.v)
    }
    for (let i = this.mist.length; i--;) {
      const o = this.mist[i]; o.t += dt; const k = o.t / o.life
      if (k >= 1) { this.scene.remove(o.m); this.mist.splice(i, 1); continue }
      o.v.y -= 1.5 * dt; o.v.multiplyScalar(Math.exp(-dt * 6)); o.m.position.addScaledVector(o.v, dt)
      o.m.material.color.copy(this.mistBase).multiplyScalar((this.mistLum ?? 1) * (o.lite || 1)); o.m.scale.multiplyScalar(1 + dt * o.grow * (1 - k)); o.m.material.opacity = o.op * Math.pow(1 - k, 1.6) * Math.min(1, o.t * 40)
    }
    // wall runs: a drip line creeping down
    for (let i = this.runs.length; i--;) {
      const o = this.runs[i]; o.t += dt; if (o.t < 0) continue
      if (!o.d) o.d = this.splat(o.p, o.n, 1, o.w, .01, V(0, 1, 0))
      const k = 1 - Math.exp(-o.t * .6), len = o.L * k
      // the decal is anchored at its top edge and grows down
      const c = o.p.clone().add(V(0, -len / 2 + .05, 0)).addScaledVector(o.n, .005)
      this.sp.m.setMatrixAt(o.d.i, new T.Matrix4().compose(c, o.d.q, V(o.w, len + .1, 1))); this.sp.m.instanceMatrix.needsUpdate = true
      if (o.t > 8) this.runs.splice(i, 1)
    }
    // pools spread (slow, like a liquid finding its level) and later dry from the rim
    if (this.scene.fog) this.pl.m.material.userData.sky.value.copy(this.scene.fog.color).multiplyScalar(this.G.map?.inside ? .5 : 1)
    if (this.pools.length) {
      const A = this.pl.a
      for (const o of this.pools) {
        o.t += dt; if (o.t < 0) continue
        A[o.i * 3] = Math.min(.68, .06 + .62 * (1 - Math.exp(-o.t / o.spread * 2.2)))
        A[o.i * 3 + 2] = Math.min(1, Math.max(0, (o.t - 25) / 90))
      }
      this.pl.m.geometry.attributes.aPool.needsUpdate = true
      this.pools = this.pools.filter(o => o.t < 130)
    }
    // soaking patches grow
    for (const e of this.soaking) {
      let live = false
      for (const W of e.soak.list) { W.age += dt; if (W.age < 14) live = true }
      this.soakUniforms(e); if (!live) this.soaking.delete(e)
    }
    // stumps pump with the heart, weaker each beat
    for (let i = this.spurts.length; i--;) {
      const o = this.spurts[i]; o.t += dt; o.next -= dt
      if (o.t > o.life || !o.src.parent) { this.spurts.splice(i, 1); continue }
      if (o.next <= 0) {
        o.next = rnd(.42, .55); const at = o.src.getWorldPosition(V()), dir = V(0, 1, 0).applyQuaternion(o.src.getWorldQuaternion(new T.Quaternion())), k = 1 - o.t / o.life
        this.spray.cone(at, dir, .35, Math.round(8 + 10 * k), .8 * k + .4, 2.6 * k + .6, .01, .025, 1.6, .5, true, .9)
        this.spray.cone(at, dir, .5, 20, .5, 2 * k + .5, .003, .01, .3, 5, false, 1)
      }
    }
    for (const b of this.bits) {
      if (b.rest) continue
      b.v.y -= 9.8 * dt; if (b.cloth) b.v.multiplyScalar(Math.exp(-dt * 2.5))
      b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += b.spin.x * dt; b.m.rotation.y += b.spin.y * dt
      const gy = w.ground(b.m.position.x, b.m.position.z, b.m.position.y + .3, 2) + (b.cloth ? .006 : b.m.scale.x * .5)
      if (b.m.position.y < gy) {
        b.m.position.y = gy; b.rest = true
        if (b.cloth) b.m.rotation.set(-Math.PI / 2 + rnd(-.15, .15), 0, rnd(0, 6)); else this.splat(V(b.m.position.x, gy - b.m.scale.x * .5 + .004, b.m.position.z), V(0, 1, 0), 2, rnd(.12, .22))
      }
    }
    for (const g of this.gibs) {
      g.t += dt
      // bleeds as it flies, then a little where it lies
      if (g.bleed > 0) {
        g.bleed -= dt
        if (Math.random() < dt * (g.rest ? 3 : 25)) { const at = g.cap.getWorldPosition(V()); this.spray.add(at, V(rnd(-.3, .3), rnd(-.5, .3), rnd(-.3, .3)), rnd(.012, .022), 2, .3, true, .9) }
      }
      if (g.rest) continue
      g.v.y -= 9.8 * dt; g.m.position.addScaledVector(g.v, dt)
      g.m.rotation.x += g.spin.x * dt; g.m.rotation.y += g.spin.y * dt; g.m.rotation.z += g.spin.z * dt
      w.collide(g.m.position, .12, .2, .1)
      const gy = w.ground(g.m.position.x, g.m.position.z, g.m.position.y + .3, 2) + g.R * .9
      if (g.m.position.y < gy) {
        g.m.position.y = gy
        const splatAt = V(g.m.position.x, gy - g.R * .9 + .004, g.m.position.z)
        if (Math.abs(g.v.y) > 1.6 && g.bounces < 3) {
          g.bounces++; g.v.y *= -.22; g.v.x *= .45; g.v.z *= .45; g.spin.multiplyScalar(.35)
          this.splat(splatAt, V(0, 1, 0), 2, rnd(.35, .55))
          if (g.v.lengthSq() > .5) this.splat(splatAt, V(0, 1, 0), 3, .2, .45, g.v.clone().setY(0))
        } else {
          // settle: lie the limb along the floor (its long axis level), keeping its heading
          g.rest = true
          const ax = V(0, 1, 0).applyQuaternion(g.cap.getWorldQuaternion(new T.Quaternion())); ax.y = 0
          if (ax.lengthSq() < 1e-4) ax.set(1, 0, 0); ax.normalize()
          const lieQ = new T.Quaternion().setFromUnitVectors(V(0, 1, 0).applyQuaternion(g.cap.getWorldQuaternion(new T.Quaternion())).normalize(), ax)
          g.m.quaternion.premultiply(lieQ)
          this.pool(splatAt, rnd(.4, .6), .2)
        }
      }
    }
  }
  // lens blood fades as the picture clears (the bodycam has no wiper); x, y screen centre, a amount, seed
  lensUniform(u, dt) {
    const L = this.lens; L.a = Math.max(0, L.a - dt * .09)
    u.set(L.x, L.y, L.a, L.seed)
  }
}
