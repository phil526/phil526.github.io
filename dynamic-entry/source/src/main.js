// DYNAMIC ENTRY: a SWAT hostage-rescue bodycam shooter. Boot, the frame loop, the player, lights and the flow from
// the callout board to the debrief. (The engine started life as TAKE BACK's.)
import * as T from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { makePipeline } from './post.js'
import { I, poll, bindTouch, isXbox, clearAim } from './input.js'
import * as A from './audio.js'
import { Weapons, SPECS } from './weapons.js'
import { Soldier, ready as soldiersReady, staffReady } from './actors.js'
import { FX } from './fx.js'
import { World, autoDoors, dressFacades } from './kit.js'
import { matTime, matWet } from './mats.js'
import { MAPS } from './maps/index.js'
import { srReady } from './maps/srprops.js'
import { UI } from './ui.js'
import { Mission } from './mission.js'
import { buildCover } from './cover.js'
import { Nav } from './nav.js'
import { ROUTES } from './routes.js'
import { loadDev } from './dev.js'
import { Gore } from './gore.js'
import { openLoadout, applyLoadout, buildInventory, loadLoadout, setSpecs } from './loadout.js'
import { Throwables } from './throwables.js'
import { Breach } from './breach.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
const $ = id => document.getElementById(id)
const params = new URLSearchParams(location.search)
const DEBUG = params.has('debug')

// ------------------------------------------------------------------------------------------- renderer
const canvas = $('view')
const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap
renderer.outputColorSpace = T.LinearSRGBColorSpace
renderer.toneMapping = T.NoToneMapping
const scene = new T.Scene(), vmScene = new T.Scene()
const camera = new T.PerspectiveCamera(74, 16 / 9, .04, 600)
scene.add(camera)
const pmrem = new T.PMREMGenerator(renderer)
const roomEnv = pmrem.fromScene(new RoomEnvironment(), .04).texture
scene.environment = roomEnv; scene.environmentIntensity = .25
// the weapon gets a much blurrier copy, so its flat metal faces never mirror the room's light panels
vmScene.environment = pmrem.fromScene(new RoomEnvironment(), .5).texture; vmScene.environmentIntensity = .35
const pipe = makePipeline(renderer, scene, vmScene, camera)

const Q = { scale: 1, auto: true, quality: params.get('q') || localStorage.getItem('tb.q') || (isXbox || /iPad|iPhone|Android/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent)) ? 'low' : 'high') }
function resize() {
  const w = innerWidth, h = innerHeight
  const dpr = Math.min(devicePixelRatio || 1, Q.quality === 'high' ? 1.5 : 1) * Q.scale
  renderer.setPixelRatio(dpr); renderer.setSize(w, h, false)
  camera.aspect = w / h; camera.updateProjectionMatrix()
  pipe.setSize(Math.round(w * dpr), Math.round(h * dpr))
}
addEventListener('resize', resize)

// ------------------------------------------------------------------------------------------- lights
const hemi = new T.HemisphereLight(0x8090a0, 0x2a2620, .5); scene.add(hemi)
const sun = new T.DirectionalLight(0xffffff, 1); sun.castShadow = true
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03
Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 160 })
scene.add(sun, sun.target)
const pool = [], spots = []
for (let i = 0; i < 7; i++) { const l = new T.PointLight(0xffffff, 0, 10, 2); scene.add(l); pool.push(l) }
for (let i = 0; i < 3; i++) {
  const l = new T.SpotLight(0xffffff, 0, 30, .7, .6, 2); l.castShadow = i < 2; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -.0006; l.shadow.normalBias = .02
  scene.add(l, l.target); spots.push(l)
}
const torch = new T.SpotLight(0xfff6ea, 0, 45, .5, .8, 1.2);
// the torch's light pattern: a hot core, a softer body, a faint bright ring at the reflector's edge and a dim spill
{ const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128)
  for (const [t, v] of [[0, 1], [.15, .9], [.35, .55], [.55, .3], [.75, .12], [1, 0]]) g.addColorStop(t, `rgb(${v * 255 | 0},${v * 255 | 0},${v * 255 | 0})`)
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); torch.map = new T.CanvasTexture(c); torch.map.colorSpace = T.SRGBColorSpace } torch.castShadow = true; torch.shadow.mapSize.set(1024, 1024); torch.shadow.bias = -.0006; torch.shadow.normalBias = .035; torch.shadow.camera.near = .2   // normalBias: without it the torch's shadow speckled people's clothes like snow camo
scene.add(torch, torch.target)
const muzzleLight = new T.PointLight(0xffb060, 0, 9, 2); scene.add(muzzleLight)
// blasts get their own light; night vision has an infrared lamp that only the goggles see (it lifts the shadows)
const boomLight = new T.PointLight(0xffb060, 0, 22, 1.6); scene.add(boomLight)
const irLight = new T.PointLight(0xdfffe8, 0, 20, 1.2); scene.add(irLight)
// the weapon is lit by its own copies of the room's light
const vmHemi = new T.HemisphereLight(0x8090a0, 0x202020, .4), vmKey = new T.DirectionalLight(0xffffff, .6), vmTorch = new T.PointLight(0xffffff, 0, 2, 2), vmFlash = new T.PointLight(0xffb060, 0, 2, 2)
vmKey.position.set(.5, 1, .3); vmTorch.position.set(.06, -.02, -.85); vmFlash.position.set(0, 0, -.6)
const vmRoot = new T.Group(); vmScene.add(vmRoot)
// light thrown back off whatever the torch is hitting: it is what lets you read the rifle's metal in a dark room
const vmBounce = new T.PointLight(0xdfe6ff, 0, 3.5, 1.6); vmBounce.position.set(.1, .15, -1.7)
vmScene.add(vmHemi, vmKey); vmRoot.add(vmTorch, vmFlash, vmBounce)

// ------------------------------------------------------------------------------------------- game state
const G = {
  scene, camera, renderer, audio: A, fx: new FX(scene), world: null, map: null, enemies: [], allies: [], civs: [], trail: [],
  state: 'menu', time: 0, kills: 0, shots: 0, hits: 0, contact: false,
  dev: loadDev(), diff: null, settings: { hud: true, dot: true, stamp: false, sens: 1, padSens: 1, vol: .9, invert: false },
  player: { pos: V(), vel: V(), yaw: 0, pitch: 0, eye: V(), fwd: V(), hp: 100, dead: false, crouched: false, moving: false, torch: false, hurt: 0, regen: 0, deadT: 0, bob: 0, land: 0, stepT: 0 },
}
G.camera = camera; if (DEBUG) G.vmScene = vmScene
G.gore = new Gore(G, scene)
window.__tb = G; G.I = I; G.pipe = pipe; if (DEBUG) G.T = T; G.pause = () => pause()
const DIFF = {
  easy: { react: .9, pause: 1.1, acc: .28, dmg: 9, ally: .45, flank: 1, label: 'Easy' },
  normal: { react: .65, pause: .9, acc: .36, dmg: 12, ally: .38, flank: 1, label: 'Normal' },
  hard: { react: .45, pause: .7, acc: .45, dmg: 15, ally: .32, flank: 2, label: 'Hard' },
  veteran: { react: .3, pause: .55, acc: .56, dmg: 21, ally: .28, flank: 2, label: 'Veteran' },
}
const W = new Weapons(vmScene, renderer)
vmRoot.add(W.rig)
G.weapons = W
setSpecs(loadLoadout())
const ui = new UI(G, { start: o => G.mission.brief(o), resume, quit: toMenu, inv: openInv, retry: () => startMap(G.last), next: () => startMap(G.last), diff: k => { G.diff = DIFF[k] || DIFF.easy; if (G.last) G.last.diff = k } })
G.mission = G.chapter = new Mission(G, { startMap, toMenu, ui, camera, pipe, W })

try { Object.assign(G.settings, JSON.parse(localStorage.getItem('tb.settings') || '{}')) } catch (e) { }
G.saveSettings = () => { localStorage.setItem('tb.settings', JSON.stringify(G.settings)); applySettings() }
function applySettings() { I.sens = G.settings.sens; I.padSens = G.settings.padSens; I.invert = G.settings.invert; A.setVolume(G.settings.vol) }
applySettings()
G.setQuality = q => { Q.quality = q; localStorage.setItem('tb.q', q); Q.scale = 1; applyQuality(); resize() }
function applyQuality() {
  const hi = Q.quality === 'high'
  sun.shadow.mapSize.set(hi ? 2048 : 1024, hi ? 2048 : 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null }
  pipe.bloom.enabled = true
  pipe.ao.samples = hi ? 10 : 6
  W.scopeRT.setSize(hi ? 384 : 256, hi ? 384 : 256)
}
applyQuality()

// ------------------------------------------------------------------------------------------- maps
function clearMap() {
  for (const e of [...G.enemies, ...G.allies, ...G.civs]) e.dispose()
  G.enemies = []; G.allies = []; G.civs = []; G.gore.reset()
  if (G.world) { scene.remove(G.world.root); G.world.root.traverse(o => { if (o.geometry) o.geometry.dispose() }) }
  G.world = null
}
async function startMap(opts) {
  G.last = opts
  A.unlock(); clearAim()
  ui.loading(true, opts.loadTitle ?? MAPS[opts.map].title)
  G.scn = null; W.rig.visible = true
  if (!opts.keepFade) G.chapter.fade(0)
  await soldiersReady
  await staffReady()   // the hostages (civilian bodies on the soldiers' rig)
  await srReady()      // NVIDIA's furniture, so the map can place it as it builds
  await new Promise(r => setTimeout(r, 30))
  clearMap()
  const world = new World(scene); G.world = world
  const map = MAPS[opts.map].build(world, opts); G.map = map
  // a story chapter can re-dress the map before it is sealed: its own enemies, objectives, props and lighting
  G.factionWar = false; G.wound = null; G.rail = null; G.targets = []
  G.mission.prep(world, map, opts)
  if (!opts.scene) { autoDoors(world); G.facades = dressFacades(world) }
  world.finish()
  G.cover = buildCover(world); G.nav = new Nav(world); G.flankers = {}; G.nades.reset()
  G.breach.setup(world, map)
  G.diff = DIFF[opts.diff] || DIFF.easy
  // environment
  const e = map.env
  scene.background = new T.Color(e.fog)
  scene.fog = new T.FogExp2(e.fog, e.fogD)
  hemi.color.set(e.hemi[0]); hemi.groundColor.set(e.hemi[1]); hemi.intensity = e.hemi[2]
  sun.color.set(e.sun[0]); sun.intensity = e.sun[1]; G.sunDir = V(...e.sun[2]).normalize()
  scene.environmentIntensity = e.env ?? .25
  vmScene.environmentIntensity = (e.env ?? .25) * 1.1
  matWet.value = e.wet || 0
  pipe.bloom.strength = e.bloom ?? .55; pipe.bloom.threshold = e.bloomT ?? 1.6
  G.fx.setMotes(e.motes?.[0] ?? 0xffe8c8, e.motes?.[1] ?? .4)
  if (map.sky) scene.add(map.sky)
  // player
  const P = G.player
  P.pos.copy(map.spawn.p); P.yaw = map.spawn.yaw; P.pitch = 0; P.vel.set(0, 0, 0); P.hp = 100; P.dead = false; P.crouched = false; P.hurt = 0; P.deadT = 0; P.torch = !!map.night; P.blind = 0; P.nv = false; P.kit = { frag: 3, flash: 3, smoke: 2 }; P.nade = 'frag'; P.deaf = 0; P.ghost = 0; G.koK = 0; G.shock = null; P.throwT = 0; P.down = false; P.downs = 0; P.reviveK = 0; P.meleeT = 0; G.reviver = null; G.crateCall = false
  ui.down(false); ui.prompt('')
  W.torchOn = P.torch
  W.state.carbine.ammo = SPECS.carbine.mag; W.state.carbine.reserve = SPECS.carbine.reserve; W.state.shotgun.ammo = SPECS.shotgun.mag; W.state.shotgun.reserve = SPECS.shotgun.reserve
  W.cur = 'carbine'; W.c.g.visible = true; W.s.g.visible = false; W.next = null; W.t.reload = 0
  // a chapter can start you with less: no weapon at all, or only a pistol someone slipped you
  W.lock = map.loadout || null
  if (W.lock === 'shotgun') { W.cur = 'shotgun'; W.c.g.visible = false; W.s.g.visible = true }
  if (W.lock === 'none') W.rig.visible = false
  if (map.ammo) for (const k in map.ammo) Object.assign(W.state[k], map.ammo[k])
  if (map.kit) P.kit = { ...map.kit }
  P.nvOK = map.nv !== false; P.torchOK = map.torch !== false; if (map.torch === false) P.torch = false; W.torchOn = P.torch
  if (map.hp) P.hp = map.hp
  G.trail = [P.pos.clone()]
  if (!opts.scene) for (const s of map.enemies) G.enemies.push(new Soldier(G, { ...s, team: 'enemy' }))
  const fwd = V(Math.sin(P.yaw), 0, Math.cos(P.yaw))  // behind the player
  for (const a of map.allies || []) { const s = new Soldier(G, { ...a, team: 'ally' }); s.slot = 0; s.civ = true; G.allies.push(s) }
  for (let i = 0; i < (opts.scene ? 0 : opts.squad ?? 2); i++) {
    const a = new Soldier(G, { p: P.pos.clone().addScaledVector(fwd, 2 + i * 1.6).add(V((i ? 1 : -1) * .8, 0, 0)), yaw: P.yaw + Math.PI, team: 'ally', look: i % 2 ? 'scout' : 'rifleman' })
    a.slot = i; G.allies.push(a)
    for (let k = 0; k < 10; k++) G.trail.unshift(a.g.position.clone())
  }
  G.kills = 0; G.shots = 0; G.hits = 0; G.time = 0; G.contact = false
  G.obj = 0; G.objT = 0; G.actT = 0
  map.inside = !!map.startInside; G.inK = map.inside ? 1 : 0
  G.items = new Set()
  // the loadout screen: pick the guns' build, armour and grenade mix for this part (cut-scene maps skip it)
  if (!opts.scene && !(DEBUG && params.has('nolo'))) {   // ?debug&nolo skips it for the test scripts
    ui.loading(false); showCrumbs(false)
    const L = await openLoadout(G, ui, map, opts)
    if (G.map !== map) return            // another map was started meanwhile
    if (!L) { toMenu(); return }
    applyLoadout(G, W, map, L)
  } else { G.armour = null; G.armourName = ''; if (!opts.scene) applyLoadout(G, W, map, { rifle: 'std', side: 'std', armour: 'std', nades: 'issued' }) }
  A.ambience(map.amb || 'amb-night', .5)
  G.mission.onStart(map, opts)
  ui.loading(false); ui.show('hud'); ui.objective(map.objectives[0].text)
  G.state = 'play'
  if (!I.touch && !isXbox && canvas.requestPointerLock) try { canvas.requestPointerLock() } catch (e) { }
  resize()
}
function openInv() { if (G.state !== 'pause' && G.state !== 'play') return; if (G.state === 'play') pause(); buildInventory(G, W, ui); ui.show('inv') }
function nextMap() { const keys = Object.keys(MAPS).filter(k => !MAPS[k].hidden), i = keys.indexOf(G.last.map); startMap({ ...G.last, map: keys[(i + 1) % keys.length] }) }
function resume() { G.state = 'play'; ui.show('hud'); if (!I.touch && !isXbox) try { canvas.requestPointerLock() } catch (e) { } }
function toMenu() { clearAim(); G.chapter.quit(); G.state = 'menu'; clearMap(); A.stopAmbience(); A.body(0, 0); A.daze(0); ui.show('menu'); if (document.pointerLockElement) document.exitPointerLock() }
function pause() { if (G.state !== 'play') return; G.state = 'pause'; A.body(0, 0); ui.show('pause'); if (document.pointerLockElement) document.exitPointerLock() }
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && G.state === 'play' && !I.touch && !I.pad && !isXbox) pause() })
canvas.addEventListener('click', () => { if (G.state === 'play' && !document.pointerLockElement && !I.touch) try { canvas.requestPointerLock() } catch (e) { } })

// ------------------------------------------------------------------------------------------- hooks used by actors
G.onKill = (s, head) => {
  if (s.team === 'enemy') { G.kills++; if (Math.random() < .35) setTimeout(() => G.comms('any', 'down'), 400) }
}
G.alertNear = (p, r, who) => { if (!G.contact) setTimeout(() => G.comms('any', 'contact'), 500); G.contact = true; for (const e of G.enemies) if (!e.dead && e !== who && e.g.position.distanceTo(p) < r && !e.alert) { e.alert = 1; e.react = G.diff.react * (1 + Math.random()); e.lastSeen = G.player.pos.clone() } }
G.hurtPlayer = (n, from) => {
  const P = G.player; if (P.dead || DEBUG && params.has('god') || G.dev.god) return
  n *= G.dev.dmg * (G.armour?.dmg ?? 1)
  if (P.down) { P.downT -= n / 5; P.hurt = Math.min(1, P.hurt + .3); return }
  P.hp -= n; P.hurt = Math.min(1, P.hurt + .45 + n / 30); P.regen = 4.5
  P.jolt = (P.jolt || 0) + .5
  if (Math.random() < .5) A.voice('hurt')
  A.play('hit-me', { vol: .7, vary: .12 })
  if (P.hp <= 0) { P.hp = 0; if (!goDown()) { P.dead = true; P.deadT = 0; clearAim(); A.voice('die') } }
}
// going down: if a team mate is alive and this is not a story scene, you drop to the floor and they come for you.
// You can bleed out (30 s, less if you are hit again), and each time you go down you have a little less time.
function goDown() {
  const P = G.player
  if (G.state !== 'play' || G.scn || G.chapter.noRevive) return false
  const r = pickReviver(); if (!r) return false
  P.down = true; P.downT = Math.max(12, 30 - P.downs * 8); P.downs++; P.downA = 0; P.reviveK = 0; P.crouched = false
  G.reviver = r; r.rpath = null; r.medic = false
  W.rig.visible = false; A.voice('hurt')
  setTimeout(() => { if (P.down) G.comms(r.slot ? 'o' : 'r', 'mandown', true) }, 600)
  return true
}
function pickReviver() {
  const P = G.player; let best = null, bd = 1e9
  for (const a of G.allies) if (!a.dead && !a.script) { const d = a.g.position.distanceTo(P.pos); if (d < bd) { bd = d; best = a } }
  return best
}
G.getUp = a => {
  const P = G.player
  P.down = false; P.hp = 45; P.regen = 2.5; P.hurt = .4; P.reviveK = 0; G.reviver = null
  W.rig.visible = true; W.t.swap = .6
  G.comms(a.slot ? 'o' : 'r', 'revive', true)
}
G.boom = (p, power, color) => { boomLight.position.copy(p); boomLight.intensity = power / 30; boomLight.color.set(color) }
// a blast's shock ring on the lens, from where it went off (if it is in front of you)
G.shockAt = (p, a) => { const s = p.clone().project(camera); if (s.z > 1 || Math.abs(s.x) > 1.6 || Math.abs(s.y) > 1.6) s.set(0, 0, 0); G.shock = { x: s.x * .5 + .5, y: s.y * .5 + .5, t: 0, a } }
// keep this moment's picture for the flashbang's burnt-in after-image
G.grabGhost = () => { pipe.grab.grab = true }
G.nades = new Throwables(G, scene)
G.breach = new Breach(G)
// squad comms: a short call over the radio from a team mate (or you), with a subtitle; never two at once
const COMMS = {
  // Team Two on the police radio: Sergeant Reyes leads, Officer Kowalski; you call your own grenades out loud
  r: { name: 'REYES', contact: ['de-r-contact', 'Contact! Armed suspect, front!'], flankL: ['de-r-flankL', 'Suspect moving left!'], flankR: ['de-r-flankR', 'Suspect moving right!'], clear: ['de-r-clear', 'Room clear. Moving up.'], down: ['de-r-down', 'Suspect down.'], mandown: ['de-r-mandown', "Officer down! Hang on, I'm coming to you!"], revive: ['de-r-revive', "I've got you. You're okay. Back on your feet."], ammo: ['de-r-ammo', 'Spare mags here. Top up.'], secure: ['de-r-secure', 'Hostages secure. Moving on.'], exec: ['de-r-exec', "He's got a gun on a hostage! Take him down!"], lost: ['de-r-lost', 'Control, Team Two. We have a hostage down.'] },
  o: { name: 'KOWALSKI', contact: ['de-k-contact', 'Shots fired! Shots fired!'], flankL: ['de-k-flankL', "He's flanking left!"], flankR: ['de-k-flankR', "He's flanking right!"], reload: ['de-k-reload', 'Reloading! Cover me!'], clear: ['de-k-clear', "Clear! This room's clear."], down: ['de-k-down', "He's down."], mandown: ['de-k-mandown', "Officer down! I'm on him, cover me!"], revive: ['de-k-revive', "Stay with me... okay, you're patched up. Up you get!"] },
  m: { name: 'YOU', frag: ['de-y-frag', 'Grenade out!'], flash: ['de-y-flash', 'Flashbang out!'] },
  c: { name: 'CONTROL', start: ['de-c-start', "All units, 211 in progress, First Sterling Bank, Harbor Avenue. Team Two, you're cleared to go in."], end: ['de-c-end', 'Team Two, Control. Copy, building secure. Paramedics are moving in.'] },
}
G.commsT = 0
G.comms = (who, what, force) => {
  if (G.state !== 'play' || (!force && G.commsT > 0)) return false
  if (who === 'any') { const alive = ['r', 'o'].filter((k, i) => G.allies[i] && !G.allies[i].dead); if (!alive.length) return false; who = alive[Math.random() * alive.length | 0] }
  const c = COMMS[who]?.[what]; if (!c) return false
  if (who === 'r' || who === 'o') { const a = G.allies[who === 'r' ? 0 : 1]; if (!a || a.dead) return false }
  // your own shouts are in the room with you; the team and Control come over the radio
  if (who === 'm') A.play(c[0], { vol: 1.2, vary: 0 }); else A.ear(c[0], 1)
  G.chapter.sub(`${COMMS[who].name}: ${c[1]}`, Math.max(2.2, c[1].length / 14))
  G.commsT = Math.max(3.2, c[1].length / 14 + .6)
  return true
}
// enemy callouts: what the other side shouts to each other, as a short caption and a shout from where he stands
// (the shouts are wordless takes, so the words ride on the caption). One at a time, a few seconds apart.
const BARKS = {
  contact: ['Contact! Over there!', 'There he is!', 'I see him! Here!', 'Contact front!'],
  move: ['Moving!', 'Cover me, I\'m moving!', 'Changing position!', 'Keep his head down!'],
  push: ['He\'s gone quiet. Push up!', 'Move up, move up!', 'Close in on him!'],
  flank: ['Going round the side!', 'I\'ll get behind him!', 'Flanking!'],
  reload: ['Reloading!', 'Changing mag!', 'Cover me, reloading!'],
  mandown: ['Man down!', 'We lost one!', 'He got Sasha!', 'Man down, man down!'],
  lost: ['Where did he go?', 'Lost him!', 'Anyone see him?'],
  grenade: ['Grenade!', 'Grenade! Get back!', 'Get down!'],
}
const loud = { contact: 1, flank: 1, mandown: 1, grenade: 1, push: 1 }
G.barkT = 0; G.barkLast = {}
G.bark = (e, kind, force) => {
  if (G.state !== 'play' || G.scn || !e || e.team !== 'enemy') return
  const now = G.time, d = e.g.position.distanceTo(G.player.pos)
  if (d > 38 || (!force && (now < G.barkT || now < (G.barkLast[kind] || 0)))) return
  G.barkT = now + 2.6; G.barkLast[kind] = now + 7
  const list = BARKS[kind]; if (!list) return
  const who = 'SUSPECT'
  ui.bark(`${who}: ${list[Math.random() * list.length | 0]}`, d)
  if (loud[kind]) A.voice('shout', e.g.position)
}
G.onFlank = e => {
  const P = G.player, to = e.g.position.clone().sub(P.pos), side = P.fwd.x * to.z - P.fwd.z * to.x
  G.comms('any', side > 0 ? 'flankR' : 'flankL', true)
}
G.trailPoint = dist => {
  // walk back along the player's path by dist metres
  const t = G.trail; let acc = 0
  for (let i = t.length - 1; i > 0; i--) { const d = t[i].distanceTo(t[i - 1]); if (acc + d >= dist) return t[i].clone().lerp(t[i - 1], (dist - acc) / d); acc += d }
  return t[0].clone()
}

// ------------------------------------------------------------------------------------------- player
const tmpV = V(), tmpQ = new T.Quaternion()
function updatePlayer(dt) {
  const P = G.player, w = G.world
  if (P.down) {
    // on the floor: you can look about a little while your team mate gets to you
    P.downA = Math.min(1, (P.downA || 0) + dt / .8); const e = 1 - Math.pow(1 - P.downA, 3)
    P.downT -= dt
    if (!G.reviver || G.reviver.dead) { G.reviver = pickReviver(); if (G.reviver) G.reviver.rpath = null }
    if (P.downT <= 0 || !G.reviver) { P.down = false; P.dead = true; P.deadT = 1.1; clearAim(); ui.down(false); A.voice('die'); return }
    ui.down(true, P.downT, P.reviveK > 0 ? null : (G.reviver.slot ? 'KOWALSKI' : 'REYES'))
    if (P.reviveK > 0) $('downT').textContent = `Being patched up · ${Math.round(P.reviveK * 100)}%`
    P.yaw -= I.look.x * .5; P.pitch = Math.max(-.7, Math.min(.6, P.pitch - I.look.y * .5))
    camera.position.set(P.pos.x, P.pos.y + 1.42 - e * 1.1 + Math.sin(G.time * 1.3) * .01, P.pos.z)
    camera.rotation.set(P.pitch * e + .1 * e, P.yaw, e * .42 + Math.sin(G.time * .9) * .02, 'YXZ')
    camera.updateMatrixWorld(); P.eye.copy(camera.position); camera.getWorldDirection(P.fwd)
    P.hurt = Math.max(.12, P.hurt - dt * .9)
    return
  }
  ui.down(false)
  if (P.dead) {
    // the camera slumps to the ground and tips over
    P.deadT += dt
    if (P.deadT > 3.2 && G.state === 'play') { G.state = 'dead'; ui.show('dead'); if (document.pointerLockElement) document.exitPointerLock() }
    const k = Math.min(1, P.deadT / 1.1), e = 1 - Math.pow(1 - k, 3)
    camera.position.set(P.pos.x, P.pos.y + 1.45 - e * 1.25, P.pos.z)
    camera.rotation.set(P.pitch * (1 - e) - e * .25, P.yaw, e * 1.25, 'YXZ')
    return
  }
  // look
  P.yaw -= I.look.x; P.pitch = Math.max(-1.35, Math.min(1.3, P.pitch - I.look.y))
  if (I.pressed.has('crouch')) P.crouched = !P.crouched
  const sprint = I.sprint && I.move.y < -.3 && !I.aim && !I.fire   // pulling the trigger drops a sprint to a walk so you can shoot on the move
  if (sprint) P.crouched = false
  const speed = (P.crouched ? 1.7 : sprint ? 5.6 : I.aim ? 2.2 : 3.4) * (G.dev.speed || 1) * (G.armour?.speed ?? 1)
  const f = V(-Math.sin(P.yaw), 0, -Math.cos(P.yaw)), r = V(Math.cos(P.yaw), 0, -Math.sin(P.yaw))
  const want = f.multiplyScalar(-I.move.y).add(r.multiplyScalar(I.move.x)).multiplyScalar(speed)
  P.vel.lerp(want, Math.min(1, dt * (want.lengthSq() > .01 ? 9 : 12)))
  const old = P.pos.clone()
  let moved
  if (G.rail) {
    // riding a vehicle: it carries you, you only look and shoot (a little give for leaning in the doorway)
    G.rail(P, dt, want); moved = 0
  } else {
    P.pos.addScaledVector(P.vel, dt)
    w.collide(P.pos, .34, P.crouched ? 1.1 : 1.75, .45)
    const gy = w.ground(P.pos.x, P.pos.z, P.pos.y + .05, .5)
    if (gy < P.pos.y - .05) { P.vy = (P.vy || 0) - 18 * dt; P.pos.y = Math.max(gy, P.pos.y + P.vy * dt) } else { if ((P.vy || 0) < -4) P.land = .25; P.vy = 0; P.pos.y += (gy - P.pos.y) * Math.min(1, dt * 18) }
    moved = P.pos.distanceTo(old) / Math.max(dt, 1e-4)
  }
  P.moving = moved > .5; P.speed = moved
  // footsteps
  P.stepT -= dt * moved * (sprint ? .62 : .55)
  if (P.stepT <= 0 && P.moving) { P.stepT = 1; A.step(G.map.inside, sprint ? .16 : P.crouched ? .05 : .1) }
  // chest camera: low, bobbing with the stride, rolling a little, jolted by hits and landings
  P.bob += dt * moved * 1.9
  const h = (P.crouched ? 1.0 : 1.42)
  P.camH = (P.camH ?? h) + (h - (P.camH ?? h)) * Math.min(1, dt * 8)
  const mv = Math.min(1, moved / 4)
  P.jolt = Math.max(0, (P.jolt || 0) - dt * 2.5); P.land = Math.max(0, P.land - dt)
  const jx = (Math.random() - .5) * P.jolt * .06, jy = (Math.random() - .5) * P.jolt * .06
  camera.position.set(P.pos.x, P.pos.y + P.camH + Math.abs(Math.sin(P.bob)) * .045 * mv - P.land * .2, P.pos.z)
  camera.rotation.set(P.pitch + Math.sin(P.bob * 2) * .008 * mv + jy + W.kickRot.x * .35, P.yaw + Math.sin(P.bob) * .01 * mv + jx, Math.sin(P.bob) * .018 * mv + I.move.x * -.02 * mv, 'YXZ')
  camera.updateMatrixWorld()
  P.eye.copy(camera.position); camera.getWorldDirection(P.fwd)
  // trail for the squad
  const last = G.trail[G.trail.length - 1]
  if (last.distanceTo(P.pos) > .5) { G.trail.push(P.pos.clone()); if (G.trail.length > 200) G.trail.shift() }
  // health comes back slowly when out of fire
  P.regen -= dt; if (P.regen <= 0 && P.hp < 100) P.hp = Math.min(100, P.hp + dt * 9)
  P.hurt = Math.max(0, P.hurt - dt * .9)
  // inside or out (for footsteps, reverb and exposure)
  if (G.map.zone) G.map.inside = G.map.zone(P.pos)
  // maps that go underground (fade) let the daylight die away below, leaving the lamps
  if (G.map.fade) {
    const e = G.map.env, k = G.inK = G.inK + ((G.map.inside ? 1 : 0) - G.inK) * Math.min(1, dt * 1.5)
    hemi.intensity = e.hemi[2] * (1 - (G.map.fadeK ?? .8) * k); sun.intensity = e.sun[1] * (1 - .9 * k); scene.environmentIntensity = (e.env ?? .25) * (1 - .7 * k); vmScene.environmentIntensity = Math.max(.22, (e.env ?? .25) * (1.1 - .75 * k))
  }
}
// melee: kick the door in front of you, or drive the rifle butt into whoever is within arm's reach, or smash the glass
function melee() {
  const P = G.player
  P.meleeT = .62; G.actT = G.time
  if (G.breach.kick(P)) { W.melee('kick'); P.jolt = (P.jolt || 0) + .6; return }
  W.melee('butt')
  let best = null, bd = 2
  for (const e of G.enemies) {
    if (e.dead || Math.abs(e.g.position.y - P.pos.y) > 1) continue
    const to = V(e.g.position.x - P.pos.x, 0, e.g.position.z - P.pos.z), d = to.length(); if (d > bd) continue
    const f = V(P.fwd.x, 0, P.fwd.z).normalize(); if (to.normalize().dot(f) < .55) continue
    if (!G.world.clear(P.eye, e.chestP)) continue
    bd = d; best = e
  }
  if (best) {
    setTimeout(() => {
      if (best.dead || G.state !== 'play') return
      best.damage(G.dev.oneshot ? 999 : 160, false, P.pos, { p: best.chestP.clone().addScaledVector(P.fwd, -.17), dir: P.fwd.clone(), weapon: 'melee' }); best.flinch = .6; G.hits++; ui.hitmark(false)
      A.play('butt', { pos: best.chestP, vol: 1.3, vary: .08 }); P.jolt = (P.jolt || 0) + .5
      if (G.gore.level === 'off') A.impact(best.chestP, true)
    }, 120)
    return
  }
  setTimeout(() => { if (G.breach.shootGlass(camera.position.clone(), P.fwd.clone(), 1.6)) P.jolt = (P.jolt || 0) + .3 }, 120)
}
function pellet(P, s, spread, mz, k) {
  // pellets spread in a disc (not a box), a little denser in the middle
  const ang = Math.random() * 6.283, rad = (s.pellets ? Math.sqrt(Math.random()) : Math.random() * 1.2) * spread
  const d = P.fwd.clone().add(V(Math.cos(ang) * rad, Math.sin(ang) * rad, (Math.random() - .5) * rad * .5)).normalize()
  const o = camera.position.clone()
  const wh = G.world.ray(o, d, 300)
  let best = wh ? wh.t : 300, who = null, head = false, part = null, flesh = null
  for (const e of [...G.enemies, ...G.allies, ...G.civs]) { const h = e.hit(o, d); if (h && h.t < best) { best = h.t; who = e; head = h.head; part = h.bone; flesh = h.pt } }
  let veh = null
  for (const tg of G.targets) { const h = tg.hit(o, d); if (h && h.t < best) { best = h.t; who = null; veh = tg } }
  if (veh) { veh.damage(s.dmg, o.clone().addScaledVector(d, best)); G.hits++; ui.hitmark(false) }
  const end = o.clone().addScaledVector(d, best)
  // rounds cracking past an enemy keep his head down
  for (const e of G.enemies) {
    if (e.dead || e === who) continue
    const v = e.chestP.clone().sub(o), t = Math.max(0, Math.min(best + 1, v.dot(d)))
    if (v.sub(d.clone().multiplyScalar(t)).length() < 1.6) e.suppress = Math.min(3, (e.suppress || 0) + (s.pellets ? .25 : .7))
  }
  if (Math.random() < (s.pellets ? .25 : .5)) G.fx.tracer(mz, end, false)
  if (who) {
    if (who.team === 'civ') { G.mission.civHit(who, s.dmg, head, { p: (flesh || end).clone(), dir: d.clone(), head, bone: part, weapon: W.cur === 'carbine' ? 'rifle' : 'shotgun', from: P.pos.clone() }) }
    else if (who.team === 'enemy') { if (who.gaveUp) G.mission.unlawful(who); who.damage(G.dev.oneshot ? 999 : s.dmg, head, P.pos, { p: (flesh || end).clone(), dir: d.clone(), head, bone: part, weapon: W.cur === 'carbine' ? 'rifle' : 'shotgun', from: P.pos.clone() }); G.hits++; ui.hitmark(head) }
    else G.gore.hit(who, { p: (flesh || end).clone(), dir: d.clone(), head, bone: part, weapon: 'rifle' })
    A.impact(end, true)
  } else if (wh) {
    G.fx.impact(end, wh.n)
  }
  // every pane the round passes through on the way breaks
  G.breach.shootGlass(o, d, best)
}
function shoot() {
  G.actT = G.time
  const P = G.player, s = W.spec
  G.shots++
  const ads = W.t.ads, spread = (s.spread * (1 - ads) + s.adsSpread * ads) * (P.moving ? 1.6 : 1) * (P.crouched ? .7 : 1)
  const mz = W.muzzleWorld(camera)
  // a shotgun shell throws a cone of pellets; each one is its own ray with its own hit
  const h0 = G.hits
  for (let k = 0; k < (s.pellets || 1); k++) pellet(P, s, spread, mz, k)
  if (G.hits > h0) G.hits = h0 + 1   // accuracy counts shells that hit, not pellets
  A.gunshot(s.sound, G.map.inside)
  A.casing()
  muzzleLight.position.copy(mz); muzzleLight.intensity = 25
  G.alertNear(P.pos, G.map.inside ? 22 : 38)
  pipe.u.flash.value = 1
}

// ------------------------------------------------------------------------------------------- lights pool
function updateLights(dt) {
  const P = G.player, w = G.world, t = G.time
  // nearest lamps get the real lights; others just glow
  const lamps = w.lamps
  const pts = lamps.filter(l => !l.spot && l.power > 0), sps = lamps.filter(l => l.spot)
  const score = l => l.p.distanceToSquared(P.pos) / (l.power + 1)
  pts.sort((a, b) => score(a) - score(b)); sps.sort((a, b) => score(a) - score(b))
  for (let i = 0; i < pool.length; i++) {
    const L = pool[i], l = pts[i]
    if (!l) { L.intensity = 0; continue }
    let fl = 1; if (l.flicker) { const n = Math.sin(t * 23 + l.phase) * Math.sin(t * 7.1 + l.phase * 2); fl = n > .55 - l.flicker * .5 ? .15 : 1; if (l.mesh) l.mesh.visible = fl > .5 }
    L.position.copy(l.p); L.color.copy(l.color); L.intensity = l.power * fl * l.on; L.distance = l.dist
  }
  for (let i = 0; i < spots.length; i++) {
    const L = spots[i], l = sps[i]
    if (!l) { L.intensity = 0; continue }
    L.position.copy(l.p); L.color.copy(l.color); L.intensity = l.power; L.distance = l.dist
    L.target.position.copy(l.target || l.p.clone().add(V(0, -5, 0))); L.angle = l.angle || (l.target ? .55 : .85); L.penumbra = .7
    L.castShadow = i < 2 && l.shadow !== false
  }
  // sun / moon follows the player so its shadows stay sharp nearby
  sun.position.copy(P.pos).addScaledVector(G.sunDir, 60); sun.target.position.copy(P.pos)
  // torch from the weapon light
  const tp = W.torchWorld(camera)
  // aim the light at what the crosshair is on (zeroed like a real weapon light), not parallel to the barrel below it
  { const hit = G.world.ray(camera.position, P.fwd, 25), dz = hit ? Math.max(1.5, hit.t) : 25
    torch.position.copy(tp); torch.target.position.copy(camera.position).addScaledVector(P.fwd, dz) }
  // up against a wall the camera's exposure would clamp the hot spot: dim the torch when the beam lands close
  // the torch backs off when something is close in front of it, like a bodycam's exposure would: a wall, or a person
  const wallHit = G.world.ray(camera.position, P.fwd, 3); let tNear = wallHit ? Math.max(0, wallHit.t) : 3, byActor = false
  for (const L of [G.enemies, G.civs, G.allies]) for (const a of L || []) { if (a.dead || !a.g) continue
    const dx = a.g.position.x - camera.position.x, dz = a.g.position.z - camera.position.z, d = Math.hypot(dx, dz)
    if (d < tNear && d > .1 && Math.abs(a.g.position.y + .9 - camera.position.y) < 1.6 && (dx * P.fwd.x + dz * P.fwd.z) / d > .9) { tNear = d; byActor = true } }
  // a person up close stays readable (a bodycam meters for faces), a wall right in front backs the light right off
  const nk = tNear < 3 ? Math.max(byActor ? .55 : .22, Math.pow(tNear / 3, byActor ? 1 : 1.5)) : 1
  G.torchK = (G.torchK ?? 1) + (nk - (G.torchK ?? 1)) * Math.min(1, dt * 8)
  if (!isFinite(G.torchK)) G.torchK = 1
  torch.intensity = P.torch && !P.dead ? 46 * G.torchK : 0; G.fx.torchOn = P.torch && !P.dead
  vmTorch.intensity = P.torch ? .035 : 0
  vmBounce.intensity = torch.intensity > 0 ? (.18 + 1.0 * Math.max(0, 1 - tNear / 3)) * (G.bounceK ?? 1) : 0
  // the beam you see in the air: torch axis in view space, strength with the torch (backs off near walls too)
  { const au = pipe.ao.mat.uniforms; au.beamDir.value.copy(P.fwd).transformDirection(camera.matrixWorldInverse)
    au.beam.value = torch.intensity / 46 * (G.map.inside ? .0105 : .004) * (G.beamK ?? 1)
    au.air.value.setRGB(.0006, .0007, .0009).multiplyScalar(G.airK ?? 1) }
  muzzleLight.intensity *= Math.exp(-dt * 40); vmFlash.intensity = muzzleLight.intensity * .08
  boomLight.intensity *= Math.exp(-dt * 9)

  irLight.position.copy(camera.position); irLight.intensity = P.nv && G.state === "play" ? 2.2 : 0
  // the weapon takes the room's light
  vmHemi.color.copy(hemi.color); vmHemi.groundColor.copy(hemi.groundColor); vmHemi.intensity = hemi.intensity * (G.map.inside ? .55 : .8) + .03
  vmKey.color.copy(sun.color); vmKey.intensity = (G.map.inside ? .12 : sun.intensity * .35)
  const near = pts[0]; if (near) { const d = near.p.distanceTo(P.pos); vmKey.intensity = Math.min(.3, vmKey.intensity + near.power / (1 + d * d) * .05); vmKey.color.lerp(near.color, Math.min(1, near.power / (1 + d * d) * .1)) }
}

// ------------------------------------------------------------------------------------------- objectives
function updateObjectives(dt) {
  const m = G.map, ob = m.objectives[G.obj]; if (!ob) return
  let done = false
  if (ob.clear) done = G.enemies.filter(e => ob.clear === true || ob.clear.includes(e.group)).every(e => e.dead || e.cuffed)
  if (ob.cond) { done = !!ob.cond(G, dt) || !!G.devForce; G.devForce = false }
  if (ob.reach) { const p = G.player.pos, b = ob.reach; done = p.x > b[0] && p.x < b[2] && p.z > b[1] && p.z < b[3] && (!ob.after || G.enemies.filter(e => ob.after.includes(e.group)).every(e => e.dead || e.cuffed)) }
  if (done) {
    if (ob.onDone) ob.onDone(G)
    if (ob.clear) setTimeout(() => G.comms('any', 'clear', true), 600)
    G.mission.objective(G.obj)
    G.obj++
    const nx = m.objectives[G.obj]
    if (nx) { ui.objective(nx.text); A.menuTick() }
    else finish()
  }
}
// where to go next. Every objective has a walking route baked from the map (routes.js): the marker sits on the
// next corner of it, so it leads you through doors and up stairs rather than through walls, and gold chevrons on
// the floor trace the next stretch for a few seconds after a new objective (or when you have stood about lost for
// a while). The distance shown is the distance left along the route. On a clear objective it leads you to the
// fight and steps aside once you are in it; once a fight has gone quiet with only a few left it shows the nearest
// hostile still standing. Also counts the hostiles left on a clear objective.
const _wp = new T.Vector3(), _wq = new T.Vector3(), _eye = new T.Vector3()
const RT = { obj: -1, map: null, pts: [], rem: [], k: 0, losT: 0, best: 1e9, bestT: 0, showT: 0, navT: 0, local: false }
const crumbs = (() => {
  const sh = new T.Shape(); sh.moveTo(-.26, -.12); sh.lineTo(0, .12); sh.lineTo(.26, -.12); sh.lineTo(.26, -.24); sh.lineTo(0, -.02); sh.lineTo(-.26, -.24); sh.closePath()
  // the shape's tip is +Y; laid flat that becomes -Z, so turn it round to point along +Z (the way the route goes)
  const g = new T.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI)
  const mat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })
  const im = new T.InstancedMesh(g, mat, 16); im.instanceMatrix.setUsage(T.DynamicDrawUsage); im.count = 0; im.frustumCulled = false; im.renderOrder = 5
  im.setColorAt(0, new T.Color()); scene.add(im); G.crumbs = im; return im
})()
const _m4 = new T.Matrix4(), _q = new T.Quaternion(), _sc = new T.Vector3(1, 1, 1), _col = new T.Color(), _up = new T.Vector3(0, 1, 0)
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
function sees(a, b) { _eye.copy(a); _eye.y += 1.5; _wq.copy(b); _wq.y += 1.1; G.world.noDoors = true; const ok = G.world.clear(_eye, _wq); G.world.noDoors = false; return ok }
function routeReset(ob) {
  RT.obj = G.obj; RT.map = G.map; RT.k = 0; RT.best = 1e9; RT.bestT = G.time; RT.showT = G.time + 20; RT.navT = 0; RT.local = false
  const baked = ROUTES[G.last?.map]?.[ob.text]
  RT.pts = baked ? baked.map(p => new T.Vector3(p[0], p[1], p[2])) : []
  if (ob.reach && (ob.reach[0] || ob.reach[2])) {
    const r = ob.reach, end = RT.pts[RT.pts.length - 1]
    const c = new T.Vector3((r[0] + r[2]) / 2, ob.y ?? end?.y ?? G.player.pos.y, (r[1] + r[3]) / 2)
    if (!end || flat(end, c) > .8) RT.pts.push(c)
  }
  routeLengths(); routeRecover(true)
}
function routeLengths() { const p = RT.pts; RT.rem = p.map(() => 0); for (let i = p.length - 2; i >= 0; i--) RT.rem[i] = RT.rem[i + 1] + p[i].distanceTo(p[i + 1]) }
// pick the point of the route you can see that leaves the least to walk (for the start, or after wandering off)
function routeRecover(force) {
  const P = G.player, p = RT.pts; if (!p.length) return
  if (!force && sees(P.pos, p[RT.k]) && flat(P.pos, p[RT.k]) < 30) return
  let best = -1, bd = 1e9
  for (let j = 0; j < p.length; j++) {
    if (Math.abs(p[j].y - P.pos.y) > 2.2) continue
    const d = flat(P.pos, p[j]) + RT.rem[j]; if (d < bd && sees(P.pos, p[j])) { bd = d; best = j }
  }
  if (best >= 0) RT.k = best
}
function routeStep() {
  const P = G.player, p = RT.pts, n = p.length
  while (RT.k < n - 1) {
    const a = p[RT.k], b = p[RT.k + 1]
    if (flat(P.pos, a) < 1.6 && Math.abs(P.pos.y - a.y) < 1.6) { RT.k++; continue }
    if (G.time > RT.losT && Math.abs(P.pos.y - b.y) < 1.8 && flat(P.pos, b) < flat(a, b) - .3) { RT.losT = G.time + .2; if (sees(P.pos, b)) { RT.k++; continue } }
    break
  }
}
// no baked route (a target that moves, like the dead contractor): a short local path on this floor from the soldiers' nav grid
function routeLocal(goal) {
  if (G.time < RT.navT) return; RT.navT = G.time + 1.2
  const P = G.player
  if (flat(P.pos, goal) > 22 || Math.abs(goal.y - P.pos.y) > 1) { RT.pts = [goal.clone()]; RT.k = 0; routeLengths(); return }
  const fl = G.nav.flood(P.pos, 26), path = fl && G.nav.path(fl, goal, P.pos.y)
  RT.pts = path && path.length ? path : [goal.clone()]; RT.k = 0; RT.local = true; routeLengths()
}
function showCrumbs(on) {
  const P = G.player, p = RT.pts
  if (!on || !p.length) { crumbs.count = 0; return }
  const w = G.world; let n = 0, from = P.pos, d0 = 1.4, walked = 0
  const wave = (G.time * 5) % 20
  for (let i = RT.k; i < p.length && n < 16 && walked < 17; i++) {
    const to = p[i], L = flat(from, to)
    for (let d = d0; d < L && n < 16 && walked + d < 17; d += 1.15) {
      const f = d / L, x = from.x + (to.x - from.x) * f, z = from.z + (to.z - from.z) * f, y = from.y + (to.y - from.y) * f
      const gy = w.ground(x, z, y + .5, .9); if (gy < y - 1) continue
      const yaw = Math.atan2(to.x - from.x, to.z - from.z)
      _q.setFromAxisAngle(_up, yaw); _m4.compose(_wq.set(x, gy + .035, z), _q, _sc); crumbs.setMatrixAt(n, _m4)
      const wd = walked + d, pulse = Math.max(0, 1 - Math.abs(wd - wave) / 2.2)
      const k = (.09 + pulse * .26) * Math.min(1, (17 - wd) / 5) * Math.min(1, (wd - .8) / 2.5)
      crumbs.setColorAt(n, _col.setRGB(k, .66 * k, .22 * k)); n++
    }
    walked += L; d0 = Math.max(.2, 1.15 - ((L - d0) % 1.15)); from = to
  }
  crumbs.count = n; crumbs.instanceMatrix.needsUpdate = true; if (crumbs.instanceColor) crumbs.instanceColor.needsUpdate = true
}
function updateMarker() {
  const ob = G.map.objectives[G.obj], P = G.player
  if (!ob) { showCrumbs(false); return ui.marker(0, 0, '', false) }
  if (RT.obj !== G.obj || RT.map !== G.map) routeReset(ob)
  let at = null, kind = 'goal', label = '', fight = false, quiet = !G.actT || G.time - G.actT > 6
  if (ob.reach && (ob.reach[0] || ob.reach[2])) {
    const r = ob.reach
    if (!ROUTES[G.last?.map]?.[ob.text]) routeLocal(_wp.set((r[0] + r[2]) / 2, ob.y ?? P.pos.y, (r[1] + r[3]) / 2))
  }
  if (ob.clear) {
    const left = G.enemies.filter(e => !e.dead && !e.cuffed && (ob.clear === true || ob.clear.includes(e.group)))
    const el = document.getElementById('objN')
    if (left.length !== G.objLeft || el !== G.objEl) { G.objLeft = left.length; G.objEl = el; ui.objLeft(left.length) }
    if (left.length && left.length <= 3 && G.time - (G.actT || 0) > 8) {
      let best = null, bd = 1e9
      for (const e of left) { const d = e.g.position.distanceToSquared(P.pos); if (d < bd) { bd = d; best = e } }
      at = _wp.copy(best.g.position).add(new T.Vector3(0, 2.1, 0)); kind = 'enemy'; label = `${Math.round(Math.sqrt(bd))} m · hostile`
    }
    fight = !quiet || left.some(e => e.alert && e.g.position.distanceTo(P.pos) < 30)
  }
  if (!at && RT.pts.length && !(ob.clear && fight)) {
    if (G.time > RT.losT + 1) routeRecover(false)
    routeStep()
    const tgt = RT.pts[RT.k], d = flat(P.pos, tgt) + RT.rem[RT.k]
    if (!(ob.clear && d < 7)) {
      at = _wp.copy(tgt); at.y += 1.2; label = ob.clear ? `hostiles ahead · ${Math.round(d)} m` : `${Math.round(d)} m`
      if (ob.reach && d < 1.5) at = null
    }
    // stood about without getting any closer: show the chevrons again
    if (d < RT.best - 1) { RT.best = d; RT.bestT = G.time } else if (G.time - RT.bestT > 6 && quiet) { RT.showT = G.time + 10; RT.bestT = G.time }
  }
  showCrumbs(!!at && kind === 'goal' && (G.dev.route || G.time < RT.showT && quiet))
  if (!at) return ui.marker(0, 0, '', false)
  const v = at.clone().project(camera), w = innerWidth, h = innerHeight
  let x = v.x, y = -v.y
  let edge = false
  if (v.z > 1) {
    // behind you: hold it at the left or right edge, on the side you need to turn to
    _wq.copy(at).sub(camera.position); const right = _wq.dot(_eye.set(1, 0, 0).applyQuaternion(camera.quaternion))
    x = right < 0 ? -.9 : .9; y = Math.max(-.5, Math.min(.5, y * .3)); edge = true
  } else if (Math.abs(x) > .9 || Math.abs(y) > .85) { const k = Math.max(Math.abs(x) / .9, Math.abs(y) / .85, 1e-3); x /= k; y /= k; edge = true }
  ui.marker((x * .5 + .5) * w, (y * .5 + .5) * h, label, true, kind, edge ? Math.atan2(y * h, x * w) : null)
}
// ------------------------------------------------------------------------------------------- developer mode
// (the switches live in dev.js; here is what they do each frame, and the one-off actions)
const _dv = new T.Vector3(), devLabelEls = []
let fpsS = 60, fpsShowT = 0
function devFps(dt) {
  if (dt > 0) fpsS += (1 / dt - fpsS) * .05
  const el = document.getElementById('devfps'); if (!el) return
  el.hidden = !G.dev.fps || !['play', 'pause', 'devS'].includes(G.state)
  if (!el.hidden && (fpsShowT -= dt) <= 0) { fpsShowT = .25; el.textContent = `${Math.round(fpsS)} fps · ${Math.round(Q.scale * 100)}% res` }
}
function devFrame() {
  const D = G.dev, P = G.player, u = pipe.u
  if (D.ammo) { const st = W.state[W.cur]; st.ammo = SPECS[W.cur].mag; st.reserve = Math.max(st.reserve, SPECS[W.cur].reserve) }
  if (D.nades && P.kit) for (const k of ['frag', 'flash', 'smoke']) P.kit[k] = Math.max(P.kit[k] || 0, 3)
  if (D.god && !P.dead) P.hp = Math.max(P.hp, 100)
  u.k.value = D.lens ? .14 : 0; u.ring.value = 3; u.dirt.value = D.lens ? 1 : 0
  u.grain.value = D.grain ? .085 : 0
  pipe.bloom.strength = (G.map.env.bloom ?? .55) * D.bloom
  // what each enemy is doing, over his head
  const box = document.getElementById('devlabels'); let n = 0
  if (D.labels && G.state === 'play') for (const e of G.enemies) {
    if (e.dead || e.team !== 'enemy' || n >= 16) continue
    _dv.copy(e.headP).y += .45; if (_dv.distanceTo(P.pos) > 32) continue
    const v = _dv.project(camera); if (v.z > 1 || Math.abs(v.x) > 1 || Math.abs(v.y) > 1) continue
    let el = devLabelEls[n]; if (!el) { el = devLabelEls[n] = document.createElement('i'); box.appendChild(el) }
    const tac = !e.alert ? (e.patrol ? 'patrol' : 'idle') : e.evade ? 'grenade!' : e.reloadT > 0 ? 'reload' : e.tac || 'free'
    const what = { hide: 'in cover', peek: 'peeking', move: 'to cover', free: 'in the open', patrol: 'patrol', idle: 'idle' }[tac] || tac
    const t = `${what}${e.cover ? (e.cover.dyn ? ' · corner' : e.cover.low ? ' · low' : ' · wall') : ''}${e.role === 'flank' ? ' · flank' : ''}${e.rusher ? ' · rush' : ''}`
    if (el.textContent !== t) el.textContent = t
    el.className = tac; el.hidden = false; el.style.transform = `translate(${((v.x * .5 + .5) * innerWidth).toFixed(0)}px,${((-v.y * .5 + .5) * innerHeight).toFixed(0)}px) translate(-50%,-100%)`
    n++
  }
  for (let i = n; i < devLabelEls.length; i++) devLabelEls[i].hidden = true
}
G.devAct = a => {
  const P = G.player
  if (a === 'refill') { P.hp = 100; P.hurt = 0; for (const k of ['carbine', 'shotgun']) { W.state[k].ammo = SPECS[k].mag; W.state[k].reserve = SPECS[k].reserve } if (P.kit) Object.assign(P.kit, { frag: 2, flash: 2, smoke: 2 }); ui.toast('REFILLED') }
  if (a === 'kill') { let k = 0; for (const e of G.enemies) if (!e.dead && e.team === 'enemy') { e.damage(999, true, P.pos); k++ } ui.toast(`${k} HOSTILES DOWN`) }
  if (a === 'skip') {
    const ob = G.map?.objectives?.[G.obj]; if (!ob) return
    if (ob.clear) for (const e of G.enemies) if (!e.dead && (ob.clear === true || ob.clear.includes(e.group))) e.damage(999, true, P.pos)
    if (ob.after) for (const e of G.enemies) if (!e.dead && ob.after.includes(e.group)) e.damage(999, true, P.pos)
    if (ob.reach && (ob.reach[0] || ob.reach[2])) { const r = ob.reach, x = (r[0] + r[2]) / 2, z = (r[1] + r[3]) / 2; P.pos.set(x, ob.y ?? G.world.ground(x, z, P.pos.y + 2, 4), z); P.vel.set(0, 0, 0) }
    if (ob.cond) G.devForce = true
    ui.toast('OBJECTIVE SKIPPED')
  }
  if (G.state === 'pause') resume()
}
function finish() {
  // Control signs off over the radio as the debrief comes up
  A.ear('de-c-end', 1); G.chapter.sub('CONTROL: Team Two, Control. Copy, building secure. Paramedics are moving in.', 5)
  G.state = 'done'
  G.mission.debrief()
  if (document.pointerLockElement) document.exitPointerLock()
}

// ------------------------------------------------------------------------------------------- loop
let last = performance.now(), fpsAcc = 0, fpsN = 0, frames = 0
const faceList = []
function frame(now) {
  requestAnimationFrame(frame)
  let dt = Math.min(.05, (now - last) / 1000); last = now
  if (G.stepping) return
  tick(dt)
}
function tick(dt, draw = true) {
  // slow motion (the moment you are hit in the trap)
  devFps(dt)
  if (G.slowT > 0) { G.slowT -= dt; dt *= .28 }
  if (G.state === 'play' || G.state === 'scene') dt *= G.dev.time || 1
  poll(dt)
  if (I.pressed.has('pause') && G.state === 'play') pause()
  else if (I.pressed.has('pause') && G.state === 'pause') resume()
  else if (I.pressed.has('dev') && G.state === 'play') { pause(); ui.show('devS') }
  else if (I.pressed.has('dev') && G.state === 'pause') resume()
  else if (I.pressed.has('inv') && G.state === 'play') openInv()
  else if (I.pressed.has('inv') && G.state === 'pause') resume()
  ui.input(I)
  if (G.state === 'play' || G.state === 'dead' || G.state === 'scene') {
    const P = G.player, scn = G.state === 'scene' && G.scn
    G.time += G.state === 'play' ? dt : 0
    matTime.value += dt
    if (scn) { scn.update(dt); camera.updateMatrixWorld(); P.eye.copy(camera.position); camera.getWorldDirection(P.fwd); P.hurt = Math.max(0, P.hurt - dt * .3); P.jolt = Math.max(0, (P.jolt || 0) - dt * 2) }
    else updatePlayer(dt)
    if (!P.dead && !scn && P.down) { updateObjectives(dt); ui.marker(0, 0, '', false); showCrumbs(false); ui.prompt('') }
    if (!P.dead && !scn && !P.down) {
      // doors: E (X on the pad, USE on touch) opens or closes the door in front of you; V / right stick kicks it in
      // a body whose rifle you can take (Chapter 2, while all you have is the pistol): E / X / TAKE picks it up.
      // Looking down at the body beats a door beside it.
      // a person within reach (a hostage to secure, a suspect who gave up to cuff) beats a door beside them
      let door = G.breach.near(P)
      const body = G.mission.target(P)
      if (body) { door = null; I.pressed.delete('reload') }
      G.mission.interact(dt, body, P)
      if (!body && (I.pressed.has('use') || (I.pressed.has('reload') && (I.pad || I.touch) && door))) { if (G.breach.use(P)) I.pressed.delete('reload') }
      if (I.pressed.has('yell')) G.mission.yell(P)
      P.meleeT -= dt
      if (I.pressed.has('melee') && P.meleeT <= 0 && W.t.reload <= 0 && W.t.swap <= 0 && W.lock !== 'none') melee()
      const k = I.pad ? ['X', 'R3'] : I.touch ? ['OPEN', 'KICK'] : ['E', 'V']
      ui.touchLabels(door || (body && { take: true }), P)
      ui.prompt(door && I.touch ? `${door.open ? 'CLOSE' : 'OPEN'} the door, or KICK it in` : door ? (door.open ? `<kbd>${k[0]}</kbd> close door` : `<kbd>${k[0]}</kbd> open &nbsp; <kbd>${k[1]}</kbd> kick in`)
        : body ? G.mission.promptFor(body, k[0], I.touch) : '')
      // ammo crates
      if (!G.crateCall && G.breach.crates.some(c => c.p.distanceTo(P.pos) < 7 && G.world.clear(P.eye, c.p.clone().setY(c.p.y + .5)))) { G.crateCall = G.comms('r', 'ammo', true) }
      G.breach.resupply(P, W, ui)
      if (I.pressed.has('torch') && W.lock !== 'none' && P.torchOK !== false) { P.torch = !P.torch; W.torchOn = P.torch; A.play('torch', { vol: .6, vary: .05 }) }
      if (I.pressed.has('reload') && W.startReload() && W.cur === 'carbine') A.play('reload', { vol: .7, rate: 1.5 })
      // night vision goggles flip down and up
      if (I.pressed.has('nv') && P.nvOK !== false) { P.nv = !P.nv; if (P.nv) A.play('nvon', { vol: .5, vary: 0 }); else A.play('nvoff', { vol: .6, vary: .05 }) }
      // grenades: pin out, the gun dips, the throw leaves the hand a moment later
      P.throwT -= dt
      // one THROW button (RB / touch) throws the chosen grenade; LB, D-pad left/right or holding THROW changes it.
      // The keyboard keeps a key for each kind, which also chooses it.
      const KINDS = ['frag', 'flash', 'smoke']
      if (I.pressed.has('nade')) {
        let i = KINDS.indexOf(P.nade)
        for (let n = 0; n < 3; n++) { i = (i + 1) % 3; if (P.kit[KINDS[i]] > 0 || n === 2) break }
        P.nade = KINDS[i]; A.play('cock', { vol: .2, rate: 2.2 })
      }
      if (I.pressed.has('throw')) {
        if (P.kit[P.nade] <= 0) { const k = KINDS.find(k => P.kit[k] > 0); if (k) P.nade = k }
        I.pressed.add(P.nade)
      }
      for (const kind of KINDS) if (I.pressed.has(kind)) P.nade = kind
      for (const kind of KINDS) if (I.pressed.has(kind) && P.throwT <= 0 && W.t.reload <= 0 && W.lock !== 'none') {
        if (P.kit[kind] <= 0) { A.play('dry', { vol: .4 }); continue }
        P.kit[kind]--; P.throwT = .9; W.t.swap = .6; A.play('pin', { vol: .6, vary: .1 })
        if (kind !== 'smoke') G.comms('m', kind === 'frag' ? 'frag' : 'flash', true)
        setTimeout(() => { if (G.state !== 'play') return; const d = P.fwd.clone(), o = camera.position.clone().addScaledVector(d, .45).add(V(0, -.15, 0)).add(V(-d.z, 0, d.x).multiplyScalar(.15)); G.nades.toss(kind, o, d, P.vel.clone().multiplyScalar(.6)) }, 280)
      }
      if (W.lock) for (const k of ['swap', 'w1', 'w2', 'frag', 'flash', 'smoke']) I.pressed.delete(k)
      if (I.pressed.has('swap')) W.switchTo(W.cur === 'carbine' ? 'shotgun' : 'carbine') && A.play('cock', { vol: .25, rate: 1.6 })
      if (I.pressed.has('w1')) W.switchTo('carbine'); if (I.pressed.has('w2')) W.switchTo('shotgun')
      const tapped = I.fire && !G.prevFire
      if (W.lock !== 'none' && W.tryFire(dt, I.fire, tapped)) shoot()
      if (W.dry) { W.dry = false; A.play('dry', { vol: .6 }); if (W.ammo.reserve > 0 && W.startReload()) A.play('reload', { vol: .7, delay: .13, rate: 1.5 }) }
      if (W.reloaded) { W.reloaded = false; if (W.cur === 'carbine') A.play('reload-done', { vol: .7 }) }
      if (W.shellIn) { W.shellIn = false; A.play('reload', { vol: .35, rate: 1.9, vary: .1 }) }
      if (W.pumpSound) { W.pumpSound = false; A.play('cock', { vol: .75, rate: .82 }) }
      G.prevFire = I.fire
      W.update(dt, { aim: I.aim, sprint: I.sprint && I.move.y < -.3 && !I.aim && !I.fire, moving: P.moving, speed: P.speed, look: I.look })
      // aim narrows the view a little
      const fov = 80 - W.t.ads * (W.cur === 'carbine' ? 18 : 12)
      if (Math.abs(camera.fov - fov) > .01) { camera.fov = fov; camera.updateProjectionMatrix() }
      updateObjectives(dt)
      updateMarker()
    } else { ui.marker(0, 0, '', false); showCrumbs(false) }
    for (const e of G.enemies) e.update(dt, G)
    for (const a of G.allies) a.update(dt, G)
    for (const c of G.civs) c.update(dt, G)
    G.mission.update(dt)
    G.breach.update(dt)
    for (const u of G.world.update) u(dt, G)
    G.nades.update(dt)
    G.commsT -= dt
    updateLights(dt)
    devFrame()
    G.fx.update(dt, camera)
    G.gore.update(dt)
    A.setListener(P.pos, P.yaw)
    // exposure eases between inside and out
    const ex = G.map.inside ? G.map.env.exIn ?? G.map.env.ex : G.map.env.ex
    G.ex = (G.ex ?? ex) + (ex - (G.ex ?? ex)) * Math.min(1, dt * 1.2)
    const u = pipe.u
    u.exposure.value = G.ex; u.hurt.value = P.hurt; u.dead.value = P.dead ? Math.min(1, P.deadT) : P.down ? .35 : 0; u.low.value = P.down ? .3 : P.hp < 35 ? 1 - P.hp / 35 : 0
    u.time.value += dt; u.flash.value *= Math.exp(-dt * 30); u.sat.value = (G.map.env.sat ?? .82) * (scn ? scn.sat : 1)
    if (scn) u.dead.value = scn.dark
    P.blind = Math.max(0, (P.blind || 0) - dt * .55)
    G.nvK = (G.nvK || 0) + ((P.nv && !scn ? 1 : 0) - (G.nvK || 0)) * Math.min(1, dt * 7)
    u.nv.value = G.nvK; u.blind.value = Math.min(1, P.blind)
    // your own head: blast deafness, wounds and passing out drive the fading sight, the eyelids and the hearing
    P.deaf = Math.max(0, (P.deaf || 0) - dt); P.ghost = Math.max(0, (P.ghost || 0) - dt * .3)
    const tt = u.time.value
    let ko = 0, lid = 0, heart = 0, breath = 0
    if (scn) { ko = scn.ko || 0; lid = scn.lid || 0; heart = scn.heart || 0; breath = scn.breath || 0 }
    else if (P.dead) ko = Math.min(1, P.deadT) * .5
    else if (P.down) { const bleed = 1 - Math.max(0, P.downT) / 30; ko = .4 + .18 * Math.sin(tt * .6) + bleed * .3; lid = Math.pow(Math.max(0, Math.sin(tt * .5)), 8) * (.5 + bleed * .5); heart = .9; breath = .8 }
    else if (P.hp < 30) { ko = (1 - P.hp / 30) * .2; heart = (1 - P.hp / 30) * .75; breath = heart * .5 }
    // a chapter can hold a wound on you: the world swims and the eyes drag shut now and then
    if (!scn && G.wound && !P.dead) { ko = Math.max(ko, G.wound.ko || 0); lid = Math.max(lid, G.wound.lid || 0); heart = Math.max(heart, G.wound.heart || 0); breath = Math.max(breath, G.wound.breath || 0) }
    ko = Math.max(ko, Math.min(.3, P.deaf * .1))
    G.koK = (G.koK || 0) + (ko - (G.koK || 0)) * Math.min(1, dt * 2.5)
    u.ko.value = G.koK; u.lid.value = lid; u.ghost.value = Math.min(1, P.ghost)
    A.daze(Math.max(Math.min(.88, P.deaf * .3), G.koK * .9, P.down ? .55 : 0))
    A.body(heart, breath)
    if (G.shock) { G.shock.t += dt * 1.5; u.shock.value.set(G.shock.x, G.shock.y, Math.min(1, G.shock.t), G.shock.t < 1 ? G.shock.a : 0); if (G.shock.t >= 1) G.shock = null }
    else u.shock.value.w = 0
    u.glare.value = scn ? (scn.glare || 0) : Math.min(.5, boomLight.intensity / 80)
    G.gore.lensUniform(u.lensB.value, dt)
    // standing in a smoke screen: daylight makes it a bright grey wall, at night your own torch lights it up
    const hz = scn ? 0 : G.nades.hazeAt(camera.position), hl = G.map.night ? (P.torch ? .14 : .018) : G.map.inside ? .2 : .34
    u.haze.value.set(hl, hl * .98, hl * .95, hz)
    if (G.nvK > .01) u.exposure.value *= 1 + G.nvK * .25
    // faces are blurred, bodycam style
    u.nFaces.value = 0   // no face redaction in this one
    ui.hud(P, W, G)
    vmRoot.position.copy(camera.position); vmRoot.quaternion.copy(camera.quaternion); vmRoot.updateMatrixWorld(true)
    if (draw) {
      if (W.rig.visible) W.renderScope(renderer, scene, camera, G.map.night ? 1 : 0)
      pipe.render()
    }
  } else if (draw) {
    // menu: the camera drifts through the last map, or a dark frame
    if (G.world) pipe.render(); else { renderer.setRenderTarget(null); renderer.setClearColor(0x050505); renderer.clear() }
  }
  // automatic resolution
  if (Q.auto && G.state === 'play') {
    fpsAcc += dt; fpsN++
    if (fpsAcc > 2) {
      const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0
      if (fps < 42 && Q.scale > .55) { Q.scale = Math.max(.55, Q.scale - .1); resize() }
      else if (fps > 58 && Q.scale < 1) { Q.scale = Math.min(1, Q.scale + .05); resize() }
      G.fps = fps
    }
  }
}
G.tick = tick
if (DEBUG) G.audioHas = n => A.has(n)
if (DEBUG) G.step = (n = 1, dt = 1 / 60) => { for (let i = 0; i < n; i++) tick(dt, i === n - 1) }

bindTouch(document.body)
resize()
ui.show('menu')
requestAnimationFrame(frame)
if (params.get('map')) startMap({ map: params.get('map'), diff: params.get('diff') || 'easy', time: params.get('time') || 'day' })
