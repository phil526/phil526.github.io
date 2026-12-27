// Pieces shared by the story chapters: the two factions' marks on the world (Halberd's stencilled crates, the
// Vrana Brigade's crow), the surveillance board in the trap room, rain for the city, a building losing its power,
// soldiers dropped into a fight at runtime, and Dr Varga following you through it.
import * as T from 'three'
import * as A from './audio.js'
import { Soldier } from './actors.js'
import { prop } from './mats.js'
import { graffiti, cone, glow } from './kit.js'

export const V = (x, y, z) => new T.Vector3(x, y, z)

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h)
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t
}
// Halberd Group's mark: a halberd head inside a broken ring, with a stencilled name under it
export function halberdMark(g, cx, cy, s, col = 'rgba(225,225,215,.85)') {
  g.save(); g.translate(cx, cy); g.scale(s, s)
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 7
  g.beginPath(); g.arc(0, 0, 46, -1.2, 4.3); g.stroke()
  g.fillRect(-3, -40, 6, 84)                                     // haft
  g.beginPath(); g.moveTo(3, -30); g.quadraticCurveTo(36, -24, 30, 4); g.quadraticCurveTo(18, -6, 3, -6); g.fill()   // blade
  g.beginPath(); g.moveTo(-3, -24); g.lineTo(-22, -16); g.lineTo(-3, -12); g.fill()   // back spike
  g.beginPath(); g.moveTo(-5, -40); g.lineTo(0, -58); g.lineTo(5, -40); g.fill()      // point
  g.restore()
}
let _crateTex
function crateTex() {
  return _crateTex ||= canvasTex(512, 256, (g, W, H) => {
    g.fillStyle = '#3c4232'; g.fillRect(0, 0, W, H)
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '20,20,16' : '90,94,80'},${Math.random() * .12})`; g.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 30, 1 + Math.random() * 3) }
    g.strokeStyle = 'rgba(15,15,12,.6)'; g.lineWidth = 6; g.strokeRect(10, 10, W - 20, H - 20)
    halberdMark(g, 92, 128, 1)
    g.fillStyle = 'rgba(225,225,215,.85)'; g.font = 'bold 44px "Arial Narrow", Arial'; g.fillText('HALBERD', 170, 112); g.font = 'bold 30px "Arial Narrow", Arial'; g.fillText('LOGISTICS  //  HLG-7', 170, 152)
    g.font = '20px monospace'; g.fillText('CONSIGNMENT 0419-B  FRAGILE', 170, 196)
    // scuffs through the paint
    g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .5})`; g.fillRect(Math.random() * W, Math.random() * H, Math.random() * 18, 2) }
  })
}
// A green-painted military crate with Halberd's stencil on two faces
export function halberdCrate(w, x, y, z, rot = 0, s = 1) {
  const side = new T.MeshStandardMaterial({ map: crateTex(), roughness: .75, metalness: .15 })
  const plain = prop(0x3c4232, { base: 'wall.concrete', rough: .75, metal: .15, stain: .8 })
  const g = new T.BoxGeometry(1.4 * s, .7 * s, .8 * s)
  const ms = new T.Mesh(g, [plain, plain, plain, plain, side, side]); ms.position.set(x, y + .35 * s, z); ms.rotation.y = rot; ms.castShadow = ms.receiveShadow = true; w.add(ms)
  const c = Math.abs(Math.cos(rot)), sn = Math.abs(Math.sin(rot)), hw = (1.4 * c + .8 * sn) * s / 2, hd = (1.4 * sn + .8 * c) * s / 2
  w.solid(x - hw, y, z - hd, x + hw, y + .7 * s, z + hd)
  return ms
}
// The Vrana Brigade's tag: a black crow, wings spread, with the letters VB
export function crowTag(w, x, y, z, rot, size = 1.2, red = false) {
  return graffiti(w, (g, W, H) => {
    g.fillStyle = red ? 'rgba(150,18,14,.88)' : 'rgba(14,14,14,.9)'
    g.beginPath(); g.moveTo(128, 104)
    g.quadraticCurveTo(80, 60, 18, 70); g.quadraticCurveTo(60, 92, 70, 118); g.quadraticCurveTo(40, 120, 30, 138); g.quadraticCurveTo(84, 130, 112, 142)
    g.lineTo(104, 196); g.lineTo(128, 176); g.lineTo(152, 196); g.lineTo(144, 142)
    g.quadraticCurveTo(172, 130, 226, 138); g.quadraticCurveTo(216, 120, 186, 118); g.quadraticCurveTo(196, 92, 238, 70); g.quadraticCurveTo(176, 60, 128, 104); g.fill()
    g.beginPath(); g.arc(128, 96, 13, 0, 7); g.fill(); g.beginPath(); g.moveTo(128, 90); g.lineTo(146, 98); g.lineTo(128, 102); g.fill()
    g.font = 'bold 44px Arial'; g.textAlign = 'center'; g.fillText('V B', 128, 244)
    for (let i = 0; i < 16; i++) g.fillRect(60 + Math.random() * 140, 150 + Math.random() * 40, 2.5, 10 + Math.random() * 40)
  }, x, y, z, rot, size, size)
}
// The surveillance board in the trap room: photographs of the three of you, taken days before the mission
export function surveillanceBoard(w, x, y, z, rot) {
  const t = canvasTex(512, 360, (g, W, H) => {
    g.fillStyle = '#6a4e32'; g.fillRect(0, 0, W, H)
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '40,26,14' : '140,104,66'},.25)`; g.fillRect(Math.random() * W, Math.random() * H, 2, 2) }
    g.strokeStyle = '#2a2018'; g.lineWidth = 14; g.strokeRect(0, 0, W, H)
    const photo = (px, py, r, label, hue) => {
      g.save(); g.translate(px, py); g.rotate(r)
      g.fillStyle = '#e8e4da'; g.fillRect(-62, -78, 124, 150)
      const gr = g.createLinearGradient(0, -70, 0, 50); gr.addColorStop(0, `hsl(${hue},8%,34%)`); gr.addColorStop(1, `hsl(${hue},10%,14%)`); g.fillStyle = gr; g.fillRect(-54, -70, 108, 110)
      // a figure in a car park, shot through a long lens: head and shoulders, face scratched out with a marker
      g.fillStyle = '#1a1a1a'; g.beginPath(); g.arc(0, -20, 16, 0, 7); g.fill(); g.fillRect(-28, -2, 56, 42)
      g.strokeStyle = 'rgba(180,20,16,.9)'; g.lineWidth = 4; g.beginPath(); g.arc(0, -20, 22, 0, 7); g.stroke()
      g.fillStyle = '#222'; g.font = 'bold 15px monospace'; g.textAlign = 'center'; g.fillText(label, 0, 62)
      g.restore()
      g.fillStyle = '#b01810'; g.beginPath(); g.arc(px, py - 72, 6, 0, 7); g.fill()
    }
    photo(110, 120, -.06, 'RICHARDS', 200); photo(256, 108, .04, 'MATTHEWS', 30); photo(402, 124, .07, 'OWENS', 120)
    g.strokeStyle = 'rgba(176,22,18,.85)'; g.lineWidth = 2.5
    for (const [a, b] of [[[110, 48], [256, 36]], [[256, 36], [402, 52]], [[256, 36], [256, 300]]]) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke() }
    // a typed card: their call sign and the date, three days before the night they went in
    g.fillStyle = '#efe9d8'; g.fillRect(168, 250, 176, 74); g.fillStyle = '#1c1c1c'; g.font = 'bold 17px monospace'; g.textAlign = 'center'
    g.fillText('TEAM TB-07', 256, 274); g.fillText('ARRIVE 0200', 256, 296); g.font = '13px monospace'; g.fillText('PER OVERWATCH', 256, 316)
  })
  const ms = new T.Mesh(new T.PlaneGeometry(1.5, 1.05), new T.MeshStandardMaterial({ map: t, roughness: .9 }))
  ms.position.set(x, y, z); ms.rotation.y = rot; w.add(ms); return ms
}
// Rain: streaks that fall round the camera and fade with distance (cheap: one LineSegments that follows you)
export function makeRain(scene, n = 1600) {
  const pos = new Float32Array(n * 6), vel = new Float32Array(n), col = new Float32Array(n * 6)
  const R = 14
  const reset = (i, cx, cy, cz, top) => {
    const x = cx + (Math.random() - .5) * R * 2, z = cz + (Math.random() - .5) * R * 2, y = top ? cy + 8 + Math.random() * 4 : cy - 4 + Math.random() * 14
    const len = .15 + Math.random() ** 2 * .8   // streaks of different lengths and brightness read as depth
    if (Math.hypot(x - cx, z - cz) < 1.4) { pos.set([cx + 99, -999, cz, cx + 99, -999, cz], i * 6); vel[i] = 0; return }   // none right in front of the lens
    pos.set([x, y, z, x + .02 + len * .12, y + len, z + .05], i * 6); vel[i] = 12 + Math.random() * 6
    const b = .2 + Math.random() ** 1.5 * .9; col.set([b, b, b, b * .15, b * .15, b * .15], i * 6)   // bright at the head, fading up the streak
  }
  for (let i = 0; i < n; i++) reset(i, 0, 0, 0)
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3))
  const m = new T.LineBasicMaterial({ color: 0x9aa6b8, vertexColors: true, transparent: true, opacity: .32, depthWrite: false })
  const ls = new T.LineSegments(g, m); ls.frustumCulled = false
  // splashes on the ground round your feet: tiny flecks that flash and fade where drops land
  const ns = 220, sp = new Float32Array(ns * 3), sc = new Float32Array(ns * 3), life = new Float32Array(ns)
  for (let i = 0; i < ns; i++) life[i] = Math.random()
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); sg.setAttribute('color', new T.BufferAttribute(sc, 3))
  const sm = new T.PointsMaterial({ size: .045, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, sizeAttenuation: true })
  const pts = new T.Points(sg, sm); pts.frustumCulled = false
  const grp = new T.Group(); grp.add(ls, pts); scene.add(grp)
  return {
    obj: grp,
    update(dt, cam, ground) {
      const c = cam.position
      for (let i = 0; i < n; i++) {
        const k = i * 6, d = vel[i] * dt
        pos[k + 1] -= d; pos[k + 4] -= d; pos[k] -= d * .12; pos[k + 3] -= d * .12
        if (pos[k + 1] < c.y - 5 || Math.abs(pos[k] - c.x) > R || Math.abs(pos[k + 2] - c.z) > R) reset(i, c.x, c.y, c.z, pos[k + 1] < c.y - 5)
      }
      g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true
      const fy = c.y - 1.6
      for (let i = 0; i < ns; i++) {
        life[i] -= dt * 5
        if (life[i] <= 0) { life[i] = 1; const a = Math.random() * 6.283, r = .6 + Math.random() * 7; const x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r; sp[i * 3] = x; sp[i * 3 + 1] = (ground ? ground(x, z, fy) : fy) + .02; sp[i * 3 + 2] = z }
        const k = life[i] * life[i] * .35; sc[i * 3] = k * .8; sc[i * 3 + 1] = k * .88; sc[i * 3 + 2] = k
      }
      sg.attributes.position.needsUpdate = true; sg.attributes.color.needsUpdate = true
    },
    dispose() { scene.remove(grp); g.dispose(); m.dispose(); sg.dispose(); sm.dispose() },
  }
}
// The building loses its power: every lamp, bulb, light shaft and glow dies with a clunk (a few flicker first)
export function powerCut(w, keep = () => false) {
  A.play('powerdown', { vol: 1.2 })
  for (const l of w.lamps) if (!keep(l)) { l.cut = true; setTimeout(() => { l.on = 0; l.power = 0; if (l.mesh) l.mesh.visible = false }, Math.random() * 500) }
  for (const c of w.cones) c.visible = false
  for (const s of w.glows) if (!keep({ p: s.position })) s.visible = false
  w.root.traverse(o => { const mm = o.material; if (o.isMesh && mm && !Array.isArray(mm) && mm.emissiveIntensity > 4 && !mm.keepLit) mm.emissiveIntensity = .2 })
}
// Put a soldier into the fight now (for fast-ropers, reinforcements, waves)
export function spawn(G, o) {
  const s = new Soldier(G, { team: 'enemy', ...o })
  G.enemies.push(s); return s
}
// A civilian who sticks with you: walks behind you along your trail, ducks when shooting starts, can't be killed
export function follower(G, s, o = {}) {
  s.damage = () => { s.flinch = .3 }; s.hp = 1e9; s.civ = true
  s.script = (dt, me) => {
    const P = G.player, sp = me.g.position
    if (o.hold?.()) { me.play('crouchIdle', .3); me.face(P.pos, dt, 4); return }
    const goal = G.trailPoint ? G.trailPoint(o.gap ?? 2.4) : P.pos
    const to = goal.clone().sub(sp); to.y = 0
    const d = to.length(), dp = sp.distanceTo(P.pos)
    if (dp > 18) { sp.copy(goal); return }
    const danger = G.enemies.some(e => !e.dead && e.alert && e.g.position.distanceTo(sp) < 22)
    if (d > .6 && dp > 1.6) { me.face(goal, dt, 8); me.move(to.normalize(), d > 3 ? 4.2 : 2.2, dt); me.play(danger ? 'crouchWalk' : d > 3 ? 'jog' : 'march', .25, false, danger ? 1.2 : 1) }
    else { me.face(P.pos, dt, 4); me.play(danger ? 'crouchIdle' : 'idle', .3) }
  }
  return s
}

// Do something a few seconds from now, on the game clock (it pauses with the game and dies with the map)
export function later(G, sec, fn) {
  const w = G.world; let t = 0, done = false
  w.update.push(dt => { if (done || G.world !== w || G.state === 'pause') return; t += dt; if (t >= sec) { done = true; fn() } })
}
// A searchlight: a real spot lamp, its beam in the air and a flare at the lens. It sweeps by itself, and once it has
// had you in its light long enough it locks on and follows you. Smoke and walls break it.
export function searchlight(G, o) {
  const w = G.world, col = o.color ?? 0xf2f4ff
  const L = w.lamp(V(), col, o.power ?? 900, o.dist ?? 60, { spot: true, shadow: o.shadow ?? true }); L.angle = o.angle ?? .14; L.target = V()
  const beam = cone(w, V(), o.len ?? 30, o.r ?? 3.2, col, 0, V(0, -1, 0))
  const flare = glow(w, V(), col, 0)
  const S = {
    L, beam, flare, lit: 0, on: 1, t: 0, aim: o.sweep(0).clone(), hunting: false, inside: false,
    update(dt) {
      S.t += dt
      const P = G.player, src = o.src(S)
      const want = S.hunting ? P.pos.clone() : o.sweep(S.t, S)
      S.aim.lerp(want, Math.min(1, dt * (S.hunting ? 2.6 : 1.4)))
      L.p.copy(src); L.target.copy(S.aim); L.power = (o.power ?? 900) * S.on
      const dir = S.aim.clone().sub(src).normalize()
      beam.position.copy(src); beam.quaternion.setFromUnitVectors(V(0, -1, 0), dir)
      // looking up the beam from inside it, the haze would stack into a wall of white: thin it out, keep the lamp
      const cam = G.camera || P, ce = (cam.position || P.eye).clone().sub(src), inBeam = ce.length() > 1 ? 1 - Math.min(1, Math.max(0, (ce.normalize().angleTo(dir) - L.angle * .8) / (L.angle * 1.2))) : 0
      beam.material.uniforms.k.value = (o.k ?? .09) * S.on * (1 - inBeam * .8); beam.visible = S.on > .01
      flare.position.copy(src).addScaledVector(dir, .3); flare.scale.setScalar(S.on * (o.flare ?? .8) * (1 - inBeam * .6))
      // you are caught when you stand in the cone, in clear sight of the lamp, with no smoke between
      const toP = P.eye.clone().sub(src), dP = toP.length()
      S.inside = S.on > .5 && !P.dead && dP < (o.dist ?? 60) && toP.normalize().angleTo(dir) < L.angle * 1.05 && w.clear(src, P.eye) && !G.nades.blocks(src, P.eye)
      S.lit = S.inside ? S.lit + dt : Math.max(0, S.lit - dt * .6)
      o.onLit?.(S, dt)
    },
    remove() { S.on = 0; L.power = 0; beam.visible = false; flare.scale.setScalar(0); S.dead = true },
  }
  w.update.push(dt => { if (!S.dead && G.state !== 'pause') S.update(dt) })
  return S
}
