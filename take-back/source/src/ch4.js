// CHAPTER 4: HOLLOW GROUND. Varga drives him out to the forward base his own unit built, now Halberd's. In the
// last hour of the night he comes up the dry river and under the wire, through the motor pool, into the comms
// block, and holds the server room while Nadia pulls the files: the second false flag, at Varek Airfield, in 48
// hours, by a team wearing his unit's uniform. Then the alarm: OVERWATCH speaks to him by name. He takes Richards'
// and Owens' dog tags from their lockers and a launcher from the armoury, and brings down the helicopter that
// killed them on the airstrip at dawn. Varga is at the gate.
// Checkpoints: the motor pool, the comms block, the barracks (after the upload) and the airstrip.
import * as T from 'three'
import * as A from './audio.js'
import { V, spawn, later, searchlight } from './storykit.js'
import { makeHeli } from './chapter.js'
import { CZ0, CZ1, SZ } from './maps/hollow.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
// the launcher is a Blender model (tools/make_launcher.py); parts are named by the material they get
const LAUNCHER_URL = Object.values(import.meta.glob('../models/launcher.glb', { query: '?url', import: 'default', eager: true }))[0]
let launcherP = null
const launcherModel = () => launcherP ??= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(LAUNCHER_URL).then(g => g.scene)
function dressLauncher(root, oliveMap) {
  const M = {
    olive: new T.MeshStandardMaterial({ map: oliveMap || null, color: oliveMap ? 0xffffff : 0x4a503c, roughness: .72, metalness: .15 }),
    dark: new T.MeshStandardMaterial({ color: 0x17181a, roughness: .55, metalness: .45 }), steel: new T.MeshStandardMaterial({ color: 0x2e302e, roughness: .38, metalness: .8 }),
    rubber: new T.MeshStandardMaterial({ color: 0x141413, roughness: .92 }), black: new T.MeshStandardMaterial({ color: 0x050505, roughness: 1, side: T.DoubleSide }),
    glass: new T.MeshStandardMaterial({ color: 0x0a1820, roughness: .05, metalness: .9 }), red: new T.MeshBasicMaterial({ color: new T.Color(6, .3, .2) }),
    warhead: new T.MeshStandardMaterial({ color: 0x4a5034, roughness: .55, metalness: .3 }) }
  const war = []
  root.traverse(o => { if (!o.isMesh) return; const n = (o.name.startsWith('mesh_') ? o.parent.name : o.name).split('_')[0]; o.material = M[n] || M.dark; o.frustumCulled = false; if (n === 'warhead') war.push(o) })
  return war
}

const $ = id => document.getElementById(id)
const ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k) }

export function begin(ch, diff) {
  ch.card('CHAPTER 4', 'Hollow Ground',
    `Hollow Ground was a forward base once. Matthews' unit built it: the fence, the motor pool, the comms block with the server that every order went through. It went quiet the week after his team died, and Halberd moved in the same day.<br><br>Nadia can't reach the server from outside. Someone has to plug her in. Dr Varga drives him out in the last hour of the night and stops on the old road above the dry river.<br><br><small>Shoot out the floodlights to darken the yard. Hold the server room while the files upload.</small>`,
    'Begin', () => ch.h.startMap({ map: 'hollow', time: 'night', squad: 0, diff, chapter: 4, loadTitle: 'Chapter 4 · Hollow Ground' }))
}
function stop(ch) { const S = ch.c4; if (!S) return; for (const l of S.loops || []) l.stop(.3); S.loops = []; for (const o of S.objs || []) ch.G.scene.remove(o); S.objs = []; S.alarmStop?.(); S.dead = true; ch.G.launcher = null }
export function quit(ch) { stop(ch) }

const CPS = {
  pool: { p: V(0, 0, -50), yaw: 0, from: 'pool', groups: [1] },
  comms: { p: V(0, 0, -126), yaw: 0, from: 'comms', groups: [1, 2] },
  burn: { p: V(-2.4, 0, -148.5), yaw: Math.PI / 2, from: 'lockers', groups: [1, 2, 3] },
  strip: { p: V(0, 0, -180), yaw: 0, from: 'heli', groups: [1, 2, 3] },
}
export function prep(ch, w, map, opts) {
  stop(ch)
  ch.c4 = { loops: [], objs: [] }
  map.kit = { frag: 2, flash: 1, smoke: 2 }; map.loot = true
  map.allies = []
  const cp = CPS[opts.cp]
  if (cp) {
    map.spawn = { p: cp.p.clone(), yaw: cp.yaw }
    map.enemies = map.enemies.filter(e => !cp.groups.includes(e.group))
    map.objectives = map.objectives.slice(map.objectives.findIndex(o => o.id === cp.from))
  }
  screens(ch, w)
  // the launcher on the armoury table, with two spare rockets in an open case
  { const g = new T.Group()
    launcherModel().then(m => { const c = m.clone(true); dressLauncher(c); c.rotation.y = Math.PI / 2; c.position.y = .04; g.add(c) })
    // two spare rounds in an open case beside it
    const cs = new T.Mesh(new T.BoxGeometry(.9, .14, .34), new T.MeshStandardMaterial({ color: 0x3e4432, roughness: .7 })); cs.position.set(.1, .07, -.42); g.add(cs)
    for (const z of [-.5, -.34]) { const r = new T.Mesh(new T.CylinderGeometry(.042, .042, .7, 16), new T.MeshStandardMaterial({ color: 0x4a5034, roughness: .55, metalness: .3 })); r.rotation.z = Math.PI / 2; r.position.set(.1, .16, z); g.add(r) }
    g.position.set(7, .95, -153); g.rotation.y = .3; w.add(g); ch.c4.prop = g }
}

// ----------------------------------------------------------------------------------------------------- start
export function onStart(ch, map, opts) {
  const G = ch.G, S = ch.c4, P = G.player, w = G.world
  P.torch = false; ch.h.W.torchOn = false
  masts(ch, map)
  towerLight(ch)
  tags(ch)
  const once = {}, at = (k, test, fn) => w.update.push(() => { if (!once[k] && G.state === 'play' && test(P.pos)) { once[k] = 1; fn() } })
  at('bridge', p => p.z < -14, () => ch.line('NADIA KERR (RADIO): Hollow Ground went quiet the week after your team died. Halberd took it over the same day. Funny, that.', 'v4-kerr1', 6))
  at('dogs', p => p.z < -32, () => { A.voice('shout', V(-20, 0, -60)); ch.line('NADIA KERR (RADIO): They\'ve got dogs on the wire. Keep low, keep moving.', 'v4-kerr2', 3.6) })
  at('fence', p => p.z < -41, () => ch.line('MATTHEWS: We put this fence up. I know where it sags.', 'v4-matthe1', 3))
  at('trucks', p => p.z < -64 && p.z > -100, () => ch.line('MATTHEWS: Same crow as the hospital. Same people.', 'v4-matthe2', 3))
  at('phone', p => p.z < -114, () => ch.line('RADIO, HALBERD: ...forty-eight hours, then we\'re gone. Nobody comes back here after.', 'v4-halber1', 4))
  at('door', p => p.z < -127, () => ch.line('NADIA KERR (RADIO): Server room is the second door on the left. Plug me in.', 'v4-kerr3', 3.4))
  // the sky greys towards dawn as the night goes on: a little more with every objective, then the fight brings the sun up
  { const n = map.objectives.length; w.update.push(() => { const su = G.map.sky?.material.uniforms; if (su?.dawn) su.dawn.value = Math.max(su.dawn.value, .04 + .26 * Math.min(1, G.obj / Math.max(1, n - 2))) }) }
  if (opts.cp === 'strip') giveLauncher(ch, true)
  if (opts.cp === 'burn') alarm(ch)
  if (!opts.cp) opening(ch)
}
// fade up in the riverbed: Varga's voice from the car up on the road
function opening(ch) {
  const G = ch.G
  ch.fade(1)
  let t = 0
  G.world.update.push(dt => { if (t < 3) { t += dt; ch.fade(Math.max(0, 1 - t / 2.4)) } })
  later(G, .8, () => ch.line('DR VARGA (RADIO): I\'ll wait one hour. After that I\'m a doctor who took a wrong turn.', 'v4-varga1', 4.6))
  later(G, 6.3, () => ch.line('MATTHEWS: One hour. Keep the engine warm.', 'v4-matthe3', 2.6))
}

// ---------------------------------------------------------------------------------------------- objectives
export function objective(ch, key, i) {
  const G = ch.G, S = ch.c4, id = G.map.objectives[i]?.id
  if (id === 'wire') G.last.cp = 'pool'
  if (id === 'pool') { G.last.cp = 'comms'; ch.line('MATTHEWS: Yard\'s clear. Comms block, straight ahead.', 'v4-matthe4', 2.6) }
  if (id === 'server') upload(ch)
  if (id === 'lockers') lockers(ch)
  if (id === 'armoury') giveLauncher(ch)
  if (id === 'out') { G.last.cp = 'strip'; airstrip(ch) }
}
export function done(ch, key) {
  if (key === 'hollow') { finale(ch); return true }
  return false
}

// ------------------------------------------------------------------------------- the floodlights in the yard
function masts(ch, map) {
  const G = ch.G
  for (const m of map.masts) {
    G.targets.push({
      hit(o, dir) {
        if (!m.alive) return null
        const oc = m.head.clone().sub(o), t = oc.dot(dir); if (t < 0) return null
        const dd = oc.lengthSq() - t * t, r = .75; if (dd > r * r) return null
        return { t: t - Math.sqrt(r * r - dd) }
      },
      damage(n, p) {
        if (!m.alive) return
        m.alive = false; m.lamp.power = 0; m.face.material = new T.MeshStandardMaterial({ color: 0x15171a, roughness: .3, metalness: .6 }); m.glow.visible = false
        A.play('glass', { pos: m.head, vol: 1.4 }); G.fx.impact(p || m.head.clone(), V(0, -1, 0), false)
        for (let i = 0; i < 18; i++) G.nades.sprite(G.fx.sparkMat, m.head, .06, .4 + Math.random() * .5, { v: V((Math.random() - .5) * 6, Math.random() * 2, (Math.random() - .5) * 6), g: 12, drag: .5 })
        if (map.masts.every(x => !x.alive)) ch.sub('The yard\'s dark.', 2)
      },
    })
  }
}
// the searchlight on the guard tower sweeps the patrol road and the river crossing
function towerLight(ch) {
  const G = ch.G, P = G.player
  if (G.last.cp && G.last.cp !== 'pool') return
  const tower = G.enemies.find(e => e.group === 2 && e.g.position.y > 5)
  searchlight(G, {
    src: () => V(-11.8, 8.7, -56.2), power: 900, dist: 50, angle: .12, len: 20, r: 2.6,
    sweep: t => V(Math.sin(t * .35) * 12 - 2, 0, -50 + Math.sin(t * .22) * 6),
    onLit: (s, dt) => {
      if (tower?.dead) { s.remove(); return }
      if (s.lit > .8 && !s.hunting) {
        s.hunting = true; G.alertNear(P.pos, 45)
        for (const e of G.enemies) if ((e.group === 1 || e.group === 2) && !e.dead) { e.alert = 1; e.react = .6 + Math.random() * .6; e.lastSeen = P.pos.clone() }
        ch.sub('The tower has you in its light. Shoot the man up there, or get out of the beam.', 3)
      }
      if (s.hunting && !s.inside && s.lit <= 0) s.hunting = false
    },
  })
}

// ---------------------------------------------------------------------------------- the server room screens
function canvasScreen(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h)
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return { c, g, t }
}
function screens(ch, w) {
  const S = ch.c4
  // left: his own bodycam, the trap room, frozen on Richards turning to the window
  const cam = canvasScreen(640, 400, (g, W, H) => {
    g.fillStyle = '#0a0806'; g.fillRect(0, 0, W, H)
    // the room: back wall, floor, the window blown out by the helicopter's lamp
    const wall = g.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, '#3a3024'); wall.addColorStop(.62, '#4c3e2c'); wall.addColorStop(.63, '#201a14'); wall.addColorStop(1, '#0e0b08'); g.fillStyle = wall; g.fillRect(0, 0, W, H)
    const win = g.createRadialGradient(470, 150, 10, 470, 150, 220); win.addColorStop(0, 'rgba(225,215,190,.8)'); win.addColorStop(.35, 'rgba(200,188,160,.5)'); win.addColorStop(1, 'rgba(235,225,200,0)'); g.fillStyle = win; g.fillRect(0, 0, W, H)
    g.fillStyle = '#d8ceb4'; g.fillRect(400, 60, 140, 170); g.fillStyle = '#2a2218'; g.fillRect(466, 60, 8, 170); g.fillRect(400, 140, 140, 7)
    // the chair, the rope, the empty hood on the floor
    g.fillStyle = '#16120d'; g.fillRect(120, 210, 70, 8); g.fillRect(124, 218, 6, 60); g.fillRect(180, 218, 6, 60); g.fillRect(124, 150, 6, 64)
    // Richards side on, rifle up, turning to the light; Owens a shape by the door
    g.fillStyle = '#100d0a'; g.beginPath(); g.ellipse(300, 170, 30, 34, 0, 0, Math.PI * 2); g.fill(); g.beginPath(); g.moveTo(262, 200); g.lineTo(340, 200); g.lineTo(352, 330); g.lineTo(250, 330); g.fill()
    g.fillRect(320, 214, 110, 12); g.fillRect(40, 150, 46, 180); g.beginPath(); g.ellipse(63, 140, 20, 24, 0, 0, Math.PI * 2); g.fill()
    g.fillStyle = 'rgba(255,240,210,.55)'; g.fillRect(328, 170, 6, 40)   // rim of light on his face
    for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .07})`; g.fillRect(Math.random() * W, Math.random() * H, 2, 2) }
    // the bodycam ring and overlay
    const v = g.createRadialGradient(W / 2, H / 2, H * .38, W / 2, H / 2, W * .62); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.95)'); g.fillStyle = v; g.fillRect(0, 0, W, H)
    g.fillStyle = '#f4f4f0'; g.font = 'bold 20px monospace'; g.fillText('TB07  CAM-02  MATTHEWS', 18, 30); g.fillText('04:19:22', 18, H - 18); g.fillText('▌▌ PAUSED', W - 150, H - 18)
    g.fillStyle = '#e02a1a'; g.beginPath(); g.arc(W - 120, 24, 7, 0, 7); g.fill(); g.fillStyle = '#f4f4f0'; g.fillText('REC', W - 106, 31)
    g.strokeStyle = '#f2d24a'; g.lineWidth = 3; g.strokeRect(266, 130, 70, 80); g.fillStyle = '#f2d24a'; g.font = 'bold 18px monospace'; g.fillText('RICHARDS', 268, 124)
  })
  // right: the files. Locked until Nadia breaks in, then the Varek order
  const files = canvasScreen(640, 400, (g, W, H) => {
    g.fillStyle = '#050a10'; g.fillRect(0, 0, W, H); g.fillStyle = '#16324a'; g.fillRect(0, 0, W, 40)
    g.fillStyle = '#8ab8e0'; g.font = 'bold 20px monospace'; g.fillText('SRV-2  //  HALBERD ARCHIVE', 18, 27)
    g.strokeStyle = '#8ab8e0'; g.lineWidth = 6; g.beginPath(); g.arc(W / 2, 170, 34, Math.PI, 0); g.stroke(); g.fillStyle = '#8ab8e0'; g.fillRect(W / 2 - 50, 170, 100, 74)
    g.fillStyle = '#050a10'; g.fillRect(W / 2 - 6, 192, 12, 30)
    g.fillStyle = '#c8dcf0'; g.font = 'bold 26px monospace'; g.textAlign = 'center'; g.fillText('ENCRYPTED', W / 2, 290); g.font = '18px monospace'; g.fillStyle = '#6a8aa8'; g.fillText('REMOTE SESSION: K.NADIA → DECRYPTING', W / 2, 322); g.textAlign = 'left'
    for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(160,200,255,${Math.random() * .05})`; g.fillRect(Math.random() * W, Math.random() * H, 2, 2) }
  })
  files.open = () => { const g = files.g, W = 640, H = 400
    g.fillStyle = '#a9a598'; g.fillRect(0, 0, W, H); g.fillStyle = '#9a1a12'; g.fillRect(0, 0, W, 48)
    g.fillStyle = '#fff'; g.font = 'bold 24px monospace'; g.fillText('ORDERS  //  EYES ONLY', 18, 33)
    g.fillStyle = '#1a1a1a'; g.font = 'bold 19px monospace'
    const L = ['OP VAREK  //  PHASE 2', '', 'SITE:   VAREK AIRFIELD', 'TIME:   T + 48H', 'TEAM:   TB-07 (DUPLICATE)', 'KIT:    UNIT PATCHES, BODYCAMS', 'STORY:  ROGUE OFFICER MATTHEWS', '', 'AUTH:   SHEPHERD']
    L.forEach((s, i) => g.fillText(s, 24, 84 + i * 30))
    g.save(); g.translate(470, 330); g.rotate(-.22); g.strokeStyle = '#b4201a'; g.lineWidth = 5; g.strokeRect(-110, -34, 220, 64); g.fillStyle = '#b4201a'; g.font = 'bold 30px monospace'; g.textAlign = 'center'; g.fillText('DENIABLE', 0, 10); g.restore()
    files.t.needsUpdate = true }
  // two monitors on arms over the desk, bezels and a stand, both facing into the room (-x)
  const bezel = new T.MeshStandardMaterial({ color: 0x15171a, roughness: .5, metalness: .3 })
  const mk = (t, x, z) => {
    const m = new T.Mesh(new T.PlaneGeometry(.88, .55), new T.MeshBasicMaterial({ map: t, toneMapped: false })); m.material.color.setScalar(.9); m.position.set(x - .012, 1.2, z); m.rotation.y = -Math.PI / 2; w.add(m)
    w.box(bezel, x + .02, .89, z, .04, .64, .96, { collide: false }); w.box(bezel, x + .06, .76, z, .1, .14, .08, { collide: false }); w.box(bezel, x + .02, .755, z, .3, .02, .24, { collide: false })
    return m }
  S.camScr = mk(cam.t, -2.0, -149.3); S.fileScr = mk(files.t, -2.0, -150.4)
  S.files = files
  // the screens' cold light on the desk, the chair and whoever stands at them
  w.lamp(V(-2.7, 1.3, -149.9), 0x9ab8e8, 4, 4)
  // a warm desk lamp at the end of the desk breaks up the blue
  { const L = w.lamp(V(-2.2, 1.45, -151.2), 0xffc080, 18, 4, { spot: true, shadow: false }); L.target = V(-2.3, .76, -150.9); L.angle = .7
    w.box(new T.MeshStandardMaterial({ color: 0x1a1a1a, roughness: .5 }), -2.2, .76, -151.2, .03, .65, .03, { collide: false }); const sh = new T.Mesh(new T.ConeGeometry(.09, .13, 12, 1, true), new T.MeshStandardMaterial({ color: 0x2a4a3a, roughness: .5, side: T.DoubleSide })); sh.position.set(-2.2, 1.47, -151.2); w.add(sh) }
  const glowM = new T.MeshBasicMaterial({ color: 0x4a6a9a, transparent: true, opacity: .08, blending: T.AdditiveBlending, depthWrite: false })
  const gl = new T.Mesh(new T.PlaneGeometry(2.6, 1.2), glowM); gl.position.set(-2.03, 1.2, -149.85); gl.rotation.y = -Math.PI / 2; w.add(gl)
}

// ---------------------------------------------------------------------------------------- the upload hold
function upload(ch) {
  const G = ch.G, S = ch.c4, ui = ch.h.ui
  const ob = G.map.objectives.find(o => o.id === 'upload')
  ch.line('NADIA KERR (RADIO): I see you. Plugging in... I\'m in their system. Ninety seconds to pull it all. Don\'t let them cut the line.', 'v4-kerr4', 5.6)
  later(G, 7, () => ch.line('MATTHEWS: That\'s my camera. That\'s the room.', 'v4-matthe5', 2.6))
  later(G, 10.2, () => ch.line('RADIO, HALBERD: Movement in the comms block. That\'s him. Seal it.', 'v4-halber2', 3))
  let t = -10, shown = ''
  const door = V(-1.8, 0, -147)
  const wave = (n, front) => {
    for (let i = 0; i < n; i++) {
      const s = spawn(G, { p: front ? V(-1.2 + i * .9, 0, CZ0 + 4 + i * 1.5) : V(-1 + i * .8, 0, CZ1 - 4 - i * 1.5), yaw: front ? Math.PI : 0, faction: 'halberd', look: ['rifleman', 'scout', 'officer'][i % 3], group: 4, rush: i === n - 1 })
      s.alert = 1; s.react = .8 + Math.random(); s.lastSeen = door.clone()
    }
  }
  const waves = [[2, 3, true], [22, 3, false], [44, 4, true], [64, 3, false]]
  ob.cond = (G, dt) => {
    t += dt
    for (const wv of waves) if (!wv.done && t > wv[0]) { wv.done = true; wave(wv[1], wv[2]); if (wv === waves[1]) ch.line('NADIA KERR (RADIO): They\'re coming from the back as well!', 'v4-kerr5', 2.4) }
    if (t > 40 && !S.filesUp) {
      S.filesUp = true; S.files.open()
      ch.line('NADIA KERR (RADIO): Oh God. Varek Airfield, forty-eight hours. A second attack, and it\'s a team in your unit\'s uniform doing it.', 'v4-kerr6', 6.2)
    }
    const k = Math.max(0, Math.min(1, t / 90)), alive = G.enemies.filter(e => e.group === 4 && !e.dead).length
    const text = t < 0 ? 'Hold the server room' : k < 1 ? `Hold the server room · uploading ${Math.floor(k * 100)}%` : `Upload done · finish them · ${alive} left`
    if (text !== shown) { shown = text; ui.objective(text) }
    if (k >= 1) for (const e of G.enemies) if (e.group === 4 && !e.dead) e.lastSeen = G.player.pos.clone()
    const fin = t >= 90 && waves.every(w => w.done) && alive === 0
    if (fin && !S.burn) { S.burn = true; G.last.cp = 'burn'; later(G, .4, () => alarm(ch, true)) }
    return fin
  }
}

// ------------------------------------------------------------------------- the alarm, OVERWATCH, the lockers
function alarm(ch, talk) {
  const G = ch.G, S = ch.c4, w = G.world
  S.alarmStop = A.siren(40, .05)
  // the corridor lights go red and turn
  // the corridor's own lights drop to a glow and rotating beacons take over: red sweeps and black gaps
  const dimBulb = new T.MeshBasicMaterial({ color: 0x3a2018 })
  // and their haze cones go with them (they glow on their own and would hang there like white party hats)
  G.scene.traverse(o => { const u = o.material?.uniforms; if (u?.k && u.L && Math.abs(o.position.x) < 1.6 && o.position.z < CZ0 && o.position.z > CZ1 && o.position.y > 2) o.visible = false })
  for (const l of w.lamps) if (Math.abs(l.p.x) < 1.6 && l.p.z < CZ0 && l.p.z > CZ1 && l.p.y > 2 && !l.spot) { l.on = 0; if (l.mesh) l.mesh.material = dimBulb }
  const reds = [-136, -150, -164, -174].map(z => w.lamp(V(0, 2.9, z), 0xff1808, 0, 6))
  const domeM = new T.MeshBasicMaterial({ color: new T.Color(4, .25, .1) }), capM = new T.MeshStandardMaterial({ color: 0x1a1a1a, roughness: .5 })
  const beacons = [-142, -160].map((z, i) => {
    const d = new T.Mesh(new T.SphereGeometry(.15, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), domeM); d.position.set(1.42, 2.62, z); const gs = new T.Sprite(new T.SpriteMaterial({ map: G.nades.glowMat.map, color: 0xff2010, blending: T.AdditiveBlending, depthWrite: false, transparent: true })); gs.position.set(1.3, 2.62, z); gs.scale.setScalar(.9); w.add(gs); d.rotation.z = Math.PI / 2; w.add(d)
    const c = new T.Mesh(new T.CylinderGeometry(.16, .16, .06, 12), capM); c.position.set(1.46, 2.62, z); c.rotation.z = Math.PI / 2; w.add(c)
    const L = w.lamp(V(1.3, 2.62, z), 0xff2010, 0, 14, { spot: true, shadow: i === 0 }); L.angle = .32; L.target = V()
    const bm = new T.Mesh(new T.ConeGeometry(.9, 3, 16, 1, true).translate(0, -1.5, 0), new T.MeshBasicMaterial({ color: 0xff2010, transparent: true, opacity: .1, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); bm.position.set(1.3, 2.62, z); w.add(bm)
    return { L, z, d, gs, bm, ph: i * 1.7 } })
  let t = 0
  w.update.push(dt => { if (S.dead) return; t += dt; const k = (Math.sin(t * 5) * .5 + .5) ** 2; for (const l of reds) l.power = .9 + k * 4
    for (const b of beacons) { const a = t * 4.2 + b.ph; b.L.power = 60; b.L.target.set(1.3 - Math.abs(Math.cos(a)) * 3, 1.2, b.z + Math.sin(a) * 6); b.d.material.color.setRGB(2 + 3 * (Math.cos(a) * .5 + .5), .2, .08); b.gs.material.opacity = .25 + .75 * Math.max(0, Math.cos(a)); b.bm.quaternion.setFromUnitVectors(V(0, -1, 0), b.L.target.clone().sub(b.bm.position).normalize()) } })
  if (talk) {
    later(G, 1, () => ch.line('NADIA KERR (RADIO): Upload\'s out. It\'s safe. Get out of there, now.', 'v4-kerr7', 3))
    later(G, 4.6, () => ch.line('OVERWATCH: You should have stayed dead, Matthews. It would have been kinder to everyone.', 'v4-overwa1', 4.8, { vol: 1.1 }))
    later(G, 11.5, () => ch.line('MATTHEWS: Kinder to you.', 'v4-matthe6', 2))
  }
  // more of them come in the front door behind you; two are waiting in the barracks
  later(G, talk ? 7 : 3, () => {
    for (let i = 0; i < 3; i++) { const s = spawn(G, { p: V(-1 + i, 0, CZ0 + 4 + i * 1.6), yaw: Math.PI, faction: 'halberd', look: ['scout', 'rifleman', 'officer'][i], group: 5 }); s.alert = 1; s.react = 1.2 + i * .5; s.lastSeen = G.player.pos.clone() }
  })
  spawn(G, { p: V(-5, 0, -166), yaw: 0, faction: 'halberd', crouch: true, group: 5 })
  spawn(G, { p: V(-9, 0, -173), yaw: 0, faction: 'halberd', look: 'scout', group: 5 })
}
// Richards' and Owens' lockers, with their tags hanging inside
function tags(ch) {
  const G = ch.G, S = ch.c4, w = G.world
  const plate = (txt, z) => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d')
    g.fillStyle = '#d8d2c0'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#1a1a18'; g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.fillText(txt, 128, 46)
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace
    const m = new T.Mesh(new T.PlaneGeometry(.34, .085), new T.MeshStandardMaterial({ map: t, roughness: .7 })); m.position.set(-11.255, 1.7, z); m.rotation.y = Math.PI / 2; w.add(m)
  }
  plate('RICHARDS', -162.8); plate('OWENS', -164)
  // a photo taped inside each door frame: the three of them, sunburnt, somewhere hot
  const photo = (z, k) => { const c = document.createElement('canvas'); c.width = 256; c.height = 200; const g = c.getContext('2d')
    g.fillStyle = '#efe8d8'; g.fillRect(0, 0, 256, 200); const sk = g.createLinearGradient(0, 10, 0, 120); sk.addColorStop(0, '#6f9cc8'); sk.addColorStop(1, '#e0d0a8'); g.fillStyle = sk; g.fillRect(12, 12, 232, 112)
    g.fillStyle = '#c4a272'; g.fillRect(12, 120, 232, 44); g.fillStyle = '#8a7a5a'; g.fillRect(150, 70, 90, 56)   // sand, a sandbagged wall behind them
    for (let i = 0; i < 3; i++) { const x = 64 + i * 64 + (k ? 6 : 0), lean = (i - 1) * 3
      g.fillStyle = ['#6a6448', '#5e5a40', '#706a4c'][i]; g.beginPath(); g.moveTo(x - 22 + lean, 164); g.lineTo(x - 18 + lean, 92); g.lineTo(x + 18 + lean, 92); g.lineTo(x + 22 + lean, 164); g.fill()
      g.fillStyle = '#c8926c'; g.beginPath(); g.ellipse(x + lean, 76, 12, 15, 0, 0, 7); g.fill(); g.fillStyle = '#2a2218'; g.fillRect(x - 6 + lean, 72, 4, 2); g.fillRect(x + 3 + lean, 72, 4, 2); g.fillRect(x - 4 + lean, 84, 9, 2)
      g.fillStyle = ['#5a5038', '#3a3426', '#6a5a3a'][i]; g.fillRect(x - 13 + lean, 58, 26, 9)
      if (i < 2) { g.fillStyle = '#6a6448'; g.save(); g.translate(x + 18 + lean, 100); g.rotate(-.6); g.fillRect(0, 0, 30, 9); g.restore() } }   // arms over shoulders
    g.fillStyle = '#3a3428'; g.font = 'italic 15px Georgia'; g.fillText(k ? 'Rick, Carl, me. Helmand' : 'the three idiots, 09', 22, 188)
    g.fillStyle = 'rgba(240,236,210,.75)'; g.save(); g.translate(128, 4); g.rotate(k ? .08 : -.06); g.fillRect(-26, -6, 52, 16); g.restore()
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(.2, .156), new T.MeshStandardMaterial({ map: t, roughness: .55 })); m.position.set(-11.665, 1.66, z + (k ? .03 : -.02)); m.rotation.set(0, Math.PI / 2, k ? .05 : -.04); w.add(m) }
  w.lamp(V(-10.7, 2.05, -163.4), 0xffc890, 7, 3.5)
  photo(-162.8, 0); photo(-164, 1)
  // the tags on their chains, hanging off a hook under the shelf inside each open locker
  const steel = new T.MeshStandardMaterial({ color: 0xb8bab4, roughness: .3, metalness: .9 })
  S.tags = []
  for (const z of [-162.8, -164]) {
    const g = new T.Group(); g.position.set(-11.36, 1.47, z)
    for (let i = 0; i < 2; i++) { const tg = new T.Mesh(new T.BoxGeometry(.004, .052, .03), steel); tg.position.set(.01 + i * .005, -.17 - i * .012, i * .012); tg.rotation.x = i * .3; g.add(tg) }
    const chain = new T.Mesh(new T.TorusGeometry(.05, .004, 5, 24, Math.PI * 1.6), steel); chain.rotation.set(0, Math.PI / 2, -Math.PI * .3); chain.position.y = -.1; chain.scale.set(1, 1.6, 1); g.add(chain)
    G.scene.add(g); S.objs.push(g); S.tags.push(g)
  }
}
function lockers(ch) {
  const G = ch.G, S = ch.c4
  for (const g of S.tags) g.visible = false
  G.items?.add('tags'); A.play('reload', { vol: .4 })
  ch.h.ui.toast('Dog tags: Carl Richards, Rick Owens')
  ch.line('MATTHEWS: Carl. Rick. I\'m taking you home.', 'v4-matthe7', 3.4)
}
// the launcher on the armoury table
function giveLauncher(ch, quiet) {
  const G = ch.G, S = ch.c4, P = G.player
  S.rockets = 4; G.items?.add('launcher'); if (S.prop) S.prop.visible = false
  if (!quiet) { A.play('cock', { vol: .6 }); ch.line('MATTHEWS: That\'ll do.', 'v4-matthe8', 1.6) }
  ch.h.ui.toast('Launcher, 4 rockets: your grenade button fires it')
  launcher(ch)
}

// --------------------------------------------------------------------------------------- the launcher itself
// The grenade button raises the tube onto your shoulder and fires a rocket that steers a little towards the
// helicopter once it's close to your aim. Anything else it hits blows up like a frag.
function launcher(ch) {
  const G = ch.G, S = ch.c4, W = ch.h.W, cam = ch.h.camera
  if (S.tube) return
  const olive = new T.MeshStandardMaterial({ color: 0x3e4432, roughness: .7, metalness: .2 }), dark = new T.MeshStandardMaterial({ color: 0x121312, roughness: .6, metalness: .4 })
  const tube = new T.Group()
  // a reusable launcher: olive tube with grip bands, a pistol grip and trigger guard, a flip-up iron sight,
  // a flared venturi at the back and the warhead sitting in the muzzle at the front (nose along -z)
  const add = (geo, mat, x, y, z, rx = 0) => { const ms = new T.Mesh(geo, mat); ms.position.set(x, y, z); ms.rotation.x = rx; tube.add(ms); return ms }
  const steel = new T.MeshStandardMaterial({ color: 0x2a2c2a, roughness: .45, metalness: .7 }), wood = new T.MeshStandardMaterial({ color: 0x1e1c1a, roughness: .9 })
  // a worn finish: scuffed paint over the olive, stencilled lot number
  { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#4a503c'; g.fillRect(0, 0, 256, 64)
    for (let i = 0; i < 900; i++) { const k = Math.random(); g.fillStyle = k < .5 ? `rgba(20,22,16,${Math.random() * .25})` : `rgba(140,140,110,${Math.random() * .12})`; g.fillRect(Math.random() * 256, Math.random() * 64, 1 + Math.random() * 5, 1 + Math.random() * 2) }
    g.fillStyle = 'rgba(220,210,150,.7)'; g.font = 'bold 9px monospace'; g.fillText('RKT 84MM HEAT  LOT 4471', 40, 30)
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; olive.map = t; olive.color.set(0xffffff) }
  // gloved hands: one round the pistol grip, one steadying the front band
  { const glove = new T.MeshStandardMaterial({ color: 0x23211d, roughness: .85 })
    const fist = (x, y, z, s) => { const g = new T.SphereGeometry(.04, 12, 8); g.scale(s[0], s[1], s[2]); add(g, glove, x, y, z) }
    fist(0, -.1, -.03, [.9, 1.3, 1.1]); fist(.01, -.15, .02, [1, .9, 1.5])
    fist(-.01, -.035, -.3, [1.1, .8, 1.4]); fist(-.03, -.01, -.27, [.7, .6, 1]) }
  // the tube itself, once the model is in (it is loaded when the chapter starts, long before you reach the armoury)
  const warhead = []
  launcherModel().then(m => { const c = m.clone(true); warhead.push(...dressLauncher(c, olive.map)); c.traverse(o => { o.renderOrder = 1 }); tube.add(c) })
  tube.visible = false; W.vm.add(tube); S.tube = tube
  let up = 0, fireAt = -1, hold = 0
  G.world.update.push(dt => {
    if (S.dead) { W.vm.remove(tube); return }
    hold -= dt; up = Math.max(0, Math.min(1, up + (fireAt > 0 || hold > 0 ? dt * 5 : -dt * 3)))   // stays on the shoulder a moment to watch it go
    tube.visible = up > .01
    if (W.lock !== 'none') W.rig.visible = up < .5 && G.state === 'play'
    const q = cam.quaternion
    tube.position.copy(cam.position).add(V(.19, -.15 - (1 - ease(up)) * .35, -.12).applyQuaternion(q)); tube.quaternion.copy(q); tube.rotateY(.06); tube.rotateX(.03)
    for (const x of warhead) x.visible = fireAt > 0 || up < .02
    if (fireAt > 0) { fireAt -= dt; if (fireAt <= 0) { fireAt = -1; hold = 1.1; shoot() } }
  })
  G.launcher = {
    get n() { return S.rockets }, get up() { return up },
    fire() { if (S.rockets <= 0 || fireAt > 0 || up > .05) { if (S.rockets <= 0) A.play('dry', { vol: .4 }); return false } S.rockets--; fireAt = .35; A.play('cock', { vol: .3, rate: .8 }); return true },
  }
  const shoot = () => {
    const P = G.player, dir = P.fwd.clone(), p = cam.position.clone().addScaledVector(dir, .9).add(V(.1, -.08, 0).applyQuaternion(cam.quaternion))
    A.play('frag', { vol: .9, rate: 1.7 }); A.play('blowout', { vol: .5, rate: 1.4 })
    P.jolt = (P.jolt || 0) + 1.2; P.pitch += .05
    // the back blast
    for (let i = 0; i < 6; i++) G.nades.sprite(G.nades.dustMat, cam.position.clone().addScaledVector(dir, -1.2), .6, 1 + Math.random(), { v: dir.clone().multiplyScalar(-4).add(V((Math.random() - .5) * 2, Math.random(), (Math.random() - .5) * 2)), grow: 2.5, fade: .5, drag: 2 })
    G.nades.sprite(G.nades.glowMat, p.clone().addScaledVector(dir, .6), .35, .06, { grow: 1.5, fade: 1 })
    const r = new T.Group(); const rb = new T.Mesh(new T.CylinderGeometry(.04, .04, .5, 10), new T.MeshStandardMaterial({ color: 0x3e4432 })); rb.rotation.x = Math.PI / 2; r.add(rb)
    const flame = new T.Sprite(new T.SpriteMaterial({ map: G.nades.glowMat.map, color: new T.Color(4, 2, .7), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); flame.scale.setScalar(.5); flame.position.z = .35; r.add(flame)
    r.position.copy(p); r.lookAt(p.clone().add(dir)); G.scene.add(r); S.objs.push(r)
    const v = dir.clone().multiplyScalar(52); let life = 0, puffT = 0
    const step = dt => {
      if (S.dead || r.userData.done) return
      life += dt
      // a little steering towards the helicopter when it's near the line of fire
      const H = S.raven
      if (H && !H.dead) { const to = H.g.position.clone().sub(r.position), d = to.length(); to.normalize(); const cur = v.clone().normalize(); if (cur.dot(to) > .93 && d > 3) { cur.lerp(to, Math.min(1, dt * 2.2)).normalize(); v.copy(cur.multiplyScalar(52)) } }
      const L = v.length() * dt, d = v.clone().normalize()
      let hitT = null, heli = false
      if (H && !H.dead) { const oc = H.g.position.clone().sub(r.position), tt = oc.dot(d); if (tt > -1 && tt < L + 1) { const dd = oc.lengthSq() - tt * tt; if (dd < 2.6 * 2.6) { hitT = Math.max(0, tt); heli = true } } }
      const h = G.world.ray(r.position, d, L + .1); if (h && (hitT === null || h.t < hitT)) { hitT = h.t; heli = false }
      if (hitT !== null || life > 4) {
        r.userData.done = true; G.scene.remove(r)
        const at = r.position.clone().addScaledVector(d, hitT ?? 0)
        if (heli) H.rocket(at); else if (hitT === null) airburst(G, at); else G.nades.frag(at)
        return
      }
      r.position.addScaledVector(v, dt); r.lookAt(r.position.clone().add(d))
      // seen from right behind in the first few metres the motor would white out the lens: it brightens as it pulls away
      flame.material.opacity = Math.min(1, r.position.distanceTo(cam.position) / 14)
      puffT -= dt; if (puffT <= 0 && life > .14) { puffT = .03; G.nades.sprite(G.nades.dustMat, r.position.clone(), .2, 1.1, { v: V((Math.random() - .5) * .4, .3, (Math.random() - .5) * .4), grow: 1.3, fade: .35, drag: 1 }).material.color.set(0x6a6660) }
    }
    G.world.update.push(step)
  }
}

// a blast in the air (a rocket on the helicopter, or one that flew on and burst): fire, sparks and a puff of
// smoke that thins out, burning scraps that fall away. No ground dust, no chunks hanging in the sky.
function airburst(G, p, k = 1) {
  const N = G.nades
  A.play('frag', { pos: p, vol: 2.4 * k, vary: .05 }); G.boom?.(p, 2400 * k, 0xffa850)
  N.sprite(N.glowMat, p, 2 * k, .16, { grow: 4, fade: 1 })
  for (let i = 0; i < 10; i++) N.sprite(N.fireMat, p.clone().add(V((Math.random() - .5) * .8, (Math.random() - .5) * .8, (Math.random() - .5) * .8)), 1.1 * k, .4 + Math.random() * .4, { v: V((Math.random() - .5) * 5, (Math.random() - .3) * 4, (Math.random() - .5) * 5), grow: 2.6, fade: 1, drag: 3, cool: true })
  for (let i = 0; i < 6; i++) N.sprite(N.dustMat, p.clone(), 1.2 * k, 2.4 + Math.random() * 1.2, { v: V((Math.random() - .5) * 2.4, Math.random() * 1.2, (Math.random() - .5) * 2.4), grow: 3, fade: .7, drag: 1.2 }).material.color.set(0x2a2622)
  for (let i = 0; i < 30; i++) N.sprite(G.fx.sparkMat, p, .07, .5 + Math.random() * .7, { v: V((Math.random() - .5) * 22, (Math.random() - .2) * 14, (Math.random() - .5) * 22), g: 12, drag: .6 })
  for (let i = 0; i < 6; i++) N.sprite(N.fireMat, p, .3, 1.4 + Math.random(), { v: V((Math.random() - .5) * 10, Math.random() * 5, (Math.random() - .5) * 10), g: 9.8, drag: .3, fade: .6 })
}

// --------------------------------------------------------------------------------------- the airstrip, RAVEN
function airstrip(ch) {
  const G = ch.G, S = ch.c4, P = G.player
  if (S.strip) return; S.strip = true
  S.alarmStop?.(); S.alarmStop = null
  ch.line('MATTHEWS: Rotors. That\'s the one. That\'s the one that killed them.', 'v4-matthe9', 3.4)
  later(G, 4, () => ch.line('NADIA KERR (RADIO): Call sign RAVEN. It\'s got a searchlight and a door gun. Break its line of sight, hit it as it turns.', 'v4-kerr8', 5.4))
  // contractors come out of the hangar and from behind the containers
  for (const [x, z, look] of [[30, -205, 'rifleman'], [34, -214, 'scout'], [-22, -206, 'officer'], [-18, -232, 'rifleman'], [10, -250, 'scout']]) {
    const s = spawn(G, { p: V(x, 0, z), yaw: Math.atan2(P.pos.x - x, P.pos.z - z), faction: 'halberd', look, group: 6 }); s.alert = 1; s.react = 1.5 + Math.random() * 2; s.lastSeen = P.pos.clone()
  }
  raven(ch)
}
function raven(ch) {
  const G = ch.G, S = ch.c4, P = G.player, w = G.world, map = G.map
  const H = makeHeli(); H.g.scale.setScalar(1.15); G.scene.add(H.g); S.objs.push(H.g); S.raven = H
  const rotor = A.rotor(); rotor.set(0); S.loops.push(rotor)
  const wash = A.hum('heli-close', .8, 1.5); wash.set(0); S.loops.push(wash)
  H.hp = 1000; H.dead = false
  // navigation lights so you can follow it against the dawn: red port, green starboard, a white strobe on the tail
  { const nav = (c, x, y, z, s) => { const sp = new T.Sprite(new T.SpriteMaterial({ map: G.nades.glowMat.map, color: new T.Color(c), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); sp.position.set(x, y, z); sp.scale.setScalar(s); H.g.add(sp); return sp }
    nav(0xff2010, 1.1, .9, .4, .38); nav(0x20ff40, -1.1, .9, .4, .38); const st = nav(0xffffff, 0, 1.6, -6.4, .8)
    let bt = 0; w.update.push(dt => { if (S.dead) return; bt += dt; st.visible = !H.dead && (bt % 1.1) < .08 }) }
  // the dawn comes up over the fight: the sky's warmth creeps into the fill light so the hangars and the truck read
  { const hm = G.hemi, h0 = hm?.intensity ?? 0, c0 = hm?.color.clone(), warm = new T.Color(0xb08a70); let dk = 0
    w.update.push(dt => { if (!hm) return; if (S.dead) { hm.intensity = h0; hm.color.copy(c0); return } dk = Math.min(1, dk + dt / 40); hm.intensity = h0 * (1 + dk * 1.6); hm.color.copy(c0).lerp(warm, dk * .6); const su = G.map.sky?.material.uniforms; if (su?.dawn) su.dawn.value = Math.max(su.dawn.value, .3 + .7 * dk) }) }
  const C = V(0, 11, -236)
  let t = 0, fireT = 0, mode = 'pass', modeT = 0, ang = Math.PI * .5, smokeT = 0, fall = null, warned = false, turns = 0
  const pos = V(60, 30, -260)
  // a low pass: in from where it is, right over his head at rooftop height, out the far side and up into the circle
  let run = null
  const startRun = () => { const a = pos.clone(), over = P.pos.clone(), dir = over.clone().sub(a); dir.y = 0; dir.normalize()
    run = { a, over, b: over.clone().addScaledVector(dir, 55), k: 0, len: a.distanceTo(over) + 55 }; run.b.y = 22; ch.sub('It\'s coming in low!', 1.6) }
  startRun()
  const SL = searchlight(G, {
    src: () => H.lampWorld(), dist: 70, angle: .12, len: 34, r: 4, k: .12, flare: .12, power: 620,
    sweep: tt => V(P.pos.x + Math.sin(tt * .6) * 7, 0, P.pos.z + Math.cos(tt * .45) * 7),
    onLit: (s, dt) => {
      if (H.dead) return
      if (s.lit > .6 && !s.hunting) { s.hunting = true; if (!warned) { warned = true; ch.sub('It has you in its light. Get behind something.', 2.6) } }
      if (s.hunting && !s.inside && s.lit <= 0) s.hunting = false
      if (s.hunting && s.inside && fireT < -1.1) burst()
    },
  })
  S.light = SL
  const burst = () => {
    fireT = .9; A.heavyGun(H.g.position)
    const m = H.muzzleWorld()
    for (let i = 0; i < 4; i++) setTimeout(() => {
      if (G.state !== 'play' || S.dead || H.dead) return
      const hit = Math.random() < Math.min(.55, .38 * (G.diff.acc / .3))   // capped: on Veteran it hit 7 rounds in 10, too many to read the cover
      const aim = P.eye.clone().add(V((Math.random() - .5) * (hit ? .4 : 3), -.4 + (Math.random() - .5) * (hit ? .3 : 1.4), (Math.random() - .5) * (hit ? .4 : 3)))
      G.fx.tracer(m, aim, true)
      const dir = aim.clone().sub(m).normalize(), h = w.ray(m, dir, 90)
      if (hit && (!h || h.t > m.distanceTo(P.eye) - .5)) G.hurtPlayer(7, m); else if (h) G.fx.impact(m.clone().addScaledVector(dir, h.t), h.n, false)
    }, i * 110)
  }
  const hurt = n => {
    if (H.dead) return
    H.hp -= n
    if (H.hp <= 500 && !H.smoking) { H.smoking = true; ch.line('NADIA KERR (RADIO): It\'s smoking! Hit it again!', 'v4-kerr9', 2.2) }
    if (H.hp <= 0) die()
  }
  H.rocket = p => { airburst(G, p, 1.4); hurt(380) }
  G.targets.push({
    hit(o, dir) {
      if (H.dead) return null
      const c = H.g.position, oc = c.clone().sub(o), tt = oc.dot(dir); if (tt < 0) return null
      const dd = oc.lengthSq() - tt * tt, r = 2.2; if (dd > r * r) return null
      return { t: tt - Math.sqrt(r * r - dd) }
    },
    damage(n, p) { G.fx.impact(p || H.g.position.clone(), V(0, -1, 0), false); hurt(Math.min(12, n * .22)) },
  })
  // an engine fire on the tail boom once it is hit hard: a flickering flame and its own orange light
  const eng = new T.Sprite(new T.SpriteMaterial({ map: G.nades.fireMat.map, color: new T.Color(7, 2.6, .6), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); eng.position.set(0, 1.1, -2.2); eng.scale.setScalar(0); H.g.add(eng)
  const engL = w.lamp(V(), 0xff7a28, 0, 26, { flicker: .5 })
  w.update.push(dt => { if (S.dead || S.crashed) { engL.power = 0; return } const on = H.smoking ? (fall ? 1 : .45) : 0; eng.scale.setScalar(on * (1.6 + Math.random() * .8)); eng.material.rotation = Math.random() * 6; H.g.localToWorld(engL.p.set(0, 1.4, -2.2)); engL.power = on * (60 + Math.random() * 40) })
  const die = () => {
    H.dead = true; SL.remove(); H.firing = false
    G.map.objectives.find(o => o.id === 'heli').cond = () => S.crashed
    A.play('crash', { pos: H.g.position.clone(), vol: 1.4 })
    ch.line('MATTHEWS: It\'s going down!', 'v4-matthe10', 1.8)
    fall = { t: 0, from: H.g.position.clone(), to: map.bowser.clone().add(V(0, 1.2, 0)) }
  }
  const crash = () => {
    S.crashed = true
    const p = fall.to.clone()
    G.nades.frag(p); setTimeout(() => G.nades.frag(p.clone().add(V(1.5, .5, 2))), 260)
    setTimeout(() => { G.nades.frag(p.clone().add(V(-.5, 1, -1.5))); A.play('frag', { pos: p, vol: 2.4, rate: .6 }); G.boom(p, 4000, 0xff8a30) }, 700)
    // the wreck burns: tilted on its side on the bowser, fire and black smoke
    H.g.position.copy(p).add(V(0, .6, 0)); H.g.rotation.set(.3, H.g.rotation.y, 1.2)
    const fire = w.lamp(p.clone().add(V(0, 2.5, 0)), 0xff7a28, 220, 48, { flicker: .4 })
    { const N = G.nades, flash = w.lamp(p.clone().add(V(0, 4, 0)), 0xffc070, 4000, 90); let ft = 0
      w.update.push(dt => { if (ft > 2) return; ft += dt; flash.power = 4000 * Math.max(0, 1 - ft / 1.6) ** 2 })
      N.sprite(N.glowMat, p.clone().add(V(0, 3, 0)), 16, .5, { grow: 2, fade: 1 })
      for (let i = 0; i < 26; i++) N.sprite(N.fireMat, p.clone().add(V((Math.random() - .5) * 3, 1 + Math.random() * 2, (Math.random() - .5) * 3)), 3 + Math.random() * 3, 1 + Math.random() * .9, { v: V((Math.random() - .5) * 9, 3 + Math.random() * 7, (Math.random() - .5) * 9), grow: 2.4, fade: 1, drag: 1.6, cool: true })
      for (let i = 0; i < 40; i++) N.sprite(G.fx.sparkMat, p.clone().add(V(0, 1.5, 0)), .12, 1 + Math.random(), { v: V((Math.random() - .5) * 30, 6 + Math.random() * 16, (Math.random() - .5) * 30), g: 12, drag: .4 })
      if (P.pos.distanceTo(p) < 60) P.jolt = Math.max(P.jolt || 0, 1.2) }
    G.nades.cloud(p.clone().add(V(0, 1, 0)), { emit: 30, life: 200, tail: 10, rMax: 4, max: 30, color: 0x2a2622, emissive: 0x3a1608, o: .9, size: [2, 6], rise: .8 })
    const flames = []
    for (let i = 0; i < 16; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: G.nades.fireMat.map, color: new T.Color(6, 2.4, .6), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); s.userData.t = i / 16; s.userData.o = V((Math.random() - .5) * 4, 0, (Math.random() - .5) * 6); G.scene.add(s); S.objs.push(s); flames.push(s) }
    w.update.push(dt => { if (S.dead) return; for (const s of flames) { s.userData.t = (s.userData.t + dt * .9) % 1; const k = s.userData.t; s.position.copy(p).add(s.userData.o).add(V(0, .5 + k * 3.2, 0)); s.scale.setScalar(2.4 + k * 4); s.material.opacity = (1 - k) * .9 } fire.power = 180 + Math.random() * 80 })
    // a tall column of black smoke over the wreck, lit orange from underneath by the fire: you see it from the gate
    const col = []
    for (let i = 0; i < 22; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: G.nades.dustMat.map, color: 0x2a2420, transparent: true, depthWrite: false })); s.userData.t = i / 22; s.userData.r = Math.random() * 6; G.scene.add(s); S.objs.push(s); col.push(s) }
    w.update.push(dt => { if (S.dead) return; for (const s of col) { s.userData.t = (s.userData.t + dt * .05) % 1; const k = s.userData.t; s.position.copy(p).add(V(Math.sin(s.userData.r + k * 3) * (1 + k * 3) + k * 9, 3 + k * 34, Math.cos(s.userData.r) * k * 3)); s.scale.setScalar(4 + k * 16); s.material.rotation = s.userData.r + k; s.material.opacity = Math.min(1, k * 8) * (1 - k) * .85; s.material.color.setRGB(.16 + (1 - k) * .35 * Math.max(0, 1 - k * 3), .14 + (1 - k) * .12 * Math.max(0, 1 - k * 3), .13) } })
    rotor.stop(1.5); wash.stop(1.5)
    later(G, 2.4, () => ch.line('MATTHEWS: That was for Carl and Rick.', 'v4-matthe11', 2.6))
    later(G, 5, () => varga(ch))
  }
  // spare rockets in a case at the hangar mouth, for when all four miss
  const SPARE = V(24, 0, -196)
  { const c = new T.Mesh(new T.BoxGeometry(1.1, .35, .5), new T.MeshStandardMaterial({ color: 0x3e4432, roughness: .7 })); c.position.copy(SPARE).add(V(0, .18, 0)); G.scene.add(c); S.objs.push(c) }
  let spareMsg = false
  w.update.push(dt => {
    if (S.dead || H.dead || S.rockets > 0 || G.state !== 'play') return
    if (!spareMsg) { spareMsg = true; ch.line('NADIA KERR (RADIO): Out of rockets? There\'s a case of them at the hangar door. Go!', 'v4-kerr10', 3.6) }
    if (P.pos.distanceTo(SPARE) < 2.4) { S.rockets = 2; spareMsg = false; A.play('reload', { vol: .6 }); ch.h.ui.toast('Two more rockets') }
  })
  w.update.push(dt => {
    if (S.dead || G.state === 'pause') return
    t += dt; fireT -= dt
    if (fall) {
      if (S.crashed) return
      fall.t += dt; const k = Math.min(1, fall.t / 3.6)
      H.g.position.lerpVectors(fall.from, fall.to, ease(k)); H.g.position.y = fall.from.y + (fall.to.y - fall.from.y) * (k * k)
      H.g.rotation.y += dt * (3 + k * 5); H.g.rotation.z = Math.sin(t * 3) * .3 + k * .3; H.g.rotation.x = .2 + k * .45; H.spin(dt * (1 - k * .6), t)
      smokeT -= dt; if (smokeT <= 0) { smokeT = .025 + Math.random() * .03; const sz = .8 + Math.random() * 1.4, sp = G.nades.sprite(G.nades.dustMat, H.g.localToWorld(V((Math.random() - .5) * .8, 1.2 + Math.random() * .4, -2.4 + (Math.random() - .5) * 1.2)), sz, 3 + Math.random() * 2.5, { v: V((Math.random() - .5) * 1.6, .8 + Math.random() * 1.4, (Math.random() - .5) * 1.6), grow: 3 + Math.random() * 4, fade: .6 + Math.random() * .3, drag: 1 }); sp.material.color.setHSL(.07, .1, .04 + Math.random() * .05); sp.material.rotation = Math.random() * 6 }
      if (k >= 1) crash()
      return
    }
    // circle the apron; every so often hang still and turn the door gun on him
    modeT += dt
    if (mode === 'circle' && modeT > 13) { modeT = 0; turns++; if (turns % 2 === 0) { mode = 'pass'; startRun() } else { mode = 'hover'; ch.sub('It\'s turning to fire.', 1.6) } }
    if (mode === 'hover' && modeT > 5) { mode = 'circle'; modeT = 0 }
    let want
    if (mode === 'pass') {
      run.k += dt * 20 / run.len; const k = Math.min(1, run.k), da = run.a.distanceTo(run.over) / run.len
      if (k < da) { want = run.a.clone().lerp(run.over, k / da); want.y = 9 + (run.a.y - 9) * (1 - k / da) ** 2 } else { const u = (k - da) / (1 - da); want = run.over.clone().lerp(run.b, u); want.y = 9 + (run.b.y - 9) * u * u }
      pos.lerp(want, Math.min(1, dt * 2.2)); H.g.position.copy(pos)
      const v = run.b.clone().sub(run.a); H.g.rotation.y += Math.atan2(Math.sin(Math.atan2(v.x, v.z) - H.g.rotation.y), Math.cos(Math.atan2(v.x, v.z) - H.g.rotation.y)) * Math.min(1, dt * 2)
      H.g.rotation.x = .22; H.g.rotation.z = Math.sin(t * .8) * .08; H.spin(dt, t); H.aim(P.eye); H.firing = fireT > 0
      const d = pos.distanceTo(P.pos); rotor.set(Math.min(1, 30 / d)); wash.set(Math.max(0, Math.min(1, (45 - d) / 30)))
      if (d < 16) P.jolt = Math.max(P.jolt || 0, (16 - d) / 16 * .7)   // the downwash shakes the camera as it goes over
      if (k >= 1) { mode = 'circle'; modeT = 0; ang = Math.atan2(pos.z - C.z, pos.x - C.x) }
      return
    }
    // the circle drifts after him across the airstrip, close enough to fill the sky (kept over the strip)
    C.x += (Math.max(-40, Math.min(40, P.pos.x)) - C.x) * Math.min(1, dt * .25); C.z += (Math.max(-280, Math.min(-200, P.pos.z)) - C.z) * Math.min(1, dt * .25)
    if (mode === 'circle') { ang += dt * .19; want = V(C.x + Math.cos(ang) * 19, C.y + Math.sin(t * .7) * 1.2, C.z + Math.sin(ang) * 16) }
    else want = pos.clone()
    pos.lerp(want, Math.min(1, dt * (mode === 'circle' ? .8 : .2)))
    H.g.position.copy(pos)
    // nose along its path when circling; side door to you when hovering
    const to = P.pos.clone().sub(pos), face = mode === 'hover' ? Math.atan2(to.x, to.z) - Math.PI / 2 : ang + Math.PI
    H.g.rotation.y += Math.atan2(Math.sin(face - H.g.rotation.y), Math.cos(face - H.g.rotation.y)) * Math.min(1, dt * 1.6)
    H.g.rotation.x = mode === 'circle' ? .12 : .03; H.g.rotation.z = Math.sin(t * .5) * .05
    H.spin(dt, t); H.aim(P.eye); H.firing = fireT > 0
    if (mode === 'hover' && SL.inside && fireT < -1.4) burst()
    const d = pos.distanceTo(P.pos); rotor.set(Math.min(1, 30 / d)); wash.set(Math.max(0, Math.min(1, (45 - d) / 30)))
    if (H.smoking) { smokeT -= dt; if (smokeT <= 0) { smokeT = .08; G.nades.sprite(G.nades.dustMat, H.g.localToWorld(V(0, 1.2, -2.4)), 1, 3, { v: V(0, .8, 0), grow: 4, fade: .6, drag: 1 }).material.color.set(0x3e3834) } }
  })
}
// the gate swings in and Varga's car comes through it
function varga(ch) {
  const G = ch.G, S = ch.c4, w = G.world
  ch.line('DR VARGA (RADIO): I said one hour. Get in.', 'v4-varga2', 2.6)
  // open the gate: drop its collider
  const i = w.boxes.findIndex(b => Math.abs(b.min.z - (SZ - .3)) < .01 && Math.abs(b.min.x + 4) < .01); if (i >= 0) w.boxes.splice(i, 1)
  const car = new T.Group()
  const paint = new T.MeshStandardMaterial({ color: 0x1e2326, roughness: .35, metalness: .6 }), dark = new T.MeshStandardMaterial({ color: 0x0b0c0d, roughness: .6 }), glass = new T.MeshStandardMaterial({ color: 0x0a0e10, roughness: .05, metalness: .9 })
  const box = (mat, a, b, c, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), mat); m.position.set(x, y, z); m.castShadow = true; car.add(m); return m }
  box(paint, 1.8, .7, 4.6, 0, .65, 0); box(paint, 1.6, .55, 2.6, 0, 1.25, -.3); box(glass, 1.62, .45, .05, 0, 1.25, 1.02); box(glass, 1.62, .4, .05, 0, 1.25, -1.62)
  for (const [x, z] of [[-.85, 1.4], [.85, 1.4], [-.85, -1.4], [.85, -1.4]]) { const wl = new T.Mesh(new T.CylinderGeometry(.33, .33, .22, 16).rotateZ(Math.PI / 2), dark); wl.position.set(x, .33, z); car.add(wl) }
  for (const x of [-.6, .6]) box(new T.MeshBasicMaterial({ color: new T.Color(6, 5.6, 5) }), .3, .12, .04, x, .78, 2.31)
  for (const x of [-.65, .65]) box(new T.MeshBasicMaterial({ color: new T.Color(4, .2, .1) }), .3, .1, .04, x, .85, -2.31)
  car.traverse(o => { if (o.isMesh) o.frustumCulled = false })
  G.scene.add(car); S.objs.push(car)
  const head = w.lamp(V(), 0xfff0d8, 160, 40, { spot: true, shadow: false }); head.angle = .5; head.target = V()
  let t = 0
  const P = G.player, from = V(0, 0, SZ - 30), gate = V(0, 0, SZ + 9), stopZ = Math.max(SZ + 9, Math.min(-200, P.pos.z - 9)), to = V(Math.max(-14, Math.min(14, P.pos.x * .6)), 0, stopZ)
  const L1 = from.distanceTo(gate), L2 = gate.distanceTo(to), dur = 3 + L2 / 18
  w.update.push(dt => {
    if (S.dead) return
    t += dt; const k = ease(Math.min(1, t / dur)), d = k * (L1 + L2)
    if (d < L1) { car.position.lerpVectors(from, gate, d / L1); car.rotation.y = 0 } else { car.position.lerpVectors(gate, to, (d - L1) / L2); const v = to.clone().sub(gate); car.rotation.y = Math.atan2(v.x, v.z) + (k > .9 ? (k - .9) / .1 * .6 : 0) }
    head.p.copy(car.position).add(V(0, .9, 2.4).applyAxisAngle(V(0, 1, 0), car.rotation.y)); head.target.copy(car.position).add(V(0, 0, 20).applyAxisAngle(V(0, 1, 0), car.rotation.y))
  })
  const ob = G.map.objectives.find(o => o.id === 'car'); if (ob) { ob.reach = [to.x - 2.6, to.z - 2.5, to.x + 2.6, to.z + 2.5]; ob.text = 'Get in Varga\'s car'; G.rtReset?.() } S.carAt = to
}
// in the car: the dawn going by, then the radio beat in the dark
function finale(ch) {
  const G = ch.G, S = ch.c4, ui = ch.h.ui, W = ch.h.W
  G.state = 'scene'; ui.show('scene'); W.rig.visible = false
  if (S.tube) S.tube.visible = false
  if (document.pointerLockElement) document.exitPointerLock()
  let t = 0
  G.scn = {
    sat: .9, dark: 0, ko: 0, lid: 0, glare: .05,
    update: dt => {
      t += dt
      ch.fade(Math.min(1, t / 1.4))
      if (t > 1.6 && !G.scn.a) { G.scn.a = 1; ch.line('VOSS (INTERCEPT): Hollow Ground is gone. He has the files. All of it.', 'v4-interc1', 4.4) }
      if (t > 5 && !G.scn.b) { G.scn.b = 1; ch.line('OVERWATCH (INTERCEPT): Then we move it forward. Tomorrow night. And Voss... this time you finish him yourself.', 'v4-interc2', 6.2, { vol: 1.1 }) }
      if (t > 13.4 && !G.scn.c) { G.scn.c = 1; end(ch) }
    },
  }
}
function end(ch) {
  const G = ch.G
  stop(ch)
  clearTimeout(ch.subT); $('sub').classList.remove('on')
  G.state = 'menu'
  ch.card('CHAPTER 4 COMPLETE', 'Hollow Ground',
    `The files are out of the server and on Nadia's drives: Operation Varek, a second attack at an airfield, carried out by a team wearing TB-07's patches so that the whole world blames the rogue officer on the news. Authorised by SHEPHERD.<br><br>RAVEN is a burnt-out shell on the apron. Carl Richards' and Rick Owens' tags are in Matthews' pocket. And OVERWATCH has moved Varek forward to tomorrow night.<br><br><small>Chapter 5: Take Back the Line.</small>`,
    'Continue to Chapter 5', () => { ch.n = 5; G.chapter.begin(ch.diff, 'night', 5) }, ['Back to menu', () => { ch.active = false; ch.h.toMenu() }])
}
