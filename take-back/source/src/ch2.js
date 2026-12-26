// CHAPTER 2: CRITICAL CONDITION. Two days after the house, Matthews wakes in Saint Brannoc's, a hospital the Vrana
// Brigade took a week ago. Dr Lena Varga has hidden him; she slips him a pistol. He gets his kit back from the
// records room in the dark, then Halberd's cleaners fast-rope in through the broken roof and the militia and the
// contractors tear into each other while he takes a rifle off one of them and opens the captain's safe for his
// bodycam card. Varga leads him down the back corridor to an ambulance under a helicopter's searchlight, and the
// chapter ends in the back of that ambulance, shooting at the trucks chasing it to the river.
//   Part A: the wards at night (map 'wards', time night)  ·  Part B: the back corridor and bay (map 'hospital')
//   Part C: the chase (map 'road', on rails)
import * as T from 'three'
import * as A from './audio.js'
import { Soldier } from './actors.js'
import { kitMats, table, locker, glow, cone } from './kit.js'
import { V, halberdCrate, crowTag, powerCut, spawn, follower, later, searchlight } from './storykit.js'
import { makeHeli, skyCard } from './chapter.js'

const $ = id => document.getElementById(id)
const FY = 3.4
const ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k) }

export function begin(ch, diff) {
  ch.card('CHAPTER 2', 'Critical Condition',
    `Two days after the house. Officer Matthews wakes in Saint Brannoc's, a hospital the Vrana Brigade took a week ago, with two bullet wounds stitched shut and no idea who else came out alive.<br><br>Dr Lena Varga has kept him hidden. The Brigade's captain thinks he is a spy and is coming to ask him questions. Get your kit back, get your bodycam card back, and get out.<br><br><small>No team mates this time. If you go down, it is over.</small>`,
    'Begin', () => ch.h.startMap({ map: 'wards', time: 'night', squad: 0, diff, chapter: 2, loadTitle: "Chapter 2 · Saint Brannoc's" }))
}
// anything that keeps playing between frames (rotor, engines) stops when the part ends or you quit
function stop(ch) { const S = ch.c2; if (!S) return; for (const l of S.loops || []) l.stop(.3); S.loops = []; for (const o of S.objs || []) ch.G.scene.remove(o); S.objs = []; S.dead = true }
export function quit(ch) { stop(ch); ch.G.rail = null }

// ------------------------------------------------------------------------------------------------------- prep
export function prep(ch, w, map, opts) {
  stop(ch)
  const S = ch.c2 = { loops: [], objs: [] }
  if (opts.map === 'wards') prepWards(ch, w, map, S)
  if (opts.map === 'hospital') prepHospital(ch, w, map, S)
  if (opts.map === 'road') prepRoad(ch, w, map, S)
}

function prepWards(ch, w, map, S) {
  const m = kitMats()
  // the records room (the last ward on the left): filing cabinets, and your kit laid out on a table
  locker(w, m, -4.9, -30.6, 0, 3, -1); locker(w, m, -3.2, -30.6, 0, 2, -1)
  table(w, m, -2.4, -29.6, 0)
  const kit = new T.Group(); kit.position.set(-2.4, .77, -29.6)
  const dark = new T.MeshStandardMaterial({ color: 0x23262a, roughness: .8 }), olive = new T.MeshStandardMaterial({ color: 0x3d4434, roughness: .85 })
  const part = (geo, mat, x, y, z, ry = 0) => { const ms = new T.Mesh(geo, mat); ms.position.set(x, y, z); ms.rotation.y = ry; ms.castShadow = true; kit.add(ms); return ms }
  part(new T.BoxGeometry(.5, .09, .42), olive, -.2, .045, 0, .15)                          // the vest, folded
  for (let i = 0; i < 3; i++) part(new T.BoxGeometry(.11, .13, .06), olive, -.36 + i * .13, .14, .18, .15)   // mag pouches
  part(new T.BoxGeometry(.16, .08, .1), dark, .2, .04, -.08, -.3)                            // goggles
  for (const dx of [-.035, .035]) { const g = new T.CylinderGeometry(.022, .026, .09, 10); g.rotateX(Math.PI / 2); part(g, dark, .2 + dx, .04, .0, -.3) }
  part(new T.BoxGeometry(.06, .16, .04), dark, .38, .08, .12, .4)                            // radio
  part(new T.CylinderGeometry(.025, .025, .17, 10).rotateZ(Math.PI / 2), dark, .26, .025, .2) // torch
  const note = part(new T.PlaneGeometry(.15, .1), new T.MeshStandardMaterial({ color: 0xe9e4d6, roughness: .9 }), .05, .095, .08); note.rotation.x = -Math.PI / 2
  w.add(kit); S.kit = kit
  // the captain's safe behind the nurses' counter in the day room, its door on a hinge
  const safe = new T.Group(); safe.position.set(33.3, FY, -48.75)
  const sm = new T.MeshStandardMaterial({ color: 0x3a3f3a, roughness: .45, metalness: .7 })
  const body = new T.Mesh(new T.BoxGeometry(.7, .8, .6), sm); body.position.y = .4; body.castShadow = true; safe.add(body)
  const hinge = new T.Group(); hinge.position.set(-.35, .4, .305); safe.add(hinge)
  const door = new T.Mesh(new T.BoxGeometry(.7, .78, .05), sm); door.position.x = .35; hinge.add(door)
  const dial = new T.Mesh(new T.CylinderGeometry(.06, .06, .03, 16).rotateX(Math.PI / 2), new T.MeshStandardMaterial({ color: 0x9a9a92, metalness: .9, roughness: .3 })); dial.position.set(.5, .05, .04); hinge.add(dial)
  w.add(safe); w.solid(32.95, FY, -49.05, 33.65, FY + .8, -48.45); S.safe = hinge
  // what the Brigade has been living off, and their mark
  halberdCrate(w, .62, 0, -16.6, Math.PI / 2, .8); halberdCrate(w, 44.3, FY, -38.8, .2, .9)
  crowTag(w, 30.6, FY + 2.55, -49.2 + .17, 0, 1, true)

  map.spawn = { p: V(-3.6, 0, 2.4), yaw: -.9 }
  map.loadout = 'pistol'; map.ammo = { pistol: { ammo: 12, reserve: 24 } }; map.kit = { frag: 0, flash: 0, smoke: 0 }
  map.nv = false; map.torch = false; map.hp = 70
  map.allies = [{ p: V(-4.25, 0, 2.55), yaw: 0, look: 'officer', faction: 'doctor' }]
  map.enemies = [
    // the captain and his runner: they come to the ward door in the opening, then walk the corridor
    { p: V(.1, 0, -14), yaw: 0, look: 'officer', group: 1, torch: true, patrol: [V(.1, 0, -10), V(-.2, 0, -27)] },
    { p: V(.7, 0, -15), yaw: 0, group: 1, torch: true, patrol: [V(.6, 0, -12), V(.5, 0, -28.5)] },
    { p: V(-3.8, 0, -7.2), yaw: Math.PI / 2, group: 1, idle: 'rest' },
    { p: V(-4.2, 0, -18.6), yaw: -Math.PI / 2, group: 1, idle: 'radio' },
    { p: V(-4.4, 0, -25.2), yaw: Math.PI * .6, group: 1, look: 'scout', torch: true },
    { p: V(-.9, 0, -33.6), yaw: Math.PI, group: 1 },
    // the first floor, before the lights go
    { p: V(7.4, FY, -41), yaw: Math.PI / 2, group: 2, idle: 'rest' },
    { p: V(13.5, FY, -41.2), yaw: -Math.PI / 2, group: 2, idle: 'radio', look: 'officer' },
    { p: V(18, FY, -44.8), yaw: Math.PI * .7, group: 2 },
    { p: V(22.5, FY, -40.8), yaw: -Math.PI / 2, group: 2, look: 'scout', patrol: [V(22.5, FY, -40.8), V(16, FY, -41)] },
    { p: V(25, FY, -41.4), yaw: -Math.PI / 2, group: 2, rush: true },
    // Halberd already holding the day room when you get there
    { p: V(32.6, FY, -46.4), yaw: -Math.PI * .6, group: 4, faction: 'halberd', crouch: true },
    { p: V(35.4, FY, -38.2), yaw: -Math.PI / 2, group: 4, faction: 'halberd', look: 'scout' },
    { p: V(38.5, FY, -44.2), yaw: -Math.PI / 2, group: 4, faction: 'halberd', crouch: true },
    { p: V(41.2, FY, -47.6), yaw: -Math.PI * .7, group: 4, faction: 'halberd', look: 'officer' },
    { p: V(44.4, FY, -41.6), yaw: -Math.PI / 2, group: 4, faction: 'halberd', rush: true },
  ]
  map.objectives = [
    { text: 'Find your kit in the records room', reach: [-3.7, -31, -1.3, -28.4] },
    { text: 'Take the stairs up', reach: [-1.6, -42.4, 2.3, -39.3] },
    { text: 'Survive the crossfire', clear: [2, 3] },
    { text: 'Take a rifle off a dead contractor', reach: [0, 0, 0, 0] },
    { text: 'Go through to the day room', reach: [26.5, -42.4, 29, -39] },
    { text: 'Clear the day room', clear: [4] },
    { text: "Open the captain's safe behind the nurses' counter", reach: [32, -49.2, 36.4, -47.75], y: FY },
    { text: 'Reach the east stairs', reach: [44.2, -43.4, 46.4, -40.2] },
  ]
}

function prepHospital(ch, w, map, S) {
  map.spawn = { p: V(-.7, 0, -15.5), yaw: 0 }
  map.kit = { frag: 1, flash: 1, smoke: 2 }
  map.allies = [{ p: V(-.9, 0, -13.6), yaw: Math.PI, look: 'officer', faction: 'doctor' }]
  const H = (o) => ({ faction: 'halberd', ...o })
  map.enemies = [
    H({ p: V(-.8, 0, -31), yaw: 0, group: 1, patrol: [V(-.8, 0, -31), V(-.6, 0, -40)] }),
    H({ p: V(.2, 0, -42), yaw: 0, group: 1, crouch: true, look: 'scout' }),
    H({ p: V(-1.6, 0, -36.5), yaw: 0, group: 1, look: 'officer' }),
    // the bay: yaw 0 faces +z, back at the exit
    H({ p: V(-6.4, 0, -55.6), yaw: .3, group: 2, crouch: true }),
    H({ p: V(-10.5, 0, -63), yaw: .4, group: 2, look: 'scout' }),
    H({ p: V(9.6, 0, -66.4), yaw: -.4, group: 2, crouch: true }),
    H({ p: V(.8, 0, -68.6), yaw: 0, group: 2, patrol: [V(.8, 0, -68.6), V(-4, 0, -64)] }),
    H({ p: V(-2.6, 0, -75.4), yaw: .1, group: 2, rush: true }),
    H({ p: V(4.4, 0, -76.6), yaw: -.1, group: 2, look: 'officer' }),
  ]
  map.objectives = [
    { text: 'Follow the back corridor with Dr Varga', clear: [1] },
    { text: 'Go out through the exit', reach: [-2.4, -47.4, 1, -44.8] },
    { text: 'Clear the ambulance bay', clear: [2] },
    { text: 'Get in the back of the ambulance', reach: [5.2, -60.8, 8.4, -58] },
  ]
}

// --------------------------------------------------------------------------------------------------- onStart
export function onStart(ch, map, opts) {
  const S = ch.c2, G = ch.G
  if (opts.map === 'wards') {
    // the wound: the world swims and the eyes drag shut now and then; it eases once you have your kit
    let t = 0
    G.wound = { ko: .3, lid: 0, heart: .45, breath: .3 }
    G.world.update.push(dt => {
      if (!G.wound || G.state !== 'play') return
      t += dt; const k = S.geared ? .35 : 1
      G.wound.ko = .12 + .16 * k + Math.sin(t * .5) * .05
      G.wound.lid = Math.pow(Math.max(0, Math.sin(t * .37)), 14) * .75 * k
      G.wound.heart = .2 + .25 * k
    })
    ch.fade(1)
    setTimeout(() => triage(ch, map), 0)
  }
  if (opts.map === 'hospital') {
    const varga = G.allies.find(a => a.faction === 'doctor')
    follower(G, varga, { gap: 2.6 })
    later(G, 1.2, () => ch.line('DR VARGA: Stay close to me. They\'re in the corridor ahead.', 'v2-varga8', 3.3))
  }
  if (opts.map === 'road') chase(ch, map)
}

// ------------------------------------------------------------------------------------------------- objectives
export function objective(ch, key, i) {
  const G = ch.G, S = ch.c2, P = G.player, W = ch.h.W, w = G.world
  if (key === 'wards') {
    if (i === 0) {
      // your kit: vest, goggles, torch, a radio and a smoke grenade, and Varga's note
      S.kit.visible = false; S.geared = true
      A.play('reload', { vol: .6 }); P.nvOK = true; P.torchOK = true; P.kit.smoke = 1; P.hp = 100
      ch.line('MATTHEWS: My vest. My night vision... and a note. "Office. Safe. Zero four one nine."', 'v2-matt2', 7.3)
      later(G, 7.8, () => ch.line('DR VARGA (RADIO): They locked your camera card in the captain\'s safe. Day room, first floor. I\'ll find us a way out.', 'v2-varga6', 5.5))
    }
    if (i === 1) cleaners(ch)
    if (i === 2) {
      // point at the nearest dead contractor
      let best = null, bd = 1e9
      for (const e of G.enemies) if (e.dead && e.faction === 'halberd') { const d = e.g.position.distanceTo(P.pos); if (d < bd) { bd = d; best = e } }
      const p = best ? best.g.position : V(10.7, FY, -44)
      Object.assign(G.map.objectives[3], { reach: [p.x - 1.7, p.z - 1.7, p.x + 1.7, p.z + 1.7], y: FY })
    }
    if (i === 3) {
      // the contractor's carbine, and what he had in his pouches
      W.lock = null; W.state.carbine.ammo = 30; W.state.carbine.reserve = 90; W.switchTo('carbine'); P.kit.frag = 1; P.kit.flash = 1
      A.play('cock', { vol: .5 })
      ch.line('MATTHEWS: Halberd. Same name that was on the crates in that courtyard.', 'v2-matt4', 3.8)
    }
    if (i === 6) {
      // 0419: the door swings open on the card
      let k = 0; w.update.push(dt => { if (k < 1) { k = Math.min(1, k + dt * 1.6); S.safe.rotation.y = -ease(k) * 1.9 } })
      A.play('cock', { vol: .6, rate: .7 })
      later(G, .5, () => ch.line('MATTHEWS: Got it. Everything my camera saw is on this card.', 'v2-matt5', 3.4))
      later(G, 4.2, () => ch.line('DR VARGA (RADIO): Matthews! The east stairs, then the back corridor. I have an ambulance. Go!', 'v2-varga7', 4.7))
    }
  }
  if (key === 'hospital') {
    if (i === 1) heli(ch)
  }
}
export function done(ch, key) {
  const G = ch.G
  if (key === 'wards') { stop(ch); ch.h.startMap({ ...G.last, map: 'hospital', loadTitle: 'Chapter 2 · Code Black' }); return true }
  if (key === 'hospital') {
    G.state = 'scene'; ch.h.ui.show('scene')
    ch.line('DR VARGA: The ambulance! Get in the back, I\'ll drive!', 'v2-varga10', 2.8)
    let t = 0; G.scn = { sat: 1, dark: 0, ko: 0, lid: 0, update: dt => { t += dt; ch.fade(ease(t / 1.6)); if (t > 2.6 && !G.scn.gone) { G.scn.gone = true; stop(ch); ch.h.startMap({ ...G.last, map: 'road', loadTitle: 'Chapter 2 · Out the back gate', keepFade: true }) } } }
    return true
  }
  if (key === 'road') { end(ch); return true }
  return false
}

// ----------------------------------------------------------------------------------------- Part A: the triage
// Lying in the bed: Varga talks you round, slips you a pistol, then the captain's torch comes down the corridor.
function triage(ch, map) {
  const G = ch.G, P = G.player, cam = ch.h.camera, W = ch.h.W, ui = ch.h.ui
  G.state = 'scene'; ui.show('scene'); W.rig.visible = false
  if (document.pointerLockElement) document.exitPointerLock()
  const varga = G.allies.find(a => a.faction === 'doctor'), capt = G.enemies[0], mate = G.enemies[1]
  const head = V(-5.45, 1.0, 3.6), door = V(-1.3, 1.55, .6)
  let t = 0
  const lines = {}, say = (at, text, dur, vo, o) => { if (t >= at && !lines[at]) { lines[at] = 1; ch.line(text, vo, dur, o) } }
  varga.script = (dt, s) => {
    if (t < 29.4) { s.face(head, dt, 3); s.play(t > 23 && t < 27 ? 'crouchIdle' : 'idle', .5) }
    else {
      // she stands between the bed and the door, so the captain talks to her and not to you
      const goal = V(-2.6, 0, 1.4), to = goal.clone().sub(s.g.position); to.y = 0
      if (to.length() > .25) { s.face(goal, dt, 5); s.move(to.normalize(), 1.4, dt); s.play('march', .3) } else { s.face(door, dt, 4); s.play('idle', .4) }
    }
  }
  const walker = (s, x, lag) => (dt) => {
    if (t < 22 + lag) { s.g.position.set(x, 0, -13 - lag * 1.2); s.play('idle'); return }
    const goal = t < 37.2 ? V(x, 0, .9 - lag * 1.1) : V(x, 0, -17)
    const to = goal.clone().sub(s.g.position); to.y = 0
    if (to.length() > .3) { s.face(goal, dt, 5); s.move(to.normalize(), 1.25, dt); s.play('patrol', .3, false, .95) }
    else { s.face(V(-3, 1, 2), dt, 3); s.play('idle', .4) }
  }
  capt.script = walker(capt, .1, 0); mate.script = walker(mate, .75, .8)
  const look = head.clone().add(V(1.2, 2.4, -.2))
  G.scn = {
    sat: .6, dark: .04, ko: .5, lid: 1, heart: .5, breath: .35, glare: 0,
    update: dt => {
      t += dt
      // where the eyes go: the ceiling, then Varga's face, then the door when the torchlight comes
      const want = t < 4.5 ? head.clone().add(V(1.2, 2.4, -.2)) : t < 29 ? varga.headP.clone() : t < 37.5 ? door.clone().lerp(capt.headP, .35) : varga.headP.clone()
      look.lerp(want, Math.min(1, dt * 1.6))
      cam.position.copy(head).add(V(Math.sin(t * .4) * .01, Math.sin(t * 1.1) * .006, 0))
      cam.up.set(0, 1, 0); cam.lookAt(look); cam.rotateZ(.12 + Math.sin(t * .3) * .03)
      P.pos.copy(map.spawn.p); P.yaw = map.spawn.yaw
      // the eyelids: drag open, sag shut twice, half shut while you play dead for the captain
      const blink = t < 3 ? 1 - ease(t / 3) * .8 : (t > 8.6 && t < 9.8) ? Math.sin((t - 8.6) / 1.2 * Math.PI) * .9 : (t > 15.6 && t < 16.8) ? Math.sin((t - 15.6) / 1.2 * Math.PI) * .8 : t > 29.4 && t < 37.6 ? .55 + Math.sin(t * 1.3) * .08 : .14 + Math.sin(t * 1.7) * .04
      G.scn.lid = Math.max(0, blink); G.scn.ko = Math.max(.25, .55 - t * .008); G.scn.sat = .55 + Math.min(.3, t * .01)
      ch.fade(Math.max(0, 1 - t / 2.5) + (t > 40.4 ? ease((t - 40.4) / .8) : 0))
      say(1.2, 'DR VARGA: Easy. Easy. Don\'t sit up yet. You\'ve been out for two days.', 5, 'v2-varga1')
      say(6.6, 'MATTHEWS: Where am I? ...Where\'s my team?', 2.9, 'v2-matt1')
      say(9.8, 'DR VARGA: Saint Brannoc\'s. What\'s left of it. I\'m sorry... you were the only one they brought in alive.', 6.8, 'v2-varga2')
      say(16.9, 'DR VARGA: The Vrana Brigade took this hospital a week ago. Their captain thinks you\'re a spy... and he\'s coming to ask you questions.', 6.4, 'v2-varga3')
      say(23.6, 'DR VARGA: Take this. It\'s all I could find. Your kit is in the records room, at the end of the corridor.', 5.1, 'v2-varga4')
      say(29, 'DR VARGA: Someone\'s coming. Stay down. Don\'t move.', 3.2, 'v2-varga5')
      say(32.6, 'CAPTAIN: The prisoner wakes up tonight... or the doctor stops being useful.', 4.6, 'v2-capt1')
      if (t > 41.3 && !G.scn.done) {
        G.scn.done = true
        // she goes to find a way out; the patrol carries on down the corridor; the gun she gave you is in your hand
        varga.g.visible = false; varga.script = () => { }; G.allies.splice(G.allies.indexOf(varga), 1)
        capt.script = null; mate.script = null; capt.pi = 1; mate.pi = 1
        cam.up.set(0, 1, 0); P.pitch = -.05; G.scn = null; G.state = 'play'; W.rig.visible = true
        ui.show('hud'); ui.objective(G.map.objectives[0].text); ch.fade(0)
        const c = document.querySelector('canvas'); if (!('ontouchstart' in window) && c?.requestPointerLock) try { c.requestPointerLock() } catch (e) { }
      }
    },
  }
}

// ------------------------------------------------------------------------------------------ Part A: cleaners
// The power dies, rotors overhead, and four contractors slide down ropes through the hole in ward B's roof.
function cleaners(ch) {
  const G = ch.G, S = ch.c2, w = G.world
  powerCut(w)
  const rotor = A.rotor(); rotor.set(0); S.loops.push(rotor)
  let rt = 0; w.update.push(dt => { rt += dt; rotor.set(rt < 3 ? rt / 3 * .9 : rt < 18 ? .9 : Math.max(0, .9 - (rt - 18) / 6)) })
  later(G, .7, () => ch.line('CAPTAIN: Lights! Who cut the lights?!', 'v2-capt2', 2.4))
  // the helicopter's searchlight pours through the hole while they come down
  const top = V(10.7, FY + 16, -45.4), floor = V(10.7, FY, -45.4)
  const L = w.lamp(top, 0xf2f4ff, 0, 30, { spot: true, shadow: true, target: floor }); L.angle = .2
  const beam = cone(w, top, 14, 2.2, 0xe8eeff, 0, V(0, -1, 0))
  let bt = 0; w.update.push(dt => { bt += dt; const k = bt < 1.5 ? bt / 1.5 : bt < 13 ? 1 : Math.max(0, 1 - (bt - 13) / 1.5); L.power = 700 * k; beam.material.uniforms.k.value = .1 * k; L.target.set(10.7 + Math.sin(bt * .7) * 1.2, FY, -45.4 + Math.cos(bt * .5) * .8) })
  const spots = [[9.8, -45], [11.6, -44.5], [10.2, -46.6], [11.8, -46.4]]
  spots.forEach(([x, z], i) => later(G, 1.6 + i * .9, () => {
    if (i === 0) A.play('rope', { pos: V(x, FY + 2, z), vol: 1.5 })
    const rope = new T.Mesh(new T.CylinderGeometry(.018, .018, 13, 5), new T.MeshStandardMaterial({ color: 0x2a2620, roughness: .9 })); rope.position.set(x, FY + 6.5, z); w.add(rope)
    later(G, 9, () => { rope.visible = false })
    const r = spawn(G, { p: V(x, FY + 5.5, z), yaw: Math.PI, faction: 'halberd', look: ['rifleman', 'scout', 'officer', 'rifleman'][i], group: 3 })
    r.script = (dt, s) => {
      s.g.position.y = Math.max(FY, s.g.position.y - dt * 3.4); s.play('ready', .2)
      if (s.g.position.y <= FY + .01) { s.script = null; s.alert = 1; s.react = .6 + Math.random() * .5; s.lastSeen = V(12, FY, -41) }
    }
  }))
  later(G, 3.4, () => ch.line('RADIO, HALBERD: Cleaner team, on the ground. One target: the officer. Nobody else leaves this building.', 'v2-voss1', 5.6))
  later(G, 9.6, () => ch.line('MATTHEWS: Those aren\'t militia. Somebody sent a clean-up crew.', 'v2-matt3', 3.4))
  // the militia on this floor turn on the noise in ward B, and the two sides go for each other
  G.factionWar = true
  for (const e of G.enemies) if (e.group === 2 && !e.dead) { e.alert = 1; e.react = 1 + Math.random(); e.lastSeen = V(10.7, FY, -43) }
}

// ------------------------------------------------------------------------------------- Part B: the helicopter
// Out the exit: the gunship from the house hangs over the bay, sweeping it with its light. Stay in its light and the
// door gun opens up; smoke blinds it.
function heli(ch) {
  const G = ch.G, S = ch.c2, w = G.world, P = G.player
  const H = makeHeli(); G.scene.add(H.g); S.objs.push(H.g); S.heli = H
  const rotor = A.rotor(); rotor.set(0); S.loops.push(rotor)
  const wash = A.hum('heli-close', .7, 1.5); wash.set(0); S.loops.push(wash)
  let t = 0, fireT = 0, warned = false, voss = false
  const home = V(-2, 15, -64)
  w.update.push(dt => {
    if (S.dead) return
    t += dt
    H.g.position.set(home.x + Math.sin(t * .23) * 9, home.y + Math.sin(t * .7) * .5 + Math.max(0, 10 - t * 4), home.z + Math.cos(t * .17) * 5)
    const to = P.pos.clone().sub(H.g.position); H.g.rotation.set(.06, Math.atan2(to.x, to.z) + Math.PI / 2 * .8, Math.sin(t * .5) * .05)
    H.spin(dt, t); H.aim(P.eye)
    const d = H.g.position.distanceTo(P.pos); rotor.set(Math.min(1, 26 / d)); wash.set(Math.max(0, Math.min(1, (40 - d) / 25)))
    H.firing = fireT > 0; fireT -= dt
  })
  const SL = searchlight(G, {
    src: () => H.lampWorld(), power: 1200, dist: 70, angle: .13, len: 26, r: 3.4,
    sweep: tt => V(Math.sin(tt * .45) * 10, 0, -62 + Math.sin(tt * .31) * 9),
    onLit: (s, dt) => {
      if (s.lit > .6 && !s.hunting) {
        s.hunting = true; G.alertNear(P.pos, 30)
        if (!warned) { warned = true; later(G, .4, () => ch.line('DR VARGA: The helicopter\'s light! Use smoke, it can\'t see through smoke!', 'v2-varga9', 4)) }
        if (!voss) { voss = true; later(G, 4.8, () => ch.line('RADIO, HALBERD: He\'s moving with the doctor. Burn them both.', 'v2-voss2', 2.6)) }
      }
      if (s.hunting && !s.inside && s.lit <= 0) s.hunting = false
      // the door gun: a burst every couple of seconds while it has you
      if (s.hunting && s.inside && fireT < -1.2) {
        fireT = .9; A.heavyGun(H.g.position)
        const m = H.muzzleWorld()
        for (let i = 0; i < 4; i++) setTimeout(() => {
          if (G.state !== 'play' || S.dead) return
          const hit = Math.random() < .42 * (G.diff.acc / .3)
          const aim = P.eye.clone().add(V((Math.random() - .5) * (hit ? .4 : 3), -.4 + (Math.random() - .5) * (hit ? .3 : 1.4), (Math.random() - .5) * (hit ? .4 : 3)))
          G.fx.tracer(m, aim, true)
          if (hit) G.hurtPlayer(7, m); else { const dir = aim.clone().sub(m).normalize(), h = w.ray(m, dir, 90); if (h) G.fx.impact(m.clone().addScaledVector(dir, h.t), h.n, false) }
        }, i * 110)
      }
    },
  })
  S.light = SL
}

// ---------------------------------------------------------------------------------------- Part C: the chase
// The back of the ambulance, doors open, the road unspooling behind. Trucks come up out of the dark with
// contractors in the back; kill the drivers or wreck the trucks before they get alongside.
function prepRoad(ch, w, map, S) {
  map.spawn = { p: V(0, .9, 0), yaw: 0 }
  map.kit = { frag: 2, flash: 0, smoke: 0 }
  map.allies = []; map.enemies = []
  map.objectives = [{ text: 'Hold them off', cond: () => S.over }]
}
function chase(ch, map) {
  const G = ch.G, S = ch.c2, w = G.world, P = G.player, cam = ch.h.camera
  // the ambulance: you stand in the open back, facing the road you have left (+z)
  const amb = ambulance(); G.scene.add(amb.g); S.objs.push(amb.g); S.amb = amb
  // the hospital burning on the skyline behind you
  const hz = skyCard(); hz.scale.setScalar(2.2); hz.rotation.y = Math.PI; G.scene.add(hz); S.objs.push(hz)
  const inner = w.lamp(V(), 0xe8f4ff, 3, 5); const blue = w.lamp(V(), 0x3050ff, 0, 9)
  // a work lamp over the back doors throws light down the road, so you can see what is chasing you
  const rear = w.lamp(V(), 0xfff2e0, 160, 46, { spot: true, shadow: false }); rear.angle = .55; rear.target = V()
  const engine = A.hum('amb-engine', .55, 1); engine.set(1); S.loops.push(engine)
  const siren = A.hum('siren', .18, 2); siren.set(1); S.loops.push(siren)
  const lines = {}
  let t = 0, z = 0, speed = 17, sway = 0
  S.trucks = []
  const say = (at, text, dur, vo, o) => { if (t >= at && !lines[at]) { lines[at] = 1; ch.line(text, vo, dur, o) } }
  // where you can stand: a little give side to side and back to front inside the box
  const off = V(0, 0, 0)
  G.rail = (P, dt, want) => {
    off.x = Math.max(-.5, Math.min(.5, off.x + want.x * dt * .35)); off.z = Math.max(-.7, Math.min(1, off.z + want.z * dt * .35))
    P.pos.set(amb.g.position.x + off.x, amb.g.position.y + .78, amb.g.position.z + .8 + off.z)
    P.vel.set(0, 0, -speed)
  }
  P.yaw = Math.PI   // facing back down the road
  ch.fade(1)
  G.world.update.push(dt => {
    if (S.dead || G.state === 'pause') return
    t += dt
    ch.fade(Math.max(0, 1 - t / 1.2) + (S.endT ? ease((t - S.endT - 6) / 1.6) : 0))
    speed = S.endT ? Math.max(6, speed - dt * 2) : 17 + Math.sin(t * .3) * 1.5
    z -= speed * dt; sway = Math.sin(t * 1.3) * .12 + Math.sin(t * 3.1) * .03
    amb.g.position.set(sway * .6, Math.abs(Math.sin(t * 9)) * .012, z); amb.g.rotation.set(Math.sin(t * 7) * .004, sway * .05, sway * .02)
    amb.update(dt, t); hz.position.set(0, 34, z + 380)
    if (t > 100) for (const tr of S.trucks) tr.leaving = true   // they give up in the end
    inner.p.copy(amb.g.position).add(V(0, 2, .8)); rear.p.copy(amb.g.position).add(V(0, 2.9, 2.7)); rear.target.copy(amb.g.position).add(V(0, 0, 24)); blue.p.copy(amb.g.position).add(V(0, 3.2, -1)); blue.power = (t * 2.4 % 1) < .5 ? 18 : 0
    // the trucks come in waves
    if (!S.waves) S.waves = [[6, 1], [26, 1], [46, 2]]
    for (const wv of S.waves) if (!wv.done && t > wv[0]) { wv.done = true; for (let i = 0; i < wv[1]; i++) S.trucks.push(truck(ch, z + 70 + i * 22, i % 2 ? 2.2 : -2.2)) }
    for (const tr of S.trucks) tr.update(dt, z, speed)
    say(2.2, 'DR VARGA: Hold on! They\'re right behind us!', 2.4, 'v2-varga11')
    say(9.5, 'DR VARGA: Shoot the drivers! Take out the trucks!', 2.8, 'v2-varga12')
    say(28.5, 'DR VARGA: Another one! Coming up fast!', 2.4, 'v2-varga13')
    say(43, 'RADIO, HALBERD: All units: the ambulance. Do not let it reach the river.', 3.8, 'v2-voss3')
    const alive = S.trucks.filter(tr => !tr.dead).length
    if (!S.endT && t > 50 && S.waves.every(w => w.done) && alive === 0) {
      S.endT = t
      later(G, 1.5, () => ch.line('DR VARGA: We\'re clear... I think we\'re clear.', 'v2-varga14', 2.6))
      later(G, 5, () => ch.line('OVERWATCH: Let him run. Burn him on every channel. By morning, he\'s the traitor. Make him the story.', 'v2-ow1', 7.2, { vol: 1.1 }))
      later(G, 12.6, () => { S.over = true })
    }
  })
}
// the ambulance itself: a white box body with stripes, an open back, a lit interior with a stretcher and lockers
function ambulance() {
  const g = new T.Group()
  const white = new T.MeshStandardMaterial({ color: 0xd8dcd8, roughness: .5, metalness: .2 }), inner = new T.MeshStandardMaterial({ color: 0xb8c0bc, roughness: .7 })
  const stripe = new T.MeshStandardMaterial({ color: 0x1a7a3a, roughness: .5 }), red = new T.MeshStandardMaterial({ color: 0xc02020, roughness: .5 }), dark = new T.MeshStandardMaterial({ color: 0x15171a, roughness: .7 })
  const box = (mat, w, h, d, x, y, z, ry = 0) => { const ms = new T.Mesh(new T.BoxGeometry(w, h, d), mat); ms.position.set(x, y, z); ms.rotation.y = ry; ms.castShadow = ms.receiveShadow = true; g.add(ms); return ms }
  // the box: floor, two sides, roof, front bulkhead (the back is open, z +)
  box(inner, 2.2, .1, 3.8, 0, .7, .6); box(white, .08, 2.1, 3.8, -1.1, 1.75, .6); box(white, .08, 2.1, 3.8, 1.1, 1.75, .6); box(white, 2.28, .1, 3.9, 0, 2.82, .6); box(inner, 2.2, 2.1, .08, 0, 1.75, -1.3)
  for (const sd of [-1, 1]) { box(stripe, .02, .25, 3.82, sd * 1.15, 1.35, .6); box(red, .02, .1, 3.82, sd * 1.15, 1.62, .6) }
  box(white, 2.1, 1.5, 1.6, 0, 1.05, -2.1); box(dark, 1.9, .55, .05, 0, 1.55, -2.92)   // the cab and its windscreen (unseen)
  // inside: a stretcher on one side, lockers on the other, an oxygen bottle, a tube light in the roof
  box(dark, .6, .08, 1.9, -.65, 1.05, .6); box(new T.MeshStandardMaterial({ color: 0x3a5a7a, roughness: .8 }), .55, .1, 1.8, -.65, 1.12, .6)
  box(inner, .45, 1.6, 2, .85, 1.55, .3); box(new T.MeshStandardMaterial({ color: 0x2a6a4a, roughness: .4, metalness: .6 }), .14, .6, .14, .8, 1.05, 1.6)
  const tube = box(new T.MeshBasicMaterial({ color: new T.Color(2.4, 2.6, 2.6) }), .14, .03, 1.4, 0, 2.76, .4)
  // the back doors, swung wide
  for (const sd of [-1, 1]) { const d = box(white, 1.05, 2, .05, sd * 1.65, 1.75, 2.75, sd * -1.35); d.position.z = 2.85 }
  // light bar on the roof
  const lbA = box(new T.MeshBasicMaterial({ color: 0x1a2a80 }), .5, .12, .2, -.35, 2.95, -1.3), lbB = box(new T.MeshBasicMaterial({ color: 0x1a2a80 }), .5, .12, .2, .35, 2.95, -1.3)
  // red lamps on the back corners
  for (const sd of [-1, 1]) box(new T.MeshBasicMaterial({ color: new T.Color(5, .3, .2) }), .12, .3, .04, sd * 1.05, 2.4, 2.52)
  // wheels
  for (const [x, z] of [[-1.05, 1.6], [1.05, 1.6], [-1.05, -2.2], [1.05, -2.2]]) { const w = new T.Mesh(new T.CylinderGeometry(.42, .42, .3, 18).rotateZ(Math.PI / 2), dark); w.position.set(x, .42, z); g.add(w) }
  g.traverse(o => { if (o.isMesh) o.frustumCulled = false })
  return {
    g,
    update(dt, t) { const on = (t * 2.4 % 1) < .5; lbA.material.color.setRGB(on ? 1 : .08, on ? 1.4 : .1, on ? 8 : .5); lbB.material.color.setRGB(!on ? 1 : .08, !on ? 1.4 : .1, !on ? 8 : .5); tube.material.color.setScalar(Math.random() < .01 ? 1 : 2.5) },
  }
}
// a pursuit truck: pickup with a cab, a driver behind the windscreen and two contractors in the bed
function truck(ch, z0, lane) {
  const G = ch.G, w = G.world, P = G.player
  const g = new T.Group(); G.scene.add(g); ch.c2.objs.push(g)
  const paint = new T.MeshStandardMaterial({ color: 0x2c302c, roughness: .55, metalness: .45 }), dark = new T.MeshStandardMaterial({ color: 0x111214, roughness: .7 })
  const glass = new T.MeshStandardMaterial({ color: 0x0a0e10, roughness: .05, metalness: .9, transparent: true, opacity: .55 })
  const box = (mat, a, b, c, x, y, z) => { const ms = new T.Mesh(new T.BoxGeometry(a, b, c), mat); ms.position.set(x, y, z); ms.castShadow = true; g.add(ms); return ms }
  // the truck faces -z, chasing you: cab at the front (low z), bed behind
  box(paint, 2.1, .7, 5.4, 0, .95, 0); box(paint, 2, .9, 1.9, 0, 1.75, -1.1); box(glass, 1.8, .7, .05, 0, 1.85, -2.06)
  box(paint, 2.1, .5, .06, 0, 1.45, 2.7); for (const sd of [-1, 1]) box(paint, .06, .5, 3, sd * 1.03, 1.45, 1.2)
  box(dark, 2.12, .3, .3, 0, .7, -2.75)   // bull bar
  for (const [x, zz] of [[-1, -1.8], [1, -1.8], [-1, 1.6], [1, 1.6]]) { const wl = new T.Mesh(new T.CylinderGeometry(.45, .45, .32, 16).rotateZ(Math.PI / 2), dark); wl.position.set(x, .45, zz); g.add(wl) }
  const lamps = [-.75, .75].map(x => { const s = box(new T.MeshBasicMaterial({ color: new T.Color(6, 5.6, 4.8) }), .3, .16, .04, x, 1.15, -2.72); return s })
  const head = w.lamp(V(), 0xfff0d8, 120, 40, { spot: true, shadow: false }); head.angle = .5; head.target = V()
  const hg = glow(w, V(), 0xfff0d8, .9)
  // the driver, and the two shooters standing in the bed
  const driver = new Soldier(G, { p: V(), yaw: Math.PI, team: 'enemy', faction: 'halberd', look: 'scout' })
  driver.script = (dt, s) => { s.play('crouchIdle', .3) }
  const shooters = [-.5, .5].map((x, i) => {
    const s = spawn(G, { p: V(), yaw: Math.PI, faction: 'halberd', look: i ? 'officer' : 'rifleman', group: 9 })
    s.fireT = 1.5 + Math.random() * 2
    s.script = (dt, me) => {
      me.face(P.pos, dt, 6); me.play('aim', .25)
      me.fireT -= dt
      const d = me.g.position.distanceTo(P.pos)
      if (me.fireT <= 0 && d < 45 && !tr.dead) {
        if (me.burst <= 0) me.burst = 2 + (Math.random() * 3 | 0)
        me.burst--; me.fireT = me.burst > 0 ? .12 : G.diff.pause * (1 + Math.random())
        me.target = 'player'; me.seen = 1.4; me.shoot(G)
      }
    }
    return s
  })
  G.enemies.push(driver)
  const tr = {
    g, hp: 260, dead: false, z: z0, x: lane, vz: 0, crashT: 0,
    // a hit on the cab or the bed: the driver dies to a couple of rounds through the windscreen
    hit(o, d) {
      if (tr.dead) return null
      const bx = new T.Box3().setFromCenterAndSize(V(g.position.x, 1.2, g.position.z), V(2.2, 1.8, 5.6))
      const r = new T.Ray(o, d), p = r.intersectBox(bx, V()); return p ? { t: p.distanceTo(o), p } : null
    },
    damage(n, p) {
      if (tr.dead) return
      const cab = p && p.z < g.position.z - .4 && p.y > 1.4
      tr.hp -= cab ? n * 2.2 : n
      if (cab && !driver.dead && Math.random() < .4) driver.damage(200, true, P.pos)
      G.fx.impact(p || g.position, V(0, 0, 1), false)
      if (tr.hp <= 0 || driver.dead) tr.crash()
    },
    crash() {
      if (tr.dead) return; tr.dead = true; tr.crashT = 0
      if (!driver.dead) driver.damage(999, false, P.pos)
      for (const s of shooters) if (!s.dead) s.damage(999, false, P.pos)
      A.play('crash', { pos: g.position.clone(), vol: 2 }); G.boom(g.position.clone().add(V(0, 1, 0)), 900, 0xffa050)
      G.nades.cloud(g.position.clone().add(V(0, .8, 0)), { emit: .3, life: 6, tail: 3, rMax: 1.6, max: 3, color: 0x2a2826, o: .55, size: [1, 3], rise: .4 })
    },
    update(dt, az, speed) {
      if (tr.dead) {
        // it slews off the road and rolls to a stop as you pull away
        tr.crashT += dt; tr.vz = Math.max(0, tr.vz - dt * 9); tr.z -= tr.vz * dt; tr.x += Math.sign(tr.x || 1) * dt * 3 * Math.max(0, 1 - tr.crashT / 1.5)
        g.rotation.z = Math.min(1.5, tr.crashT * 1.8) * Math.sign(tr.x || 1); g.rotation.y = tr.crashT * .4
        g.position.set(tr.x, Math.min(.6, tr.crashT * .5), tr.z); head.power = 0; hg.visible = false; lamps.forEach(l => l.visible = false)
        if (az - tr.z < -160) g.visible = false
      } else {
        // closes from far behind to a few metres off your back doors, weaving (or drops back and gives up)
        tr.gap = tr.leaving ? tr.gap + dt * 9 : Math.max(9, (tr.gap ?? (tr.z - az)) - dt * 4.2)
        if (tr.gap > 150) { tr.dead = true; tr.crashT = 99; g.visible = false; driver.g.visible = false; shooters.forEach(s => s.g.visible = false) }
        tr.z = az + tr.gap; tr.vz = speed; tr.x = lane * .8 + Math.sin(G.time * .6 + z0) * 1.4
        g.position.set(tr.x, 0, tr.z); g.rotation.set(Math.sin(G.time * 5) * .01, Math.sin(G.time * .6 + z0) * .06, 0)
        head.p.set(tr.x, 1.2, tr.z - 3); head.target.set(tr.x, 0, tr.z - 30); hg.position.set(tr.x, 1.15, tr.z - 2.8)
      }
      if (!tr.dead && (driver.dead || shooters.every(s => s.dead))) tr.crash()
      g.updateMatrixWorld()
      driver.g.position.copy(V(-.45, .55, -1.1).applyMatrix4(g.matrixWorld)); driver.yaw = Math.PI + g.rotation.y; driver.g.rotation.y = driver.yaw
      shooters.forEach((s, i) => { if (!s.dead || tr.crashT < 3) { s.g.position.copy(V(i ? .55 : -.55, .95, 1.4).applyMatrix4(g.matrixWorld)) } })
    },
  }
  G.targets.push(tr)
  return tr
}

// -------------------------------------------------------------------------------------------------- the end
function end(ch) {
  const G = ch.G
  stop(ch); G.rail = null
  A.muffle(false); ch.fade(0); clearTimeout(ch.subT); $('sub').classList.remove('on')
  G.state = 'menu'
  ch.card('CHAPTER 2 COMPLETE', 'Critical Condition',
    `The ambulance makes the river. Behind it, Saint Brannoc's burns, and somewhere above it a voice Matthews knows from the radio is already writing his story for him.<br><br>He has the card. Everything his bodycam saw at the house is on it: the empty chair, the photographs, the helicopter with no flag. Now he needs someone who can read it, and who will still believe him.<br><br><small>Chapter 3: Dark Network. A city that has been told he is a traitor.</small>`,
    'Continue to Chapter 3', () => { ch.begin(ch.diff, 'night', 3) }, ['Back to menu', () => { ch.active = false; ch.h.toMenu() }])
}
