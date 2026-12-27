// CHAPTER 3: DARK NETWORK. The news has made Matthews a traitor. Across the river, in the rain, he goes over the
// roofs under the Brigade's searchlights, down into a night market where a Halberd drone hunts from above, through
// the dead metro in the dark, to the safe house of Nadia Kerr, the analyst he once trusted. She cracks the card
// while he holds the door; it names SHEPHERD, and a forward base called Hollow Ground.
// Checkpoints: dying sends you back to the start of the market, the metro, or the safe house street.
import * as T from 'three'
import * as A from './audio.js'
import { V, spawn, later, searchlight, makeRain } from './storykit.js'
import { RY, CY, TY } from './maps/city.js'

const $ = id => document.getElementById(id)
const ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k) }

export function begin(ch, diff) {
  ch.card('CHAPTER 3', 'Dark Network',
    `By morning every channel has the same face on it. Officer Matthews, wanted in connection with the deaths of two members of his own unit. Armed and dangerous.<br><br>Dr Varga has him across the river. The only person who can read the bodycam card and be believed is Nadia Kerr, an analyst he worked with once, holed up on the far side of the city. Every street there is watched. So he goes over the roofs.<br><br><small>Searchlights and drones give you away. Smoke breaks their line of sight.</small>`,
    'Begin', () => ch.h.startMap({ map: 'city', time: 'night', squad: 0, diff, chapter: 3, loadTitle: 'Chapter 3 · Across the river' }))
}
function stop(ch) { const S = ch.c3; if (!S) return; for (const l of S.loops || []) l.stop(.3); S.loops = []; for (const o of S.objs || []) ch.G.scene.remove(o); S.objs = []; S.rain?.dispose(); S.rain = null; S.dead = true }
export function quit(ch) { stop(ch) }

// where each checkpoint puts you, and the objective it starts from
const CPS = {
  market: { p: V(6.6, 0, -108.5), yaw: 0, from: 'market', groups: [1] },
  metro: { p: V(0, 0, -181), yaw: 0, from: 'metro', groups: [1, 2] },
  house: { p: V(0, 0, -308), yaw: 0, from: 'house', groups: [1, 2, 3] },
}
export function prep(ch, w, map, opts) {
  stop(ch)
  ch.c3 = { loops: [], objs: [] }
  map.kit = { frag: 2, flash: 1, smoke: 2 }; map.loot = true   // alone in the city: ammo comes off the bodies
  map.allies = [{ p: V(-14.3, 0, -320.2), yaw: -Math.PI / 2, look: 'scout', faction: 'civ' }]
  const cp = CPS[opts.cp]
  if (cp) {
    map.spawn = { p: cp.p.clone(), yaw: cp.yaw }
    map.enemies = map.enemies.filter(e => !cp.groups.includes(e.group))
    map.objectives = map.objectives.slice(map.objectives.findIndex(o => o.id === cp.from))
  }
}

// ----------------------------------------------------------------------------------------------------- start
export function onStart(ch, map, opts) {
  const G = ch.G, S = ch.c3, P = G.player, cam = ch.h.camera, w = G.world
  P.torch = false; ch.h.W.torchOn = false
  // Nadia at her screens, back to the door
  const nadia = G.allies.find(a => a.faction === 'civ'); S.nadia = nadia
  nadia.damage = () => { }; nadia.hp = 1e9
  nadia.script = (dt, s) => { if (S.turn) { s.face(P.pos, dt, 3); s.play('idle', .4) } else { s.face(V(-16, 1.2, -320), dt, 3); s.play('rest', .5) } }
  // rain everywhere except underground and indoors
  S.rain = makeRain(G.scene, G.fast ? 700 : 1500)
  w.update.push(dt => { if (!S.rain) return; const c = cam.position, inside = map.zone(c); S.rain.obj.visible = !inside; if (!inside) S.rain.update(dt, cam) })
  towerLights(ch)
  drone(ch)
  // moments along the way, when you reach them
  const once = {}, at = (k, test, fn) => w.update.push(() => { if (!once[k] && G.state === 'play' && test(P.pos)) { once[k] = 1; fn() } })
  at('lights', p => p.z < -15 && p.y > 10, () => ch.line('MATTHEWS: Searchlights on the next roof. Stay out of the beams.', 'v3-matt2', 3.3))
  at('market', p => p.z < -112 && p.y < 2 && p.z > -186, () => ch.line('DR VARGA (RADIO): There\'s a drone over the market. If it sees you, they\'ll all know where you are. Shoot it down or stay out of its light.', 'v3-varga2', 6.3))
  at('metro', p => p.z < -184 && p.z > -200, () => ch.line('DR VARGA (RADIO): Take the metro. The power\'s been off down there for months. Use your night vision.', 'v3-varga3', 4.7))
  if (!opts.cp) opening(ch, map)
}
// The opening: on the roof in the rain, the screen on the tower opposite is running the news with your face on it.
function opening(ch, map) {
  const G = ch.G, cam = ch.h.camera, ui = ch.h.ui, W = ch.h.W, P = G.player
  ch.fade(1)
  setTimeout(() => {
    G.state = 'scene'; ui.show('scene'); W.rig.visible = false
    if (document.pointerLockElement) document.exitPointerLock()
    let t = 0
    const from = V(-.6, RY + 1.5, 5.5), to = V(.2, RY + 1.45, 2.4), look = V(9.96, 19.2, -42)
    G.scn = {
      sat: .9, dark: 0, ko: 0, lid: 0, glare: .08,
      update: dt => {
        t += dt
        cam.position.copy(from).lerp(to, ease(t / 11)); cam.up.set(0, 1, 0); cam.lookAt(look.clone().add(V(Math.sin(t * .3) * .2, Math.sin(t * .5) * .1, 0)))
        ch.fade(Math.max(0, 1 - t / 2) + (t > 10.6 ? ease((t - 10.6) / .5) * (1 - ease((t - 11.1) / .6)) : 0))
        if (t > .6 && !G.scn.said) { G.scn.said = 1; ch.line('NEWSREADER: Breaking tonight. A serving officer, Matthews, is now wanted in connection with the deaths of two members of his own unit. Authorities describe him as armed and dangerous.', 'v3-news1', 10.2, { low: 4200 }) }
        if (t > 11.2 && !G.scn.done) {
          G.scn.done = true; G.scn = null; G.state = 'play'; W.rig.visible = true; ch.fade(0)
          P.pitch = .1; ui.show('hud'); ui.objective(G.map.objectives[0].text)
          const c = document.querySelector('canvas'); if (!('ontouchstart' in window) && c?.requestPointerLock) try { c.requestPointerLock() } catch (e) { }
          later(G, .6, () => ch.line('DR VARGA (RADIO): Nadia Kerr. You trusted her once. She\'s across the river, and every way in is watched.', 'v3-varga1', 5.8))
          later(G, 6.8, () => ch.line('MATTHEWS: Then I go over the roofs.', 'v3-matt1', 1.8))
        }
      },
    }
  }, 0)
}

// ---------------------------------------------------------------------------------------------- objectives
export function objective(ch, key, i) {
  const G = ch.G, S = ch.c3, id = G.map.objectives[i]?.id
  // checkpoints: a retry from here starts at the next stretch
  if (id === 'down') G.last.cp = 'market'
  if (id === 'market') G.last.cp = 'metro'
  if (id === 'up') G.last.cp = 'house'
  if (id === 'house') meetNadia(ch)
}
export function done(ch, key) {
  if (key === 'city') { finale(ch); return true }
  return false
}

// ---------------------------------------------------------------------------------- the searchlights on the towers
function towerLights(ch) {
  const G = ch.G, P = G.player
  const caught = (s, dt) => {
    if (s.lit > .8 && !s.hunting) {
      s.hunting = true; G.alertNear(P.pos, 45)
      for (const e of G.enemies) if (e.group === 1 && !e.dead) { e.alert = 1; e.react = .6 + Math.random() * .6; e.lastSeen = P.pos.clone() }
      ch.sub('They have you in the light. Get out of it, or put smoke between you.', 3)
    }
    if (s.hunting && !s.inside && s.lit <= 0) s.hunting = false
    if (s.hunting && s.inside) for (const e of G.enemies) if (e.group === 1 && !e.dead && Math.random() < dt) e.lastSeen = P.pos.clone()
  }
  searchlight(G, { src: () => V(9, 19.6, -54), power: 1000, dist: 50, angle: .12, len: 24, r: 2.8, sweep: t => V(Math.sin(t * .38) * 6, RY, -38 + Math.sin(t * .23) * 11), onLit: caught })
  searchlight(G, { src: () => V(9, 15.6, -77), power: 900, dist: 40, angle: .13, len: 18, r: 2.6, sweep: t => V(Math.sin(t * .33 + 2) * 6, CY, -73 + Math.sin(t * .27 + 1) * 13), onLit: caught })
}

// --------------------------------------------------------------------------------------------- the drone
// A Halberd quadcopter patrols the market with a light under it. If it sees you, every contractor in the street
// knows where you are until you shoot it down.
function drone(ch) {
  const G = ch.G, S = ch.c3, w = G.world, P = G.player
  if (G.last.cp === 'metro' || G.last.cp === 'house') return
  const g = new T.Group(); G.scene.add(g); S.objs.push(g)
  const dark = new T.MeshStandardMaterial({ color: 0x1a1c1e, roughness: .5, metalness: .6 })
  const add = (geo, mat, x, y, z) => { const ms = new T.Mesh(geo, mat); ms.position.set(x, y, z); g.add(ms); return ms }
  add(new T.BoxGeometry(.42, .12, .42), dark, 0, 0, 0); add(new T.SphereGeometry(.09, 12, 8), dark, 0, -.1, .12)
  const rotors = []
  for (const [x, z] of [[-.34, -.34], [.34, -.34], [-.34, .34], [.34, .34]]) {
    const arm = add(new T.BoxGeometry(.05, .03, .5), dark, x / 2, .02, z / 2); arm.rotation.y = Math.atan2(x, z)
    const r = add(new T.CircleGeometry(.2, 16), new T.MeshBasicMaterial({ color: 0x6a6c6a, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false }), x, .07, z); r.rotation.x = -Math.PI / 2; rotors.push(r)
  }
  const led = add(new T.SphereGeometry(.03, 6, 4), new T.MeshBasicMaterial({ color: new T.Color(6, .3, .2) }), 0, .07, -.22)
  g.traverse(o => { if (o.isMesh) o.frustumCulled = false })
  const hum = A.hum('drone', .9, 1); hum.set(0); S.loops.push(hum)
  const d = { hp: 45, dead: false, vy: 0, t: 0, spotted: false }
  g.position.set(0, 8.5, -118)
  const SL = searchlight(G, {
    src: () => g.position.clone().add(V(0, -.2, 0)), power: 380, dist: 26, angle: .22, len: 9, r: 2.2, k: .06, flare: .45, shadow: false,
    sweep: tt => V(g.position.x + Math.sin(tt * 1.1) * 2.4, 0, g.position.z + 1.5 + Math.cos(tt * .8) * 2.4),
    onLit: (s, dt) => {
      if (d.dead) return
      if (s.lit > .7 && !d.spotted) {
        d.spotted = true; s.hunting = true; ch.line('MATTHEWS: Drone\'s got me!', 'v3-matt3', 1.4)
        G.alertNear(P.pos, 70)
      }
      // while it can see you, it tells everyone where you are
      if (d.spotted && s.inside) for (const e of G.enemies) if (e.group === 2 && !e.dead) { e.alert = 1; e.react = Math.min(e.react, .8); if (Math.random() < dt * 2) e.lastSeen = P.pos.clone() }
      if (s.hunting && !s.inside && s.lit <= 0) { s.hunting = false; d.spotted = false }
    },
  })
  w.update.push(dt => {
    if (S.dead || G.state === 'pause') return
    d.t += dt
    for (const r of rotors) r.rotation.z += dt * 50
    led.visible = d.dead ? false : (d.t * 1.5 % 1) < .2
    if (d.dead) {
      // it drops out of the sky, spinning, and smashes in the street
      d.vy -= 14 * dt; g.position.y = Math.max(.15, g.position.y + d.vy * dt); g.rotation.y += dt * 9; g.rotation.x += dt * 3
      if (g.position.y <= .15 && !d.landed) { d.landed = true; G.fx.impact(g.position.clone(), V(0, 1, 0), false); G.fx.impact(g.position.clone(), V(0, 1, 0), false) }
      return
    }
    const want = SL.hunting ? V(P.pos.x, P.pos.y + 7.5, P.pos.z + 3) : V(Math.sin(d.t * .21) * 4.5, 8.5 + Math.sin(d.t * .9) * .3, -147 + Math.sin(d.t * .13) * 30)
    g.position.lerp(want, Math.min(1, dt * (SL.hunting ? .8 : .5)))
    g.rotation.set(Math.sin(d.t * 1.7) * .06, d.t * .3, Math.sin(d.t * 1.3) * .06)
    hum.set(Math.max(0, Math.min(1, 16 / g.position.distanceTo(P.pos) - .15)))
  })
  G.targets.push({
    hit(o, dir) {
      if (d.dead) return null
      const c = g.position, oc = c.clone().sub(o), t = oc.dot(dir); if (t < 0) return null
      const dd = oc.lengthSq() - t * t, r = .5; if (dd > r * r) return null
      return { t: t - Math.sqrt(r * r - dd) }
    },
    damage(n, p) {
      if (d.dead) return
      d.hp -= n; G.fx.impact(p || g.position.clone(), V(0, 1, 0), false)
      if (d.hp <= 0) { d.dead = true; SL.remove(); hum.stop(.4); A.play('drone-die', { pos: g.position.clone(), vol: 1.6 }); G.boom(g.position.clone(), 160, 0x9ab8ff) }
    },
  })
}

// -------------------------------------------------------------------------------------------- the safe house
function meetNadia(ch) {
  const G = ch.G, S = ch.c3
  S.turn = true
  ch.line('NADIA KERR: Matthews. They said you were dead. Then they said you killed them.', 'v3-nadia1', 4.4)
  later(G, 4.8, () => ch.line('MATTHEWS: Read the card, Nadia. Then decide.', 'v3-matt4', 3))
  later(G, 8.2, () => { S.turn = false; ch.line('NADIA KERR: It\'s encrypted. Ninety seconds, maybe. Keep them off that door.', 'v3-nadia2', 4) })
  later(G, 12.6, () => ch.line('RADIO, HALBERD: Breach the building. Nobody inside walks out.', 'v3-voss4', 3.3))
  hold(ch, 13)
}
// Ninety seconds: contractors come down the street in three waves, from the far end and out of the van
function hold(ch, delay) {
  const G = ch.G, S = ch.c3, ui = ch.h.ui
  const ob = G.map.objectives.find(o => o.id === 'hold')
  let t = -delay, shown = ''
  const door = V(-6, 0, -322)
  const wave = (n, z0) => {
    for (let i = 0; i < n; i++) {
      const s = spawn(G, { p: V(-3.5 + i * 2.3 + Math.random(), 0, z0 - Math.random() * 6), yaw: 0, faction: 'halberd', look: ['rifleman', 'scout', 'officer'][i % 3], group: 5, rush: i === n - 1 && n > 3 })
      s.alert = 1; s.react = 1 + Math.random(); s.lastSeen = door.clone()
    }
  }
  const waves = [[3, 3, -392], [30, 4, -398], [58, 4, -404]]
  ob.cond = (G, dt) => {
    t += dt
    for (const wv of waves) if (!wv.done && t > wv[0]) { wv.done = true; wave(wv[1], wv[2]) }
    const left = Math.max(0, Math.ceil(90 - t)), alive = G.enemies.filter(e => e.group === 5 && !e.dead).length
    const text = t < 0 ? 'Keep them off the door' : left > 0 ? `Keep them off the door · ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : `Finish them · ${alive} left`
    if (text !== shown) { shown = text; ui.objective(text) }
    // the stragglers come to you once the time is up
    if (left === 0) for (const e of G.enemies) if (e.group === 5 && !e.dead) e.lastSeen = G.player.pos.clone()
    return t >= 90 && waves.every(w => w.done) && alive === 0
  }
}
// She's in: the order that sent your team in, signed SHEPHERD, routed through Hollow Ground
function finale(ch) {
  const G = ch.G, S = ch.c3, cam = ch.h.camera, ui = ch.h.ui, W = ch.h.W, P = G.player
  G.state = 'scene'; ui.show('scene'); W.rig.visible = false
  if (document.pointerLockElement) document.exitPointerLock()
  S.turn = false
  // the order on her middle screen
  const c = document.createElement('canvas'); c.width = 512; c.height = 320; const g = c.getContext('2d')
  g.fillStyle = '#04120c'; g.fillRect(0, 0, 512, 320); g.fillStyle = '#5adc8a'; g.font = 'bold 22px monospace'
  const L = ['> DECRYPT  TB07_CAM_0419 ... OK', '', 'ORDER  7-HOLLOW / TASKING', 'TEAM:    TB-07 (3)', 'TARGET:  COMPOUND 14  "PACKAGE"', 'STATUS:  DECOY  //  NO RECOVERY', '', 'AUTH:    SHEPHERD', 'ROUTE:   FOB HOLLOW GROUND / SRV-2']
  L.forEach((s, i) => g.fillText(s, 18, 34 + i * 30))
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace
  const scr = new T.Mesh(new T.PlaneGeometry(.62, .38), new T.MeshBasicMaterial({ map: tex })); scr.material.color.setScalar(1.6)
  scr.position.set(-15.33, 1.15, -320.5); scr.rotation.y = Math.PI / 2; G.scene.add(scr); S.objs.push(scr)
  const start = cam.position.clone(), eye = V(-13.5, 1.55, -321.4), look0 = cam.position.clone().add(P.fwd), look = look0.clone()
  let t = 0
  G.scn = {
    sat: 1, dark: 0, ko: 0, lid: 0, glare: .05,
    update: dt => {
      t += dt
      cam.position.copy(start).lerp(eye, ease(t / 2.4)); look.copy(look0).lerp(V(-15.33, 1.18, -320.3), ease(t / 2.4)); cam.up.set(0, 1, 0); cam.lookAt(look)
      if (t > 1 && !G.scn.a) { G.scn.a = 1; ch.line('NADIA KERR: I\'m in. There... the order that sent your team in. It was signed off by someone called SHEPHERD.', 'v3-nadia3', 6.7) }
      if (t > 8 && !G.scn.b) { G.scn.b = 1; S.turn = true; ch.line('NADIA KERR: And it was routed through an old forward base. Hollow Ground. If that server\'s still running, we can prove all of it.', 'v3-nadia4', 6) }
      if (t > 14.4 && !G.scn.c) { G.scn.c = 1; ch.line('MATTHEWS: Then that\'s where we\'re going.', 'v3-matt5', 2) }
      ch.fade(ease((t - 16.4) / 1.4))
      if (t > 18 && !G.scn.d) { G.scn.d = 1; end(ch) }
    },
  }
}
function end(ch) {
  const G = ch.G
  stop(ch)
  ch.fade(0); clearTimeout(ch.subT); $('sub').classList.remove('on')
  G.state = 'menu'
  ch.card('CHAPTER 3 COMPLETE', 'Dark Network',
    `The card is real. The order that sent Team TB-07 to the compound named no scientist and expected no one back, and it was signed by SHEPHERD, someone high enough to have OVERWATCH answer to them.<br><br>Every copy of the order went through one machine: a server at Hollow Ground, a forward base nobody was supposed to be using any more. If it is still running, it holds the proof. Halberd will be guarding it.<br><br><small>Chapter 4: Hollow Ground.</small>`,
    'Continue to Chapter 4', () => { ch.n = 4; G.chapter.begin(ch.diff, 'night', 4) }, ['Back to menu', () => { ch.active = false; ch.h.toMenu() }])
}
