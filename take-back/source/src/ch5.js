// CHAPTER 5: TAKE BACK THE LINE. Varek Airfield, the night OVERWATCH moved the attack forward to. In the rain
// Matthews goes under the perimeter through the drainage culvert, past airport security (knock them out; they're
// not the enemy), into Hangar Three, where a fake team in TB-07's uniform is about to film a massacre in his name.
// He takes their bodycam, climbs the control tower and puts both tapes on air while Halberd come up the stairs,
// then meets Voss on the roof. Then the man behind it all comes up the stairs: OVERWATCH, Colonel Simon Hale.
// Arrest him, or end it.
// Checkpoints: inside the hangar, the hangar doors, the tower cab, and the cab before the roof.
import * as T from 'three'
import * as A from './audio.js'
import { Soldier, colonelFeet } from './actors.js'
import { V, spawn, later, makeRain } from './storykit.js'
import { wetWorld } from './wet.js'
import { HZ0, HZ1, TOWER, FLOOR, CAB, ROOF } from './maps/airfield.js'
import { sign } from './kit.js'

const $ = id => document.getElementById(id)
const ease = k => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k) }

export function begin(ch, diff) {
  ch.card('CHAPTER 5', 'Take Back the Line',
    `Varek Airfield, a little after midnight, in the rain. Somewhere inside it a team in TB-07's patches is about to shoot up the terminal on camera and give the world its traitor: Officer Matthews, back from the dead.<br><br>Nadia has the Hollow Ground files and his bodycam footage ready to go. She needs a way onto the air: the control tower's uplink. Dr Varga is at the east gate with the engine running.<br><br><small>Airport security aren't the enemy: knock them out with melee. Halberd are.</small>`,
    'Begin', () => ch.h.startMap({ map: 'airfield', time: 'night', squad: 0, diff, chapter: 5, loadTitle: 'Chapter 5 · Varek Airfield' }))
}
function stop(ch) { still(null); const S = ch.c5; if (!S) return; for (const l of S.loops || []) l.stop(.3); S.loops = []; for (const o of S.objs || []) ch.G.scene.remove(o); S.objs = []; S.rain?.dispose(); S.rain = null; S.alarmStop?.(); S.dead = true }
export function quit(ch) { stop(ch) }

const CPS = {
  hangar: { p: V(0, 0, -46.5), yaw: 0, from: 'hangar', groups: [1] },
  tower: { p: V(0, 0, -103), yaw: 0, from: 'apron', groups: [1, 2] },
  cab: { p: V(1.5, CAB, -121.7), yaw: Math.PI, from: 'onair', groups: [1, 2, 3, 4] },
  roof: { p: V(5.9, CAB, -120.6), yaw: 0, from: 'roof', groups: [1, 2, 3, 4] },
}
export function prep(ch, w, map, opts) {
  stop(ch)
  ch.c5 = { loops: [], objs: [], ko: 0, killed: 0 }
  map.kit = { frag: 2, flash: 2, smoke: 2 }; map.loot = true
  map.allies = []
  const cp = CPS[opts.cp]
  if (cp) {
    map.spawn = { p: cp.p.clone(), yaw: cp.yaw }
    map.enemies = map.enemies.filter(e => !cp.groups.includes(e.group))
    map.objectives = map.objectives.slice(map.objectives.findIndex(o => o.id === cp.from))
  }
  screens(ch, w, map)
}

// ----------------------------------------------------------------------------------------------------- start
export function onStart(ch, map, opts) {
  const G = ch.G, S = ch.c5, P = G.player, cam = ch.h.camera, w = G.world
  P.torch = false; ch.h.W.torchOn = false
  S.rain = makeRain(G.scene, G.fast ? 750 : 1600)
  // the storm: every so often lightning lights the cloud deck from inside, and the thunder rolls in a few seconds later
  { let next = 9 + Math.random() * 10, fl = 0, boom = -1
    w.update.push(dt => { const su = G.map.sky?.material.uniforms; if (!su || G.state !== 'play') return
      next -= dt; boom -= dt
      if (next <= 0) { next = 18 + Math.random() * 22; fl = Math.random() < .5 ? .5 : .32; boom = 1.4 + Math.random() * 2.4 }
      if (fl > 0) { fl -= dt; su.flash.value = (fl > .22 && fl < .3) || fl < .12 ? .8 : .15 } else su.flash.value *= Math.exp(-dt * 14)
      if (boom < 0 && boom > -dt * 1.5) A.play('frag', { vol: .22 + Math.random() * .12, rate: .3 + Math.random() * .08 }) }) }
  // wet ground: lamp light smeared across the puddles towards you, rings where the drops land
  { const gr = (x, z, y) => { const v = w.ground(x, z, y + .3, 0); return v < -1e8 ? 0 : v }
    S.wet = wetWorld(G.scene, w.lamps, { keep: l => !map.zone(l.p) && l.p.y < ROOF + 6, ground: gr, dry: (x, z) => map.zone(V(x, cam.position.y, z)) })
    S.objs.push(S.wet.obj); w.update.push(dt => S.wet?.update(dt, cam)) }
  w.update.push(dt => { if (!S.rain) return; const c = cam.position, inside = map.zone(c); S.rain.obj.visible = !inside; if (!inside) S.rain.update(dt, cam) })
  for (const e of G.enemies) if (e.faction === 'guard') guard(ch, e)
  const once = {}, at = (k, test, fn) => w.update.push(() => { if (!once[k] && G.state === 'play' && test(P.pos)) { once[k] = 1; fn() } })
  at('culvert', p => p.z < -4, () => ch.line('MATTHEWS: Fence is lit and wired. Then I go under.', 'v5-matthe1', 2.8))
  at('guards', p => p.z < -23, () => ch.line('NADIA KERR (RADIO): That\'s airport security, not Halberd. Don\'t hurt them if you can help it.', 'v5-kerr1', 4.4))
  at('hangar', p => p.z < -47 && p.z > HZ1, () => setPiece(ch))
  at('stairs', p => p.y > FLOOR * .8 && p.z < -120, () => ch.line('RADIO, VOSS: He\'s in the tower. Lock the stairwell. Hold the cab.', 'v5-voss1', 3.6))
  at('car', p => p.y > FLOOR * 2.6 && p.z < -120, () => arrival(ch))
  if (!opts.cp) opening(ch)
  if (opts.cp === 'roof') S.aired = true
}
function opening(ch) {
  const G = ch.G
  ch.fade(1)
  let t = 0
  G.world.update.push(dt => { if (t < 3) { t += dt; ch.fade(Math.max(0, 1 - t / 2.4)) } })
  later(G, .8, () => ch.line('DR VARGA (RADIO): You came back for me at the hospital. I\'m coming back for you. East gate, engine running.', 'v5-varga1', 5.6))
  later(G, 7.2, () => ch.line('NADIA KERR (RADIO): Tower uplink, top floor. Get me onto it and the whole country sees what you saw.', 'v5-kerr2', 5))
}

// ---------------------------------------------------------------------------------------------- objectives
export function objective(ch, key, i) {
  const G = ch.G, S = ch.c5, id = G.map.objectives[i]?.id
  if (id === 'airside') G.last.cp = 'hangar'
  if (id === 'hangar') ch.line('MATTHEWS: Set\'s down. Where\'s their camera?', 'v5-matthe2', 2.4)
  if (id === 'cam') {
    G.last.cp = 'tower'; G.items?.add('fakecam'); A.play('reload', { vol: .4 }); S.camProp && (S.camProp.visible = false)
    ch.h.ui.toast('Their bodycam: their own footage of the lie')
    ch.line('NADIA KERR (RADIO): That\'s their lie on tape. Put it next to your truth and nobody can look away.', 'v5-kerr3', 4.6)
  }
  if (id === 'stairs') { G.last.cp = 'cab'; onAir(ch) }
  if (id === 'onair') G.last.cp = 'roof'
  if (id === 'roof') voss(ch)
}
export function done(ch, key) {
  if (key === 'airfield') { reveal(ch); return true }
  return false
}

// ------------------------------------------------------------------------------------------ airport security
// They walk their beat with torches. If one sees you he shouts and runs for the alarm; get to him first, or the
// alarm brings Halberd out of the hangar. A rifle butt puts him down without killing him.
function guard(ch, s) {
  const G = ch.G, S = ch.c5, P = G.player
  let pi = 0, wait = 0, spotted = 0, runT = 0
  const hurt = s.damage.bind(s)
  s.damage = (n, head, from, info) => {
    if (s.dead) return
    if (info?.weapon === 'melee') {
      s.dead = true; s.hp = 0; s.ko = true; S.ko++
      s.play(Math.random() < .5 ? 'die1' : 'die2', .12, true); A.play('butt', { pos: s.g.position, vol: .9 })
      ch.sub(S.ko === 1 ? 'Out cold. He\'ll wake up with a headache.' : 'Out cold.', 2)
      return
    }
    hurt(n, head, from, info)
    if (s.dead) { S.killed++; if (S.killed === 1) later(G, .6, () => ch.line('NADIA KERR (RADIO): Matthews... he was just a guard.', 'v5-kerr4', 2.6)) }
  }
  s.script = (dt, me) => {
    const sp = me.g.position
    if (!spotted) {
      if (me.patrol?.length) {
        const tgt = me.patrol[pi], dir = tgt.clone().sub(sp); dir.y = 0
        if (dir.length() < .4) { wait -= dt; me.play('idle', .3); if (wait <= 0) { pi = (pi + 1) % me.patrol.length; wait = 2 + Math.random() * 2 } }
        else { me.face(tgt, dt, 3); me.move(dir.normalize(), 1.1, dt); me.play('patrol', .3, false, .9) }
      } else me.play('idle', .4)
      // he sees you: in front of him, close, nothing in between (crouching in the dark helps)
      const to = P.pos.clone().sub(sp), d = to.length(); to.y = 0; to.normalize()
      const fwd = V(Math.sin(me.yaw), 0, Math.cos(me.yaw))
      const range = P.crouched ? 7 : 13
      if (d < range && (fwd.dot(to) > .35 || d < 2.5) && me.sees(P.eye, range)) { spotted = 1; A.voice('shout', sp); ch.sub('SECURITY: Hey! You! Stop right there!', 2) }
      return
    }
    // he runs for the alarm at the hangar door
    runT += dt
    const goal = V(sp.x < 0 ? -6 : 6, 0, -43), dir = goal.clone().sub(sp); dir.y = 0
    if (dir.length() > .6) { me.face(sp.clone().add(dir), dt, 10); me.move(dir.normalize(), 4.2, dt); me.play('sprint', .15) } else me.play('idle', .3)
    if (runT > 4.5 && !S.alarm) alarm(ch)
  }
}
function alarm(ch) {
  const G = ch.G, S = ch.c5
  S.alarm = true; S.alarmStop = A.siren(18, .05)
  ch.line('RADIO, HALBERD: Alarm at Hangar Three. Get out there.', 'v5-halber1', 2.8)
  for (let i = 0; i < 3; i++) { const s = spawn(G, { p: V(-2 + i * 2, 0, HZ0 + 1.5), yaw: 0, faction: 'halberd', look: ['rifleman', 'scout', 'officer'][i], group: 7 }); s.alert = 1; s.react = 1 + i * .4; s.lastSeen = G.player.pos.clone() }
}

// -------------------------------------------------------------------------------- Hangar Three: the film set
function setPiece(ch) {
  const G = ch.G
  if (G.last.cp === 'tower') return
  ch.line('FAKE TEAM LEADER: Rolling. Remember: say his name, loud and clear.', 'v5-leader1', 3.6)
  later(G, 4.5, () => ch.line('FAKE TEAM: This is for Matthews! TB-07!', 'v5-team1', 2.4))
  later(G, 8, () => ch.line('MATTHEWS: They\'re wearing Carl\'s patch.', 'v5-matthe3', 2.4))
  later(G, 9.8, () => ch.line('RADIO, VOSS: He\'s in the hangar. Burn it if you have to.', 'v5-voss2', 3))
}

// ------------------------------------------------------------------------------------ the screens in the cab
function screen(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h, 0)
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return { c, g, t, draw }
}
// a bodycam frame: his (the trap room, the helicopter at the window) or theirs (the fake team on the set)
function frame(g, W, H, which, t) {
  if (which === 'off') { g.fillStyle = '#0e1a28'; g.fillRect(0, 0, W, H); g.strokeStyle = '#3a5a7a'; g.lineWidth = 2; for (let i = 1; i < 4; i++) { g.beginPath(); g.arc(W * .3, H * .55, i * 22, 0, 7); g.stroke() } g.fillStyle = '#6a9ac0'; g.font = 'bold 16px monospace'; g.fillText('VAREK ATC', W * .55, H * .4); g.fillText('UPLINK  STBY', W * .55, H * .6); return }
  const his = which === 'his'
  const gr = g.createRadialGradient(W / 2, H / 2, 30, W / 2, H / 2, W * .6); gr.addColorStop(0, his ? '#5a4a38' : '#4a4e50'); gr.addColorStop(1, '#0a0908'); g.fillStyle = gr; g.fillRect(0, 0, W, H)
  if (his) { g.fillStyle = '#c8d0d8'; g.fillRect(W * .58, H * .12, W * .3, H * .5); g.fillStyle = '#141210'; g.beginPath(); g.ellipse(W * .72, H * .38, 40, 22, 0, 0, 7); g.fill(); g.fillStyle = '#1a1612'; g.beginPath(); g.ellipse(W * .38, H * .48, 34, 40, 0, 0, 7); g.fill(); g.fillRect(W * .3, H * .6, 90, 140) }
  else { for (let i = 0; i < 3; i++) { g.fillStyle = '#101214'; g.beginPath(); g.ellipse(W * (.3 + i * .2), H * .45, 24, 30, 0, 0, 7); g.fill(); g.fillRect(W * (.3 + i * .2) - 30, H * .55, 60, 120) } g.fillStyle = '#c8c4b4'; g.font = 'bold 26px Arial'; g.fillText('TB-07', W * .44, H * .3) }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .07})`; g.fillRect(Math.random() * W, Math.random() * H, 2, 2) }
  g.fillStyle = '#fff'; g.font = 'bold 15px monospace'
  g.fillText(his ? 'TB07 CAM-02 MATTHEWS' : 'TB07 CAM-?? (VAREK SET)', 10, 20)
  const s = Math.floor(t); g.fillText(`${his ? '04:19' : '00:41'}:${String(s % 60).padStart(2, '0')}  ● REC`, 10, H - 10)
  g.fillStyle = his ? '#d8a020' : '#c02018'; g.fillRect(W - 120, 8, 110, 20); g.fillStyle = '#111'; g.fillText(his ? 'THE TRUTH' : 'THE LIE', W - 112, 23)
}
function screens(ch, w, map) {
  const S = ch.c5
  S.scr = []
  const bezel = new T.MeshStandardMaterial({ color: 0x141618, roughness: .45, metalness: .4 })
  const draw = (sc, which, t) => { const k = sc.c.width / 256; sc.g.save(); sc.g.scale(k, k); frame(sc.g, 256, 160, which, t); sc.g.restore() }
  S.draw = draw
  // two big monitors hung from the ceiling over the north desk: the broadcast, his tape and theirs
  for (const x of [-2.3, 2.3]) {
    const sc = screen(512, 320, () => { }); draw(sc, 'off', 0)
    const ms = new T.Mesh(new T.PlaneGeometry(2.2, 1.3), new T.MeshBasicMaterial({ map: sc.t, toneMapped: false })); ms.position.set(x * 1.15, CAB + 2.3, -117.05); ms.rotation.y = Math.PI; ms.rotateX(-.12); w.add(ms)
    const bz = new T.Mesh(new T.BoxGeometry(2.34, 1.44, .08), bezel); bz.position.set(x * 1.15, CAB + 2.3, -116.98); bz.rotation.x = .12; w.add(bz)
    for (const dx of [-.6, .6]) w.box(bezel, x * 1.15 + dx, CAB + 3.0, -117, .04, .45, .04, { collide: false })
    S.scr.push({ ...sc, ms })
  }
  w.lamp(V(0, CAB + 2.2, -118.2), 0x7aa0d8, 6, 7)
  for (const [x, z, ry] of map.consoles) {
    const sc = screen(256, 160, () => { }); draw(sc, 'off', 0)
    const ms = new T.Mesh(new T.PlaneGeometry(.86, .54), new T.MeshBasicMaterial({ map: sc.t, toneMapped: false })); ms.material.color.setScalar(1.15)
    // upright on a stand at the back of the console, tipped back a little, facing into the room
    const ryy = ry === 0 ? Math.PI : ry === Math.PI ? 0 : Math.PI / 2, n = V(Math.sin(ryy), 0, Math.cos(ryy))
    const bp = V(x, CAB + 1.27, z).addScaledVector(n, -.18)
    ms.position.copy(bp).addScaledVector(n, .03); ms.rotation.set(0, ryy, 0); ms.rotateX(-.1)
    const bz = new T.Mesh(new T.BoxGeometry(.94, .62, .05), bezel); bz.position.copy(bp); bz.rotation.set(0, ryy, 0); bz.rotateX(-.1); w.add(bz)
    const st = new T.Mesh(new T.BoxGeometry(.08, .3, .05), bezel); st.position.copy(bp).add(V(0, -.33, 0)).addScaledVector(n, -.05); st.rotation.y = ryy; w.add(st)
    w.add(ms); S.scr.push({ ...sc, ms })
  }
  // their camera, on the director's table on the set
  const cam = new T.Group(); const b = new T.Mesh(new T.BoxGeometry(.07, .1, .04), new T.MeshStandardMaterial({ color: 0x111214, roughness: .5 })); cam.add(b)
  const l = new T.Mesh(new T.CylinderGeometry(.015, .015, .02, 10), new T.MeshStandardMaterial({ color: 0x050505, roughness: .1, metalness: .8 })); l.rotation.x = Math.PI / 2; l.position.z = .025; cam.add(l)
  const led = new T.Mesh(new T.SphereGeometry(.006, 6, 4), new T.MeshBasicMaterial({ color: new T.Color(5, .2, .1) })); led.position.set(.02, .035, .022); cam.add(led)
  cam.position.set(map.set.x + 6, .8, map.set.z - 8); cam.rotation.set(-Math.PI / 2, 0, .4); w.add(cam); S.camProp = cam
  // a work lamp clamped over the table puts a pool of light on it; a laptop beside the camera shows their take
  { const tx = map.set.x + 6, tz = map.set.z - 8
    const L = w.lamp(V(tx - .3, 2.1, tz - .2), 0xffe8c8, 14, 4, { spot: true, shadow: false }); L.target = V(tx, .78, tz); L.angle = .5
    const arm = new T.MeshStandardMaterial({ color: 0x1a1a1a, roughness: .5, metalness: .5 })
    w.box(arm, tx - .3, .78, tz - .48, .04, 1.3, .04, { collide: false }); w.box(arm, tx - .3, 2.05, tz - .34, .04, .04, .3, { collide: false })
    const shade = new T.Mesh(new T.ConeGeometry(.12, .16, 14, 1, true), arm); shade.position.set(tx - .3, 2.08, tz - .2); w.add(shade)
    const bulb = new T.Mesh(new T.CircleGeometry(.1, 14), new T.MeshBasicMaterial({ color: new T.Color(3, 2.6, 2) })); bulb.rotation.x = Math.PI / 2; bulb.position.set(tx - .3, 2.0, tz - .2); w.add(bulb)
    const lap = screen(256, 160, () => { }); draw(lap, 'theirs', 3)
    w.box(arm, tx - .45, .78, tz - .1, .34, .02, .24, { rot: .3, collide: false })
    const lm = new T.Mesh(new T.PlaneGeometry(.32, .2), new T.MeshBasicMaterial({ map: lap.t, toneMapped: false })); lm.position.set(tx - .5, .91, tz - .21); lm.rotation.y = .3; lm.rotateX(-.2); w.add(lm)
    led.scale.setScalar(1.6)
    // the clutter of a shoot: a clapperboard, coffee, a script, a road case, cable run to the set, a director's chair
    const blk = new T.MeshStandardMaterial({ color: 0x141414, roughness: .6 }), wht = new T.MeshStandardMaterial({ color: 0xd8d4c8, roughness: .7 })
    w.box(blk, tx + .35, .78, tz + .12, .28, .015, .22, { rot: -.5, collide: false }); for (let k = 0; k < 4; k++) w.box(wht, tx + .35 + (k - 1.5) * .06, .797, tz + .02, .03, .004, .05, { rot: -.5, collide: false })
    { const cup = new T.Mesh(new T.CylinderGeometry(.04, .033, .1, 12), wht); cup.position.set(tx + .1, .83, tz + .22); w.add(cup) }
    w.box(new T.MeshStandardMaterial({ color: 0xe8e4d8, roughness: .9 }), tx - .15, .78, tz + .15, .21, .01, .3, { rot: .15, collide: false })
    w.box(blk, tx + 1.3, 0, tz - .4, 1.1, .7, .6, { rot: .2 }); w.box(new T.MeshStandardMaterial({ color: 0x8a8a86, metalness: .7, roughness: .4 }), tx + 1.3, .69, tz - .4, 1.12, .03, .62, { rot: .2, collide: false })
    for (let k = 0; k < 10; k++) w.box(blk, tx - .3 - k * .7, .005, tz + .4 + Math.sin(k * .9) * .3 + k * .45, .7, .012, .025, { rot: .6 + Math.sin(k) * .3, collide: false })
    { const cx = tx - 1.25, cz = tz + .1, wd = new T.MeshStandardMaterial({ color: 0x5a4028, roughness: .7 }), cv = new T.MeshStandardMaterial({ color: 0x1e1e20, roughness: .9 })
      for (const sx of [-.24, .24]) { w.box(wd, cx + sx, 0, cz, .04, .9, .04, { collide: false }); w.box(wd, cx + sx, 0, cz + .4, .04, 1.4, .04, { collide: false }) }
      w.box(cv, cx, .5, cz + .2, .48, .02, .42, { collide: false }); w.box(cv, cx, 1.05, cz + .4, .48, .3, .02, { collide: false })
      sign(w, 'DIRECTOR', cx, 1.2, cz + .425, Math.PI, { w: .4, h: .1, size: 40, bg: '#1e1e20', fg: '#e8e4d8' }) } }
}

// ------------------------------------------------------------------------------------------ the tower: a car
function arrival(ch) {
  const G = ch.G, S = ch.c5
  // headlights sweep across the slit windows; a car door; someone walks in at the bottom
  const w = G.world, L = w.lamp(V(-12, 1, -108), 0xfff0d8, 0, 30, { spot: true, shadow: false }); L.target = V(0, 4, -124)
  let t = 0
  w.update.push(dt => { if (S.dead || t > 6) return; t += dt; L.power = t < 4 ? Math.min(200, t * 200) : Math.max(0, 200 - (t - 4) * 100); L.p.set(-12 + t * 3, 1, -108 - t * 1.5) })
  later(G, 1.5, () => ch.line('NADIA KERR (RADIO): A car\'s just pulled up at the bottom of the tower. Someone\'s just arrived. Not Halberd.', 'v5-kerr5', 4.4))
}

// ---------------------------------------------------------------------------------------------- on air
function onAir(ch) {
  const G = ch.G, S = ch.c5, ui = ch.h.ui
  const ob = G.map.objectives.find(o => o.id === 'onair')
  ch.line('NADIA KERR (RADIO): I see the uplink. Plug me in... got it. Seventy-five seconds and it\'s out. Hold that room.', 'v5-kerr6', 5)
  let t = -5, shown = '', tick = 0
  const wave = n => {
    for (let i = 0; i < n; i++) {
      const s = spawn(G, { p: V(.9 + i * .6, CAB - .6 - i * .5, -123.2 - i * 1.4), yaw: 0, faction: 'halberd', look: ['rifleman', 'scout', 'officer'][i % 3], group: 5, rush: i === 0 })
      s.alert = 1; s.react = .9 + Math.random(); s.lastSeen = G.player.pos.clone()
    }
  }
  const waves = [[6, 2], [22, 3], [40, 2], [56, 3]]
  ob.cond = (G, dt) => {
    t += dt
    for (const wv of waves) if (!wv.done && t > wv[0]) { wv.done = true; wave(wv[1]); if (wv === waves[0]) ch.line('MATTHEWS: Coming up the stairs.', 'v5-matthe4', 1.8) }
    // the screens: off, then his footage, then both side by side once he plugs theirs in
    tick -= dt
    if (tick <= 0 && t > 0) {
      tick = .5
      S.scr.forEach((s, i) => { const which = t < 4 ? 'off' : S.both && i % 2 ? 'theirs' : 'his'; S.draw(s, which, t + i * 7); s.t.needsUpdate = true })
    }
    if (t > 26 && !S.hale1) { S.hale1 = true; ch.line('OVERWATCH (RADIO): Nobody will believe a dead man\'s camera, Matthews.', 'v5-overwa1', 3.6, { vol: 1.1 }) }
    if (t > 31.8 && !S.both) { S.both = true; ch.line('MATTHEWS: They\'ll believe yours.', 'v5-matthe5', 2); A.play('cock', { vol: .4 }); ui.toast('Their bodycam is plugged in: both tapes are going out') }
    if (t > 58 && !S.news) { S.news = true; ch.line('NEWSREADER (ON EVERY SCREEN): ...footage we are receiving now appears to show the attack at Varek being staged, by men wearing the uniform of the unit Officer Matthews served in...', 'v5-screen1', 7, { low: 4200 }) }
    const k = Math.max(0, Math.min(1, t / 75)), alive = G.enemies.filter(e => e.group === 5 && !e.dead).length
    const text = t < 0 ? 'Put the footage on air' : k < 1 ? `On air · uploading ${Math.floor(k * 100)}%` : `It's out · finish them · ${alive} left`
    if (text !== shown) { shown = text; ui.objective(text) }
    if (k >= 1) for (const e of G.enemies) if (e.group === 5 && !e.dead) e.lastSeen = G.player.pos.clone()
    const fin = t >= 75 && waves.every(w => w.done) && alive === 0
    if (fin && !S.aired) { S.aired = true; ch.line('NADIA KERR (RADIO): It\'s out. Every channel. You can\'t pull it back now. Nobody can.', 'v5-kerr7', 4.4); later(G, 5, () => ch.line('RADIO, VOSS: Roof. I\'ll be waiting, Matthews.', 'v5-voss3', 2.6)) }
    return fin
  }
}

// --------------------------------------------------------------------------------------------- Voss, the roof
function voss(ch) {
  const G = ch.G, S = ch.c5, P = G.player
  const ob = G.map.objectives.find(o => o.id === 'voss')
  const v = spawn(G, { p: V(-3, ROOF, -131.2), yaw: 0, faction: 'halberd', look: 'officer', group: 8 })
  v.hp = 900; v.alert = 1; v.react = .6; v.lastSeen = P.pos.clone(); S.voss = v
  for (const [x, z, look] of [[-5.4, -119, 'scout'], [3.2, -132, 'rifleman']]) { const s = spawn(G, { p: V(x, ROOF, z), yaw: 0, faction: 'halberd', look, group: 8 }); s.alert = 1; s.react = 1.2; s.lastSeen = P.pos.clone() }
  ch.line('VOSS: Nothing personal, Matthews. I was paid to finish this.', 'v5-voss4', 3.4)
  later(G, 4, () => ch.line('MATTHEWS: You were paid to kill my team.', 'v5-matthe6', 2.4))
  let shown = ''
  ob.cond = () => {
    const left = G.enemies.filter(e => e.group === 8 && !e.dead).length
    const text = v.dead ? (left ? `Finish them · ${left} left` : 'Voss is down') : `Voss · ${Math.max(0, Math.ceil(v.hp / 9))}%`
    if (text !== shown) { shown = text; ch.h.ui.objective(text) }
    return v.dead && left === 0
  }
}

// ----------------------------------------------------------------------------------------------- the reveal
// Voss is down. Someone comes up the roof stair behind you, slowly, hands open: OVERWATCH.
function reveal(ch) {
  const G = ch.G, S = ch.c5, cam = ch.h.camera, ui = ch.h.ui, W = ch.h.W, P = G.player
  G.state = 'scene'; ui.show('scene'); W.rig.visible = false
  if (document.pointerLockElement) document.exitPointerLock()
  const hale = new Soldier(G, { p: V(5.9, CAB + 1.8, -123), yaw: Math.PI, team: 'ally', look: 'tanaka', faction: 'colonel' })
  hale.hp = 1e9; hale.damage = () => { }; G.allies.push(hale); S.hale = hale
  const start = cam.position.clone(), look0 = cam.position.clone().add(P.fwd)
  const stand = V(4.2, ROOF, -129.2), eye = V(2.75, ROOF + 1.6, -127.9), look = look0.clone()
  // light him like the moment matters: a hard cold rim from the corner lamp behind him, a soft warm key from the hatch
  const w = G.world, rim = w.lamp(V(6.4, ROOF + 2.8, -131.6), 0xc8d8ff, 60, 9, { spot: true, shadow: false }); rim.target = V(4.2, ROOF + 1.4, -129.2); rim.angle = .35
  const key = w.lamp(V(3, ROOF + 1.9, -127.4), 0xffd8b0, 9, 5)
  w.lamp(V(5.1, ROOF + 1.9, -130.1), 0xff3a24, 5, 3)   // a red rim off the mast's obstruction light behind him, to cut him out of the dark
  const strike = w.lamp(V(-2, ROOF + 9, -135), 0xd8e4ff, 0, 30)   // the lightning itself, lighting the roof and him for a frame
  // a fork of lightning far out over the airfield behind him, only there for the flash
  const bolt = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 512; const g = c.getContext('2d')
    const fork = (x, y, ang, len, wd) => { g.lineWidth = wd; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < len; i++) { x += Math.sin(ang) * 14 + (Math.random() - .5) * 22; y += 14 + Math.random() * 8; g.lineTo(x, y); if (Math.random() < .12 && wd > 1.2) { g.stroke(); fork(x, y, ang + (Math.random() - .5) * 1.4, len * .4 | 0, wd * .5); g.beginPath(); g.moveTo(x, y) } } g.stroke() }
    g.strokeStyle = 'rgba(190,210,255,.35)'; g.shadowColor = '#c8d8ff'; g.shadowBlur = 16; fork(64, 0, 0, 24, 9); g.strokeStyle = '#ffffff'; g.shadowBlur = 6; fork(64, 0, 0, 24, 2.5)
    const t = new T.CanvasTexture(c), sp = new T.Sprite(new T.SpriteMaterial({ map: t, color: new T.Color(3, 3, 3.4), blending: T.AdditiveBlending, depthWrite: false, transparent: true, fog: false }))
    const d = V(1.45, 0, -1.3).normalize(); sp.position.set(2.75 + d.x * 260, ROOF + 60, -127.9 + d.z * 260 - 60); sp.scale.set(50, 200, 1); sp.visible = false; G.scene.add(sp); S.objs.push(sp); return sp })()
  let t = 0, walkT = 0
  hale.script = (dt, s) => {
    walkT += dt; colonelFeet.value = s.g.position.y
    // up the last steps and out onto the roof, then he stops and faces you
    const p = s.g.position, path = walkT < 2.6 ? V(5.9, ROOF, -128.8) : stand, dir = path.clone().sub(p); dir.y = 0
    if (dir.length() > .15) { s.face(p.clone().add(dir), dt, 6); s.move(dir.normalize(), 1.1, dt); s.play('patrol', .3, false, .8); p.y = G.world.ground(p.x, p.z, p.y + .6, .8) }
    else { s.face(cam.position, dt, 3); s.play('idle', .5) }
  }
  G.scn = {
    sat: .85, dark: 0, ko: 0, lid: 0, glare: .05,
    update: dt => {
      t += dt; G.scn.t = t
      cam.position.copy(start).lerp(eye, ease(t / 2.4)); const h = hale.g.position.clone().add(V(0, 1.55, 0))
      look.copy(look0).lerp(h, ease((t - .6) / 2.2)); cam.up.set(0, 1, 0); cam.lookAt(look)
      // lightning over the airfield as he turns: two quick flashes that show him whole, the thunder a beat later
      if (G.hemi) { G.scn.h0 ??= G.hemi.intensity; const f = (t > 4.6 && t < 4.8) || (t > 4.94 && t < 5.04) || (t > 9.4 && t < 9.5) ? 24 : 1; G.hemi.intensity = G.scn.h0 * f; if (f > 1 && G.pipe) G.pipe.u.flash.value = 6; if (G.map.sky) { const fu = G.map.sky.material.uniforms.flash; fu.value = f > 1 ? 1 : fu.value * Math.exp(-dt * 14) } strike.power = f > 1 ? 900 : 0; bolt.visible = f > 1 && t < 9; if (bolt.visible) { const c = ch.h.camera, fw = V(0, 0, -1).applyQuaternion(c.quaternion), rt = V(1, 0, 0).applyQuaternion(c.quaternion); fw.y = 0; fw.normalize(); bolt.position.copy(c.position).addScaledVector(fw, 300).addScaledVector(rt, -95); bolt.position.y = c.position.y + 85 }
        if (t > 5.7 && !G.scn.th) { G.scn.th = 1; A.play('frag', { vol: .5, rate: .35 }) } }
      if (t > 1.2 && !G.scn.a) { G.scn.a = 1; ch.line('HALE: Hello, Matthews.', 'v5-hale1', 2); hale.talk = 1.4 }
      if (t > 3.6 && !G.scn.b) { G.scn.b = 1; ch.line('MATTHEWS: Colonel Hale. OVERWATCH. SHEPHERD. All of it, you.', 'v5-matthe7', 3.6) }
      if (t > 7.6 && !G.scn.c) { G.scn.c = 1; ch.line('HALE: Every war needs a reason, Matthews. A rogue officer, a massacre on camera... I gave them one. Three men was a small price.', 'v5-hale2', 6.4, { vol: 1.1 }); hale.talk = 10.4; hale.gestT = { point: 1 } }
      if (t > 15 && G.scn.c === 1) { G.scn.c = 2; hale.gestT = { point: 0 } }
      if (t > 18.6 && !G.scn.d) { G.scn.d = 1; ch.line('MATTHEWS: They were my men. You sent them to die and wrote my name on it.', 'v5-matthe8', 4.4) }
      if (t > 23.4 && !G.scn.e) { G.scn.e = 1; ch.line('HALE: It\'s on every screen now. So go on. Shoot me, and you really are the man on the news.', 'v5-hale3', 5.4, { vol: 1.1 }); hale.talk = 8.3; hale.gestT = { open: 0 } }
      if (t > 26 && G.scn.e === 1) { G.scn.e = 2; hale.gestT = { open: 1 } }
      if (t > 32.4 && !G.scn.f) { G.scn.f = 1; choice(ch) }
    },
  }
}
function choice(ch) {
  const G = ch.G
  if (G.hemi && G.scn?.h0) G.hemi.intensity = G.scn.h0
  G.scn = { sat: .85, dark: 0, ko: 0, lid: 0, glare: .05, update: () => { } }
  ch.card('THE ROOF', 'Arrest him, or end it',
    `Colonel Simon Hale stands at the parapet in the rain with his hands open. Behind him the city's screens are running your footage, and theirs, side by side. Down on the apron the first blue lights are coming through the east gate.<br><br>Carl Richards' and Rick Owens' tags are in your pocket.`,
    'Arrest him', () => ending(ch, 'arrest'), ['End it', () => ending(ch, 'end')])
}
// a painted still behind the epilogue lines: the cemetery at dawn, or the night ferry
function still(kind) {
  let c = document.getElementById('tbStill')
  if (!c) { c = document.createElement('canvas'); c.id = 'tbStill'; c.width = 1280; c.height = 720; Object.assign(c.style, { position: 'fixed', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 4, opacity: 0, transition: 'opacity 2.2s', pointerEvents: 'none', filter: 'contrast(1.05) saturate(.8)' }); document.body.appendChild(c) }
  if (!kind) { c.style.opacity = 0; return }
  const g = c.getContext('2d'), W = 1280, H = 720, R = (a, b) => a + Math.random() * (b - a)
  if (kind === 'cemetery') {
    const sk = g.createLinearGradient(0, 0, 0, H * .62); sk.addColorStop(0, '#5a6878'); sk.addColorStop(.7, '#c8b8a0'); sk.addColorStop(1, '#e8d0a8'); g.fillStyle = sk; g.fillRect(0, 0, W, H)
    g.fillStyle = '#4a5240'; g.beginPath(); g.moveTo(0, H * .56); for (let x = 0; x <= W; x += 40) g.lineTo(x, H * .55 - Math.sin(x * .004) * 18 - R(0, 6)); g.lineTo(W, H); g.lineTo(0, H); g.fill()
    for (let i = 0; i < 26; i++) { const x = R(0, W), h = R(60, 140); g.fillStyle = '#2e3428'; g.beginPath(); g.ellipse(x, H * .55 - h * .6, h * .35, h * .6, 0, 0, 7); g.fill() }   // the tree line
    const gr = g.createLinearGradient(0, H * .56, 0, H); gr.addColorStop(0, '#5a6448'); gr.addColorStop(1, '#2a3022'); g.fillStyle = gr; g.fillRect(0, H * .58, W, H)
    for (let row = 0; row < 5; row++) for (let i = 0; i < 14; i++) {   // rows of white headstones running back
      const k = 1 - row * .17, x = 80 + i * 90 * k + row * 60, y = H * .6 + (4 - row) * 0 + row * -8 + (5 - row) * 22, w = 26 * k, h = 40 * k
      if (x > W) continue; g.fillStyle = `rgba(222,218,206,${.55 + k * .4})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - h + w / 2); g.arc(x + w / 2, y - h + w / 2, w / 2, Math.PI, 0); g.lineTo(x + w, y); g.fill()
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, y, w, 3 * k) }
    for (const [x, n] of [[760, 'C. RICHARDS'], [880, 'R. OWENS']]) {   // the two new ones in front, flowers, the tags on one
      g.fillStyle = '#ece8dc'; g.beginPath(); g.moveTo(x, 640); g.lineTo(x, 520); g.arc(x + 45, 520, 45, Math.PI, 0); g.lineTo(x + 90, 640); g.fill()
      g.fillStyle = '#5a564c'; g.font = 'bold 15px serif'; g.textAlign = 'center'; g.fillText(n, x + 45, 548); g.fillText('TB-07', x + 45, 570); g.textAlign = 'left'
      g.fillStyle = '#3a2a1a'; g.fillRect(x - 10, 640, 110, 20); g.fillStyle = '#b02a2a'; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(x + 10 + k * 14, 636, 6, 0, 7); g.fill() } }
    g.strokeStyle = '#c8c8c0'; g.lineWidth = 2; g.beginPath(); g.moveTo(912, 520); g.quadraticCurveTo(925, 560, 938, 520); g.stroke(); g.fillStyle = '#d0d0c8'; g.fillRect(919, 556, 12, 18)
    g.fillStyle = '#16181a'; g.beginPath(); g.ellipse(560, 420, 22, 26, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(520, 450); g.lineTo(600, 450); g.lineTo(612, 600); g.lineTo(590, 720); g.lineTo(530, 720); g.lineTo(508, 600); g.fill()   // Matthews from behind
  } else {
    // from the stern rail of a night ferry: the deck light behind you, the wake running back to the coast's last lights
    const sk = g.createLinearGradient(0, 0, 0, H * .46); sk.addColorStop(0, '#04060b'); sk.addColorStop(1, '#1a2232'); g.fillStyle = sk; g.fillRect(0, 0, W, H)
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${R(.08, .55)})`; g.fillRect(R(0, W), R(0, H * .42), 1.4, 1.4) }
    { const mg = g.createRadialGradient(640, 150, 4, 640, 150, 90); mg.addColorStop(0, 'rgba(240,240,230,.9)'); mg.addColorStop(.18, 'rgba(230,232,225,.6)'); mg.addColorStop(.22, 'rgba(180,190,210,.12)'); mg.addColorStop(1, 'rgba(160,170,200,0)'); g.fillStyle = mg; g.fillRect(540, 50, 200, 200); g.fillStyle = 'rgba(200,200,190,.35)'; g.beginPath(); g.arc(634, 146, 5, 0, 7); g.arc(646, 156, 3, 0, 7); g.fill() }   // the moon the path on the water comes from
    g.fillStyle = '#0a0e14'; g.beginPath(); g.moveTo(0, H * .46); for (let x = 0; x <= W; x += 30) g.lineTo(x, H * .46 - Math.max(0, Math.sin(x * .006 + 1) * 10) - R(0, 3)); g.lineTo(W, H * .47); g.lineTo(0, H * .47); g.fill()
    for (let i = 0; i < 70; i++) { const x = R(80, 700); g.fillStyle = `rgba(255,${R(170, 220) | 0},120,${R(.35, .9)})`; g.fillRect(x, H * .455 - R(0, 6), 2, 2) }   // the coast falling away
    g.fillStyle = 'rgba(255,240,200,.9)'; g.beginPath(); g.arc(1010, H * .44, 2.4, 0, 7); g.fill(); { const lb = g.createLinearGradient(1010, 0, 1280, 0); lb.addColorStop(0, 'rgba(255,240,200,.16)'); lb.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = lb; g.beginPath(); g.moveTo(1010, H * .44); g.lineTo(1280, H * .41); g.lineTo(1280, H * .465); g.fill() }   // a lighthouse
    const sea = g.createLinearGradient(0, H * .47, 0, H); sea.addColorStop(0, '#0c141e'); sea.addColorStop(1, '#020306'); g.fillStyle = sea; g.fillRect(0, H * .47, W, H)
    for (let i = 0; i < 900; i++) { const y = R(H * .47, H), k = (y - H * .47) / (H * .53); g.fillStyle = `rgba(150,180,210,${R(.02, .09) * (1 - k * .4)})`; g.fillRect(R(0, W), y, R(6, 50) * (.3 + k * 2), 1 + k) }
    // the wake: churned white water boiling out from under the stern, spreading and breaking up as it runs back
    for (let i = 0; i < 5200; i++) { const k = Math.pow(Math.random(), 1.6), y = H * .47 + (1 - k) * H * .53, half = 10 + (1 - k) * 360
      const u = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5, x = 640 + u * half * (1 + Math.sin(y * .05 + u * 3) * .08), a = (1 - Math.abs(u) * .7) * R(.05, .28) * (.5 + (1 - k) * .8)
      g.fillStyle = `rgba(214,228,236,${a})`; g.beginPath(); g.ellipse(x, y, R(2, 9) * (.3 + (1 - k) * 1.6), .7 + (1 - k) * 1.8, 0, 0, 7); g.fill() }
    // a dark trough either side of the foam and a few bright breaking crests
    for (let i = 0; i < 160; i++) { const k = Math.random(), y = H * .5 + k * H * .5, x = 640 + (Math.random() < .5 ? -1 : 1) * (30 + k * 330) * R(.85, 1.1); g.fillStyle = `rgba(240,248,252,${R(.15, .45)})`; g.fillRect(x, y, R(4, 16) * (.4 + k), 1 + k * 1.5) }
    // the stern rail and deck, lit from a lamp behind you
    const dk = g.createLinearGradient(0, 600, 0, H); dk.addColorStop(0, '#2a2620'); dk.addColorStop(1, '#100e0c'); g.fillStyle = dk; g.fillRect(0, 640, W, H)
    for (let x = -600; x < W + 600; x += 46) { g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 2; g.beginPath(); g.moveTo(640 + (x - 640) * .55, 640); g.lineTo(x, H); g.stroke() }   // deck planks running back
    g.fillStyle = '#c8b898'; g.fillRect(0, 560, W, 9); g.fillStyle = '#6a604e'; g.fillRect(0, 569, W, 4); for (let x = 20; x < W; x += 110) { g.fillStyle = '#8a7e66'; g.fillRect(x, 560, 9, 90) } g.fillStyle = '#7a705a'; g.fillRect(0, 606, W, 5)
    { const lg = g.createRadialGradient(260, 470, 10, 260, 560, 620); lg.addColorStop(0, 'rgba(255,200,130,.35)'); lg.addColorStop(1, 'rgba(255,200,130,0)'); g.fillStyle = lg; g.fillRect(0, 520, W, 200) }   // the deck lamp behind, over the left shoulder
    g.strokeStyle = '#8a8a86'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(752, 562); g.quadraticCurveTo(746, 610, 744, 650); g.stroke(); g.beginPath(); g.moveTo(768, 562); g.quadraticCurveTo(772, 606, 776, 640); g.stroke(); g.beginPath(); g.ellipse(760, 564, 10, 5, 0, Math.PI, 0); g.stroke()
    for (const [x, y, r] of [[738, 650, -.3], [772, 642, .25]]) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = '#b8bcc0'; g.fillRect(-9, 0, 18, 28); g.fillStyle = 'rgba(255,240,210,.6)'; g.fillRect(-9, 0, 4, 28); g.restore() }   // Richards's and Owens's tags
    g.strokeStyle = '#d84a2a'; g.lineWidth = 16; g.beginPath(); g.arc(1080, 600, 44, 0, 7); g.stroke(); g.strokeStyle = '#e8e0d0'; g.lineWidth = 16; for (let q = 0; q < 4; q++) { g.beginPath(); g.arc(1080, 600, 44, q * Math.PI / 2 + .2, q * Math.PI / 2 + .6); g.stroke() }   // a lifebuoy on the rail
  }
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .05})`; g.fillRect(Math.random() * W, Math.random() * H, 2, 2) }
  const v = g.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, W * .7); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.8)'); g.fillStyle = v; g.fillRect(0, 0, W, H)
  requestAnimationFrame(() => { c.style.opacity = 1 })
}

function ending(ch, kind) {
  const G = ch.G, S = ch.c5, ui = ch.h.ui
  ui.show('scene'); G.state = 'scene'
  let t = 0
  const say = (at, k, text, dur, vo) => { if (t > at && !G.scn[k]) { G.scn[k] = 1; ch.line(text, vo || null, dur) } }
  if (kind === 'end') { A.gunshot('pistol', false); ch.fade(1) }
  else A.siren(20, .04)
  G.scn = {
    sat: .8, dark: 0, ko: 0, lid: 0, glare: .05,
    update: dt => {
      t += dt
      if (kind === 'arrest') {
        ch.fade(ease((t - 9) / 1.6))
        say(.4, 'a', 'MATTHEWS: Hands behind your head, Colonel. You\'re going to stand in front of everyone you lied to.', 4.8, 'v5-end-m1')
        say(5.6, 'b', 'HALE: ...You\'ll regret this.', 2.4, 'v5-end-hale')
        if (t > 10.6 && !G.scn.s) { G.scn.s = 1; still('cemetery') }
        say(11, 'c', 'Three weeks later. A cemetery outside the town where Carl Richards grew up.', 4.4)
        say(15.8, 'd', 'MATTHEWS: I brought you home. Both of you. We\'re home.', 4)
        if (t > 21 && !G.scn.z) { G.scn.z = 1; credits(ch, kind) }
      } else {
        say(1.6, 'a', 'One shot. Then only the rain.', 3)
        if (t > 5.2 && !G.scn.s) { G.scn.s = 1; still('ferry') }
        say(5.6, 'b', 'A week later. A night ferry, somewhere out on dark water.', 3.8)
        say(10, 'c', 'NADIA KERR (PHONE): The tapes are everywhere. They\'re calling you a whistleblower now, and a murderer. Where will you go?', 6, 'v5-end-kerr')
        say(16.4, 'd', 'MATTHEWS: Somewhere they can\'t find on a map.', 3, 'v5-end-m3')
        if (t > 20.5 && !G.scn.z) { G.scn.z = 1; credits(ch, kind) }
      }
    },
  }
}
function credits(ch, kind) {
  const G = ch.G, S = ch.c5
  stop(ch)
  clearTimeout(ch.subT); $('sub').classList.remove('on')
  G.state = 'menu'
  const ko = S.ko, killed = S.killed
  ch.card('THE END', kind === 'arrest' ? 'Take Back the Line' : 'Off the Map',
    `${kind === 'arrest'
      ? 'Colonel Simon Hale was taken off the tower roof in handcuffs, live on the same channels that had called Matthews a traitor. Operation Varek never happened. Halberd Group\'s contracts were frozen within the week.'
      : 'Colonel Simon Hale died on the roof of the Varek tower. The footage went out anyway, both tapes, side by side. The man on the news is still the man on the news: only now nobody is sure which way to tell it.'}<br><br>The bodycam ran until the end. Timecode 04:19:22, the night it all started, to the last frame.<br><br>Security guards knocked out: ${ko}. Killed: ${killed}.<br><br><small>TAKE BACK · story, levels and code made with Claude for Philip · voices by ElevenLabs (Chapters 1 and 3) and ChatGPT (Chapters 2, 4 and 5) · props: NVIDIA SimReady Assets (huggingface.co/datasets/nvidia/simready-assets), CC BY 4.0, simplified and re-textured for TAKE BACK. In memory of Carl Richards and Rick Owens, TB-07.</small>`,
    'Back to menu', () => { ch.active = false; ch.h.toMenu() })
}
