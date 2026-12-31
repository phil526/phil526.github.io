// CHAPTER 2: CRITICAL CONDITION. Two days after the house, Matthews wakes in Saint Brannoc's, a hospital the Vrana
// Brigade took a week ago. Dr Lena Varga has hidden him; she slips him a pistol. He gets his kit back from the
// records room in the dark, then Halberd's cleaners fast-rope in through the broken roof and the militia and the
// contractors tear into each other while he takes a rifle off one of them and opens the captain's safe for his
// bodycam card. Varga leads him down the back corridor to an ambulance under a helicopter's searchlight, and the
// chapter ends in the back of that ambulance, shooting at the trucks chasing it to the river.
//   Part A: the wards at night (map 'wards', time night)  ·  Part B: the basement, generator and morgue (map
//   'basement')  ·  Part C: the back corridor, the bay and the gatehouse (map 'hospital')  ·  Part D: the chase (map
//   'road', on rails)  ·  Part E: the river docks, the container yard, the warehouse and the boat (map 'docks')
import * as T from 'three'
import * as A from './audio.js'
import { SPECS } from './weapons.js'
import { Soldier } from './actors.js'
import { kitMats, table, locker, glow, cone, sandbags, graffiti, crate } from './kit.js'
import { buildTheatre, TH } from './theatre.js'
import { V, halberdCrate, crowTag, powerCut, spawn, follower, later, searchlight, makeRain } from './storykit.js'
import { makeHeli, skyCard } from './chapter.js'

const $ = id => document.getElementById(id)
const FY = 3.4
const ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k) }

export function begin(ch, diff) {
  ch.card('CHAPTER 2', 'Critical Condition',
    `The same night. Officer Matthews comes round on the table in Theatre Two at Saint Brannoc's, a hospital the Vrana Brigade took a week ago, with two bullet wounds just stitched shut and no idea who else came out alive.<br><br>Dr Lena Varga has kept him hidden. The Brigade's captain thinks he is a spy and is coming to ask him questions. Get your kit back, get your bodycam card back, and get out.<br><br><small>No team mates this time. If you go down, it is over.</small>`,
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
  if (opts.map === 'basement') prepBasement(ch, w, map, S)
  if (opts.map === 'docks') prepDocks(ch, w, map, S)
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

  // Theatre Two, where you wake: the clean room at the north end of the corridor
  buildTheatre(w)
  // past its doors the Brigade's field hospital: sandbagged windows, army stretchers on the floor, a red cross on a sheet
  sandbags(w, m, .95, 2.5, Math.PI / 2, 3, 3); sandbags(w, m, .95, -9.5, Math.PI / 2, 3, 2)
  const canvas_ = new T.MeshStandardMaterial({ color: 0x4a4f36, roughness: .95 }), pole = new T.MeshStandardMaterial({ color: 0x3a3a34, roughness: .6, metalness: .4 }), blanket = new T.MeshStandardMaterial({ color: 0x5b4a3a, roughness: 1 })
  const stretcher = (x, z, r, cover) => {
    const c = Math.cos(r), sn = Math.sin(r), at = (dx, dz) => [x + c * dx + sn * dz, z - sn * dx + c * dz]
    for (const s2 of [-.28, .28]) { const [px, pz] = at(s2, 0); w.box(pole, px, .1, pz, .04, .04, 2.2, { rot: r, collide: false }) }
    { const [px, pz] = at(0, 0); w.box(canvas_, px, .12, pz, .56, .02, 1.85, { rot: r, collide: false }) }
    for (const s2 of [-.8, .8]) { const [px, pz] = at(0, s2); w.box(pole, px, 0, pz, .6, .1, .04, { rot: r, collide: false }) }
    if (cover) { const [px, pz] = at(.02, .25); w.box(blanket, px, .14, pz, .58, .08, 1.2, { rot: r + .05, collide: false }) }
  }
  stretcher(-3, 1.3, .1, true); stretcher(-3.2, -2.4, -.15, false); stretcher(-.55, -5.2, .05, true); stretcher(-4.6, -7.8, 1.5, true)
  graffiti(w, (g, W, H) => { g.fillStyle = 'rgba(214,206,186,.96)'; g.fillRect(14, 30, W - 28, H - 60); g.fillStyle = 'rgba(160,20,16,.95)'; g.fillRect(W / 2 - 22, 58, 44, 140); g.fillRect(W / 2 - 70, 106, 140, 44); g.fillStyle = 'rgba(80,60,40,.25)'; for (let i = 0; i < 30; i++) g.fillRect(Math.random() * W, 30 + Math.random() * (H - 60), 8, 3) }, -1.12, 1.75, 4.2, Math.PI / 2, 1.3, 1.3)
  for (const [x, z] of [[-1.05, -3.4], [-5.9, -6.2]]) { w.box(canvas_, x, 0, z, .18, .36, .3, { collide: false }); w.box(pole, x, .36, z - .05, .1, .03, .04, { collide: false }) }   // jerrycans

  map.spawn = { p: V(-.35, 0, 9.3), yaw: -.04 }
  map.loadout = 'pistol'; map.ammo = { pistol: { ammo: 12, reserve: 24 } }; map.kit = { frag: 0, flash: 0, smoke: 0 }
  map.nv = false; map.torch = false; map.hp = 70; map.loot = true
  map.allies = [{ p: V(-.5, 0, 10.9), yaw: -Math.PI / 2, look: 'voss', faction: 'doctor' }]
  map.enemies = [
    // the captain and his runner: they come to the ward door in the opening, then walk the corridor
    { p: V(.1, 0, -14), yaw: 0, look: 'officer', group: 1, torch: true, patrol: [V(.1, 0, -10), V(-.2, 0, -27)] },
    { p: V(.7, 0, -15), yaw: 0, group: 1, torch: true, patrol: [V(.6, 0, -12), V(.5, 0, -28.5)] },
    { p: V(-3.8, 0, -7.2), yaw: Math.PI / 2, group: 1, idle: 'rest' },
    { p: V(-4.2, 0, -18.6), yaw: -Math.PI / 2, group: 1, idle: 'radio' },
    { p: V(-4.4, 0, -25.2), yaw: Math.PI * .6, group: 1, look: 'scout', torch: true },
    { p: V(-.9, 0, -33.6), yaw: Math.PI, group: 1 },
    { p: V(-4.6, 0, -12.6), yaw: Math.PI / 2, group: 1, crouch: true },
    { p: V(-3.2, 0, -28.4), yaw: Math.PI * .4, group: 1, idle: 'rest' },
    // the first floor, before the lights go
    { p: V(7.4, FY, -41), yaw: Math.PI / 2, group: 2, idle: 'rest' },
    { p: V(13.5, FY, -41.2), yaw: -Math.PI / 2, group: 2, idle: 'radio', look: 'officer' },
    { p: V(18, FY, -44.8), yaw: Math.PI * .7, group: 2 },
    { p: V(22.5, FY, -40.8), yaw: -Math.PI / 2, group: 2, look: 'scout', patrol: [V(22.5, FY, -40.8), V(16, FY, -41)] },
    { p: V(25, FY, -41.4), yaw: -Math.PI / 2, group: 2, rush: true },
    { p: V(3.4, FY, -46.2), yaw: Math.PI, group: 2, crouch: true },
    { p: V(18.4, FY, -46.6), yaw: Math.PI * .8, group: 2, look: 'scout' },
    // Halberd already holding the day room when you get there
    { p: V(32.6, FY, -46.4), yaw: -Math.PI * .6, group: 4, faction: 'halberd', crouch: true },
    { p: V(35.4, FY, -38.2), yaw: -Math.PI / 2, group: 4, faction: 'halberd', look: 'scout' },
    { p: V(38.5, FY, -44.2), yaw: -Math.PI / 2, group: 4, faction: 'halberd', crouch: true },
    { p: V(41.2, FY, -47.6), yaw: -Math.PI * .7, group: 4, faction: 'halberd', look: 'officer' },
    { p: V(44.4, FY, -41.6), yaw: -Math.PI / 2, group: 4, faction: 'halberd', rush: true },
    { p: V(30.8, FY, -37.4), yaw: -Math.PI * .4, group: 4, faction: 'halberd' },
    { p: V(43.4, FY, -47.4), yaw: -Math.PI * .6, group: 4, faction: 'halberd', crouch: true },
  ]
  map.objectives = [
    { text: 'Find your kit in the records room', reach: [-3.7, -31, -1.3, -28.4] },
    { text: 'Take the stairs up', reach: [-1.6, -42.4, 2.3, -39.3] },
    { text: 'Survive the crossfire', clear: [2, 3] },
    { text: 'Search a dead contractor', reach: [0, 0, 0, 0] },
    { text: 'Go through to the day room', reach: [26.5, -42.4, 29, -39] },
    { text: 'Clear the day room', clear: [4] },
    { text: "Open the captain's safe behind the nurses' counter", reach: [32, -49.2, 36.4, -47.75], y: FY },
    { text: 'Reach the east stairs', reach: [44.2, -43.4, 46.4, -40.2] },
  ]
}

function prepHospital(ch, w, map, S) {
  map.spawn = { p: V(-.7, 0, -15.5), yaw: 0 }
  // the way back to the lobby and the front door is barricaded: Part C only goes forward, out the back
  w.solid(-2.6, 0, -12.95, 1.2, 3.2, -12.6); w.solid(-9.2, 0, -8.25, 13.2, 3.6, -7.9)
  sandbags(w, kitMats(), -.7, -12.75, 0, 3, 3)
  // the back corridor is the Halberd team's firing line: beds tipped on their sides, crates and lockers dragged out
  // as barricades, staggered so there is a way through and something to fight from on both sides
  {
    const km = kitMats()
    const tipped = (x, z, wd) => {
      w.box(km.paintMetal, x, 0, z, wd, .95, .08)
      w.box(km.cloth, x, .08, z + .13, wd - .1, .8, .18, { collide: false })
      for (const sd of [-1, 1]) w.box(km.paintMetal, x + sd * (wd / 2 - .06), 0, z + .3, .04, .04, .55, { collide: false })
      w.solid(x - wd / 2, 0, z - .06, x + wd / 2, .95, z + .25)
    }
    tipped(.35, -19.6, 1.3); tipped(-1.6, -34.6, 1.3)
    crate(w, km, -1.9, 0, -25.2, 1, .1); crate(w, km, .5, 0, -40.6, 1, -.08)
    locker(w, km, .74, -30.6, Math.PI / 2, 2)
  }
  map.loot = true
  map.kit = { frag: 1, flash: 1, smoke: 2 }
  map.allies = [{ p: V(-.9, 0, -13.6), yaw: Math.PI, look: 'voss', faction: 'doctor' }]
  const H = (o) => ({ faction: 'halberd', ...o })
  map.enemies = [
    H({ p: V(-.8, 0, -31), yaw: 0, group: 1, patrol: [V(-.8, 0, -31), V(-.6, 0, -40)] }),
    H({ p: V(.2, 0, -42), yaw: 0, group: 1, crouch: true, look: 'scout' }),
    H({ p: V(-1.6, 0, -36.5), yaw: 0, group: 1, look: 'officer' }),
    H({ p: V(-1.5, 0, -21.4), yaw: 0, group: 1, crouch: true }),
    H({ p: V(-.2, 0, -26.6), yaw: 0, group: 1, look: 'scout' }),
    H({ p: V(.3, 0, -39), yaw: 0, group: 1, crouch: true }),
    // the bay: yaw 0 faces +z, back at the exit
    H({ p: V(-6.4, 0, -55.6), yaw: .3, group: 2, crouch: true }),
    H({ p: V(-10.5, 0, -63), yaw: .4, group: 2, look: 'scout' }),
    H({ p: V(9.6, 0, -66.4), yaw: -.4, group: 2, crouch: true }),
    H({ p: V(.8, 0, -68.6), yaw: 0, group: 2, patrol: [V(.8, 0, -68.6), V(-4, 0, -64)] }),
    H({ p: V(-2.6, 0, -75.4), yaw: .1, group: 2, rush: true }),
    H({ p: V(4.4, 0, -76.6), yaw: -.1, group: 2, look: 'officer' }),
    H({ p: V(-13, 0, -57.4), yaw: .5, group: 2, crouch: true }),
    H({ p: V(13.2, 0, -58.6), yaw: -.5, group: 2, look: 'scout' }),
    // the gatehouse by the back gate: they hold it until the bay falls, then fight for it
    H({ p: V(8.2, 0, -76.4), yaw: .2, group: 3, crouch: true }),
    H({ p: V(-6.4, 0, -77.8), yaw: 0, group: 3, crouch: true }),
    H({ p: V(1.6, 0, -78.6), yaw: 0, group: 3, look: 'officer' }),
    H({ p: V(12.4, 0, -73.8), yaw: -.4, group: 3, look: 'scout' }),
  ]
  // the gatehouse: a block hut inside the fence with its window lit, sandbags in front
  const m = kitMats(), hut = new T.MeshStandardMaterial({ color: 0x8e8a80, roughness: .85 })
  w.box(hut, 9.6, 0, -78, 2.6, 2.5, 2.6); w.box(m.concrete, 9.6, 2.5, -78, 3, .2, 3, { collide: false })
  w.box(new T.MeshStandardMaterial({ color: 0x2a2010, emissive: 0xffc890, emissiveIntensity: 1.6 }), 8.28, 1.1, -78, .02, .8, 1.4, { collide: false })
  w.lamp(V(7.6, 1.8, -78), 0xffc890, 5, 7)
  sandbags(w, m, 7.4, -75.6, .2, 3, 2); sandbags(w, m, -6.4, -76.4, 0, 3, 2)
  map.objectives = [
    { text: 'Follow the back corridor with Dr Varga', clear: [1] },
    { text: 'Go out through the exit', reach: [-2.4, -47.4, 1, -44.8] },
    { text: 'Clear the ambulance bay', clear: [2] },
    { text: 'Take the gatehouse', clear: [3] },
    { text: 'Hold the gate while Varga brings the ambulance', cond: () => S.gateDone },
    { text: 'Get in the back of the ambulance', reach: [-1.7, -74.6, 1.7, -71.6] },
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
    // the theatre staff: not soldiers, nobody's target; they live and die with this map
    S.staff = [['tanaka', V(-2.6, 0, 11.55), 'type', V(-2.5, 1.5, 12.3)], ['okoro', V(-.05, 0, 11.75), 'type', V(-.05, .9, 12.35)], ['ishii', V(-2.35, 0, 9.7), 'tablet', null]].map(([look, p, clip, face]) => {
      const n = new Soldier(G, { p, yaw: 0, team: 'ally', look, faction: 'doctor' }); n.workClip = clip; n.workFace = face; n.hp = 1e9; n.damage = () => { n.flinch = .3 }
      S.objs.push(n.g, n.flash); return n
    })
    G.world.update.push(dt => { if (G.state === 'play' || G.state === 'scene') for (const n of S.staff) n.update(dt, G) })
    // the eye adjusts: the white theatre is far brighter than the dark wards, so the exposure comes down inside it
    const exWards = map.env.exIn
    // and the white walls would bloom into milk, so the lamps only glow in here
    const bl = [map.env.bloom ?? .55, map.env.bloomT ?? 1.6]
    G.world.update.push(() => {
      const inT = G.player.pos.z > TH.Z0 + .3
      map.env.exIn = inT ? exWards * .62 : exWards
      G.pipe.bloom.strength = inT ? .14 : bl[0]; G.pipe.bloom.threshold = inT ? 3.2 : bl[1]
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
  if (opts.map === 'basement') basementStart(ch, map)
  if (opts.map === 'docks') docksStart(ch, map)
}

// ------------------------------------------------------------------------------------------------- objectives
export function objective(ch, key, i) {
  const G = ch.G, S = ch.c2, P = G.player, W = ch.h.W, w = G.world
  if (key === 'wards') {
    if (i === 0) {
      // your kit: vest, goggles, torch, a radio and a smoke grenade, and Varga's note
      S.kit.visible = false; S.geared = true; G.items?.add('kit')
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
      // the contractor's rifle (if you have not already taken one off a body), and what he had in his pouches
      const st = W.state.carbine
      if (W.lock === 'pistol') { W.lock = null; st.ammo = SPECS.carbine.mag; st.reserve = 60; W.switchTo('carbine') } else st.reserve = Math.max(st.reserve, 100)
      P.kit.frag = Math.max(P.kit.frag, 1); P.kit.flash = Math.max(P.kit.flash, 1); ch.h.ui.toast('Halberd kit: rifle magazines, a frag and a flashbang')
      A.play('cock', { vol: .5 })
      ch.line('MATTHEWS: Halberd. Same name that was on the crates in that courtyard.', 'v2-matt4', 3.8)
    }
    if (i === 6) {
      G.items?.add('card')
      // 0419: the door swings open on the card
      let k = 0; w.update.push(dt => { if (k < 1) { k = Math.min(1, k + dt * 1.6); S.safe.rotation.y = -ease(k) * 1.9 } })
      A.play('cock', { vol: .6, rate: .7 })
      later(G, .5, () => ch.line('MATTHEWS: Got it. Everything my camera saw is on this card.', 'v2-matt5', 3.4))
      later(G, 5.0, () => ch.line('DR VARGA (RADIO): Matthews! The east stairs, then the back corridor. I have an ambulance. Go!', 'v2-varga7', 4.7))
    }
  }
  if (key === 'hospital') {
    if (i === 1) heli(ch)
    if (i === 3) gateHold(ch)
    if (i === 4) ambulanceArrives(ch)
  }
  if (key === 'basement') basementObjective(ch, i)
  if (key === 'docks') docksObjective(ch, i)
}
export function done(ch, key) {
  const G = ch.G
  if (key === 'wards') { stop(ch); ch.h.startMap({ ...G.last, map: 'basement', loadTitle: 'Chapter 2 · Lower Ground' }); return true }
  if (key === 'basement') { stop(ch); ch.h.startMap({ ...G.last, map: 'hospital', loadTitle: 'Chapter 2 · Code Black' }); return true }
  if (key === 'docks') { end(ch); return true }
  if (key === 'hospital') {
    G.state = 'scene'; ch.h.ui.show('scene')
    ch.line('DR VARGA: The ambulance! Get in the back, I\'ll drive!', 'v2-varga10', 2.8)
    let t = 0; G.scn = { sat: 1, dark: 0, ko: 0, lid: 0, update: dt => { t += dt; ch.fade(ease(t / 1.6)); if (t > 2.6 && !G.scn.gone) { G.scn.gone = true; stop(ch); ch.h.startMap({ ...G.last, map: 'road', loadTitle: 'Chapter 2 · Out the back gate', keepFade: true }) } } }
    return true
  }
  if (key === 'road') { stop(ch); G.rail = null; ch.h.startMap({ ...G.last, map: 'docks', loadTitle: 'Chapter 2 · The River', keepFade: true }); return true }
  return false
}

// ----------------------------------------------------------------------------------------- Part A: the triage
// Lying in the bed: Varga talks you round, slips you a pistol, then the captain's torch comes down the corridor.
function triage(ch, map) {
  const G = ch.G, P = G.player, cam = ch.h.camera, W = ch.h.W, ui = ch.h.ui, S = ch.c2
  G.state = 'scene'; ui.show('scene'); W.rig.visible = false
  if (document.pointerLockElement) document.exitPointerLock()
  const varga = G.allies.find(a => a.faction === 'doctor'), capt = G.enemies[0], mate = G.enemies[1]
  const [anaes, scrub, nurse] = S.staff
  const head = TH.head.clone(), lampP = V(TH.table.x + .05, 2.3, TH.table.z + .25), door = TH.door.clone()
  let t = 0, st = 0
  // who is speaking when: their mouths move for the length of the line
  // times are on the speech clock (st); the picture runs on t, which holds twice (36.4 and 42.2) so the ChatGPT takes, which run longer, finish before the next beat
  const SAY = [
    [1.2, 6.9, varga, 'DR VARGA: Easy. Easy... don\'t sit up. We\'ve only just closed you up. Two bullets, and you\'re still here.', 'v2-varga1'],
    [8.4, 3.1, null, 'MATTHEWS: Where am I? ...Where\'s my team?', 'v2-matt1'],
    [11.6, 6.8, varga, 'DR VARGA: Saint Brannoc\'s. I\'m sorry... you were the only one they brought in alive.', 'v2-varga2'],
    [18.8, 3.0, nurse, 'NURSE: Pressure\'s holding, doctor. Ninety over sixty.', 'v2-nurse1'],
    [22.2, 7.9, varga, 'DR VARGA: This theatre is the last clean room in the building. They keep it running for their own wounded. Everything past those doors is theirs.', 'v2-varga15'],
    [30.2, 7.9, varga, 'DR VARGA: The Vrana Brigade took this hospital a week ago. Their captain thinks you\'re a spy... and he\'s coming to ask you questions.', 'v2-varga3'],
    [38.3, 6.9, varga, 'DR VARGA: Take this. It\'s all I could find. Your kit is in the records room, at the end of the corridor.', 'v2-varga4'],
    [45.3, 3.2, nurse, 'NURSE: Doctor... torches. In the corridor.', 'v2-nurse2'],
    [48.7, 3.2, varga, 'DR VARGA: Someone\'s coming. Stay down. Don\'t move.', 'v2-varga5'],
    [53.2, 4.6, capt, 'CAPTAIN: The prisoner wakes up tonight... or the doctor stops being useful.', 'v2-capt1'],
  ]
  const said = {}
  // the pistol she hands you, held out in her right hand while she tells you where your kit is
  const gun = new T.Group(), gm = new T.MeshStandardMaterial({ color: 0x1b1c1e, roughness: .4, metalness: .6 })
  const slide = new T.Mesh(new T.BoxGeometry(.03, .035, .2), gm); slide.position.set(0, .03, .02); gun.add(slide)
  const grip = new T.Mesh(new T.BoxGeometry(.028, .1, .045), gm); grip.position.set(0, -.03, -.06); grip.rotation.x = -.25; gun.add(grip)
  gun.visible = false; G.scene.add(gun); S.objs.push(gun)
  const hand = varga.root.getObjectByName('hand_r') || varga.head, hp = V()
  // Varga: by the table, then between the bed and the door, then out through the staff door at the back
  varga.script = (dt, s) => {
    if (t < 36.4) { s.face(head, dt, 3); s.play(t > 13 && t < 18 ? 'folded' : 'talk', .5) }
    else if (t < 42.2) { s.face(head, dt, 4); s.play('point', .4) }
    else {
      const goal = V(.45, 0, 8.7), to = goal.clone().sub(s.g.position); to.y = 0
      if (to.length() > .25) { s.face(goal, dt, 5); s.move(to.normalize(), 1.4, dt); s.play('patrol', .3) } else { s.face(door, dt, 4); s.play('stand', .4) }
    }
  }
  // the theatre staff at their work: the anaesthetist at the machine, the scrub nurse counting instruments, a nurse with the chart
  anaes.script = (dt, s) => { s.face(V(-2.5, 1.5, 12.3), dt, 3); s.play(t > 44 ? 'cower' : 'type', .5) }
  scrub.script = (dt, s) => { s.face(V(-.05, .9, 12.35), dt, 3); s.play(t > 44 ? 'yield' : 'type', .5) }
  nurse.script = (dt, s) => { s.face(t > 42 ? door : head, dt, 3); s.play(t > 44 ? 'cower' : 'tablet', .5) }
  const walker = (s, x, lag) => (dt) => {
    if (t < 40 + lag) { s.g.position.set(x, 0, -3.5 - lag * 1.2); s.play('idle'); return }
    const goal = t < 54.6 ? V(x * .4, 0, 5.35 - lag * 1.3) : V(x, 0, -17)
    const to = goal.clone().sub(s.g.position); to.y = 0
    if (to.length() > .3) { s.face(goal, dt, 5); s.move(to.normalize(), 1.25, dt); s.play('patrol', .3, false, .95) }
    else { s.face(TH.table, dt, 3); s.play('idle', .4) }
  }
  capt.script = walker(capt, .1, 0); mate.script = walker(mate, .75, .8)
  const look = lampP.clone()
  G.scn = {
    sat: .7, dark: 0, ko: .3, lid: 1, heart: .5, breath: .35, glare: .15,
    update: dt => {
      st += dt
      t = st < 36.4 ? st : st < 38 ? 36.4 : st < 43.8 ? st - 1.6 : st < 45.2 ? 42.2 : st - 3
      for (const [at, dur, who, text, vo] of SAY) {
        if (st >= at && !said[at]) { said[at] = 1; ch.line(text, vo, dur) }
        if (who && st >= at && st < at + dur - .2) who.talk = .1
      }
      // where the eyes go: the lamp, Varga, the nurse when she speaks, the gun in Varga's hand, the door when the torchlight comes
      hand.getWorldPosition(hp)
      const want = t < 4.6 ? lampP : (t > 18.6 && t < 21.8) || (t > 42.2 && t < 45.4) ? nurse.headP : t > 37.4 && t < 41.6 ? hp : t > 45.5 && t < 55 ? door.clone().lerp(capt.headP, t > 49 ? .7 : .2) : varga.headP
      look.lerp(want, Math.min(1, dt * 1.6))
      cam.position.copy(head).add(V(Math.sin(t * .4) * .01, Math.sin(t * 1.1) * .006, 0))
      cam.up.set(0, 1, 0); cam.lookAt(look); cam.rotateZ(-.1 + Math.sin(t * .3) * .03)
      P.pos.copy(map.spawn.p); P.yaw = map.spawn.yaw
      gun.visible = t > 37.2 && t < 42; if (gun.visible) { gun.position.copy(hp); gun.quaternion.copy(varga.g.quaternion); gun.rotateY(-.5) }
      // the eyelids: drag open under the lamp, sag shut twice, half shut while you play dead for the captain
      const blink = t < 3 ? 1 - ease(t / 3) * .8 : (t > 9.6 && t < 10.8) ? Math.sin((t - 9.6) / 1.2 * Math.PI) * .9 : (t > 26 && t < 27.2) ? Math.sin((t - 26) / 1.2 * Math.PI) * .8 : t > 46.6 && t < 54.8 ? .4 + Math.sin(t * 1.3) * .06 : .14 + Math.sin(t * 1.7) * .04
      G.scn.lid = Math.max(0, blink); G.scn.ko = Math.max(.14, .32 - t * .006); G.scn.sat = .7 + Math.min(.25, t * .01)
      G.scn.glare = t < 6 ? .18 : .06
      G.scn.dark = t > 45 && t < 56 ? .3 * Math.min(1, (t - 45) / 1.5, (56 - t) / 1.5) : 0
      ch.fade(Math.max(0, 1 - t / 2.5) + (t > 57.6 ? ease((t - 57.6) / .8) : 0))
      if (t > 58.5 && !G.scn.done) {
        G.scn.done = true
        // she slips out through the staff door to find a way out; the patrol carries on down the corridor; the gun is in your hand
        varga.g.visible = false; varga.script = () => { }; G.allies.splice(G.allies.indexOf(varga), 1)
        capt.script = null; mate.script = null; capt.pi = 1; mate.pi = 1
        for (const n of S.staff) n.script = staffWork(G, n)
        cam.up.set(0, 1, 0); P.pitch = -.05; G.scn = null; G.state = 'play'; W.rig.visible = true
        ui.show('hud'); ui.objective(G.map.objectives[0].text); ch.fade(0)
        const c = document.querySelector('canvas'); if (!('ontouchstart' in window) && c?.requestPointerLock) try { c.requestPointerLock() } catch (e) { }
      }
    },
  }
}
// the nurses after the scene: back to work, and down on the floor with their hands over their heads once shooting starts
function staffWork(G, n) {
  const work = n.workClip, at = n.g.position.clone(), face = n.workFace
  return (dt, s) => {
    const danger = G.contact || G.enemies.some(e => !e.dead && e.alert && e.g.position.distanceTo(at) < 24)
    if (face) s.face(face, dt, 3)
    s.play(danger ? 'cower' : work, .5)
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
function heli(ch, o = {}) {
  const G = ch.G, S = ch.c2, w = G.world, P = G.player
  const H = makeHeli(); G.scene.add(H.g); S.objs.push(H.g); S.heli = H
  const rotor = A.rotor(); rotor.set(0); S.loops.push(rotor)
  const wash = A.hum('heli-close', .7, 1.5); wash.set(0); S.loops.push(wash)
  let t = 0, fireT = 0, warned = false, voss = false
  const home = o.home || V(-2, 15, -64), sw = o.sweep || [0, -62, 10, 9]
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
    sweep: tt => V(sw[0] + Math.sin(tt * .45) * sw[2], 0, sw[1] + Math.sin(tt * .31) * sw[3]),
    onLit: (s, dt) => {
      if (s.lit > .6 && !s.hunting) {
        s.hunting = true; G.alertNear(P.pos, 30)
        if (!warned) { warned = true; later(G, .4, () => ch.line('DR VARGA: The helicopter\'s light! Use smoke, it can\'t see through smoke!', 'v2-varga9', 4)) }
        if (!voss && !o.quiet) { voss = true; later(G, 4.8, () => ch.line('RADIO, HALBERD: He\'s moving with the doctor. Burn them both.', 'v2-voss2', 2.6)) }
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
  return H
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
    ch.fade(Math.max(0, 1 - t / 1.2))
    speed = S.crashT ? Math.max(0, speed - dt * 30) : 17 + Math.sin(t * .3) * 1.5
    z -= speed * dt; sway = Math.sin(t * 1.3) * .12 + Math.sin(t * 3.1) * .03
    amb.g.position.set(sway * .6, Math.abs(Math.sin(t * 9)) * .012, z); amb.g.rotation.set(Math.sin(t * 7) * .004, sway * .05, sway * .02)
    amb.update(dt, t); hz.position.set(0, 34, z + 380)
    if (t > 165) for (const tr of S.trucks) tr.leaving = true   // they give up in the end
    inner.p.copy(amb.g.position).add(V(0, 2, .8)); rear.p.copy(amb.g.position).add(V(0, 2.9, 2.7)); rear.target.copy(amb.g.position).add(V(0, 0, 24)); blue.p.copy(amb.g.position).add(V(0, 3.2, -1)); blue.power = (t * 2.4 % 1) < .5 ? 18 : 0
    // the trucks come in waves
    if (!S.waves) S.waves = [[6, 1], [26, 1], [46, 2], [72, 1], [92, 2], [114, 2]]
    for (const wv of S.waves) if (!wv.done && t > wv[0]) { wv.done = true; for (let i = 0; i < wv[1]; i++) S.trucks.push(truck(ch, z + 70 + i * 22, i % 2 ? 2.2 : -2.2)) }
    for (const tr of S.trucks) tr.update(dt, z, speed)
    say(2.2, 'DR VARGA: Hold on! They\'re right behind us!', 2.4, 'v2-varga11')
    say(9.5, 'DR VARGA: Aim for the drivers! Stop those trucks!', 2.8, 'v2-varga12')
    say(28.5, 'DR VARGA: Another one! Coming up fast!', 2.4, 'v2-varga13')
    say(43, 'RADIO, HALBERD: All units: the ambulance. Do not let it reach the river.', 3.8, 'v2-voss3')
    say(73.5, 'DR VARGA: Another one! Coming up fast!', 2.4, 'v2-varga13')
    say(80, 'MATTHEWS: How far to the river?', 2.4, 'v2-matt6')
    say(83, 'DR VARGA: Two kilometres! Keep them off us!', 2.6, 'v2-varga16')
    say(93.5, 'DR VARGA: Two of them! Both sides!', 2.4, 'v2-varga17')
    say(115.5, 'DR VARGA: Hold on! They\'re right behind us!', 2.4, 'v2-varga11')
    const alive = S.trucks.filter(tr => !tr.dead).length
    if (!S.endT && t > 120 && S.waves.every(w => w.done) && alive === 0) {
      S.endT = t
      later(G, 1.5, () => ch.line('DR VARGA: We\'re clear... I think we\'re clear.', 'v2-varga14', 2.6))
      later(G, 5, () => ch.line('OVERWATCH: Let him run. Burn him on every channel. By morning, he\'s the traitor. Make him the story.', 'v2-ow1', 7.2, { vol: 1.1 }))
      // the last truck was never chasing: it was waiting on the dock road. It rams the ambulance off the road
      later(G, 12.6, () => ch.line('DR VARGA: Lights ahead! They\'ve blocked the road! Hold on!', 'v2-varga18', 2.4))
      later(G, 15.4, () => { A.play('crash', { vol: 1.6 }); S.crashT = t })
      later(G, 16.4, () => { S.over = true })
    }
    if (S.crashT) { const k = t - S.crashT; amb.g.rotation.z = Math.min(.5, k * 1.4); ch.fade(Math.min(1, k * 1.3)) }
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

// ------------------------------------------------------------------------------- Part C: the gate and the ambulance
// The gatehouse falls; Varga runs for the ambulance while a Halberd lorry pulls up outside the gate and empties.
function gateHold(ch) {
  const G = ch.G, S = ch.c2, w = G.world, P = G.player
  const varga = G.allies.find(a => a.faction === 'doctor')
  ch.line('DR VARGA: The gate\'s ours! Keep them out of the bay, I\'ll bring the ambulance round!', 'v2-varga19', 3.6)
  if (varga) { varga.script = (dt, s) => { const goal = V(6.8, 0, -51.5), to = goal.clone().sub(s.g.position); to.y = 0; if (to.length() > .5) { s.face(goal, dt, 6); s.move(to.normalize(), 4.2, dt); s.play('jog', .25) } else s.g.visible = false } }
  // headlights swing in beyond the gate: the lorry
  const hl = w.lamp(V(1.4, 1.3, -86), 0xfff0d8, 0, 30, { spot: true, target: V(0, 0, -70) })
  let t = 0; w.update.push(dt => { if (S.dead) return; t += dt; hl.power = Math.min(60, t * 30) })
  later(G, 5.6, () => ch.line('MATTHEWS: Truck at the gate! More of them!', 'v2-matt7', 2.6))
  const pts = [V(-1.2, 0, -84.5), V(1.4, 0, -85), V(3, 0, -86), V(-2.8, 0, -85.8), V(0, 0, -87), V(2.2, 0, -88)]
  pts.forEach((p, i) => later(G, 3 + i * 1.3, () => {
    const s = spawn(G, { p, yaw: 0, faction: 'halberd', look: ['rifleman', 'scout', 'rifleman', 'officer', 'rifleman', 'scout'][i], group: 6 })
    s.alert = 1; s.react = .5 + Math.random() * .6; s.lastSeen = P.pos.clone()
  }))
  w.update.push(() => { if (t > 12 && !S.gateDone && G.enemies.filter(e => e.group === 6).length === pts.length && G.enemies.filter(e => e.group === 6).every(e => e.dead) && t > 24) S.gateDone = true })
}
function ambulanceArrives(ch) {
  const G = ch.G, S = ch.c2, w = G.world
  const amb = ambulance(); amb.g.position.set(0, 0, -76.6); G.scene.add(amb.g); S.objs.push(amb.g)
  let t = 0; w.update.push(dt => { if (S.dead) return; t += dt; amb.update(dt, t + 40) })
  const eng = A.hum('amb-engine', .45, 1); eng.set(1); S.loops.push(eng)
  ch.line('DR VARGA: Get in! Get in the back!', 'v2-varga20', 2.4)
}

// ------------------------------------------------------------------------------------ Part B: the lower ground
// Down the east stairs: the pharmacy, the plant rooms, the generator, the morgue where Varga hid, the service lift.
function prepBasement(ch, w, map, S) {
  const H = (o) => ({ faction: 'halberd', ...o })
  map.kit = { frag: 1, flash: 1, smoke: 1 }; map.loot = true
  map.allies = [{ p: V(-5.6, 0, -77.4), yaw: Math.PI / 2, look: 'voss', faction: 'doctor' }]
  map.enemies = [
    // the pharmacy: Brigade looters filling bags by the emergency lamps (yaw 0 faces +z, back towards you)
    { p: V(-3.9, 0, -5.2), yaw: Math.PI, group: 1, idle: 'rest' },
    { p: V(3.9, 0, -8), yaw: Math.PI / 2, group: 1 },
    { p: V(0, 0, -12.2), yaw: 0, group: 1, idle: 'radio', look: 'officer' },
    { p: V(-6.5, 0, -14.4), yaw: Math.PI * .8, group: 1, crouch: true },
    { p: V(6.4, 0, -11.6), yaw: Math.PI, group: 1, patrol: [V(6.4, 0, -11.6), V(6.4, 0, -2.6)] },
    // the plant rooms: Halberd with torches, hunting for the doctor
    H({ p: V(0, 0, -31), yaw: 0, group: 2, torch: true, patrol: [V(0, 0, -31), V(0, 0, -19)] }),
    H({ p: V(-3.6, 0, -24.4), yaw: Math.PI / 2, group: 2, crouch: true }),
    H({ p: V(-8.8, 0, -27.6), yaw: Math.PI * .7, group: 2, torch: true, look: 'scout' }),
    H({ p: V(3.8, 0, -35.4), yaw: -Math.PI / 2, group: 2, torch: true }),
    H({ p: V(7.2, 0, -38.8), yaw: -Math.PI * .7, group: 2, crouch: true }),
    H({ p: V(.6, 0, -40.6), yaw: 0, group: 2, look: 'officer' }),
    // the generator hall
    H({ p: V(-2, 0, -48.6), yaw: 0, group: 3, crouch: true }),
    H({ p: V(8.6, 0, -56.6), yaw: -Math.PI * .8, group: 3 }),
    H({ p: V(0, 0, -59.6), yaw: 0, group: 3, look: 'scout' }),
    H({ p: V(-8.4, 0, -57.4), yaw: Math.PI * .8, group: 3, crouch: true }),
    // the morgue, sweeping it drawer by drawer
    H({ p: V(-3, 0, -66.4), yaw: 0, group: 5, torch: true }),
    H({ p: V(3, 0, -70.4), yaw: -Math.PI / 2, group: 5, torch: true }),
    H({ p: V(-2.6, 0, -75.2), yaw: Math.PI / 2, group: 5, crouch: true }),
    H({ p: V(4.6, 0, -75.8), yaw: 0, group: 5, look: 'officer' }),
  ]
  map.objectives = [
    { text: 'Clear the pharmacy', clear: [1] },
    { text: 'Head down the plant corridor', reach: [-1.6, -20.5, 1.6, -16.4] },
    { text: 'Clear the plant rooms', clear: [2] },
    { text: 'Clear the generator hall', clear: [3] },
    { text: 'Restart the backup generator', reach: [-10.1, -48.2, -8.8, -44.8] },
    { text: 'Hold the hall until the lift has power', cond: () => S.genDone },
    { text: 'Clear the morgue', clear: [5] },
    { text: 'Find Dr Varga in the morgue', reach: [-7, -79, -3.6, -75.6] },
    { text: 'Take the service lift up with Varga', reach: [-1.5, -81.8, 1.5, -79.4] },
  ]
}
function basementStart(ch, map) {
  const G = ch.G, S = ch.c2
  const varga = G.allies.find(a => a.faction === 'doctor')
  // she is hiding behind the drawers until you find her
  varga.hp = 1e9; varga.damage = () => { varga.flinch = .3 }; varga.civ = true
  varga.script = (dt, s) => { s.play('cower', .4); s.face(V(-3, 0, -70), dt, 2) }
  later(G, 1.6, () => ch.line('DR VARGA (RADIO): Matthews... I\'m in the basement. They came down after me. I\'m hiding in the morgue.', 'v2-varga21', 5))
  later(G, 7.6, () => ch.line('DR VARGA (RADIO): The power cut locked the back corridor. The generator is past the plant rooms. The lift needs it.', 'v2-varga22', 5.2))
  later(G, 14.4, () => ch.line('MATTHEWS: Hold on. I\'m coming down.', 'v2-matt8', 2.2))
}
function basementObjective(ch, i) {
  const G = ch.G, S = ch.c2, w = G.world, P = G.player, map = G.map
  if (i === 0) ch.line('MATTHEWS: They were cleaning the place out. Morphine, antibiotics... anything they can sell.', 'v2-matt9', 4)
  if (i === 2) ch.line('RADIO, HALBERD: Team two, no contact in the plant rooms... Team two, respond.', 'v2-voss4', 3.8)
  if (i === 4) {
    // the handle comes down: the generators cough, catch and roar; every light in the basement comes on
    A.play('powerdown', { vol: 1, rate: .6 }); map.gen.on()
    const hum = A.hum('amb-engine', .38, 3); hum.set(1); S.loops.push(hum)
    later(G, 1.2, () => ch.line('MATTHEWS: Lights. Now everyone knows exactly where I am.', 'v2-matt10', 3))
    later(G, 4.9, () => ch.line('RADIO, HALBERD: Power\'s back on in the basement. He\'s at the generator. Move!', 'v2-voss5', 3.6))
    let t = 0
    const wave = (at, pts) => pts.forEach((p, k) => later(G, at + k * 1.1, () => {
      const s = spawn(G, { p, yaw: 0, faction: 'halberd', look: ['rifleman', 'scout', 'officer', 'rifleman'][k % 4], group: 4, torch: k % 2 === 0 })
      s.alert = 1; s.react = .6 + Math.random() * .6; s.lastSeen = P.pos.clone()
    }))
    wave(5, [V(15.6, 0, -55), V(14.4, 0, -54.6), V(16.2, 0, -55.4), V(13.4, 0, -55.2)])      // the east passage
    wave(22, [V(0, 0, -66), V(-2.4, 0, -67.6), V(2.6, 0, -68), V(0, 0, -70)])               // up from the morgue
    wave(34, [V(15.6, 0, -55), V(14.2, 0, -54.6), V(0, 0, -66.4)])
    w.update.push(dt => { if (S.genDone || S.dead) return; t += dt; if (t > 40 && G.enemies.filter(e => e.group === 4).length >= 11 && G.enemies.filter(e => e.group === 4).every(e => e.dead)) { S.genDone = true; ch.line('MATTHEWS: The lift should have power now.', 'v2-matt11', 2.6) } })
  }
  if (i === 6) ch.line('MATTHEWS: Dr Varga? It\'s Matthews. They\'re down.', 'v2-matt12', 2.8)
  if (i === 7) {
    const varga = G.allies.find(a => a.faction === 'doctor')
    follower(G, varga, { gap: 2.2 })
    ch.line('DR VARGA: Matthews... I thought they had you. The lift comes up in the back corridor. From there it\'s the ambulance.', 'v2-varga23', 5.2)
  }
}

// --------------------------------------------------------------------------------------- Part E: the river docks
// The ambulance is off the road at the dock gate. Varga is cut but walking; there is a boat at the end of the jetty.
function prepDocks(ch, w, map, S) {
  const H = (o) => ({ faction: 'halberd', ...o })
  map.kit = { frag: 2, flash: 1, smoke: 2 }; map.loot = true
  map.allies = [{ p: V(1.2, 0, 4.6), yaw: Math.PI, look: 'voss', faction: 'doctor' }]
  map.enemies = [
    // the dock gate: the Brigade's guards, woken by the crash
    { p: V(5.4, 0, -13.6), yaw: 0, group: 1, crouch: true },
    { p: V(-5.6, 0, -13.8), yaw: 0, group: 1, crouch: true },
    { p: V(1, 0, -17.4), yaw: 0, group: 1, look: 'officer' },
    { p: V(9.6, 0, -16.4), yaw: -.4, group: 1, look: 'scout' },
    { p: V(-2.2, 0, -21.6), yaw: 0, group: 1, rush: true },
    // the container yard: Halberd spread through the lanes, under the crane's light
    H({ p: V(-11.4, 0, -24.4), yaw: .3, group: 2 }),
    H({ p: V(11.2, 0, -27.4), yaw: -.3, group: 2, crouch: true }),
    H({ p: V(-4.4, 0, -36.6), yaw: 0, group: 2, crouch: true }),
    H({ p: V(4.6, 0, -42.4), yaw: 0, group: 2, look: 'scout' }),
    H({ p: V(-11, 0, -46.2), yaw: .2, group: 2, patrol: [V(-11, 0, -46.2), V(-11, 0, -27)] }),
    H({ p: V(11.4, 0, -47.6), yaw: -.2, group: 2, look: 'officer' }),
    H({ p: V(0, 0, -57), yaw: 0, group: 2, rush: true }),
    H({ p: V(-4.6, 0, -50.4), yaw: 0, group: 2, crouch: true }),
    // the warehouse
    H({ p: V(-6.6, 0, -68), yaw: 0, group: 3, crouch: true }),
    H({ p: V(6.6, 0, -70.4), yaw: 0, group: 3 }),
    H({ p: V(-2.8, 0, -76.6), yaw: 0, group: 3, look: 'scout' }),
    H({ p: V(3.4, 0, -79.6), yaw: .2, group: 3, crouch: true }),
    H({ p: V(-6.6, 0, -84.4), yaw: 0, group: 3 }),
    H({ p: V(6.6, 0, -85.4), yaw: 0, group: 3, look: 'officer' }),
  ]
  map.objectives = [
    { text: 'Get through the dock gate', clear: [1] },
    { text: 'Cross the container yard', clear: [2] },
    { text: 'Clear the warehouse', clear: [3] },
    { text: 'Get Varga to the jetty', reach: [-1.6, -103, 1.6, -100.4] },
    { text: 'Hold the jetty while Varga starts the boat', cond: () => S.boatReady },
    { text: 'Get on the boat', reach: [-1.5, -114, 1.5, -108] },
  ]
}
function docksStart(ch, map) {
  const G = ch.G, S = ch.c2, w = G.world
  const varga = G.allies.find(a => a.faction === 'doctor')
  follower(G, varga, { gap: 2.4 })
  // the ambulance, slewed into a bollard, its back doors burst open and its lights still going
  const amb = ambulance(), wr = map.wreck; amb.g.position.set(wr.x, .05, wr.z); amb.g.rotation.set(.03, wr.r, .07); G.scene.add(amb.g); S.objs.push(amb.g)
  let at = 0; w.update.push(dt => { if (S.dead) return; at += dt; amb.update(dt, at) })
  S.rain = makeRain(G.scene, G.fast ? 650 : 1400); S.objs.push(S.rain.obj)
  w.update.push(dt => { if (!S.rain || S.dead) return; const cam = ch.h.camera, inside = map.zone(cam.position); S.rain.obj.visible = !inside; if (!inside) S.rain.update(dt, cam) })
  ch.fade(1); let ft = 0; w.update.push(dt => { if (ft < 2) { ft += dt; ch.fade(Math.max(0, 1 - ft / 1.6)) } })
  later(G, 1.4, () => ch.line('MATTHEWS: Varga... Varga, are you hurt?', 'v2-matt13', 2.4))
  later(G, 4.2, () => ch.line('DR VARGA: Just cut. I\'m fine. There are boats on the quay past the warehouse. We can go by the river.', 'v2-varga24', 5))
  // the crane's searchlight sweeps the yard; let it hold you and the yard knows where you are
  searchlight(G, {
    src: () => map.craneLamp, power: 900, dist: 60, angle: .16, len: 20, r: 3.6,
    sweep: tt => V(Math.sin(tt * .35) * 13, 0, -38 + Math.sin(tt * .27) * 14),
    onLit: (s) => { if (s.lit > .7 && !s.hunting) { s.hunting = true; G.alertNear(G.player.pos, 34); ch.line('RADIO, HALBERD: Crane has him! Yard, east side!', 'v2-voss6', 2.6) } if (s.hunting && s.lit <= 0) s.hunting = false },
  })
}
function docksObjective(ch, i) {
  const G = ch.G, S = ch.c2, w = G.world, P = G.player, map = G.map
  if (i === 0) ch.line('DR VARGA: The containers... keep to the lanes, that light is on the crane.', 'v2-varga25', 3.6)
  if (i === 1) ch.line('RADIO, HALBERD: Yard team is down. Warehouse, he\'s coming to you. Kill the doctor too.', 'v2-voss7', 4)
  if (i === 2) ch.line('DR VARGA: There! The launch at the end of the jetty!', 'v2-varga26', 2.6)
  if (i === 3) {
    // Varga goes aboard and works on the engine; you hold the quay
    const varga = G.allies.find(a => a.faction === 'doctor')
    varga.script = (dt, s) => { const goal = V(0, 0, -111.6), to = goal.clone().sub(s.g.position); to.y = 0; if (to.length() > .4) { s.face(goal, dt, 6); s.move(to.normalize(), 3.6, dt); s.play('jog', .25) } else { s.face(V(map.boat.x, 0, map.boat.z), dt, 4); s.play('type', .4) } }
    ch.line('DR VARGA: Give me a minute with the engine! Don\'t let them reach the jetty!', 'v2-varga27', 3.4)
    later(G, 4.6, () => ch.line('MATTHEWS: Rotors. They brought the helicopter.', 'v2-matt14', 2.6))
    later(G, 3, () => { heli(ch, { home: V(-6, 18, -96), sweep: [0, -94, 12, 6], quiet: true }) })
    const pts = [[6, [V(-2, 0, -86), V(2.4, 0, -86.4), V(0, 0, -84.4)]], [18, [V(-19, 0, -94), V(-18, 0, -91.6), V(19, 0, -93.4)]], [30, [V(2, 0, -85.4), V(-2.6, 0, -85), V(18.4, 0, -91.4), V(-18.6, 0, -95)]]]
    let n = 0
    for (const [at, list] of pts) list.forEach((p, k) => { n++; later(G, at + k * 1, () => { const s = spawn(G, { p, yaw: 0, faction: 'halberd', look: ['rifleman', 'scout', 'officer'][k % 3], group: 4 }); s.alert = 1; s.react = .6 + Math.random() * .5; s.lastSeen = P.pos.clone() }) })
    let t = 0; w.update.push(dt => { if (S.boatReady || S.dead) return; t += dt
      if (t > 44 && G.enemies.filter(e => e.group === 4).length >= n && G.enemies.filter(e => e.group === 4).every(e => e.dead)) {
        S.boatReady = true; map.boat.lamp.power = 6
        const eng = A.hum('amb-engine', .4, 1.5); eng.set(1); S.loops.push(eng)
        ch.line('DR VARGA: It\'s running! Matthews, get on!', 'v2-varga28', 2.6)
      }
    })
  }
}

// -------------------------------------------------------------------------------------------------- the end
function end(ch) {
  const G = ch.G
  stop(ch); G.rail = null
  A.muffle(false); ch.fade(0); clearTimeout(ch.subT); $('sub').classList.remove('on')
  G.state = 'menu'
  ch.card('CHAPTER 2 COMPLETE', 'Critical Condition',
    `The launch slides out from the jetty into the dark, its lights off, Varga at the wheel. Behind them the docks are burning, and somewhere above it a voice Matthews knows from the radio is already writing his story for him.<br><br>He has the card. Everything his bodycam saw at the house is on it: the empty chair, the photographs, the helicopter with no flag. Now he needs someone who can read it, and who will still believe him.<br><br><small>Chapter 3: Dark Network. A city that has been told he is a traitor.</small>`,
    'Continue to Chapter 3', () => { ch.begin(ch.diff, 'night', 3) }, ['Back to menu', () => { ch.active = false; ch.h.toMenu() }])
}
