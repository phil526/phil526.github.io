// CHAPTER 1: the story mission. A squad of three is sent to rescue a kidnapped scientist and recover the intel.
// Spotted at the checkpoint, they fight through the courtyard into the main house and climb three floors to the
// room where the hostage should be. It is a trap: a helicopter rises outside the window and opens fire, the team
// mates fall, the officer is hit, realises they were sold out, and the lights go out. He comes round on a trolley
// being rushed down a hospital corridor into surgery, then passes out again.
// This file holds the chapter flow, the two scripted scenes, the helicopter and the opening alarm.
import * as T from 'three'
import * as A from './audio.js'
import { glow, cone } from './kit.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
const $ = id => document.getElementById(id)
const ease = k => k <= 0 ? 0 : k >= 1 ? 1 : k * k * (3 - 2 * k)
const lerpAng = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k
// call signs for the two team mates (placeholders until Philip names them)
export const SQUAD = ['RICHARDS', 'OWENS']   // Carl Richards and Rick Owens; the player is Officer Matthews

// ------------------------------------------------------------------------------------------- the helicopter
// A twin-skid utility gunship of our own: a dark grey pod with a tinted canopy, a tapered tail boom and fin,
// stub wings with rocket pods, a chin gun and a searchlight. The rotors spin as blurred discs with four blades.
export function makeHeli() {
  const g = new T.Group()
  const body = new T.MeshStandardMaterial({ color: 0x2b2f2c, roughness: .55, metalness: .45 })
  const dark = new T.MeshStandardMaterial({ color: 0x141515, roughness: .6, metalness: .5 })
  const glass = new T.MeshStandardMaterial({ color: 0x0a0f12, roughness: .08, metalness: .9, emissive: 0x0a1418, emissiveIntensity: .6 })
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; g.add(m); return m }
  // the nose points along +z
  const pod = add(new T.CapsuleGeometry(1.05, 2.6, 8, 20), body, 0, 0, 0, Math.PI / 2); pod.scale.set(1, 1, .92)
  add(new T.SphereGeometry(1.0, 20, 14, 0, Math.PI * 2, 0, Math.PI * .55), glass, 0, .15, 1.55, Math.PI / 2 + .35).scale.set(.95, 1, .85)
  add(new T.BoxGeometry(1.5, .5, 2.4), body, 0, 1.05, -.2)                              // engine deck
  for (const sd of [-1, 1]) add(new T.CylinderGeometry(.22, .26, 1.2, 12), dark, sd * .55, 1.25, -.5, Math.PI / 2) // intakes
  const boom = add(new T.CylinderGeometry(.2, .42, 5.4, 12), body, 0, .45, -4.2, Math.PI / 2)
  add(new T.BoxGeometry(.12, 1.5, 1.0), body, 0, 1.1, -6.7, -.35)                       // fin
  add(new T.BoxGeometry(1.8, .08, .5), body, 0, .6, -6.4)                               // tail plane
  // stub wings, rocket pods and a chin gun
  for (const sd of [-1, 1]) {
    add(new T.BoxGeometry(1.4, .1, .7), body, sd * 1.4, .05, -.1, 0, 0, sd * -.08)
    add(new T.CylinderGeometry(.2, .2, 1.1, 10), dark, sd * 1.95, -.2, -.05, Math.PI / 2)
    // skids
    add(new T.CylinderGeometry(.05, .05, 3.6, 8), dark, sd * .95, -1.35, .1, Math.PI / 2)
    for (const z of [-.8, .9]) add(new T.CylinderGeometry(.04, .04, .7, 6), dark, sd * .82, -1.0, z, 0, 0, sd * .35)
  }
  const turret = add(new T.SphereGeometry(.28, 12, 10), dark, 0, -.75, 1.9)
  const barrel = new T.Group(); barrel.position.set(0, -.8, 2.05); g.add(barrel)
  for (const a of [0, 2.1, 4.2]) { const b = new T.Mesh(new T.CylinderGeometry(.03, .03, .9, 6), dark); b.rotation.x = Math.PI / 2; b.position.set(Math.cos(a) * .06, Math.sin(a) * .06, .45); barrel.add(b) }
  const muzzle = new T.Object3D(); muzzle.position.set(0, 0, .95); barrel.add(muzzle)
  // searchlight under the nose
  const lamp = add(new T.CylinderGeometry(.16, .2, .25, 12), dark, .55, -.85, 1.5, Math.PI / 2)
  const lens = new T.Mesh(new T.CircleGeometry(.15, 16), new T.MeshBasicMaterial({ color: 0xffffff })); lens.position.set(.55, -.85, 1.63); g.add(lens)
  // navigation lights
  const nav = (c, x, y, z) => { const s = new T.Mesh(new T.SphereGeometry(.06, 8, 6), new T.MeshBasicMaterial({ color: c })); s.position.set(x, y, z); g.add(s); return s }
  const beacon = nav(0xff2010, 0, 1.4, -1.2); nav(0xff2010, -2.05, .1, -.1); nav(0x20ff40, 2.05, .1, -.1)
  // rotors: a faint disc for the blur and four thin blades
  const mast = new T.Group(); mast.position.set(0, 1.55, -.1); g.add(mast)
  const disc = new T.Mesh(new T.CircleGeometry(5.6, 40), new T.MeshBasicMaterial({ color: 0x101010, transparent: true, opacity: .22, depthWrite: false, side: T.DoubleSide })); disc.rotation.x = -Math.PI / 2; mast.add(disc)
  const blades = new T.Group(); mast.add(blades)
  for (let i = 0; i < 4; i++) { const b = new T.Mesh(new T.BoxGeometry(.28, .04, 5.5), dark); b.position.z = 2.75; const p = new T.Group(); p.rotation.y = i * Math.PI / 2; p.add(b); blades.add(p) }
  const tail = new T.Group(); tail.position.set(.15, 1.15, -6.75); g.add(tail)
  const td = new T.Mesh(new T.CircleGeometry(.9, 24), disc.material); td.rotation.y = Math.PI / 2; tail.add(td)
  for (let i = 0; i < 2; i++) { const b = new T.Mesh(new T.BoxGeometry(.03, 1.7, .14), dark); b.rotation.x = i * Math.PI / 2; tail.add(b) }
  g.traverse(o => { if (o.isMesh) o.frustumCulled = false })
  return {
    g, muzzle, lens, beacon,
    spin(dt, t) { blades.rotation.y += dt * 28; tail.rotation.x += dt * 40; beacon.visible = (t * 1.4 % 1) < .15 },
    muzzleWorld() { return muzzle.getWorldPosition(V()) },
    lampWorld() { return lens.getWorldPosition(V()) },
  }
}

// ------------------------------------------------------------------------------------------- the chapter
export class Chapter {
  constructor(G, h) {
    this.G = G; this.h = h   // h: startMap, toMenu, ui, camera, pipe, W
    this.active = false
  }
  // the Chapter 1 card on the menu sends us here
  begin(diff, time = 'night') {
    this.active = true; this.diff = diff; this.time = time === 'day' ? 'day' : 'night'
    this.card('CHAPTER 1', 'Take Back',
      `A scientist has been taken from a research site, together with the intel he was carrying. A team of three is sent in ${this.time === 'day' ? 'by day' : 'at night'} to bring both back.<br><br>Intel puts him in the main house of a guarded compound. Get past the checkpoint, through the courtyard and into the house, then find him.<br><br><small>You are Officer Matthews. With you: Carl Richards and Rick Owens.</small>`,
      'Begin', () => this.h.startMap({ map: 'checkpoint', time: this.time, squad: 2, diff, chapter: 1 }))
  }
  // a full-screen story card with one button
  card(kicker, title, body, btn, go) {
    $('stK').textContent = kicker; $('stT').textContent = title; $('stB').innerHTML = body
    const b = $('stGo'); b.textContent = btn; b.onclick = () => { A.menuGo(); go() }
    this.h.ui.show('story')
    if (document.pointerLockElement) document.exitPointerLock()
  }
  // called by startMap once a chapter map is built
  onStart(map, opts) {
    const G = this.G
    if (opts.map === 'checkpoint') {
      map.objectives[0].text = 'You have been spotted: fight through the checkpoint'
      map.objectives[map.objectives.length - 1].text = 'Get to the main house door'
      this.spotted(map)
    }
    if (opts.map === 'house') { this.house = map; setTimeout(() => this.active && this.G.state === 'play' && this.line(`${SQUAD[0]}: We're in. Stairs at the back. Keep moving up.`, 'vo-inside'), 1600) }
  }
  // an objective was just completed on a chapter map
  objective(key, i) {
    if (key !== 'house') return
    if (i === 2) this.line(`${SQUAD[1]}: Offices are clear. Keep going, next floor.`, 'vo-offices', 4.2)
    if (i === 4) this.line(`${SQUAD[0]}: Top floor. He should be through that door.`, 'vo-topfloor', 3)
  }
  // a subtitle with its recorded line (the subtitle still shows if the sound has not loaded)
  line(text, vo, dur, o) { this.sub(text, dur ?? 3); if (vo) A.say(vo, o); this.G.commsT = Math.max(this.G.commsT || 0, (dur ?? 3) + .6) }
  // the opening: a searchlight on the hut roof swings round onto the team, the siren starts, the post opens fire
  spotted(map) {
    const G = this.G, w = G.world
    const p = V(-8.2, 3.6, 3.2)
    const L = w.lamp(p, 0xf2f4ff, 0, 60, { spot: true, shadow: true }); L.angle = .16; L.target = V(-20, 0, 10)
    const s = glow(w, p, 0xe8eeff, 0); const head = new T.Mesh(new T.CylinderGeometry(.22, .28, .5, 12), new T.MeshStandardMaterial({ color: 0x222222, metalness: .6, roughness: .5 }))
    head.position.copy(p); head.rotation.z = Math.PI / 2; w.add(head)
    let t = 0, lit = false, stopSiren = null; this.pushed = false
    const day = this.time === 'day'
    w.update.push(dt => {
      t += dt
      // a slow sweep across the road, then it finds you
      const P = G.player.pos
      if (t < 2.4) { const a = -1.1 + t * .55; L.target.set(p.x + Math.sin(a) * 30, 0, p.z + Math.cos(a) * 30) }
      else L.target.lerp(P.clone().add(V(0, .8, 0)), Math.min(1, dt * (t < 3.2 ? 3 : 6)))
      L.power = Math.min(day ? 60 : 260, t * 400); s.scale.setScalar(Math.min(day ? 1.2 : 3, t * 4))
      head.lookAt(L.target); head.rotateX(Math.PI / 2)
      if (t > 2.9 && !lit) {
        lit = true; stopSiren = A.siren(16, .045); A.voice('shout', V(-5, 0, 4))
        G.contact = true
        for (const e of G.enemies) if (e.group === 1) { e.alert = 1; e.react = .6 + Math.random() * .8; e.lastSeen = P.clone() }
        this.h.ui.objective(map.objectives[0].text)
        if (this.time === 'day') this.line(`${SQUAD[0]}: Contact! The tower's seen us, they're opening up!`, 'vo-spotted-day', 3)
        else this.line(`${SQUAD[0]}: Searchlight! They've made us!`, 'vo-spotted', 2.6)
      }
      if (t > 6.5 && !this.pushed) { this.pushed = true; this.line(`${SQUAD[1]}: Push through! Get to the courtyard!`, 'vo-push', 2.6) }
    })
    this.stopSiren = () => stopSiren && stopSiren()
  }
  // a map's last objective is done
  done(key) {
    if (key === 'checkpoint') { this.stopSiren?.(); this.h.startMap({ ...this.G.last, map: 'house', loadTitle: 'Chapter 1 · The main house' }); return true }
    return false
  }
  sub(text, dur = 3.5) {
    const s = $('sub'); s.textContent = text; s.classList.add('on'); clearTimeout(this.subT); this.subT = setTimeout(() => s.classList.remove('on'), dur * 1000)
  }
  fade(k) { $('fade').style.opacity = k }
  quit() { this.active = false; A.hush(); this.stopSiren?.(); this.rotor?.stop(); this.rotor = null; A.muffle(false); this.fade(0); $('sub').classList.remove('on') }

  // ----------------------------------------------------------------------------------------- the trap
  trap() {
    const G = this.G, P = G.player, cam = this.h.camera, W = this.h.W, map = this.house, TR = map.trap
    G.state = 'scene'; this.h.ui.show('scene')
    if (document.pointerLockElement) document.exitPointerLock()
    const Y = TR.y
    // the team mates come in behind you and stop
    const spots = [V(-1.3, Y, -79.4), V(2.2, Y, -78.4)]
    G.allies.forEach((a, i) => {
      if (a.g.position.distanceTo(spots[i]) > 3) a.g.position.copy(spots[i]).add(V(0, 0, 2.2))
      a.script = (dt, s) => {
        if (s.scriptDead) return
        const to = spots[i].clone().sub(s.g.position); to.y = 0
        if (to.length() > .3) { s.move(to.normalize(), 1.4, dt); s.play('aimWalk') } else s.play(i ? 'aim' : 'ready', .4)
        s.face(this.hp ? this.hp.clone() : V(spots[i].x, 0, TR.z1 - 5), dt, 4)
      }
    })
    for (const e of G.enemies) e.dead = true
    // the helicopter waits below the window
    const H = makeHeli(); H.g.position.set(-2, Y - 14, TR.z1 - 11); H.g.rotation.y = 0; G.scene.add(H.g); this.heli = H
    const spot = G.world.lamp(V(0, Y, TR.z1 - 8), 0xf6f8ff, 0, 70, { spot: true, shadow: true }); spot.angle = .34
    spot.target = V(0, Y + 1, TR.z0)
    const flare = glow(G.world, V(), 0xffffff, 0)
    const beam = cone(G.world, V(), 9, 2.2, 0xe8eeff, 0, V(0, 0, 1))
    this.rotor = A.rotor()
    const start = { yaw: P.yaw, pitch: P.pitch, pos: cam.position.clone() }
    const yaw0 = 0   // looking at the window (-z)
    let t = 0, fireT = 0, downed = [false, false], hitMe = false, lines = {}
    const say = (at, text, dur, vo, o) => { if (t >= at && !lines[at]) { lines[at] = 1; this.line(text, vo, dur, o) } }
    // the team searches the room first (chair, tray, camera, table), then the rotors come: D shifts everything after
    const D = 8.6
    const aim = (x, y, z) => { const c = start.pos, dx = x - c.x, dz = z - c.z; return { yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(y - c.y, Math.hypot(dx, dz)) } }
    const looks = [[0, aim(0, Y + .5, -80.5)], [3.4, aim(1, Y + .1, -80.2)], [6.2, aim(-4.7, Y + .85, -83.4)], [9.4, aim(-2.4, Y + 1.3, -78.3)], [D + 4.6, { yaw: yaw0 + .05, pitch: .02 }]]
    const room = () => V((Math.random() - .5) * 12, Y + .3 + Math.random() * 2.6, TR.z0 - .5 - Math.random() * 9)
    G.scn = {
      sat: 1, dark: 0,
      update: dt => {
        t += dt
        const u = this.h.pipe.u
        // camera: turn to face the window, then (once hit) drop to the floor and tip over
        let yaw = start.yaw, pitch = start.pitch
        for (const [at, L] of looks) if (t > at) { const k = ease((t - at) / 1.6); yaw = lerpAng(yaw, L.yaw, k); pitch += (L.pitch - pitch) * k }
        let px = start.pos.x, py = start.pos.y, pz = start.pos.z, roll = 0
        if (t > D + 9.2) { const f = ease((t - D - 9.2) / 1.3); py -= f * 1.2; roll = f * 1.3; pitch += (-.06 - pitch) * f; yaw += f * .15 }
        cam.position.set(px, py, pz); cam.rotation.set(pitch, yaw, roll, 'YXZ')
        P.pos.set(px, Y, pz)
        // dialogue
        say(.6, `${SQUAD[0]}: Room's empty. Where's the package?`, 2.6, 'vo-empty')
        say(3.4, `${SQUAD[1]}: Chair, cut ropes, food... like someone was kept here.`, 4.6, 'vo-signs')
        say(8.6, 'MATTHEWS: No. It\'s staged. There was never anyone here.', 4.6, 'vo-staged')
        say(D + 5, `${SQUAD[0]}: Rotors! Helicopter, outside the window!`, 2.6, 'vo-heli')
        // rotor noise rises from below, then the helicopter climbs into the window
        this.rotor.set(Math.min(1, Math.max(0, (t - D - 2.6) / 4)))
        const rise = ease((t - D - 5.4) / 2.6)
        H.g.position.set(-3 + rise * 3.4, Y - 14 + rise * 15.7, TR.z1 - 10 + rise * 3.4)
        H.g.rotation.set(.1 - rise * .08, .5 - rise * .32, Math.sin(t * .9) * .04)
        H.spin(dt, t)
        const lp = H.lampWorld(), on = rise > .6 ? 1 : 0; spot.p.copy(lp); spot.power = on * 1100; flare.position.copy(lp); flare.scale.setScalar(on * (5 + Math.random() * .4))
        beam.position.copy(lp); beam.quaternion.setFromUnitVectors(V(0, -1, 0), spot.target.clone().sub(lp).normalize()); beam.material.uniforms.k.value = on * .09
        spot.target.lerp(t < D + 9 ? cam.position.clone().add(V(Math.sin(t * 1.3) * 2.5, -.5, 0)) : cam.position.clone(), Math.min(1, dt * 3))
        this.hp = H.g.position.clone()
        // the gun opens up: glass first, then the room, then the team, then you
        if (t > D + 7.6 && t < D + 11.6) {
          fireT -= dt
          if (fireT <= 0) {
            fireT = .06 + Math.random() * .03
            const from = H.muzzleWorld(), to = room()
            G.fx.tracer(from, to, true); A.heavyGun(from)
            const d = to.clone().sub(from).normalize(), hh = G.world.ray(from, d, 40); if (hh) G.fx.impact(from.clone().addScaledVector(d, hh.t), hh.n)
            if (Math.random() < .3) G.fx.blood(to, d, G.world)
          }
          if (t > D + 7.7) for (const pn of map.panes) if (pn.visible) { pn.visible = false; A.play('glass', { pos: pn.position, vol: .9 }) }
        }
        G.allies.forEach((a, i) => {
          const at = D + 8.3 + i * .65
          if (t > at && !downed[i]) { downed[i] = true; a.scriptDead = true; a.die(false); G.fx.blood(a.chestP, V(0, 0, 1), G.world) }
        })
        if (t > D + 9.15 && !hitMe) { hitMe = true; P.hurt = 1; P.jolt = 2; A.voice('hurt'); A.noise({ len: .2, freq: 180, q: .5, vol: .6 }); W.rig.visible = false; G.fx.blood(cam.position.clone().add(V(0, -.3, -.4)), V(0, -.2, 1), G.world) }
        if (hitMe) { P.hurt = Math.max(P.hurt, .55 + Math.sin(t * 2.2) * .2); A.muffle(true) }
        // the colour drains, the radio speaks, the lights go out
        G.scn.sat = 1 - ease((t - D - 9.5) / 3) * .85
        G.scn.dark = ease((t - D - 10) / 3) * .6
        say(D + 12, 'RADIO, UNKNOWN VOICE: Package delivered. Nobody walks out of there.', 3.4, 'vo-radio', { vol: 1.1 })
        say(D + 15.6, 'MATTHEWS: They knew we were coming... we were sold out.', 3.6, 'vo-sold', { low: 2600 })
        if (t > D + 11.6) this.rotor.set(.7)
        this.fade(ease((t - D - 17.8) / 2))
        if (t > D + 20.4) { G.scene.remove(H.g); this.rotor.stop(); this.rotor = null; this.hospital() }
      },
    }
  }

  // ----------------------------------------------------------------------------------------- the hospital
  async hospital() {
    const G = this.G, cam = this.h.camera, W = this.h.W
    $('sub').classList.remove('on')
    await this.h.startMap({ map: 'hospital', time: 'night', diff: this.diff, chapter: 1, scene: true, squad: 0, loadTitle: '', keepFade: true })
    W.rig.visible = false
    G.state = 'scene'; this.h.ui.show('scene')
    if (document.pointerLockElement) document.exitPointerLock()
    G.player.hurt = .5
    // the back corridor runs along -z; the trolley rolls down it with you on your back
    const z0 = -14, z1 = -40, x = -.7
    let t = 0, lines = {}
    const say = (at, text, dur, vo, o) => { if (t >= at && !lines[at]) { lines[at] = 1; this.line(text, vo, dur, o) } }
    // the medics walking alongside: two of the squad models, blurred like every face
    const { Soldier } = await import('./actors.js')
    const medics = [new Soldier(G, { p: V(x - .85, 0, z0 + .3), yaw: Math.PI, team: 'ally', look: 'scout' }), new Soldier(G, { p: V(x + .85, 0, z0 - .6), yaw: Math.PI, team: 'ally', look: 'rifleman' })]
    medics.forEach((m, i) => { m.script = (dt, s) => { s.play('march', .3, false, 1.15) }; G.allies.push(m) })
    // tube lights along the ceiling, sliding past overhead (one in three dead)
    const tubeM = new T.MeshBasicMaterial({ color: new T.Color(2.2, 2.3, 2.4) })
    for (let zz = -15; zz > -45; zz -= 3.4) {
      const dead = Math.abs(zz + 25.2) < .1
      const tb = new T.Mesh(new T.BoxGeometry(.18, .04, 1.3), dead ? new T.MeshStandardMaterial({ color: 0x777777 }) : tubeM); tb.position.set(x, 2.97, zz); G.world.add(tb)
      if (!dead) G.world.lamp(V(x, 2.7, zz), 0xe4ecef, 2.6, 6, { flicker: zz < -38 ? .5 : 0 })
    }
    A.muffle(true)
    G.scn = {
      sat: .45, dark: .25,
      update: dt => {
        t += dt
        const k = Math.min(1, t / 17), z = z0 + (z1 - z0) * k
        G.player.pos.set(x, 0, z)
        // lying flat: looking up at the ceiling lights sliding past, head rolling a little
        cam.position.set(x + Math.sin(t * 1.7) * .03, 1.05 + Math.sin(t * 7) * .01, z)
        cam.rotation.set(1.02 + Math.sin(t * .6) * .08, Math.PI + Math.sin(t * .4) * .15, Math.sin(t * .8) * .06, 'YXZ')
        medics.forEach((m, i) => { m.g.position.set(x + (i ? .85 : -.85), 0, z + (i ? -.5 : .4)); m.yaw = Math.PI; m.g.rotation.y = Math.PI + (i ? .4 : -.4) })
        // the eyes open and close
        const blink = t < 1.2 ? 1 - t / 1.2 : (t > 5.2 && t < 6.6) ? Math.sin((t - 5.2) / 1.4 * Math.PI) : (t > 10.5 && t < 12.3) ? Math.sin((t - 10.5) / 1.8 * Math.PI) * .9 : t > 15 ? ease((t - 15) / 2.2) : 0
        this.fade(blink)
        say(1.4, 'MEDIC: Stay with us. Can you hear me? Stay with me!', 3.2, 'vo-medic', { low: 1800 })
        say(6.8, 'DOCTOR: Two gunshot wounds. He\'s lost a lot of blood.', 3.2, 'vo-doctor1', { low: 2200 })
        say(12.4, 'DOCTOR: Theatre two. Now. Move!', 2.6, 'vo-doctor2', { low: 2200 })
        G.player.hurt = .35 + Math.sin(t * 1.3) * .15
        if (t > 18.2 && !this.ended) { this.ended = true; this.end() }
      },
    }
  }
  end() {
    const G = this.G
    A.muffle(false); this.fade(0); clearTimeout(this.subT); $('sub').classList.remove('on'); $('sub').textContent = ''
    G.state = 'menu'
    for (const a of G.allies) a.script = null
    this.card('CHAPTER 1 COMPLETE', 'Sold out',
      `There was no scientist. There never had been: the chair, the ropes, the tray of food were set dressing, and the intel was the bait. Somebody sold the mission, and the three of you with it.<br><br>Carl Richards and Rick Owens did not make it out. Officer Matthews did, just.<br><br><small>Chapter 2 begins in the hospital.</small>`,
      'Back to menu', () => { this.active = false; this.h.toMenu() })
    this.ended = false
  }
}
